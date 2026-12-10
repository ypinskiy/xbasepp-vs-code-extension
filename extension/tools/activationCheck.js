'use strict';
/* Activation simulation: loads extension.js against a stubbed vscode API
   and verifies activate() completes and registers all providers/commands. */
const Module = require('module');

class Position { constructor(l, c) { this.line = l; this.character = c; } }
class Range {
  constructor(a, b, c, d) {
    if (a && a.line !== undefined && b && b.line !== undefined) { this.start = a; this.end = b; }
    else { this.start = new Position(a, b); this.end = new Position(c, d); }
  }
}
const Uri = {
  file(p) { return { fsPath: p, scheme: 'file', toString: () => 'file:///' + String(p).replace(/\\/g, '/') }; },
  parse(p) { return Uri.file(p); },
};
class Location { constructor(u, r) { this.uri = u; this.range = r; } }
class Diagnostic { constructor(r, m, s) { this.range = r; this.message = m; this.severity = s; } }
class WorkspaceEdit { constructor() { this.entries = []; } replace(u, r, t) { this.entries.push({ u, r, t }); } }
class MarkdownString {
  constructor(v) { this.value = v || ''; }
  appendText(t) { this.value += t; return this; }
  appendMarkdown(t) { this.value += t; return this; }
  appendCodeblock(c) { this.value += c; return this; }
}
class CompletionItem { constructor(l, k) { this.label = l; this.kind = k; } }
const CompletionItemKind = { Text: 0, Method: 1, Function: 2, Variable: 5, Class: 6, Keyword: 13, Constant: 20, Property: 9 };
class SnippetString { constructor(v) { this.value = v; } }
class DocumentSymbol { constructor(n, d, k, r, s) { this.name = n; this.detail = d; this.kind = k; this.range = r; this.selectionRange = s; this.children = []; } }
const SymbolKind = { Function: 2, Variable: 5, Class: 6, Method: 1, Constant: 20, Property: 9, Namespace: 3 };
class FoldingRange { constructor(s, e) { this.start = s; this.end = e; } }
class DocumentLink { constructor(r, t) { this.range = r; this.target = t; } }
class SignatureHelp { constructor(s, a, p) { this.signatures = s; this.activeSignature = a; this.activeParameter = p; } }
class SignatureInformation { constructor(l) { this.label = l; this.parameters = []; } }
class ParameterInformation { constructor(l) { this.label = l; } }
class Hover { constructor(c) { this.contents = c; } }
class TreeItem { constructor(l) { this.label = l; } }
class ThemeIcon { constructor(i) { this.id = i; } }

const registered = [];
const providers = [];
const vscodeStub = {
  Position, Range, Uri, Location, Diagnostic,
  DiagnosticSeverity: { Error: 0, Warning: 1, Information: 2, Hint: 3 },
  WorkspaceEdit, MarkdownString, CompletionItem, CompletionItemKind, SnippetString,
  DocumentSymbol, SymbolKind, FoldingRange, DocumentLink,
  SignatureHelp, SignatureInformation, ParameterInformation, Hover, TreeItem, ThemeIcon,
  ViewColumn: { One: 1, Two: 2 },
  ConfigurationTarget: { Global: 1 },
  EventEmitter: class { constructor() { this.event = () => ({ dispose() {} }); } fire() {} dispose() {} },
  workspace: {
    getConfiguration: () => ({ get: (k, d) => d }),
    workspaceFolders: [{ uri: Uri.file('C:/fake/ws') }],
    textDocuments: [],
    findFiles: async () => [],
    openTextDocument: async () => { throw new Error('no'); },
    onDidSaveTextDocument: () => ({ dispose() {} }),
    onDidChangeTextDocument: () => ({ dispose() {} }),
    onDidOpenTextDocument: () => ({ dispose() {} }),
    onDidCloseTextDocument: () => ({ dispose() {} }),
    onDidChangeConfiguration: () => ({ dispose() {} }),
  },
  window: {
    activeTextEditor: null,
    createOutputChannel: () => ({ appendLine() {}, show() {}, dispose() {} }),
    showInformationMessage: () => {},
    showErrorMessage: () => {},
    showInputBox: async () => null,
    createWebviewPanel: () => ({
      webview: {
        html: '', options: {}, asWebviewUri: (u) => u, cspSource: 'x',
        onDidReceiveMessage: () => ({ dispose() {} }), postMessage: async () => true,
      },
      onDidDispose: () => ({ dispose() {} }), dispose() {}, reveal() {}, visible: false,
      onDidChangeViewState: () => ({ dispose() {} }),
    }),
    registerWebviewViewProvider: () => ({ dispose() {} }),
  },
  commands: { registerCommand: (id) => { registered.push(id); return { dispose() {} }; } },
  languages: {
    createDiagnosticCollection: () => ({ set() {}, delete() {}, clear() {}, dispose() {} }),
    registerCompletionItemProvider: (sel, p) => { providers.push('completion'); return { dispose() {} }; },
    registerSignatureHelpProvider: (sel, p) => { providers.push('signature'); return { dispose() {} }; },
    registerHoverProvider: (sel, p) => { providers.push('hover'); return { dispose() {} }; },
    registerDocumentSymbolProvider: (sel, p) => { providers.push('symbols'); return { dispose() {} }; },
    registerFoldingRangeProvider: (sel, p) => { providers.push('folding'); return { dispose() {} }; },
    registerDocumentLinkProvider: (sel, p) => { providers.push('links'); return { dispose() {} }; },
    registerDefinitionProvider: (sel, p) => { providers.push('definition'); return { dispose() {} }; },
    registerReferenceProvider: (sel, p) => { providers.push('references'); return { dispose() {} }; },
    registerRenameProvider: (sel, p) => { providers.push('rename'); return { dispose() {} }; },
  },
  tasks: { registerTaskProvider: () => ({ dispose() {} }) },
  env: { openExternal: async () => true },
};

const origLoad = Module._load;
Module._load = function (r) { if (r === 'vscode') return vscodeStub; return origLoad.apply(this, arguments); };

const ext = require('../src/extension');
const context = { extensionPath: require('path').resolve(__dirname, '..'), subscriptions: [] };
ext.activate(context);

const expectedProviders = ['completion', 'signature', 'hover', 'symbols', 'folding', 'links', 'definition', 'references', 'rename'];
const missing = expectedProviders.filter((p) => !providers.includes(p));
const expectedCommands = ['xbasepp.openDocumentation', 'xbasepp.openDocForKey', 'xbasepp.openDocHome', 'xbasepp.stats', 'xbasepp.reindexUserClasses'];
const missingCmds = expectedCommands.filter((c) => !registered.includes(c));

if (missing.length || missingCmds.length) {
  console.error('ACTIVATION INCOMPLETE — missing providers:', missing, 'missing commands:', missingCmds);
  process.exit(1);
}
console.log('ACTIVATION OK');
console.log('  providers:', providers.join(', '));
console.log('  commands:', registered.join(', '));
console.log('  subscriptions:', context.subscriptions.length);