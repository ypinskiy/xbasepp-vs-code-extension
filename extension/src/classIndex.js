'use strict';
/**
 * classIndex.js — lightweight workspace index of user-defined Xbase++ classes.
 *
 * Parses CLASS … ENDCLASS declarations (methods + VAR members), METHOD
 * implementations (`METHOD Class:Name()`), and `oVar := Foo():new()`
 * assignments (variable → class map). Pure regex parsing by design: no
 * compiler, no grammar — good enough for completion and hover.
 *
 * The parsing function parseSource() has no vscode dependency and is testable.
 */

const RE_CLASS = /^\s*CLASS\s+([A-Za-z_]\w*)\s*(?:([A-Za-z_]\w*))?\s*(?:AS\s+\w+)?\s*$/i;
const RE_ENDCLASS = /^\s*ENDCLASS\b/i;
const RE_METHOD_DECL = /^\s*METHOD\s+([A-Za-z_][\w,\s]*)/i;
const RE_METHOD_IMPL = /^\s*METHOD\s+([A-Za-z_]\w*)\s*(?::\s*([A-Za-z_]\w*))?\s*\(/i;
const RE_VAR_DECL = /^\s*VAR\s+([A-Za-z_][\w,\s]*)/i;
const RE_ASSIGN_NEW = /\b([A-Za-z_]\w*)\s*:?=\s*([A-Za-z_]\w*)\s*\(\s*\)\s*:\s*new\b/i;
const RE_PROTECTED = /^\s*(EXPORTED|PROTECTED|HIDDEN)\s*:/i;

/**
 * Parse one source file's text.
 * @param {string} text
 * @param {string} sourceId file path or uri string (for reporting)
 * @returns {{classes: Array, varClasses: Array}}
 *   classes: [{name, superclass, members: [{name, kind:'method'|'var', visibility}], file}]
 *   varClasses: [{varName, className}]
 */
function parseSource(text, sourceId) {
  const lines = text.split(/\r?\n/);
  const classes = [];
  const varClasses = [];
  let current = null; // class being collected
  let visibility = 'EXPORTED';

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    const vis = line.match(RE_PROTECTED);
    if (vis && current) { visibility = vis[1].toUpperCase(); continue; }

    const cm = line.match(RE_CLASS);
    if (cm && !current) {
      current = {
        name: cm[1],
        superclass: cm[2] || null,
        members: [],
        file: sourceId,
        line: i,
      };
      visibility = 'EXPORTED';
      continue;
    }

    if (current) {
      if (RE_ENDCLASS.test(line)) {
        classes.push(current);
        current = null;
        continue;
      }
      const md = line.match(RE_METHOD_DECL);
      if (md && !md[1].includes('(')) {
        // declaration list inside CLASS block: METHOD Show, Hide
        for (const raw of md[1].split(',')) {
          const name = raw.trim();
          if (/^[A-Za-z_]\w*$/.test(name)) {
            current.members.push({ name, kind: 'method', visibility });
          }
        }
        continue;
      }
      const vd = line.match(RE_VAR_DECL);
      if (vd) {
        for (const raw of vd[1].split(',')) {
          const name = raw.trim();
          if (/^[A-Za-z_]\w*$/.test(name)) {
            current.members.push({ name, kind: 'var', visibility });
          }
        }
        continue;
      }
    }

    // method implementations outside the CLASS block: METHOD Name() / METHOD Class:Name()
    const mi = line.match(RE_METHOD_IMPL);
    if (mi) {
      const cls = mi[2] || null;
      const name = mi[1];
      if (cls) {
        varClasses.push({ varName: null, className: cls, method: name });
      } else if (current) {
        // handled above
      } else {
        varClasses.push({ varName: null, className: null, method: name });
      }
      continue;
    }

    // variable → class: oFoo := Foo():new()
    const an = line.match(RE_ASSIGN_NEW);
    if (an) {
      varClasses.push({ varName: an[1], className: an[2] });
    }
  }
  // unterminated CLASS at EOF: drop it (likely a false positive)
  return { classes, varClasses };
}

class ClassIndex {
  /**
   * @param {object} vscode module
   * @param {object} opts {enabled, glob, maxFiles, log}
   */
  constructor(vscode, opts) {
    this.vscode = vscode;
    this.opts = Object.assign({ enabled: true, glob: '**/*.prg', maxFiles: 3000, log: null }, opts || {});
    /** @type {Map<string, object>} lowercase class name -> {name, superclass, members: Map<lowerName,{name,kind,visibility}>, file} */
    this.classes = new Map();
    /** @type {Map<string, string>} lowercase var name -> class name */
    this.varClasses = new Map();
    /** @type {Map<string, Set<string>>} lowercase method name -> set of class names implementing it */
    this.methodOwners = new Map();
    /** @type {Map<string, string>} file uri -> last parsed text hash-ish marker */
    this.fileVersions = new Map();
    this.indexing = false;
  }

  _log(msg) {
    if (this.opts.log) this.opts.log(msg);
  }

  clear() {
    this.classes.clear();
    this.varClasses.clear();
    this.methodOwners.clear();
    this.fileVersions.clear();
  }

  /** Full (re)index of the workspace. Safe to call repeatedly. */
  async indexWorkspace() {
    if (!this.opts.enabled) return;
    if (this.indexing) return;
    this.indexing = true;
    const t0 = Date.now();
    try {
      this.clear();
      const uris = await this.vscode.workspace.findFiles(
        this.opts.glob,
        '**/node_modules/**',
        this.opts.maxFiles
      );
      let parsed = 0;
      for (const uri of uris) {
        try {
          const doc = await this.vscode.workspace.openTextDocument(uri);
          if (doc.getText.length > 2 * 1024 * 1024) continue; // skip >2MB files
          this.ingestDocument(uri.toString(), doc.getText());
          parsed++;
        } catch (e) { /* skip unreadable files */ }
      }
      this._log(`Indexed ${parsed}/${uris.length} files: ${this.classes.size} user classes, ${this.varClasses.size} variable→class bindings (${Date.now() - t0} ms)`);
    } finally {
      this.indexing = false;
    }
  }

  /** Re-parse a single document (on save). */
  async updateDocument(uri) {
    if (!this.opts.enabled) return;
    try {
      const doc = await this.vscode.workspace.openTextDocument(uri);
      const key = uri.toString();
      this.removeFromIndex(key);
      this.ingestDocument(key, doc.getText());
    } catch (e) { /* ignore */ }
  }

  removeFromIndex(fileKey) {
    for (const [lname, cls] of this.classes) {
      if (cls.file === fileKey) this.classes.delete(lname);
    }
    for (const [v, c] of this.varClasses) {
      if (c.__file === fileKey) this.varClasses.delete(v);
    }
    // rebuild methodOwners conservatively
    this.methodOwners.clear();
    for (const [, cls] of this.classes) {
      for (const m of cls.members.values()) {
        if (m.kind !== 'method') continue;
        const k = m.name.toLowerCase();
        if (!this.methodOwners.has(k)) this.methodOwners.set(k, new Set());
        this.methodOwners.get(k).add(cls.name);
      }
    }
  }

  ingestDocument(fileKey, text) {
    const { classes, varClasses } = parseSource(text, fileKey);
    for (const c of classes) {
      const lname = c.name.toLowerCase();
      const existing = this.classes.get(lname);
      const rec = existing || { name: c.name, superclass: c.superclass, members: new Map(), file: fileKey };
      rec.file = fileKey;
      if (c.superclass && !rec.superclass) rec.superclass = c.superclass;
      for (const m of c.members) {
        rec.members.set(m.name.toLowerCase(), { name: m.name, kind: m.kind, visibility: m.visibility });
        if (m.kind === 'method') {
          const k = m.name.toLowerCase();
          if (!this.methodOwners.has(k)) this.methodOwners.set(k, new Set());
          this.methodOwners.get(k).add(c.name);
        }
      }
      this.classes.set(lname, rec);
    }
    for (const v of varClasses) {
      if (v.varName && v.className) {
        this.varClasses.set(v.varName.toLowerCase(), { className: v.className, __file: fileKey });
      }
      if (v.method && v.className) {
        const k = v.method.toLowerCase();
        if (!this.methodOwners.has(k)) this.methodOwners.set(k, new Set());
        this.methodOwners.get(k).add(v.className);
      }
    }
  }

  /** Resolve a receiver name (variable or class name) to a class name. */
  resolveReceiver(receiver) {
    const v = this.varClasses.get(receiver.toLowerCase());
    if (v) return v.className;
    if (this.classes.has(receiver.toLowerCase())) return receiver;
    return null;
  }

  getMember(className, memberName) {
    const cls = this.classes.get(className.toLowerCase());
    if (!cls) return null;
    return cls.members.get(memberName.toLowerCase()) || null;
  }

  getClassInfo(className) {
    return this.classes.get(className.toLowerCase()) || null;
  }

  classNames() {
    const out = [];
    for (const [, c] of this.classes) out.push(c);
    return out;
  }

  stats() {
    return { classes: this.classes.size, varBindings: this.varClasses.size };
  }
}

module.exports = { ClassIndex, parseSource };