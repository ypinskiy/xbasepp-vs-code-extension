'use strict';
/**
 * commands.js — user-facing commands:
 *  - xbasepp.openDocumentation  (prompt for a symbol, open its HTML page)
 *  - xbasepp.openDocForKey      (internal: open a resolved doc key)
 *  - xbasepp.stats              (database statistics)
 *  - xbasepp.reindexUserClasses (rebuild the workspace class index)
 */
const vscode = require('vscode');

function registerCommands(context, deps) {
  const { db, classIndex, sourceIndex, getDocsRoot, output, docsBrowser } = deps;

  function openDocByKey(key) {
    if (!key) return;
    docsBrowser.showKey(key);
  }

  context.subscriptions.push(
    vscode.commands.registerCommand('xbasepp.openDocumentation', async () => {
      const name = await vscode.window.showInputBox({
        prompt: 'Xbase++ symbol (function, command, or Class:member)',
        placeHolder: 'e.g. DbUseArea, USE, XbpDialog:create',
        value: '',
      });
      if (name) openDocByKey(name.trim());
    }),
    vscode.commands.registerCommand('xbasepp.openDocForKey', (key) => openDocByKey(key)),
    vscode.commands.registerCommand('xbasepp.openDocHome', () => docsBrowser.showHome()),
    vscode.commands.registerCommand('xbasepp.stats', () => {
      const s = db.stats();
      const ci = classIndex ? classIndex.stats() : { classes: 0, varBindings: 0 };
      const si = sourceIndex ? sourceIndex.stats() : { files: 0, functions: 0, classes: 0, variables: 0 };
      const root = getDocsRoot();
      const lines = [
        `Language entries: ${s.entries} (${Object.entries(s.kinds).map(([k, v]) => k + ':' + v).join(', ')})`,
        `Built-in classes: ${s.classes}`,
        `Documentation pages mapped: ${s.docPages} (${s.docKeys} keys)`,
        `Keyword index entries: ${s.keywords}`,
        `User classes indexed: ${ci.classes} (${ci.varBindings} variable bindings)`,
        `Semantic index: ${si.files} files, ${si.functionDefs} function defs (${si.functions} names), ${si.classes} classes, ${si.variables} variables`,
        `Documentation root: ${root || 'not set — configure "xbasepp.docsPath" or place an html/ folder in the workspace'}`,
      ];
      output.show();
      output.appendLine('Xbase++ language database:');
      for (const l of lines) output.appendLine('  ' + l);
      vscode.window.showInformationMessage('Xbase++: database statistics shown in the "Xbase++" output channel.');
    }),
    vscode.commands.registerCommand('xbasepp.reindexUserClasses', async () => {
      await classIndex.indexWorkspace();
      const ci = classIndex.stats();
      let msg = `Xbase++: re-indexed ${ci.classes} user classes.`;
      if (sourceIndex && sourceIndex.opts.enabled) {
        await sourceIndex.indexWorkspace(vscode, deps.getKnownSets ? deps.getKnownSets() : undefined);
        const si = sourceIndex.stats();
        msg += ` Semantic index: ${si.files} files, ${si.functionDefs} functions.`;
      }
      vscode.window.showInformationMessage(msg);
    })
  );
}

module.exports = { registerCommands };