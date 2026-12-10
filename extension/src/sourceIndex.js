'use strict';
/**
 * sourceIndex.js — workspace-wide semantic index built on the analyzer.
 *
 * Runs the (diagnostics-free) analyzer over every source file and collects
 * functions, classes, members, variable declarations and #define constants
 * so go-to-definition, find-references, rename and completion can work
 * across files. Per-document diagnostics are produced separately by
 * diagnostics.js against the live document.
 */
const { analyze } = require('./analyzer');

const MAX_FILES_DEFAULT = 3000;
const MAX_SIZE = 2 * 1024 * 1024;

class SourceIndex {
  /**
   * @param {object} opts {enabled, glob, maxFiles, log}
   */
  constructor(opts) {
    this.opts = Object.assign(
      { enabled: true, glob: '**/*.{prg,ch}', maxFiles: MAX_FILES_DEFAULT, log: null },
      opts || {}
    );
    /** @type {Map<string, object>} fileKey -> analyzer model */
    this.models = new Map();
    /** @type {Map<string, Array>} lowercase name -> [{file, name, kind, className, params, line, char, len}] */
    this.functions = new Map();
    /** @type {Map<string, Array>} lowercase class name -> [{file, name, superclass, line, char, len}] */
    this.classes = new Map();
    /** @type {Map<string, Array>} 'lowerclass:lowermember' -> [{file, className, name, kind, visibility, line, char, len}] */
    this.members = new Map();
    /** @type {Map<string, Array>} lowercase var name -> [{file, name, line, char, len, frameName, frameKind}] */
    this.variables = new Map();
    /** @type {Map<string, Array>} lowercase define name -> [{file, name, line, char, len}] */
    this.defines = new Map();
    /** @type {Map<string, Array>} lowercase command keyword -> [{file, name, directive, pattern, replacement, line}] */
    this.userCommands = new Map();
    this.indexing = false;
  }

  _log(msg) { if (this.opts.log) this.opts.log(msg); }

  clear() {
    this.models.clear();
    this.functions.clear();
    this.classes.clear();
    this.members.clear();
    this.variables.clear();
    this.defines.clear();
    this.userCommands.clear();
  }

  removeFromIndex(fileKey) {
    const maps = [this.functions, this.classes, this.members, this.variables, this.defines, this.userCommands];
    for (const map of maps) {
      for (const [k, locs] of [...map]) {
        const kept = locs.filter((l) => l.file !== fileKey);
        if (kept.length !== locs.length) {
          if (kept.length) map.set(k, kept);
          else map.delete(k);
        }
      }
    }
    this.models.delete(fileKey);
  }

  /**
   * Analyze one file and merge its definitions into the index.
   * @param {string} fileKey document uri string
   * @param {string} text
   * @param {object} [knownSets] {knownFunctions, knownClasses, knownCommands}
   * @returns {object} the analyzer model
   */
  ingestDocument(fileKey, text, knownSets) {
    this.removeFromIndex(fileKey);
    const model = analyze(text, {
      knownFunctions: (knownSets && knownSets.knownFunctions) || new Set(),
      knownClasses: (knownSets && knownSets.knownClasses) || new Set(),
      knownCommands: (knownSets && knownSets.knownCommands) || new Set(),
      diagnostics: { variables: false, typeMismatch: false, unknownFunctions: false, unused: false, unusedFunctions: false },
    });
    this.models.set(fileKey, model);

    for (const f of model.functions) {
      const k = f.lower;
      if (!this.functions.has(k)) this.functions.set(k, []);
      this.functions.get(k).push({
        file: fileKey, name: f.name, kind: f.kind, className: f.className || null,
        params: f.params || [],
        line: f.namePos ? f.namePos.line : 0,
        char: f.namePos ? f.namePos.char : 0,
        len: f.namePos ? f.namePos.len : f.name.length,
        docComment: f.docComment || null,
      });
    }

    for (const c of model.classes) {
      const k = c.lower;
      if (!this.classes.has(k)) this.classes.set(k, []);
      this.classes.get(k).push({
        file: fileKey, name: c.name, superclass: c.superclass || null,
        line: c.namePos ? c.namePos.line : 0,
        char: c.namePos ? c.namePos.char : 0,
        len: c.namePos ? c.namePos.len : c.name.length,
      });
      for (const m of c.members) {
        const mk = k + ':' + m.lower;
        if (!this.members.has(mk)) this.members.set(mk, []);
        this.members.get(mk).push({
          file: fileKey, className: c.name, name: m.name, kind: m.kind,
          visibility: m.visibility || 'EXPORTED',
          line: m.namePos ? m.namePos.line : 0,
          char: m.namePos ? m.namePos.char : 0,
          len: m.namePos ? m.namePos.len : m.name.length,
        });
      }
    }

    for (const [, v] of model.variables) {
      for (const d of v.decls) {
        const k = v.lower;
        if (!this.variables.has(k)) this.variables.set(k, []);
        this.variables.get(k).push({
          file: fileKey, name: v.name,
          line: d.pos.line, char: d.pos.char, len: d.pos.len,
          frameName: d.frameName, frameKind: d.frameKind,
        });
      }
    }

    for (const [, d] of model.defines) {
      const k = lower(d.name);
      if (!this.defines.has(k)) this.defines.set(k, []);
      this.defines.get(k).push({
        file: fileKey, name: d.name,
        line: d.pos.line, char: d.pos.char, len: d.pos.len,
      });
    }

    for (const u of model.userCommands || []) {
      const k = lower(u.name || u.pattern);
      if (!this.userCommands.has(k)) this.userCommands.set(k, []);
      this.userCommands.get(k).push({
        file: fileKey, name: u.name, directive: u.directive,
        pattern: u.pattern, replacement: u.replacement,
        line: u.pos ? u.pos.line : 0,
      });
    }

    return model;
  }

  /** Full (re)index. Safe to call repeatedly. */
  async indexWorkspace(vscode, knownSets) {
    if (!this.opts.enabled) return this.stats();
    if (this.indexing) return this.stats();
    this.indexing = true;
    const t0 = Date.now();
    try {
      this.clear();
      const uris = await vscode.workspace.findFiles(
        this.opts.glob, '**/node_modules/**', this.opts.maxFiles
      );
      let parsed = 0;
      for (const uri of uris) {
        try {
          const doc = await vscode.workspace.openTextDocument(uri);
          const text = doc.getText();
          if (text.length > MAX_SIZE) continue;
          this.ingestDocument(uri.toString(), text, knownSets);
          parsed++;
        } catch (e) { /* skip unreadable files */ }
      }
      this._log(
        `Semantic index: ${parsed}/${uris.length} files, ${this.functions.size} functions, ` +
        `${this.classes.size} classes, ${this.variables.size} variables (${Date.now() - t0} ms)`
      );
      return this.stats();
    } finally {
      this.indexing = false;
    }
  }

  stats() {
    let fnDefs = 0;
    for (const [, locs] of this.functions) fnDefs += locs.length;
    let cmdDefs = 0;
    for (const [, locs] of this.userCommands) cmdDefs += locs.length;
    return {
      files: this.models.size,
      functions: this.functions.size,
      functionDefs: fnDefs,
      classes: this.classes.size,
      variables: this.variables.size,
      defines: this.defines.size,
      userCommands: cmdDefs,
    };
  }

  /* ---------------- lookups ---------------- */

  /**
   * All definition locations matching a name (any kind), workspace-wide.
   * @returns {Array<{file, line, char, endChar, kind, name, detail}>}
   */
  findDefinitionLocations(name) {
    const l = String(name).toLowerCase();
    const out = [];
    for (const loc of this.functions.get(l) || []) {
      out.push({
        file: loc.file, line: loc.line, char: loc.char, endChar: loc.char + loc.len,
        kind: loc.kind === 'method' ? 'method' : 'function', name: loc.name,
        detail: loc.className ? `${loc.className} method` : 'function',
      });
    }
    for (const loc of this.classes.get(l) || []) {
      out.push({
        file: loc.file, line: loc.line, char: loc.char, endChar: loc.char + loc.len,
        kind: 'class', name: loc.name,
        detail: loc.superclass ? `class (extends ${loc.superclass})` : 'class',
      });
    }
    for (const loc of this.variables.get(l) || []) {
      out.push({
        file: loc.file, line: loc.line, char: loc.char, endChar: loc.char + loc.len,
        kind: 'variable', name: loc.name,
        detail: loc.frameKind === 'func' ? `local to '${loc.frameName}'` : 'variable',
      });
    }
    for (const loc of this.defines.get(l) || []) {
      out.push({
        file: loc.file, line: loc.line, char: loc.char, endChar: loc.char + loc.len,
        kind: 'define', name: loc.name, detail: '#define constant',
      });
    }
    return out;
  }

  /** Member definition locations for 'class:member' (lowercase keys ok). */
  findMemberLocations(className, memberName) {
    const k = String(className).toLowerCase() + ':' + String(memberName).toLowerCase();
    return (this.members.get(k) || []).map((loc) => ({
      file: loc.file, line: loc.line, char: loc.char, endChar: loc.char + loc.len,
      kind: loc.kind === 'method' ? 'method' : 'member', name: loc.name,
      detail: `${loc.kind} of ${loc.className}${loc.visibility && loc.visibility !== 'EXPORTED' ? ' (' + loc.visibility.toLowerCase() + ')' : ''}`,
    }));
  }

  /**
   * All reference + declaration locations for a bare identifier, workspace-wide.
   * Used by find-references and rename.
   */
  findOccurrences(name, kinds) {
    const l = String(name).toLowerCase();
    const want = new Set(kinds || ['var', 'macro', 'call', 'member', 'declare']);
    const out = [];
    const push = (file, pos, kind, extra) => {
      out.push(Object.assign({
        file, line: pos.line, char: pos.char, endChar: pos.char + (pos.len || 0), kind,
      }, extra || {}));
    };
    for (const [fileKey, model] of this.models) {
      // declarations
      if (want.has('declare')) {
        for (const [, v] of model.variables) {
          if (v.lower !== l) continue;
          for (const d of v.decls) push(fileKey, d.pos, 'declare', { name: v.name });
        }
        for (const f of model.functions) {
          if (f.lower !== l) continue;
          if (f.namePos && f.namePos.len) push(fileKey, f.namePos, 'declare', { name: f.name, fnKind: f.kind });
        }
        for (const c of model.classes) {
          if (c.lower !== l) continue;
          if (c.namePos) push(fileKey, c.namePos, 'declare', { name: c.name, fnKind: 'class' });
        }
        for (const [, d] of model.defines) {
          if (lower(d.name) !== l) continue;
          push(fileKey, d.pos, 'declare', { name: d.name, fnKind: 'define' });
        }
      }
      // references
      for (const r of model.refs) {
        if (r.lower !== l) continue;
        if (!want.has(r.kind)) continue;
        push(fileKey, r.pos, r.kind, { name: r.name, recv: r.recv || null, recvPos: r.recvPos || null });
      }
    }
    return out;
  }

  /**
   * Member occurrences (declarations in CLASS blocks + `recv:member`
   * references whose receiver resolves to the class) across the workspace.
   */
  findMemberOccurrences(className, memberName, resolveReceiver) {
    const clsL = String(className).toLowerCase();
    const memL = String(memberName).toLowerCase();
    const out = [];
    for (const [fileKey, model] of this.models) {
      // declarations inside CLASS blocks
      for (const c of model.classes) {
        if (c.lower !== clsL) continue;
        for (const m of c.members) {
          if (m.lower !== memL) continue;
          out.push({ file: fileKey, line: m.namePos.line, char: m.namePos.char, endChar: m.namePos.char + m.namePos.len, kind: 'declare', name: m.name });
        }
      }
      // method implementations of the class
      for (const f of model.functions) {
        if (f.lower !== memL) continue;
        if (f.className && f.className.toLowerCase() !== clsL) continue;
        if (!f.className) continue; // only Class:Name impls count here
        if (f.namePos && f.namePos.len) out.push({ file: fileKey, line: f.namePos.line, char: f.namePos.char, endChar: f.namePos.char + f.namePos.len, kind: 'declare', name: f.name });
      }
      // references: member access with a matching receiver
      for (const r of model.refs) {
        if (r.kind !== 'member' || r.lower !== memL) continue;
        const recvL = String(r.recv || '').toLowerCase();
        let matches = recvL === clsL;
        if (!matches) {
          const bound = model.objectBindings.get(recvL);
          if (bound && bound.toLowerCase() === clsL) matches = true;
        }
        if (!matches && typeof resolveReceiver === 'function') {
          const resolved = resolveReceiver(r.recv);
          if (resolved && resolved.toLowerCase() === clsL) matches = true;
        }
        if (matches) out.push({ file: fileKey, line: r.pos.line, char: r.pos.char, endChar: r.pos.char + r.pos.len, kind: 'member', name: r.name, recv: r.recv });
      }
    }
    return out;
  }

  /**
   * Names referenced (var/macro) or called anywhere in the workspace
   * EXCEPT the given file — used by unused-symbol detection so that
   * PUBLIC/PRIVATE variables and functions used from other files are
   * not flagged.
   * @returns {{uses: Set<string>, calls: Set<string>}} lower-cased names
   */
  namesUsedElsewhere(fileKey) {
    const uses = new Set();
    const calls = new Set();
    for (const [key, model] of this.models) {
      if (key === fileKey) continue;
      for (const [, rec] of model.variables) {
        if (rec.uses.length) uses.add(rec.lower);
      }
      for (const r of model.refs) {
        if (r.kind === 'call') calls.add(r.lower);
      }
    }
    return { uses, calls };
  }
}

function lower(s) { return String(s == null ? '' : s).toLowerCase(); }

module.exports = { SourceIndex };