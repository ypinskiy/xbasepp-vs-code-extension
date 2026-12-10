# Xbase++ Language Support — VS Code Extension

Language support for **Xbase++** (`.prg` / `.ch` files), built entirely from the
converted Xbase++ help set (`text/*.md` and `html/**` in this repository). No compiler
and no npm dependencies are required — the extension folder can be copied or zipped
as-is.

## Features

### Required features

1. **Syntax highlighting** — generated TextMate grammar covering:
   - all comment forms: `/* … */`, `//`, `&&`, line-leading `*`, `NOTE`
   - strings (with `""`/`''` doubling), numbers, logicals (`.T. .F. .NULL.`)
   - operators (`:=`, `->`, `==`, `.AND. .OR. .NOT.`, …)
   - 132 xBase commands (incl. multi-word ones like `APPEND FROM`), control keywords,
     `@ … SAY/GET/BOX/PROMPT` VIO constructs
   - preprocessor directives (`#define #include #command #xcommand #translate …`)
   - `CLASS … ENDCLASS`, `EXPORTED:/PROTECTED:/HIDDEN:` sections, `VAR`/`METHOD`
     declarations, `FUNCTION`/`PROCEDURE` declarations
   - object message syntax (`oVar:method`), function calls, code blocks `{|a,b| …}`,
     macro expansion `&var`
2. **Function completion** — ~1,570 functions, ~150 commands, 7 VIO constructs, class
   functions, plus library functions (Internet/WAA/CXP/C-API/ODBC/ADSDBE/PGDBE/XML/
   XbToolsIII/HRF/SQLExpress ≈ 3,800 symbols total). Function items insert with
   parameter tab stops.
3. **Param hinting** — signature help on `(` and `,`, including multi-line calls,
   optional parameters (`[<x>]`), union parameters (`<cDBE>|<oSession>`), return
   values, and per-parameter documentation. Works for global functions, built-in class
   methods (`XbpDialog:create(`), and user-class methods (`oCur:Show(`).
4. **Hover** — signature, description, parameter list with types/optionality, return
   value, superclass, *See also*, and a clickable **Open documentation** link that opens
   the page in the internal documentation browser (see below).
5. **Snippets** — 20 snippets: `class`, `method`, `function`, `procedure`, `if`, `ife`,
   `dowhile`, `for`, `scan`, `docase`, `#command`, `#xcommand`, `#translate`,
   `#xtranslate`, `#define`, `#ifdef`, `#region`, `@say`, `@get`, `//hdr`.
6. **User-class completion** — a lightweight workspace index parses
   `CLASS … ENDCLASS` blocks (methods, `VAR` members, visibility), `METHOD Class:Name()`
   implementations, and `oVar := Foo():new()` bindings. After `oVar:` you get members of
   the resolved class; hovering `oVar` shows its class. Re-indexes on save and via
   command.
7. **Preprocessor directives** — grammar highlighting, completion (triggered by `#`),
   hover descriptions, and `#region`/`#ifdef` folding. The semantic analyzer also
   understands them: `#define` constants are tracked (hover shows the definition, no
   false "undefined variable" errors), `#ifdef`/`#ifndef` branches are evaluated
   (dead branches are not analyzed), `#command`/`#xcommand`/`#translate` definitions
   register user commands whose invocations are skipped during analysis — and are
   offered as completion items (the command's syntax is inserted as a tab-stop
   snippet; resolving shows the full pattern and its `=>` expansion), and
   `#include` targets become clickable links.
8. **Documentation links** — every symbol is mapped to its HTML reference page
   (`data/docs.json`, 4,953 keys). Hover/completion links and the command palette command
   *Xbase++: Open Documentation for a Symbol* open the page in the **internal
   documentation browser** (webview panel) — not as raw HTML in an editor.
9. **Semantic diagnostics** — a lightweight Xbase++ parser/analyzer (no compiler
   needed) publishes error squiggles for:
   - **undefined variables** — never declared or assigned in the scope chain
   - **out-of-scope variables** — a variable that is `LOCAL` to another function
     (the message names the function and line)
   - **use-before-declaration** — used above its `LOCAL`/assignment in the same scope
   - **type mismatches** — assigning a `Numeric` to an `n`-prefixed variable, etc.,
     based on inferred value types (literals, `Class():new()`, ~35 common library
     return types) vs. the `n/c/d/l/a/o/m/b` naming convention
   - **unknown function calls** (off by default — dynamic dispatch makes it noisy)
   - **unused symbols** — `LOCAL`/`PARAMETER`/`STATIC` variables and `#define`
     constants that are declared but never read; workspace-wide references are
     honored, so a symbol only used in another file is not flagged
     (`xbasepp.diagnostics.unusedSymbols`)
   - **uncalled user functions** (off by default — dynamic dispatch such as macro
     calls and `DO <name>` by name makes this noisy;
     `xbasepp.diagnostics.unusedFunctions`)

   The analyzer is deliberately biased against false positives: any `x := value`
   counts as a declaration, `FOR` loop variables and `… TO var` targets are
   auto-declared, `alias->field` references are never flagged (no DBF field
   information), and statements starting with a language command (`USE`, `SET`,
   `INDEX ON`, …) or a user `#command` are skipped. Each category can be toggled
   via settings.
10. **Go-to-definition** — F12 on a function/procedure/method jumps to its
    definition in this file or anywhere in the workspace; on `oVar:member` to the
    member declaration in the user class; on `Class()` to the `CLASS` declaration;
    on a `#define` constant to its definition; on a built-in symbol to its HTML
    documentation page.
11. **Find references** — shift+F12 on a user-defined variable, function, class, or
    `#define` constant collects every declaration and reference across the whole
    workspace (a per-file semantic index powers this).
12. **Rename** — F2 renames a user-defined symbol everywhere (all case variants,
    since Xbase++ is case-insensitive): variable declarations + references + macro
    expansions, function definitions + calls, class declarations + `Class():new()`
    calls + `METHOD Class:member` implementations, and user-class members.
    Renaming built-in symbols is refused with a clear message.
13. **Type inference & scope-aware hover** — hovering a variable shows its type by
    naming convention, the inferred type (and where it came from), and its declaring
    scope ("local to function `Main`", "file level (PUBLIC)", user-class binding).
    Hovering a user function/procedure shows its parsed parameter list and the
    comment block immediately preceding its declaration (surfaced as hover
    documentation).

### Additional features

- **Internal documentation browser** — a webview panel that renders the converted HTML
  help with a toolbar (◀ back, ▶ forward, ⌂ home, ↗ open in external browser, page
  title/path). Relative css/js/img links, in-page anchors, and the help pages'
  `javascript:goTo()` links all work; the panel opens beside the editor by default
  (`xbasepp.docsBrowser.column`) and can be dragged into the sidebar or any editor
  group. *Xbase++: Open Documentation Home* opens the help index.
- **Document outline** — classes with nested method/variable declarations, functions,
  procedures, method implementations, `#define` constants.
- **Code folding** — comment blocks, `CLASS…ENDCLASS`, function/procedure/method
  bodies, `#region/#endregion`, conditional-compilation blocks, and control blocks
  (`IF…ENDIF`, `DO WHILE…ENDDO`, `FOR…ENDFOR`, `SCAN…ENDSCAN`, `DO CASE…ENDCASE`,
  `TEXT…ENDTEXT`) with nesting support.
- **Block decorator** — pairs control structures with color: `IF/ENDIF`,
  `FOR…NEXT`, `DO WHILE…ENDDO`, `SCAN…ENDSCAN`, `DO CASE…ENDCASE`,
  `BEGIN SEQUENCE…ENDSEQUENCE`, `CLASS…ENDCLASS`, `TEXT…ENDTEXT` and
  `#region…#endregion` each get a color by nesting depth (10-color palette);
  matched extents are drawn in the overview ruler and an optional thin gutter
  line runs down every line of the block. Hovering a block keyword shows its
  partner line. Toggle via `xbasepp.decorator.enabled` /
  `xbasepp.decorator.gutterLines`.
- **Semantic tokens** — projects the analyzer's declaration model onto the editor
  so themes can distinguish what the TextMate grammar cannot: `PARAMETER` and
  code-block parameters render as `parameter`, `STATIC` variables get a `static`
  modifier, and every declaration site gets a `declaration` modifier.
- **Code formatter** — Document Format (Shift+Alt+F) re-indents source using the
  analyzer's block/function model: function/procedure/method bodies,
  `CLASS…ENDCLASS`, `IF/ELSE/ENDIF`, `BEGIN SEQUENCE`, loops, `DO CASE`/`SWITCH`
  and class member sections; `;` continuations are handled and `TEXT…ENDTEXT`
  content is never touched (lines are only re-indented — never joined, split or
  reordered). Optionally normalizes `.NOT.` vs `!` and the line-comment style
  (`*`, `//`, `&&`, `NOTE`). Every aspect is toggleable under
  `xbasepp.formatter.*`; *Xbase++: Configure Code Style (Formatter)* opens a
  webview (checkboxes + radio groups) that writes those settings and takes effect
  on the next format.
- **Clickable `#include` links** — `#include "STD.CH"` targets open the file.
- **Build task** — task type `xpp` compiles the active file with the configured
  compiler (`xbasepp.compilerPath`, default `XPP.EXE`; extra args via
  `xbasepp.compilerArgs`). No error-pattern parsing (that would need compiler
  internals).
- **Local + workspace variable completion** — `LOCAL/PUBLIC/PRIVATE/STATIC/PARAMETER/FIELD`
  declarations and `:=` assignments in the current file, plus variables, functions
  (with parameter snippets), and `#define` constants indexed from the whole workspace.
- **Keyword completion** — 3,800 filtered entries from the CHW keyword index (low
  priority, only while typing).
- **`Xbase++: Show Language Database Statistics`** — sanity check of loaded data.
- **Language configuration** — brackets, auto-closing pairs (incl. `{| |}`), comment
  toggling (`//`, `/* */`), indentation rules for `IF/ELSE/ENDIF`, `DO CASE`, loops,
  `CLASS`, `#region`, etc.

### Limitations (by design — no Xbase++ compiler available)

- The analyzer is heuristic, not compiler-grade:
  - Type inference covers literals, `Class():new()`, comparison operators, and ~35
    common library return types — not arbitrary expressions.
  - Type mismatches use the `n/c/d/l/a/o/m/b` naming convention; code that breaks
    the convention (e.g. `x := 1`) is not checked.
  - `#ifdef` branches with unknown symbols are parsed (best effort); `#if`
    constant expressions are not evaluated.
  - Statement-level command syntax (`USE`, `SET`, `INDEX ON`, user `#command`s)
    is skipped, so variables inside those statements are not checked.
  - Table fields (`alias->field`) cannot be verified — no DBF field information.
- User-class parsing is regex-based: unusual formatting (e.g., `CLASS` inside strings)
  can produce false entries; re-index after large edits.
- Character-literal `[...]` syntax is not distinguished from array indexing.
- The formatter only edits leading whitespace and the selected operator/comment
  tokens — it never re-wraps or reflows code, and `TEXT…ENDTEXT` bodies are left
  untouched.

## Settings

| Setting | Default | Description |
|---|---|---|
| `xbasepp.docsPath` | *(auto)* | Folder containing the converted HTML help dirs (`xpplang20/`, …). Auto-detects `<workspace>/html`, then an `html/` folder bundled inside the extension. |
| `xbasepp.docsBrowser.column` | `beside` | Editor column for the documentation browser: `beside` (next to the code; drag it anywhere, incl. the sidebar) or `current`. |
| `xbasepp.classIndex.enabled` | `true` | Enable workspace user-class indexing. |
| `xbasepp.classIndex.fileGlob` | `**/*.prg` | Files scanned for class declarations. |
| `xbasepp.classIndex.maxFiles` | `3000` | Safety cap on scanned files. |
| `xbasepp.diagnostics.enabled` | `true` | Master switch for semantic diagnostics (squiggles). |
| `xbasepp.diagnostics.variables` | `true` | Undefined + out-of-scope + use-before-declaration checks. |
| `xbasepp.diagnostics.typeMismatch` | `true` | Prefix-convention type mismatch warnings. |
| `xbasepp.diagnostics.unknownFunctions` | `false` | Warn on calls outside the catalog/workspace index. |
| `xbasepp.diagnostics.unusedSymbols` | `true` | Flag variables, parameters and `#define` constants that are declared but never used (workspace-wide references are taken into account). |
| `xbasepp.diagnostics.unusedFunctions` | `false` | Hint on user functions/procedures that are never called. Off by default: dynamic dispatch makes this noisy. |
| `xbasepp.semanticIndex.enabled` | `true` | Workspace semantic index (powers go-to-def/references/rename/workspace completion). |
| `xbasepp.semanticIndex.fileGlob` | `**/*.{prg,ch}` | Files scanned by the semantic index. |
| `xbasepp.semanticIndex.maxFiles` | `3000` | Safety cap on scanned files. |
| `xbasepp.decorator.enabled` | `true` | Color matched control-structure blocks and show their extent in the overview ruler. |
| `xbasepp.decorator.gutterLines` | `true` | Draw a thin colored gutter line down every line of a decorated block. |
| `xbasepp.formatter.indent.funcBody` | `true` | Indent FUNCTION/PROCEDURE/METHOD bodies and CLASS…ENDCLASS blocks. |
| `xbasepp.formatter.indent.logical` | `true` | Indent IF/ELSE/ENDIF, BEGIN SEQUENCE/RECOVER/ENDSEQUENCE and #region blocks. |
| `xbasepp.formatter.indent.cycle` | `true` | Indent FOR…NEXT, DO WHILE…ENDDO and SCAN…ENDSCAN loops. |
| `xbasepp.formatter.indent.switch` | `true` | Indent DO CASE / SWITCH structures. |
| `xbasepp.formatter.indent.case` | `true` | Indent the bodies inside each CASE/OTHERWISE one level deeper (requires DO CASE/SWITCH indentation). |
| `xbasepp.formatter.indent.variables` | `true` | Indent member declarations inside CLASS EXPORTED:/PROTECTED:/HIDDEN: sections. |
| `xbasepp.formatter.replaceNot` | `"ignore"` | Normalize the logical NOT: `"use .NOT."` rewrites `!`, `"use !"` rewrites `.NOT.`. |
| `xbasepp.formatter.commentStyle` | `"ignore"` | Normalize line-leading comments to `"use //"`, `"use &&"` or `"use *"`; `/* … */` is never touched. |
| `xbasepp.compilerPath` | `XPP.EXE` | Compiler used by the `xpp` task type. |
| `xbasepp.compilerArgs` | `[]` | Extra compiler arguments. |

## Installation

**From this folder (development):** open the `extension` folder in VS Code and press
`F5` (Extension Development Host), or run *Install Extension* from the `…` menu in the
extensions view with the folder selected.

**As VSIX:** `npm i -g @vscode/vsce && cd extension && vsce package`
(no dependencies are required for packaging).

**Bundling the documentation with the extension:** the extension looks for an
`html/` folder inside its own install directory as a last-resort docs source
(order: `xbasepp.docsPath` → `<workspace folder>/html` → `<extension dir>/html`).
To make a fully self-contained VSIX, copy the converted help tree into the
extension before packaging:

```
cp -r <project>/html extension/html      # ~105 MB — VSIX will be large
vsce package
```

The installed extension directory is read-only at runtime, which is fine — the
docs are only read, never written. If you bundle the docs, consider adding a
`.vscodeignore` with `tools/**` and `src/**/*.map` to keep the package lean;
`data/`, `syntaxes/`, `snippets/`, and `html/` must stay included.

## Regenerating the data

The data files are generated from the converted help set. After changing `text/` or
`html/`, run:

```
cd extension
node tools/extract.js all     # data/language.json, docs.json, keywords.json
node tools/buildGrammar.js    # syntaxes/xbasepp.json
node tools/validate.js        # sanity checks
node tools/smokeTest.js       # provider smoke tests (stubbed vscode API)
npm test                      # smokeTest.js + activateSim.js (activation/wiring)
```

## File layout

```
extension/
├── package.json               manifest (language, grammar, snippets, commands, config, tasks)
├── language-configuration.json
├── syntaxes/xbasepp.json      generated TextMate grammar
├── snippets/xbasepp.json      20 snippets
├── data/
│   ├── language.json          3,820 symbols, 194 built-in classes
│   ├── docs.json              4,953 doc-page keys
│   └── keywords.json          3,804 keywords, 20 directives
├── src/
│   ├── extension.js           activation & wiring
│   ├── database.js            data loading/indexing
│   ├── tokenizer.js           Xbase++ lexer (strings, comments, preprocessor,
│   │                          multi-line #command bodies, statement grouping)
│   ├── analyzer.js            semantic analyzer (scopes, declarations, references,
│   │                          #define tracking, type inference, diagnostics)
│   ├── modelCache.js          per-document analyzer model cache
│   ├── sourceIndex.js         workspace-wide semantic index (def/ref/rename lookups)
│   ├── classIndex.js          user-class workspace parser
│   ├── diagnostics.js         DiagnosticCollection publisher
│   ├── completion.js          CompletionItemProvider
│   ├── signature.js           SignatureHelpProvider
│   ├── hover.js               HoverProvider (+ doc links → docs browser)
│   ├── definition.js          DefinitionProvider (file + workspace + docs)
│   ├── references.js          ReferenceProvider
│   ├── rename.js              RenameProvider
│   ├── docsBrowser.js         webview documentation browser (toolbar, history)
│   ├── symbols.js             DocumentSymbolProvider
│   ├── folding.js             FoldingRangeProvider
│   ├── includeLinks.js        DocumentLinkProvider (#include)
│   ├── semanticTokens.js      SemanticTokensProvider (declaration kinds + modifiers)
│   ├── decorator.js           block decorator (colored control-structure pairing)
│   ├── formatter.js           DocumentFormattingEditProvider
│   ├── styleConfigurator.js   formatter settings webview (configureFormatter)
│   ├── taskProvider.js        xpp build tasks
│   └── commands.js            openDocumentation / openDocForKey / openDocHome / stats / reindex
├── assets/decorator/          10 SVGs — one gutter/overview color per nesting depth
└── tools/
    ├── extract.js             md+html → data files
    ├── buildGrammar.js        data → TextMate grammar
    ├── validate.js            static validation
    ├── smokeTest.js           runtime smoke tests (stubbed vscode API)
    ├── activateSim.js         activate() wiring simulation (run by `npm test`)
    ├── activationCheck.js     activate() simulation against a stubbed vscode API
    └── e2eCheck.js            end-to-end semantic feature probe
```