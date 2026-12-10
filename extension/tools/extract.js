#!/usr/bin/env node
/**
 * extract.js — builds the data files for the Xbase++ VS Code extension.
 *
 *   node extract.js lang      -> data/language.json  (symbol database from text/*.md)
 *   node extract.js docs      -> data/docs.json      (symbol -> HTML page map from html/**)
 *   node extract.js keywords  -> data/keywords.json  (CHW keyword index + directives)
 *   node extract.js all       -> all of the above
 *
 * No dependencies. Run from the extension/tools directory (paths are resolved
 * relative to the project root, two levels up from tools/).
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const TEXT_DIR = path.join(ROOT, 'text');
const HTML_DIR = path.join(ROOT, 'html');
const DATA_DIR = path.join(__dirname, '..', 'data');

/* ------------------------------------------------------------------ */
/* language.json                                                       */
/* ------------------------------------------------------------------ */

// Source markdown files, in priority order (first file wins on name collisions).
const LANG_SOURCES = [
  ['xpplang20.md', 'Xbase++ Language Reference'],
  ['asinet20.md', 'Internet Library'],
  ['waa20.md', 'WAA'],
  ['cxp20.md', 'CXP'],
  ['spc20.md', 'C-API / Crypto'],
  ['odbc20.md', 'ODBCDBE'],
  ['SQLXpp.md', 'SQLExpress'],
  ['ads20.md', 'ADSDBE'],
  ['pg20.md', 'PGDBE'],
  ['xml20.md', 'XML Parser'],
  ['xbt20.md', 'XbToolsIII'],
  ['hrf20.md', 'HRF'],
];

const RE_FUNC = /^([A-Za-z_][A-Za-z0-9_]*)\(\)$/;
const RE_MEMBER_M = /^([A-Za-z_][A-Za-z0-9_]*):([A-Za-z_][A-Za-z0-9_]*)\(\)$/;
const RE_MEMBER_P = /^([A-Za-z_][A-Za-z0-9_]*)?:?([A-Za-z_][A-Za-z0-9_]*)$/; // placeholder, refined below
const RE_PROP = /^([A-Za-z_][A-Za-z0-9_]*):([A-Za-z_][A-Za-z0-9_]*)$/;
const RE_CMD = /^[A-Z][A-Z0-9_]*(?: [A-Z0-9_]+)*$/;
const RE_AT = /^@(\.\.\.)?[A-Za-z]*$/;

const TYPE_LETTERS = {
  l: 'logical', c: 'character', n: 'numeric', d: 'date', o: 'object',
  a: 'array', m: 'memo', b: 'binary', u: 'any', s: 'string', x: 'unknown',
};

function cleanText(s) {
  return s
    .replace(/\*\*([^*]*)\*\*/g, '$1')   // bold
    .replace(/\*([^*]+)\*/g, '$1')       // italic
    .replace(/`([^`]*)`/g, '$1')         // code
    .replace(/\r/g, '')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(s, n) {
  if (!s) return s;
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

/** Find the first fenced code block in a list of lines; returns {lines, start, end} or null. */
function firstFence(lines) {
  for (let i = 0; i < lines.length; i++) {
    if (/^```/.test(lines[i])) {
      const out = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (/^```/.test(lines[j])) return { lines: out, start: i, end: j };
        out.push(lines[j]);
      }
      return { lines: out, start: i, end: lines.length };
    }
  }
  return null;
}

/** Extract a "#### SectionName" block: lines until the next heading. */
function sectionText(lines, nameRe) {
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^####\s+(.*)$/);
    if (m && nameRe.test(m[1].trim())) {
      const out = [];
      for (let j = i + 1; j < lines.length; j++) {
        if (/^#{1,4}\s/.test(lines[j])) break;
        out.push(lines[j]);
      }
      return cleanText(out.join('\n'));
    }
  }
  return null;
}

/** Parse parameter docs from a "#### Parameters" section. Returns {name: text}. */
function parseParamDocs(lines) {
  let startIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^####\s+Parameters\b/);
    if (m) { startIdx = i; break; }
  }
  if (startIdx < 0) return {};
  const seg = [];
  for (let j = startIdx + 1; j < lines.length; j++) {
    if (/^#{1,4}\s/.test(lines[j])) break;
    seg.push(lines[j]);
  }
  const text = seg.join('\n');
  const docs = {};
  // Blocks start with "**<name>" (possibly split across lines as "**<name>\n**")
  const re = /\*\*\s*<([^>]+)>[\s*]*/g;
  const hits = [];
  let m;
  while ((m = re.exec(text)) !== null) hits.push({ name: m[1].trim(), pos: m.index + m[0].length });
  for (let i = 0; i < hits.length; i++) {
    const end = i + 1 < hits.length ? hits[i + 1].pos : text.length;
    docs[hits[i].name] = truncate(cleanText(text.slice(hits[i].pos, end)), 500);
  }
  return docs;
}

/** Parse parameters out of a function signature block. */
function parseParams(syntaxLines) {
  const syntax = syntaxLines.join(' ');
  const params = [];
  // 1. find flat [...] groups
  const groups = [];
  let i = 0;
  while (i < syntax.length) {
    if (syntax[i] === '[') {
      let depth = 1, j = i + 1;
      while (j < syntax.length && depth > 0) {
        if (syntax[j] === '[') depth++;
        else if (syntax[j] === ']') depth--;
        j++;
      }
      groups.push({ start: i, end: j, inner: syntax.slice(i + 1, j - 1) });
      i = j;
    } else i++;
  }
  const inGroup = (pos) => groups.some((g) => pos > g.start && pos < g.end);
  // 2. collect <...> tokens with positions
  const toks = [];
  const reT = /<([^<>]+)>/g;
  let m;
  while ((m = reT.exec(syntax)) !== null) toks.push({ name: m[1].trim(), pos: m.index, end: m.index + m[0].length });
  // 3. group tokens that share a [...] group (union params)
  const used = new Set();
  for (const g of groups) {
    const inner = toks.filter((t) => t.pos > g.start && t.end < g.end && !used.has(t));
    if (inner.length === 0) continue;
    inner.forEach((t) => used.add(t));
    if (inner.length === 1) {
      params.push({ tok: inner[0], optional: true });
    } else {
      // union: single param "a | b"
      params.push({
        tok: { name: inner.map((t) => t.name).join(' | '), pos: inner[0].pos },
        optional: true,
        union: true,
      });
    }
  }
  for (const t of toks) if (!used.has(t)) params.push({ tok: t, optional: false });
  params.sort((a, b) => a.tok.pos - b.tok.pos);
  return params.map((p) => {
    const raw = p.tok.name;
    const label = raw.replace(/,[.]*$/, '').trim(); // cIndexFiles,... -> cIndexFiles
    const first = label.charAt(0);
    return {
      name: label,
      raw,
      optional: p.optional,
      type: TYPE_LETTERS[first] || '',
      typeLetter: first,
      union: !!p.union,
    };
  });
}

function compressSyntax(lines) {
  return lines
    .join(' ')
    .replace(/\s*;\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\(\s*\)/g, '()')
    .trim();
}

function classify(title) {
  let m;
  if ((m = title.match(RE_FUNC))) return { kind: 'function', key: m[1], name: m[1] };
  if ((m = title.match(RE_MEMBER_M))) return { kind: 'method', key: m[1] + ':' + m[2], name: m[2], cls: m[1] };
  if ((m = title.match(RE_PROP))) return { kind: 'property', key: m[1] + ':' + m[2], name: m[2], cls: m[1] };
  if (RE_AT.test(title)) return { kind: 'vio', key: title, name: title };
  if (RE_CMD.test(title)) return { kind: 'command', key: title, name: title };
  return null;
}

function validateEntry(cls, fence, description, hasSuperclass) {
  if (!fence) {
    // properties may be documented without a syntax block;
    // class-function pages ("Class function of the X class") also have none
    return cls.kind === 'property' ||
      (cls.kind === 'function' && (/class function/i.test(description || '') || hasSuperclass));
  }
  const text = fence.lines.join('\n');
  const firstLine = (fence.lines.find((l) => l.trim().length > 0) || '').trim();
  switch (cls.kind) {
    case 'function':
      return text.includes(cls.name + '(') || text.includes(cls.name + ' (');
    case 'method':
      return text.includes(cls.name + '(') || text.includes(':' + cls.name) || firstLine.startsWith(cls.name);
    case 'property':
      return text.includes(cls.name);
    case 'command':
      // multi-word commands must match the block start; single words may appear anywhere
      if (cls.key.includes(' ')) {
        return firstLine.replace(/\s+/g, ' ').startsWith(cls.key);
      }
      return firstLine.startsWith(cls.key) || text.includes(cls.key);
    case 'vio':
      return firstLine.startsWith('@');
    default:
      return false;
  }
}

function extractLanguage() {
  const entries = {};
  const classes = {};
  const stats = { files: {}, accepted: 0, rejected: 0 };

  for (const [file, docTitle] of LANG_SOURCES) {
    const p = path.join(TEXT_DIR, file);
    if (!fs.existsSync(p)) { stats.files[file] = 'missing'; continue; }
    const lines = fs.readFileSync(p, 'utf8').split('\n');

    // heading positions (level 2-3)
    const heads = [];
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^(#{2,3})\s+(.*?)\s*$/);
      if (m) heads.push({ i, level: m[1].length, title: m[2] });
    }
    let accepted = 0, rejected = 0;
    for (let h = 0; h < heads.length; h++) {
      const cls = classify(heads[h].title);
      if (!cls) continue;
      // segment: until next heading of level 1..3
      let end = lines.length;
      for (let k = h + 1; k < heads.length; k++) {
        if (heads[k].level <= 3) { end = heads[k].i; break; }
      }
      const seg = lines.slice(heads[h].i + 1, end);
      // the syntax block (if any) always precedes the first #### section;
      // fences after that are examples and must not be used for validation
      const firstH4 = seg.findIndex((l) => /^####\s/.test(l));
      const headSeg = firstH4 < 0 ? seg : seg.slice(0, firstH4);
      const fence = firstFence(headSeg);

      // description: text before first fence or first #### heading
      const descEnd = headSeg.findIndex((l) => /^```/.test(l) || /^####\s/.test(l));
      const description = truncate(cleanText(seg.slice(0, descEnd < 0 ? seg.length : descEnd).join('\n')), 700);
      const hasSuperclass = /^####\s+Superclass\b/m.test(seg.join('\n'));
      if (!validateEntry(cls, fence, description, hasSuperclass)) { rejected++; continue; }

      const syntaxLines = fence ? fence.lines : [];
      const signature = compressSyntax(syntaxLines);
      const entry = {
        key: cls.key,
        name: cls.name,
        kind: cls.kind,
        doc: docTitle,
        source: file,
        description,
        signature,
        syntax: syntaxLines.join('\n'),
        params: [],
        paramDocs: {},
      };

      if (cls.kind === 'function') {
        entry.params = parseParams(syntaxLines);
      } else if (cls.kind === 'command' || cls.kind === 'vio') {
        entry.params = [];
      } else if (cls.kind === 'method') {
        entry.params = parseParams(syntaxLines);
      }
      const rv = signature.match(/-->\s*([A-Za-z_]+)/);
      if (rv) entry.returnVal = rv[1];
      entry.returnDoc = sectionText(seg, /^Return\b/);
      const sup = sectionText(seg, /^Superclass\b/);
      if (sup) entry.superclass = sup;
      const sub = sectionText(seg, /^Subclass(es)?\b/);
      if (sub) entry.subclasses = sub.split(/\s*,\s*|\s+/).map((s) => s.replace(/\(\)$/, '')).filter(Boolean);
      entry.seeAlso = sectionText(seg, /^See Also\b/);
      entry.paramDocs = parseParamDocs(seg);

      if (!(cls.key in entries)) {
        entries[cls.key] = entry;
        accepted++;
        // register class
        if (cls.cls) {
          if (!classes[cls.cls]) classes[cls.cls] = { name: cls.cls, superclass: entry.superclass || null, description: '', members: {} };
          if (entry.superclass && !classes[cls.cls].superclass) classes[cls.cls].superclass = entry.superclass;
          classes[cls.cls].members[cls.name] = cls.key;
        } else if (cls.kind === 'function' && /^[A-Z]/.test(cls.name) && !classes[cls.name]) {
          // e.g. "XbpDialog()" — class function; register class if it looks like one
          // (only when a Superclass or "Class function" description exists)
          if (/class function/i.test(description) || entry.superclass) {
            classes[cls.name] = { name: cls.name, superclass: entry.superclass || null, description: truncate(description, 300), members: {} };
          }
        }
      } else {
        rejected++;
      }
    }
    stats.files[file] = { accepted, rejected };
    stats.accepted += accepted;
    stats.rejected += rejected;
  }

  // fill class descriptions from class-function entries
  for (const key of Object.keys(entries)) {
    const e = entries[key];
    if (e.kind === 'function' && classes[e.name]) {
      if (!classes[e.name].description && e.description) classes[e.name].description = truncate(e.description, 300);
      if (!classes[e.name].superclass && e.superclass) classes[e.name].superclass = e.superclass;
    }
  }

  // --- SQLExpress (SQLXpp) entries come from HTML pages, not markdown ---
  extractSQLXpp(entries, classes, stats);

  const out = {
    version: 1,
    generated: new Date().toISOString(),
    stats,
    entries,
    classes,
    directives: [
      '#define', '#undef', '#ifdef', '#ifndef', '#if', '#elif', '#else', '#endif',
      '#include', '#command', '#xcommand', '#translate', '#xtranslate', '#pragma',
      '#region', '#endregion', '#page', '#stdout', '#error',
    ],
  };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'language.json'), JSON.stringify(out));
  console.log('language.json written:', stats.accepted, 'entries,', Object.keys(classes).length, 'classes');
  console.log(JSON.stringify(stats.files, null, 1));
}

/** Parse SQLExpress class reference pages from html/SQLXpp/*.html. */
function extractSQLXpp(entries, classes, stats) {
  const dir = path.join(HTML_DIR, 'SQLXpp');
  if (!fs.existsSync(dir)) return;
  let accepted = 0;
  const files = fs.readdirSync(dir).filter((f) => /\.html?$/i.test(f)).sort();
  for (const f of files) {
    if (/^(Information|Common_Informations)/i.test(f)) continue;
    const base = f.replace(/\.html?$/i, '');
    const html = fs.readFileSync(path.join(dir, f), 'utf8');
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ');
    const rel = 'SQLXpp/' + f;

    if (base.includes('__')) {
      // member page: Class__member.html
      const [cls, mem] = base.split('__');
      const mm = text.match(/\b(Method|Property)\s+([A-Za-z_]\w*)/i);
      if (!mm || mm[2].toLowerCase() !== mem.toLowerCase()) continue;
      const key = cls + ':' + mem;
      if (key in entries) continue;
      const kind = mm[1].toLowerCase() === 'property' ? 'property' : 'method';
      const syn = (text.match(/Syntax:\s*(.*?)(?=\s(?:Parameter|Return value|Description|Remarks|Example):|$)/) || [])[1] || '';
      const synLines = syn ? [syn.trim()] : [];
      const ret = (text.match(/Return value:\s*([^\s(]+)/) || [])[1] || null;
      const desc = truncate((text.match(/Description:\s*(.*?)(?=\s(?:Remarks|Example):|$)/) || [])[1] || '', 500);
      const entry = {
        key, name: mem, kind, doc: 'SQLExpress', source: 'SQLXpp (html)',
        description: desc,
        signature: compressSyntax(synLines) + (ret ? ' --> ' + ret : ''),
        syntax: syn,
        params: kind === 'method' ? parseParams(synLines) : [],
        paramDocs: {},
      };
      if (ret) entry.returnVal = ret;
      entries[key] = entry;
      if (!classes[cls]) classes[cls] = { name: cls, superclass: null, description: '', members: {} };
      classes[cls].members[mem] = key;
      accepted++;
    } else {
      // class page: Class.html — register the class
      if (!/^[A-Za-z_]\w*$/.test(base)) continue;
      if (!classes[base]) {
        const desc = truncate(text.replace(/^\s*/, '').slice(0, 300), 300);
        classes[base] = { name: base, superclass: null, description: desc, members: {} };
        accepted++;
      }
    }
  }
  stats.sqlxpp = accepted;
}

/* ------------------------------------------------------------------ */
/* docs.json                                                           */
/* ------------------------------------------------------------------ */

const DOC_DIRS = [
  'xpplang20', 'asinet20', 'waa20', 'cxp20', 'spc20', 'odbc20', 'SQLXpp',
  'ads20', 'pg20', 'xml20', 'xbt20', 'hrf20', 'ot4xb',
];
const SKIP_DIRS = new Set(['img', 'css', 'js', 'common', 'node_modules']);
const SKIP_FILES = /^(index|keyword-index|chw-keyword-index)\.html?$/i;

function walk(dir, acc) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(p, acc);
    } else if (/\.html?$/i.test(name) && !SKIP_FILES.test(name)) {
      acc.push(p);
    }
  }
}

function normalizeKey(base) {
  let key = base;
  if (key.includes('$')) {
    key = key.split('$').map((s) => s.replace(/\(\)$/, '').replace(/\.html?$/i, '')).join(':');
  } else if (key.includes('__')) {
    key = key.split('__').map((s) => s.replace(/\(\)$/, '')).join(':');
  }
  return key.replace(/\(\)$/, '');
}

function extractDocs() {
  const files = {};
  const rawKeys = {};
  let count = 0;
  for (const d of DOC_DIRS) {
    const dir = path.join(HTML_DIR, d);
    if (!fs.existsSync(dir)) continue;
    const acc = [];
    walk(dir, acc);
    // priority: xpplang20 first, then ref/lib paths first
    acc.sort((a, b) => {
      const pa = (a.includes('xpplang20') ? 0 : 1) + (/ref|lib|Lib|Ref/.test(a) ? 0 : 0.5);
      const pb = (b.includes('xpplang20') ? 0 : 1) + (/ref|lib|Lib|Ref/.test(b) ? 0 : 0.5);
      return pa - pb;
    });
    for (const p of acc) {
      const base = path.basename(p).replace(/\.html?$/i, '');
      const rel = path.relative(HTML_DIR, p).split(path.sep).join('/');
      const key = normalizeKey(base);
      count++;
      if (!files[key]) {
        files[key] = { doc: d, file: rel, title: base };
      }
      if (!rawKeys[base.toLowerCase()]) rawKeys[base.toLowerCase()] = key;
    }
  }
  const out = { version: 1, generated: new Date().toISOString(), count, files, rawKeys };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'docs.json'), JSON.stringify(out));
  console.log('docs.json written:', Object.keys(files).length, 'keys from', count, 'pages');
}

/* ------------------------------------------------------------------ */
/* keywords.json                                                       */
/* ------------------------------------------------------------------ */

const CANON_DIRECTIVES = [
  '#define', '#undef', '#ifdef', '#ifndef', '#if', '#elif', '#else', '#endif',
  '#include', '#command', '#xcommand', '#translate', '#xtranslate', '#pragma',
  '#region', '#endregion', '#page', '#stdout', '#error',
];

function extractKeywords() {
  const kwSet = new Set();
  const dirSet = new Set(CANON_DIRECTIVES);
  let total = 0;
  for (const d of fs.readdirSync(HTML_DIR)) {
    const idx = path.join(HTML_DIR, d, 'chw-keyword-index.html');
    if (!fs.existsSync(idx)) continue;
    const h = fs.readFileSync(idx, 'utf8');
    const re = /<li>([^<]{1,120})<\/li>/g;
    let m;
    while ((m = re.exec(h)) !== null) {
      let item = m[1].trim();
      total++;
      if (!item) continue;
      // take first comma-separated segment (e.g. "#define, example" -> "#define")
      item = item.split(',')[0].trim();
      if (item.startsWith('#')) {
        const dm = item.match(/^#[a-zA-Z]+/);
        if (dm) { dirSet.add(dm[0].toLowerCase()); kwSet.add(dm[0].toLowerCase()); }
        continue;
      }
      // single identifier tokens only
      if (/^[A-Za-z_][A-Za-z0-9_]{1,40}$/.test(item)) {
        kwSet.add(item);
      } else {
        // phrase whose first word is an identifier (e.g. "XbpDialog class")
        const wm = item.match(/^([A-Za-z_][A-Za-z0-9_]{1,40})\b/);
        if (wm && !/^(the|a|an|of|and|or|to|in|for|with|using|see|how|about)$/i.test(wm[1])) {
          kwSet.add(wm[1]);
        }
      }
    }
  }
  const keywords = [...kwSet].sort();
  const directives = [...dirSet].sort();
  const out = { version: 1, generated: new Date().toISOString(), stats: { raw: total, keywords: keywords.length }, keywords, directives };
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(path.join(DATA_DIR, 'keywords.json'), JSON.stringify(out));
  console.log('keywords.json written:', keywords.length, 'keywords,', directives.length, 'directives (from', total, 'raw entries)');
}

/* ------------------------------------------------------------------ */

const mode = process.argv[2] || 'all';
if (mode === 'lang' || mode === 'all') extractLanguage();
if (mode === 'docs' || mode === 'all') extractDocs();
if (mode === 'keywords' || mode === 'all') extractKeywords();