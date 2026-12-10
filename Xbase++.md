# Xbase++

Reference documentation for **Xbase++ 2.0** (Alaska Software), synthesized from the
official Xbase++ help set: the programming guide, language reference, tools manuals,
database-engine manuals, and library documentation. Changelog and marketing material
are omitted.

---

## 1. Overview

Xbase++ is a 32-bit native development system for the **xBase language** — the
dBase/Clipper lineage — for Windows. A source file (`.prg`) is translated by a
preprocessor and a native compiler into executable code; the resulting programs run
as 32-bit Windows applications in either:

- **character mode (VIO)** — console/text-user-interface applications using the
  classic `@ ... SAY / GET / BOX` screen-painting commands, or
- **graphics mode (GUI)** — windowed applications built on the Xbase++ class library
  (`Xbp*` classes) and the GRA graphics engine.

Beyond classic xBase, Xbase++ provides a full **object-oriented** language layer
(classes, inheritance, messages, code blocks, reflection), a modular
**DatabaseEngine** architecture for local and client/server data, built-in
**multi-threading**, **ActiveX/COM** support, and a family of bundled libraries for
Internet, web, XML, and HTML development. The toolchain includes an IDE (Workbench),
compiler, debugger, FormDesigner, project builder, linker, resource compiler, and
profiler.

Xbase++ is positioned as a migration path for Clipper developers (see section 12) and
as a front end for many database backends, including Advantage Database Server
(see `AdvantageDB.md`).

---

## 2. Language Fundamentals

### Program structure
- Source code lives in `.prg` files processed by the preprocessor and compiled to
  native code.
- Programs consist of **functions** and **procedures** (declared with `FUNCTION` and
  `PROCEDURE`; a function returns a value, a procedure does not), **statements**,
  **declarations**, and **directives**.
- **Comments**: `/* ... */` multi-line, `*` line comments, `//` inline. The historic
  `NOTE` and `&&` forms are supported only for compatibility.
- A trailing **semicolon** acts as a line-continuation character.

### Variables
- **Memory variables** hold values in memory; **field variables** are bound to columns
  of files open in work areas, with types determined by the managing DatabaseEngine.
- Naming follows the xBase convention of type-prefix identifiers (`nRow`, `cName`,
  `dDate`, `lFlag`, `oObject`, `aArray`, ...).

### Data types
| Type | Abbrev. | Note |
|---|---|---|
| Character string | C | ASCII strings |
| Numeric | N | |
| Logical | L | |
| Date | D | |
| Memo | M | field variables only |
| Array | A | not allowed in DBF files |
| Code block | B | not allowed in DBF files |
| Object | O | not allowed in DBF files |
| NIL | U | not allowed in DBF files |

Literal syntax exists for every type except Date, Memo, Object, and NIL. Arrays use
`{ ... }` literals and `expr[subscript]` access; code blocks use `{ || ... }` literals.

### Operators and special characters
Operator categories: assignment (including `:=`), increment/decrement, mathematical,
comparison, logical, and special operators, with documented precedence. Characteristic
syntax elements:

| Character | Meaning |
|---|---|
| `#` | preprocessor directive |
| `:` | **send message to object** (method call / member access) |
| `->` | alias reference (e.g., `alias->field`) |
| `@` | pass variable by reference |
| `&` | macro expansion |
| `;` | line continuation |
| `()` / `[]` / `{}` | call / array element / literal array |
| `{ || }` | literal code block |

**Code blocks** are first-class, closured pieces of code used throughout the library
(for-each evaluation via `AEval()`, callbacks, event handlers, threads).

---

## 3. Object-Oriented Programming

Xbase++ implements a mature OOP model on top of the xBase syntax.

### Classes
```xbase
CLASS Cursor
   EXPORTED:
   VAR    nRow, nCol, nShape
   METHOD Show, Hide
ENDCLASS
```
- `CLASS <name> ... ENDCLASS` makes the compiler generate a **class function**; calling
  it (e.g., `Cursor()`) returns the **class object**, which carries `:new()` and
  `:className()` plus any class-level variables/methods.
- Instances are created with `:new()` — `oCursor := Cursor():new()` — and initialized
  through the `:init()` method convention.
- **Visibility sections**: `EXPORTED:`, `PROTECTED:`, `HIDDEN:` control access to
  instance variables and methods.
- Methods are programmed like functions but declared with `METHOD`; `SELF` refers to
  the current object and `SUPER` to the inherited implementation.

### Inheritance and dynamism
- Classes derive from superclasses; subclasses inherit state and behavior and may
  override methods (`SUPER` chains to the parent implementation).
- **Dynamic classes** can be created/modified at runtime; **DataObjects** are dynamic
  objects used for loosely-structured data.
- **Reflection** is supported: objects expose their class and member information at
  runtime.

### Messages
Members are accessed with the message operator: `oObject:method(args)`,
`oObject:ivar`. The library itself is entirely object-oriented (the GUI toolkit,
database objects, threads, ActiveX wrappers are all `Xbp*`/user classes).

---

## 4. Preprocessor and Directives

The preprocessor is a core language feature, not an afterthought:

- **Commands are preprocessor macros.** Classic xBase commands such as
  `USE Address ALIAS Adr INDEX Address1, Address2` are translated into ordinary
  function-call expressions (`DbUseArea()`, `DbSetIndex()`...). All standard commands
  are defined as directives in the `STD.CH` include file.
- **User-defined commands (UDCs)**: `#command` and `#xcommand` define new command
  syntax; `#translate` / `#xtranslate` define expression translations. This lets
  programmers extend the language with domain-specific syntax.
- Other directives include `#define` (constants), `#ifdef`/`#ifndef` (conditional
  compilation), `#pragma`, `#region`, `#page`, `#undef`, and `#stdout`.
- A dedicated **PreProcessor API** (see section 11) allows tools to hook into
  preprocessor processing.

---

## 5. The DatabaseEngine (DBE) Architecture

Xbase++ has no single monolithic database driver (no replaceable RDD). Instead it uses
**DatabaseEngines**: modular collections of component objects that together provide
data services. A database is described abstractly by four components:

| Component | Responsibility |
|---|---|
| **DATA** | the data model itself (tables/structures, records, fields) |
| **ORDER** | logical sort orders based on expressions, leaving physical order intact |
| **RELATION** | links between data (analogous to SQL JOIN / network set-pointers) |
| **DICTIONARY** | metadata about the database |

Components can be assembled into compound DBEs, so the same application code can run
against different backends. A file can only be opened when a loaded DBE provides the
DATA component for its format.

### Runtime objects and introspection
- Opening a file with `USE` / `DbUseArea()` creates a **database object (DBO)** — the
  work-area instance that manages the open file and is discarded when it closes.
- Introspection functions: `DbeList()` (loaded DBEs), `DbeInfo()` (current DBE),
  `DbInfo()` (work area), `FieldInfo()` (field by ordinal position).

### Included database engines
- **Xbase engines** — DBFCDX and the DBFNTX/NTXDBE/CDXDBE/FOXDBE family for dBase/FoxPro
  DBF tables with NTX/CDX/MDX indexes (Clipper RDD equivalents; `RddList()` maps to
  `DbeList()`).
- **ADSDBE** — Alaska's engine for **Advantage Database Server**: opens Advantage
  tables (proprietary ADT and DBF formats) through the Advantage Client Engine, giving
  Xbase++ applications full client/server Advantage access. Requires the Advantage
  server plus client DLLs (`ACE32.DLL`, `AXCWS32.DLL`, ...) deployed with the
  application; installs under `C:\ALASKA\DBEW32` with include files, libraries,
  samples, and its own command/function set for ADS-specific features.
- **PGDBE** — **PostgreSQL** engine with hybrid behavior: it presents PostgreSQL data
  through the standard Xbase DBF-style DBE interface *and* passes SQL through, allowing
  flat-file Xbase++ applications to move to PostgreSQL without restructuring.
- **ODBCDBE** — the **ODBC** engine for client/server databases (any ODBC driver, e.g.
  Advantage's ODBC driver, PostgreSQL ODBC, etc.). It provides connections, SQL
  statement execution, and maps results into Xbase++ work areas, including the full
  Xbase++ database-function support over SQL backends.

### SQL programming with SQLExpress
On top of ODBCDBE, the **SQLExpress** class library offers an object-oriented SQL API:

- **Primary classes**: `SQLConnection` (manages the ODBC connection — required before
  any operation), `SQLStatement` (non-result SQL such as CREATE/INSERT/UPDATE/DELETE),
  `SQLSelect` (result-set queries, subclass of SQLStatement), `SQLDataSet` (static
  client-side cursors with forward/backward scrolling and master-detail relations),
  `SQLColumn`, `SQLValue` (type conversion between Xbase++ and ODBC types), `SQLError`.
- **Catalog query classes**: `SQLCatalogQuery` and descendants
  (`SqlListTables`, `SqlListColumns`, `SqlListPrimaryKeys`, `SqlListForeignKeys`,
  `SqlListProcedures`, `SqlListTypeInfo`, ...) for ODBC catalog metadata.
- **Functions**: `SQLErrorHandler()`, `SQLErrorLog()`; plus helpers for creating ODBC
  data sources and finding drivers. Cursor types, concurrency, and note-on-class-usage
  guidance are documented; components are redistributable.

---

## 6. User Interface Development

### Character mode (VIO)
Classic text UI: `@ ... SAY`, `@ ... GET`, `@ ... BOX`, `@ ... CLEAR`, `@ ... TO`,
`@ ... PROMPT`, plus `ACCEPT`, menus (`AChoice()`, `APPBROWSE`), and mouse support.

### Graphics mode (GUI)
- **Xbase++ class library** (`Xbp*` classes): windows (`XbpWindow`), dialogs
  (`XbpDialog`, `XbpFileDialog`, `XbpFontDialog`), controls (`XbpBrowse`, `XbpListBox`,
  `XbpComboBox`, `XbpCheckBox`, `XbpRadioButton`, `XbpTreeView`, `XbpTreeViewItem`,
  `XbpMLE` multi-line edit, `XbpHtmlViewer`), `XbpMenuBar`/`XbpMenu`/`XbpToolBar`,
  `XbpIcon`, `XbpClipBoard`, `XbpHelp`, ActiveX controls (`XbpActiveXControl`), and
  more — parent/child composition models the UI as object trees.
- **Presentation spaces** abstract the output target: the intelligent presentation
  space (`XbpCrt:presSpace()`), the high-speed locked presentation space
  (`Xbp:lockPS()`), and the complete `XbpPresSpace` — with a documented coordinate
  system and view ports, so the same drawing code targets screen, printer, or file.
- **GRA (Graphics Engine)** — 2D graphic primitives (lines, polygons, arcs, text),
  attributes (pens, brushes, fonts), graphic segments and paths, transformations,
  raster operations, and clipping.
- **Output devices**: printer (`XbpPrinter()`), metafiles (`XbpMetaFile()`), raster
  images (`XbpBitmap()`), and windows as drawing targets, with WYSIWYG screen/printer
  parity.
- **Touch input** support for GUI applications.

### FormDesigner (RAD)
`XPPFD.EXE`, the Xbase++ FormDesigner, is a graphical form designer (written entirely
in Xbase++) that lays out GUI forms and **generates Xbase++ source code** that can be
integrated into an application.

---

## 7. Error Handling

- **Error objects** carry error information; applications may handle errors
  defensively (check return values) or offensively (install error handlers).
- **Default error handling** is implemented in `ERRORSYS.PRG`, which logs errors to
  `XPPERROR.LOG`; it can be replaced by the application.
- Runtime errors (e.g., calling DBE info functions with no file open) raise catchable
  conditions rather than crashing.

---

## 8. Multi-tasking, Multi-threading, Services, ActiveX

- **Multi-tasking** — launching multiple processes from an application.
- **Multi-threading** — first-class `Thread` objects; the guide covers thread
  synchronization, animation patterns (background redraw threads driving UI
  animation), and programming techniques for safe multi-threaded programs.
- **Service applications** — build Windows services, including control
  (start/stop/pause) and implementation patterns.
- **ActiveX/COM** — act as COM client and server: creation/use of objects, event
  handling, hosting ActiveX controls (`XbpActiveXControl`), error handling for COM,
  constants/types, and the `TLB2CH.EXE` header generator for type libraries. Deployment
  and registration are documented.

---

## 9. Development Tools

| Tool | Executable | Purpose |
|---|---|---|
| **Xbase++ Workbench (XWB)** | — | IDE integrating all tools; driven by project files (`.xpj`) and source files (`.prg`); source editor, debugger integration, project/run/tools menus; highly customizable. |
| **Compiler** | `XPP.EXE` | Native 32-bit compiler with extensive option set. |
| **Debugger** | `XPPDBG.EXE` | Source-level debugger (also reachable from the Workbench). |
| **ProjectBuilder** | `PBUILD.EXE` | Builds projects from `.xpj` definitions. |
| **Alaska Linker** | `ALINK.EXE` | Linker for EXE/DLL creation. |
| **Resource Compiler** | `ARC.EXE` | Compiles Windows resources. |
| **Version information** | `XPPLOAD.EXE` | Version-resource handling. |
| **ActiveX header generator** | `TLB2CH.EXE` | Generates Xbase++ headers from COM type libraries. |
| **Profiler** | — | Application profiling. |
| **FormDesigner** | `XPPFD.EXE` | GUI form designer / code generator (section 6). |
| **Online Help** | — | Integrated HTML help for the language and tools. |

---

## 10. Internet, Web, and Data-Format Libraries

### Internet library (asinet)
- **TCP/IP sockets** — complete Windows sockets interface for inter-process
  communication (`SocketAccept()`, etc.).
- **E-mail** — POP3/SMTP exchange.
- **HTTP** client and **FTP** client functionality, plus miscellaneous network helpers.

### Web Application Adapter/Server (WAA)
An application-server development kit for web applications built on Xbase++'s
multi-threading: unlike CGI (one process launch per request), WAA keeps a scalable
server architecture. Includes configuration, a web-application overview, a sample
application ("Klondike Computer Shop"), mobile/WAP considerations, and its own
function/class reference.

### Compiled Xbase++ Pages (CXP)
Infrastructure for dynamic web sites/applications where a page mixes **HTML markup with
Xbase++ code** that contributes database-driven content. CXP pages run as **native
code** — no scripting runtime (ASP/PHP-style hosting model, but compiled). Xbase++,
FoxPro, and Visual FoxPro developers can reuse their language skills. Includes a
programming guide, technical concepts, and language/class references.

### XML Parser library
Functions to parse, navigate, and produce XML documents (`XMLDocClose()` and the
XML function family), plus a tech note on using XML for configuration files.

### HTML Reflection Framework (HRF)
An implementation of the W3C **DOM 1.0** specification as an Xbase++ class model: an
object generator parses an HTML page and reflects it as a tree of parent/child objects,
letting programs manipulate HTML documents (including dynamic content generation from
database data) at the source level. Includes a programmer's guide and full class
reference.

---

## 11. Extensibility and Interoperability

- **C-API** — functions written in C (using the `__cdecl` convention) can be linked
  into Xbase++ applications statically or as DLLs and called like Xbase++ functions;
  16-bit code is not supported; C code is debugged with a C debugger.
- **PreProcessor API** — programmatic access to preprocessor internals for tool
  builders.
- **AES Crypto extension** — cryptographic services for Xbase++ applications.
- **DLL deployment** — Xbase++ applications can be built as EXEs and DLLs; runtime
  DLLs are loaded on demand by the OS loader, so unused DLLs cost only disk space.

### Supplementary libraries
- **XbToolsIII** (`xbt20`) — a supplementary DLL set for maximum compatibility with
  CA-Tools III used by CA-Clipper developers: string manipulation, math functions, the
  classic tokenizer, a text-mode window system, and Novell NetWare functions,
  reimplemented for Xbase++.
- **eXPress++** — a third-party GUI class-library extension for Xbase++ (DC_* class
  family) documented alongside the product set.
- **OT4XB** — a third-party low-level utility library (memory/pointer helpers,
  structure-definition commands, UUID and float packing functions, Unicode dynamic
  strings).

---

## 12. Clipper Compatibility and Migration

Xbase++ is based on the Clipper language, with documented differences arising from
compiler technology and the move from DOS to 32-bit Windows:

- Preprocessor/compiler behavior differences in edge cases (reserved names as command
  options, etc.).
- Documented difference lists for **Clipper '87**, **Clipper 5.x**, and the
  `Class(y)` package versus Xbase++.
- New functions unknown in Clipper; mouse support added.
- RDD concepts map onto DBEs (`RddList()` → `DbeList()`), but Xbase++ DBEs differ
  substantially from Clipper RDDs.
- **XbToolsIII** eases porting of CA-Tools III-based applications (section 11).

---

## 13. Deployment

- Applications deploy as EXE (or DLL) plus the Xbase++ **runtime files** from
  `xpp<xx>\runtime` (e.g., `xpp20\runtime`), per the Alaska Software license.
- **Best practice:** install runtime DLLs in the application's own folder — never in a
  shared location such as `system32`. This avoids version conflicts on machines with
  multiple Xbase++ applications.
- The OS loader only maps DLLs actually used by the process, so shipping the complete
  runtime set has no memory penalty — only disk space.
- Third-party engine clients (e.g., Advantage Client Engine DLLs for ADSDBE, ODBC
  drivers) are deployed the same way, next to the application binaries.

---

## 14. Related Documentation

- **Advantage Database Server** — see `AdvantageDB.md` in this directory; Xbase++
  connects to Advantage through the ADSDBE engine and the Advantage Client Engine.
- The full help set behind this document comprises: the Programming Guide
  (xppguide20), Language Elements & Reference (xpplang20), Programming Tools
  (xpptools20), Workbench (workbench20), ODBCDBE (odbc20), SQLExpress (SQLXpp),
  ADSDBE (ads20), PGDBE (pg20), Internet library (asinet20), WAA (waa20), CXP (cxp20),
  XML (xml20), HRF (hrf20), C-API/crypto (spc20), XbToolsIII (xbt20), and reference
  conventions (convent20).