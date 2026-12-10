'use strict';
/**
 * semanticTokens.js — semantic token provider for Xbase++.
 *
 * Distinguishes variable declaration kinds that the TextMate grammar cannot:
 *   - LOCAL / implicit (`x := …`) / FOR loop variables  → `variable`
 *   - PARAMETER / code-block parameters                 → `parameter`
 *   - STATIC (file-scoped)                              → `variable` + `static`
 *   - every declaration site also gets the `declaration` modifier
 *
 * The analyzer already records every declaration and reference with exact
 * positions, so tokens are a projection of the model — no extra parsing.
 */

const TYPES = ['variable', 'parameter'];
const MODIFIERS = ['declaration', 'static'];
const LEGEND = { types: TYPES, modifiers: MODIFIERS };

const TYPE_INDEX = { variable: 0, parameter: 1 };
const MOD_BIT = { declaration: 1, static: 2 };

/**
 * Resolve the declaration kind that applies to a reference: walk the
 * reference's scope chain innermost-first and use the innermost frame that
 * declares the name (a parameter of the enclosing function shadows a
 * file-level variable of the same name, etc.).
 */
function kindForUse(model, rec, use) {
  const frames = use.frames || [];
  for (let i = frames.length - 1; i >= 0; i--) {
    const fr = model._frames.get(frames[i]);
    if (fr) {
      const fv = fr.vars.get(rec.lower);
      if (fv && fv.decls.length) return fv.decls[fv.decls.length - 1].kind;
    }
  }
  return rec.decls.length ? rec.decls[0].kind : 'local';
}

function modsFor(kind, isDecl) {
  let m = 0;
  if (kind === 'static') m |= MOD_BIT.static;
  if (isDecl) m |= MOD_BIT.declaration;
  return m;
}

function createSemanticTokensProvider(deps) {
  const { modelCache } = deps;

  return {
    legend: LEGEND,

    provideDocumentSemanticTokens(document) {
      if (!document || document.languageId !== 'xbasepp') return new Uint32Array(0);
      const text = document.getText();
      if (text.length > 2 * 1024 * 1024) return new Uint32Array(0);

      let model;
      try {
        model = modelCache.get(document);
      } catch (e) {
        return new Uint32Array(0);
      }

      /** @type {Array<{line:number, char:number, len:number, type:number, mods:number}>} */
      const tokens = [];

      for (const [l, rec] of model.variables) {
        // declarations
        for (const d of rec.decls) {
          if (!d.pos || !d.pos.len) continue;
          const isParam = d.kind === 'param';
          tokens.push({
            line: d.pos.line, char: d.pos.char, len: d.pos.len,
            type: isParam ? TYPE_INDEX.parameter : TYPE_INDEX.variable,
            mods: modsFor(d.kind, true),
          });
        }
        // references
        for (const u of rec.uses) {
          if (!u.pos || !u.pos.len) continue;
          const kind = kindForUse(model, rec, u);
          tokens.push({
            line: u.pos.line, char: u.pos.char, len: u.pos.len,
            type: kind === 'param' ? TYPE_INDEX.parameter : TYPE_INDEX.variable,
            mods: modsFor(kind, false),
          });
        }
      }

      // sort by position; drop duplicates (a FOR/ACCEPT declaration and the
      // reference scan can produce tokens at the same position — keep the
      // first one pushed, which is the declaration)
      tokens.sort((a, b) => (a.line !== b.line ? a.line - b.line : a.char - b.char));
      const out = [];
      let prevLine = 0, prevChar = 0;
      let lastLine = -1, lastChar = -1;
      for (const t of tokens) {
        if (t.line === lastLine && t.char === lastChar) continue;
        lastLine = t.line; lastChar = t.char;
        const dLine = t.line - prevLine;
        const dChar = dLine === 0 ? t.char - prevChar : t.char;
        out.push(dLine, dChar, t.len, t.type, t.mods);
        prevLine = t.line; prevChar = t.char;
      }
      return new Uint32Array(out);
    },
  };
}

module.exports = { createSemanticTokensProvider, LEGEND };