'use strict';
/**
 * extension.js — activation entry point. Wires the language database,
 * user-class index, and all providers/commands into VS Code.
 */
const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

const { Database } = require('./database');
const { ClassIndex } = require('./classIndex');
const { SourceIndex } = require('./sourceIndex');
const { createModelCache } = require('./modelCache');
const { createDiagnosticsProvider } = require('./diagnostics');
const { createCompletionProvider } = require('./completion');
const { createSignatureHelpProvider } = require('./signature');
const { createHoverProvider } = require('./hover');
const { createSymbolProvider } = require('./symbols');
const { createFoldingProvider } = require('./folding');
const { createLinkProvider } = require('./includeLinks');
const { createTaskProvider } = require('./taskProvider');
const { createDefinitionProvider } = require('./definition');
const { createReferenceProvider } = require('./references');
const { createRenameProvider } = require('./rename');
const { registerCommands } = require('./commands');
const { createDocsBrowser } = require('./docsBrowser');
const { createSemanticTokensProvider } = require('./semanticTokens');
const { createDecorator } = require('./decorator');
const { createFormatterProvider } = require('./formatter');
const { createStyleConfigurator } = require('./styleConfigurator');

let output = null;
let extensionPath = null;

function getDocsRoot() {
  const config = vscode.workspace.getConfiguration('xbasepp');
  let p = (config.get('docsPath') || '').trim();
  if (p) {
    if (!path.isAbsolute(p)) {
      const folders = vscode.workspace.workspaceFolders || [];
      if (folders.length) p = path.join(folders[0].uri.fsPath, p);
    }
    return p;
  }
  const folders = vscode.workspace.workspaceFolders || [];
  for (const f of folders) {
    const candidate = path.join(f.uri.fsPath, 'html');
    if (fs.existsSync(candidate)) return candidate;
  }
  // fallback: documentation bundled inside the extension folder itself
  if (extensionPath) {
    const bundled = path.join(extensionPath, 'html');
    if (fs.existsSync(bundled)) return bundled;
  }
  return null;
}

function activate(context) {
  extensionPath = context.extensionPath;
  output = vscode.window.createOutputChannel('Xbase++');
  context.subscriptions.push(output);

  const db = new Database(context.extensionPath);
  output.appendLine(
    `Xbase++ extension activated: ${db.stats().entries} symbols, ${db.stats().classes} classes, ` +
    `${db.stats().docPages} doc pages mapped.`
  );

  const classIndex = new ClassIndex(vscode, {
    enabled: vscode.workspace.getConfiguration('xbasepp').get('classIndex.enabled', true),
    glob: vscode.workspace.getConfiguration('xbasepp').get('classIndex.fileGlob', '**/*.prg'),
    maxFiles: vscode.workspace.getConfiguration('xbasepp').get('classIndex.maxFiles', 3000),
    log: (msg) => output.appendLine(msg),
  });

  const sourceIndex = new SourceIndex({
    enabled: vscode.workspace.getConfiguration('xbasepp').get('semanticIndex.enabled', true),
    glob: vscode.workspace.getConfiguration('xbasepp').get('semanticIndex.fileGlob', '**/*.{prg,ch}'),
    maxFiles: vscode.workspace.getConfiguration('xbasepp').get('semanticIndex.maxFiles', 3000),
    log: (msg) => output.appendLine(msg),
  });

  const docsBrowser = createDocsBrowser({ db, getDocsRoot, output });
  context.subscriptions.push(docsBrowser);

  // --- semantic analysis ---
  let knownSetsCache = null;
  function getKnownSets() {
    if (!knownSetsCache) knownSetsCache = diagnosticsProvider.knownSets();
    return knownSetsCache;
  }
  function invalidateKnownSets() { knownSetsCache = null; }

  const diagnosticsProvider = createDiagnosticsProvider(vscode, {
    db, classIndex, sourceIndex, output,
    getDiagConfig: () => {
      const c = vscode.workspace.getConfiguration('xbasepp');
      return {
        enabled: c.get('diagnostics.enabled', true),
        variables: c.get('diagnostics.variables', true),
        typeMismatch: c.get('diagnostics.typeMismatch', true),
        unknownFunctions: c.get('diagnostics.unknownFunctions', false),
        unusedSymbols: c.get('diagnostics.unusedSymbols', true),
        unusedFunctions: c.get('diagnostics.unusedFunctions', false),
      };
    },
  });
  context.subscriptions.push(diagnosticsProvider.collection);

  const modelCache = createModelCache(getKnownSets);

  const deps = {
    db, classIndex, sourceIndex, getDocsRoot, output, docsBrowser,
    modelCache, getKnownSets,
    getFormatterConfig: () => {
      const c = vscode.workspace.getConfiguration('xbasepp.formatter');
      return {
        funcBody: c.get('indent.funcBody', true),
        logical: c.get('indent.logical', true),
        cycle: c.get('indent.cycle', true),
        switch: c.get('indent.switch', true),
        case: c.get('indent.case', true),
        variables: c.get('indent.variables', true),
        replaceNot: c.get('replaceNot', 'ignore'),
        commentStyle: c.get('commentStyle', 'ignore'),
      };
    },
  };

  // --- providers ---
  const langSelector = { language: 'xbasepp', scheme: 'file' };
  const langSelectorAll = { language: 'xbasepp', scheme: '*' };
  const semanticTokensProvider = createSemanticTokensProvider(deps);

  context.subscriptions.push(
    vscode.languages.registerCompletionItemProvider(langSelectorAll, createCompletionProvider(deps), ':', '('),
    vscode.languages.registerSignatureHelpProvider(langSelectorAll, createSignatureHelpProvider(deps), '(', ','),
    vscode.languages.registerHoverProvider(langSelectorAll, createHoverProvider(deps)),
    vscode.languages.registerDocumentSymbolProvider(langSelectorAll, createSymbolProvider()),
    vscode.languages.registerFoldingRangeProvider(langSelectorAll, createFoldingProvider()),
    vscode.languages.registerDocumentLinkProvider(langSelector, createLinkProvider()),
    vscode.languages.registerDefinitionProvider(langSelectorAll, createDefinitionProvider(deps)),
    vscode.languages.registerReferenceProvider(langSelectorAll, createReferenceProvider(deps)),
    vscode.languages.registerRenameProvider(langSelectorAll, createRenameProvider(deps)),
    vscode.languages.registerDocumentSemanticTokensProvider(
      langSelectorAll, semanticTokensProvider, semanticTokensProvider.legend
    ),
    vscode.languages.registerDocumentFormattingEditProvider(langSelectorAll, createFormatterProvider(deps))
  );

  // --- block decorator (colored control-structure pairing) ---
  const decorator = createDecorator(vscode, {
    modelCache, output, extensionPath,
    getDecoratorConfig: () => {
      const c = vscode.workspace.getConfiguration('xbasepp');
      return {
        enabled: c.get('decorator.enabled', true),
        gutterLines: c.get('decorator.gutterLines', true),
      };
    },
  });
  context.subscriptions.push({ dispose: () => decorator.dispose() });
  context.subscriptions.push(
    vscode.window.onDidChangeActiveTextEditor((editor) => decorator.update(editor)),
    vscode.workspace.onDidChangeTextDocument((e) => decorator.schedule(e.document)),
    vscode.workspace.onDidOpenTextDocument((doc) => decorator.schedule(doc))
  );
  if (vscode.window.activeTextEditor) decorator.update(vscode.window.activeTextEditor);

  // --- code style configurator ---
  const styleConfigurator = createStyleConfigurator({ output });
  context.subscriptions.push(
    vscode.commands.registerCommand('xbasepp.configureFormatter', () => styleConfigurator.open())
  );

  // --- tasks ---
  context.subscriptions.push(
    vscode.tasks.registerTaskProvider('xpp', createTaskProvider(deps))
  );

  // --- commands ---
  registerCommands(context, deps);

  // --- user-class indexing + semantic workspace index ---
  const cfg = vscode.workspace.getConfiguration('xbasepp');
  const indexAll = async () => {
    try {
      if (cfg.get('classIndex.enabled', true)) await classIndex.indexWorkspace();
      invalidateKnownSets();
      if (sourceIndex.opts.enabled) {
        await sourceIndex.indexWorkspace(vscode, getKnownSets());
        invalidateKnownSets();
      }
    } catch (e) {
      output.appendLine('Index error: ' + e);
    }
  };
  if (cfg.get('classIndex.enabled', true) || sourceIndex.opts.enabled) {
    // defer indexing slightly so activation stays fast
    setTimeout(indexAll, 2000);
  }

  context.subscriptions.push(
    vscode.workspace.onDidSaveTextDocument((doc) => {
      if (doc.languageId !== 'xbasepp') return;
      classIndex.updateDocument(doc.uri).catch(() => { /* ignore */ });
      try {
        sourceIndex.ingestDocument(doc.uri.toString(), doc.getText(), getKnownSets());
        invalidateKnownSets();
      } catch (e) { /* ignore */ }
      modelCache.forget(doc.uri);
      diagnosticsProvider.analyzeDocument(doc);
    }),
    vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.languageId !== 'xbasepp') return;
      modelCache.forget(e.document.uri);
      diagnosticsProvider.schedule(e.document);
      decorator.schedule(e.document);
    }),
    vscode.workspace.onDidOpenTextDocument((doc) => {
      if (doc.languageId === 'xbasepp') diagnosticsProvider.analyzeDocument(doc);
    }),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      if (doc.languageId === 'xbasepp') {
        diagnosticsProvider.forget(doc.uri);
        modelCache.forget(doc.uri);
      }
    }),
    vscode.workspace.onDidChangeConfiguration((e) => {
      if (!e.affectsConfiguration('xbasepp')) return;
      invalidateKnownSets();
      modelCache.clear();
      for (const doc of vscode.workspace.textDocuments) {
        if (doc.languageId === 'xbasepp') diagnosticsProvider.analyzeDocument(doc);
      }
      if (vscode.window.activeTextEditor) decorator.update(vscode.window.activeTextEditor);
    })
  );

  output.appendLine(`Documentation root: ${getDocsRoot() || '(not set)'}`);
}

function deactivate() {}

module.exports = { activate, deactivate };