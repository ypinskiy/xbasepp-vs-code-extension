'use strict';
/**
 * styleConfigurator.js — webview "code style configurator" for the
 * Xbase++ formatter.
 *
 * Mirrors the classic Harbour-style formatter configurator: checkboxes for
 * the indentation toggles and radio groups for the operator/comment style
 * replacements. Changes are written to VS Code settings (workspace or user
 * scope) and take effect immediately for subsequent formats.
 */
const vscode = require('vscode');

const SECTION = 'xbasepp.formatter';

const INDENT_OPTIONS = [
  { key: 'indent.funcBody', label: 'Function / procedure / method bodies and CLASS blocks' },
  { key: 'indent.logical', label: 'Logical blocks — IF/ELSE/ENDIF, BEGIN SEQUENCE, #region' },
  { key: 'indent.cycle', label: 'Loops — FOR…NEXT, DO WHILE, SCAN…ENDSCAN' },
  { key: 'indent.switch', label: 'DO CASE / SWITCH structure' },
  { key: 'indent.case', label: 'Bodies inside each CASE / OTHERWISE (needs DO CASE/SWITCH)' },
  { key: 'indent.variables', label: 'CLASS member declarations inside EXPORTED:/PROTECTED:/HIDDEN:' },
];

const REPLACE_NOT_OPTIONS = [
  { value: 'ignore', label: 'Keep as written' },
  { value: 'use .NOT.', label: 'Always use .NOT.' },
  { value: 'use !', label: 'Always use !' },
];

const COMMENT_OPTIONS = [
  { value: 'ignore', label: 'Keep as written' },
  { value: 'use //', label: 'Always use //' },
  { value: 'use &&', label: 'Always use &&' },
  { value: 'use *', label: 'Always use *' },
];

function currentValues() {
  const c = vscode.workspace.getConfiguration(SECTION);
  const out = {};
  for (const o of INDENT_OPTIONS) out[o.key] = c.get(o.key, true);
  out.replaceNot = c.get('replaceNot', 'ignore');
  out.commentStyle = c.get('commentStyle', 'ignore');
  return out;
}

function html(values, hasWorkspace) {
  const indentRows = INDENT_OPTIONS.map((o) =>
    `<label class="row"><input type="checkbox" data-key="${o.key}" ${values[o.key] !== false ? 'checked' : ''}> ` +
    `<span>${o.label}</span></label>`).join('\n');
  const notRows = REPLACE_NOT_OPTIONS.map((o) =>
    `<label class="row"><input type="radio" name="replaceNot" value="${o.value}" ${values.replaceNot === o.value ? 'checked' : ''}> ` +
    `<span>${o.label}</span></label>`).join('\n');
  const commentRows = COMMENT_OPTIONS.map((o) =>
    `<label class="row"><input type="radio" name="commentStyle" value="${o.value}" ${values.commentStyle === o.value ? 'checked' : ''}> ` +
    `<span>${o.label}</span></label>`).join('\n');

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
<style>
  body { font-family: var(--vscode-font-family); color: var(--vscode-foreground);
         background: var(--vscode-editor-background); padding: 16px 20px; font-size: 13px; }
  h1 { font-size: 15px; margin: 0 0 4px 0; }
  p.hint { color: var(--vscode-descriptionForeground); margin: 0 0 16px 0; }
  h2 { font-size: 13px; margin: 18px 0 6px 0; border-bottom: 1px solid var(--vscode-panel-border); padding-bottom: 4px; }
  .row { display: flex; align-items: center; gap: 8px; padding: 3px 0; cursor: pointer; }
  .row input { margin: 0; }
  .scope { margin: 16px 0; padding: 10px 12px; border: 1px solid var(--vscode-panel-border); border-radius: 4px; }
  .actions { display: flex; gap: 8px; margin-top: 18px; }
  button { background: var(--vscode-button-background); color: var(--vscode-button-foreground);
           border: none; padding: 6px 14px; border-radius: 2px; cursor: pointer; font-size: 13px; }
  button.secondary { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
  button:hover { opacity: 0.9; }
  #status { margin-top: 10px; color: var(--vscode-charts-green, #3fb950); min-height: 16px; }
  code { background: var(--vscode-textCodeBlock-background); padding: 1px 4px; border-radius: 3px; }
</style>
</head>
<body>
<h1>Xbase++ code style configurator</h1>
<p class="hint">Settings for the formatter (<em>Shift+Alt+F</em> / <em>Format Document</em>).
Changes are saved to <code>${SECTION}</code> in VS Code settings.</p>

<h2>Indentation</h2>
${indentRows}

<h2>Logical NOT operator</h2>
${notRows}

<h2>Line-leading comments</h2>
<p class="hint">Rewrites <code>*</code>, <code>//</code>, <code>&amp;&amp;</code> and <code>NOTE</code> comment starts.</p>
${commentRows}

<div class="scope">
  <label class="row"><input type="radio" name="scope" value="workspace" ${hasWorkspace ? 'checked' : ''} ${hasWorkspace ? '' : 'disabled'}>
  <span>Workspace settings (<code>.vscode/settings.json</code>)</span></label>
  <label class="row"><input type="radio" name="scope" value="global" ${hasWorkspace ? '' : 'checked'}>
  <span>User settings (global)</span></label>
</div>

<div class="actions">
  <button id="save">Save</button>
  <button id="openSettings" class="secondary">Open settings.json</button>
</div>
<div id="status"></div>

<script>
  const vscode = acquireVsCodeApi();
  document.getElementById('save').addEventListener('click', () => {
    const values = {};
    document.querySelectorAll('input[data-key]').forEach((el) => { values[el.dataset.key] = el.checked; });
    values.replaceNot = document.querySelector('input[name="replaceNot"]:checked').value;
    values.commentStyle = document.querySelector('input[name="commentStyle"]:checked').value;
    const scopeEl = document.querySelector('input[name="scope"]:checked');
    vscode.postMessage({ type: 'save', values, scope: scopeEl ? scopeEl.value : 'workspace' });
  });
  document.getElementById('openSettings').addEventListener('click', () => {
    vscode.postMessage({ type: 'openSettings' });
  });
  window.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'saved') {
      document.getElementById('status').textContent = 'Saved — the formatter uses the new style on the next format.';
    }
  });
</script>
</body>
</html>`;
}

function createStyleConfigurator(deps) {
  const { output } = deps;
  /** @type {vscode.WebviewPanel|null} */
  let panel = null;

  function applySave(values, scope) {
    const target = scope === 'global' || !vscode.workspace.workspaceFolders
      ? vscode.ConfigurationTarget.Global
      : vscode.ConfigurationTarget.WorkspaceFolder || vscode.ConfigurationTarget.Global;
    const c = vscode.workspace.getConfiguration(SECTION);
    const jobs = [];
    for (const o of INDENT_OPTIONS) jobs.push(c.update(o.key, values[o.key] !== false, target));
    jobs.push(c.update('replaceNot', values.replaceNot || 'ignore', target));
    jobs.push(c.update('commentStyle', values.commentStyle || 'ignore', target));
    return Promise.all(jobs).then(() => {
      if (panel) panel.webview.postMessage({ type: 'saved' });
    }).catch((e) => {
      if (output) output.appendLine('Style configurator: ' + (e && e.message ? e.message : e));
      vscode.window.showErrorMessage('Xbase++: could not save formatter settings — ' + (e && e.message ? e.message : e));
    });
  }

  function open() {
    if (panel) { panel.reveal(vscode.ViewColumn.Beside); return; }
    panel = vscode.window.createWebviewPanel(
      'xbaseppStyleConfigurator',
      'Xbase++ Code Style',
      vscode.ViewColumn.Beside,
      { enableScripts: true, retainContextWhenHidden: true }
    );
    const hasWorkspace = !!(vscode.workspace.workspaceFolders && vscode.workspace.workspaceFolders.length);
    panel.webview.html = html(currentValues(), hasWorkspace);
    panel.webview.onDidReceiveMessage(async (msg) => {
      if (!msg) return;
      if (msg.type === 'save') {
        await applySave(msg.values || {}, msg.scope);
      } else if (msg.type === 'openSettings') {
        vscode.commands.executeCommand('workbench.action.openSettings', SECTION);
      }
    });
    panel.onDidDispose(() => { panel = null; });
  }

  return { open };
}

module.exports = { createStyleConfigurator, SECTION, INDENT_OPTIONS, REPLACE_NOT_OPTIONS, COMMENT_OPTIONS };