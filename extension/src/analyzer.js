'use strict';
/**
 * analyzer.js — lightweight Xbase++ semantic analyzer (no vscode dependency).
 *
 * Two passes over the tokenized source:
 *   pass 1 — structure: scopes (file/function/block/class), declarations,
 *            definitions, references, #define constants, type inference
 *   pass 2 — resolution: undefined variables, out-of-scope variables,
 *            use-before-declaration, type mismatches, unknown functions
 *
 * The analyzer is deliberately biased against false positives:
 *   - any `x := …` counts as a declaration (Xbase++ auto-creates memory vars)
 *   - FOR-loop variables and `… TO var` targets are auto-declared
 *   - statements starting with a known (built-in or user) command are skipped —
 *     command syntax is preprocessor-macro sugar we cannot fully parse
 *   - `alias->field` references are skipped (no DBF field information)
 *   - #ifdef branches with unknown symbols are parsed (best effort)
 */
const { tokenize, groupStatements } = require('./tokenizer');

/* ---------------- tables ---------------- */

const PREFIX_TYPE = { n: 'N', c: 'C', d: 'D', l: 'L', a: 'A', o: 'O', m: 'M', b: 'B' };
const TYPE_NAME = {
  N: 'Numeric', C: 'Character', D: 'Date', L: 'Logical', A: 'Array',
  O: 'Object', M: 'Memo', B: 'Code block', U: 'NIL',
};

const CONTROL_KEYWORDS = new Set([
  'if', 'else', 'elseif', 'endif', 'do', 'case', 'otherwise', 'endcase',
  'while', 'enddo', 'endfor', 'next', 'for', 'each', 'in', 'to', 'step',
  'exit', 'loop',
  'scan', 'endscan', 'return', 'procedure', 'function', 'method', 'class',
  'endclass', 'begin', 'sequence', 'recovery', 'recover', 'finally', 'end',
  'endsequence', 'text', 'endtext', 'switch', 'endswitch', 'self', 'super',
  'nil', 'of', 'as',
  'with', 'using', 'thread', 'default', 'static', 'exported', 'protected',
  'hidden', 'var', 'access', 'assign', 'data', 'constant', 'memvar',
  'local', 'public', 'private', 'parameter', 'parameters', 'field',
  'accept', 'input', 'count', 'sum', 'total', 'average', 'store',
]);

const DECL_KEYWORDS = new Set([
  'local', 'public', 'private', 'static', 'parameter', 'parameters',
  'field', 'memvar',
]);

const TO_DECL_LEADERS = new Set(['accept', 'input', 'count', 'sum', 'total', 'average']);

// small return-type map for common library functions (inference)
const KNOWN_RETURNS = {
  date: 'D', ctod: 'D', dtoc: 'C', val: 'N', asc: 'N', len: 'N', space: 'C',
  alltrim: 'C', trim: 'C', ltrim: 'C', rtrim: 'C', upper: 'C', lower: 'C',
  str: 'C', transform: 'C', substr: 'C', left: 'C', right: 'C', at: 'N',
  round: 'N', int: 'N', floor: 'N', abs: 'N', time: 'C', year: 'N',
  month: 'N', day: 'N', hour: 'N', min: 'N', max: 'N', empty: 'L',
  file: 'L', deleted: 'L', recno: 'N', lastrec: 'N', netname: 'C', os: 'C',
  version: 'C', messagebox: 'N', replicat: 'N', type: 'C', valtype: 'C',
  cname: 'C', class: 'C', classname: 'C', dtoS: 'C', stod: 'D', dtos: 'C',
  atail: 'N', iif: null,
};

const ASSIGN_OPS = new Set([':=', '+=', '-=', '*=', '/=', '%=', '.=', '**=']);
const CMP_OPS = new Set(['==', '!=', '<>', '<=', '>=', '=', '<', '>']);
const INCOMPLETE_END_OPS = new Set([
  ':=', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<>', '<=', '>=',
  '=', '<', '>', '+', '-', '*', '/', '%', '^', ',', '(', '[', '{', '->', '|',
]);

/* ---------------- helpers ---------------- */

function lower(s) { return String(s == null ? '' : s).toLowerCase(); }

function significant(toks, from) {
  for (let k = from || 0; k < toks.length; k++) {
    if (toks[k].type !== 'cont') return toks[k];
  }
  return null;
}

function nextSignificant(toks, k) {
  for (let j = k + 1; j < toks.length; j++) {
    if (toks[j].type !== 'cont') return { tok: toks[j], idx: j };
  }
  return null;
}

function prevSignificant(toks, k) {
  for (let j = k - 1; j >= 0; j--) {
    if (toks[j].type !== 'cont') return { tok: toks[j], idx: j };
  }
  return null;
}

/* ---------------- user-defined #command / #translate parsing ---------------- */

/** Collapse line-continuation markers and whitespace runs. */
function normalizeCommandWs(s, stripSemi) {
  let out = String(s == null ? '' : s);
  if (stripSemi) out = out.replace(/\s*[;\\]\s*/g, ' ');
  out = out.replace(/\s{2,}/g, ' ');
  return out.trim();
}

/**
 * First identifier a user would type for a #command pattern: the first
 * top-level identifier (outside <placeholders> and [...] / (...) groups).
 * Falls back to the first identifier outside <placeholders> so that
 * expression-style #translate patterns still get a usable label.
 */
function extractCommandKeyword(pattern) {
  const readIdent = (from) => {
    let k = from;
    while (k < pattern.length && /[A-Za-z0-9_]/.test(pattern[k])) k++;
    return pattern.slice(from, k);
  };
  // pass 1 — top level only
  let depth = 0, k = 0;
  while (k < pattern.length) {
    const c = pattern[k];
    if (c === '<') { while (k < pattern.length && pattern[k] !== '>') k++; k++; continue; }
    if (c === '[' || c === '(') { depth++; k++; continue; }
    if (c === ']' || c === ')') { depth = Math.max(0, depth - 1); k++; continue; }
    if (depth === 0 && /[A-Za-z_]/.test(c)) return readIdent(k);
    k++;
  }
  // pass 2 — anywhere outside <placeholders>
  k = 0;
  while (k < pattern.length) {
    const c = pattern[k];
    if (c === '<') { while (k < pattern.length && pattern[k] !== '>') k++; k++; continue; }
    if (/[A-Za-z_]/.test(c)) return readIdent(k);
    k++;
  }
  return null;
}

/**
 * Parse a #command/#xcommand/#translate/#xtranslate definition into
 * { directive, name, pattern, replacement }. `raw` is the full multi-line
 * preprocessor line (continuations already joined by the tokenizer).
 * Returns null when there is nothing to offer.
 */
function parseUserCommand(directive, raw) {
  if (!raw) return null;
  // strip the leading directive token (#command, #xtranslate, …)
  const rest = String(raw).replace(/^\s*#\s*[A-Za-z_]\w*/, '');
  // find the top-level '=>' separator (skipping <placeholders>, (), [])
  let depth = 0;
  let split = -1;
  for (let k = 0; k < rest.length - 1; k++) {
    const c = rest[k];
    if (c === '<' || c === '(' || c === '[') depth++;
    else if (c === '>' || c === ')' || c === ']') depth = Math.max(0, depth - 1);
    else if (c === '=' && depth === 0 && rest[k + 1] === '>') { split = k; break; }
  }
  const pattern = normalizeCommandWs(split >= 0 ? rest.slice(0, split) : rest, true);
  const replacement = normalizeCommandWs(split >= 0 ? rest.slice(split + 2) : '', false);
  if (!pattern && !replacement) return null;
  return { directive, name: extractCommandKeyword(pattern), pattern, replacement };
}

/* ---------------- analyzer ---------------- */

/**
 * @param {string} source
 * @param {object} [opts]
 * @param {Set<string>} [opts.knownFunctions]  lowercase names (builtins + workspace)
 * @param {Set<string>} [opts.knownClasses]    lowercase names
 * @param {Set<string>} [opts.knownCommands]   lowercase names (built-in commands)
 * @param {Set<string>} [opts.knownWords]      extra known identifiers
 * @param {function(string):string|null} [opts.classResolver] variable name -> user class name
 * @param {object} [opts.diagnostics] {variables, typeMismatch, unknownFunctions}
 * @returns {object} analysis model (see README of this file / smoke tests)
 */
function analyze(source, opts) {
  opts = opts || {};
  const diagCfg = Object.assign(
    { variables: true, typeMismatch: true, unknownFunctions: false, unused: true, unusedFunctions: false },
    opts.diagnostics || {}
  );

  const knownFunctions = new Set(opts.knownFunctions || []);
  const knownClasses = new Set(opts.knownClasses || []);
  const knownCommands = new Set(opts.knownCommands || []);
  const knownWords = new Set(opts.knownWords || []);
  knownWords.add('nil'); knownWords.add('self'); knownWords.add('super');

  // Multi-word commands are stored as phrases ('COPY TO', 'SET FILTER TO',
  // 'APPEND FROM …'); their leading word identifies command statements too.
  const commandFirstWords = new Set();
  for (const c of knownCommands) {
    if (c.includes(' ')) commandFirstWords.add(c.split(' ')[0]);
  }

  const model = {
    functions: [],                 // {name, lower, kind, className, namePos, paramCount}
    classes: [],                   // {name, lower, superclass, namePos, members[]}
    methods: new Map(),            // 'cls:mem' -> [{line, char, len}]
    classMembers: new Map(),       // 'cls:mem' -> [{line, char, len, className}]
    variables: new Map(),          // lower -> {name, decls[], uses[], init, ofClass}
    defines: new Map(),            // lower -> {name, pos, len}
    commands: new Set(),           // user-defined #command/#translate names (lower)
    userCommands: [],              // parsed #command/#translate definitions
    includes: [],                  // {file, line}
    refs: [],                      // all recorded references
    inferred: new Map(),           // lower -> {type, line, source}
    objectBindings: new Map(),     // lower -> className
    diagnostics: [],
    blocks: [],                    // {type, open, close, closeText, middles[]}
    _frames: new Map(),            // frame id -> frame
  };

  /* ----- raw source lines (for doc-comment extraction) ----- */
  const sourceLines = source.split(/\r\n|\r|\n/);

  /**
   * Collect the comment block immediately preceding `declLine` (a 0-based
   * line index). Handles //, column-* and NOTE line comments as well as
   * block (* … *) comments. Returns the cleaned multi-line text or null.
   */
  function docCommentFor(declLine) {
    if (!(declLine > 0)) return null;
    const parts = [];
    let l = declLine - 1;
    let inBlock = false;
    while (l >= 0 && parts.length < 40) {
      const raw = sourceLines[l];
      const t = raw.trim();
      if (!t) break;                                   // blank line ends the block
      if (inBlock) {
        parts.unshift(raw);
        if (/^\/\*/.test(t)) break;                    // reached the block opener
        l--; continue;
      }
      if (/^\/\*/.test(t) && /\*\/$/.test(t)) { parts.unshift(raw); break; }  // one-line /** … */
      if (/\*\/$/.test(t)) { parts.unshift(raw); inBlock = true; l--; continue; } // block tail
      if (/^\/\*/.test(t)) { parts.unshift(raw); break; }                      // block head
      if (/^\/\//.test(t) || /^\*/.test(t) || /^NOTE\b/i.test(t)) { parts.unshift(raw); l--; continue; }
      break;                                           // not a comment line
    }
    if (!parts.length) return null;
    const cleaned = [];
    for (const p of parts) {
      let t = p.trim();
      t = t.replace(/^\/\*\s?/, '').replace(/\s*\*\/$/, '');  // /* … */
      t = t.replace(/^\/+/, '');                                   // // …
      t = t.replace(/^\*+\s?/, '');                                // * … / ** …
      t = t.replace(/^NOTE\s*/i, '');                              // NOTE …
      t = t.trim();
      if (t) cleaned.push(t);
    }
    return cleaned.length ? cleaned.join('\n') : null;
  }

  /* ----- scope frames ----- */
  let frameSeq = 0;
  const fileFrame = { id: ++frameSeq, kind: 'file', name: null, vars: new Map(), parent: null };
  model._frames.set(fileFrame.id, fileFrame);
  let frames = [fileFrame];
  const classStack = [];
  let visibility = 'EXPORTED';

  function currentFunc() {
    for (let i = frames.length - 1; i >= 0; i--) {
      if (frames[i].kind === 'func') return frames[i];
    }
    return fileFrame;
  }

  function pushFrame(frame) { frames.push(frame); model._frames.set(frame.id, frame); return frame; }
  function popFrame() { if (frames.length > 1) frames.pop(); }

  function newFrame(kind, name, parent) {
    return { id: ++frameSeq, kind, name: name || null, vars: new Map(), parent: parent || frames[frames.length - 1] };
  }

  /* ----- declaration index ----- */
  const allDecls = new Map(); // lower -> [{frameId, frameKind, frameName, line, char, len, kind}]

  function getVarInfo(frame, name) {
    const l = lower(name);
    let v = frame.vars.get(l);
    if (!v) { v = { name, lower: l, decls: [], uses: [] }; frame.vars.set(l, v); }
    return v;
  }

  function registerDecl(name, kind, tok, frame) {
    const l = lower(name);
    const pos = { line: tok.line, char: tok.char, len: tok.value.length };
    // file-level variable record
    let rec = model.variables.get(l);
    if (!rec) {
      rec = { name, lower: l, decls: [], uses: [], init: null, ofClass: null };
      model.variables.set(l, rec);
    }
    rec.decls.push({ pos, kind, frameId: frame.id, frameKind: frame.kind, frameName: frame.name });
    if (!allDecls.has(l)) allDecls.set(l, []);
    allDecls.get(l).push({ frameId: frame.id, frameKind: frame.kind, frameName: frame.name, kind, pos });
    // frame-local record
    const fv = getVarInfo(frame, name);
    fv.decls.push({ pos, kind, frameId: frame.id, frameKind: frame.kind, frameName: frame.name });
    return rec;
  }

  function addRef(rec) { model.refs.push(rec); return rec; }

  function addUse(varRec, ref) {
    varRec.uses.push(ref);
    addRef(ref);
  }

  function diagnostic(severity, code, message, pos) {
    model.diagnostics.push({
      severity, code, message,
      line: pos.line, char: pos.char, endChar: pos.char + (pos.len || 0),
    });
  }

  /* ----- type inference ----- */

  function setInferred(name, type, line, source, className) {
    const l = lower(name);
    if (!type) return;
    const cur = model.inferred.get(l);
    if (!cur) model.inferred.set(l, { type, line, source, className: className || (cur && cur.className) || null });
    if (className && (!cur || !cur.className)) {
      const e = model.inferred.get(l);
      e.className = className;
    }
  }

  function inferTokens(toks) {
    const t = toks.filter((x) => x.type !== 'cont');
    if (!t.length) return null;

    if (t.length === 1) {
      const x = t[0];
      if (x.type === 'string') return { type: 'C' };
      if (x.type === 'number') return { type: 'N' };
      if (x.type === 'op') {
        if (/^\.T\.$/i.test(x.value)) return { type: 'L' };
        if (/^\.F\.$/i.test(x.value)) return { type: 'L' };
        if (/^\.NULL\.$/i.test(x.value)) return { type: 'U' };
      }
      if (x.type === 'ident') {
        const l = lower(x.value);
        if (l === 'nil') return { type: 'U' };
        if (l === 'self' || l === 'super') return { type: 'O' };
        const inf = model.inferred.get(l);
        if (inf) return { type: inf.type, className: inf.className };
      }
      return null;
    }

    // array / code-block literal
    if (t[0].type === 'op' && t[0].value === '{') {
      const nx = significant(t, 1);
      if (nx && nx.type === 'op' && nx.value === '|') return { type: 'B' };
      return { type: 'A' };
    }

    // Class():new()  /  Class:new()
    if (t[0].type === 'ident' && t[1] && t[1].value === '(' && t[2] && t[2].value === ')' &&
        t[3] && t[3].value === ':' && t[4] && t[4].type === 'ident' && lower(t[4].value) === 'new') {
      return { type: 'O', className: t[0].value };
    }

    // call: Class(...) or known-return function
    if (t[0].type === 'ident' && t[1] && t[1].value === '(') {
      const cn = lower(t[0].value);
      if (knownClasses.has(cn) || modelClassesLocal.has(cn)) return { type: 'O', className: t[0].value };
      if (Object.prototype.hasOwnProperty.call(KNOWN_RETURNS, cn) && KNOWN_RETURNS[cn]) {
        return { type: KNOWN_RETURNS[cn] };
      }
      return null;
    }

    // comparisons / logical combinations -> Logical
    for (const x of t) {
      if (x.type === 'op') {
        if (CMP_OPS.has(x.value)) return { type: 'L' };
        if (/^\.(AND|OR|NOT)\.$/i.test(x.value)) return { type: 'L' };
      }
    }
    return null;
  }

  const modelClassesLocal = new Set(); // lowercase class names defined in this file

  function checkTypeMismatch(varName, inferred, line) {
    if (!diagCfg.typeMismatch || !inferred || !inferred.type) return;
    const first = String(varName || '').charAt(0).toLowerCase();
    const want = PREFIX_TYPE[first];
    if (!want) return;
    if (inferred.type === want || inferred.type === 'U') return;
    const key = lower(varName) + ':' + inferred.type;
    if (typeWarned.has(key)) return;
    typeWarned.add(key);
    diagnostic(
      'warning', 'xbasepp-type-mismatch',
      `Type mismatch: assigning ${TYPE_NAME[inferred.type] || inferred.type} to ` +
      `${TYPE_NAME[want] || want}-prefixed variable '${varName}'`,
      { line, char: 0, len: 0 }
    );
  }
  const typeWarned = new Set();

  /* ----- pass 1: structure ----- */

  const stmts = groupStatements(tokenize(source));
  const condStack = [];
  let inText = false;
  const braceStack = [];

  function condActive() {
    for (const e of condStack) if (!e.active) return false;
    return true;
  }

  function extractIncludeFile(raw) {
    const m = /#include\s+(?:<([^>]+)>|"([^"]+)")/i.exec(raw);
    return m ? (m[1] || m[2]) : null;
  }

  function handlePP(pp, stmt) {
    const d = pp.directive;
    const line = pp.line || stmtLine;
    if (d === '#define' && pp.name) {
      // locate the constant name within the raw preprocessor line so that
      // go-to-definition can point at the exact column
      let char = 0;
      const tok = stmt && stmt.tokens && stmt.tokens[0];
      if (tok && typeof tok.char === 'number' && pp.raw) {
        const idx = pp.raw.indexOf(pp.name);
        if (idx >= 0) char = tok.char + idx;
      }
      model.defines.set(lower(pp.name), { name: pp.name, pos: { line, char, len: pp.name.length } });
    } else if (d === '#undef' && pp.name) {
      model.defines.delete(lower(pp.name));
    } else if (d === '#command' || d === '#xcommand' || d === '#translate' || d === '#xtranslate') {
      if (pp.name) model.commands.add(lower(pp.name));
      // parse the full definition so completion can offer it as a snippet
      const parsed = parseUserCommand(d, pp.raw);
      if (parsed) {
        model.userCommands.push({
          directive: d,
          name: parsed.name,
          pattern: parsed.pattern,
          replacement: parsed.replacement,
          pos: { line, char: (stmt && stmt.tokens && stmt.tokens[0] && stmt.tokens[0].char) || 0 },
        });
      }
    } else if (d === '#include') {
      const f = extractIncludeFile(pp.raw || '');
      if (f) model.includes.push({ file: f, line });
    } else if (d === '#ifdef' || d === '#ifndef' || d === '#if') {
      const m = /#ifn?def\s+([A-Za-z_]\w*)/i.exec(pp.raw || '');
      const sym = m ? lower(m[1]) : null;
      let active = true;
      if (d === '#ifdef') active = sym ? model.defines.has(sym) : true;
      else if (d === '#ifndef') active = sym ? !model.defines.has(sym) : true;
      condStack.push({ active });
    } else if (d === '#else') {
      if (condStack.length) condStack[condStack.length - 1].active = !condStack[condStack.length - 1].active;
    } else if (d === '#elif') {
      if (condStack.length) condStack[condStack.length - 1].active = false;
    } else if (d === '#endif') {
      if (condStack.length) condStack.pop();
    } else if (d === '#region' || d === '#endregion') {
      const tok = stmt && stmt.tokens && stmt.tokens[0];
      if (tok && typeof tok.char === 'number') {
        const raw = pp.raw || '';
        const idx = raw.indexOf(d);
        const char = tok.char + (idx >= 0 ? idx : 0);
        if (d === '#region') pushBlock('region', { line, char }, char + d.length);
        else closeBlock('region', { line, char, value: d });
      }
    }
    // #pragma/#page/#stdout/#error: nothing to do
  }

  let stmtLine = 0;
  let blockDepth = 0; // control-structure nesting (IF/DO WHILE/FOR/SCAN/DO CASE…)

  /* ----- control-block tracking (pairs openers with closers for the
     decorator and the formatter). Positions are {line, char, endChar};
     `middles` collect ELSE/ELSEIF/CASE/OTHERWISE/RECOVER/FINALLY tokens
     that belong to the innermost matching block. ----- */
  const blockStack = [];
  function pushBlock(type, openTok, endChar) {
    const b = {
      type,
      depth: blockStack.length,
      open: {
        line: openTok.line, char: openTok.char,
        endChar: endChar != null ? endChar : openTok.char + String(openTok.value || '').length,
      },
      close: null, closeText: null, middles: [],
    };
    model.blocks.push(b);
    blockStack.push(b);
    return b;
  }
  function closeBlock(type, closeTok) {
    for (let i = blockStack.length - 1; i >= 0; i--) {
      if (blockStack[i].type === type) {
        const b = blockStack.splice(i, 1)[0];
        b.close = {
          line: closeTok.line, char: closeTok.char,
          endChar: closeTok.char + String(closeTok.value || '').length,
        };
        b.closeText = closeTok.value;
        return b;
      }
    }
    return null;
  }
  function addMiddle(types, tok) {
    for (let i = blockStack.length - 1; i >= 0; i--) {
      if (types.indexOf(blockStack[i].type) >= 0) {
        blockStack[i].middles.push({
          kind: lower(tok.value),
          pos: { line: tok.line, char: tok.char, endChar: tok.char + String(tok.value || '').length },
        });
        return;
      }
    }
  }

  /** Parse a declaration list: name [ [size] ] [ := expr ] [ OF Class ] (, …)* */
  function parseDeclList(toks, startIdx, declKind, forceFrame) {
    const frame = forceFrame || currentFunc();
    let k = startIdx;
    while (k < toks.length) {
      const t = toks[k];
      if (t.type !== 'ident') { k++; continue; }
      const rec = registerDecl(t.value, declKind, t, frame);
      // optional [size]
      let nx = nextSignificant(toks, k);
      if (nx && nx.tok.type === 'op' && nx.tok.value === '[') {
        // scan the size expression for references, skip to matching ]
        let depth = 0;
        let j = nx.idx;
        for (; j < toks.length; j++) {
          const v = toks[j].value;
          if (toks[j].type === 'op' && v === '[') depth++;
          else if (toks[j].type === 'op' && v === ']') { depth--; if (depth === 0) break; }
        }
        scanExprTokens(toks.slice(nx.idx + 1, j), rec, frame);
        k = j;
      }
      // optional := init
      nx = nextSignificant(toks, k);
      let initEnd = toks.length;
      if (nx && nx.tok.type === 'op' && nx.tok.value === ':=') {
        // expression until top-level ',' or end
        let depth = 0;
        let j = nx.idx + 1;
        for (; j < toks.length; j++) {
          const v = toks[j].value;
          if (toks[j].type === 'op') {
            if (v === '(' || v === '[' || v === '{') depth++;
            else if (v === ')' || v === ']' || v === '}') depth--;
            else if (v === ',' && depth === 0) break;
          }
        }
        initEnd = j;
        const inf = inferTokens(toks.slice(nx.idx + 1, j));
        if (inf) {
          rec.init = { type: inf.type, line: t.line, source: 'decl' };
          setInferred(t.value, inf.type, t.line, 'decl', inf.className);
          if (inf.className) {
            rec.ofClass = rec.ofClass || inf.className;
            model.objectBindings.set(lower(t.value), inf.className);
          }
          checkTypeMismatch(t.value, inf, t.line);
        }
        scanExprTokens(toks.slice(nx.idx + 1, j), rec, frame);
        k = j;
      }
      // optional OF Class
      nx = nextSignificant(toks, k);
      if (nx && nx.tok.type === 'ident' && lower(nx.tok.value) === 'of') {
        const cn = nextSignificant(toks, nx.idx);
        if (cn && cn.tok.type === 'ident') {
          rec.ofClass = cn.tok.value;
          model.objectBindings.set(lower(t.value), cn.tok.value);
          setInferred(t.value, 'O', t.line, 'of', cn.tok.value);
          k = cn.idx;
        }
      }
      // next: ',' continues the list
      nx = nextSignificant(toks, k);
      if (nx && nx.tok.type === 'op' && nx.tok.value === ',') { k = nx.idx + 1; continue; }
      break;
    }
  }

  /** Scan expression tokens for references/assignments/members/calls. */
  function scanExprTokens(toks, ownerVar, ownerFrame) {
    for (let k = 0; k < toks.length; k++) {
      const t = toks[k];
      if (t.type === 'cont') continue;

      if (t.type === 'macro') {
        if (t.name) varRef(toks, k, t.name, 'macro');
        continue;
      }

      if (t.type === 'op') {
        if (t.value === '{') {
          const nx = nextSignificant(toks, k);
          if (nx && nx.tok.type === 'op' && nx.tok.value === '|') {
            // code block { |params| … }
            const bf = newFrame('block', null, currentFunc());
            pushFrame(bf);
            braceStack.push({ isBlock: true, frameId: bf.id });
            // parse params until closing |
            let j = nx.idx + 1;
            while (j < toks.length) {
              const p = toks[j];
              if (p.type === 'op' && p.value === '|') break;
              if (p.type === 'ident') registerDecl(p.value, 'param', p, bf);
              j++;
            }
            k = j;
            continue;
          }
          braceStack.push({ isBlock: false });
          continue;
        }
        if (t.value === '}') {
          const entry = braceStack.pop();
          if (entry && entry.isBlock) {
            while (frames.length > 1 && frames[frames.length - 1].id !== entry.frameId) popFrame();
            if (frames.length > 1) popFrame();
          }
          continue;
        }
        if (t.value === '->') continue; // handled via ident adjacency
        if (ASSIGN_OPS.has(t.value)) {
          // handleAssign scans the whole RHS (including any code block);
          // skip ahead to the last token it consumed so the main scan does
          // not process those tokens twice with a stale frame stack
          const lastIdx = handleAssign(toks, k, ownerVar, ownerFrame);
          if (lastIdx > k) k = lastIdx;
          continue;
        }
        continue;
      }

      if (t.type !== 'ident') continue;

      const l = lower(t.value);
      const nx = nextSignificant(toks, k);
      const pv = prevSignificant(toks, k);

      // field reference: alias->field or field->…
      if (nx && nx.tok.type === 'op' && nx.tok.value === '->') {
        addRef({ kind: 'field', name: t.value, lower: l, pos: { line: t.line, char: t.char, len: t.value.length }, frames: frames.map((f) => f.id) });
        continue;
      }
      if (pv && pv.tok.type === 'op' && pv.tok.value === '->') {
        addRef({ kind: 'field', name: t.value, lower: l, pos: { line: t.line, char: t.char, len: t.value.length }, frames: frames.map((f) => f.id) });
        continue;
      }

      // member access: recv:member [ ( … ) ]
      if (nx && nx.tok.type === 'op' && nx.tok.value === ':') {
        const mem = nextSignificant(toks, nx.idx);
        if (mem && mem.tok.type === 'ident') {
          const memberRef = {
            kind: 'member', name: mem.tok.value, lower: lower(mem.tok.value),
            pos: { line: mem.tok.line, char: mem.tok.char, len: mem.tok.value.length },
            recv: t.value, recvLower: l,
            recvPos: { line: t.line, char: t.char, len: t.value.length },
            frames: frames.map((f) => f.id),
          };
          addRef(memberRef);
          // receiver is a variable reference unless it is a known class or keyword
          if (!knownClasses.has(l) && !modelClassesLocal.has(l) && !CONTROL_KEYWORDS.has(l)) {
            varRef(toks, k, t.value, 'var');
          }
          k = mem.idx;
          continue;
        }
      }

      // call: name(
      if (nx && nx.tok.type === 'op' && nx.tok.value === '(') {
        if (CONTROL_KEYWORDS.has(l)) continue;
        addRef({ kind: 'call', name: t.value, lower: l, pos: { line: t.line, char: t.char, len: t.value.length }, frames: frames.map((f) => f.id) });
        continue;
      }

      // control keywords are not variables
      if (CONTROL_KEYWORDS.has(l)) continue;

      // a plain-assignment target (`x := …`) is a write/declaration, not a
      // read — unused-symbol detection must not count it as a use.
      // Compound assignments (`x += …`) DO read the target and stay.
      if (nx && nx.tok.type === 'op' && nx.tok.value === ':=') continue;

      // bare identifier -> variable reference
      varRef(toks, k, t.value, 'var');
    }
  }

  function varRef(toks, k, name, kind) {
    const t = toks[k];
    const l = lower(name);
    let rec = model.variables.get(l);
    if (!rec) {
      rec = { name, lower: l, decls: [], uses: [], init: null, ofClass: null };
      model.variables.set(l, rec);
    }
    const ref = { kind, name, lower: l, pos: { line: t.line, char: t.char, len: t.value.length }, frames: frames.map((f) => f.id) };
    addUse(rec, ref);
  }

  function handleAssign(toks, k, ownerVar, ownerFrame) {
    // index of the last significant RHS token (returned so the caller can
    // skip tokens already consumed by the RHS scan)
    let lastIdx = k;
    for (let j = toks.length - 1; j > k; j--) {
      if (toks[j].type !== 'cont') { lastIdx = j; break; }
    }
    // find the assignment target: look back over the left-hand side
    const pv = prevSignificant(toks, k);
    if (!pv) return lastIdx;
    const tgt = pv.tok;

    // member assignment (oVar:prop := x) — target token is the member name;
    // the receiver was already referenced during the member scan.
    const pv2 = prevSignificant(toks, pv.idx);
    if (pv2 && pv2.tok.type === 'op' && pv2.tok.value === ':') return lastIdx;

    // array element assignment (aArr[n] := x) — declare the base identifier
    if (tgt.type === 'op' && tgt.value === ']') {
      let depth = 0;
      for (let j = pv.idx - 1; j >= 0; j--) {
        const t = toks[j];
        if (t.type !== 'op') continue;
        if (t.value === ')' || t.value === ']' || t.value === '}') depth++;
        else if (t.value === '(' || t.value === '[' || t.value === '{') {
          if (depth === 0) {
            if (t.value === '[' && j >= 1 && toks[j - 1].type === 'ident') {
              declareImplicit(toks[j - 1], ownerFrame);
            }
            break;
          }
          depth--;
        }
      }
      return lastIdx;
    }

    if (tgt.type !== 'ident') return lastIdx;
    // field assignment (alias->field := x) — skip
    if (pv2 && pv2.tok.type === 'op' && pv2.tok.value === '->') return lastIdx;

    declareImplicit(tgt, ownerFrame);

    // inference from the right-hand side
    const rhs = toks.slice(k + 1).filter((x) => x.type !== 'cont');
    const inf = inferTokens(rhs);
    const l = lower(tgt.value);
    let rec = model.variables.get(l);
    if (rec && inf) {
      if (!rec.init) {
        rec.init = { type: inf.type, line: tgt.line, source: 'assign' };
        setInferred(tgt.value, inf.type, tgt.line, 'assign', inf.className);
        if (inf.className) {
          rec.ofClass = rec.ofClass || inf.className;
          model.objectBindings.set(l, inf.className);
        }
      }
      // always check the new assignment against the variable's prefix type
      checkTypeMismatch(tgt.value, inf, tgt.line);
    }
    // RHS references (e.g. nTotal += MAXI references MAXI)
    scanExprTokens(rhs, rec || null, ownerFrame);
    return lastIdx;
  }


  function declareImplicit(tok, frame) {
    const l = lower(tok.value);
    const f = frame || currentFunc();
    // already declared in the scope chain?
    for (let i = frames.length - 1; i >= 0; i--) {
      if (frames[i].vars.has(l)) return;
    }
    if (model.defines.has(l)) return;
    registerDecl(tok.value, 'implicit', tok, f);
  }

  function parseParamList(toks, openIdx, funcFrame) {
    let depth = 0;
    let j = openIdx;
    for (; j < toks.length; j++) {
      const v = toks[j].value;
      if (toks[j].type === 'op') {
        if (v === '(') depth++;
        else if (v === ')') { depth--; if (depth === 0) break; }
      }
    }
    const names = [];
    for (let p = openIdx + 1; p < j; p++) {
      if (toks[p].type === 'ident') {
        registerDecl(toks[p].value, 'param', toks[p], funcFrame);
        names.push({ name: toks[p].value, line: toks[p].line });
      }
    }
    return { end: j, names };
  }

  for (const stmt of stmts) {
    stmtLine = stmt.line;
    const toks = stmt.tokens.filter((t) => t.type !== 'cont');
    if (!toks.length) continue;

    if (stmt.pp) {
      handlePP(stmt.pp, stmt);
      continue;
    }
    if (!condActive()) continue;

    if (inText) {
      if (lower(toks[0].value) === 'endtext') { inText = false; closeBlock('text', toks[0]); }
      continue;
    }

    const t0 = toks[0];
    if (t0.type !== 'ident') {
      // expression-leading statement (e.g. @ … SAY, ? …, assignment)
      scanExprTokens(toks, null, null);
      continue;
    }
    const l0 = lower(t0.value);

    // track control-structure depth so RETURN only closes function scopes
    if (l0 === 'if' || l0 === 'while' || l0 === 'for' || l0 === 'scan' || l0 === 'switch') blockDepth++;
    else if (l0 === 'do') {
      const nx = significant(toks, 1);
      if (nx && nx.type === 'ident' && (lower(nx.value) === 'while' || lower(nx.value) === 'case')) blockDepth++;
    } else if (l0 === 'endif' || l0 === 'enddo' || l0 === 'endfor' || l0 === 'next' ||
               l0 === 'endscan' || l0 === 'endswitch' || l0 === 'endcase') {
      blockDepth = Math.max(0, blockDepth - 1);
    }

    // record control-block pairings (decorator + formatter)
    {
      const nx1 = significant(toks, 1);
      const nxIs = (w) => nx1 && nx1.type === 'ident' && lower(nx1.value) === w;
      if (l0 === 'if') pushBlock('if', t0);
      else if (l0 === 'while') pushBlock('while', t0);
      else if (l0 === 'for') pushBlock('for', t0);
      else if (l0 === 'scan') pushBlock('scan', t0);
      else if (l0 === 'switch') pushBlock('switch', t0);
      else if (l0 === 'do' && (nxIs('while') || nxIs('case'))) {
        pushBlock(nxIs('while') ? 'while' : 'case', t0, nx1.char + nx1.value.length);
      } else if (l0 === 'begin' && nxIs('sequence')) {
        pushBlock('sequence', t0, nx1.char + nx1.value.length);
      } else if (l0 === 'else' || l0 === 'elseif') addMiddle(['if'], t0);
      else if (l0 === 'case' || l0 === 'otherwise') addMiddle(['case', 'switch'], t0);
      else if (l0 === 'recover' || l0 === 'recovery' || l0 === 'finally') addMiddle(['sequence'], t0);
      else if (l0 === 'endif') closeBlock('if', t0);
      else if (l0 === 'endfor' || l0 === 'next') closeBlock('for', t0);
      else if (l0 === 'enddo') closeBlock('while', t0);
      else if (l0 === 'endscan') closeBlock('scan', t0);
      else if (l0 === 'endcase') closeBlock('case', t0);
      else if (l0 === 'endswitch') closeBlock('switch', t0);
      else if (l0 === 'endsequence') closeBlock('sequence', t0);
      else if (l0 === 'end' && nxIs('sequence')) closeBlock('sequence', t0);
    }

    // Statements starting with a known name are command syntax — skip them
    // when they are NOT a call (`Name(...)`) and NOT an assignment
    // (`name := value`). The language database classifies many statement
    // keywords (LOCAL, FOR, RETURN, SET, CLASS …) as commands or functions,
    // so CONTROL_KEYWORDS are excluded; everything else (USE File, SET
    // FILTER TO x, INDEX ON …) is preprocessor/compiler sugar whose
    // arguments are not ordinary variable references.
    if (!CONTROL_KEYWORDS.has(l0) &&
        (knownCommands.has(l0) || knownFunctions.has(l0) ||
         commandFirstWords.has(l0) || model.commands.has(l0))) {
      const nx1 = significant(toks, 1);
      const isAssign = nx1 && nx1.type === 'op' && ASSIGN_OPS.has(nx1.value);
      const isCall = nx1 && nx1.type === 'op' && nx1.value === '(';
      if (!isAssign && !isCall) {
        addRef({ kind: 'commanduse', name: t0.value, lower: l0, pos: { line: t0.line, char: t0.char, len: t0.value.length }, frames: frames.map((f) => f.id) });
        continue;
      }
    }

    switch (l0) {
      case 'text':
        inText = true;
        pushBlock('text', t0);
        continue;

      case 'return': {
        // scan the returned expression for references first
        scanExprTokens(toks.slice(1), null, null);
        // a RETURN at function top level ends the function's scope; RETURN
        // inside a code block or control structure keeps the scope alive
        const top = frames[frames.length - 1];
        if (top && top.kind === 'func' && blockDepth === 0) frames.pop();
        continue;
      }

      case 'class': {
        const nameTok = significant(toks, 1);
        while (frames.length > 1) frames.pop(); // class defs are top-level too
        if (nameTok && nameTok.type === 'ident') {
          const classFrame = newFrame('class', nameTok.value, frames[frames.length - 1]);
          pushFrame(classFrame);
          classStack.push(classFrame);
          visibility = 'EXPORTED';
          modelClassesLocal.add(lower(nameTok.value));
          knownClasses.add(lower(nameTok.value));
          const cls = {
            name: nameTok.value, lower: lower(nameTok.value), superclass: null,
            namePos: { line: nameTok.line, char: nameTok.char, len: nameTok.value.length },
            members: [],
          };
          model.classes.push(cls);
          pushBlock('class', t0);
          // CLASS Name [OF Super] — capture the superclass
          for (let j = toks.indexOf(nameTok) + 1; j < toks.length; j++) {
            if (toks[j].type === 'ident' && lower(toks[j].value) === 'of') {
              const cn = nextSignificant(toks, j);
              if (cn && cn.tok.type === 'ident') {
                cls.superclass = cn.tok.value;
                addRef({ kind: 'classref', name: cn.tok.value, lower: lower(cn.tok.value), pos: { line: cn.tok.line, char: cn.tok.char, len: cn.tok.value.length }, frames: [] });
              }
              break;
            }
          }
        }
        continue;
      }

      case 'endclass': {
        closeBlock('class', t0);
        const cf = classStack.pop();
        if (cf) {
          while (frames.length > 1 && frames[frames.length - 1].id !== cf.id) popFrame();
          if (frames.length > 1) popFrame();
        }
        visibility = 'EXPORTED';
        continue;
      }

      case 'exported': visibility = 'EXPORTED'; continue;
      case 'protected': visibility = 'PROTECTED'; continue;
      case 'hidden': visibility = 'HIDDEN'; continue;

      case 'var': {
        // class member variables: VAR a, b, c
        const cf = classStack[classStack.length - 1];
        if (cf) {
          const clsName = cf.name;
          for (let j = 1; j < toks.length; j++) {
            if (toks[j].type === 'ident' && lower(toks[j].value) !== 'var') {
              addClassMember(clsName, toks[j], 'var', visibility);
            }
          }
        }
        continue;
      }

      case 'method': {
        const cf = classStack[classStack.length - 1];
        if (cf) {
          // member declaration: METHOD Show, Hide [CLASS]
          // (only the CLASS modifier is excluded — member names may legally
          // collide with command keywords, e.g. METHOD Total)
          for (let j = 1; j < toks.length; j++) {
            const t = toks[j];
            if (t.type === 'ident' && lower(t.value) !== 'class') {
              addClassMember(cf.name, t, 'method', visibility);
            }
          }
          continue;
        }
        // implementation: METHOD [Class:]Name( … )
        const nameTok = significant(toks, 1);
        if (!nameTok || nameTok.type !== 'ident') continue;
        let className = null;
        let memName = nameTok.value;
        // Class:Name form — tokenizer splits ':' as op
        const colon = nextSignificant(toks, toks.indexOf(nameTok));
        if (colon && colon.tok.type === 'op' && colon.tok.value === ':') {
          const mem = nextSignificant(toks, colon.idx);
          if (mem && mem.tok.type === 'ident') {
            className = nameTok.value;
            memName = mem.tok.value;
            addRef({ kind: 'classref', name: className, lower: lower(className), pos: { line: nameTok.line, char: nameTok.char, len: nameTok.value.length }, frames: [] });
          }
        }
        const memTok = className ? significant(toks, colon.idx + 1) || nameTok : nameTok;
        while (frames.length > 1) frames.pop(); // method impls are top-level too
        const ff = newFrame('func', (className ? className + ':' : '') + memName, frames[frames.length - 1]);
        pushFrame(ff);
        model.functions.push({
          name: memName, lower: lower(memName), kind: 'method', className,
          namePos: { line: memTok.line, char: memTok.char, len: memTok.value.length },
          paramCount: 0,
          docComment: docCommentFor(memTok.line),
        });
        // record method impl position + params
        const mkey = (className ? lower(className) + ':' : '') + lower(memName);
        if (!model.methods.has(mkey)) model.methods.set(mkey, []);
        model.methods.get(mkey).push({ line: t0.line, char: t0.char, len: t0.value.length });
        // find '(' for params
        const fnRec = model.functions[model.functions.length - 1];
        for (let j = 1; j < toks.length; j++) {
          if (toks[j].type === 'op' && toks[j].value === '(') {
            fnRec.params = parseParamList(toks, j, ff).names;
            break;
          }
        }
        continue;
      }

      case 'access':
      case 'assign': {
        const cf = classStack[classStack.length - 1];
        if (cf) {
          const nameTok = significant(toks, 1);
          if (nameTok && nameTok.type === 'ident') addClassMember(cf.name, nameTok, l0, visibility);
        }
        continue;
      }

      case 'function':
      case 'procedure': {
        const nameTok = significant(toks, 1);
        if (!nameTok || nameTok.type !== 'ident') continue;
        // definitions are top-level: reset any frames left open by the
        // previous function (which may lack an explicit RETURN)
        while (frames.length > 1) frames.pop();
        const ff = newFrame('func', nameTok.value, frames[frames.length - 1]);
        pushFrame(ff);
        model.functions.push({
          name: nameTok.value, lower: lower(nameTok.value), kind: l0 === 'function' ? 'function' : 'procedure',
          className: null,
          namePos: { line: nameTok.line, char: nameTok.char, len: nameTok.value.length },
          paramCount: 0, params: [],
          docComment: docCommentFor(nameTok.line),
        });
        for (let j = 1; j < toks.length; j++) {
          if (toks[j].type === 'op' && toks[j].value === '(') {
            model.functions[model.functions.length - 1].params = parseParamList(toks, j, ff).names;
            break;
          }
        }
        continue;
      }

      case 'static': {
        const nx = significant(toks, 1);
        if (nx && nx.type === 'ident' && (lower(nx.value) === 'function' || lower(nx.value) === 'procedure')) {
          // STATIC FUNCTION/PROCEDURE — re-dispatch as definition
          const nameTok = significant(toks, 2);
          if (nameTok && nameTok.type === 'ident') {
            while (frames.length > 1) frames.pop();
            const ff = newFrame('func', nameTok.value, frames[frames.length - 1]);
            pushFrame(ff);
            model.functions.push({
              name: nameTok.value, lower: lower(nameTok.value), kind: 'function', className: null,
              namePos: { line: nameTok.line, char: nameTok.char, len: nameTok.value.length },
              paramCount: 0, params: [], static: true,
              docComment: docCommentFor(nameTok.line),
            });
            for (let j = 2; j < toks.length; j++) {
              if (toks[j].type === 'op' && toks[j].value === '(') {
                model.functions[model.functions.length - 1].params = parseParamList(toks, j, ff).names;
                break;
              }
            }
          }
          continue;
        }
        parseDeclList(toks, 1, 'static', currentFunc());
        continue;
      }

      case 'local': case 'public': case 'private': case 'parameter': case 'parameters':
      case 'field': case 'memvar': {
        const frame = l0 === 'public' ? fileFrame : currentFunc();
        parseDeclList(toks, 1, l0, frame);
        continue;
      }

      case 'for': {
        // FOR var := … / FOR var = … / FOR EACH item IN …
        let nameIdx = 1;
        if (significant(toks, 1) && lower(significant(toks, 1).value) === 'each') nameIdx = 2;
        const nt = significant(toks, nameIdx);
        if (nt && nt.type === 'ident') {
          registerDecl(nt.value, 'for', nt, currentFunc());
        }
        scanExprTokens(toks, null, null);
        continue;
      }

      case 'do': {
        const nx = significant(toks, 1);
        if (nx && nx.type === 'ident') {
          const nl = lower(nx.value);
          if (nl !== 'case' && nl !== 'while' && !CONTROL_KEYWORDS.has(nl)) {
            addRef({ kind: 'call', name: nx.value, lower: nl, pos: { line: nx.line, char: nx.char, len: nx.value.length }, frames: frames.map((f) => f.id) });
          }
        }
        continue;
      }

      case 'store': {
        // STORE expr TO v1, v2
        let toIdx = -1;
        for (let j = 1; j < toks.length; j++) {
          if (toks[j].type === 'ident' && lower(toks[j].value) === 'to') { toIdx = j; break; }
        }
        if (toIdx > 0) {
          const inf = inferTokens(toks.slice(1, toIdx));
          for (let j = toIdx + 1; j < toks.length; j++) {
            if (toks[j].type === 'ident') {
              declareImplicit(toks[j], null);
              if (inf) {
                const rec = model.variables.get(lower(toks[j].value));
                if (rec && !rec.init) {
                  rec.init = { type: inf.type, line: toks[j].line, source: 'store' };
                  setInferred(toks[j].value, inf.type, toks[j].line, 'store');
                  checkTypeMismatch(toks[j].value, inf, toks[j].line);
                }
              }
            }
          }
        }
        scanExprTokens(toks.slice(1, toIdx > 0 ? toIdx : toks.length), null, null);
        continue;
      }

      default: {
        if (TO_DECL_LEADERS.has(l0)) {
          // ACCEPT/INPUT/COUNT/… TO vars
          let toIdx = -1;
          for (let j = 1; j < toks.length; j++) {
            if (toks[j].type === 'ident' && lower(toks[j].value) === 'to') { toIdx = j; break; }
          }
          if (toIdx > 0) {
            for (let j = toIdx + 1; j < toks.length; j++) {
              if (toks[j].type === 'ident') declareImplicit(toks[j], null);
            }
          }
          scanExprTokens(toks, null, null);
          continue;
        }
        // generic expression statement
        scanExprTokens(toks, null, null);
        continue;
      }
    }
  }

  function addClassMember(clsName, tok, kind, vis) {
    const cls = model.classes.find((c) => c.lower === lower(clsName));
    if (!cls) return;
    const pos = { line: tok.line, char: tok.char, len: tok.value.length };
    cls.members.push({ name: tok.value, lower: lower(tok.value), kind, visibility: vis, namePos: pos });
    const key = lower(cls.name) + ':' + lower(tok.value);
    if (!model.classMembers.has(key)) model.classMembers.set(key, []);
    model.classMembers.get(key).push({ line: tok.line, char: tok.char, len: tok.value.length, className: cls.name });
  }

  /* ----- pass 2: resolution ----- */

  // merge file-local definitions into the known sets
  for (const f of model.functions) knownFunctions.add(f.lower);
  for (const c of model.classes) knownClasses.add(c.lower);

  const frameChainCache = new Map();
  function chainOf(ref) {
    let ids = frameChainCache.get(ref);
    if (!ids) { ids = ref.frames || []; frameChainCache.set(ref, ids); }
    return ids;
  }

  const warnedUndefined = new Set();
  const warnedScope = new Set();
  const warnedBeforeDecl = new Set();
  const warnedUnknownFn = new Set();

  for (const ref of model.refs) {
    if (ref.kind !== 'var' && ref.kind !== 'macro') continue;
    const l = ref.lower;

    if (model.defines.has(l) || CONTROL_KEYWORDS.has(l)) continue;

    // scope-chain lookup
    const chain = ref.frames || [];
    let decl = null;
    for (const fid of chain) {
      const fr = model._frames.get(fid);
      if (fr && fr.vars.has(l)) { decl = fr.vars.get(l); break; }
    }
    if (decl) {
      if (diagCfg.variables && decl.decls.length) {
        const allLater = decl.decls.every((d) => d.pos.line > ref.pos.line);
        if (allLater) {
          const key = l + '@' + (decl.decls[0] ? decl.decls[0].frameId : '?');
          if (!warnedBeforeDecl.has(key)) {
            warnedBeforeDecl.add(key);
            diagnostic(
              'warning', 'xbasepp-use-before-declaration',
              `Variable '${ref.name}' is used before it is declared in this scope`,
              ref.pos
            );
          }
        }
      }
      continue;
    }

    // declared somewhere else in the file?
    const elsewhere = allDecls.get(l);
    if (elsewhere && elsewhere.length && diagCfg.variables) {
      if (!warnedScope.has(l)) {
        warnedScope.add(l);
        const d0 = elsewhere[0];
        const where = d0.frameKind === 'func'
          ? `local to function '${d0.frameName}'`
          : d0.frameKind === 'block' ? 'local to a code block' : 'declared at file level';
        diagnostic(
          'error', 'xbasepp-out-of-scope-variable',
          `Variable '${ref.name}' is not visible here — it is ${where} (line ${d0.pos.line + 1})`,
          ref.pos
        );
      }
      continue;
    }

    if (knownFunctions.has(l) || knownClasses.has(l) || knownCommands.has(l) ||
        knownWords.has(l) || model.commands.has(l)) continue;

    if (diagCfg.variables && !warnedUndefined.has(l)) {
      warnedUndefined.add(l);
      diagnostic(
        'error', 'xbasepp-undefined-variable',
        `Undefined variable '${ref.name}' — never declared or assigned in this scope ` +
        `(or a field of an open table; field names cannot be verified)`,
        ref.pos
      );
    }
  }

  // unknown function calls
  if (diagCfg.unknownFunctions) {
    for (const ref of model.refs) {
      if (ref.kind !== 'call') continue;
      const l = ref.lower;
      if (knownFunctions.has(l) || knownClasses.has(l) || knownCommands.has(l) ||
          model.commands.has(l) || knownWords.has(l)) continue;
      if (warnedUnknownFn.has(l)) continue;
      warnedUnknownFn.add(l);
      diagnostic(
        'warning', 'xbasepp-unknown-function',
        `Unknown function '${ref.name}' — not in the Xbase++ catalog, the workspace index, or a user class`,
        ref.pos
      );
    }
  }

  /* ----- pass 3: unused symbols ----- */

  if (diagCfg.unused) {
    const external = opts.externalUses instanceof Set ? opts.externalUses : null;
    // declaration kinds whose scope extends beyond this file
    const FILE_SCOPED = { public: 1, private: 1, memvar: 1 };
    for (const [l, rec] of model.variables) {
      if (model.commands.has(l)) continue;
      for (const d of rec.decls) {
        if (d.kind === 'field') continue; // fields are used via alias->field (unverifiable)
        let used;
        if (FILE_SCOPED[d.kind] || (d.kind === 'implicit' && d.frameKind === 'file')) {
          // PUBLIC/PRIVATE/MEMVAR/file-level: visible to other files too
          used = rec.uses.length > 0 || !!(external && external.has(l));
        } else if (d.kind === 'static') {
          // STATIC persists across calls but is file-private
          used = rec.uses.length > 0;
        } else {
          // LOCAL/PARAMETER/FOR/implicit-in-function: count only uses whose
          // scope chain contains the declaring frame
          used = rec.uses.some((u) => !u.frames || u.frames.indexOf(d.frameId) >= 0);
        }
        if (!used) {
          const isParam = d.kind === 'param';
          diagnostic(
            isParam ? 'hint' : 'warning', 'xbasepp-unused-variable',
            isParam
              ? `Parameter '${rec.name}' is declared but never used`
              : `Variable '${rec.name}' is declared but never used`,
            d.pos
          );
        }
      }
    }
    // #define constants (references are recorded as variable uses)
    for (const [l, d] of model.defines) {
      const rec = model.variables.get(l);
      const usedHere = !!(rec && rec.uses.length > 0);
      if (!usedHere && !(external && external.has(l))) {
        diagnostic('warning', 'xbasepp-unused-define', `#define constant '${d.name}' is never used`, d.pos);
      }
    }
  }

  // unused user functions (opt-in — dynamic dispatch makes this noisy)
  if (diagCfg.unusedFunctions) {
    const externalCalls = opts.externalCalls instanceof Set ? opts.externalCalls : null;
    const called = new Set();
    for (const r of model.refs) if (r.kind === 'call') called.add(r.lower);
    const entry = opts.entryName ? lower(String(opts.entryName).replace(/\.[^.]+$/, '')) : null;
    for (const f of model.functions) {
      if (f.kind !== 'function' && f.kind !== 'procedure') continue; // methods dispatch dynamically
      if (called.has(f.lower)) continue;
      if (externalCalls && externalCalls.has(f.lower)) continue;
      if (entry && entry === f.lower) continue; // main program entry point
      diagnostic(
        'hint', 'xbasepp-unused-function',
        `Function '${f.name}' is never called — it may still be invoked dynamically or serve as a program entry point`,
        f.namePos
      );
    }
  }

  // user-class variable bindings via the resolver (classIndex)
  if (typeof opts.classResolver === 'function') {
    for (const [l, rec] of model.variables) {
      if (model.objectBindings.has(l)) continue;
      try {
        const cls = opts.classResolver(rec.name);
        if (cls) model.objectBindings.set(l, cls);
      } catch (e) { /* ignore */ }
    }
  }

  return model;
}

/* ---------------- symbol lookup (for navigation/hover) ---------------- */

function posContains(pos, line, char) {
  return pos.line === line && char >= pos.char && char < pos.char + Math.max(pos.len, 1);
}

/**
 * Find the symbol under a position.
 * @returns {{name:string, kind:string, lower:string, className?:string|null}|null}
 *   kind: 'func'|'procedure'|'method'|'class'|'member'|'var'|'define'|'call'
 */
function symbolAt(model, line, char) {
  for (const f of model.functions) {
    if (f.namePos && f.namePos.len && posContains(f.namePos, line, char)) {
      return { name: f.name, kind: f.kind, lower: f.lower, className: f.className || null };
    }
  }
  for (const c of model.classes) {
    if (c.namePos && posContains(c.namePos, line, char)) return { name: c.name, kind: 'class', lower: c.lower };
    for (const m of c.members) {
      if (posContains(m.namePos, line, char)) return { name: m.name, kind: 'member', lower: m.lower, className: c.name };
    }
  }
  for (const r of model.refs) {
    if (r.kind === 'member' && posContains(r.pos, line, char)) {
      return { name: r.name, kind: 'member', lower: r.lower, recv: r.recv, className: null };
    }
  }
  for (const [, d] of model.defines) {
    if (posContains(d.pos, line, char)) return { name: d.name, kind: 'define', lower: lower(d.name) };
  }
  for (const [, v] of model.variables) {
    for (const d of v.decls) if (posContains(d.pos, line, char)) return { name: v.name, kind: 'var', lower: v.lower };
    for (const u of v.uses) if (posContains(u.pos, line, char)) return { name: v.name, kind: 'var', lower: v.lower };
  }
  for (const r of model.refs) {
    if ((r.kind === 'call' || r.kind === 'var' || r.kind === 'macro') && posContains(r.pos, line, char)) {
      return { name: r.name, kind: r.kind === 'call' ? 'call' : 'var', lower: r.lower };
    }
  }
  return null;
}

module.exports = { analyze, symbolAt, PREFIX_TYPE, TYPE_NAME, KNOWN_RETURNS, parseUserCommand };