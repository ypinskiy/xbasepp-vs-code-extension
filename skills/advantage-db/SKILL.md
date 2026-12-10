---
name: advantage-db
description: Advantage Database Server (ADS) support — schema design, SQL, ACE API connectivity, tables/indexes/dictionaries, security, and Xbase++ ADSDBE integration. Use when asked to "Advantage Database", "ADS table/ADT", "data dictionary (.ADD)", "Advantage Client Engine / ACE API", "AdsConnect/AdsExecuteSQL", "ADS SQL or PSM", "replication", "Advantage Local Server", "AIS", or when connecting Xbase++/Clipper/VFP/Delphi apps to Advantage.
metadata:
  author: conversion-project
  version: "1.0"
---

# Advantage Database Server (ADS)

Advantage is a high-performance client/server RDBMS combining **SQL** with
**ISAM navigational access** (seeks, skips, record numbers) in the Xbase
tradition. The server does all data access: locating tables, reading/writing,
index maintenance, lock management — only requested rows cross the network.
Despite the ISAM foundation it supports views, stored procedures, triggers,
referential integrity, online backup, replication, and constraints.

Reference material: `references/AdvantageDB.md` (this skill, full synthesized
manual), `AdvantageDB.md` (workspace root), `text/advantage.md` (full Advantage
help set converted to Markdown), `html/advantage/**` (original HTML help).

## Core architecture facts (design around these)

1. **ISAM-based, not set-based.** The server translates SQL into optimized
   index-based operations. Design tables/indexes for the actual access patterns;
   indexed lookups resolve in fractions of a second.
2. **Navigational access is first-class.** Records have an order (active index
   order or natural record-number order). SQL result sets and navigational
   operations can be mixed on the same data. ADO bookmarks map to record
   numbers; Delphi TDataSet methods map onto movement operations.
3. **Integrity by design.** Updates run to completion or not at all — never
   partial. Integrity does not depend on client stability.
4. **Low maintenance.** Proprietary-format tables auto-reclaim deleted-record
   space; index rebuilds are rarely needed. Beyond backups, administration is
   minimal.
5. **Windows edition runs as a Windows Service** (not a normal app); Linux
   edition is a daemon. On NTFS, the server machine's local **System** group
   (not the domain group) needs full access to data shares. Disable foreground
   performance boosting on the server.
6. **Compatibility direction:** newer server ↔ older clients = OK; older server
   ↔ newer clients = errors ("Advantage Client incompatible…"). Check versions
   with `ADSVER.EXE`.

## Product family

| Component | Role |
|---|---|
| ADS | The client/server service (Windows service / Linux daemon) |
| ALS (Local Server) | File-server **engine** library in the client process (Jet-like). Free to redistribute; **no client/server benefits, no transactions** (commands silently ignored!); not for Internet apps; enabled per client via `ADSLOCAL.CFG` in the working directory/search path |
| AIS (Internet Server) | VPN-type remote desktop-app access integrated in ADS; requires a data dictionary; 3 per-dictionary security levels (2/3 encrypt); selected via `ServerType` (e.g. `ADS_AIS_SERVER`); declared in `ADS.INI` |
| Clients | ACE API (native C DLLs), ODBC, OLE DB/ADO, .NET Data Provider, JDBC, Perl DBI, PHP, Delphi/C++Builder TDataSet descendants, CA-Clipper, CA-VO, Visual FoxPro, **Xbase++ ADSDBE**, Crystal Reports driver |
| ARC (Data Architect) | Graphical design/management tool (import, restructure, encrypt, query designer, reindex/pack/repair, code generation); redistributable |

## Data model

Per table, Advantage uses up to three physical files plus an optional dictionary:

- **Table file** — fixed-length unsorted records, each with a unique record
  number. Two formats:
  - **Xbase DBF** — FoxPro/Clipper/dBase compatible (VFP tables: long field
    names, unique indexes).
  - **ADT (proprietary)** — optimized: automatic space reclamation, unique
    indexes, type-independent concatenation, compact memos. **Prefer ADT/ADI/ADM
    when Xbase compatibility is not required.**
- **Index files** — up to **15 open per table**; exactly one index *order* is
  active at a time (none active = natural record order). All open index files
  update automatically on insert/update/delete — **but an index file must stay
  open whenever its table is open, or it becomes logically corrupt** (re-index
  required). ADI/CDX files can be declared auto-open. Formats: MDX/CDX, NTX,
  ADI; single-order and multi-order.
- **Memo files** — variable-length character/memo/BLOB/image fields live here;
  the table keeps a fixed-length pointer. ADM memos avoid Xbase memo bloat.
- **Data dictionary (.ADD)** — optional catalog storing table/column definitions
  (incl. long field names), primary keys, referential integrity, views, stored
  procedures, triggers, links, users/groups/roles/permissions, encryption,
  collations. **Required for Internet access and per-user rights**; free tables
  work through connections but have no per-user security.

## ISAM concepts to know

- **Movement:** First/Last/Next/Prior/Seek/GoTo/MoveBy-style operations, exposed
  directly by the API and through client wrappers.
- **Filters/scopes:** logical filter expressions restrict visible records;
  scopes/ranges limit the record window (ADO does not support ranges).
- **Relations:** master–detail links via the child's index; the child is
  repositioned by a lazy seek when the parent moves, not eagerly.
- **Locking:** per record. A locked record is copied to client memory; edits
  become visible to others only when the whole record is flushed (on write or on
  any movement op). Visibility is per-record, not per-field.
- **Transactions:** ACID on ADS (logs support >4 GB writes). **Not supported on
  ALS** — transaction commands appear to succeed but are ignored.
- **Replication:** built-in asynchronous **push** replication between ADS
  servers; per-target filters, two-way via rules, `CONFLICT` triggers for
  conflict resolution, queued delivery, integrity maintained. Remote ADS
  servers and dictionary tables only. Managed via `sp_CreateEvent`,
  `sp_CreateArticle`, `sp_CreatePublication`, `sp_CreateSubscription`.
- **Online backup:** backup/restore databases and free tables while running
  (`sp_BackupDatabase`, `sp_BackupFreeTables`, restore family), encrypted
  content supported.

## SQL engine highlights

- DML (`SELECT/INSERT/UPDATE/DELETE` with parameters, `LIKE` with configurable
  escape, subqueries, cross-server joins, `CASE`), DDL, views, stored
  procedures, triggers.
- **PSM (Persistent Stored Modules):** procedural SQL stored in the dictionary;
  variables use the `@` prefix convention to avoid column-name collisions;
  control flow + exception handling. A few ANSI PSM statements are unsupported.
- **System procedures** for metadata/administration — key ones:
  - SQL metadata: `sp_GetSQLKeywords`, `sp_GetSQLStatements` (needs DB:Admin)
  - Dictionary: `sp_GetColumns`, `sp_GetLinks`, `sp_GetCollations`
  - Structure: `sp_CreateIndex`, `sp_AddTableToDatabase`, `sp_AddIndexFileToDatabase`
  - Users: `sp_CreateUser`, `sp_CreateGroup`, `sp_AddUserToGroup`, `sp_DropUser`,
    `sp_ChangeCurrentUserPassword`, `sp_mgKillUser` (DB:Admin/SERVER:Admin)
  - Encryption: `sp_EncryptTable`, `sp_DecryptTable`, `sp_GetTableEncryptionType`,
    `sp_ChangeDDEncryptionType`, `sp_GetSecurityInfo`
  - Triggers/logging: `sp_EnableTriggers`/`sp_DisableTriggers`,
    `sp_EnableQueryLogging`, `sp_CancelQuery`
- Numeric type mixing generally yields `double`. Collations live in
  `adscollate.adt`/`adscollate.adm` (query via `sp_GetCollations`).
- **Cursors:** SELECT produces cursors; cursor types/concurrency/updatable rules
  documented; updates through cursors can be constrained to rows matching the
  query WHERE clause. Static cursors on large tables have population cost.
- Verify without executing: `AdsVerifySQL`.

### Performance rules

1. Process data on the server; ship only requested rows.
2. Index for the access patterns; let SQL use them.
3. Limit records read (filters/scopes, targeted SELECTs).
4. **Reuse prepared statements** (`AdsPrepareSQL` once + repeated
   `AdsExecuteSQL`).
5. Prefer ADT/ADI/ADM proprietary formats where possible.
6. Keep the server machine dedicated; back up regularly.

## Security

- Users/permissions live in the dictionary. Roles: `DB:Admin`, `DB:Backup`,
  `DB:Debug`, `DB:Public`. Permissions per object (tables, columns, views,
  procedures, links); object lists are filtered for non-privileged users.
- Table passwords per table (`AdsStmtSetTablePassword` per statement).
- Encryption: AES-128/AES-256 (per-record message numbers → unique IVs) and
  legacy RC4; **FIPS mode** disables non-approved crypto (RC4). Utilities:
  `sp_EncryptTable`/`sp_DecryptTable`/`sp_GetTableEncryptionType`.
- Communication: TLS over TCP/IP (RSA key exchange, AES-128/256, SHA-1);
  `sp_GetSecurityInfo` reports connection encryption state.
- AIS security levels 2/3 avoid sending data/credentials in the clear.

## ACE API (native client)

DLLs: `ACE32.DLL`/`ace64.dll` + remote communication DLL. Function families:

- **Connect:** `AdsConnect60` family (server-type selection: ADS / Local /
  AIS), `AdsApplicationExit`.
- **Navigational:** open/close tables+indexes, movement, `AdsSeek`,
  filters/scopes, relations, `AdsBatchMove`, clone table, record CRC, raw-key
  building.
- **SQL:** `AdsCreateSQLStatement`, `AdsPrepareSQL`, `AdsExecuteSQL`,
  `AdsExecuteSQLDirect`, `AdsClearSQLParams`, `AdsVerifySQL`,
  `AdsCloseSQLStatement`; options: `AdsStmtSetTableType`, `AdsStmtSetTableRights`,
  `AdsStmtSetTableReadOnly`, `AdsStmtSetTableLockType`, `AdsStmtSetTableCharType`,
  `AdsStmtConstrainUpdates`, `AdsStmtEnableEncryption`/`AdsStmtDisableEncryption`,
  `AdsStmtSetTablePassword`.
- **Transactions:** `AdsBeginTransaction` family (commit/rollback).
- **Errors:** every call returns status + numeric error code + message; e.g.
  6201 "Advantage Optimized Filter error: No table open", 7104 "Transaction
  processing is not available on current connection" (→ you're on ALS), 67xx
  network/transport. **Always check return values** and fetch error text via
  the ACE error APIs.

## Administration

- Config: **ADS_CFG.EXE** (language change requires restart; communication
  settings); `ADS.INI` declares server locations (drive-letter style).
- Multiple server instances per machine supported; silent/cluster install
  options; NAS devices can host data files.
- ARC (Data Architect): development (import Paradox/Btrieve/Access, dictionaries,
  restructure, encrypt, filter/scope testing, visual query designer, tables-to-code
  generation), configuration (client tests, BDE-style aliases), management
  (reindex, pack, repair, monitor, kill sessions, maintenance in transactions).
- SQL development: SQL Debugger (standalone/in ARC/API; `DB:Debug` role for
  protected dictionaries), Command Line Utility for scriptable SQL/PSM.

## Xbase++ integration (this workspace)

Xbase++ connects through the **ADSDBE** engine: Advantage tables (ADT and DBF
formats) via the Advantage Client Engine. Requirements: Advantage server +
client DLLs (`ACE32.DLL`, `AXCWS32.DLL`, …) deployed with the Xbase++ app;
installs under `C:\ALASKA\DBEW32` with includes, libs, samples, and its own
ADS-specific command/function set. Docs: `text/ads20.md`, `html/ads20/**`;
symbols are in `extension/data/language.json` (grep for `Ads`/ADSDBE entries).
Use the **xbasepp** skill for the Xbase++ side (DBE architecture, SQLExpress).

## Common pitfalls

1. **Transactions on ALS are silently ignored** — error 7104 means the current
   connection has no transaction support (Local Server). Use ADS.
2. **Close index files with their table** — an open table without its index
   file logically corrupts the index (re-index needed).
3. Only one index order is active at a time; "go to last record" etc. resolve
   via the *active* order or natural order — know which order is active.
4. Old server + new clients fails; verify with `ADSVER.EXE` before blaming code.
5. Internet/web access needs a dictionary (users validated against it) and an
   Advantage Internet Connector license for web-server-side apps — AIS alone is
   for VPN-type desktop access.
6. ALS is not permitted for Internet applications (CGI/web services).
7. ADO cannot set ranges/scopes; use ACE or another client for that.
8. Mixed numeric SQL expressions generally produce `double` — watch precision.
9. NTFS permissions: grant the server machine's local *System* group access,
   not the domain group.
10. Replication requires remote ADS servers and dictionary tables — it will not
    replicate free tables or local files.