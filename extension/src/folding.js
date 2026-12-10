'use strict';
/**
 * folding.js — FoldingRangeProvider for Xbase++.
 * Handles block comment pairs, CLASS…ENDCLASS, FUNCTION/PROCEDURE/METHOD
 * bodies, #region/#endregion, conditional-compilation blocks (nested), and
 * control blocks (IF…ENDIF, DO WHILE…ENDDO, FOR…ENDFOR, SCAN…ENDSCAN,
 * DO CASE…ENDCASE, TEXT…ENDTEXT) with a type stack for nesting.
 */
const vscode = require('vscode');

const PAIRS = [
  [/^\s*IF\b/i, /^\s*ENDIF\b/i],
  [/^\s*DO\s+WHILE\b/i, /^\s*ENDDO\b/i],
  [/^\s*DO\s+CASE\b/i, /^\s*ENDCASE\b/i],
  [/^\s*FOR\b/i, /^\s*ENDFOR\b/i],
  [/^\s*SCAN\b/i, /^\s*ENDSCAN\b/i],
  [/^\s*TEXT\b/i, /^\s*ENDTEXT\b/i],
  [/^\s*CLASS\b/i, /^\s*ENDCLASS\b/i],
];
function createFoldingProvider() {
  function provideFoldingRanges(document) {
    const ranges = [];
    const lineCount = document.lineCount;
    const texts = [];
    for (let i = 0; i < lineCount; i++) texts.push(document.lineAt(i).text);

    // 1. comment blocks + 2. region + 3. conditionals + 4. control blocks (single pass with stacks)
    const stack = []; // {type:'control'|'cond'|'region'|'func', startLine, endRe?}
    let inComment = false;
    let commentStart = -1;

    const pushPair = (i, line) => {
      for (const [startRe, endRe] of PAIRS) {
        if (startRe.test(line)) {
          stack.push({ kind: 'pair', startLine: i, endRe, startRe });
          return true;
        }
      }
      return false;
    };

    for (let i = 0; i < lineCount; i++) {
      const line = texts[i];

      // block comments
      if (!inComment) {
        const open = line.indexOf('/*');
        if (open >= 0) {
          const close = line.indexOf('*/', open + 2);
          if (close >= 0) {
            // single-line comment block
          } else {
            inComment = true;
            commentStart = i;
          }
        }
      } else {
        const close = line.indexOf('*/');
        if (close >= 0) {
          ranges.push(new vscode.FoldingRange(commentStart, i));
          inComment = false;
        }
        continue; // rest of line is comment
      }

      // #region / #endregion
      if (/^\s*#region\b/i.test(line)) { stack.push({ kind: 'region', startLine: i }); continue; }
      if (/^\s*#endregion\b/i.test(line)) {
        for (let s = stack.length - 1; s >= 0; s--) {
          if (stack[s].kind === 'region') {
            ranges.push(new vscode.FoldingRange(stack[s].startLine, i));
            stack.splice(s, 1);
            break;
          }
        }
        continue;
      }

      // conditionals
      if (/^\s*#(if|ifdef|ifndef)\b/i.test(line)) { stack.push({ kind: 'cond', startLine: i }); continue; }
      if (/^\s*#endif\b/i.test(line)) {
        for (let s = stack.length - 1; s >= 0; s--) {
          if (stack[s].kind === 'cond') {
            ranges.push(new vscode.FoldingRange(stack[s].startLine, i));
            stack.splice(s, 1);
            break;
          }
        }
        continue;
      }

      // close the innermost open pair when this line matches its end keyword
      if (stack.length && stack[stack.length - 1].kind === 'pair') {
        const top = stack[stack.length - 1];
        if (top.endRe.test(line)) {
          ranges.push(new vscode.FoldingRange(top.startLine, i));
          stack.pop();
          continue;
        }
      }

      // CLASS blocks are handled via PAIRS (they fold like control blocks)
      if (pushPair(i, line)) continue;

      // function/procedure/method bodies: fold to next top-level declaration
      if (/^\s*(FUNCTION|PROCEDURE)\b/i.test(line) || /^\s*METHOD\s+[A-Za-z_]\w*\s*(?::[A-Za-z_]\w*)?\s*\(/i.test(line)) {
        let end = lineCount - 1;
        for (let j = i + 1; j < lineCount; j++) {
          if (/^\s*(FUNCTION|PROCEDURE|CLASS|METHOD|ENDCLASS)\b/i.test(texts[j])) { end = j - 1; break; }
        }
        if (end > i) ranges.push(new vscode.FoldingRange(i, end));
        continue;
      }
    }
    if (inComment) ranges.push(new vscode.FoldingRange(commentStart, lineCount - 1));

    return ranges;
  }

  return { provideFoldingRanges };
}

module.exports = { createFoldingProvider };