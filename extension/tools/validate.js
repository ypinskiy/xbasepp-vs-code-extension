#!/usr/bin/env node
/** validate.js — sanity checks for all generated/static files (used in step 19). */
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

let failures = 0;
function ok(msg) { console.log('  OK  ' + msg); }
function fail(msg) { failures++; console.log('  FAIL ' + msg); }

function jsonFile(rel) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) { fail(rel + ' missing'); return null; }
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); }
  catch (e) { fail(rel + ' invalid JSON: ' + e.message); return null; }
}

function walkRegexes(o, cb) {
  if (Array.isArray(o)) { o.forEach((x) => walkRegexes(x, cb)); return; }
  if (o && typeof o === 'object') {
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === 'string' && (k === 'match' || k === 'begin' || k === 'end' || k === 'beforeText' || k === 'increaseIndentPattern' || k === 'decreaseIndentPattern')) {
        cb(k, v);
      }
      walkRegexes(v, cb);
    }
  }
}

console.log('--- JSON files ---');
const lang = jsonFile('data/language.json');
const docs = jsonFile('data/docs.json');
const keywords = jsonFile('data/keywords.json');
const grammar = jsonFile('syntaxes/xbasepp.json');
const langConfig = jsonFile('language-configuration.json');
const snippets = jsonFile('snippets/xbasepp.json');
const manifest = jsonFile('package.json');

console.log('--- regex compilation ---');
let n = 0;
if (grammar) { walkRegexes(grammar, (k, v) => { try { new RegExp(v); n++; } catch (e) { fail('grammar regex: ' + e.message + ' in ' + v.slice(0, 60)); } }); }
if (langConfig) { walkRegexes(langConfig, (k, v) => { try { new RegExp(v); n++; } catch (e) { fail('langconfig regex: ' + e.message); } }); }
ok(n + ' regexes compiled');

console.log('--- language data ---');
if (lang) {
  const e = lang.entries;
  const kinds = {};
  for (const k of Object.keys(e)) kinds[e[k].kind] = (kinds[e[k].kind] || 0) + 1;
  ok(Object.keys(e).length + ' entries: ' + JSON.stringify(kinds));
  ok(Object.keys(lang.classes).length + ' classes');
  for (const sym of ['DbUseArea', 'USE', 'XbpDialog:create', 'AEval', 'SocketAccept', 'SQLConnection:New', '@...GET', 'APPEND FROM', 'XbpWindow']) {
    if (e[sym]) ok('symbol ' + sym + ' [' + e[sym].kind + ']');
    else fail('symbol missing: ' + sym);
  }
  const withParams = Object.values(e).filter((x) => x.params && x.params.length).length;
  ok(withParams + ' entries have parsed parameters');
  const withDesc = Object.values(e).filter((x) => x.description && x.description.length > 10).length;
  ok(withDesc + ' entries have descriptions');
}
if (docs) ok(docs.count + ' doc pages, ' + Object.keys(docs.files).length + ' keys');
if (keywords) ok(keywords.keywords.length + ' keywords, ' + keywords.directives.length + ' directives');
if (snippets) ok(Object.keys(snippets).length + ' snippets');
if (manifest) {
  ok('manifest name=' + manifest.name + ' v' + manifest.version);
  if (!manifest.contributes || !manifest.contributes.languages) fail('no language contribution');
  if (!manifest.contributes.grammars) fail('no grammar contribution');
  if (!manifest.main) fail('no main entry');
}

console.log(failures === 0 ? 'ALL CHECKS PASSED' : failures + ' CHECKS FAILED');
process.exit(failures === 0 ? 0 : 1);