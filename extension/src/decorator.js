'use strict';
/**
 * decorator.js — block decorator: colored pairing of control structures.
 *
 * Pairs IF/ELSE/ENDIF, FOR/…/NEXT, DO WHILE/ENDDO, SCAN/ENDSCAN,
 * DO CASE/CASE/OTHERWISE/ENDCASE, SWITCH/ENDSWITCH, BEGIN SEQUENCE/
 * RECOVER/ENDSEQUENCE, CLASS/ENDCLASS, TEXT/ENDTEXT and #region/#endregion
 * using the analyzer's block model, then paints each pair with a color
 * derived from its nesting depth:
 *   - the opener/closer (and middle keywords) get the pair color
 *   - the overview ruler shows the block extent as a colored strip
 *   - an optional thin gutter line runs down every line of the block
 *   - hovering an opener/closer reports the matching line
 */
const path = require('path');

// nesting-depth palette (mid-tone, readable on dark and light themes)
const PALETTE = [
  '#e5c07b', '#c678dd', '#56b6c2', '#98c379', '#d19a66',
  '#61afef', '#e06c75', '#5fb3b3', '#cacc6e', '#be5046',
];

function createDecorator(vscode, deps) {
  const { modelCache, getDecoratorConfig, output, extensionPath } = deps;

  /** @type {Array<{kw: object, ruler: object, gutter: object}|null>} */
  let types = new Array(PALETTE.length).fill(null);
  let currentEditor = null;

  function gutterUri(i) {
    if (!extensionPath) return undefined;
    return vscode.Uri.file(path.join(extensionPath, 'assets', 'decorator', 'c' + i + '.svg'));
  }

  function ensureTypes() {
    const cfg = (typeof getDecoratorConfig === 'function' ? getDecoratorConfig() : {}) || {};
    const withGutter = cfg.gutterLines !== false && !!extensionPath;
    for (let i = 0; i < PALETTE.length; i++) {
      if (types[i]) continue;
      const color = PALETTE[i];
      const kw = vscode.window.createTextEditorDecorationType({ color });
      const ruler = vscode.window.createTextEditorDecorationType({ overviewRulerColor: color });
      let gutter = null;
      if (withGutter) {
        const uri = gutterUri(i);
        if (uri) gutter = vscode.window.createTextEditorDecorationType({ gutterIconPath: uri, gutterIconSize: 'contain' });
      }
      types[i] = { kw, ruler, gutter };
    }
    return { withGutter };
  }

  function clear(editor) {
    for (const t of types) {
      if (!t) continue;
      editor.setDecorations(t.kw, []);
      editor.setDecorations(t.ruler, []);
      if (t.gutter) editor.setDecorations(t.gutter, []);
    }
  }

  /**
   * Paint block pairings for the document shown by `editor`.
   * @param {{document: object}|null} editor
   */
  function update(editor) {
    currentEditor = editor || null;
    if (!editor || !editor.document || editor.document.languageId !== 'xbasepp') {
      if (editor) clear(editor);
      return;
    }
    const cfg = (typeof getDecoratorConfig === 'function' ? getDecoratorConfig() : {}) || {};
    if (cfg.enabled === false) { clear(editor); return; }

    let model;
    try {
      model = modelCache.get(editor.document);
    } catch (e) {
      if (output) output.appendLine('Decorator error: ' + (e && e.message ? e.message : e));
      return;
    }

    const { withGutter } = ensureTypes();
    const doc = editor.document;
    const lineCount = doc.lineCount;

    /** @type {Array<Array|Array>} per palette index: [kwRanges, rulerRanges, gutterRanges] */
    const kw = PALETTE.map(() => []);
    const ruler = PALETTE.map(() => []);
    const gutter = PALETTE.map(() => []);

    for (const b of model.blocks || []) {
      const ci = (b.depth || 0) % PALETTE.length;
      const openRange = new vscode.Range(b.open.line, b.open.char, b.open.line, b.open.endChar);
      const openOpts = [{ range: openRange }];

      // opener keyword
      kw[ci].push({ range: openRange, hoverMessage: b.close
        ? `Block opened here — matches ${b.closeText || 'closer'} at line ${b.close.line + 1}`
        : 'This block is never closed' });

      if (b.close) {
        const closeRange = new vscode.Range(b.close.line, b.close.char, b.close.line, b.close.endChar);
        kw[ci].push({ range: closeRange, hoverMessage: `Matches opener at line ${b.open.line + 1}` });
        // middle keywords (ELSE / CASE / RECOVER / …)
        for (const m of b.middles || []) {
          kw[ci].push({ range: new vscode.Range(m.pos.line, m.pos.char, m.pos.line, m.pos.endChar) });
        }
        // overview-ruler strip across the whole block
        const endLine = Math.min(b.close.line, lineCount - 1);
        ruler[ci].push(new vscode.Range(b.open.line, 0, endLine, b.close.endChar));
        if (withGutter && types[ci].gutter) {
          for (let l = b.open.line; l <= endLine; l++) {
            gutter[ci].push({ range: new vscode.Range(l, 0, l, 1) });
          }
        }
      } else if (withGutter && types[ci].gutter) {
        // unclosed block: mark the opener line only
        gutter[ci].push({ range: new vscode.Range(b.open.line, 0, b.open.line, 1) });
      }
    }

    for (let i = 0; i < PALETTE.length; i++) {
      const t = types[i];
      if (!t) continue;
      editor.setDecorations(t.kw, kw[i]);
      editor.setDecorations(t.ruler, ruler[i]);
      if (t.gutter) editor.setDecorations(t.gutter, gutter[i]);
    }
  }

  /* debounced refresh while typing */
  const timers = new Map();
  function schedule(document) {
    if (!document || document.languageId !== 'xbasepp') return;
    const key = document.uri.toString();
    const prev = timers.get(key);
    if (prev) clearTimeout(prev);
    timers.set(key, setTimeout(() => {
      timers.delete(key);
      const ed = vscode.window.visibleTextEditors.find((e) => e.document.uri.toString() === key)
        || (currentEditor && currentEditor.document.uri.toString() === key ? currentEditor : null);
      if (ed) update(ed);
    }, 350));
  }

  function dispose() {
    for (const [, t] of timers) clearTimeout(t);
    timers.clear();
    for (const t of types) {
      if (!t) continue;
      t.kw.dispose(); t.ruler.dispose();
      if (t.gutter) t.gutter.dispose();
    }
    types = new Array(PALETTE.length).fill(null);
  }

  return { update, schedule, dispose, get palette() { return PALETTE; } };
}

module.exports = { createDecorator, PALETTE };