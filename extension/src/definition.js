'use strict';
/**
 * definition.js — DefinitionProvider for Xbase++.
 *
 * Resolves the symbol under the cursor (via the analyzer) and returns:
 *   - functions/procedures/methods: definitions in this file + the workspace
 *   - classes: class declarations in the workspace
 *   - members: declarations in the owning user class + built-in class docs
 *   - variables: declarations in this file + workspace-wide
 *   - #define constants: definitions in this file + workspace-wide
 *   - built-in functions/classes: the converted HTML documentation page
 *     (when a documentation root is configured)
 */
const vscode = require('vscode');
const path = require('path');
const { symbolAt } = require('./analyzer');

const MAX_RESULTS = 60;

function createDefinitionProvider(deps) {
  const { db, classIndex, sourceIndex, modelCache, getDocsRoot } = deps;

  function locationFor(fileKey, line, char, endChar) {
    try {
      const uri = fileKey.startsWith('file://')
        ? vscode.Uri.parse(fileKey)
        : vscode.Uri.file(fileKey);
      const range = new vscode.Range(line, char, line, endChar);
      return new vscode.Location(uri, range);
    } catch (e) {
      return null;
    }
  }

  /** Documentation page location for a built-in symbol key. */
  function docLocation(key) {
    const root = getDocsRoot && getDocsRoot();
    if (!root || !db) return null;
    const info = db.resolveDocKey(key);
    if (!info || !info.file) return null;
    const fsPath = path.join(root, info.file);
    try {
      return new vscode.Location(vscode.Uri.file(fsPath), new vscode.Position(0, 0));
    } catch (e) {
      return null;
    }
  }

  function provideDefinition(document, position) {
    const model = modelCache.get(document);
    const sym = symbolAt(model, position.line, position.character);
    if (!sym) return null;

    const fileKey = document.uri.toString();
    const results = [];
    const seen = new Set();
    const push = (loc) => {
      if (!loc || results.length >= MAX_RESULTS) return;
      const key = loc.uri.toString() + ':' + loc.range.start.line + ':' + loc.range.start.character;
      if (seen.has(key)) return;
      seen.add(key);
      results.push(loc);
    };

    const lowerName = String(sym.name).toLowerCase();

    switch (sym.kind) {
      case 'function':
      case 'procedure':
      case 'method':
      case 'call': {
        // 1) this file
        for (const f of model.functions) {
          if (f.lower === lowerName && f.namePos && f.namePos.len) {
            push(locationFor(fileKey, f.namePos.line, f.namePos.char, f.namePos.char + f.namePos.len));
          }
        }
        // 2) workspace (functions, methods, and classes — `Foo()` may be a
        //    constructor call on a user class)
        if (sourceIndex) {
          for (const loc of sourceIndex.findDefinitionLocations(sym.name)) {
            if (loc.kind !== 'function' && loc.kind !== 'method' && loc.kind !== 'class') continue;
            push(locationFor(loc.file, loc.line, loc.char, loc.endChar));
          }
        }
        // 3) built-in function -> docs
        if (!results.length && db && db.getFunction(sym.name)) {
          const doc = docLocation(sym.name) || docLocation(sym.name + '()');
          if (doc) push(doc);
        }
        return results.length ? results : null;
      }

      case 'class': {
        for (const c of model.classes) {
          if (c.lower === lowerName && c.namePos) {
            push(locationFor(fileKey, c.namePos.line, c.namePos.char, c.namePos.char + c.namePos.len));
          }
        }
        if (sourceIndex) {
          for (const loc of sourceIndex.findDefinitionLocations(sym.name)) {
            if (loc.kind !== 'class') continue;
            push(locationFor(loc.file, loc.line, loc.char, loc.endChar));
          }
        }
        if (!results.length && db && db.getClass(sym.name)) {
          const doc = docLocation(sym.name);
          if (doc) push(doc);
        }
        return results.length ? results : null;
      }

      case 'member': {
        // Resolve the receiver to a class: cursor may be on a declaration
        // (className known) or on a `recv:member` reference.
        let className = sym.className || null;
        if (!className && sym.recv) {
          className = model.objectBindings.get(String(sym.recv).toLowerCase()) || null;
          if (!className && classIndex) className = classIndex.resolveReceiver(sym.recv);
          if (!className && db && db.getClass(sym.recv)) className = sym.recv;
        }
        if (className) {
          // user class declarations (this file + workspace)
          if (sourceIndex) {
            for (const loc of sourceIndex.findMemberLocations(className, sym.name)) {
              push(locationFor(loc.file, loc.line, loc.char, loc.endChar));
            }
          }
          for (const c of model.classes) {
            if (c.lower !== String(className).toLowerCase()) continue;
            for (const m of c.members) {
              if (m.lower === lowerName && m.namePos) {
                push(locationFor(fileKey, m.namePos.line, m.namePos.char, m.namePos.char + m.namePos.len));
              }
            }
          }
          // built-in class member -> docs
          if (!results.length && db && db.getMember(className, sym.name)) {
            const doc = docLocation(className + ':' + sym.name);
            if (doc) push(doc);
          }
        }
        return results.length ? results : null;
      }

      case 'var': {
        // declarations in this file
        const rec = model.variables.get(lowerName);
        if (rec) {
          for (const d of rec.decls) {
            push(locationFor(fileKey, d.pos.line, d.pos.char, d.pos.char + d.pos.len));
          }
        }
        // bare references to #define constants resolve to their definition
        if (!results.length) {
          for (const [, d] of model.defines) {
            if (lowerName === d.name.toLowerCase()) {
              push(locationFor(fileKey, d.pos.line, d.pos.char, d.pos.char + d.pos.len));
            }
          }
        }
        // workspace-wide
        if (sourceIndex) {
          for (const loc of sourceIndex.findDefinitionLocations(sym.name)) {
            if (loc.kind !== 'variable' && loc.kind !== 'define') continue;
            push(locationFor(loc.file, loc.line, loc.char, loc.endChar));
          }
        }
        return results.length ? results : null;
      }

      case 'define': {
        for (const [, d] of model.defines) {
          if (lowerName === d.name.toLowerCase()) {
            push(locationFor(fileKey, d.pos.line, d.pos.char, d.pos.char + d.pos.len));
          }
        }
        if (sourceIndex) {
          for (const loc of sourceIndex.findDefinitionLocations(sym.name)) {
            if (loc.kind !== 'define') continue;
            push(locationFor(loc.file, loc.line, loc.char, loc.endChar));
          }
        }
        return results.length ? results : null;
      }

      default:
        return null;
    }
  }

  return { provideDefinition };
}

module.exports = { createDefinitionProvider };