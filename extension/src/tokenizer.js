'use strict';
/**
 * tokenizer.js — lightweight Xbase++ tokenizer (no vscode dependency).
 *
 * Handles the full comment set (block comments, //, &&, line-leading *,
 * NOTE), strings with doubled quotes, numbers (hex/exponent), logical
 * literals (.T. .AND. …), macros (&var), operators, line continuation (;),
 * and preprocessor lines (captured whole, including #command bodies).
 *
 * Emits a flat token stream; groupStatements() folds it into logical
 * statements (merging `;`-continued lines).
 */

const MULTI_OPS = [':=', '==', '!=', '<>', '<=', '>=', '->', '+=', '-=', '*=', '/=', '%=', '**', '<<', '>>'];
const SINGLE_OPS = new Set('+-*/%^=<>():,;[]{}@|~?.!'.split(''));
const PP_NAME_DIRECTIVES = new Set([
  '#define', '#undef', '#command', '#xcommand', '#translate', '#xtranslate', '#region',
]);

function isIdentStart(c) { return /[A-Za-z_]/.test(c); }
function isIdentChar(c) { return /[A-Za-z0-9_]/.test(c); }
function isDigit(c) { return c >= '0' && c <= '9'; }

/**
 * @param {string} source
 * @returns {Array<{type:string,value:string,line:number,char:number,endLine:number,endChar:number,
 *                  directive?:string,name?:string,raw?:string}>}
 */
function tokenize(source) {
  const src = String(source == null ? '' : source);
  const tokens = [];
  const n = src.length;
  let i = 0;
  let line = 0;
  let char = 0;
  let atLineStart = true; // only whitespace/comments seen on the current logical line

  function push(type, value, sLine, sChar, eLine, eChar) {
    tokens.push({
      type, value,
      line: sLine, char: sChar,
      endLine: eLine === undefined ? sLine : eLine,
      endChar: eChar === undefined ? sChar + String(value).length : eChar,
    });
  }

  function skipWS() {
    while (i < n) {
      const c = src[i];
      if (c === ' ') { i++; char++; }
      else if (c === '\t') { i++; char++; }
      else if (c === '\r') { i++; }
      else break;
    }
  }

  function consumeCommentToEnd() {
    const sLine = line, sChar = char, s = i;
    while (i < n && src[i] !== '\n') { i++; char++; }
    push('comment', src.slice(s, i), sLine, sChar, line, char);
  }

  function consumeBlockComment() {
    const sLine = line, sChar = char, s = i;
    i += 2; char += 2;
    while (i < n) {
      if (src[i] === '*' && src[i + 1] === '/') { i += 2; char += 2; break; }
      if (src[i] === '\n') { line++; char = 0; i++; }
      else { i++; char++; }
    }
    push('comment', src.slice(s, i), sLine, sChar, line, char);
  }

  function consumeMacro() {
    const sLine = line, sChar = char, s = i;
    i++; char++; // &
    let name = '';
    if (i < n && isIdentStart(src[i])) {
      while (i < n && isIdentChar(src[i])) { name += src[i]; i++; char++; }
      // trailing dot terminator: &var.  (but not &var.5 style ambiguity — dot not followed by digit)
      if (src[i] === '.' && !(isDigit(src[i + 1]) )) { name += '.'; i++; char++; }
    } else if (src[i] === '(') {
      // &(expr) — capture balanced parens as raw
      let depth = 0;
      do {
        if (src[i] === '(') depth++;
        else if (src[i] === ')') depth--;
        i++; char++;
      } while (i < n && depth > 0);
      push('macro', src.slice(s, i), sLine, sChar, line, char);
      atLineStart = false;
      return;
    }
    push('macro', name, sLine, sChar, line, char);
    tokens[tokens.length - 1].name = name.replace(/\.$/, '');
    atLineStart = false;
  }

  function consumeNumber() {
    const sLine = line, sChar = char, s = i;
    if (src[i] === '0' && (src[i + 1] === 'x' || src[i + 1] === 'X')) {
      i += 2; char += 2;
      while (i < n && /[0-9a-fA-F]/.test(src[i])) { i++; char++; }
    } else {
      while (i < n && isDigit(src[i])) { i++; char++; }
      if (src[i] === '.' && isDigit(src[i + 1])) { i++; char++; while (i < n && isDigit(src[i])) { i++; char++; } }
      else if (src[i] === '.' ) { i++; char++; }
      if (src[i] === 'e' || src[i] === 'E') {
        const save = i, saveChar = char;
        i++; char++;
        if (src[i] === '+' || src[i] === '-') { i++; char++; }
        if (isDigit(src[i])) { while (i < n && isDigit(src[i])) { i++; char++; } }
        else { i = save; char = saveChar; }
      }
    }
    push('number', src.slice(s, i), sLine, sChar, line, char);
    atLineStart = false;
  }

  function consumeIdent() {
    const sLine = line, sChar = char, s = i;
    while (i < n && isIdentChar(src[i])) { i++; char++; }
    push('ident', src.slice(s, i), sLine, sChar, line, char);
    atLineStart = false;
  }

  /** Capture a whole preprocessor logical line (with ; and \ continuations,
   *  and bracket balancing for #command-style directives). */
  function consumePreprocessor() {
    const sLine = line, sChar = char;
    let raw = '';
    let guard = 0;
    let bracketDepth = 0;
    let inString = false;
    let quote = '';

    const feedLine = () => {
      // skip the newline separator left by the previous feed
      if (i < n && src[i] === '\n') { i++; line++; char = 0; }
      // read one physical line
      let j = i;
      while (j < n && src[j] !== '\n') { j++; }
      const text = src.slice(i, j);
      raw += (raw ? ' ' : '') + text;
      // update string state for this line
      for (let k = 0; k < text.length; k++) {
        const c = text[k];
        if (inString) {
          if (c === quote) {
            if (text[k + 1] === quote) { k++; continue; }
            inString = false;
          }
        } else if (c === '"' || c === "'") { inString = true; quote = c; }
      }
      i = j; char = 0;
      return text;
    };

    let text = feedLine();
    // first word = directive
    const dm = /^\s*#\s*([A-Za-z_]\w*)/.exec(raw);
    const directive = dm ? '#' + dm[1].toLowerCase() : '#';
    const isCommandish = directive === '#command' || directive === '#xcommand' ||
      directive === '#translate' || directive === '#xtranslate';

    if (isCommandish) {
      // consume until brackets balance (rough heuristic), max 100 lines
      while (guard++ < 100) {
        for (let k = 0; k < text.length; k++) {
          const c = text[k];
          if (c === '<' || c === '(' || c === '[') bracketDepth++;
          else if (c === '>' || c === ')' || c === ']') bracketDepth = Math.max(0, bracketDepth - 1);
        }
        const trimmed = text.replace(/\s+$/, '');
        if (bracketDepth <= 0 && !/[;\\]\s*$/.test(trimmed)) break;
        if (i >= n) break;
        text = feedLine();
      }
    } else {
      // other directives: single logical line with ; / \ continuations
      while (guard++ < 100) {
        const trimmed = text.replace(/\s+$/, '');
        const endsCont = /[;\\]\s*$/.test(trimmed) && !inString;
        if (!endsCont || i >= n) break;
        text = feedLine();
      }
    }

    let name = null;
    if (PP_NAME_DIRECTIVES.has(directive) || isCommandish) {
      const nm = /^\s*#\s*[A-Za-z_]\w*\s+([A-Za-z_]\w*)/.exec(raw);
      name = nm ? nm[1] : null;
    }
    tokens.push({
      type: 'pp', value: raw.trim(), line: sLine, char: sChar,
      endLine: line, endChar: char,
      directive, name, raw,
    });
    atLineStart = true;
  }

  while (i < n) {
    const c = src[i];

    if (c === '\n') {
      push('nl', '\n', line, char, line, char + 1);
      i++; char = 0; line++;
      atLineStart = true;
      continue;
    }
    if (c === ' ' || c === '\t' || c === '\r') { skipWS(); continue; }

    // line-start comments: * and NOTE (only at logical-line start)
    if (atLineStart) {
      if (c === '*') { consumeCommentToEnd(); continue; }
      const nm = /^(NOTE|note)\b/.exec(src.slice(i, i + 6));
      if (nm && (src[i + 4] === undefined || /[\s]/.test(src[i + 4]))) {
        consumeCommentToEnd();
        continue;
      }
    }

    if (c === '/' && src[i + 1] === '/') { consumeCommentToEnd(); continue; }
    if (c === '&' && src[i + 1] === '&') { consumeCommentToEnd(); continue; }
    if (c === '/' && src[i + 1] === '*') { consumeBlockComment(); continue; }

    if (c === '"' || c === "'") {
      const sLine = line, sChar = char, s = i;
      i++; char++;
      while (i < n) {
        const q = src[i];
        if (q === c) {
          if (src[i + 1] === c) { i += 2; char += 2; continue; }
          i++; char++;
          break;
        }
        if (q === '\n') break;
        i++; char++;
      }
      push('string', src.slice(s, i), sLine, sChar, line, char);
      atLineStart = false;
      continue;
    }

    if (c === '#') {
      if (atLineStart) { consumePreprocessor(); continue; }
      push('op', '#', line, char, line, char + 1);
      i++; char++;
      atLineStart = false;
      continue;
    }

    if (c === '&') { consumeMacro(); continue; }

    if (isDigit(c) || (c === '.' && isDigit(src[i + 1]))) { consumeNumber(); continue; }

    if (isIdentStart(c)) { consumeIdent(); continue; }

    // logical literals: .T. .F. .NULL. .AND. .OR. .NOT. .EQ. …
    if (c === '.') {
      const lm = /^\.([A-Za-z][A-Za-z0-9]*)\./.exec(src.slice(i, i + 20));
      if (lm) {
        push('op', lm[0], line, char, line, char + lm[0].length);
        i += lm[0].length; char += lm[0].length;
        atLineStart = false;
        continue;
      }
    }

    if (c === ';') {
      push('cont', ';', line, char, line, char + 1);
      i++; char++;
      atLineStart = false;
      continue;
    }

    // multi-char operators
    const mo = MULTI_OPS.find((o) => src.startsWith(o, i));
    if (mo) {
      push('op', mo, line, char, line, char + mo.length);
      i += mo.length; char += mo.length;
      atLineStart = false;
      continue;
    }

    if (SINGLE_OPS.has(c)) {
      push('op', c, line, char, line, char + 1);
      i++; char++;
      atLineStart = false;
      continue;
    }

    // unknown character: emit as op for robustness
    push('op', c, line, char, line, char + 1);
    i++; char++;
    atLineStart = false;
  }

  return tokens;
}

/**
 * Fold the token stream into logical statements.
 * `;` (cont) tokens merge the following line into the current statement.
 * Comment tokens are dropped. Preprocessor tokens become single statements.
 *
 * @returns {Array<{tokens:Array, line:number, endLine:number, pp:null|{directive:string,name:string|null,raw:string}}>}
 */
function groupStatements(tokens) {
  const stmts = [];
  let cur = null;
  let pendingCont = false;

  function flush() {
    if (cur && cur.tokens.length) {
      cur.endLine = cur.tokens[cur.tokens.length - 1].endLine;
      stmts.push(cur);
    }
    cur = null;
    pendingCont = false;
  }

  for (const t of tokens) {
    if (t.type === 'nl') {
      if (pendingCont) continue; // continuation: keep accumulating
      flush();
      continue;
    }
    if (t.type === 'comment') continue;
    if (t.type === 'pp') {
      flush();
      stmts.push({ tokens: [t], line: t.line, endLine: t.endLine, pp: { directive: t.directive, name: t.name, raw: t.value } });
      pendingCont = false;
      continue;
    }
    if (!cur) cur = { tokens: [], line: t.line, endLine: t.line, pp: null };
    cur.tokens.push(t);
    if (t.type === 'cont') {
      // A trailing `;` continues the line only when the statement so far is
      // incomplete (unbalanced brackets or ending with an operator/comma).
      // Complete statements ending in `;` are treated as terminated — this
      // matches real-world code that uses `;` defensively.
      pendingCont = stmtIncomplete(cur.tokens.slice(0, -1));
      continue;
    }
    pendingCont = false;
  }
  flush();
  return stmts;
}

const INCOMPLETE_END_OPS = new Set([
  ':=', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<>', '<=', '>=',
  '=', '<', '>', '+', '-', '*', '/', '%', '^', ',', '(', '[', '{', '->', '|',
]);

function stmtIncomplete(toks) {
  if (!toks.length) return false;
  let depth = 0;
  for (const t of toks) {
    if (t.type === 'op') {
      if (t.value === '(' || t.value === '[' || t.value === '{') depth++;
      else if (t.value === ')' || t.value === ']' || t.value === '}') depth--;
    }
  }
  if (depth > 0) return true;
  const last = toks[toks.length - 1];
  if (last.type === 'cont') return true;
  if (last.type === 'op' && INCOMPLETE_END_OPS.has(last.value)) return true;
  return false;
}

module.exports = { tokenize, groupStatements };