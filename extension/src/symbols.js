'use strict';
/**
 * symbols.js — DocumentSymbolProvider (outline) for Xbase++.
 * Recognizes CLASS…ENDCLASS (with nested METHOD/VAR declarations),
 * FUNCTION/PROCEDURE/METHOD declarations, and #define constants.
 */
const vscode = require('vscode');

const RE_CLASS = /^\s*CLASS\s+([A-Za-z_]\w*)/i;
const RE_ENDCLASS = /^\s*ENDCLASS\b/i;
const RE_FUNC = /^\s*(FUNCTION|PROCEDURE)\s+([A-Za-z_]\w*)/i;
const RE_METHOD = /^\s*METHOD\s+([A-Za-z_]\w*)\s*(?::\s*([A-Za-z_]\w*))?\s*\(/i;
const RE_METHOD_DECL = /^\s*METHOD\s+([A-Za-z_][\w,\s]*)/i;
const RE_VAR_DECL = /^\s*VAR\s+([A-Za-z_][\w,\s]*)/i;
const RE_DEFINE = /^\s*#define\s+([A-Za-z_]\w*)/i;
const RE_NEXT_TOP = /^\s*(FUNCTION|PROCEDURE|CLASS|METHOD)\b/i;

function lineRange(document, startLine, endLine) {
  const start = document.lineAt(startLine);
  const end = document.lineAt(Math.min(endLine, start.lineNumber + start.range.end.character));
  return new vscode.Range(start.lineNumber, 0, end.lineNumber, end.range.end.character);
}

function createSymbolProvider() {
  function provideDocumentSymbols(document) {
    const symbols = [];
    const lineCount = document.lineCount;
    const texts = [];
    for (let i = 0; i < lineCount; i++) texts.push(document.lineAt(i).text);

    let inClass = null; // {name, symbol}
    for (let i = 0; i < lineCount; i++) {
      const line = texts[i];

      if (inClass) {
        if (RE_ENDCLASS.test(line)) {
          inClass = null;
          continue;
        }
        const md = line.match(RE_METHOD_DECL);
        if (md && !md[1].includes('(')) {
          for (const raw of md[1].split(',')) {
            const n = raw.trim();
            if (/^[A-Za-z_]\w*$/.test(n)) {
              inClass.symbol.children.push(
                new vscode.DocumentSymbol(n, 'method (declared in class)', vscode.CompletionItemKind.Method,
                  lineRange(document, i, i), new vscode.Range(i, 0, i, n.length + 10))
              );
            }
          }
          continue;
        }
        const vd = line.match(RE_VAR_DECL);
        if (vd) {
          for (const raw of vd[1].split(',')) {
            const n = raw.trim();
            if (/^[A-Za-z_]\w*$/.test(n)) {
              inClass.symbol.children.push(
                new vscode.DocumentSymbol(n, 'instance variable', vscode.CompletionItemKind.Field,
                  lineRange(document, i, i), new vscode.Range(i, 0, i, n.length + 10))
              );
            }
          }
        }
        continue;
      }

      const cm = line.match(RE_CLASS);
      if (cm) {
        // find ENDCLASS
        let end = i;
        for (let j = i + 1; j < lineCount; j++) {
          if (RE_ENDCLASS.test(texts[j])) { end = j; break; }
        }
        const symbol = new vscode.DocumentSymbol(
          cm[1], 'class', vscode.CompletionItemKind.Class,
          lineRange(document, i, end), new vscode.Range(i, 0, i, cm[0].length)
        );
        symbols.push(symbol);
        inClass = { name: cm[1], symbol };
        continue;
      }

      const fm = line.match(RE_FUNC);
      if (fm) {
        let end = lineCount - 1;
        for (let j = i + 1; j < lineCount; j++) {
          if (RE_NEXT_TOP.test(texts[j])) { end = j - 1; break; }
        }
        symbols.push(new vscode.DocumentSymbol(
          fm[2], fm[1].toLowerCase(), vscode.CompletionItemKind.Function,
          lineRange(document, i, end), new vscode.Range(i, 0, i, fm[0].length)
        ));
        continue;
      }

      const mm = line.match(RE_METHOD);
      if (mm) {
        let end = lineCount - 1;
        for (let j = i + 1; j < lineCount; j++) {
          if (RE_NEXT_TOP.test(texts[j])) { end = j - 1; break; }
        }
        const label = mm[2] ? mm[2] + ':' + mm[1] : mm[1];
        symbols.push(new vscode.DocumentSymbol(
          label, 'method', vscode.CompletionItemKind.Method,
          lineRange(document, i, end), new vscode.Range(i, 0, i, mm[0].length)
        ));
        continue;
      }

      const dm = line.match(RE_DEFINE);
      if (dm) {
        symbols.push(new vscode.DocumentSymbol(
          dm[1], '#define constant', vscode.CompletionItemKind.Constant,
          lineRange(document, i, i), new vscode.Range(i, 0, i, dm[0].length)
        ));
      }
    }
    return symbols;
  }

  return { provideDocumentSymbols };
}

module.exports = { createSymbolProvider };