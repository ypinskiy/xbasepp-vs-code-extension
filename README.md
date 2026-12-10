# xbasepp-vs-code-extension

A VS Code extension for the **Xbase++** language (`.prg` / `.ch` files), together
with the converted Xbase++ / Advantage Database Server help set it is generated
from, and the AI-agent skills built from the same sources.

The extension provides syntax highlighting, completion (including completion from
user `#command`/`#translate` definitions), signature help, hover documentation
(including the comment block preceding a function), semantic diagnostics with
unused-symbol detection, go-to-definition, find-all-references, rename, a code
formatter with a settings configurator, semantic tokens, colored control-block
decorations, folding, document outline, snippets, user-class workspace indexing,
an `xpp` build task, and an internal documentation browser that renders the
converted HTML help. Everything is driven by data extracted from the help set —
no Xbase++ compiler and no npm dependencies are required.

The full feature list, all 26 settings, installation, and data-regeneration
instructions live in **[extension/README.md](extension/README.md)**.

## Repository structure

```
.
├── extension/                  The VS Code extension — self-contained, copy/zip as-is
│   ├── package.json            manifest: language, grammar, snippets, 6 commands,
│   │                           26 settings, xpp task type
│   ├── language-configuration.json
│   ├── src/                    24 modules (extension.js wires them all):
│   │                           tokenizer/analyzer (the semantic core), completion,
│   │                           hover, signature, definition, references, rename,
│   │                           diagnostics, formatter, styleConfigurator, decorator,
│   │                           semanticTokens, symbols, folding, includeLinks,
│   │                           docsBrowser, classIndex, sourceIndex, modelCache, …
│   ├── data/                   generated databases (see pipeline below):
│   │                           language.json (3,820 symbols, 194 classes),
│   │                           docs.json (4,953 doc-page keys),
│   │                           keywords.json (3,804 keywords, 20 directives)
│   ├── syntaxes/               generated TextMate grammar (xbasepp.json)
│   ├── snippets/               20 code snippets
│   ├── assets/decorator/       10 SVGs — the block decorator color palette
│   ├── tools/                  extract.js, buildGrammar.js, validate.js,
│   │                           smokeTest.js, activateSim.js, e2eCheck.js, …
│   └── README.md               extension docs: features, settings, install, regen
│
├── text/                       Xbase++ help volumes converted to Markdown (21 files,
│                               e.g. xpplang20.md, advantage.md, chg20.md, ot4xb.md).
│                               Source material for the extension's data extraction.
│
├── html/                       The same help set converted to HTML — one directory per
│                               volume (xpplang20/, advantage/, SQLXpp/, ads20/,
│                               asinet20/, xppcref/, …). Two roles: source for the
│                               symbol→doc-page map, and the runtime documentation
│                               rendered by the extension's documentation browser.
│
├── skills/                     AI-agent skills (SKILL.md + references/ each):
│   ├── xbasepp/                Xbase++ language & ecosystem skill — writing,
│   │                           reviewing, debugging and migrating .prg source
│   └── advantage-db/           Advantage Database Server skill
│
├── Xbase++.md                  Xbase++ overview — source document for the xbasepp
│                               skill (copied into skills/xbasepp/references/)
├── AdvantageDB.md              Advantage Database Server overview — source document
│                               for the advantage-db skill
├── LICENSE                     MIT License (c) 2026 Yevgeniy Pinskiy
└── .gitattributes              LF normalization
```

## How the pieces fit together

```
text/*.md ──┬──► extension/tools/extract.js ──► extension/data/*.json ──► extension providers
html/**  ───┘         (npm run extract)             (bundled at runtime)
```

1. **`text/*.md` → `data/language.json`** — the twelve library reference volumes
   (`xpplang20`, `asinet20`, `waa20`, `cxp20`, `spc20`, `odbc20`, `SQLXpp`,
   `ads20`, `pg20`, `xml20`, `xbt20`, `hrf20`) are parsed into the symbol database:
   functions, commands, class members, properties and their signatures/descriptions.
2. **`html/**` → `data/docs.json`** — the HTML help pages (13 reference volumes) are
   scanned into a symbol → documentation-page map. This powers the clickable
   documentation links in hover/completion and the internal documentation browser.
3. **`html/*/chw-keyword-index.html` → `data/keywords.json`** — the CHW keyword
   indexes are harvested for keyword completion and the preprocessor-directive list.
4. **`html/` at runtime** — when this repository is opened as a workspace, the
   extension auto-detects `<workspace>/html` as its documentation root (falling back
   to `xbasepp.docsPath` or an `html/` folder bundled inside the extension — see the
   extension README for packaging a self-contained VSIX).

The generated data files are committed, so normal extension development needs no
extraction step. After changing `text/` or `html/`, regenerate with
`node tools/extract.js all`, `node tools/buildGrammar.js`, `node tools/validate.js`
and `npm test` (details in [extension/README.md](extension/README.md)).

## Getting started

- **Use the extension:** open `extension/` in VS Code and press `F5`
  (Extension Development Host), or package a VSIX with `vsce package` —
  instructions in [extension/README.md](extension/README.md#installation).
- **Run the checks:** `cd extension && npm test` (provider smoke tests plus an
  activation/wiring simulation).

## License

MIT — see [LICENSE](LICENSE).