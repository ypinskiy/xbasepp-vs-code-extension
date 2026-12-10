'use strict';
/**
 * signature.js — SignatureHelpProvider for Xbase++.
 *
 * Finds the innermost enclosing '(' (across up to 15 preceding lines),
 * resolves the function name (including `receiver:method(` forms via the
 * user-class index and built-in classes), and builds SignatureInformation
 * from the parsed parameter data.
 */
const vscode = require('vscode');

const OPENERS = '([';
const CLOSERS = ')]';
const MAX_LOOKBACK_LINES = 15;

/** Scan backwards through text for the '(' matching the position at the end. */
function findOpenParen(text) {
  let depth = 0;
  for (let i = text.length - 1; i >= 0; i--) {
    const c = text[i];
    if (c === ')' || c === ']') depth++;
    else if (c === '(' || c === '[') {
      if (depth === 0 && c === '(') return i;
      depth--;
    }
  }
  return -1;
}

function countActiveParameter(text, openPos, cursorPos) {
  // count top-level commas between openPos+1 and cursor
  let depth = 0;
  let commas = 0;
  let inStr = null;
  for (let i = openPos + 1; i < cursorPos; i++) {
    const c = text[i];
    if (inStr) {
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (OPENERS.includes(c)) depth++;
    else if (CLOSERS.includes(c)) depth--;
    else if (c === ',' && depth === 0) commas++;
  }
  return commas;
}

function buildSignatureInformation(entry, nameForLabel) {
  const label = entry.signature || (nameForLabel + '()');
  const sig = new vscode.SignatureInformation(label);
  const docsRootHint = null;
  if (entry.params && entry.params.length) {
    for (const p of entry.params) {
      const bits = [];
      if (p.type) bits.push(p.type);
      bits.push(p.optional ? 'optional' : 'required');
      const pd = entry.paramDocs ? (entry.paramDocs[p.name] || entry.paramDocs[p.raw] || '') : '';
      const doc = new vscode.MarkdownString();
      doc.appendText(bits.join(', '));
      if (pd) doc.appendText('\n\n' + pd);
      sig.parameters.push(new vscode.ParameterInformation(p.name, doc));
    }
  }
  if (entry.description) {
    sig.documentation = new vscode.MarkdownString(entry.description);
  }
  return sig;
}

function createSignatureHelpProvider(deps) {
  const { db, classIndex, sourceIndex } = deps;

  function provideSignatureHelp(document, position) {
    const startLine = Math.max(0, position.line - MAX_LOOKBACK_LINES);
    const range = new vscode.Range(startLine, 0, position.line, position.character);
    const text = document.getText(range);
    // The text ends at the cursor; the matching '(' must be inside it.
    const openPos = findOpenParen(text);
    if (openPos < 0) return null;

    const before = text.slice(0, openPos);
    const nm = before.match(/([A-Za-z_]\w*)\s*$/);
    if (!nm) return null;
    const name = nm[1];
    const beforeName = before.slice(0, before.length - nm[0].length);
    const isMember = /:\s*$/.test(beforeName);

    let entry = null;
    let labelName = name;

    if (isMember) {
      const rm = beforeName.match(/([A-Za-z_]\w*)\s*:\s*$/);
      if (!rm) return null;
      const recv = rm[1];
      // built-in class (e.g. XbpDialog:create()
      if (db.getClass(recv)) {
        entry = db.getMember(recv, name);
      }
      if (!entry && classIndex) {
        const resolved = classIndex.resolveReceiver(recv);
        if (resolved) {
          const cls = classIndex.getClassInfo(resolved);
          const m = cls && classIndex.getMember(resolved, name);
          if (cls && m) {
            // synthesize an entry for user classes; enrich with the parsed
            // parameter list of the METHOD implementation when available
            let params = [];
            if (sourceIndex) {
              for (const [, locs] of sourceIndex.functions) {
                for (const loc of locs) {
                  if (String(loc.name).toLowerCase() === name.toLowerCase() && loc.className &&
                      loc.className.toLowerCase() === String(resolved).toLowerCase()) {
                    params = loc.params || [];
                    break;
                  }
                }
                if (params.length) break;
              }
            }
            entry = {
              name,
              signature: `${resolved}:${name}(${params.map((pp) => pp.name).join(', ')})`,
              description: `${m.kind} of user class ${resolved}`,
              params,
            };
          }
        }
      }
      labelName = recv + ':' + name;
    }

    if (!entry && !isMember) {
      entry = db.getFunction(name);
      // user-defined functions from the workspace index (may be overloaded)
      if (!entry && sourceIndex) {
        const locs = sourceIndex.functions.get(name.toLowerCase()) || [];
        if (locs.length) {
          const sigs = locs.slice(0, 5).map((loc) => {
            const params = loc.params || [];
            return buildSignatureInformation({
              name: loc.name,
              signature: `${loc.name}(${params.map((pp) => pp.name).join(', ')})`,
              description: loc.className ? `${loc.className} method (workspace)` : 'user function (workspace)',
              params,
            }, loc.name);
          });
          const activeParameter = countActiveParameter(text, openPos, text.length);
          const first = sigs[0];
          const clamped = first && first.parameters && first.parameters.length
            ? Math.min(activeParameter, first.parameters.length - 1)
            : 0;
          return new vscode.SignatureHelp(sigs, 0, clamped);
        }
      }
    }
    if (!entry) return null;

    const sig = buildSignatureInformation(entry, labelName);
    const activeParameter = countActiveParameter(text, openPos, text.length);
    const clamped = entry.params && entry.params.length
      ? Math.min(activeParameter, entry.params.length - 1)
      : 0;
    return new vscode.SignatureHelp([sig], 0, clamped);
  }

  return { provideSignatureHelp };
}

module.exports = { createSignatureHelpProvider, findOpenParen, countActiveParameter };