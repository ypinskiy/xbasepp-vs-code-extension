'use strict';
/**
 * database.js — loads and indexes the generated data files.
 * No vscode dependency: usable from plain Node (tests/tools).
 */
const fs = require('fs');
const path = require('path');

const DIRECTIVE_DOCS = {
  '#define': 'Defines a compile-time constant. The constant is substituted by the preprocessor before compilation.',
  '#undef': 'Removes the definition of a #define constant.',
  '#ifdef': 'Includes the following code block only if the given symbol is defined.',
  '#ifndef': 'Includes the following code block only if the given symbol is NOT defined.',
  '#if': 'Conditional compilation on a constant expression.',
  '#elif': 'Else-if branch of a #if conditional compilation block.',
  '#else': 'Else branch of a conditional compilation block.',
  '#endif': 'Ends a conditional compilation block (#if/#ifdef/#ifndef).',
  '#include': 'Includes the contents of a header file (e.g. STD.CH) at this point. Usually placed at the top of the file.',
  '#command': 'Defines a new user-defined command that is translated by the preprocessor.',
  '#xcommand': 'Defines an extended user-defined command (supports optional [...] syntax elements).',
  '#translate': 'Defines a translation of an expression pattern performed by the preprocessor.',
  '#xtranslate': 'Defines an extended expression translation performed by the preprocessor.',
  '#pragma': 'Passes special information to the compiler or linker.',
  '#region': 'Starts a named, collapsible code region (editor folding).',
  '#endregion': 'Ends a #region block.',
  '#page': 'Marks a page in the source listing.',
  '#stdout': 'Directs preprocessor output to stdout.',
  '#error': 'Aborts compilation with an error message.',
};

class Database {
  constructor(extensionPath) {
    this.language = JSON.parse(fs.readFileSync(path.join(extensionPath, 'data', 'language.json'), 'utf8'));
    this.docs = JSON.parse(fs.readFileSync(path.join(extensionPath, 'data', 'docs.json'), 'utf8'));
    this.keywords = JSON.parse(fs.readFileSync(path.join(extensionPath, 'data', 'keywords.json'), 'utf8'));

    /** @type {Map<string, object>} lowercase name -> entry (functions, commands, class functions, vio) */
    this.byName = new Map();
    /** @type {Map<string, object>} lowercase 'class:member' -> entry */
    this.byClassMember = new Map();
    /** @type {Map<string, object>} lowercase class name -> class record */
    this.classes = new Map();
    /** @type {Map<string, string>} lowercase doc key -> doc file info */
    this.docsLower = new Map();

    for (const key of Object.keys(this.language.entries)) {
      const e = this.language.entries[key];
      if (e.kind === 'method' || e.kind === 'property') {
        const cls = key.slice(0, key.indexOf(':'));
        const mem = key.slice(key.indexOf(':') + 1);
        this.byClassMember.set((cls + ':' + mem).toLowerCase(), e);
      } else {
        this.byName.set(e.name.toLowerCase(), e);
      }
    }
    for (const name of Object.keys(this.language.classes)) {
      this.classes.set(name.toLowerCase(), this.language.classes[name]);
    }
    for (const key of Object.keys(this.docs.files)) {
      this.docsLower.set(key.toLowerCase(), this.docs.files[key]);
    }
    for (const key of Object.keys(this.docs.rawKeys || {})) {
      if (!this.docsLower.has(key)) this.docsLower.set(key, this.docs.files[this.docs.rawKeys[key]]);
    }
  }

  getFunction(name) {
    const e = this.byName.get(String(name).toLowerCase());
    return e && e.kind !== 'method' && e.kind !== 'property' ? e : undefined;
  }

  getClass(name) {
    return this.classes.get(String(name).toLowerCase());
  }

  getMember(className, memberName) {
    return this.byClassMember.get((className + ':' + memberName).toLowerCase());
  }

  /** All global completion entries (functions, commands, vio, class functions). */
  globalEntries() {
    const out = [];
    for (const key of Object.keys(this.language.entries)) {
      const e = this.language.entries[key];
      if (e.kind !== 'method' && e.kind !== 'property') out.push(e);
    }
    return out;
  }

  /** Members of a built-in class as entries. */
  classMemberEntries(className) {
    const cls = this.getClass(className);
    if (!cls) return [];
    const out = [];
    for (const mem of Object.keys(cls.members)) {
      const e = this.byClassMember.get((className + ':' + mem).toLowerCase());
      if (e) out.push(e);
    }
    return out;
  }

  /**
   * Resolve a documentation page for an entry or symbol name.
   * @param {string} key symbol name or 'Class:member'
   * @returns {{doc: string, file: string, title: string, key: string} | null}
   */
  resolveDocKey(key) {
    if (!key) return null;
    const direct = this.docs.files[key];
    if (direct) return Object.assign({ key }, direct);
    const lower = this.docsLower.get(String(key).toLowerCase());
    if (lower) return Object.assign({ key }, lower);
    // try variants
    const variants = [key + '()', key.replace(/\(\)$/, ''), key.replace(':', ':') + '()'];
    for (const v of variants) {
      const d = this.docsLower.get(v.toLowerCase());
      if (d) return Object.assign({ key }, d);
    }
    return null;
  }

  resolveDocForEntry(entry) {
    if (!entry) return null;
    return this.resolveDocKey(entry.key) || this.resolveDocKey(entry.name);
  }

  get directives() {
    return this.language.directives || [];
  }

  directiveDoc(directive) {
    return DIRECTIVE_DOCS[String(directive).toLowerCase()] || null;
  }

  stats() {
    const kinds = {};
    for (const key of Object.keys(this.language.entries)) {
      const k = this.language.entries[key].kind;
      kinds[k] = (kinds[k] || 0) + 1;
    }
    return {
      entries: Object.keys(this.language.entries).length,
      kinds,
      classes: Object.keys(this.language.classes).length,
      docPages: this.docs.count,
      docKeys: Object.keys(this.docs.files).length,
      keywords: this.keywords.keywords.length,
      directives: this.directives.length,
    };
  }
}

module.exports = { Database, DIRECTIVE_DOCS };