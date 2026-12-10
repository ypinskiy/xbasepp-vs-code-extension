'use strict';
/**
 * rename.js — RenameProvider for Xbase++.
 *
 * Renames user-defined symbols workspace-wide: variables (all declarations
 * and references, including macro expansions), functions/procedures,
 * classes (declarations, `Class():new()` calls, `METHOD Class:member`
 * implementations), #define constants, and user-class members.
 *
 * Renaming built-in language symbols is refused with a clear message.
 * Xbase++ is case-insensitive, so every case variant of the old name is
 * replaced; the new name is inserted exactly as typed.
 */
const vscode = require('vscode');
const { symbolAt } = require('./analyzer');

const MAX_EDITS = 5000;

function createRenameProvider(deps) {
  const { db, classIndex, sourceIndex, modelCache } = deps;

  function isBuiltin(sym) {
    if (!db) return false;
    if (sym.kind === 'member') {
      const cls = sym.className || (sym.recv && (db.getClass(sym.recv) ? sym.recv : null));
      return !!(cls && db.getMember(cls, sym.name));
    }
    return !!(db.getFunction(sym.name) || db.getClass(sym.name));
  }

  function resolveSym(document, position) {
    const model = modelCache.get(document);
    const sym = symbolAt(model, position.line, position.character);
    if (!sym) throw new Error('No Xbase++ symbol under the cursor.');
    if (isBuiltin(sym)) {
      throw new Error(`'${sym.name}' is a built-in ${sym.kind} and cannot be renamed.`);
    }
    return { model, sym };
  }

  function prepareRename(document, position) {
    const { sym } = resolveSym(document, position);
    const range = document.getWordRangeAtPosition(position, /[A-Za-z_]\w*/);
    if (!range) throw new Error('No identifier under the cursor.');
    return { range, placeholder: sym.name };
  }

  function provideRenameEdits(document, position, newName) {
    const { model, sym } = resolveSym(document, position);
    const edit = new vscode.WorkspaceEdit();
    const fileKey = document.uri.toString();
    let count = 0;

    const apply = (file, line, char, endChar) => {
      if (count >= MAX_EDITS) return;
      try {
        const uri = file.startsWith('file://') ? vscode.Uri.parse(file) : vscode.Uri.file(file);
        edit.replace(uri, new vscode.Range(line, char, line, endChar), newName);
        count++;
      } catch (e) { /* skip */ }
    };

    const lowerName = String(sym.name).toLowerCase();

    if (sym.kind === 'member') {
      let className = sym.className || null;
      if (!className && sym.recv) {
        className = model.objectBindings.get(String(sym.recv).toLowerCase()) || null;
        if (!className && classIndex) className = classIndex.resolveReceiver(sym.recv);
      }
      if (!className) throw new Error(`Cannot resolve the class of '${sym.recv}'.`);
      if (sourceIndex) {
        for (const occ of sourceIndex.findMemberOccurrences(className, sym.name, classIndex ? (n) => classIndex.resolveReceiver(n) : null)) {
          apply(occ.file, occ.line, occ.char, occ.endChar);
        }
      }
      if (!count) throw new Error(`No occurrences of member '${className}:${sym.name}' found.`);
      return edit;
    }

    if (sym.kind === 'class') {
      if (sourceIndex) {
        for (const occ of sourceIndex.findOccurrences(sym.name, ['call', 'classref', 'member', 'declare'])) {
          if (occ.kind === 'member' && occ.recvPos) {
            apply(occ.file, occ.recvPos.line, occ.recvPos.char, occ.recvPos.char + occ.recvPos.len);
          } else {
            apply(occ.file, occ.line, occ.char, occ.endChar);
          }
        }
      }
      if (!count) throw new Error(`No occurrences of class '${sym.name}' found.`);
      return edit;
    }

    // functions / procedures / variables / defines
    const kinds = sym.kind === 'var' ? ['var', 'macro', 'declare'] : ['call', 'declare'];
    if (sourceIndex) {
      for (const occ of sourceIndex.findOccurrences(sym.name, kinds)) {
        apply(occ.file, occ.line, occ.char, occ.endChar);
      }
    }
    // make sure the current file is covered even if the index lags behind
    if (!count) {
      for (const [, v] of model.variables) {
        if (v.lower !== lowerName) continue;
        for (const d of v.decls) apply(fileKey, d.pos.line, d.pos.char, d.pos.char + d.pos.len);
        for (const u of v.uses) apply(fileKey, u.pos.line, u.pos.char, u.pos.char + u.pos.len);
      }
    }
    if (!count) throw new Error(`No occurrences of '${sym.name}' found.`);
    return edit;
  }

  return { prepareRename, provideRenameEdits };
}

module.exports = { createRenameProvider };