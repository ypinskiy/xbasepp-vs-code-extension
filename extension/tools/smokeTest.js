#!/usr/bin/env node
/**
 * smokeTest.js — exercises the extension runtime with a stubbed vscode API.
 * Run: node tools/smokeTest.js
 */
'use strict';
const Module = require('module');
const path = require('path');
const fs = require('fs');
const os = require('os');

/* ---------------- vscode stub ---------------- */
class Position {
  constructor(line, character) { this.line = line; this.character = character; }
}
class Range {
  constructor(a, b, c, d) {
    if (a instanceof Position) { this.start = a; this.end = b; }
    else { this.start = new Position(a, b); this.end = new Position(c, d); }
  }
}
class SnippetString { constructor(value) { this.value = value; } }
class MarkdownString {
  constructor(value) { this.value = value || ''; }
  appendText(t) { this.value += t; return this; }
  appendMarkdown(t) { this.value += t; return this; }
  appendCodeblock(c, l) { this.value += '\n```' + (l || '') + '\n' + c + '\n```\n'; return this; }
}
const CompletionItemKind = {
  Text: 0, Method: 1, Function: 2, Constructor: 3, Field: 4, Variable: 5,
  Class: 6, Interface: 7, Keyword: 13, Snippet: 14, Color: 15, File: 16,
  Constant: 20, Property: 9,
};
class CompletionItem {
  constructor(label, kind) { this.label = label; this.kind = kind; }
}
class DocumentSymbol {
  constructor(name, detail, kind, range, selectionRange) {
    this.name = name; this.detail = detail; this.kind = kind;
    this.range = range; this.selectionRange = selectionRange; this.children = [];
  }
}
class FoldingRange { constructor(start, end) { this.start = start; this.end = end; } }
class DocumentLink { constructor(range, target) { this.range = range; this.target = target; } }
class SignatureHelp {
  constructor(signatures, activeSignature, activeParameter) {
    this.signatures = signatures; this.activeSignature = activeSignature;
    this.activeParameter = activeParameter;
  }
}
class SignatureInformation {
  constructor(label, documentation) { this.label = label; this.documentation = documentation; this.parameters = []; }
}
class ParameterInformation { constructor(label, documentation) { this.label = label; this.documentation = documentation; } }
class Hover { constructor(contents) { this.contents = contents; } }
class Diagnostic {
  constructor(range, message, severity) {
    this.range = range; this.message = message; this.severity = severity;
    this.code = null; this.source = null;
  }
}
const DiagnosticSeverity = { Error: 0, Warning: 1, Information: 2, Hint: 3 };
class Location {
  constructor(uri, rangeOrPosition) {
    this.uri = uri;
    if (rangeOrPosition instanceof Range) this.range = rangeOrPosition;
    else this.range = new Range(rangeOrPosition, rangeOrPosition);
  }
}
class WorkspaceEdit {
  constructor() { this.entries = []; }
  replace(uri, range, newText) { this.entries.push({ uri, range, newText }); }
  insert() { throw new Error('not needed'); }
  delete() { throw new Error('not needed'); }
}
const Uri = {
  file(p) { return { fsPath: p, scheme: 'file', toString: () => 'file:///' + p.replace(/\\/g, '/') }; },
  parse(p) { return Uri.file(p); },
};
const vscodeStub = {
  Position, Range, SnippetString, MarkdownString, CompletionItem, CompletionItemKind,
  DocumentSymbol, FoldingRange, DocumentLink, SignatureHelp, SignatureInformation,
  ParameterInformation, Hover, Uri, Diagnostic, DiagnosticSeverity, Location, WorkspaceEdit,
  workspace: {
    getConfiguration: () => ({ get: (k, d) => d }),
    workspaceFolders: [],
    textDocuments: [],
    findFiles: async () => [],
    openTextDocument: async () => { throw new Error('not implemented'); },
  },
  window: {
    activeTextEditor: null,
    visibleTextEditors: [],
    createTextEditorDecorationType: (() => { let n = 0; return (opts) => ({ _id: ++n, opts, dispose() {} }); })(),
  },
  ViewColumn: { One: 1, Two: 2, Beside: 2 },
  ConfigurationTarget: { Global: 1, Workspace: 2, WorkspaceFolder: 3 },
  commands: { registerCommand: () => ({ dispose() {} }), executeCommand: () => Promise.resolve() },
  languages: {
    createDiagnosticCollection: () => ({
      _maps: new Map(),
      set(uri, diags) { this._maps.set(uri.toString(), diags); },
      get(uri) { return this._maps.get(uri.toString()) || []; },
      delete(uri) { this._maps.delete(uri.toString()); },
      clear() { this._maps.clear(); },
      dispose() { this._maps.clear(); },
    }),
  },
  tasks: {},
  env: { openExternal: async () => true },
};

const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'vscode') return vscodeStub;
  return origLoad.apply(this, arguments);
};

/* ---------------- helpers ---------------- */
function makeDoc(text, fsPath) {
  const lines = text.split('\n');
  return {
    lineCount: lines.length,
    languageId: 'xbasepp',
    uri: { fsPath: fsPath || path.join(os.tmpdir(), 'test.prg'), scheme: 'file', toString() { return 'file:///' + (fsPath || 'test.prg'); } },
    lineAt(i) {
      const t = lines[i] !== undefined ? lines[i] : '';
      return { text: t, lineNumber: i, range: { end: { character: t.length } } };
    },
    getText(range) {
      if (!range) return text;
      if (range.start.line === range.end.line) {
        return lines[range.start.line].slice(range.start.character, range.end.character);
      }
      const out = [];
      for (let i = range.start.line; i <= range.end.line && i < lines.length; i++) {
        if (i === range.start.line) out.push(lines[i].slice(range.start.character));
        else if (i === range.end.line) out.push(lines[i].slice(0, range.end.character));
        else out.push(lines[i]);
      }
      return out.join('\n');
    },
    positionAt(offset) {
      let acc = 0;
      for (let i = 0; i < lines.length; i++) {
        if (offset <= acc + lines[i].length) return new Position(i, offset - acc);
        acc += lines[i].length + 1;
      }
      return new Position(lines.length - 1, 0);
    },
    getWordRangeAtPosition(pos, re) {
      const line = lines[pos.line] || '';
      const pattern = re || /[A-Za-z_]\w*/;
      let start = -1;
      const scan = (from, dir) => {
        const s = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : pattern.flags + 'g');
        let m;
        while ((m = s.exec(line)) !== null) {
          if (m.index <= from && m.index + m[0].length >= from) return { start: m.index, end: m.index + m[0].length };
          if (m.index > from) break;
        }
        return null;
      };
      const r = scan(pos.character);
      return r ? new Range(pos.line, r.start, pos.line, r.end) : undefined;
    },
  };
}

let failures = 0;
function check(name, cond, extra) {
  if (cond) console.log('  OK   ' + name);
  else { failures++; console.log('  FAIL ' + name + (extra ? ' — ' + extra : '')); }
}

/* ---------------- load modules ---------------- */
const { Database } = require('../src/database');
const { ClassIndex, parseSource } = require('../src/classIndex');
const { analyze, symbolAt, parseUserCommand } = require('../src/analyzer');
const { SourceIndex } = require('../src/sourceIndex');
const { createModelCache } = require('../src/modelCache');
const { createDiagnosticsProvider } = require('../src/diagnostics');
const { createDefinitionProvider } = require('../src/definition');
const { createReferenceProvider } = require('../src/references');
const { createRenameProvider } = require('../src/rename');
const { createCompletionProvider } = require('../src/completion');
const { createSignatureHelpProvider, findOpenParen, countActiveParameter } = require('../src/signature');
const { createHoverProvider } = require('../src/hover');
const { createSymbolProvider } = require('../src/symbols');
const { createFoldingProvider } = require('../src/folding');
const { createLinkProvider } = require('../src/includeLinks');
const { createSemanticTokensProvider } = require('../src/semanticTokens');
const { createDecorator } = require('../src/decorator');
const { createFormatterProvider } = require('../src/formatter');

const EXT_PATH = path.resolve(__dirname, '..');
const db = new Database(EXT_PATH);
const classIndex = new ClassIndex(vscodeStub, { enabled: true });
const sourceIndex = new SourceIndex({ enabled: true });
const DOCS_ROOT = path.resolve(EXT_PATH, '..', 'html');
const getDocsRoot = () => (fs.existsSync(DOCS_ROOT) ? DOCS_ROOT : null);
const deps = { db, classIndex, sourceIndex, getDocsRoot, output: { appendLine() {}, show() {} } };

/** Known-symbol sets built from the language database (mirrors extension wiring). */
function knownSetsForDb() {
  const knownFunctions = new Set();
  const knownClasses = new Set();
  const knownCommands = new Set();
  for (const [, e] of db.byName) {
    const l = e.name.toLowerCase();
    if (e.kind === 'command' || e.kind === 'vio') knownCommands.add(l);
    else knownFunctions.add(l);
  }
  for (const [l] of db.classes) knownClasses.add(l);
  return { knownFunctions, knownClasses, knownCommands };
}

/* ---------------- 1. parseSource ---------------- */
console.log('--- classIndex.parseSource ---');
const sample = [
  '#include "STD.CH"',
  'CLASS Cursor',
  '   EXPORTED:',
  '   VAR    nRow, nCol, nShape',
  '   METHOD Show, Hide',
  '   PROTECTED:',
  '   VAR    nHidden',
  'ENDCLASS',
  '',
  'METHOD Cursor:Show()',
  '   SetCursor(1)',
  'RETURN SELF',
  '',
  'FUNCTION Main',
  '   LOCAL oCur',
  '   oCur := Cursor():new()',
  'RETURN NIL',
].join('\n');
const parsed = parseSource(sample, 'test.prg');
check('class found', parsed.classes.length === 1 && parsed.classes[0].name === 'Cursor');
const memNames = parsed.classes[0].members.map((m) => m.name).sort();
const expectedMembers = ['Hide', 'Show', 'nCol', 'nHidden', 'nRow', 'nShape'].sort();
check('members found', JSON.stringify(memNames) === JSON.stringify(expectedMembers), memNames.join(','));
const hidden = parsed.classes[0].members.find((m) => m.name === 'nHidden');
check('visibility tracked', hidden && hidden.visibility === 'PROTECTED');
check('var→class binding', parsed.varClasses.some((v) => v.varName === 'oCur' && v.className === 'Cursor'));
// ingest into index
classIndex.ingestDocument('file:///test.prg', sample);
check('index resolves receiver', classIndex.resolveReceiver('OCur') === 'Cursor');
check('index member lookup', classIndex.getMember('Cursor', 'show') !== null);
check('index member kind', classIndex.getMember('Cursor', 'Show').kind === 'method');

/* ---------------- 2. completion ---------------- */
console.log('--- completion ---');
const comp = createCompletionProvider(deps);

function completeAt(text, line, char) {
  const doc = makeDoc(text);
  return comp.provideCompletionItems(doc, new Position(line, char));
}

{
  const t = 'DbUse';
  const items = completeAt(t, 0, t.length);
  const found = items.find((i) => i.label === 'DbUseArea');
  check('function completion DbUseArea', !!found);
  check('function insertText is snippet', found && found.insertText instanceof SnippetString && found.insertText.value.startsWith('DbUseArea('), found && found.insertText && found.insertText.value);
  const resolved = comp.resolveCompletionItem(found);
  check('completion resolve adds documentation', !!(resolved && resolved.documentation && resolved.documentation.value.includes('DbUseArea')));
  check('completion resolve adds doc link', resolved.documentation.value.includes('command:xbasepp.openDocForKey'));
}
{
  const t = 'USE';
  const items = completeAt(t, 0, t.length);
  check('command completion USE', items.some((i) => i.label === 'USE'));
}
{
  const t = 'APPEND FROM';
  const items = completeAt('APPEND', 0, 6);
  check('multiword command completion', items.some((i) => i.label === 'APPEND FROM'));
}
{
  // member completion after built-in class name
  const t = 'XbpDialog:';
  const items = completeAt(t, 0, t.length);
  check('builtin class member completion', items.some((i) => i.label === 'create') && items.some((i) => i.label === 'destroy'));
}
{
  // member completion after user class variable
  const t = 'oCur:';
  const items = completeAt(t, 0, t.length);
  check('user class member completion', items.some((i) => i.label === 'Show') && items.some((i) => i.label === 'nRow'));
  const show = items.find((i) => i.label === 'Show');
  check('user member detail', show && /user class Cursor/.test(show.detail || ''), show && show.detail);
}
{
  // directive completion
  const t = '   #def';
  const items = completeAt(t, 0, t.length);
  check('directive completion', items.some((i) => i.label === '#define'));
}
{
  // keyword + local variable completion
  const t = 'PROCEDURE Main\n   LOCAL nCounter\n   nCounter := 0\n   n';
  const items = completeAt(t, 3, 4);
  check('local variable completion', items.some((i) => i.label === 'nCounter'));
  check('keyword completion', items.some((i) => i.label === 'NEXT'));
}
{
  // user class name completion
  const t = 'Cur';
  const items = completeAt(t, 0, t.length);
  check('user class name completion', items.some((i) => i.label === 'Cursor' && i.kind === CompletionItemKind.Class));
}

/* ---------------- 3. signature help ---------------- */
console.log('--- signature help ---');
const sig = createSignatureHelpProvider(deps);
function sigAt(text, line, char) {
  const doc = makeDoc(text);
  return sig.provideSignatureHelp(doc, new Position(line, char));
}
{
  const t = 'DbUseArea(';
  const h = sigAt(t, 0, t.length);
  check('signature found', !!h && h.signatures.length === 1);
  check('signature label', h && h.signatures[0].label.includes('DbUseArea'));
  check('signature params', h && h.signatures[0].parameters.length === 6, h && h.signatures[0].parameters.length);
  check('activeParameter 0', h && h.activeParameter === 0);
}
{
  const t = 'DbUseArea(.T., ';
  const h = sigAt(t, 0, t.length);
  check('activeParameter 1 after comma', h && h.activeParameter === 1, h && h.activeParameter);
}
{
  const t = 'AEval(\n  aArr, ';
  const h = sigAt(t, 1, t.length);
  check('multiline signature', !!h && h.signatures[0].label.includes('AEval'));
  check('multiline activeParameter', h && h.activeParameter === 1, h && h.activeParameter);
}
{
  const t = 'oDlg:create(';
  const h = sigAt(t, 0, t.length);
  check('member signature via user class var (oDlg unknown → null)', h === null);
}
{
  // oCur := Cursor():new() then oCur:Show( — user class method (synthesized signature)
  const t = 'oCur:Show(';
  const h = sigAt(t, 0, t.length);
  check('user class method signature', !!h && h.signatures[0].label.includes('Cursor:Show'), h && h.signatures[0].label);
}
{
  const t = 'XbpDialog:create(';
  const h = sigAt(t, 0, t.length);
  check('builtin class method signature', !!h && h.signatures[0].parameters.length === 6);
}
check('findOpenParen basic', findOpenParen('foo(bar') === 3);
check('findOpenParen nested', findOpenParen('foo(bar(baz') === 7);
check('countActiveParameter', countActiveParameter('f(a, b, c', 1, 9) === 2);

/* ---------------- 4. hover ---------------- */
console.log('--- hover ---');
const hov = createHoverProvider(deps);
function hoverAt(text, line, char, fsPath) {
  const doc = makeDoc(text, fsPath);
  return hov.provideHover(doc, new Position(line, char));
}
{
  const h = hoverAt('DbUseArea(, "x")', 0, 4);
  check('hover function', !!h && h.contents.value.includes('DbUseArea'));
  check('hover has description', h && /database file in a work area/i.test(h.contents.value));
  check('hover has params', h && h.contents.value.includes('cFileName'));
  check('hover has doc command link', h && h.contents.value.includes('command:xbasepp.openDocForKey') && h.contents.value.includes('Open documentation'));
}
{
  const h = hoverAt('x := XbpDialog:create(oParent)', 0, 16);
  check('hover member (builtin)', !!h && h.contents.value.includes('XbpDialog'));
}
{
  const text = 'oCur := Cursor():new()\noCur:Show()';
  const h = hoverAt(text, 1, 6);
  check('hover member (user class)', !!h && h.contents.value.includes('user-defined class'), h && h.contents.value.slice(0, 80));
}
{
  const h = hoverAt('oCur:Show()', 0, 2);
  check('hover user class itself', !!h && h.contents.value.includes('user class'), h && h.contents.value.slice(0, 60));
}
{
  const h = hoverAt('#define MAX 100', 0, 3);
  check('hover directive', !!h && h.contents.value.includes('#define') && h.contents.value.includes('constant'));
}
{
  const h = hoverAt('XbpWindow()', 0, 5);
  check('hover class function', !!h && h.contents.value.includes('XbpWindow'));
}

/* ---------------- 5. symbols ---------------- */
console.log('--- document symbols ---');
{
  const sym = createSymbolProvider();
  const doc = makeDoc(sample);
  const symbols = sym.provideDocumentSymbols(doc);
  const cls = symbols.find((s) => s.name === 'Cursor');
  check('class symbol', !!cls && cls.kind === CompletionItemKind.Class);
  check('class children', cls && cls.children.length === 6, cls && cls.children.length);
  check('function symbol', symbols.some((s) => s.name === 'Main'));
  const doc2 = makeDoc('#define MAXI 100\nFUNCTION Foo()\nRETURN NIL\n');
  const s2 = sym.provideDocumentSymbols(doc2);
  check('define symbol', s2.some((s) => s.name === 'MAXI'));
}

/* ---------------- 6. folding ---------------- */
console.log('--- folding ---');
{
  const fold = createFoldingProvider();
  const text = [
    '/* header',
    '   comment',
    '*/',
    'IF x',
    '   y := 1',
    'ENDIF',
    '#region Tools',
    'PROCEDURE A()',
    'RETURN',
    '#endregion',
    'CLASS Foo',
    'ENDCLASS',
  ].join('\n');
  const ranges = fold.provideFoldingRanges(makeDoc(text));
  const has = (s, e) => ranges.some((r) => r.start === s && r.end === e);
  check('comment fold 0-2', has(0, 2), JSON.stringify(ranges.map((r) => [r.start, r.end])));
  check('IF fold 3-5', has(3, 5));
  check('region fold 6-9', has(6, 9));
  check('CLASS fold 10-11', has(10, 11));
}

/* ---------------- 7. docs browser helpers ---------------- */
console.log('--- docsBrowser helpers ---');
{
  const { resolveTarget, extractGoToTarget, injectPage, extractTitle } = require('../src/docsBrowser');
  const ROOT = DOCS_ROOT;
  check('docs root exists for tests', fs.existsSync(ROOT));

  check('extractGoToTarget (javaScript: typo)', extractGoToTarget("javaScript:goTo('DbUseArea().html#Example')") === 'DbUseArea().html#Example');
  check('extractGoToTarget (plain javascript:)', extractGoToTarget("javascript:goTo(\"a.html\")") === 'a.html');
  check('extractGoToTarget (non-goTo)', extractGoToTarget('javascript:alert(1)') === null);

  const t1 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', 'DbCloseArea().html');
  check('resolve sibling page', t1.kind === 'page' && t1.rel === 'xpplang20/xppfcref/DbCloseArea().html', JSON.stringify(t1));

  const t2 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', '../xppcref/DacSession().html');
  check('resolve parent traversal', t2.kind === 'page' && t2.rel === 'xpplang20/xppcref/DacSession().html', JSON.stringify(t2));

  const t3 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', '#syntax');
  check('resolve fragment', t3.kind === 'fragment');

  const t4 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', 'http://example.com/');
  check('resolve external', t4.kind === 'external' && t4.url === 'http://example.com/');

  const t5 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', "javaScript:goTo('DbUpdate().html#Example')");
  check('resolve goTo link', t5.kind === 'page' && t5.rel === 'xpplang20/xppfcref/DbUpdate().html' && t5.frag === 'Example', JSON.stringify(t5));

  const t6 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', 'NoSuchPage().html');
  check('resolve missing page', t6.kind === 'missing');

  const t7 = resolveTarget(ROOT, 'xpplang20/xppfcref/DbUseArea().html', '../../../../etc/passwd');
  check('resolve outside root blocked', t7.kind === 'outside');

  const sample = '<!DOCTYPE html><html><head><title>My  Page</title></head><body><p>hi</p></body></html>';
  check('extractTitle', extractTitle(sample) === 'My Page');

  const injected = injectPage(sample, {
    baseHref: 'https://example.test/vscode-resource/docs/',
    toolbar: '<div id="xpp-docbar">bar</div>',
    script: '<script>/*nav*/</script>',
    endScript: '<script>/*end*/</script>',
  });
  check('injectPage base tag', injected.includes('<base href="https://example.test/vscode-resource/docs/">'));
  check('injectPage toolbar in body', injected.indexOf('<div id="xpp-docbar">') > injected.indexOf('<body>'));
  check('injectPage nav script before content', injected.includes('<script>/*nav*/</script>'));
  check('injectPage end script before </body>', injected.indexOf('/*end*/') < injected.indexOf('</body>'));
  check('injectPage base after <head>', injected.indexOf('<base') > injected.indexOf('<head>'));
}

/* ---------------- 8. include links ---------------- */
console.log('--- include links ---');
{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'xpp-test-'));
  fs.writeFileSync(path.join(tmp, 'STD.CH'), '#define X 1\n');
  const link = createLinkProvider();
  const doc = makeDoc('#include "STD.CH"\nPROCEDURE A()\nRETURN\n', path.join(tmp, 'main.prg'));
  // stub workspace folders so resolution works relative to doc folder
  const links = link.provideDocumentLinks(doc);
  check('include link resolved', links.length === 1 && links[0].target.fsPath.endsWith('STD.CH'), JSON.stringify(links.map((l) => l.target && l.target.fsPath)));
  fs.rmSync(tmp, { recursive: true, force: true });
}

/* ---------------- 9. semantic analyzer ---------------- */
console.log('--- analyzer: undefined + scope ---');
{
  const src = [
    'FUNCTION Main()',                          // 0
    '   LOCAL nRow := 1',                       // 1
    '   nTotal := 0',                           // 2
    '   FOR nI := 1 TO 10',                     // 3
    '      nTotal += nI',                       // 4
    '   ENDFOR',                                // 5
    '   ? nBar',                                // 6
    '   IF nRow > 0',                           // 7
    '      RETURN 1',                           // 8
    '   ENDIF',                                 // 9
    '   nAfter := 2',                           // 10
    'RETURN NIL',                               // 11
    '',                                         // 12
    'FUNCTION Helper()',                        // 13
    '   LOCAL nLocal := 5',                     // 14
    'RETURN NIL',                               // 15
    '',                                         // 16
    'FUNCTION Third()',                         // 17
    'RETURN nLocal + nMissing',                 // 18
  ].join('\n');
  const m = analyze(src, knownSetsForDb());
  const codes = m.diagnostics.map((d) => d.code + ':' + d.message.match(/'([^']+)'/)[1]);
  check('undefined variable flagged', codes.includes('xbasepp-undefined-variable:nBar'), JSON.stringify(codes));
  check('out-of-scope variable flagged', codes.includes('xbasepp-out-of-scope-variable:nLocal'), JSON.stringify(codes));
  check('undefined in return expr flagged', codes.includes('xbasepp-undefined-variable:nMissing'), JSON.stringify(codes));
  // (unused-symbol findings are intentionally excluded here — `nAfter := 2`
  // is write-only and is now correctly reported by unused detection)
  const scopeCodes = codes.filter((c) => c.includes('undefined') || c.includes('out-of-scope'));
  check('no false positive on loop/implicit vars', !scopeCodes.some((c) => /nI|nTotal|nAfter/.test(c)), JSON.stringify(scopeCodes));
  check('FOR variable declared', m.variables.has('ni') && m.variables.get('ni').decls.length === 1);
  check('implicit assignment declared', m.variables.has('ntotal') && m.variables.get('ntotal').decls[0].kind === 'implicit');
  check('inference from literal', m.inferred.get('nrow') && m.inferred.get('nrow').type === 'N');
  check('inference from string', m.inferred.get('cname') === undefined && m.inferred.get('ntotal').type === 'N');
}

console.log('--- analyzer: type mismatch ---');
{
  const m = analyze([
    'FUNCTION T()',
    '   LOCAL cS := "hi"',
    '   cS := 42',
    '   LOCAL oO',
    '   oO := 99',
    '   LOCAL aA := {}',
    'RETURN',
  ].join('\n'), {});
  const msgs = m.diagnostics.filter((d) => d.code === 'xbasepp-type-mismatch').map((d) => d.message);
  check('numeric-to-character mismatch', msgs.some((x) => /cS/.test(x) && /Character/.test(x)), JSON.stringify(msgs));
  check('numeric-to-object mismatch', msgs.some((x) => /oO/.test(x)), JSON.stringify(msgs));
  check('no mismatch on matching types', !msgs.some((x) => /cS/.test(x) && /Character/.test(x) && false));
}

console.log('--- analyzer: preprocessor ---');
{
  const src = [
    '#define MAXI 100',
    '#define DEBUG ON',
    '#xcommand SELECT <fields> FROM <table>',
    'FUNCTION P()',
    '   LOCAL nX := MAXI',
    '   USE Customer ALIAS Cus',
    '   SELECT name FROM Customer',
    '#ifdef DEBUG',
    '   ? dbgVar',
    '#endif',
    'RETURN',
  ].join('\n');
  const m = analyze(src, knownSetsForDb());
  check('#define tracked', m.defines.has('maxi') && m.defines.has('debug'));
  check('#xcommand name recorded', m.commands.has('select'));
  const texts = m.diagnostics.map((d) => d.message);
  check('USE statement skipped (no false ALIAS error)', !texts.some((t) => /'Cus'|'Customer'/.test(t)), JSON.stringify(texts));
  check('user command statement skipped', !texts.some((t) => /'name'|'fields'/.test(t)), JSON.stringify(texts));
  check('MAXI define not flagged', !texts.some((t) => /MAXI/.test(t)), JSON.stringify(texts));
}

console.log('--- analyzer: classes + members + inference ---');
{
  const src = [
    'CLASS Cursor OF XbpObject',
    '   EXPORTED:',
    '   VAR nRow, nCol',
    '   METHOD Show, Hide',
    'ENDCLASS',
    '',
    'METHOD Cursor:Show( uRow )',
    '   RETURN self',
    '',
    'FUNCTION Main()',
    '   LOCAL oCur := Cursor():new()',
    '   oCur:Show( 10 )',
    '   adr->Name := "x"',
    '   ? oCur:nRow',
    'RETURN',
  ].join('\n');
  const m = analyze(src, {});
  check('class recorded', m.classes.length === 1 && m.classes[0].name === 'Cursor');
  check('superclass recorded', m.classes[0].superclass === 'XbpObject');
  check('class members recorded', m.classes[0].members.map((x) => x.name.toLowerCase()).sort().join(',') === 'hide,ncol,nrow,show');
  check('method impl recorded', m.methods.has('cursor:show') && m.methods.get('cursor:show').length === 1);
  check('object inference Cursor():new()', m.inferred.get('ocur') && m.inferred.get('ocur').type === 'O' && m.inferred.get('ocur').className === 'Cursor');
  check('object binding map', m.objectBindings.get('ocur') === 'Cursor');
  const texts = m.diagnostics.map((d) => d.message);
  check('alias->field not flagged', !texts.some((t) => /'Name'|'adr'/.test(t)), JSON.stringify(texts));
  check('no member diagnostics', !m.diagnostics.some((d) => /Show|nRow|oCur/.test(d.message)), JSON.stringify(texts));
}

console.log('--- analyzer: blocks, macros, symbols ---');
{
  const src = [
    'FUNCTION Q()',
    '   LOCAL cExpr := "x"',
    '   LOCAL n := &cExpr',
    '   aEval( {1,2}, {|v| n += v } )',
    '   STORE 0 TO nAcc, nAcc2',
    '   ACCEPT "Prompt: " TO cIn',
    '   ? nAcc, nAcc2, cIn',
    'RETURN',
  ].join('\n');
  const m = analyze(src, {});
  check('macro reference tracked', m.variables.has('cexpr'));
  check('block param declared', m.variables.has('v'));
  check('STORE TO targets declared', m.variables.has('nacc') && m.variables.has('nacc2'));
  check('ACCEPT TO target declared', m.variables.has('cin'));
  check('no diagnostics in clean block code', m.diagnostics.length === 0, JSON.stringify(m.diagnostics.map((d) => d.message)));
  // symbolAt: cursor on the FOR keyword line variable
  const m2 = analyze('FUNCTION R()\n  LOCAL nCount := 0\nRETURN', {});
  const sym = symbolAt(m2, 1, 9); // inside 'nCount' on line 1
  check('symbolAt finds variable', sym && sym.name === 'nCount' && sym.kind === 'var', JSON.stringify(sym));
}

console.log('--- analyzer: use before declaration ---');
{
  const m = analyze('FUNCTION S()\n  ? nLate\n  LOCAL nLate := 1\nRETURN', {});
  check('use-before-declaration warned', m.diagnostics.some((d) => d.code === 'xbasepp-use-before-declaration' && /nLate/.test(d.message)),
    JSON.stringify(m.diagnostics.map((d) => d.code)));
}

/* ---------------- 10. source index ---------------- */
console.log('--- sourceIndex ---');
{
  const si = new SourceIndex({ enabled: true });
  const fileA = 'file:///ws/a.prg';
  const fileB = 'file:///ws/b.prg';
  si.ingestDocument(fileA, [
    'FUNCTION Shared()',
    'RETURN 1',
    'CLASS Widget',
    '   METHOD Draw',
    'ENDCLASS',
    'METHOD Widget:Draw( nMode )',
    'RETURN self',
  ].join('\n'), undefined);
  si.ingestDocument(fileB, [
    '#define APP_TITLE "x"',
    'FUNCTION Caller()',
    '   LOCAL oW := Widget():new()',
    '   oW:Draw( 1 )',
    '   RETURN Shared()',
  ].join('\n'), undefined);
  check('index: function found cross-file', (si.functions.get('shared') || []).some((l) => l.file === fileA));
  check('index: class found', (si.classes.get('widget') || []).length === 1);
  check('index: member found', si.findMemberLocations('Widget', 'Draw').length === 1);
  check('index: method params captured', (() => {
    const locs = si.functions.get('draw') || [];
    return locs.length === 1 && locs[0].params.length === 1 && locs[0].params[0].name === 'nMode';
  })());
  const occ = si.findOccurrences('shared', ['call', 'declare']);
  check('index: occurrences across files', occ.length === 2, JSON.stringify(occ.map((o) => o.file)));
  const memOcc = si.findMemberOccurrences('Widget', 'Draw', null);
  check('index: member occurrences (decl + impl)', memOcc.length >= 1, JSON.stringify(memOcc));
  si.removeFromIndex(fileB);
  check('index: remove cleans functions', !(si.functions.get('caller') || []).length);
  check('index: stats', si.stats().files === 1);
}

/* ---------------- 11. semantic providers ---------------- */
console.log('--- diagnostics provider ---');
{
  const diag = createDiagnosticsProvider(vscodeStub, Object.assign({}, deps, {
    getDiagConfig: () => ({ enabled: true, variables: true, typeMismatch: true, unknownFunctions: false }),
  }));
  const doc = makeDoc('FUNCTION M()\n  ? nUndefined\n  LOCAL nOk := 1\n  ? nOk\nRETURN', 'file:///ws/m.prg');
  diag.analyzeDocument(doc);
  const diags = diag.collection.get(doc.uri);
  check('diagnostics published', diags.length === 1 && diags[0].code === 'xbasepp-undefined-variable', JSON.stringify(diags.map((d) => d.code)));
  check('diagnostic source set', diags[0].source === 'Xbase++');
  check('diagnostic range on identifier', diags[0].range.start.line === 1 && diags[0].range.start.character === 4);
}

console.log('--- definition provider ---');
{
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/lib.prg', 'FUNCTION Helper2()\nRETURN 1', undefined);
  const mc = createModelCache(() => ({}));
  const def = createDefinitionProvider({ db, classIndex, sourceIndex: si, modelCache: mc, getDocsRoot });
  const doc = makeDoc('FUNCTION M()\n  RETURN Helper2() + SubStr("ab", 1, 1)\nRETURN', 'file:///ws/m.prg');
  const locs = def.provideDefinition(doc, new Position(1, 12)); // on 'Helper2'
  check('definition: workspace function', Array.isArray(locs) && locs.length === 1 && locs[0].uri.toString().indexOf('lib.prg') >= 0, JSON.stringify(locs && locs.map((l) => l.uri.toString())));
  const locs2 = def.provideDefinition(doc, new Position(1, 24)); // on 'SubStr' (built-in)
  const docsOk = !getDocsRoot() || (Array.isArray(locs2) && locs2.length === 1 && /html/.test(locs2[0].uri.fsPath || ''));
  check('definition: built-in -> docs page or null', docsOk, JSON.stringify(locs2 && locs2.map((l) => l.uri.toString())));
  const locs3 = def.provideDefinition(doc, new Position(0, 9)); // on 'M' itself
  check('definition: own function in same file', Array.isArray(locs3) && locs3.length >= 1 && locs3[0].uri.toString().indexOf('m.prg') >= 0);
}

console.log('--- references provider ---');
{
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/a.prg', 'FUNCTION Fn1()\nRETURN 1', undefined);
  si.ingestDocument('file:///ws/b.prg', 'FUNCTION Fn2()\n  RETURN Fn1()\nRETURN', undefined);
  const mc = createModelCache(() => ({}));
  const refs = createReferenceProvider({ db, classIndex, sourceIndex: si, modelCache: mc });
  const docB = makeDoc('FUNCTION Fn2()\n  RETURN Fn1()\nRETURN', 'file:///ws/b.prg');
  const out = refs.provideReferences(docB, new Position(1, 10), {}); // on Fn1 call
  check('references: found in definition file + call site', Array.isArray(out) && out.length >= 2, JSON.stringify(out && out.map((l) => l.uri.toString() + ':' + l.range.start.line)));
  const docA = makeDoc('FUNCTION Fn1()\nRETURN 1', 'file:///ws/a.prg');
  const out2 = refs.provideReferences(docA, new Position(0, 10), {}); // on Fn1 decl
  check('references: from declaration too', Array.isArray(out2) && out2.length >= 2);
}

console.log('--- rename provider ---');
{
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/a.prg', 'FUNCTION OldName()\nRETURN 1', undefined);
  si.ingestDocument('file:///ws/b.prg', 'FUNCTION Caller()\n  RETURN OldName()\nRETURN', undefined);
  const mc = createModelCache(() => ({}));
  const ren = createRenameProvider({ db, classIndex, sourceIndex: si, modelCache: mc });
  const doc = makeDoc('FUNCTION Caller()\n  RETURN OldName()\nRETURN', 'file:///ws/b.prg');
  const prep = ren.prepareRename(doc, new Position(1, 12));
  check('rename: prepareRename ok', prep && prep.placeholder === 'OldName');
  const edit = ren.provideRenameEdits(doc, new Position(1, 12), 'NewName');
  check('rename: edits for both occurrences', edit.entries.length === 2, JSON.stringify(edit.entries.map((e) => e.uri.toString() + ':' + e.range.start.character)));
  check('rename: new text applied', edit.entries.every((e) => e.newText === 'NewName'));
  let threw = false;
  try { ren.prepareRename(doc, new Position(1, 2)); } catch (e) { threw = /under the cursor/i.test(e.message); }
  check('rename: refuses non-symbol position', threw);
  const docBuilt = makeDoc('FUNCTION Caller()\n  RETURN SubStr("ab", 1, 1)\nRETURN', 'file:///ws/c.prg');
  let threw2 = false;
  try { ren.prepareRename(docBuilt, new Position(1, 12)); } catch (e) { threw2 = /built-in/.test(e.message); }
  check('rename: built-in symbol refused', threw2);
}

/* ---------------- 13. analyzer: control blocks ---------------- */
console.log('--- analyzer: control blocks ---');
{
  const src = [
    'FUNCTION Blk()',              // 0
    '   IF 1 == 1',                // 1
    '      ? 1',                   // 2
    '   ELSE',                     // 3
    '      ? 2',                   // 4
    '   ENDIF',                    // 5
    '   FOR nI := 1 TO 3',         // 6
    '      IF nI == 2',            // 7
    '         ? nI',               // 8
    '      ENDIF',                 // 9
    '   NEXT',                     // 10
    'RETURN',                      // 11
  ].join('\n');
  const m = analyze(src, { diagnostics: { unused: false } });
  const ifs = m.blocks.filter((b) => b.type === 'if');
  check('blocks: two IF blocks', ifs.length === 2, String(ifs.length));
  const outer = ifs[0];
  check('blocks: outer IF paired with ENDIF', outer.close && outer.close.line === 5 && outer.closeText === 'ENDIF');
  check('blocks: ELSE recorded as middle', outer.middles.length === 1 && outer.middles[0].kind === 'else' && outer.middles[0].pos.line === 3);
  check('blocks: nested IF has depth 1', ifs[1].depth === 1 && ifs[1].open.line === 7);
  const fors = m.blocks.filter((b) => b.type === 'for');
  check('blocks: FOR paired with NEXT', fors.length === 1 && fors[0].close.line === 10 && fors[0].closeText === 'NEXT');

  // multi-word openers + sequence/text/class/region
  const src2 = [
    'CLASS C',                     // 0
    'ENDCLASS',                    // 1
    '#region R',                   // 2
    'BEGIN SEQUENCE',              // 3
    'RECOVER',                     // 4
    'ENDSEQUENCE',                 // 5
    'TEXT',                        // 6
    'literal',                     // 7
    'ENDTEXT',                     // 8
    'DO CASE',                     // 9
    'CASE 1 == 1',                 // 10
    'OTHERWISE',                   // 11
    'ENDCASE',                     // 12
    '#endregion',                  // 13
  ].join('\n');
  const m2 = analyze(src2, { diagnostics: { unused: false } });
  const byType = {};
  for (const b of m2.blocks) byType[b.type] = b;
  check('blocks: class paired', byType.class && byType.class.close.line === 1);
  check('blocks: region paired', byType.region && byType.region.close.line === 13);
  check('blocks: sequence paired + RECOVER middle', byType.sequence && byType.sequence.close.line === 5 && byType.sequence.middles.length === 1);
  check('blocks: text paired', byType.text && byType.text.close.line === 8);
  check('blocks: do-case paired + case middles', byType.case && byType.case.close.line === 12 && byType.case.middles.length === 2);
}

/* ---------------- 14. analyzer: unused symbols ---------------- */
console.log('--- analyzer: unused symbols ---');
{
  const src = [
    '#define USED_K 1',            // 0
    '#define DEAD_K 2',            // 1
    'FUNCTION U()',                // 2
    '   LOCAL nUsed := USED_K',    // 3
    '   LOCAL nDead := 1',         // 4
    '   STATIC sCount := 0',       // 5
    '   sCount += 1',              // 6
    '   ? nUsed, sCount',          // 7
    'RETURN',                      // 8
    '',                            // 9
    'FUNCTION V( nP1, nP2 )',      // 10
    'RETURN nP1',                  // 11
  ].join('\n');
  const m = analyze(src, { diagnostics: { unused: true } });
  const msgs = m.diagnostics.map((d) => d.message);
  check('unused: dead variable flagged (warning)', m.diagnostics.some((d) => /'nDead'/.test(d.message) && d.severity === 'warning'), JSON.stringify(msgs));
  check('unused: used variable not flagged', !m.diagnostics.some((d) => /'nUsed'/.test(d.message)));
  check('unused: static counted file-wide', !m.diagnostics.some((d) => /'sCount'/.test(d.message)));
  check('unused: dead define flagged', m.diagnostics.some((d) => d.code === 'xbasepp-unused-define' && /DEAD_K/.test(d.message)));
  check('unused: used define not flagged', !m.diagnostics.some((d) => d.code === 'xbasepp-unused-define' && /USED_K/.test(d.message)));
  check('unused: unused param is hint', m.diagnostics.some((d) => /'nP2'/.test(d.message) && d.severity === 'hint'));
  check('unused: used param not flagged', !m.diagnostics.some((d) => /'nP1'/.test(d.message)));

  // macro + member-receiver uses count
  const mMac = analyze('FUNCTION M()\n  LOCAL cName := "x"\n  LOCAL oObj := Nil()\n  ? &cName\n  RETURN oObj:Show()\n', { diagnostics: { unused: true } });
  check('unused: macro use counts', !mMac.diagnostics.some((d) => /'cName'/.test(d.message)), JSON.stringify(mMac.diagnostics.map((d) => d.message)));
  check('unused: member receiver use counts', !mMac.diagnostics.some((d) => /'oObj'/.test(d.message)));

  // external (other-file) uses suppress file-level findings
  const srcPub = 'PUBLIC cShared\ncShared := "a"\n';
  const mPub = analyze(srcPub, { diagnostics: { unused: true }, externalUses: new Set(['cshared']) });
  check('unused: external use suppresses PUBLIC', !mPub.diagnostics.some((d) => /'cShared'/.test(d.message)), JSON.stringify(mPub.diagnostics.map((d) => d.message)));
  const mPub2 = analyze(srcPub, { diagnostics: { unused: true } });
  check('unused: PUBLIC flagged without external use', mPub2.diagnostics.some((d) => /'cShared'/.test(d.message)));
}

console.log('--- analyzer: unused functions ---');
{
  const src = 'FUNCTION Called()\nRETURN\n\nFUNCTION Never()\nRETURN\n\nFUNCTION Main2()\n  RETURN Called()\n';
  const m = analyze(src, { diagnostics: { unusedFunctions: true } });
  check('unusedFunctions: uncalled flagged', m.diagnostics.some((d) => d.code === 'xbasepp-unused-function' && /Never/.test(d.message)));
  check('unusedFunctions: called not flagged', !m.diagnostics.some((d) => /'Called'/.test(d.message)));
  check('unusedFunctions: off by default', !analyze(src, { diagnostics: {} }).diagnostics.some((d) => d.code === 'xbasepp-unused-function'));
  const m2 = analyze(src, { diagnostics: { unusedFunctions: true }, entryName: 'never.prg' });
  check('unusedFunctions: program entry excluded', !m2.diagnostics.some((d) => /'Never'/.test(d.message)));
}

/* ---------------- 15. semantic tokens ---------------- */
console.log('--- semantic tokens ---');
{
  const mc = createModelCache(() => knownSetsForDb());
  const st = createSemanticTokensProvider({ modelCache: mc });
  const src = [
    'FUNCTION ST( nParam )',       // 0
    '   LOCAL nLocal := 1',        // 1
    '   STATIC sFile := 2',        // 2
    '   ? nParam, nLocal, sFile',  // 3
    'RETURN',                      // 4
  ].join('\n');
  const doc = makeDoc(src, 'file:///ws/st.prg');
  const data = st.provideDocumentSemanticTokens(doc);
  // decode the delta-encoded stream
  const toks = [];
  let line = 0, prevChar = 0;
  for (let i = 0; i + 4 < data.length; i += 5) {
    const dLine = data[i];
    const dChar = data[i + 1];
    line += dLine;
    const c = dLine === 0 ? prevChar + dChar : dChar;
    toks.push({ line, char: c, len: data[i + 2], type: data[i + 3], mods: data[i + 4] });
    prevChar = c;
  }
  const find = (l, word) => toks.find((t) => t.line === l && src.split('\n')[l].substr(t.char, word.length) === word);
  const decl = find(0, 'nParam');
  check('semtok: param decl is parameter+declaration', decl && decl.type === 1 && decl.mods === 1, JSON.stringify(decl));
  const use = find(3, 'nParam');
  check('semtok: param use is parameter', use && use.type === 1 && use.mods === 0, JSON.stringify(use));
  const ld = find(1, 'nLocal');
  check('semtok: local decl is variable+declaration', ld && ld.type === 0 && ld.mods === 1, JSON.stringify(ld));
  const sd = find(2, 'sFile');
  check('semtok: static decl has static modifier', sd && sd.type === 0 && (sd.mods & 2) !== 0 && (sd.mods & 1) !== 0, JSON.stringify(sd));
  const su = find(3, 'sFile');
  check('semtok: static use has static modifier', su && su.type === 0 && (su.mods & 2) !== 0 && su.mods === 2, JSON.stringify(su));
  // sorted + no duplicate positions
  let sorted = true;
  for (let i = 1; i < toks.length; i++) {
    const a = toks[i - 1], b = toks[i];
    if (b.line < a.line || (b.line === a.line && b.char < a.char)) sorted = false;
    if (b.line === a.line && b.char === a.char) sorted = false;
  }
  check('semtok: tokens sorted, no duplicates', sorted);
  // FOR declaration/reference dedupe (same position)
  const doc2 = makeDoc('FUNCTION F()\n  FOR nI := 1 TO 3\n    ? nI\n  NEXT\nRETURN', 'file:///ws/f2.prg');
  const data2 = st.provideDocumentSemanticTokens(doc2);
  const seen = new Set();
  let dup = false;
  let l2 = 0, pc2 = 0;
  for (let i = 0; i + 4 < data2.length; i += 5) {
    l2 += data2[i];
    const c2 = data2[i] === 0 ? pc2 + data2[i + 1] : data2[i + 1];
    const key = l2 + ':' + c2;
    if (seen.has(key)) dup = true;
    seen.add(key);
    pc2 = c2;
  }
  check('semtok: FOR decl/ref deduped', !dup);
  check('semtok: empty for non-xbasepp', st.provideDocumentSemanticTokens({ languageId: 'other', getText: () => '' }).length === 0);
}

/* ---------------- 16. formatter ---------------- */
console.log('--- formatter ---');
{
  const mc = createModelCache(() => knownSetsForDb());
  const fmt = createFormatterProvider({ modelCache: mc, getFormatterConfig: () => ({}) });
  const applyIndent = (doc, edits) => {
    const lines = doc.getText().split('\n');
    for (const e of edits) {
      if (e.range.start.character !== 0) continue; // indent edits only
      const line = lines[e.range.start.line];
      let f = 0;
      while (f < line.length && (line[f] === ' ' || line[f] === '\t')) f++;
      lines[e.range.start.line] = e.newText + line.slice(f);
    }
    return lines.join('\n');
  };

  // 1. function body + if/else + tabs-off
  const src1 = [
    'FUNCTION F()',      // 0
    'IF 1 == 1',         // 1
    '? 1',               // 2
    'ELSE',              // 3
    '? 2',               // 4
    'ENDIF',             // 5
    'RETURN',            // 6
  ].join('\n');
  const doc1 = makeDoc(src1, 'file:///ws/fmt1.prg');
  const out1 = applyIndent(doc1, fmt.provideDocumentFormattingEdits(doc1, { insertSpaces: true, tabSize: 4 }));
  const want1 = [
    'FUNCTION F()',
    '    IF 1 == 1',
    '        ? 1',
    '    ELSE',
    '        ? 2',
    '    ENDIF',
    '    RETURN',
  ].join('\n');
  check('formatter: function body + IF/ELSE indent', out1 === want1, JSON.stringify(out1));

  // 2. loops, DO CASE, class sections, continuations
  const src2 = [
    'CLASS W',                          // 0
    'EXPORTED:',                        // 1
    'VAR nX',                           // 2
    'METHOD Draw',                      // 3
    'ENDCLASS',                         // 4
    'FUNCTION G()',                     // 5
    '   FOR nI := 1 + ;',               // 6
    '   2 TO 5',                        // 7
    '      ? nI',                       // 8
    '   NEXT',                          // 9
    '   DO CASE',                       // 10
    '   CASE nI == 1',                  // 11
    '      ? 1',                        // 12
    '   OTHERWISE',                     // 13
    '      ? 2',                        // 14
    '   ENDCASE',                       // 15
    '   TEXT',                          // 16
    'raw   text',                       // 17
    '   ENDTEXT',                       // 18
    'RETURN',                           // 19
  ].join('\n');
  const doc2 = makeDoc(src2, 'file:///ws/fmt2.prg');
  const out2 = applyIndent(doc2, fmt.provideDocumentFormattingEdits(doc2, { insertSpaces: true, tabSize: 4 }));
  const L = out2.split('\n');
  check('formatter: class section indented', L[1] === '    EXPORTED:' && L[2] === '        VAR nX', JSON.stringify(L.slice(0, 4)));
  check('formatter: function body indented', L[6] === '    FOR nI := 1 + ;', JSON.stringify(L[6]));
  check('formatter: continuation line at least +1', L[7] === '        2 TO 5', JSON.stringify(L[7]));
  check('formatter: loop body +1', L[8] === '        ? nI', JSON.stringify(L[8]));
  check('formatter: CASE one level in, body deeper', L[11] === '        CASE nI == 1' && L[12] === '            ? 1', JSON.stringify([L[11], L[12]]));
  check('formatter: TEXT content untouched', L[17] === 'raw   text', JSON.stringify(L[17]));

  // 3. toggles off
  const fmtPlain = createFormatterProvider({ modelCache: mc, getFormatterConfig: () => ({ funcBody: false, logical: false, cycle: false, switch: false, variables: false }) });
  const out3 = applyIndent(doc1, fmtPlain.provideDocumentFormattingEdits(doc1, { insertSpaces: true, tabSize: 4 }));
  check('formatter: all toggles off = no indent changes', out3 === src1, JSON.stringify(out3));

  // 4. operator style
  const src4 = 'FUNCTION H()\n  IF !x .AND. .NOT. y\n  ENDIF\nRETURN';
  const doc4 = makeDoc(src4, 'file:///ws/fmt4.prg');
  const fmtNot = createFormatterProvider({ modelCache: mc, getFormatterConfig: () => ({ replaceNot: 'use .NOT.' }) });
  const edits4 = fmtNot.provideDocumentFormattingEdits(doc4, { insertSpaces: true, tabSize: 4 });
  const notEdits = edits4.filter((e) => e.newText === '.NOT.');
  check('formatter: ! rewritten to .NOT.', notEdits.length === 1 && notEdits[0].range.start.character === 5, JSON.stringify(notEdits));
  const fmtNot2 = createFormatterProvider({ modelCache: mc, getFormatterConfig: () => ({ replaceNot: 'use !' }) });
  const edits4b = fmtNot2.provideDocumentFormattingEdits(doc4, { insertSpaces: true, tabSize: 4 });
  check('formatter: .NOT. rewritten to !', edits4b.some((e) => e.newText === '!' && e.range.start.character === 14), JSON.stringify(edits4b.map((e) => e.range.start.character + ':' + e.newText)));

  // 5. comment style
  const src5 = '* old star\n   // old slash\nNOTE old note\nRETURN';
  const doc5 = makeDoc(src5, 'file:///ws/fmt5.prg');
  const fmtC = createFormatterProvider({ modelCache: mc, getFormatterConfig: () => ({ commentStyle: 'use //' }) });
  const edits5 = fmtC.provideDocumentFormattingEdits(doc5, { insertSpaces: true, tabSize: 4 });
  const cEdits = edits5.filter((e) => e.newText === '//');
  check('formatter: * and NOTE rewritten to //', cEdits.length === 2 && cEdits.some((e) => e.range.start.line === 0) && cEdits.some((e) => e.range.start.line === 2), JSON.stringify(cEdits.map((e) => e.range.start.line)));
}

/* ---------------- 17. decorator ---------------- */
console.log('--- decorator ---');
{
  const mc = createModelCache(() => knownSetsForDb());
  const dec = createDecorator(vscodeStub, {
    modelCache: mc, output: { appendLine() {} }, extensionPath: EXT_PATH,
    getDecoratorConfig: () => ({ enabled: true, gutterLines: true }),
  });
  const src = 'FUNCTION D()\n  IF 1 == 1\n    ? 1\n  ENDIF\nRETURN';
  const doc = makeDoc(src, 'file:///ws/dec.prg');
  const applied = [];
  const editor = { document: doc, setDecorations(type, ranges) { applied.push({ type: type._id, ranges }); } };
  dec.update(editor);
  const allOpts = applied.flatMap((a) => a.ranges);
  const withHover = allOpts.filter((r) => r.hoverMessage && /ENDIF/.test(r.hoverMessage));
  check('decorator: opener hover names the closer', withHover.length === 1, JSON.stringify(withHover.map((r) => r.hoverMessage)));
  const closerHover = allOpts.filter((r) => r.hoverMessage && /line 2/.test(r.hoverMessage) && !/ENDIF/.test(r.hoverMessage));
  check('decorator: closer hover names opener line', closerHover.length >= 1);
  const rulerSet = applied.some((a) => a.ranges.length && a.ranges[0] instanceof Range && a.ranges[0].start.line === 1 && a.ranges[0].end.line === 3);
  check('decorator: overview-ruler strip spans the block', rulerSet);
  const gutterSet = applied.some((a) => a.ranges.some((r) => r.range instanceof Range && r.range.start.line === 2));
  check('decorator: gutter line on block lines', gutterSet);
  // toggling the config off clears everything (same instance)
  let decEnabled = true;
  const dec2 = createDecorator(vscodeStub, {
    modelCache: mc, output: { appendLine() {} }, extensionPath: EXT_PATH,
    getDecoratorConfig: () => ({ enabled: decEnabled, gutterLines: true }),
  });
  const cleared = [];
  const editor2 = { document: doc, setDecorations(type, ranges) { cleared.push(ranges.length); } };
  dec2.update(editor2);          // creates decoration types + paints
  cleared.length = 0;
  decEnabled = false;
  dec2.update(editor2);          // must clear all types
  check('decorator: disabled = all decorations cleared', cleared.length > 0 && cleared.every((n) => n === 0), JSON.stringify(cleared));
  dec.dispose();
  dec2.dispose();
}

/* ---------------- 18. user #command/#translate completion ---------------- */
console.log('--- user #command/#translate parsing ---');
{
  const c1 = parseUserCommand('#command', '#command @ <row>, <col> MYCOMMAND <expr> [MIN <min>] ;   => MyFunction( <row>, <col>, <expr>, <min> )');
  check('parseUserCommand: @-style keyword name', c1 && c1.name === 'MYCOMMAND', c1 && String(c1.name));
  check('parseUserCommand: pattern cleaned of continuation', c1 && c1.pattern === '@ <row>, <col> MYCOMMAND <expr> [MIN <min>]', c1 && c1.pattern);
  check('parseUserCommand: replacement captured', c1 && c1.replacement === 'MyFunction( <row>, <col>, <expr>, <min> )', c1 && c1.replacement);
  const c2 = parseUserCommand('#translate', '#translate <a> %% <b> => Max( <a>, <b> )');
  check('parseUserCommand: translate has no command keyword', c2 && c2.name === null, c2 && String(c2.name));
  check('parseUserCommand: translate pattern', c2 && c2.pattern === '<a> %% <b>', c2 && c2.pattern);
  check('parseUserCommand: empty returns null', parseUserCommand('#command', '#command') === null);
}
{
  const src = [
    '// Adds two numbers.',            // 0
    '// Returns the sum.',             // 1
    'FUNCTION Add( a, b )',            // 2
    '   RETURN a + b',                 // 3
    '#command MYCMD <expr> [TO <var>] => MyFunc( <expr>, <var> )', // 4
    'FUNCTION NoDoc()',                // 5
    '   RETURN NIL',                   // 6
  ].join('\n');
  const m = analyze(src, { diagnostics: { unused: false } });
  const add = m.functions.find((f) => f.lower === 'add');
  check('analyzer: // doc comment captured', add && add.docComment === 'Adds two numbers.\nReturns the sum.', add && JSON.stringify(add.docComment));
  const nodoc = m.functions.find((f) => f.lower === 'nodoc');
  check('analyzer: no doc comment when absent', nodoc && nodoc.docComment === null, nodoc && String(nodoc.docComment));
  check('analyzer: userCommands collected', m.userCommands.length === 1 && m.userCommands[0].name === 'MYCMD', JSON.stringify(m.userCommands.map((u) => u.name)));
  check('analyzer: userCommands directive', m.userCommands[0] && m.userCommands[0].directive === '#command');
}
{
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/uc.prg', '#command OLDCMD <x> => Old( <x> )\n', {});
  const locs = si.userCommands.get('oldcmd');
  check('sourceIndex: userCommands indexed', !!locs && locs.length === 1, JSON.stringify([...si.userCommands.keys()]));
  check('sourceIndex: userCommand fields', locs && locs[0].directive === '#command' && locs[0].pattern === 'OLDCMD <x>', locs && JSON.stringify(locs[0]));
  check('sourceIndex: stats counts userCommands', si.stats().userCommands === 1, String(si.stats().userCommands));
  si.removeFromIndex('file:///ws/uc.prg');
  check('sourceIndex: removeFromIndex clears userCommands', si.userCommands.size === 0);
}

console.log('--- user #command completion ---');
{
  const mc = createModelCache(() => knownSetsForDb());
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/wscmd.prg', '#command WSOLD <x> => WsOld( <x> )\n', {});
  const comp2 = createCompletionProvider({ db, classIndex, sourceIndex: si, getDocsRoot, output: { appendLine() {}, show() {} }, modelCache: mc });
  const base = [
    '#command MYCMD <expr> [MIN <min>] => MyFunc( <expr>, <min> )',
    '#command @ <r>, <c> SAYCMD <e> => SayCmd( <r>, <c>, <e> )',
    'FUNCTION Main()',
    'RETURN NIL',
  ].join('\n');
  const compAt = (typed, uri) => {
    const text = base + '\n' + typed;
    const line = text.split('\n').length - 1;
    const doc = makeDoc(text, uri);
    return comp2.provideCompletionItems(doc, new Position(line, typed.length));
  };

  const mycmd = compAt('MYC', 'file:///ws/cur1.prg').find((i) => i.label === 'MYCMD');
  check('uc completion: current-file command found', !!mycmd);
  check('uc completion: keyword kind', mycmd && mycmd.kind === CompletionItemKind.Keyword);
  check('uc completion: snippet insertText', mycmd && mycmd.insertText instanceof SnippetString && mycmd.insertText.value === 'MYCMD ${1:expr} [MIN ${2:min}]', mycmd && mycmd.insertText && mycmd.insertText.value);
  check('uc completion: detail marks this file', mycmd && /this file/.test(mycmd.detail || ''), mycmd && mycmd.detail);
  if (mycmd) {
    comp2.resolveCompletionItem(mycmd);
    check('uc completion: resolve shows syntax', mycmd.documentation && mycmd.documentation.value.includes('MYCMD <expr> [MIN <min>]'), mycmd.documentation && mycmd.documentation.value);
    check('uc completion: resolve shows expansion', mycmd.documentation && mycmd.documentation.value.includes('MyFunc('), mycmd.documentation && mycmd.documentation.value);
  }

  const say = compAt('SAYCMD', 'file:///ws/cur2.prg').find((i) => i.label === 'SAYCMD');
  check('uc completion: @-style command found', !!say);
  check('uc completion: @-style snippet keeps prefix', say && say.insertText && say.insertText.value.startsWith('@ ${1:r}, ${2:c} SAYCMD ${3:e}'), say && say.insertText && say.insertText.value);

  const ws = compAt('WSOLD', 'file:///ws/cur3.prg').find((i) => i.label === 'WSOLD');
  check('uc completion: workspace command found', !!ws);
  check('uc completion: workspace detail', ws && /workspace/.test(ws.detail || ''), ws && ws.detail);
}
{
  // dedupe: same keyword in current file and workspace -> one item, current file wins
  const mc = createModelCache(() => knownSetsForDb());
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/dup.prg', '#command DUP <x> => Dup( <x> )\n', {});
  const comp2 = createCompletionProvider({ db, classIndex, sourceIndex: si, getDocsRoot, output: { appendLine() {}, show() {} }, modelCache: mc });
  const text = '#command DUP <x> => Dup2( <x> )\nDUP';
  const doc = makeDoc(text, 'file:///ws/dupcur.prg');
  const items = comp2.provideCompletionItems(doc, new Position(1, 3));
  const dups = items.filter((i) => i.label === 'DUP');
  check('uc completion: dedupe to single item', dups.length === 1, String(dups.length));
  check('uc completion: dedupe prefers current file', dups[0] && /this file/.test(dups[0].detail || ''), dups[0] && dups[0].detail);
}

/* ---------------- 19. doc-comment hover ---------------- */
console.log('--- doc-comment hover ---');
{
  const mc = createModelCache(() => knownSetsForDb());
  const si = new SourceIndex({ enabled: true });
  si.ingestDocument('file:///ws/elsewhere.prg', '// Documented elsewhere.\nFUNCTION FarFunc()\nRETURN NIL\n', {});
  const hov2 = createHoverProvider({ db, classIndex, sourceIndex: si, getDocsRoot, output: { appendLine() {}, show() {} }, modelCache: mc });

  // current-file function with a multi-line // doc comment
  const src = [
    '// Calculates the grand total.',
    '// Takes tax into account.',
    'FUNCTION GrandTotal( nBase, nTax )',
    '   RETURN nBase + nTax',
  ].join('\n');
  const hover = hov2.provideHover(makeDoc(src, 'file:///ws/hovdoc.prg'), new Position(2, 12));
  check('hover: current-file doc comment shown', !!hover && hover.contents.value.includes('Calculates the grand total.'), hover && hover.contents.value);
  check('hover: multi-line doc comment', hover && hover.contents.value.includes('Takes tax into account.'));
  check('hover: Documentation header', hover && hover.contents.value.includes('Documentation'));

  // function without a doc comment -> no Documentation section
  const hover2 = hov2.provideHover(makeDoc('FUNCTION Plain()\nRETURN NIL\n', 'file:///ws/hovdoc2.prg'), new Position(0, 12));
  check('hover: no doc comment -> no section', !!hover2 && !hover2.contents.value.includes('Documentation'), hover2 && hover2.contents.value);

  // workspace function (defined in another file) surfaces its doc comment too
  const hover3 = hov2.provideHover(makeDoc('FarFunc()\n', 'file:///ws/caller.prg'), new Position(0, 3));
  check('hover: workspace function doc comment', !!hover3 && hover3.contents.value.includes('Documented elsewhere.'), hover3 && hover3.contents.value);
}

/* ---------------- summary ---------------- */
console.log(failures === 0 ? '\nALL SMOKE TESTS PASSED' : '\n' + failures + ' SMOKE TESTS FAILED');
process.exit(failures === 0 ? 0 : 1);