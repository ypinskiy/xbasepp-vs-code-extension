'use strict';
/**
 * docsBrowser.js — internal documentation browser (webview panel).
 *
 * Renders the converted HTML help inside a VS Code webview instead of
 * opening raw HTML in an editor. The panel acts like a small browser:
 *
 *   - page content is served through the webview resource gateway
 *     (`asWebviewUri` + a `<base>` tag), so relative css/js/img links work
 *   - link clicks (including the help pages' `javascript:goTo('…')` links)
 *     are intercepted and re-rendered by the extension, giving a working
 *     history stack (back / forward) and a toolbar
 *   - #fragment links and external http(s)/mailto links are left to the
 *     browser / VS Code natively
 *   - the panel can be dragged by the user into the sidebar or any editor group
 *
 * Pure helpers (resolveTarget / extractGoToTarget / injectPage / extractTitle)
 * are exported for the smoke test.
 */
const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

/* ---------------- pure helpers ---------------- */

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function extractTitle(html) {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(String(html || ''));
  return m ? m[1].replace(/\s+/g, ' ').trim() : null;
}

/** Extract the target of a `javascript:goTo('page.html#frag')` href (the
 *  converted help pages spell the scheme `javaScript:`). */
function extractGoToTarget(href) {
  const m = /^\s*java\s*script:\s*goTo\(\s*(['"])([\s\S]*?)\1\s*\)/i.exec(String(href || ''));
  return m ? m[2] : null;
}

function splitHash(h) {
  const i = h.indexOf('#');
  return i < 0 ? [h, null] : [h.slice(0, i), h.slice(i + 1)];
}

/**
 * Resolve an href found on a documentation page against the docs root.
 * @param {string} docsRoot  absolute path of the html/ documentation root
 * @param {string} baseRel   docs-root-relative path of the page the link is on
 * @param {string} href      raw href attribute value
 * @returns {{kind:'page',rel:string,abs:string,frag:string|null}
 *          |{kind:'missing',rel:string,frag:string|null}
 *          |{kind:'external',url:string}
 *          |{kind:'fragment'}|{kind:'outside',rel:string}|{kind:'invalid'}}
 */
function resolveTarget(docsRoot, baseRel, href) {
  if (typeof href !== 'string' || !href.trim()) return { kind: 'invalid' };
  let h = href.trim();

  const goTo = extractGoToTarget(h);
  if (goTo !== null) h = goTo.trim();

  if (/^java\s*script:/i.test(h)) return { kind: 'invalid' }; // other javascript: — swallow
  if (h.charAt(0) === '#') return { kind: 'fragment' };
  if (/^(https?:|mailto:|ftp:)/i.test(h)) return { kind: 'external', url: h };

  const parts = splitHash(h);
  let pathPart = parts[0];
  const frag = parts[1];
  try { pathPart = decodeURIComponent(pathPart); } catch (e) { /* keep raw */ }
  if (!pathPart) return { kind: 'invalid' };

  const baseDir = path.posix.dirname(String(baseRel || '').replace(/\\/g, '/')) || '.';
  const rel = path.posix.normalize(path.posix.join(baseDir, pathPart));
  if (rel === '..' || rel.startsWith('../') || path.posix.isAbsolute(rel)) {
    return { kind: 'outside', rel };
  }
  const abs = path.join(docsRoot, rel);
  let isFile = false;
  try { isFile = fs.statSync(abs).isFile(); } catch (e) { isFile = false; }
  if (!isFile) return { kind: 'missing', rel, frag: frag || null };
  return { kind: 'page', rel, abs, frag: frag || null };
}

/**
 * Inject the documentation-browser chrome into a help page:
 * `<base>` for resource resolution, toolbar + click interceptor at the top of
 * <body>, fragment/goTo shim before </body>.
 */
function injectPage(html, opts) {
  const { baseHref, toolbar, script, endScript } = opts || {};
  let out = String(html || '');

  const baseTag = baseHref ? `<base href="${escapeHtml(baseHref)}">` : '';
  if (baseTag) {
    const m = /<head[^>]*>/i.exec(out);
    if (m) {
      const at = m.index + m[0].length;
      out = out.slice(0, at) + '\n' + baseTag + out.slice(at);
    } else {
      out = baseTag + out;
    }
  }

  const block = [toolbar, script].filter(Boolean).join('\n');
  if (block) {
    const m = /<body[^>]*>/i.exec(out);
    if (m) {
      const at = m.index + m[0].length;
      out = out.slice(0, at) + '\n' + block + out.slice(at);
    } else {
      out = block + '\n' + out;
    }
  }

  if (endScript) {
    const i = out.toLowerCase().lastIndexOf('</body>');
    if (i >= 0) out = out.slice(0, i) + '\n' + endScript + out.slice(i);
    else out += '\n' + endScript;
  }
  return out;
}

/* ---------------- chrome builders ---------------- */

function buildToolbar(o) {
  return (
    '<div id="xpp-docbar">' +
    `<button id="xpp-doc-back" ${o.canBack ? '' : 'disabled'} title="Back">&#9664;</button>` +
    `<button id="xpp-doc-fwd" ${o.canForward ? '' : 'disabled'} title="Forward">&#9654;</button>` +
    `<button id="xpp-doc-home" title="Documentation home">&#8962;</button>` +
    `<span id="xpp-doc-title">${escapeHtml(o.title || '')}</span>` +
    `<span id="xpp-doc-path" title="${escapeHtml(o.rel || '')}">${escapeHtml(o.rel || '')}</span>` +
    '<button id="xpp-doc-ext" title="Open in external browser">&#8599;</button>' +
    '</div>' +
    '<style>' +
    '#xpp-docbar{position:sticky;top:0;z-index:2147483000;display:flex;align-items:center;gap:6px;' +
    'box-sizing:border-box;background:#252526;color:#ccc;padding:5px 10px;margin:0 !important;' +
    'font:12px/1.5 Consolas,Menlo,monospace !important;border-bottom:1px solid #444}' +
    '#xpp-docbar button{background:#3c3c3c;color:#e0e0e0;border:1px solid #565656;border-radius:3px;' +
    'padding:2px 9px;font:inherit;cursor:pointer;margin:0 !important}' +
    '#xpp-docbar button:hover:not(:disabled){background:#505050}' +
    '#xpp-docbar button:disabled{opacity:.45;cursor:default}' +
    '#xpp-doc-title{font-weight:700;margin-left:8px;white-space:nowrap}' +
    '#xpp-doc-path{margin-left:auto;opacity:.65;max-width:45%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '@media (prefers-color-scheme: light){#xpp-docbar{background:#f3f3f3;color:#333;border-bottom-color:#ccc}' +
    '#xpp-docbar button{background:#e8e8e8;color:#333;border-color:#ccc}}' +
    '</style>'
  );
}

/** Click interceptor + toolbar wiring. Runs once per rendered document. */
function buildNavScript(relPath) {
  return (
    '<script>\n(function () {\n' +
    '  if (!window.__xppApi) { window.__xppApi = acquireVsCodeApi(); }\n' +
    '  var api = window.__xppApi;\n' +
    `  var BASE = ${JSON.stringify(relPath)};\n` +
    '  function send(href) { api.postMessage({ type: "navigate", href: String(href), base: BASE }); }\n' +
    '  function goToTarget(h) {\n' +
    '    var m = /^java\\s*script:\\s*goTo\\(\\s*([\'"])([\\s\\S]*?)\\1\\s*\\)/i.exec(h);\n' +
    '    return m ? m[2] : null;\n' +
    '  }\n' +
    '  document.addEventListener("click", function (ev) {\n' +
    '    var t = ev.target;\n' +
    '    var a = t && t.closest ? t.closest("a") : null;\n' +
    '    if (!a) return;\n' +
    '    var href = a.getAttribute("href");\n' +
    '    if (href == null) return;\n' +
    '    var h = href.trim();\n' +
    '    if (!h) { ev.preventDefault(); return; }\n' +
    '    var gt = goToTarget(h);\n' +
    '    if (gt !== null) { ev.preventDefault(); ev.stopPropagation(); send(gt); return; }\n' +
    '    if (/^java\\s*script:/i.test(h)) { ev.preventDefault(); ev.stopPropagation(); return; }\n' +
    '    if (h.charAt(0) === "#") return; // in-page fragment: native\n' +
    '    if (/^(https?:|mailto:|ftp:)/i.test(h)) return; // external: VS Code opens it\n' +
    '    try { // same-document link (e.g. Page.html#frag from Page.html): native\n' +
    '      var u = new URL(h.split("#")[0], document.baseURI);\n' +
    '      if (u.href.split("#")[0] === location.href.split("#")[0]) return;\n' +
    '    } catch (e) { /* fall through */ }\n' +
    '    ev.preventDefault(); ev.stopPropagation();\n' +
    '    send(h);\n' +
    '  }, true);\n' +
    '  function on(id, msg) {\n' +
    '    var el = document.getElementById(id);\n' +
    '    if (el) el.addEventListener("click", function () { api.postMessage(msg); });\n' +
    '  }\n' +
    '  on("xpp-doc-back", { type: "back" });\n' +
    '  on("xpp-doc-fwd", { type: "forward" });\n' +
    '  on("xpp-doc-home", { type: "home" });\n' +
    '  on("xpp-doc-ext", { type: "external" });\n' +
    '})();\n</script>'
  );
}

/** Reroute the help pages' own programmatic navigation + scroll to #fragment. */
function buildEndScript(relPath, frag) {
  let s =
    '<script>\n(function () {\n' +
    '  function route(name) {\n' +
    '    if (typeof window[name] === "function") {\n' +
    `      window[name] = function (u) { if (window.__xppApi) window.__xppApi.postMessage({ type: "navigate", href: String(u), base: ${JSON.stringify(relPath)} }); };\n` +
    '    }\n' +
    '  }\n' +
    '  route("goTo"); route("changeTo");\n';
  if (frag) {
    s +=
      '  var f = ' + JSON.stringify(frag) + ';\n' +
      '  try {\n' +
      '    var el = document.getElementById(f) || document.querySelector(\'a[name="\' + f + \'"]\');\n' +
      '    if (el && el.scrollIntoView) el.scrollIntoView();\n' +
      '  } catch (e) { /* ignore */ }\n';
  }
  s += '})();\n</script>';
  return s;
}

/* ---------------- browser factory ---------------- */

function createDocsBrowser(deps) {
  const { db, getDocsRoot, output } = deps;

  let panel = null;
  let panelRoot = null;
  let history = [];   // docs-root-relative paths
  let histIdx = -1;
  let current = null; // { rel, abs, title }

  function viewColumn() {
    const c = String(vscode.workspace.getConfiguration('xbasepp').get('docsBrowser.column', 'beside'));
    return c === 'current' ? vscode.ViewColumn.Active : vscode.ViewColumn.Beside;
  }

  function csp(webview) {
    return [
      "default-src 'none'",
      `script-src ${webview.cspSource} 'unsafe-inline'`,
      `style-src ${webview.cspSource} 'unsafe-inline'`,
      `img-src ${webview.cspSource} data:`,
      `font-src ${webview.cspSource}`,
    ].join('; ');
  }

  function ensurePanel(root) {
    if (panel && panelRoot === root) return panel;
    if (panel) { try { panel.dispose(); } catch (e) { /* ignore */ } panel = null; }
    panel = vscode.window.createWebviewPanel('xbaseppDocs', 'Xbase++ Documentation', viewColumn(), {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [vscode.Uri.file(root)],
    });
    panelRoot = root;
    panel.onDidDispose(() => { panel = null; panelRoot = null; });
    panel.webview.onDidReceiveMessage((msg) => onMessage(msg));
    return panel;
  }

  function renderFile(rel, frag, push) {
    const root = getDocsRoot && getDocsRoot();
    if (!root) {
      vscode.window.showErrorMessage(
        'Xbase++: documentation folder not found. Set "xbasepp.docsPath" to the folder containing the converted HTML help (the folder with xpplang20/, asinet20/, …).'
      );
      return;
    }
    const abs = path.join(root, rel);
    let html;
    try {
      html = fs.readFileSync(abs, 'utf8');
    } catch (e) {
      renderMissing(rel);
      return;
    }
    const p = ensurePanel(root);
    const title = extractTitle(html) || path.basename(rel);

    if (push !== false) {
      history = history.slice(0, histIdx + 1);
      history.push(rel);
      histIdx = history.length - 1;
    }
    current = { rel, abs, title };

    const baseHref = p.webview.asWebviewUri(vscode.Uri.file(path.dirname(abs))).toString().replace(/\/?$/, '/');
    const toolbar = buildToolbar({
      title,
      rel,
      canBack: histIdx > 0,
      canForward: histIdx < history.length - 1,
    });
    p.webview.html = injectPage(html, {
      baseHref,
      toolbar,
      script: buildNavScript(rel),
      endScript: buildEndScript(rel, frag),
    });
    p.title = 'Xbase++ Docs — ' + (title.length > 60 ? title.slice(0, 57) + '…' : title);
  }

  function renderMissing(rel) {
    const root = getDocsRoot && getDocsRoot();
    if (!root) return;
    const p = ensurePanel(root);
    current = null;
    const html =
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Page not found</title></head><body>' +
      buildToolbar({ title: 'Page not found', rel, canBack: histIdx > 0, canForward: false }) +
      `<p style="font:14px Verdana,Arial,sans-serif;padding:16px">The documentation page <code>${escapeHtml(rel)}</code> was not found under the documentation root.</p>` +
      buildNavScript(rel) +
      '</body></html>';
    p.webview.html = html;
    p.title = 'Xbase++ Docs — not found';
  }

  function onMessage(msg) {
    if (!msg || typeof msg.type !== 'string') return;
    const root = getDocsRoot && getDocsRoot();
    switch (msg.type) {
      case 'navigate': {
        if (!root) return;
        const base = typeof msg.base === 'string' ? msg.base : current ? current.rel : '';
        const t = resolveTarget(root, base, msg.href);
        if (t.kind === 'page') renderFile(t.rel, t.frag);
        else if (t.kind === 'missing') renderMissing(t.rel);
        else if (t.kind === 'external') vscode.env.openExternal(vscode.Uri.parse(t.url));
        break;
      }
      case 'back':
        if (histIdx > 0) { histIdx--; renderFile(history[histIdx], null, false); }
        break;
      case 'forward':
        if (histIdx < history.length - 1) { histIdx++; renderFile(history[histIdx], null, false); }
        break;
      case 'home':
        showHome();
        break;
      case 'external':
        if (current) vscode.env.openExternal(vscode.Uri.file(current.abs));
        break;
      default:
        break;
    }
  }

  function showKey(key) {
    const root = getDocsRoot && getDocsRoot();
    if (!root) {
      vscode.window.showErrorMessage(
        'Xbase++: documentation folder not found. Set "xbasepp.docsPath" to the folder containing the converted HTML help (the folder with xpplang20/, asinet20/, …).'
      );
      return;
    }
    const info = db.resolveDocKey(key) || db.resolveDocKey(String(key) + '()');
    if (!info) {
      vscode.window.showErrorMessage(`Xbase++: no documentation page found for "${key}".`);
      return;
    }
    renderFile(String(info.file).replace(/\\/g, '/'), null);
  }

  function showHome() {
    const root = getDocsRoot && getDocsRoot();
    if (!root) {
      vscode.window.showErrorMessage(
        'Xbase++: documentation folder not found. Set "xbasepp.docsPath" to the folder containing the converted HTML help (the folder with xpplang20/, asinet20/, …).'
      );
      return;
    }
    const indexRel = 'index.html';
    if (!fs.existsSync(path.join(root, indexRel))) {
      vscode.window.showErrorMessage('Xbase++: no index.html found in the documentation root.');
      return;
    }
    renderFile(indexRel, null);
  }

  function dispose() {
    if (panel) { try { panel.dispose(); } catch (e) { /* ignore */ } }
    panel = null;
    panelRoot = null;
  }

  return { showKey, showHome, dispose };
}

module.exports = {
  createDocsBrowser,
  // exported for tests
  resolveTarget,
  extractGoToTarget,
  injectPage,
  extractTitle,
  escapeHtml,
  buildToolbar,
  buildNavScript,
  buildEndScript,
};