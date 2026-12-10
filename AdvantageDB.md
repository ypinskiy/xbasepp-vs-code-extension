# Advantage Database Server

Reference documentation for **Advantage Database Server (ADS)**, synthesized from the
official Advantage help set (11.x documentation). It covers the server itself, its data
model, SQL engine, client connectivity options, security, and administration tools.
Changelog and marketing material are omitted.

---

## 1. Overview

Advantage Database Server is a high-performance **client/server RDBMS** for stand-alone,
networked, Internet, and mobile database applications. It combines two data-access
models in one engine:

- **SQL** — the industry-standard language for relational data access, and
- **ISAM navigation** — direct, index-based record access (seeks, skips, record
  numbers) inherited from the Xbase/dBase/FoxPro/Clipper tradition.

The server acts as an intelligent controller on the machine that hosts the data. It is
responsible for all database access on behalf of clients: locating tables, reading and
writing data, index maintenance, and lock management. Only the data actually requested
by a client crosses the network, which reduces traffic, improves multi-user performance,
and centralizes concurrency control.

Key architectural properties:

- **ISAM-based, not set-based.** Advantage uses indexes extensively for high-speed
  table searches, filtering, and joins. SQL statements are translated by the server into
  optimized, index-based operations.
- **Navigational access is first-class.** Records have an order (the active index order,
  or natural record-number order). Operations such as "go to last record" resolve
  immediately via the index instead of fetching the whole table. Applications can mix
  SQL result sets with navigational operations on the same data.
- **Integrity by design.** Updates either run to completion or do not begin; the server
  never executes partial commands. Database integrity does not depend on the stability
  of client workstations.
- **Low maintenance.** With proprietary-format tables, space from deleted records is
  automatically recovered when new records are added, and index rebuilds are rarely
  necessary. Most installations require little day-to-day administration beyond
  backups.
- **Platforms.** The Windows edition runs as a Windows Service (not as a normal
  application); a Linux edition is also available.

Despite the ISAM foundation, Advantage supports many features typical of high-end
set-based servers: **views, stored procedures, triggers, referential integrity, online
backup, replication, and domain integrity constraints**.

---

## 2. Product Family

| Component | Role |
|---|---|
| **Advantage Database Server (ADS)** | The client/server database service (Windows service or Linux daemon). |
| **Advantage Local Server (ALS)** | A file-server database *engine* (a library running inside the client process, similar to Microsoft Jet or the BDE). Free to redistribute; not a client/server solution; see section 9. |
| **Advantage Internet Server (AIS)** | Internet-oriented access integrated into ADS; see section 10. |
| **Advantage clients** | Drop-in data-access clients/drivers: Advantage Client Engine (ACE) API, ODBC driver, OLE DB provider, .NET Data Provider, JDBC driver, Perl DBI driver, PHP extension, plus native integrations for Delphi/C++Builder (TDataSet descendant), CA-Clipper, CA-Visual Objects, and Visual FoxPro. |
| **Advantage Data Architect (ARC)** | Graphical tool for designing, developing, and maintaining Advantage databases (see section 11). |
| **Advantage Crystal Reports driver** | Lets Crystal Reports work directly against Advantage data. |

Client-to-server backwards compatibility is supported: a newer server works with older
client libraries, but not vice versa — an older server with newer clients produces
"Advantage Client incompatible with Advantage Server" or "Advantage Server not
available" errors. The `ADSVER.EXE` utility reports server and client library versions.

---

## 3. Data Model and File Types

Advantage handles three physical file types per table:

### Tables
The main file containing rows (records) and columns (fields). Records are fixed-length
and unsorted; each record has a unique **record number**. Advantage supports two table
formats:

- **Xbase DBF format** — compatible with FoxPro/Clipper/dBase tooling. Visual FoxPro
  tables additionally support long field names and unique indexes.
- **Advantage proprietary format (ADT)** — flat-file, record-based, fully optimized for
  Advantage; not readable by other Xbase drivers. Benefits include automatic space
  reclamation, unique indexes, type-independent concatenation in expressions/indexes,
  and compact memo storage.

### Index files
Index files contain one or more index **orders** that provide sorted views of table data
without physically reordering records. Rules:

- Up to **15 index files** can be open per table; only one index *order* is **active**
  at a time (the order in which the table is viewed). With no active order, the table is
  read in natural (record-number) order.
- All open index files are updated automatically when records are inserted, updated, or
  deleted — no application code is required, but an index file must be open whenever its
  table is open, or it becomes logically corrupt and must be re-indexed.
- ADI and CDX index files can be declared **auto-open**, so they open and close with the
  table.
- Index **keys** are the sorted elements referencing records (analogous to records in a
  table).

Supported index types include single-order and multi-order files in the Xbase (MDX/CDX,
NTX) and proprietary (ADI) formats.

### Memo files
Variable-length memo (character), binary, and image (BLOB) fields are stored in separate
memo files; the table keeps only a fixed-length pointer field. If a table has no such
fields, no memo file exists. Proprietary ADM memo files use a small block size and store
data efficiently, avoiding the memo bloat typical of Xbase memo files.

### Data Dictionary (.ADD)
A data dictionary is an optional Advantage catalog file that stores, per database:

- table and column definitions, including **long field names**;
- **primary keys** and **referential integrity** rules;
- **views**, **stored procedures**, **triggers**, and links;
- **users, groups, roles, and permissions**;
- encryption settings and collations.

Internet access requires a data dictionary (users are validated against it). Free tables
(not in a dictionary) can be opened through connections, but per-user rights can only be
enforced for dictionary tables.

---

## 4. Core ISAM Concepts

- **Movement operations** — First/Last/Next/Prior/Seek/GoTo/MoveBy-style navigation,
  available directly through the API and through client wrappers (e.g., the Delphi
  TDataSet methods map onto these operations; ADO bookmarks map to record numbers).
- **Filters and scopes** — a filter expression (evaluating to logical) restricts which
  records are visible; scopes/ranges limit the record window. ADO does not support
  setting ranges.
- **Relations (master–detail)** — a foreign-key/primary-key style link between a parent
  and child table through the child's index. When the parent moves, the child is
  logically repositioned on demand (a seek on the relation expression), not eagerly.
- **Record locking and update visibility** — locking is per record. A locked record is
  copied into client memory; edits become visible to others only when the whole record
  is flushed to the server (on write or on any movement operation). Visibility is
  per-record, not per-field.
- **Transactions** — ACID transaction processing is supported on the ADS server
  (transaction logs support writes beyond 4 GB). Transactions are **not** supported by
  the Local Server: transaction commands there appear to succeed but are ignored.
- **Replication** — built-in asynchronous **push** replication between servers. Updates
  in a source database are transmitted to structurally equivalent tables in one or more
  target databases. Features: filters to deliver subsets per target, two-way replication
  via rules, conflict resolution through `CONFLICT` triggers, queued delivery when a
  target is unavailable, and maintained transactional/referential integrity. Replication
  works only between remote (ADS) servers and only for data-dictionary tables.
- **Online backup** — backup/restore of databases and free tables while the server
  runs, including encrypted dictionaries/tables (e.g., via `sp_BackupDatabase`,
  `sp_BackupFreeTables`, and the corresponding restore commands).
- **Notifications/events** — the server can raise notifications for events (managed
  through system procedures such as `sp_CreateEvent`, `sp_CreateArticle`,
  `sp_CreatePublication`, `sp_CreateSubscription`).

---

## 5. The SQL Engine

Advantage implements a broad SQL dialect ("Advantage SQL") executed by the server.

### Supported language surface
- DML: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, with parameters, `LIKE` patterns
  (with configurable escape characters), subqueries, joins (including joins across
  servers), and `CASE` expressions.
- DDL: table and index creation/management, `ALTER` operations, links, and dictionary
  objects.
- **Views**, **stored procedures**, and **triggers**.
- **PSM (Persistent Stored Modules) scripts** — a procedural SQL language with
  variables (the `@` prefix convention avoids name collisions with columns), control
  flow, and exception handling, stored in the dictionary. A few ANSI PSM statements are
  not supported and must be expressed with other statements.
- **System views and system procedures** for metadata and administration, e.g.:
  - `sp_GetSQLKeywords`, `sp_GetSQLStatements` (SQL metadata; the latter requires
    DB:Admin rights),
  - `sp_GetColumns`, `sp_GetLinks`, `sp_GetCollations` (dictionary/collation metadata),
  - `sp_CreateIndex`, `sp_AddTableToDatabase`, `sp_AddIndexFileToDatabase`,
  - `sp_CreateUser`, `sp_CreateGroup`, `sp_AddUserToGroup`, `sp_DropUser`,
    `sp_ChangeCurrentUserPassword`, `sp_mgKillUser` (administration),
  - `sp_EncryptTable`, `sp_DecryptTable`, `sp_ChangeDDEncryptionType`,
    `sp_GetTableEncryptionType`, `sp_GetSecurityInfo` (encryption/security),
  - `sp_BackupDatabase`, `sp_RestoreDatabase` family, `sp_GetRecordCRC`,
  - replication procedures (`sp_CreateArticle`, `sp_CreatePublication`,
    `sp_CreateSubscription`, `sp_DeleteReplicationEntry`, ...),
  - `sp_EnableTriggers` / `sp_DisableTriggers`, query logging
    (`sp_EnableQueryLogging`, `sp_CancelQuery`, ...).
- Aggregate (column) functions, scalar functions, `ROWID`/`ROWNUM` support, comments,
  and a documented set of **reserved keywords** (retrievable via `sp_GetSQLKeywords`).

### Data types
The SQL engine maps Advantage table columns to SQL types (character, numeric/integer/
double, logical, date, memo/BLOB families, etc.). Where arguments of different numeric
types are combined, the result is generally `double`. Collations are stored in the
`adscollate.adt`/`adscollate.adm` tables and can be queried with `sp_GetCollations`.

### Cursors and performance
- `SELECT` statements produce **cursors**; cursor types (static/dynamic behavior),
  concurrency, and updatable-cursor rules are documented, including the constraint that
  updates through cursors can be constrained to rows matching the query `WHERE` clause.
- Performance guidance:
  - associate appropriate **indexes** with tables and let SQL use them;
  - **limit records read** by the client (filters/scopes, targeted SELECTs);
  - **reuse prepared queries** (`AdsPrepareSQL` + repeated `AdsExecuteSQL`);
  - be aware of static-cursor population costs on large tables;
  - SQL statements can be verified without execution (`AdsVerifySQL`).
- The engine differs from the old BDE local SQL in documented ways (e.g., type
  handling, `LIKE` semantics, processing heuristics, IOTA-style table behavior).

---

## 6. Security and Encryption

- **Users and permissions** live in the data dictionary. Predefined roles include
  `DB:Admin` (administrators), `DB:Backup` (backup operators), `DB:Debug` (SQL
  debugger), and `DB:Public` (all database users). Permissions can be granted per
  object (tables, columns, views, procedures, links); when permission checking is
  active, object lists returned to non-privileged users are filtered to what they may
  access. Permission types include read/write and, in later versions, ALTER and DROP.
  The internal dictionary version is upgraded automatically when new permissions are
  used.
- **Table passwords** can be set per table (and per SQL statement via
  `AdsStmtSetTablePassword`).
- **Data encryption** — tables and dictionaries can be encrypted. Supported schemes
  include 128-bit and 256-bit **AES** (with per-record message numbers ensuring unique
  initialization vectors) and legacy RC4. FIPS mode can be enforced, which disables
  non-FIPS-approved cryptography (e.g., RC4). Encryption utilities:
  `sp_EncryptTable`, `sp_DecryptTable`, `sp_GetTableEncryptionType`.
- **Communication encryption** — client/server traffic can be encrypted; **TLS**
  (RSA key exchange, AES-128/AES-256 cipher suites, SHA-1 message authentication) is
  supported over TCP/IP. `sp_GetSecurityInfo` reports a connection's encryption state.
- **Internet security levels** — per-dictionary levels govern AIS connections; level 2
  or 3 avoids sending data (and credentials) in the clear. See section 10.
- **OS-level access** — on NTFS, the server machine's local *System* group (not the
  domain group) must have full access to shares containing data.

---

## 7. Client Connectivity

### Advantage Client Engine (ACE) API
The native C-callable API (DLLs such as `ACE32.DLL`/`ace64.dll` plus the remote
communication DLL). Function families include:

- **Connection/session** — `AdsConnect60` (and related), server-type selection
  (ADS, Local Server, AIS), `AdsApplicationExit`.
- **Navigational table access** — open/close tables and indexes, record movement,
  `AdsSeek`-style key access, filters/scopes, relations, batch moves
  (`AdsBatchMove`), clone table, record CRC, raw-key building.
- **SQL access** — statement handles and cursors:
  `AdsCreateSQLStatement`, `AdsPrepareSQL`, `AdsExecuteSQL`, `AdsExecuteSQLDirect`,
  `AdsClearSQLParams`, `AdsVerifySQL`, `AdsCloseSQLStatement`, plus statement options
  (`AdsStmtSetTableType`, `AdsStmtSetTableRights`, `AdsStmtSetTableReadOnly`,
  `AdsStmtSetTableLockType`, `AdsStmtSetTableCharType`, `AdsStmtConstrainUpdates`,
  `AdsStmtEnableEncryption`/`AdsStmtDisableEncryption`, `AdsStmtSetTablePassword`).
- **Transactions** — begin/commit/rollback (`AdsBeginTransaction` family).
- **Caching/options** — table, cursor, and record caching controls.
- **Errors** — every call reports success/failure with a numeric error code and message
  (see section 12).

### Standard interfaces
- **ODBC driver** — Advantage appears as a standard ODBC data source; SQL and
  dictionary-based access from any ODBC client.
- **OLE DB provider / ADO** — usable from any ADO-capable environment; much of the
  navigational model is reachable through ADO (except ranges/scopes).
- **.NET Data Provider** — ADO.NET access, including direct table access and
  navigational result sets.
- **JDBC driver**, **Perl DBI driver**, **PHP extension** — for Java, Perl, and PHP
  applications; AIS connections are configured through `ServerType`/`DataDirectory`
  parameters.
- **Delphi/C++Builder/Kylix/Lazarus TDataSet descendant** — native component set
  (TAdsTable, TAdsQuery, etc.) with design-time support, master-detail, filters, and
  direct ACE access.
- **Crystal Reports driver** — reporting directly against Advantage tables/SQL.
- **Visual FoxPro** — remote views, cursor adapters, SQL pass-through, and native VO
  RDDs (AXSQL* drivers) for dictionary-backed features.
- **Xbase++ (Alaska Software)** — the **ADSDBE** database engine (see the Xbase++
  documentation, `Xbase++.md`) integrates Advantage tables into Xbase++ applications
  through Xbase++'s DatabaseEngine architecture; it requires the Advantage client
  software on each client station.

---

## 8. SQL Development Tools

- **SQL Debugger** — interactive tool for testing queries and scripts, available
  standalone, inside Advantage Data Architect, and via the API; members of `DB:Debug`
  may use it against protected dictionaries.
- **Command Line Utility** — scriptable execution of SQL/PSM from the shell.
- **Tables-to-Code generator** — in Data Architect, generates source code that creates
  tables and indexes automatically.

---

## 9. Advantage Local Server (ALS)

The Local Server is a **database engine**, not a server: a library loaded into each
client process that accesses tables, indexes, and memo files directly on the local (or
file-shared) machine — analogous to Microsoft Jet.

- Free for developers, including royalty-free redistribution with stand-alone and small
  multi-user applications. **Not** permitted for Internet applications (CGI, web
  services) — those must use ADS.
- Provides no client/server benefits: no centralized lock management, no reduced
  network traffic (indexes/tables are read across the network), and **no transaction
  processing** (transaction commands are silently ignored).
- By default, Advantage applications connect only to ADS or AIS; ALS use must be
  enabled per client. With "either" configured, ADS is tried first; the first failed
  ADS connect may take up to two seconds to time out (immediately if the remote
  communication DLL is not in the search path).
- Configured through `ADSLOCAL.CFG`, which must reside in the client's working directory
  or search path.

---

## 10. Advantage Internet Server (AIS)

AIS provides Internet-oriented access integrated into ADS, intended as a
**VPN-type solution for desktop applications** — not for web-server-side applications
(browser/middleware applications need an Advantage Internet Connector license and a
regular ADS connection instead).

- Requires a **data dictionary**; users authenticate with dictionary user names and
  passwords (connection to the dictionary is mandatory regardless of security level).
- Three per-dictionary **security levels** control authentication and whether data
  crosses the Internet in the clear; level 2/3 encrypt the session.
- Clients select AIS via the connection's `ServerType` (e.g., `ADS_AIS_SERVER`, or
  ServerType value 4 for the PHP/DBI drivers), with the dictionary path as data source.
- Internet-enabled servers are declared in `ADS.INI` (drive-letter style locations).

---

## 11. Administration and Tooling

### Installation and operation
- Windows: installed and run as a **Windows Service**; multiple instances per server are
  supported; silent-install and cluster-install options exist. For best performance,
  disable foreground-application performance boosting on the server machine so the
  service is not starved.
- Linux: standard daemon installation.
- NAS devices can host data files (Windows servers).

### Configuration
- Server configuration is managed with the **Advantage Database Server Configuration
  Utility** (`ADS_CFG.EXE`), including language settings (change requires restart) and
  communication settings. `ADS.INI` declares server locations.

### Advantage Data Architect (ARC)
The graphical development/management tool:

- **Development** — import other table types (Paradox, Btrieve, Access, ...) into
  Advantage tables; create/maintain data dictionaries; create and restructure tables and
  indexes; encrypt/decrypt tables and dictionaries; test filters, scopes, and lookups;
  build and test SQL queries with a visual query designer; test ODBC queries; generate
  table/index creation code.
- **Configuration** — test client environments; create BDE-style aliases.
- **Management** — reindex, pack, restructure, and repair tables; manage dictionaries;
  monitor server activity; run maintenance inside transactions.
- ARC can be redistributed with applications.

### Server management
- Management APIs/system procedures report activity, connection statistics, memory
  configuration, index and install information, and can kill user sessions
  (`sp_mgKillUser` — requires DB:Admin or SERVER:Admin).
- `ADSVER.EXE` checks versions; query logging and cancellation are available through
  system procedures.

---

## 12. Error Handling

Every ACE call and SQL operation returns a status plus a numeric **error code** with a
human-readable description. The documentation set includes a large error-code
reference (e.g., 6201 "Advantage Optimized Filter error: No table open", 7000-range
general server errors, 7104 "Transaction processing is not available on current
connection", and 67xx-range network/transport errors). Applications should:

- check return values of every API call and retrieve the error text via the ACE error
  APIs;
- map SQL errors from statement/cursor handles;
- consult the error reference for recovery guidance (retry, re-index, reconnect, etc.).

---

## 13. Performance Summary

- Process data on the server; ship only requested rows to clients.
- Design tables and indexes for the access patterns; ISAM lookups on properly indexed
  data resolve in fractions of a second.
- Prefer the proprietary format (ADT/ADI/ADM) where Xbase compatibility is not needed:
  better memo efficiency, automatic space reclamation, unique indexes.
- Use prepared statements, filters/scopes, and targeted queries; cache deliberately.
- Keep the server machine dedicated (no foreground boost); back up regularly — otherwise
  administration overhead is minimal.