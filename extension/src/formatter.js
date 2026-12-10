'use strict';
/**
 * formatter.js — document formatter for Xbase++.
 *
 * Re-indents source based on the analyzer's block/function model and
 * optionally normalizes operator and comment styles:
 *
 *   indentation toggles (xbasepp.formatter.indent.*):
 *     funcBody   — FUNCTION/PROCEDURE/METHOD bodies and CLASS…ENDCLASS
 *     logical    — IF/ELSE/ENDIF, BEGIN SEQUENCE/RECOVER/ENDSEQUENCE, #region
 *     cycle      — FOR…NEXT, DO WHILE…ENDDO, SCAN…ENDSCAN
 *     switch     — DO CASE / SWITCH structure
 *     case       — extra level for the bodies inside each CASE/OTHERWISE
 *                  (only meaningful together with `switch`)
 *     variables  — one level for member declarations inside CLASS
 *                  EXPORTED:/PROTECTED:/HIDDEN: sections
 *
 *   style replacements (xbasepp.formatter.*):
 *     replaceNot     — 'ignore' | 'use .NOT.' | 'use !'
 *     commentStyle   — 'ignore' | 'use //' | 'use &&' | 'use *'
 *                      (rewrites line-leading comments: * / // / && / NOTE)
 *
 * TEXT…ENDTEXT content is never touched (it is literal output).
 * Only leading whitespace and the selected tokens are edited — lines are
 * never joined, split, or reordered.
 */
const vscode = require('vscode');
const { tokenize } = require('./tokenizer');

const SECTION_RE = /^(exported|protected|hidden)\s*:/i;
const MEMBER_RE = /^(var|method|access|assign|data|constant)\b/i;

function createFormatterProvider(deps) {
  const { modelCache, getFormatterConfig } = deps;

  return {
    /**
     * @param {{getText(): string, lineCount: number}} document
     * @param {{insertSpaces?: boolean, tabSize?: number}} options
     */
    provideDocumentFormattingEdits(document, options) {
      const text = document.getText();
      if (!text || text.length > 2 * 1024 * 1024) return [];

      const cfg = (typeof getFormatterConfig === 'function' ? getFormatterConfig() : {}) || {};
      const funcBody = cfg.funcBody !== false;
      const logical = cfg.logical !== false;
      const cycle = cfg.cycle !== false;
      const switchOn = cfg.switch !== false;
      const caseOn = cfg.case !== false;
      const variables = cfg.variables !== false;

      const opts = options || {};
      const indentUnit = opts.insertSpaces === false ? '\t' : ' '.repeat(opts.tabSize || 4);

      const lines = text.split(/\r\n|\r|\n/);
      const levels = new Array(lines.length).fill(0);

      let model = null;
      try {
        model = modelCache.get(document);
      } catch (e) { /* format without structural info */ }
      const blocks = (model && model.blocks) || [];
      const functions = (model && model.functions) || [];
      const classes = (model && model.classes) || [];

      /* lines inside TEXT…ENDTEXT are literal output — never edited */
      const protectedLine = new Uint8Array(lines.length);
      for (const b of blocks) {
        if (b.type !== 'text' || !b.close) continue;
        for (let l = b.open.line + 1; l < b.close.line && l < lines.length; l++) protectedLine[l] = 1;
      }

      /* ---- 1. function/procedure/method bodies ---- */
      if (funcBody) {
        const boundaries = [];
        for (const f of functions) if (f.namePos) boundaries.push(f.namePos.line);
        for (const c of classes) if (c.namePos) boundaries.push(c.namePos.line);
        boundaries.sort((a, b) => a - b);
        for (const f of functions) {
          if (!f.namePos) continue;
          const start = f.namePos.line + 1;
          let end = lines.length - 1;
          for (const bl of boundaries) {
            if (bl > f.namePos.line) { end = bl - 1; break; }
          }
          for (let l = start; l <= end && l < lines.length; l++) {
            if (!protectedLine[l]) levels[l] += 1;
          }
        }
        // CLASS…ENDCLASS bodies
        for (const b of blocks) {
          if (b.type !== 'class') continue;
          const end = b.close ? b.close.line - 1 : lines.length - 1;
          for (let l = b.open.line + 1; l <= end && l < lines.length; l++) {
            if (!protectedLine[l]) levels[l] += 1;
          }
        }
      }

      /* ---- 2. control blocks ---- */
      for (const b of blocks) {
        if (b.type === 'class' || b.type === 'text') continue;
        let toggle;
        if (b.type === 'if' || b.type === 'sequence' || b.type === 'region') toggle = logical;
        else if (b.type === 'for' || b.type === 'while' || b.type === 'scan') toggle = cycle;
        else toggle = switchOn; // case / switch
        if (!toggle) continue;

        const end = b.close ? b.close.line - 1 : lines.length - 1;
        const inside = (b.type === 'case' || b.type === 'switch') && switchOn && caseOn ? 2 : 1;
        for (let l = b.open.line + 1; l <= end && l < lines.length; l++) {
          if (!protectedLine[l]) levels[l] += inside;
        }
        // ELSE / ELSEIF / RECOVER / FINALLY / CASE / OTHERWISE sit at the
        // block level (one level shallower than the block body)
        if (b.type === 'if' || b.type === 'sequence' ||
            ((b.type === 'case' || b.type === 'switch') && caseOn)) {
          for (const m of b.middles || []) {
            if (m.pos.line < lines.length && !protectedLine[m.pos.line]) levels[m.pos.line] -= 1;
          }
        }
      }

      /* ---- 3. CLASS visibility sections / member declarations ----
         Section keywords (EXPORTED:/PROTECTED:/HIDDEN:) stay at class-body
         level; the declarations inside them get one more level. */
      if (variables) {
        for (const b of blocks) {
          if (b.type !== 'class') continue;
          const end = b.close ? b.close.line - 1 : lines.length - 1;
          let inSection = false;
          for (let l = b.open.line + 1; l <= end && l < lines.length; l++) {
            if (protectedLine[l]) continue;
            const t = lines[l].trim();
            if (!t) continue;
            if (SECTION_RE.test(t)) { inSection = true; continue; }
            if (inSection) levels[l] += 1;
          }
        }
      }

      /* ---- 4. line continuations (`;`) ----
         A continuation line sits at least one level below the line it
         continues from; block indentation already covering that is kept
         (avoids double-indenting a loop header that spans lines). */
      let tokens = [];
      try {
        tokens = tokenize(text);
      } catch (e) { tokens = []; }
      for (const t of tokens) {
        if (t.type !== 'cont') continue;
        const next = t.line + 1;
        if (next >= lines.length || !lines[next].trim() || protectedLine[next]) continue;
        if (levels[next] < levels[t.line] + 1) levels[next] = levels[t.line] + 1;
      }

      /* ---- 5. leading-whitespace edits ---- */
      const edits = [];
      for (let l = 0; l < lines.length; l++) {
        if (protectedLine[l]) continue;
        const line = lines[l];
        if (!line.trim()) continue;
        let firstNonWs = 0;
        while (firstNonWs < line.length && (line[firstNonWs] === ' ' || line[firstNonWs] === '\t')) firstNonWs++;
        const desired = indentUnit.repeat(Math.max(0, levels[l]));
        if (line.slice(0, firstNonWs) !== desired) {
          edits.push({
            range: new vscode.Range(l, 0, l, firstNonWs),
            newText: desired,
          });
        }
      }

      /* ---- 6. operator style (.NOT. vs !) ---- */
      const replaceNot = cfg.replaceNot || 'ignore';
      if (replaceNot !== 'ignore') {
        for (const t of tokens) {
          if (t.type !== 'op' || protectedLine[t.line]) continue;
          if (replaceNot === 'use .NOT.' && t.value === '!') {
            edits.push({ range: new vscode.Range(t.line, t.char, t.line, t.endChar), newText: '.NOT.' });
          } else if (replaceNot === 'use !' && t.value.toLowerCase() === '.not.') {
            edits.push({ range: new vscode.Range(t.line, t.char, t.line, t.endChar), newText: '!' });
          }
        }
      }

      /* ---- 7. comment style (* / // / && / NOTE) ---- */
      const commentStyle = cfg.commentStyle || 'ignore';
      if (commentStyle !== 'ignore') {
        const target = commentStyle === 'use //' ? '//' : commentStyle === 'use &&' ? '&&' : commentStyle === 'use *' ? '*' : null;
        if (target) {
          for (const t of tokens) {
            if (t.type !== 'comment' || protectedLine[t.line]) continue;
            const s = (lines[t.line] || '').slice(t.char);
            let markerLen = 0;
            if (s.startsWith('/*')) continue; // block comments keep their form
            if (s.startsWith('&&')) markerLen = 2;
            else if (s.startsWith('//')) markerLen = 2;
            else if (s.startsWith('*')) markerLen = 1;
            else if (/^note\b/i.test(s)) markerLen = 4;
            if (!markerLen) continue;
            const current = s.slice(0, markerLen);
            if (current === target) continue;
            edits.push({ range: new vscode.Range(t.line, t.char, t.line, t.char + markerLen), newText: target });
          }
        }
      }

      return edits;
    },
  };
}

module.exports = { createFormatterProvider };