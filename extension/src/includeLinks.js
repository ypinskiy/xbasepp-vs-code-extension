'use strict';
/**
 * includeLinks.js — DocumentLinkProvider: makes #include "file"/<file>
 * targets clickable. Resolution order: document folder, then workspace
 * folders.
 */
const vscode = require('vscode');
const path = require('path');
const fs = require('fs');

function createLinkProvider() {
  function resolveTarget(target, docUri) {
    if (/^[A-Za-z]:[\\/]/.test(target) || target.startsWith('/')) {
      return fs.existsSync(target) ? target : null;
    }
    const candidates = [];
    if (docUri && docUri.scheme === 'file') {
      candidates.push(path.join(path.dirname(docUri.fsPath), target));
    }
    const folders = vscode.workspace.workspaceFolders || [];
    for (const f of folders) {
      candidates.push(path.join(f.uri.fsPath, target));
    }
    for (const c of candidates) {
      if (fs.existsSync(c)) return c;
    }
    return null;
  }

  function provideDocumentLinks(document) {
    const links = [];
    const text = document.getText();
    const re = /#include\s*(?:"([^"\r\n]+)"|<([^>\r\n]+)>)/gi;
    let m;
    while ((m = re.exec(text)) !== null) {
      const target = m[1] || m[2];
      if (!target) continue;
      const resolved = resolveTarget(target, document.uri);
      if (!resolved) continue;
      // range of the quoted portion
      const start = document.positionAt(m.index + m[0].lastIndexOf(target));
      const end = document.positionAt(m.index + m[0].lastIndexOf(target) + target.length);
      links.push(new vscode.DocumentLink(new vscode.Range(start, end), vscode.Uri.file(resolved)));
    }
    return links;
  }

  return { provideDocumentLinks };
}

module.exports = { createLinkProvider };