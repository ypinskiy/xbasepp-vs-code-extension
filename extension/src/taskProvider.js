'use strict';
/**
 * taskProvider.js — contributes the `xpp` task type: compile the active
 * file with the Xbase++ compiler (XPP.EXE). No error-format parsing is
 * attempted (that would require compiler-specific knowledge).
 */
const vscode = require('vscode');

function createTaskProvider(deps) {
  function buildTask(file) {
    const config = vscode.workspace.getConfiguration('xbasepp');
    const compiler = config.get('compilerPath', 'XPP.EXE');
    const args = (config.get('compilerArgs', []) || []).slice();
    if (file) args.push('"' + file + '"');
    const definition = { type: 'xpp', file: file || '' };
    const execution = new vscode.ProcessExecution(compiler, args);
    const task = new vscode.Task(
      definition,
      vscode.TaskScope.Workspace,
      file ? 'xpp: compile ' + file.split(/[\\/]/).pop() : 'xpp: compile (configure a file)',
      'xpp',
      execution,
      '$xpp'
    );
    task.presentationOptions = {
      clear: true,
      reveal: vscode.TaskRevealKind.Always,
      panel: vscode.TaskPanelKind.Shared,
      echo: false,
    };
    return task;
  }

  function provideTasks() {
    const editor = vscode.window.activeTextEditor;
    const file = editor && editor.document.languageId === 'xbasepp'
      ? editor.document.uri.fsPath
      : null;
    return [buildTask(file)];
  }

  function resolveTask(task) {
    const file = (task.definition && task.definition.file) || undefined;
    return buildTask(file);
  }

  return { provideTasks, resolveTask };
}

module.exports = { createTaskProvider };