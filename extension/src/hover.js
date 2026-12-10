'use strict';
/**
 * hover.js — HoverProvider for Xbase++.
 *
 * Shows signature, description, parameters, return value, superclass and a
 * clickable link into the converted HTML documentation. Handles plain
 * symbols, `receiver:member` forms (built-in + user classes), user classes,
 * and preprocessor directives.
 */
const vscode = require('vscode');
const path = require('path');
const { TYPE_NAME } = require('./analyzer');

function createHoverProvider(deps) {
  const { db, classIndex, sourceIndex, modelCache, getDocsRoot } = deps;

  function docLink(entry) {
    const root = getDocsRoot && getDocsRoot();
    if (!root) return null;
    const info = db.resolveDocForEntry(entry);
    if (!info) return null;
    // command link: opens the page in the internal documentation browser
    const key = info.key || entry.key || entry.name;
    const uri = 'command:xbasepp.openDocForKey?' + encodeURIComponent(JSON.stringify([key]));
    return { uri, info };
  }

  function buildHover(entry, extraKind) {
    const md = new vscode.MarkdownString();
    // trusted: the hover contains a command link into the docs browser
    md.isTrusted = true;
    const kindLabel = extraKind || entry.kind;
    md.appendMarkdown(`**${entry.name}** — ${kindLabel}\n\n`);
    if (entry.signature) md.appendCodeblock(entry.signature, 'xbasepp');
    if (entry.description) md.appendText(entry.description + '\n\n');
    if (entry.params && entry.params.length) {
      md.appendText('**Parameters**\n');
      for (const p of entry.params) {
        const bits = [];
        if (p.type) bits.push(p.type);
        bits.push(p.optional ? 'optional' : 'required');
        const pd = entry.paramDocs ? (entry.paramDocs[p.name] || entry.paramDocs[p.raw] || '') : '';
        md.appendText(`- \`${p.name}\` (${bits.join(', ')})${pd ? ' — ' + pd : ''}\n`);
      }
      md.appendText('\n');
    }
    if (entry.returnVal) md.appendText(`**Returns:** ${entry.returnVal}\n\n`);
    if (entry.superclass) md.appendText(`**Superclass:** ${entry.superclass}\n\n`);
    if (entry.seeAlso) md.appendText(`**See also:** ${entry.seeAlso.slice(0, 200)}\n\n`);
    const link = docLink(entry);
    if (link) {
      md.appendMarkdown(`[📖 Open documentation](${link.uri}) — ${link.info.doc}`);
    } else if (db.resolveDocForEntry(entry)) {
      md.appendText('_Documentation available — set `xbasepp.docsPath` to the folder containing the converted HTML help to enable the link._');
    }
    return md;
  }

  function provideHover(document, position) {
    const lineText = document.lineAt(position.line).text;
    const charPos = position.character;

    // Preprocessor directive under the cursor?
    const dm = lineText.match(/^\s*(#[a-zA-Z]+)/);
    if (dm) {
      const start = dm[0].trimStart().length; // offset of '#'
      const hashIdx = lineText.indexOf('#');
      if (charPos >= hashIdx && charPos <= hashIdx + dm[1].length) {
        const directive = dm[1].toLowerCase();
        const desc = db.directiveDoc(directive);
        if (desc) {
          const md = new vscode.MarkdownString();
          md.appendMarkdown(`**${directive}** — preprocessor directive\n\n${desc}`);
          return new vscode.Hover(md);
        }
      }
    }

    const wordRange = document.getWordRangeAtPosition(position, /[A-Za-z_]\w*/);
    if (!wordRange) return null;
    const word = document.getText(wordRange);
    if (!word) return null;

    // member context: char before the word is ':'
    const textBefore = lineText.slice(0, wordRange.start.character);
    if (/:\s*$/.test(textBefore)) {
      const recvRange = document.getWordRangeAtPosition(
        new vscode.Position(wordRange.start.line, Math.max(0, wordRange.start.character - 1)),
        /[A-Za-z_]\w*/
      );
      if (recvRange) {
        const recv = document.getText(recvRange);
        let entry = null;
        let clsName = null;
        if (db.getClass(recv)) {
          entry = db.getMember(recv, word);
          clsName = recv;
        }
        if (!entry && classIndex) {
          const resolved = classIndex.resolveReceiver(recv);
          if (resolved) {
            clsName = resolved;
            const m = classIndex.getMember(resolved, word);
            if (m) {
              entry = {
                name: word,
                kind: m.kind,
                signature: `${resolved}:${word}( … )`,
                description: `${m.kind === 'method' ? 'Method' : 'Member variable'} of user-defined class **${resolved}**${m.visibility && m.visibility !== 'EXPORTED' ? ' (' + m.visibility.toLowerCase() + ' visibility)' : ''}.`,
                params: [],
              };
            }
          }
        }
        if (entry) return new vscode.Hover(buildHover(entry));
        // unknown member: fall through to global lookup below
      }
    }

    // global symbol
    let entry = db.getFunction(word);
    if (entry) return new vscode.Hover(buildHover(entry));

    // built-in class
    const cls = db.getClass(word);
    if (cls) {
      const md = new vscode.MarkdownString();
      md.appendMarkdown(`**${cls.name}** — class\n\n`);
      if (cls.description) md.appendText(cls.description + '\n\n');
      if (cls.superclass) md.appendText(`**Superclass:** ${cls.superclass}\n\n`);
      const memberNames = Object.keys(cls.members || {});
      if (memberNames.length) {
        md.appendText(`**Members (${memberNames.length}):** ${memberNames.slice(0, 20).join(', ')}${memberNames.length > 20 ? ', …' : ''}\n\n`);
      }
      const link = docLink({ name: word, key: word });
      if (link) md.appendMarkdown(`[📖 Open documentation](${link.uri}) — ${link.info.doc}`);
      return new vscode.Hover(md);
    }

    // user class
    if (classIndex) {
      let ucls = classIndex.getClassInfo(word);
      if (!ucls) {
        // bare variable bound to a user class (oCur := Foo():new())
        const resolved = classIndex.resolveReceiver(word);
        if (resolved && resolved !== word) ucls = classIndex.getClassInfo(resolved);
        if (ucls) {
          const md = new vscode.MarkdownString();
          md.appendMarkdown(`**${word}** — variable of user class **${ucls.name}**\n\n`);
          const names = [...ucls.members.values()].map((m) => `${m.name} (${m.kind})`);
          if (names.length) {
            md.appendText(`**Members (${names.length}):** ${names.slice(0, 25).join(', ')}${names.length > 25 ? ', …' : ''}\n\n`);
          }
          return new vscode.Hover(md);
        }
      }
      if (ucls) {
        const md = new vscode.MarkdownString();
        md.appendMarkdown(`**${ucls.name}** — user-defined class\n\n`);
        if (ucls.superclass) md.appendText(`**Superclass:** ${ucls.superclass}\n\n`);
        const names = [...ucls.members.values()].map((m) => `${m.name} (${m.kind})`);
        if (names.length) {
          md.appendText(`**Members (${names.length}):** ${names.slice(0, 25).join(', ')}${names.length > 25 ? ', …' : ''}\n\n`);
        }
        md.appendText(`_Declared in: ${ucls.file ? ucls.file.split(/[\\/]/).pop() : 'workspace'}_`);
        return new vscode.Hover(md);
      }
    }

    // --- semantic analysis: variables, #define constants, user functions ---
    try {
      const model = modelCache.get(document);
      const wordL = word.toLowerCase();

      // variables: type by convention + inferred type + declaration scope
      const vrec = model.variables.get(wordL);
      if (vrec && vrec.decls.length) {
        const md = new vscode.MarkdownString();
        const d0 = vrec.decls[0];
        const scope = d0.frameKind === 'func' ? `local to function **${d0.frameName}**`
          : d0.frameKind === 'block' ? 'local to a code block'
          : d0.frameKind === 'class' ? `class-scope member context of **${d0.frameName}**`
          : 'file level (PUBLIC)';
        md.appendMarkdown(`**${vrec.name}** — variable\n\n`);
        const prefixType = { n: 'N', c: 'C', d: 'D', l: 'L', a: 'A', o: 'O', m: 'M', b: 'B' }[vrec.name.charAt(0).toLowerCase()];
        if (prefixType) md.appendText(`Type by naming convention: **${TYPE_NAME[prefixType]}**\n\n`);
        const inf = model.inferred.get(wordL);
        if (inf) md.appendText(`Inferred type: **${TYPE_NAME[inf.type] || inf.type}** (line ${inf.line + 1})\n\n`);
        md.appendText(`Declared ${scope} (line ${d0.pos.line + 1})\n\n`);
        let boundCls = vrec.ofClass || null;
        if (!boundCls && classIndex) boundCls = classIndex.resolveReceiver(vrec.name);
        if (boundCls) md.appendText(`Bound to user class **${boundCls}**\n\n`);
        md.appendText(`_${vrec.decls.length} declaration${vrec.decls.length === 1 ? '' : 's'}, ${vrec.uses.length} use${vrec.uses.length === 1 ? '' : 's'} in this file_`);
        return new vscode.Hover(md);
      }

      // #define constants
      for (const [l, d] of model.defines) {
        if (l === wordL) {
          const md = new vscode.MarkdownString();
          md.appendMarkdown(`**${d.name}** — #define constant\n\n`);
          md.appendText(`Defined at line ${d.pos.line + 1}. The preprocessor substitutes this constant before compilation.`);
          return new vscode.Hover(md);
        }
      }

      // user functions / procedures (this file + workspace)
      if (sourceIndex) {
        const here = model.functions.filter((f) => f.lower === wordL);
        const elsewhere = (sourceIndex.functions.get(wordL) || [])
          .filter((loc) => loc.file !== document.uri.toString());
        const all = here.concat(elsewhere);
        if (all.length) {
          const f0 = all[0];
          const params = f0.params || [];
          const md = new vscode.MarkdownString();
          const kindLabel = f0.kind === 'method' ? (f0.className ? f0.className + ' method' : 'method')
            : f0.kind === 'procedure' ? 'procedure' : 'user function';
          md.appendMarkdown(`**${f0.name}** — ${kindLabel}\n\n`);
          md.appendCodeblock(f0.name + '(' + params.map((p) => p.name).join(', ') + ')', 'xbasepp');
          if (f0.docComment) {
            // comment block preceding the declaration — escape markdown so the
            // author's text is shown verbatim inside a quote block
            md.appendMarkdown('\n**Documentation**\n\n');
            md.appendMarkdown(f0.docComment.split('\n')
              .map((l) => '> ' + l.replace(/([\\*_[\]`#])/g, '\\$1'))
              .join('\n') + '\n');
          }
          if (params.length) {
            md.appendText('**Parameters**\n');
            for (const p of params) md.appendText(`- \`${p.name}\`\n`);
            md.appendText('\n');
          }
          if (all.length > 1) {
            md.appendText(`_${all.length} definitions in the workspace_`);
          } else {
            const line = f0.namePos ? f0.namePos.line : (f0.line != null ? f0.line : 0);
            md.appendText(`_Defined at line ${line + 1}_`);
          }
          return new vscode.Hover(md);
        }
      }
    } catch (e) { /* ignore — hover is best effort */ }

    return null;
  }

  return { provideHover };
}

module.exports = { createHoverProvider };