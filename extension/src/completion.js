'use strict';
/**
 * completion.js — CompletionItemProvider for Xbase++.
 *
 * Provides: functions, commands, VIO constructs, built-in classes,
 * preprocessor directives, language keywords, user-defined class names,
 * members after `receiver:` (built-in and user classes), local variables
 * of the current file, and the CHW keyword index (low priority).
 */
const vscode = require('vscode');

const CONTROL_KEYWORDS = [
  'IF', 'ELSE', 'ELSEIF', 'ENDIF', 'DO', 'WHILE', 'ENDDO', 'FOR', 'ENDFOR', 'NEXT',
  'SCAN', 'ENDSCAN', 'DO CASE', 'CASE', 'OTHERWISE', 'ENDCASE', 'EXIT', 'LOOP',
  'RETURN', 'QUIT', 'TEXT', 'ENDTEXT', 'LOCAL', 'PUBLIC', 'PRIVATE', 'STATIC',
  'SHARED', 'FIELD', 'MEMVAR', 'PARAMETERS', 'VAR', 'METHOD', 'CLASS', 'ENDCLASS',
  'EXPORTED', 'PROTECTED', 'HIDDEN', 'FUNCTION', 'PROCEDURE', 'NIL', 'SELF', 'SUPER',
  'AND', 'OR', 'NOT',
];

function identifierPrefix(lineText, character) {
  const prefix = lineText.slice(0, character);
  const m = prefix.match(/([A-Za-z_][A-Za-z0-9_]*)$/);
  return m ? m[1] : '';
}

/** Build a snippet insert text with tab stops for a function entry. */
function snippetForEntry(entry) {
  if (!entry.params || entry.params.length === 0) return undefined;
  const parts = entry.params.map((p, i) => {
    let ph = p.union ? String(p.name).split('|')[0].trim() : p.name;
    ph = ph.replace(/[\\}$,]/g, '');
    return ph ? '${' + (i + 1) + ':' + ph + '}' : '${' + (i + 1) + '}';
  });
  return new vscode.SnippetString(entry.name + '(' + parts.join(', ') + ')');
}

/**
 * Build a VS Code snippet from a #command/#translate pattern. Each
 * <placeholder> becomes a numbered tab stop (defaulting to the placeholder
 * name); literals, punctuation and [optional] brackets are kept as-is so the
 * user sees the full command shape. Snippet syntax characters are escaped.
 */
function commandSnippet(pattern) {
  if (!pattern) return undefined;
  const src = pattern.length > 300 ? pattern.slice(0, 300) : pattern;
  let out = '';
  let n = 0;
  let k = 0;
  while (k < src.length) {
    const c = src[k];
    if (c === '<') {
      const close = src.indexOf('>', k);
      const inner = (close >= 0 ? src.slice(k + 1, close) : src.slice(k + 1)).trim();
      const ph = (inner.split(/\s+/)[0] || '').replace(/[^A-Za-z0-9_]/g, '');
      n++;
      out += ph ? '${' + n + ':' + ph + '}' : '${' + n + '}';
      k = close >= 0 ? close + 1 : src.length;
      continue;
    }
    if (c === '$' || c === '}') { out += '\\' + c; k++; continue; }
    if (c === '\\') { out += '\\\\'; k++; continue; }
    out += c;
    k++;
  }
  return new vscode.SnippetString(out);
}

function makeItem(label, kind, detail, sortPrefix) {
  const item = new vscode.CompletionItem(label, kind);
  if (detail) item.detail = detail;
  item.sortText = (sortPrefix || 'b') + label;
  return item;
}

function filterByFragment(list, fragment) {
  if (!fragment) return list;
  const f = fragment.toLowerCase();
  const starts = [];
  const contains = [];
  for (const e of list) {
    const n = (e.name || e.label || '').toLowerCase();
    if (n.startsWith(f)) starts.push(e);
    else if (n.includes(f)) contains.push(e);
  }
  return starts.concat(contains);
}

function scanLocalVariables(text) {
  const names = new Set();
  const reDecl = /\b(?:LOCAL|PUBLIC|PRIVATE|STATIC|SHARED|FIELD|MEMVAR|PARAMETERS)\s+([A-Za-z_][\w,\s]*)/gi;
  let m;
  while ((m = reDecl.exec(text)) !== null) {
    for (const raw of m[1].split(',')) {
      const n = raw.trim();
      if (/^[A-Za-z_]\w*$/.test(n)) names.add(n);
    }
  }
  const reAssign = /\b([A-Za-z_]\w*)\s*:=/g;
  while ((m = reAssign.exec(text)) !== null) names.add(m[1]);
  return [...names];
}

function createCompletionProvider(deps) {
  const { db, classIndex, sourceIndex, getDocsRoot, modelCache } = deps;

  function memberItems(className, fragment, isUserClass) {
    const items = [];
    if (isUserClass) {
      const cls = classIndex.getClassInfo(className);
      if (!cls) return items;
      for (const [, m] of cls.members) {
        if (fragment && !m.name.toLowerCase().startsWith(fragment.toLowerCase()) &&
            !m.name.toLowerCase().includes(fragment.toLowerCase())) continue;
        const item = makeItem(
          m.name,
          m.kind === 'method' ? vscode.CompletionItemKind.Method : vscode.CompletionItemKind.Property,
          `${m.kind} of user class ${cls.name}${m.visibility && m.visibility !== 'EXPORTED' ? ' (' + m.visibility.toLowerCase() + ')' : ''}`,
          '0'
        );
        item._entry = { key: className + ':' + m.name, kind: m.kind, description: `${m.kind} of user-defined class ${className}`, name: m.name };
        items.push(item);
      }
    } else {
      for (const e of db.classMemberEntries(className)) {
        if (fragment && !e.name.toLowerCase().startsWith(fragment.toLowerCase()) &&
            !e.name.toLowerCase().includes(fragment.toLowerCase())) continue;
        const item = makeItem(
          e.name,
          e.kind === 'property' ? vscode.CompletionItemKind.Property : vscode.CompletionItemKind.Method,
          e.signature ? e.signature.slice(0, 100) : `${e.kind} of ${className}`,
          '0'
        );
        item._entry = e;
        items.push(item);
      }
    }
    return items;
  }

  function provideCompletionItems(document, position) {
    const lineText = document.lineAt(position.line).text;
    const prefix = lineText.slice(0, position.character);
    const items = [];

    // --- preprocessor directive completion: "#..." with no space yet ---
    const dm = prefix.match(/^\s*#([A-Za-z]*)$/);
    if (dm) {
      const frag = dm[1].toLowerCase();
      for (const d of db.directives) {
        if (frag && !d.slice(1).startsWith(frag)) continue;
        const item = makeItem(d, vscode.CompletionItemKind.Keyword, 'preprocessor directive', '0');
        item._entry = { key: d, directive: d, description: db.directiveDoc(d) || '' , name: d};
        items.push(item);
      }
      return items;
    }

    // --- member completion after ':' ---
    const mm = prefix.match(/([A-Za-z_]\w*)\s*:\s*([A-Za-z0-9_]*)$/);
    if (mm) {
      const recv = mm[1];
      const frag = mm[2];
      // built-in class used directly (e.g. XbpDialog:create)
      if (db.getClass(recv)) return memberItems(recv, frag, false);
      // user class via variable binding or class name
      const resolved = classIndex.resolveReceiver(recv);
      if (resolved && classIndex.getClassInfo(resolved)) return memberItems(resolved, frag, true);
      if (classIndex.getClassInfo(recv)) return memberItems(recv, frag, true);
      // unknown receiver: try built-in classes that declare this member? skip — too noisy.
      return items;
    }

    const fragment = identifierPrefix(lineText, position.character);

    // --- database: functions, commands, class functions, VIO ---
    const globals = filterByFragment(db.globalEntries(), fragment);
    for (const e of globals) {
      let kind = vscode.CompletionItemKind.Function;
      let detail = e.signature ? e.signature.slice(0, 110) : '';
      if (e.kind === 'command' || e.kind === 'vio') {
        kind = vscode.CompletionItemKind.Keyword;
        if (!detail) detail = e.kind === 'vio' ? 'VIO screen construct' : 'Xbase++ command';
      } else if (e.kind === 'function' && db.getClass(e.name)) {
        kind = vscode.CompletionItemKind.Class;
        if (!detail) detail = 'class function';
      }
      const item = makeItem(e.name, kind, detail, fragment ? '0' : '1');
      item._entry = e;
      const snip = snippetForEntry(e);
      if (snip) item.insertText = snip;
      items.push(item);
    }

    // --- user-defined class names ---
    if (classIndex) {
      for (const cls of classIndex.classNames()) {
        if (fragment && !cls.name.toLowerCase().startsWith(fragment.toLowerCase()) &&
            !cls.name.toLowerCase().includes(fragment.toLowerCase())) continue;
        const item = makeItem(cls.name, vscode.CompletionItemKind.Class,
          'user class' + (cls.superclass ? ' (extends ' + cls.superclass + ')' : ''), '1');
        item._entry = { key: cls.name, kind: 'userclass', name: cls.name, description: `User-defined class${cls.superclass ? ' derived from ' + cls.superclass : ''} (${cls.members.size} members)` };
        item.insertText = new vscode.SnippetString(cls.name + '():new()');
        items.push(item);
      }
    }

    // --- workspace symbols: user functions, variables, #define constants ---
    if (sourceIndex) {
      const fragL = fragment.toLowerCase();
      const matches = (s) => !fragment || s.toLowerCase().startsWith(fragL) || s.toLowerCase().includes(fragL);

      let fnCount = 0;
      for (const [, locs] of sourceIndex.functions) {
        if (fnCount >= 300) break;
        for (const loc of locs) {
          if (!matches(loc.name)) continue;
          fnCount++;
          const detail = loc.className ? `${loc.className} method (workspace)` : 'user function (workspace)';
          const item = makeItem(loc.name, vscode.CompletionItemKind.Function, detail, '1');
          item._entry = { key: loc.name, kind: 'userfunction', name: loc.name, description: detail };
          if (loc.params && loc.params.length) {
            const parts = loc.params.map((pp, i) => {
              const ph = String(pp.name).replace(/[\\}$,]/g, '');
              return ph ? '${' + (i + 1) + ':' + ph + '}' : '${' + (i + 1) + '}';
            });
            item.insertText = new vscode.SnippetString(loc.name + '(' + parts.join(', ') + ')');
          }
          items.push(item);
        }
      }

      let varCount = 0;
      for (const [, locs] of sourceIndex.variables) {
        if (varCount >= 300) break;
        for (const loc of locs) {
          if (!matches(loc.name)) continue;
          varCount++;
          const detail = loc.frameKind === 'func' ? `variable in '${loc.frameName}' (workspace)` : 'variable (workspace)';
          items.push(makeItem(loc.name, vscode.CompletionItemKind.Variable, detail, '3'));
        }
      }

      for (const [, locs] of sourceIndex.defines) {
        for (const loc of locs) {
          if (!matches(loc.name)) continue;
          items.push(makeItem(loc.name, vscode.CompletionItemKind.Constant, '#define constant (workspace)', '3'));
        }
      }
    }

    // --- user-defined #command / #translate definitions ---
    // Current file first (most relevant), then the workspace index.
    {
      const seen = new Set();
      const defs = [];
      try {
        const m = modelCache && modelCache.get(document);
        for (const u of (m && m.userCommands) || []) {
          const k = (u.name || u.pattern || '').toLowerCase();
          if (k && !seen.has(k)) { seen.add(k); defs.push(Object.assign({ fromFile: true }, u)); }
        }
      } catch (e) { /* model unavailable — fall back to workspace only */ }
      if (sourceIndex) {
        for (const [, locs] of sourceIndex.userCommands) {
          for (const u of locs) {
            const k = (u.name || u.pattern || '').toLowerCase();
            if (k && !seen.has(k)) { seen.add(k); defs.push(Object.assign({ fromFile: false }, u)); }
          }
        }
      }
      let cmdCount = 0;
      for (const u of defs) {
        if (cmdCount >= 100) break;
        const label = u.name || (u.pattern || '').slice(0, 40) || u.directive;
        if (fragment) {
          const f = fragment.toLowerCase();
          const lab = (u.name || '').toLowerCase();
          const pat = (u.pattern || '').toLowerCase();
          if (!(lab.startsWith(f) || lab.includes(f) || pat.includes(f))) continue;
        }
        cmdCount++;
        const where = u.fromFile ? 'this file' : 'workspace';
        const item = makeItem(label, vscode.CompletionItemKind.Keyword,
          `${u.directive} user-defined command (${where})`, fragment ? '0' : '2');
        item._entry = {
          kind: 'usercommand', directive: u.directive, name: u.name,
          pattern: u.pattern, replacement: u.replacement,
          description: `User-defined ${u.directive} definition${u.fromFile ? ' in this file' : ' in the workspace'}.`,
        };
        const snip = commandSnippet(u.pattern);
        if (snip) item.insertText = snip;
        items.push(item);
      }
    }

    // --- control keywords ---
    for (const k of CONTROL_KEYWORDS) {
      if (fragment && !k.toLowerCase().startsWith(fragment.toLowerCase()) &&
          !k.toLowerCase().includes(fragment.toLowerCase())) continue;
      items.push(makeItem(k, vscode.CompletionItemKind.Keyword, 'language keyword', '2'));
    }

    // --- local variables of the current file ---
    try {
      for (const v of scanLocalVariables(document.getText())) {
        if (fragment && !v.toLowerCase().startsWith(fragment.toLowerCase())) continue;
        items.push(makeItem(v, vscode.CompletionItemKind.Variable, 'variable in this file', '3'));
      }
    } catch (e) { /* ignore */ }

    // --- CHW keyword index (low priority, only while typing) ---
    if (fragment) {
      const f = fragment.toLowerCase();
      let count = 0;
      for (const k of db.keywords.keywords) {
        if (count >= 400) break;
        if (!k.toLowerCase().startsWith(f) || k === fragment) continue;
        items.push(makeItem(k, vscode.CompletionItemKind.Text, 'keyword index entry', '9'));
        count++;
      }
    }

    return items;
  }

  function resolveCompletionItem(item) {
    const e = item._entry;
    if (!e) return item;
    const md = new vscode.MarkdownString();
    // trusted: may contain a command link into the docs browser
    md.isTrusted = true;
    if (e.kind === 'usercommand') {
      md.appendMarkdown(`**${e.name || e.pattern}** — user-defined ${e.directive}\n\n`);
      if (e.pattern) {
        md.appendText('Syntax:\n');
        md.appendCodeblock(e.pattern, 'xbasepp');
      }
      if (e.replacement) {
        md.appendText('Expands to:\n');
        md.appendCodeblock(e.replacement, 'xbasepp');
      }
      if (e.description) md.appendText(e.description);
      item.documentation = md;
      return item;
    }
    if (e.directive) {
      md.appendText(e.description || 'Preprocessor directive.');
    } else {
      if (e.signature) {
        md.appendCodeblock(e.signature, 'xbasepp');
      }
      if (e.description) md.appendText(e.description);
      if (e.params && e.params.length) {
        md.appendText('\n\nParameters:\n');
        for (const p of e.params) {
          const doc = e.paramDocs ? (e.paramDocs[p.name] || e.paramDocs[p.raw] || '') : '';
          const bits = [];
          if (p.type) bits.push(p.type);
          bits.push(p.optional ? 'optional' : 'required');
          md.appendText(`- ${p.name} (${bits.join(', ')})${doc ? ': ' + doc : ''}\n`);
        }
      }
      if (e.returnVal) md.appendText(`\nReturns: ${e.returnVal}\n`);
      if (e.superclass) md.appendText(`\nSuperclass: ${e.superclass}\n`);
      const docInfo = db.resolveDocForEntry(e);
      const root = getDocsRoot && getDocsRoot();
      if (docInfo && root) {
        const key = docInfo.key || e.key || e.name;
        const uri = 'command:xbasepp.openDocForKey?' + encodeURIComponent(JSON.stringify([key]));
        md.appendMarkdown(`\n[${docInfo.doc} documentation](${uri})`);
      }
    }
    item.documentation = md;
    return item;
  }

  return { provideCompletionItems, resolveCompletionItem };
}

module.exports = { createCompletionProvider, scanLocalVariables };