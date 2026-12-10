---
name: xbasepp
description: Xbase++ (Alaska Software) language and ecosystem support — writing, reviewing, debugging, and migrating .prg source. Use when asked to "write Xbase++ code", "fix/debug a .prg file", "Xbase++ class or method", "Xbp* GUI control", "DatabaseEngine/DBE", "SQLExpress", "VIO @...SAY/GET", "preprocessor #command/#xcommand", "migrate from Clipper/dBase/FoxPro", or when working with Xbase++ source files in this workspace.
metadata:
  author: conversion-project
  version: "1.0"
---

# Xbase++ Development

Xbase++ 2.0 (Alaska Software) is a native 32-bit compiler for the xBase language
(dBase/Clipper lineage) on Windows. Programs compile to native code and run as
character-mode (VIO, `@ ... SAY/GET`) or GUI (`Xbp*` class library) applications.
It adds full OOP (classes, messages, code blocks, reflection), a modular
DatabaseEngine (DBE) architecture, threading, and ActiveX/COM support.

## Reference material in this workspace

Always prefer looking symbols up over guessing. Resources, in order of preference:

1. **`extension/data/language.json`** — machine-readable catalog of 3,820 symbols:
   1,567 functions, 149 commands, 7 VIO constructs, 1,456 methods, 641 properties,
   194 built-in classes. Each entry has `kind`, `signature`, `params`,
   `description`, `returns`, `docs` (HTML page key). Query with node:
   ```js
   const db = require('./extension/data/language.json');
   db.entries['DbUseArea'];                  // function/command/VIO entry
   db.classes['XbpDialog'].members;          // member name => entries key
   db.entries['XbpDialog:create'];           // the actual member entry
   ```
   Member keys under `classes[Name].members` are camelCase/lowercase as
   extracted (`create`, `alwaysOnTop`); their values are keys into `entries`
   (e.g. `'XbpDialog:create'`). If a lookup misses, try case variants.
2. **`text/*.md`** — full help-set manuals converted to Markdown (grep-able):
   `xpplang20.md` (language reference), `xppguide20.md` (programming guide),
   `odbc20.md`, `ads20.md` (ADSDBE), `pg20.md`, `SQLXpp.md` (SQLExpress),
   `asinet20.md` (Internet/sockets), `waa20.md`, `cxp20.md`, `xml20.md`,
   `hrf20.md` (DOM), `spc20.md` (C-API), `xbt20.md` (XbToolsIII), `workbench20.md`.
3. **`html/<docset>/**`** — original converted HTML help (`xpplang20/xppfcref/`
   functions, `xpplang20/xppcref/` classes with `$` member separator).
4. **`Xbase++.md`** (root) and **`references/Xbase++.md`** (this skill) — overview
   of the whole product: tools, deployment, libraries, Clipper migration.
5. **`extension/tools/validate.js` / `smokeTest.js`** — example of how to query
   the catalog if you need more complex lookups.

For Advantage Database Server specifics (tables, ACE API, SQL engine), use the
**advantage-db** skill.

## Language quick reference

### Structure and syntax
- Source files: `.prg` (and `.ch` includes). Preprocessed, then natively compiled.
- Programs are functions (`FUNCTION name()` — returns a value) and procedures
  (`PROCEDURE name()` — does not), plus statements and declarations.
- Comments: `/* ... */`, `*` at line start, `//`. Legacy `NOTE` and `&&` still work.
- Trailing `;` is a line-continuation character.
- Type-prefix naming convention (follow it): `nRow`, `cName`, `dDate`, `lFlag`,
  `oObject`, `aArray`, `mMemo`, `bBlock`, `uNil`.
- Data types: Character, Numeric, Logical, Date, Memo, Array, Code block, Object,
  NIL. Arrays use `{ }` literals and `expr[subscript]`; code blocks `{ || ... }`.
  Arrays/blocks/objects/NIL are **not** storable in DBF files.
- Operators: assignment `:=`, increment/decrement (`++`/`--`), math, comparison,
  logical (`.AND.` `.OR.` `.NOT.` `.EQ.` etc.), alias reference `alias->field`,
  pass-by-reference `@`, macro expansion `&var`, message send `:`.
- **DO CASE / ENDCASE** is the multi-way branch (xBase style). There is no
  `SWITCH` statement like Clipper's ` SWITCH...CASE...ENDSWITCH` — don't use it.

### OOP essentials
```xbase
CLASS Cursor
   EXPORTED:                // also PROTECTED: and HIDDEN: sections
   VAR    nRow, nCol
   METHOD Show, Hide
ENDCLASS

METHOD Cursor:Show()
   SELF:oOwner:Refresh()    // SELF = current object, SUPER = parent impl
RETURN SELF

LOCAL oCur
oCur := Cursor():new()      // class function call returns class object;
                            // :new() creates instance, :init() initializes
oCur:Show()                 // message send = method call / member access
```
- `CLASS` generates a class function; calling it (`Cursor()`) returns the class
  object carrying `:new()` and `:className()`.
- Subclasses inherit and override; `SUPER` chains to the parent.
- Dynamic classes and DataObjects exist for runtime-defined shapes; reflection
  (`:className()`, etc.) is supported.
- The entire standard library is object-oriented (`Xbp*` classes).

### Preprocessor (core language feature)
- **Every classic command is a preprocessor macro.** `USE Address ALIAS Adr`
  expands to function calls (`DbUseArea()`, `DbSetIndex()`, ...) defined in
  `STD.CH`. Both styles are valid; new code often uses the function style.
- Directives: `#define`, `#ifdef`/`#ifndef`/`#endif`, `#command`/`#xcommand`
  (user-defined commands), `#translate`/`#xtranslate`, `#pragma`, `#region`/
  `#endregion`, `#include`, `#undef`, `#stdout`.
- `#xcommand`/`#xtranslate` are the modern forms (better tokenization).

## Database access

- No RDDs: Xbase++ uses **DatabaseEngines (DBEs)** — modular component engines
  (DATA/ORDER/RELATION/DICTIONARY). `DbeList()` (not `RddList()`) lists loaded
  engines; `DbeInfo()` the current one.
- `USE file [ALIAS a] [INDEX i1, i2] [NEW] [SHARED] [READONLY]` / `DbUseArea()`
  opens a file and creates a database object (DBO) in a work area.
- Included engines: **DBFCDX/NTX family** (dBase/FoxPro/Clipper DBF+NTX/CDX/MDX),
  **ADSDBE** (Advantage Database Server — see advantage-db skill), **PGDBE**
  (PostgreSQL, hybrid DBF-style + SQL pass-through), **ODBCDBE** (any ODBC driver).
- **SQLExpress** class library on top of ODBCDBE: `SQLConnection` (must exist
  first), `SQLStatement`, `SQLSelect`, `SQLDataSet` (scrollable client-side
  cursors), `SQLColumn`, `SQLValue`, `SQLError`, plus `SqlListTables` etc.
  catalog classes. Docs: `text/SQLXpp.md`.
- Introspection: `DbInfo()`, `FieldInfo()`, `DbeInfo()`.
- Error handling: error objects + handlers; default handler `ERRORSYS.PRG` logs
  to `XPPERROR.LOG`; defensive style = check return values.

## UI development

- **VIO (character mode)**: `@ row, col SAY`, `@ ... GET`, `@ ... BOX`,
  `@ ... CLEAR`, `@ ... TO`, `@ ... PROMPT`, `ACCEPT`, `AChoice()`, `APPBROWSE`.
- **GUI**: `Xbp*` class library — `XbpWindow`, `XbpDialog`, `XbpBrowse`,
  `XbpListBox`, `XbpComboBox`, `XbpCheckBox`, `XbpRadioButton`, `XbpTreeView`,
  `XbpMLE`, `XbpHtmlViewer`, `XbpMenuBar`/`XbpMenu`/`XbpToolBar`,
  `XbpFileDialog`, `XbpFontDialog`, `XbpClipBoard`, `XbpActiveXControl`.
  Parent/child composition; every control is `Xbp<Name>:create(oParent)` …
  `:destroy()`.
- Presentation spaces (`XbpCrt:presSpace()`, `Xbp:lockPS()`, `XbpPresSpace`)
  abstract screen/printer/file output; GRA engine for 2D graphics.
- FormDesigner (`XPPFD.EXE`) generates Xbase++ source for forms.

## Toolchain

| Task | Tool |
|---|---|
| Compile | `XPP.EXE` (native 32-bit compiler) |
| IDE | Workbench (`XWB`), project files `.xpj` |
| Debug | `XPPDBG.EXE` |
| Build projects | `PBUILD.EXE` |
| Link | `ALINK.EXE` |
| Resources | `ARC.EXE`; COM headers: `TLB2CH.EXE` |
| GUI forms | `XPPFD.EXE` |

This workspace also contains a VS Code extension (`extension/`) with Xbase++
syntax highlighting, completion, signature help, and hover built from these
docs — data files there (`extension/data/*.json`) are the fastest lookup.

## Deployment rules

- Deploy EXE (+ runtime DLLs from `xpp20\runtime`) **in the application's own
  folder** — never in `system32` or other shared locations.
- The OS loader maps only used DLLs; shipping the full runtime set costs disk
  only, not memory.
- Third-party client DLLs (e.g., Advantage ACE: `ACE32.DLL`, `AXCWS32.DLL`)
  deploy next to the application binaries.

## Clipper migration notes

- Language is Clipper-based; documented differences for Clipper '87/5.x exist
  (preprocessor edge cases, reserved names).
- RDD → DBE concept mapping (`RddList()` → `DbeList()`), but DBEs differ
  substantially from RDDs.
- `XbToolsIII` (`xbt20`) reimplements CA-Tools III (strings, math, tokenizer,
  window system) for Xbase++.
- New: OOP layer, threading, ActiveX, mouse support, 32-bit Windows target.

## Common pitfalls

1. **Don't write `SWITCH`** — use `DO CASE ... CASE ... OTHERWISE ... ENDCASE`.
2. Commands are macros — `HELP`/`TYPE`-style one-letter commands and option
   parsing can surprise; function-call style (`DbUseArea()`) is unambiguous.
3. Date literals: there is no date literal syntax — use `CTOD()`/`DATE()`.
4. Arrays, code blocks, objects, NIL cannot go into DBF fields.
5. `:new()` must be called on the **class object** (`Cursor():new()`), not on an
   instance; initialization happens in `:init()`.
6. Work-area/alias references use `->` (`adr->name`); field variables bind to
   the open work area and disappear when it closes.
7. Code blocks are `{ || ... }` (parameterless) or `{ |a, b| ... }`; they close
   over local variables — beware capturing loop variables.
8. Macro expansion `&var` happens at preprocessing time; avoid where a plain
   expression works.
9. Threading: use `Thread` objects; synchronize shared state; UI updates belong
   on the main thread.
10. Runtime DLL version conflicts: always keep runtime next to the EXE.