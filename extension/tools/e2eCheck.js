'use strict';
/* temporary e2e check — hover + signature with correct stubs */
const Module = require('module');
class Position { constructor(l, c) { this.line = l; this.character = c; } }
class Range {
  constructor(a, b, c, d) {
    if (a instanceof Position) { this.start = a; this.end = b; }
    else { this.start = new Position(a, b); this.end = new Position(c, d); }
  }
}
const Uri = {
  file(p) { return { fsPath: p, scheme: 'file', toString: () => 'file:///' + String(p).replace(/\\/g, '/') }; },
  parse(p) { return Uri.file(p); },
};
class Location { constructor(uri, r) { this.uri = uri; this.range = r instanceof Range ? r : new Range(r, r); } }
class Diagnostic { constructor(range, message, severity) { this.range = range; this.message = message; this.severity = severity; } }
class WorkspaceEdit { constructor() { this.entries = []; } replace(uri, range, t) { this.entries.push({ uri, range, newText: t }); } }
class SignatureHelp { constructor(signatures, activeSignature, activeParameter) { this.signatures = signatures; this.activeSignature = activeSignature; this.activeParameter = activeParameter; } }
class SignatureInformation { constructor(label, documentation) { this.label = label; this.documentation = documentation; this.parameters = []; } }
class ParameterInformation { constructor(label, documentation) { this.label = label; this.documentation = documentation; } }
class MarkdownString {
  constructor(value) { this.value = value || ''; this.isTrusted = false; }
  appendText(t) { this.value += t; return this; }
  appendMarkdown(t) { this.value += t; return this; }
  appendCodeblock(c, l) { this.value += '\n```' + (l || '') + '\n' + c + '\n```\n'; return this; }
}
class Hover { constructor(contents) { this.contents = contents; } }
const vscodeStub = {
  Position, Range, Uri, Location, Diagnostic, DiagnosticSeverity: { Error: 0, Warning: 1 }, WorkspaceEdit,
  SignatureHelp, SignatureInformation, ParameterInformation, MarkdownString, Hover,
  workspace: { getConfiguration: () => ({ get: (k, d) => d }), textDocuments: [] },
  languages: {
    createDiagnosticCollection: () => ({
      _m: new Map(), set(u, d) { this._m.set(u.toString(), d); }, get(u) { return this._m.get(u.toString()) || []; },
      delete(u) { this._m.delete(u.toString()); }, clear() { this._m.clear(); }, dispose() {},
    }),
  },
};
const origLoad = Module._load;
Module._load = function (r) { if (r === 'vscode') return vscodeStub; return origLoad.apply(this, arguments); };

const { Database } = require('../src/database');
const { ClassIndex } = require('../src/classIndex');
const { SourceIndex } = require('../src/sourceIndex');
const { createModelCache } = require('../src/modelCache');
const { createHoverProvider } = require('../src/hover');
const { createSignatureHelpProvider } = require('../src/signature');
const { createDefinitionProvider } = require('../src/definition');
const path = require('path');

const EXT = path.resolve(__dirname, '..');
const db = new Database(EXT);
const classIndex = new ClassIndex(vscodeStub, { enabled: true });
const sourceIndex = new SourceIndex({ enabled: true });

const mainPrg = [
  '#include "STD.CH"',
  '#define APP_MAX 500',
  '',
  'PROCEDURE Main()',
  '   LOCAL oApp := App():new()',
  '   LOCAL nCount := 0',
  'RETURN',
].join('\n');
const appPrg = [
  'CLASS App',
  '   EXPORTED:',
  '   VAR nTotal, aRecords',
  '   METHOD AddRecord, Total',
  'ENDCLASS',
  '',
  'METHOD App:AddRecord( cName, nBalance )',
  'RETURN self',
].join('\n');

const mkDoc = (text, p) => {
  const lines = text.split('\n');
  return {
    languageId: 'xbasepp', version: 1,
    uri: { fsPath: p, scheme: 'file', toString() { return 'file:///' + p; } },
    getText: (range) => {
      if (!range) return text;
      if (range.start.line === range.end.line) {
        return (lines[range.start.line] || '').slice(range.start.character, range.end.character);
      }
      const out = [];
      for (let i = range.start.line; i <= range.end.line && i < lines.length; i++) {
        if (i === range.start.line) out.push((lines[i] || '').slice(range.start.character));
        else if (i === range.end.line) out.push((lines[i] || '').slice(0, range.end.character));
        else out.push(lines[i]);
      }
      return out.join('\n');
    },
    lineAt: (i) => ({ text: lines[i] || '' }),
    getWordRangeAtPosition: (pos, re) => {
      const line = lines[pos.line] || '';
      const pattern = re || /[A-Za-z_]\w*/;
      const s = new RegExp(pattern.source, 'g');
      let m;
      while ((m = s.exec(line)) !== null) {
        if (m.index <= pos.character && m.index + m[0].length >= pos.character) {
          return new Range(pos.line, m.index, pos.line, m.index + m[0].length);
        }
        if (m.index > pos.character) break;
      }
      return undefined;
    },
  };
};
const mainDoc = mkDoc(mainPrg, '/ws/main.prg');
const appDoc = mkDoc(appPrg, '/ws/app.prg');

classIndex.ingestDocument(appDoc.uri.toString(), appPrg);
classIndex.ingestDocument(mainDoc.uri.toString(), mainPrg);
const knownSets = { knownFunctions: new Set(), knownClasses: new Set(), knownCommands: new Set() };
for (const [, e] of db.byName) {
  const l = e.name.toLowerCase();
  if (e.kind === 'command' || e.kind === 'vio') knownSets.knownCommands.add(l);
  else knownSets.knownFunctions.add(l);
}
for (const [l] of db.classes) knownSets.knownClasses.add(l);
sourceIndex.ingestDocument(mainDoc.uri.toString(), mainPrg, knownSets);
sourceIndex.ingestDocument(appDoc.uri.toString(), appPrg, knownSets);
for (const cls of classIndex.classNames()) knownSets.knownClasses.add(cls.name.toLowerCase());
for (const [m] of classIndex.methodOwners) knownSets.knownFunctions.add(m);

const mc = createModelCache(() => knownSets);
const hov = createHoverProvider({ db, classIndex, sourceIndex, modelCache: mc, getDocsRoot: null });
const sig = createSignatureHelpProvider({ db, classIndex, sourceIndex });
const def = createDefinitionProvider({ db, classIndex, sourceIndex, modelCache: mc, getDocsRoot: null });

// word-boundary position helper
function wordPos(docText, word, lineHint) {
  const lines = docText.split('\n');
  const re = new RegExp('\\b' + word + '\\b');
  for (let i = 0; i < lines.length; i++) {
    if (lineHint !== undefined && i !== lineHint) continue;
    const m = re.exec(lines[i]);
    if (m) return new Position(i, m.index + 1);
  }
  return null;
}

const h1 = hov.provideHover(mainDoc, wordPos(mainPrg, 'nCount'));
console.log('hover nCount:', h1 ? h1.contents.value.replace(/\n+/g, ' | ') : null);
const h2 = hov.provideHover(mainDoc, wordPos(mainPrg, 'oApp'));
console.log('hover oApp:', h2 ? h2.contents.value.replace(/\n+/g, ' | ') : null);
const h3 = hov.provideHover(mainDoc, wordPos(mainPrg, 'Main'));
console.log('hover Main:', h3 ? h3.contents.value.replace(/\n+/g, ' | ') : null);
const h4 = hov.provideHover(mainDoc, wordPos(mainPrg, 'APP_MAX'));
console.log('hover APP_MAX:', h4 ? h4.contents.value.replace(/\n+/g, ' | ') : null);

// signature: AddRecord( — cursor just after '('
const sigDoc = [
  'FUNCTION Caller()',
  '   oApp:AddRecord( cName, nBalance )',
  'RETURN',
].join('\n');
const sigDocObj = mkDoc(sigDoc, '/ws/sig.prg');
const sp = new Position(1, '   oApp:AddRecord('.length); // just after '('
const sh = sig.provideSignatureHelp(sigDocObj, sp);
console.log('sig AddRecord:', sh ? sh.signatures.map((s) => s.label).join(' ; ') + ' | activeParam ' + sh.activeParameter : null);

// signature: user function from workspace
const sigDoc2 = ['FUNCTION Caller()', '   Helper2( 1,', 'RETURN'].join('\n');
const sigDoc2Obj = mkDoc(sigDoc2, '/ws/sig2.prg');
sourceIndex.ingestDocument('file:///ws/lib.prg', 'FUNCTION Helper2( nA, cB )\nRETURN', knownSets);
const sh2 = sig.provideSignatureHelp(sigDoc2Obj, new Position(1, '   Helper2( 1,'.length));
console.log('sig Helper2:', sh2 ? sh2.signatures.map((s) => s.label).join(' ; ') + ' | activeParam ' + sh2.activeParameter : null);

// definition: App() with word boundary (the real App call, not oApp)
const dApp = def.provideDefinition(mainDoc, wordPos(mainPrg, 'App'));
console.log('def App:', dApp ? dApp.map((l) => l.uri.fsPath + ':L' + (l.range.start.line + 1)).join(' ') : null);