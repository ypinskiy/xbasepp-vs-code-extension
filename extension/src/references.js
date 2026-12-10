'use strict';
/**
 * references.js — ReferenceProvider for Xbase++.
 *
 * Find-all-references for user-defined symbols: variables, functions,
 * procedures, classes, #define constants and user-class members.
 * Built-in symbols have no reference set (they belong to the language),
 * so an empty result is returned for them.
 */
const vscode = require('vscode');
const { symbolAt } = require('./analyzer');

const MAX_RESULTS = 2000;

function createReferenceProvider(deps) {
  const { db, classIndex, sourceIndex, modelCache } = deps;

  function locationFor(fileKey, line, char, endChar) {
    try {
      const uri = fileKey.startsWith('file://')
        ? vscode.Uri.parse(fileKey)
        : vscode.Uri.file(fileKey);
      return new vscode.Location(uri, new vscode.Range(line, char, line, endChar));
    } catch (e) {
      return null;
    }
  }

  function isBuiltin(sym) {
    if (!db) return false;
    if (sym.kind === 'member') {
      const cls = sym.className || (sym.recv && (db.getClass(sym.recv) ? sym.recv : null));
      return !!(cls && db.getMember(cls, sym.name));
    }
    return !!(db.getFunction(sym.name) || db.getClass(sym.name));
  }

  function provideReferences(document, position, context) {
    const model = modelCache.get(document);
    const sym = symbolAt(model, position.line, position.character);
    if (!sym) return [];
    if (isBuiltin(sym)) return [];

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

    if (sym.kind === 'member') {
      // resolve receiver -> class, then workspace member occurrences
      let className = sym.className || null;
      if (!className && sym.recv) {
        className = model.objectBindings.get(String(sym.recv).toLowerCase()) || null;
        if (!className && classIndex) className = classIndex.resolveReceiver(sym.recv);
      }
      if (!className) return [];
      if (sourceIndex) {
        for (const occ of sourceIndex.findMemberOccurrences(className, sym.name, classIndex ? (n) => classIndex.resolveReceiver(n) : null)) {
          push(locationFor(occ.file, occ.line, occ.char, occ.endChar));
        }
      }
      return results;
    }

    if (sym.kind === 'class') {
      // class declaration + Class():new() calls + Class:member receivers +
      // METHOD Class:member implementations (classref refs carry the class
      // name position; member refs carry it in recvPos)
      if (sourceIndex) {
        for (const occ of sourceIndex.findOccurrences(sym.name, ['call', 'classref', 'member', 'declare'])) {
          const pos = (occ.kind === 'member' && occ.recvPos)
            ? { line: occ.recvPos.line, char: occ.recvPos.char, len: occ.recvPos.len }
            : { line: occ.line, char: occ.char, len: occ.endChar - occ.char };
          push(locationFor(occ.file, pos.line, pos.char, pos.char + pos.len));
        }
      }
      return results;
    }

    // functions / procedures / variables / defines / calls
    const kinds = sym.kind === 'var'
      ? ['var', 'macro', 'declare']
      : ['call', 'declare'];
    if (sourceIndex) {
      for (const occ of sourceIndex.findOccurrences(sym.name, kinds)) {
        push(locationFor(occ.file, occ.line, occ.char, occ.endChar));
      }
    }
    return results;
  }

  return { provideReferences };
}

module.exports = { createReferenceProvider };