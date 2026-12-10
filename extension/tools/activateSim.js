'use strict';
/* activateSim.js — loads src/extension.js against a full vscode stub and
 * runs activate() to prove the wiring (providers, commands, decorator,
 * semantic tokens, formatter, style configurator) doesn't throw. */
const Module = require('module');

/* ---------- minimal value types ---------- */
class Position { constructor(l, c) { this.line = l; this.character = c; } }
class Range {
  constructor(a, b, c, d) {
    if (a instanceof Position) { this.start = a; this.end = b; }
    else { this.start = new Position(a, b); this.end = new Position(c, d); }
  }
}
class Uri {
  constructor(fsPath) { this.fsPath = fsPath; this.scheme = 'file'; }
  static file(p) { return new Uri(p); }
  static parse(p) { return new Uri(p); }
  toString() { return 'file://' + this.fsPath; }
}
class Diagnostic {
  constructor(range, message) { this.range = range; this.message = message; }
}
const DiagnosticSeverity = { Error: 0, Warning: 1, Information: 2, Hint: 3 };
const CompletionItemKind = { Function: 1, Variable: 5, Class: 6, Keyword: 13, Snippet: 14, Color: 15, Reference: 17, Text: 0, Method: 0 };
const SnippetString = class { constructor(v) { this.value = v; } };
const MarkdownString = class { constructor(v) { this.value = v || ''; } };
const WorkspaceEdit = class { replace() {} insert() {} delete() {} };
const ConfigurationTarget = { Global: 1, Workspace: 2, WorkspaceFolder: 3 };
const ViewColumn = { One: 1, Two: 2, Beside: 2 };

/* ---------- event helper ---------- */
function event() { return { dispose() {} }; }

/* ---------- vscode stub ---------- */
const registered = { providers: [], commands: [], decorations: [], tasks: 0 };

// Config store so we can prove settings actually reach the providers.
// Keys are dotted paths relative to the section passed to getConfiguration.
const configStore = new Map();
function makeConfig(section) {
  const prefix = section ? section + '.' : '';
  return {
    get: (key, dflt) => {
      const full = prefix + key;
      return configStore.has(full) ? configStore.get(full) : dflt;
    },
    update: (key, val) => { configStore.set(prefix + key, val); return Promise.resolve(); },
  };
}

const vscodeStub = {
  Position, Range, Uri, Diagnostic, DiagnosticSeverity, WorkspaceEdit,
  SnippetString, MarkdownString, CompletionItemKind, ConfigurationTarget, ViewColumn,
  DocumentSymbol: class { constructor(n, d, k) { this.name = n; this.detail = d; this.kind = k; } },
  SymbolKind: { Function: 10, Variable: 12, Class: 4, Method: 5, Property: 6 },
  FoldingRange: class { constructor(s, e) { this.start = s; this.end = e; } },
  FoldingRangeKind: { Region: 0 },
  DocumentLink: class { constructor(r, t) { this.range = r; this.target = t; } },
  SignatureHelp: class {}, SignatureInformation: class { constructor(l) { this.label = l; } },
  ParameterInformation: class { constructor(l) { this.label = l; } },
  CompletionItem: class { constructor(l, k) { this.label = l; this.kind = k; } },
  Hover: class { constructor(c, r) { this.contents = c; this.range = r; } },
  Location: class { constructor(u, r) { this.uri = u; this.range = r; } },
  Task: class { constructor(t, sc, exec, pr) { this.name = t; } },
  ProcessExecution: class { constructor(c, a) { this.command = c; this.args = a; } },
  ShellExecution: class { constructor(c) { this.commandLine = c; } },
  TaskScope: { Workspace: 1, Global: 2 },
  TaskRevealKind: { Always: 1, Silent: 2, Never: 3 },
  TaskPanelKind: { Shared: 1, Dedicated: 2 },
  workspace: {
    workspaceFolders: [],
    textDocuments: [],
    getConfiguration: (section) => makeConfig(section),
    findFiles: async () => [],
    openTextDocument: async () => { throw new Error('nope'); },
    onDidChangeTextDocument: event,
    onDidOpenTextDocument: event,
    onDidSaveTextDocument: event,
    onDidCloseTextDocument: event,
    onDidChangeConfiguration: event,
    onDidChangeWorkspaceFolders: event,
  },
  window: {
    activeTextEditor: null,
    visibleTextEditors: [],
    createTextEditorDecorationType: (opts) => { const d = { opts, dispose() {} }; registered.decorations.push(d); return d; },
    createOutputChannel: () => ({ appendLine() {}, append() {}, show() {}, dispose() {}, clear() {} }),
    onDidChangeActiveTextEditor: event,
    onDidChangeVisibleTextEditors: event,
    showErrorMessage: () => {},
    showInformationMessage: () => {},
    showWarningMessage: () => {},
    showInputBox: async () => undefined,
    createWebviewPanel: () => ({
      webview: { html: '', onDidReceiveMessage: event, postMessage: () => Promise.resolve() },
      reveal() {}, dispose() {}, onDidDispose: event,
    }),
  },
  commands: {
    registerCommand: (id) => { registered.commands.push(id); return { dispose() {} }; },
    executeCommand: () => Promise.resolve(),
  },
  languages: {
    createDiagnosticCollection: () => ({
      set() {}, get: () => [], delete() {}, clear() {}, dispose() {},
    }),
    registerCompletionItemProvider: () => ({ dispose() {} }),
    registerSignatureHelpProvider: () => ({ dispose() {} }),
    registerHoverProvider: () => ({ dispose() {} }),
    registerDocumentSymbolProvider: () => ({ dispose() {} }),
    registerFoldingRangeProvider: () => ({ dispose() {} }),
    registerDocumentLinkProvider: () => ({ dispose() {} }),
    registerDefinitionProvider: () => ({ dispose() {} }),
    registerReferenceProvider: () => ({ dispose() {} }),
    registerRenameProvider: () => ({ dispose() {} }),
    registerDocumentSemanticTokensProvider: (sel, prov) => {
      registered.providers.push('semanticTokens');
      // prove the provider produces a valid delta stream for a sample doc
      const data = prov.provideDocumentSemanticTokens({
        languageId: 'xbasepp',
        getText: () => 'FUNCTION A( nP )\n  LOCAL nL := 1\n  STATIC sX := 2\n  ? nP, nL, sX\nRETURN\n',
      });
      const isStream = (data instanceof Uint32Array) || Array.isArray(data);
      if (!isStream || data.length % 5 !== 0) throw new Error('semantic tokens: bad stream');
      return { dispose() {} };
    },
    registerDocumentFormattingEditProvider: (sel, prov) => {
      registered.providers.push('formatting');
      registered.formatter = prov; // capture for the wiring assertions below
      // prove the formatter returns well-shaped edits
      const edits = prov.provideDocumentFormattingEdits({
        languageId: 'xbasepp',
        getText: () => 'FUNCTION A()\nIF 1 == 1\n? 1\nENDIF\nRETURN\n',
      }, { insertSpaces: true, tabSize: 4 });
      if (!Array.isArray(edits)) throw new Error('formatter: bad return');
      for (const e of edits) {
        if (!e.range || typeof e.newText !== 'string') throw new Error('formatter: bad edit shape');
      }
      return { dispose() {} };
    },
    registerTaskProvider: () => { registered.tasks++; return { dispose() {} }; },
  },
  tasks: { registerTaskProvider: () => { registered.tasks++; return { dispose() {} }; } },
  env: { openExternal: async () => true },
};

/* ---------- load extension.js with 'vscode' mapped to the stub ---------- */
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === 'vscode') return vscodeStub;
  return origLoad.apply(this, arguments);
};

// Provide an active editor so the decorator initializes its decoration types
// during activation (proves the lazy-init path runs without throwing).
vscodeStub.window.activeTextEditor = {
  document: {
    languageId: 'xbasepp',
    uri: Uri.file('file.prg'),
    getText: () => 'FUNCTION A()\n  IF 1 == 1\n    ? 1\n  ENDIF\nRETURN\n',
    lineCount: 6,
  },
  edit: () => Promise.resolve(true),
  setDecorations: () => {},
};

const ext = require('../src/extension.js');
const context = {
  extensionPath: require('path').join(__dirname, '..'),
  subscriptions: [],
};

try {
  ext.activate(context);
} catch (e) {
  console.error('ACTIVATE THREW:', e && e.stack ? e.stack : e);
  process.exit(1);
}

/* ---------- assertions ---------- */
let fail = 0;
function check(name, cond, extra) {
  if (cond) console.log('  ok  ' + name);
  else { console.log('  FAIL ' + name + (extra ? ' — ' + extra : '')); fail++; }
}

console.log('--- activation simulation ---');
check('activate() did not throw', true);
check('subscriptions registered', context.subscriptions.length > 0, String(context.subscriptions.length));
check('semantic tokens provider registered', registered.providers.includes('semanticTokens'));
check('formatting provider registered', registered.providers.includes('formatting'));
check('style configurator command registered', registered.commands.includes('xbasepp.configureFormatter'));
check('decoration types created (decorator)', registered.decorations.length > 0, String(registered.decorations.length));
check('task provider registered', registered.tasks > 0);

// exercise the style configurator command path (webview open) without crashing
try {
  // re-invoke via the registered command isn't wired in the stub; instead require the module
  const { createStyleConfigurator } = require('../src/styleConfigurator');
  const sc = createStyleConfigurator({ output: { appendLine() {} } });
  sc.open();
  check('style configurator opens webview', true);
} catch (e) {
  check('style configurator opens webview', false, e.message);
}

// End-to-end: a setting declared in package.json must actually reach the
// formatter. Disabling indent.funcBody must stop function-body indentation.
// (This is the wiring that getFormatterConfig in extension.js provides.)
try {
  // RETURN (line 4) sits inside the function body but outside any control
  // block, so it is indented if and only if indent.funcBody is on.
  const src = 'FUNCTION A()\nIF 1 == 1\n? 1\nENDIF\nRETURN\n';
  // modelCache keys on document.uri.toString() and reads document.version —
  // real VS Code documents always provide these.
  const doc = {
    languageId: 'xbasepp',
    version: 1,
    uri: Uri.file('wiringTest.prg'),
    getText: () => src,
    lineCount: src.split('\n').length,
  };
  const opts = { insertSpaces: true, tabSize: 4 };
  const returnIndented = (edits) => edits.some((e) => e.range.start.line === 4 && e.newText.length > 0);

  configStore.set('xbasepp.formatter.indent.funcBody', true);
  const onIndented = returnIndented(registered.formatter.provideDocumentFormattingEdits(doc, opts));

  configStore.set('xbasepp.formatter.indent.funcBody', false);
  const offIndented = returnIndented(registered.formatter.provideDocumentFormattingEdits(doc, opts));

  check('formatter honors indent.funcBody=true', onIndented);
  check('formatter honors indent.funcBody=false', !offIndented);
} catch (e) {
  check('formatter config wiring', false, e.message);
}

console.log(fail === 0 ? '\nACTIVATION SIM PASSED' : '\n' + fail + ' ACTIVATION SIM FAILURES');
process.exit(fail === 0 ? 0 : 1);