# SQLXpp

---

#### Class / Function Overview
**
| Primary SQLExpress Classes |  |
|---|---|
|  | Manages an SQL connection to an ODBC driver and a data source. A SQLConnection object is needed before any database operations can be performed. |
|  | Manages an SQL statement. This class can be used for executing SQL statements that do not generate a result set (CREATE, DROP, ALTER, GRANT, UPDATE, DELETE, INSERT, ...). SQL statements that generate result sets (cursors) such as `SELECT` statements and some stored procedures must use the SQLSelect class. |
|  | This class is inherited from the SQLStatement class, it is used to manage a result set generating stored procedure or an SQL `SELECT` statement that retrieves a set of rows from an ODBC data source. The rows can be read, modified, or deleted using methods of this class. SQL statements that do not generate a result set should use the parent SQLStatement class. |
|  | Manages static client side cursors. When instantiated, this class will open the fastest and least expensive (read-only, forward) server side cursor, retrieve the entire result set into memory and then close the server side cursor in order to reduce server resources. Once the result set is retrieved, this class provides very fast; forward and backward scrolling through the dataset and allows relations to be built between other SQLDataSet cursors that may be connected to different database servers. |
|  | Describe an SQL column from a SQLSelect result set. |
|  | Describe an SQL data value. Used to transfer data from native Xbase++ data types to native ODBC types as required by ODBC drivers. |
|  | Used to manage diagnostic error, warning, and status information returned by the ODBC driver manager and/or data source. |
| Catalog Query Classes |  |
|  | This is an abstract class that is inherited from SQLSelect and provides a base from which all SQLExpress catalog classes are subclassed. |
|  | List the columns and associated privileges for a specified table. |
|  | List the column names in specified tables. |
|  | List the foreign keys in a specified table (columns in the specified table that refer to primary keys in other tables) or the foreign keys in other tables that refer to the primary key in the specified table. |
|  | List the column names that make up the primary key for a table. |
|  | List the input and output parameters, as well as the columns that make up the result set for the specified procedures. |
|  | List the procedure names stored in a specific data source. Procedure is a generic term used to describe an executable object, or a named entity that can be invoked using input and output parameters. |
|  | List the optimal set of columns that uniquely identifies a row in the table or the columns that are automatically updated when any value in the row is updated by a transaction. |
|  | List statistics about a single table and the indexes associated with the table. |
|  | List tables and the privileges associated with each table. |
|  | List the table, catalog, or schema names, and table types, stored in a specific data source. |
|  | List information about data types supported by the data source. |

---

#### Common Information to SQLExpress
***Description:** 

 SQLExpress for Xbase++ 
Release: 3.3.00 
 
Copyright © 1999-2016, Xb2.NET inc. 
All rights reserved 
 
SQLExpress is an object-oriented library for Xbase++ that provides seamless connectivity to a variety of relational and non-relational database management systems using ODBC (Open Database Connectivity). ODBC defines a vendor-independent API (Application Programming Interface) for accessing data stored in RDBMS and ISAM databases using Structured Query Language (SQL) as a standard for accessing data. 
 
The ODBC interface permits maximum interoperability - a single application can access different database management systems. This allows an applications developer to develop, compile, and ship an application without targeting a specific DBMS. Users can then add modules called database drivers that link the application to their choice of database management systems. Additional information about ODBC including downloads for the latest Microsoft Data Access Components (MDAC) are available from Microsoft's web site at: http://www.microsoft.com/mdac/ 
 
This document occasionally makes reference to the Microsoft ODBC API. The ODBC API and full SDK documentation is available online from Microsoft's MSDN site at: http://msdn.microsoft.com/library/

---

#### Creating an ODBC Data Source
***Description:** 

The easiest way to establish a connection to a data source is to use the ODBC Data Source Administrator in Control Panel to create an ODBC DSN. To create a new DSN do the following: 
 
 
1. On the Start menu, point to Settings | Control Panel | Administrative Tools 
2. Select ODBC Data Sources 
3. Click the User DSN, System DSN, or File DSN tab, and then click Add. 
4. Select driver; then click Finish. 
5. Complete all steps as required for the selected driver. 
 
Once the DSN is created, it may be used in your SQLExpress program to connect to the data source; example:
```
 oConn := SQLConnection():new('MyNewDSN', 'MyUserId', 'MyPassword') if oConn:isConnected    oStmt := oConn:NewStatement()    oStmt:SQLString := 'CREATE TABLE MyTable (Field1 char(5), Field2 char(20))'    if oStmt:Execute() != SQL_XPP_ERROR       oStmt:SQLString := 'INSERT INTO MyTable (Field1, Field2) VALUES (?,?)'       for i := 1 to 10         oStmt:Execute(LTrim(Str(i)), Replicate(Chr(64+i),20))       next       MsgBox("New table created and 10 rows added!")    endif endif
```

---

#### Finding ODBC Drivers
***Description:** 

 The first place to look for ODBC Drivers is from the database vendor, they normally supply ODBC Drivers free of charge when you purchase the database. Otherwise you can try third party ODBC Driver vendors such as Data Direct and OpenLink Software. Sometimes you will find better ODBC Drivers from these third party vendors than the ones supplied by the DBMS vendor.

---

#### Cursor Types
***Description:** 

 SQLExpress supports all the cursor models available in ODBC including:
- **Forward-Only** (SQL_CURSOR_FORWARD_ONLY): 
 This is a non-scrollable cursor where the cursor only moves in a forward direction. It is generally much faster than the scrollable cursors listed below. This cursor does not build a result set at the database, therefore rows not yet fetched will reflect changes made to them by the time they are fetched.
- **Static** (SQL_CURSOR_STATIC): 
 This is a scrollable cursor containing a snapshot of a data set defined by the query. Static cursors do not reflect real-time changes of the underlying data by other users. To achieve this effect a result set is built at the database (probably by duplicating the rows in a temporary database) or in some cases on the client machine by the ODBC driver, making this the slowest of the scrollable cursors.
- **Keyset-Driven** (SQL_CURSOR_KEYSET_DRIVEN): 
 A scrollable cursor where the data in the result set is dynamic, but the rows that make up the result set are static. This cursor can therefore detect rows updated and deleted by other users but it can not detect newly inserted rows. To achieve this, only a result set of key values which identify each row in the result set is built at the database, making this a fast scrollable cursor.
- **Dynamic** (SQL_CURSOR_DYNAMIC): 
 This scrollable cursor is capable of detecting rows updated, deleted, or inserted at the database by other users. Like the forward-only cursor this cursor does not build a result set at the database, but only keeps a scrollable cursor on the data in the result set, making it a very fast scrollable cursor. Dynamic cursors open faster than static or keyset-driven cursors. Internal temporary work tables must be built when static and keyset-driven cursors are opened, but they are not required for dynamic cu rsors. Dynamic cursor are therefore preferred for a large result set in which the user is likely to find an answer before retrieving many of the rows.

Static cursors detect few or no changes but consume relatively few resources while scrolling, although they store the entire cursor in a temporary table. Dynamic cursors detect all changes but consume more resources while scrolling, although they make the lightest use of temporary tables. Keyset-driven cursors lie in between, detecting most changes but at less expense than dynamic cursors. Choosing a cursor type depends on several variables, including:
- Size of the result set.
- Percentage of the data likely to be needed.
- Performance of the cursor open.
- Need for cursor operations, such as scrolling or positioned updates.
- Level of visibility to data modifications made by other users.

---

#### Cursor Concurrency
***Description:** 

 The following concurrency options are supported for server side cursors:
- **Read-Only** (SQL_CONCUR_READ_ONLY): 
 Positioned updates through the cursor are not allowed and and no write locks are held on the rows that make up the result set. Shared locks however, may still be issued depending on the transaction isolation level present on the connection. For information on how transaction isolation levels control locking behavior see: TransactionIsolation 
 
 Although this is a read-only cursor, updates to the underlying table may still be performed using the 
 :FieldPut() and :Delete() methods since SQLExpress will generate a searched UPDATE or DELETE statement to apply the changes.
- **Optimistic with Values** (SQL_CONCUR_VALUES): 
 Optimistic concurrency control is used in situations when there is only a slight chance that a second user may update a row in the interval between when a cursor is opened and when the row is updated. When a cursor is opened with this option, no write locks are held on the underlying rows, which helps maximize throughput. If the user attempts to modify a row, the current values in the row are compared with the values retrieved when the row was last fetched. If any of the values have changed, the server knows that someone else has already updated the row, and it returns an error. If the values are the same, the server performs the modification. 
 
 Selecting this concurrency option forces the user or programmer to accept the responsibility of dealing with the occasional error indicating another user has modified the row. A typical action taken by an application that receives this error is to refresh the cursor, get the new values, and then let the user decide whether to perform the modification on the new values.
- **Optimistic with Row Versioning** (SQL_CONCUR_ROWVER): 
 This optimistic concurrency control option is based on row versioning. With row versioning, the underlying table must have a version identifier of some type (eg. a timestamp column) that the server can use to determine whether the row has been changed after it was read into the cursor. Each time a row with a timestamp column is modified in any way, the server automatically increments the value in the timestamp column. Therefore, to apply changes to a cursor row, the server does not need to compare the values in all columns, only the timestamp column.
- **Scroll Locks** (SQL_CONCUR_LOCK): 
 This option implements pessimistic concurrency control, where the application attempts to lock the underlying database rows at the time they are read into the cursor result set. When using server cursors, an update lock is placed on the row when it is read into the cursor. If the cursor is opened within a transaction, the transaction update lock is held until the transaction is either committed or rolled back; the cursor lock is dropped when the next row is fetched. If the cursor has been opened outside a transaction, the lock is dropped when the next row is fetched. Therefore, a cursor should be opened in a transaction whenever the user wants full pessimistic concurrency control. An update lock prevents any other task from acquiring an update or exclusive lock, which prevents any other task from updating the row. An update lock, however, does not block a shared lock, so it does not prevent other tasks from reading the row unless the second task is also requesting a read with an update lock.

---

#### Note on class usage
***Description:** 

 Class methods and class properties may be used without instantiating an object. In some cases class methods and properties provide information that pertains to the class, while in other cases they may control the behavior of all child objects that have or will be instantiated from the parent class. The following examples will highlight the difference between a class and object call:
```
 // examples of calling CLASS methods and properties ? "List of installed ODBC drivers:" ? SQLConnection():GetDrivers() // class method ? "SQLExpress ver:", SQLConnection():Version // inspecting class property SQLConnection():DisplayErrors := .f.// setting class property  // examples of calling OBJECT methods and properties ? "creating connection object" oConn := SQLConnection:New() // instantiating class to create object oConn:DriverConnect() // calling object method if oConn:isConnected // inspecting object property    ? "connect to:", oConn:DbmsName // inspecting object property else    ? "unable to connect" endif oConn:Destroy() // calling object method
```

---

#### Reporting problems
***Description:** 

 Any problems discovered with SQLExpress should be reported to: 
 support@sqlexpress.net

---

#### Redistributable Software Components
***Description:** 

 Provided that the Redistribution Requirements as specified in the SQLExpress License Agreement are satisfied, Licensed users may reproduce and distribute the following SQLExpress software components with their applications:
- SQLXPP.DLL
- ACEXPP.DLL

---

#### SQLColumn
| ***Type: | Class |
|---|---|
***Description:** 

Describe an SQL column from a SQLSelect result set.
 

 




 

***See also:** 

SqlConnection, SqlStatement, SqlSelect, SqlDataSet 
SqlValue, SqlError
| *** class properties and object properties |  |
|---|---|
|  | Alias name specified for the current column |
|  | Specifies the size of buffer used to retrieve data for this column |
|  | Used to attach additional information to the object as required by the programmer |
|  | The catalog of the table that contains this column |
|  | Number of decimal spaces in current column |
|  | Default value for current column |
|  | Maximum number of characters required to display data from this column |
|  | Position of current column in the result set |
|  | Indicates if the column contains auto generated unique values |
|  | Indicates if the column can have NULL values |
|  | Indicates if the column can be used in an SQL 'WHERE' clause |
|  | Indicates if the column’s data type is a signed numeric |
|  | Indicates if the column in the result set can be updated |
|  | Size of current column |
|  | Name of current column |
|  | Native SQL data type for current column |
|  | The name of the table that contains this column |
|  | Native Xbase++ data type for current column |
| *** class methods and object methods |  |
|  | Converts the specified character string value cValue to the appropriate datatype for this column |

---

| *Instance Exported |  | AliasName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

AliasName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

Alias name specified for the current column. If an alias was not specified, then :AliasName will contain the name of the column.

---

| *Instance Exported |  | BufferSize |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

BufferSize**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Specifies the size of buffer used to retrieve data for this column. Buffer sizes that are too small to accomodate long data will result in additional calls to the driver in order to retrieve the full data. Default value is: min(max(:displaySize, :length)+2, :SQLConnection:bufferSize)

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Exported |  | CatalogName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CatalogName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

The catalog of the table that contains this column. If the data source does not support catalogs or the catalog name cannot be determined, then :CatalogName will contain an empty string

---

| *Instance Exported |  | Decimals |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Decimals**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Number of decimal spaces in current column.

---

| *Instance Exported |  | DefValue |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DefValue**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

Default value for current column.

---

| *Instance Exported |  | DisplaySize |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DisplaySize**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Maximum number of characters required to display data from this column.

---

| *Instance Exported |  | Index |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Index**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Position of current column in the result set.

---

| *Instance Exported |  | isAutoUnique |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isAutoUnique**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if the column contains auto generated unique values.

---

| *Instance Exported |  | isNullable |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isNullable**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if the column can have NULL values.

---

| *Instance Exported |  | isSearchable |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isSearchable**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if the column can be used in an SQL 'WHERE' clause.

---

| *Instance Exported |  | isSigned |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isSigned**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if the column’s data type is a signed numeric.

---

| *Instance Exported |  | isUpdatable |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isUpdatable**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if the column in the result set can be updated. The updatability of the column in the base table on which this result set column is based may be different. Whether a column is updatable can be based on the data type, user privileges, and the definition of the result set itself.

---

| *Instance Exported |  | Length |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Length**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Size of current column.

---

| *Instance Exported |  | Name |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Name**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

Name of current column.

---

| *Instance Exported |  | SQLType |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLType**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Native SQL data type for current column.

---

| *Instance Exported |  | TableName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

TableName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

The name of the table that contains this column. If the table name cannot be determined, then :TableName will contain an empty string.

---

| *Instance Exported |  | ValType |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ValType**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: character



 

 

***Description:** 

Native Xbase++ data type for current column.

---

| *Method |  | String2Usual() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

String2Usual**( cValue )
 






 

***Parameter:**
| cValue |
|---|
***Return value:** 

xValue



 

 

***Description:** 

Converts the specified character string value cValue to the appropriate datatype for this column.

---

#### SQLConnection
| ***Type: | Class |
|---|---|
***Description:** 

Manages an SQL connection to an ODBC driver and a data source. A SQLConnection object is needed before any database operations can be performed.
 

 




 

***See also:** 

Class Methods 
Class Properties 
Connection Life Cycle 
SQL Statement 
Transaction 
Status/Configuration 
Configurable Properties 
Readonly Properties 
 
SqlStatement, SqlSelect, SqlDataSet 
SqlColumn, SqlValue, SqlError
| *** class properties and object properties |  |
|---|---|
|  | Control whether an auto-reconnect is attempted |
|  | Specifies the default maximum buffer size. |
|  | Used to attach additional information to the object as required by the programmer |
|  | Name of the default collation. |
|  | Number of seconds to wait for any request on the connection to complete before returning to the application |
|  | Get final connection string. |
|  | Returns SQLXpp library copyright information |
|  | Name of the current database in use as defined by the data source |
|  | Name of ODBC data source currently connected to |
|  | Force SQL datetime values converted to native Xbase++ date types |
|  | Name of the DBMS product accessed by the driver |
|  | Version of the DBMS product accessed by the driver |
|  | Enable or disable console display of driver error and warning messages |
|  | Returns the environment handle used by the ODBC driver manager |
|  | Most recent result code returned by the ODBC driver |
|  | The name of the file where errors are logged |
|  | Most recent warning or error message returned by the ODBC driver |
|  | A reference to the ODBC connection handle |
|  | Determine if identifiers such as table and column names are case sensitive |
|  | Starting and ending delimiter of a quoted identifier in a SQL statement |
|  | Check if connection object is currently connected to a data source. |
|  | Indicates if connection has been defined as readonly |
|  | Indicates if driver is capable of transaction processing |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value from a table containing a auto-unique field |
|  | Number of seconds to wait for a login request. |
|  | Maximum number of active connections supported by the driver |
|  | Maximum number of active statements allowed by driver on current connection |
|  | Maximum length of a SQL statement allowed by driver on current connection |
|  | Check currently connected datasource supports multiple result sets. |
|  | Codeblock that will be evaluated when an ODBC and/or data source specific error occurs |
|  | Login password as returned by driver |
|  | Setting for statements and queries that fail due to a deadlock, will be automatically resubmitted |
|  | Xbase++ ID number of thread that was used to establish connection for current connection object |
|  | Set transaction isolation. |
|  | Login user name as returned by driver |
|  | Returns SQLXpp library version number as a string |
| *** class methods and object methods |  |
|  | Returns the total number of open connections |
|  | Returns total number of active SQL statements managed by current connection object |
|  | Turns off autocommit and initiates a transaction |
|  | Iterative method of discovering and enumerating the attributes and attribute values required to connect to a data source. |
|  | Close connection |
|  | Commits all open transactions on all open connections |
|  | Commit a pending transaction |
|  | Establishes a new connection and returns a connection object |
|  | Create a new SQLSelect cursor object on the current connection |
|  | Create an instance of the SQLDataSet class on the current connection |
|  | Kills connection object and disconnects from the data source |
|  | Kills all connections that were created in current thread |
|  | Disconnects from the data source |
|  | Alternative method to connect to a data source |
|  | Drops a SQLStatement or SQLSelect object and releases associated memory |
|  | Turns on autocommit and terminates a transaction |
|  | Execute a batch of SQL statements |
|  | Execute the specified SQL statement |
|  | Finds an existing SQLConnection object on current tread |
|  | Returns an array of objects with references to all active SQLConnection instances |
|  | Returns an array of objects with references to all SQLStatement and SQLSelect instances managed by current connection object |
|  | Returns the current setting of a connection attribute |
|  | Return an array of ODBC data sources and drivers available |
|  | Return an array of available ODBC drivers and their attributes as keyword-value pairs |
|  | Returns general information about the driver and data source |
|  | Returns whether or not a transaction is pending |
|  | Loads the 3.x ODBC driver manager and sets environment attributes |
|  | Returns the SQL string as modified by the driver |
|  | Establishes a new connection and returns a connection object |
|  | Create a new SQLStatement on the current connection |
|  | This method will create a read-only SQLDataSet instance using the current connection |
|  | This method attempts to reconnect to a data source. |
|  | Rolls back all open transactions on all open connections |
|  | Void all pending database changes. |
|  | Sets attributes that govern aspects of connections |
|  | Unloads ODBC driver manager |

---

#### Status/Configuration
| ActiveStatements() | Returns total number of active SQL statements managed by current connection object |
|---|---|
| GetActiveStatements() | Returns an array of objects with references to all SQLStatement and SQLSelect instances |
| GetAttribute(nAttribute [,lReturnAsCharacter]) | Returns the current setting of a connection attribute |
| GetInfo(nInfoType) | Returns general information about the driver and data source |
| NativeSQL(cSQLString [,nMaxLen]) | Returns the SQL string as modified by the driver |
| SetAttribute(nAttribute,xValue) | Sets attributes that govern aspects of connections |

---

#### Transaction
| BeginTransaction() | Turns off autocommit and initiates a transaction |
|---|---|
| inTransaction() | Returns whether or not a transaction is pending |
| EndTransaction() | Turns on autocommit and terminates a transaction |
| CommitTransaction() | Commit a pending transaction |
| RollbackTransaction() | Void all pending database changes |

---

| *Instance Exported |  | AutoReconnect |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

AutoReconnect**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Control whether an auto-reconnect is attempted. This property can be used by the programmer to control whether an auto-reconnect is attempted after a dropped connection due to communications link failure. When set to false (.F.), auto-reconnect is disabled. The default is true (.T.).

---

| *Instance Exported |  | BufferSize |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

BufferSize**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Specifies the default maximum buffer size used to retrieve data from cursors created on this connection. Smaller buffer sizes may result in more calls to the driver in order to retrieve the full data, whereas larger buffer sizes will result in greater memory use by the application. It is also possible to specify this property for each cursor column individually (see SQLColumn:bufferSize). 
Default value is: 65536

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

any data type



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Readonly |  | CollationSequence |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CollationSequence**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Name of the default collation for the default character set for this server (for example `ISO 8859-1' or EBCDIC). If this is unknown, an empty string will be returned.

---

| *Access/Assign |  | ConnectionTimeout |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ConnectionTimeout**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Number of seconds to wait for any request on the connection to complete before returning to the application. The driver should return SQLSTATE HYT00 (Timeout expired) anytime that it is possible to time out in a situation not associated with query execution or login. If the value is set to 0 (the default), then there is no timeout.

---

| *Instance Readonly |  | ConnectString |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ConnectString**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Contains the final connection string when :DriverConnect() or :BrowseConnect() was used to establish connection. A connection string consists of keyword-value pairs separated by a semicolon.







 

 

***Example:**
```
"DRIVER=SQL Server;SERVER=(local);UID=sa;PWD=xena;DATABASE=Northwind"
```

---

| *Instance Readonly |  | Copyright |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Copyright**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

String



 

 

***Description:** 

Returns SQLXpp library copyright information.

---

| *Instance Readonly |  | DatabaseName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DatabaseName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Name of the current database in use as defined by the data source.

---

| *Instance Readonly |  | DataSource |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DataSource**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Name of ODBC data source currently connected to.

---

| *Instance Exported |  | DateTimeAsDate |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DateTimeAsDate**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Force SQL datetime values converted to native Xbase++ date types. This attribute can be used to force SQL datetime values (not including timestamps) retrieved on this connection to be converted to native Xbase++ date types. Since Xbase++ does not have a native datetime datatype, the default behaviour is to return datetime values as character strings with complete date and time portions intact. Setting this property to .T. will cause the time portion of a SQL datetime value to be lost in the converstion.

---

| *Instance Readonly |  | DbmsName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DbmsName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Name of the DBMS product accessed by the driver.

---

| *Instance Readonly |  | DbmsVersion |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DbmsVersion**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character in the following form: ##.##.####



 

 

***Description:** 

Version of the DBMS product accessed by the driver. Returned in the following form: ##.##.####

---

| *Instance Exported |  | DisplayErrors |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DisplayErrors**
 






 

***Parameter:**
| True/False |
|---|
***Return value:** 

Logic



 

 

***Description:** 

Enable or disable console display of driver error and warning messages. Setting this to .F. disables display of messages on screen. The most recent driver message is saved in the :ErrorMessage variable.





 

 

***See also:** 

ErrorMessage

---

| *Access |  | EnvHandle |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

EnvHandle**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

Numeric



 

 

***Description:** 

Returns the environment handle used by the ODBC driver manager.

---

| *Instance Readonly |  | ErrorCode |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorCode**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Most recent result code returned by the ODBC driver.

---

| *Instance Exported |  | ErrorLogFile |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorLogFile**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

The name of the file where errors are logged. Default is SQLERROR.LOG. This property is used by the SQLErrorHandler function.

---

| *Access |  | ErrorMessage |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorMessage**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Most recent warning or error message returned by the ODBC driver.

---

| *Instance Readonly |  | Handle |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Handle**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

A reference to the ODBC connection handle.

---

| *Instance Readonly |  | IdentifierCase |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

IdentifierCase**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Determine if identifiers such as table and column names are case sensitive. The following values are possible: **SQL_IC_SENSITIVE, SQL_IC_UPPER, SQL_IC_LOWER, SQL_IC_MIXED**. 
 
 **SQL_IC_SENSITIVE** indicates that identifiers are case sensitive, the rest indicate that they are not sensitive. The three values that are not case-sensitive further describe the case in which identifiers are stored in the system catalog. How identifiers are stored in the system catalog is relevant only for display purposes, such as when an application displays the results of a catalog function; it does not change the case-sensitivity of identifiers.

---

| *Instance Exported |  | IdentifierQuoteChar |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

IdentifierQuoteChar**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Starting and ending delimiter of a quoted identifier in a SQL statement. Identifiers used in SQL statements must always be delimited when reserved words are used for object names or portions of object names, or when using special characters not listed as qualified identifiers (such as a blanks). The standard ANSI quoted identifier is the double quote character.







 

 

***Example:**
```
 oCursor := oConn:Cursor('SELECT * FROM "Blanks in Table Name"')
```

---

| *Access |  | isConnected |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isConnected**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Indicates if connection object is currently connected to a data source. In the event that a connection to a server is lost, it may take a few seconds before :isConnected returns FALSE.

---

| *Instance Readonly |  | isReadOnly |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isReadOnly**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Indicates if connection has been defined as readonly.

---

| *Instance Readonly |  | isTransactionCapable |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isTransactionCapable**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Indicates if driver is capable of transaction processing.

---

| *Instance Exported |  | LastIDSyntax |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

LastIDSyntax**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Provides the SQL SELECT syntax for retrieving the last inserted identity value from a table containing a auto-unique field.







 

 

***Example:**
```
 oConn:LastIDSyntax := "SELECT SCOPE_IDENTITY()" // MS-SQL Server syntax
```

---

| *Instance Exported |  | LoginTimeout |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

LoginTimeout**
 






 

***Parameter:**
| Numeric |
|---|
***Return value:** 

Numeric



 

 

***Description:** 

Number of seconds to wait for a login request to complete before returning to the application. The default is driver-dependent. If the value is set to 0, the timeout is disabled and a connection attempt will wait indefinitely.

---

| *Instance Readonly |  | MaxActiveConnections |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MaxActiveConnections**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Maximum number of active connections supported by the driver. This value can reflect a limitation imposed by either the driver or the data source. If there is no specified limit or the limit is unknown, this value is set to zero.

---

| *Instance Readonly |  | MaxActiveStatements |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MaxActiveStatements**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Maximum number of active statements allowed by driver on current connection. A statement is defined as active if it has results pending, with the term "results" meaning rows from a SELECT operation or rows affected by an INSERT, UPDATE, or DELETE operation. This value can reflect a limitation imposed by either the driver or the data source. If there is no specified limit or the limit is unknown, this value is set to zero.

---

| *Instance Readonly |  | MaxStatementLen |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MaxStatementLen**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Maximum length of a SQL statement allowed by driver on current connection.

---

| *Instance Readonly |  | MultipleResults |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MultipleResults**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

This instance variable will be .T. if the data source currently connected to supports multiple result sets. Batched SQL statements and procedures always return multiple result sets when they include multiple result set-generating statements.

---

| *Instance Exported |  | OnError |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

OnError**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

codeblock



 

 

***Description:** 

Codeblock that will be evaluated when an ODBC and/or data source specific error occurs. Provides the ability to optionally specify a codeblock that will be evaluated when an ODBC and/or data source specific error occurs. When evaluated four parameters will be passed to the codeblock: 
 (1) a reference to the SQLExpress object responsible for the error, 
 (2) a complete text error string including call stack, 
 (3) the ODBC API function return code, and 
 (4) an array of one or more SQLError objects describing the error or diagnostic information. 
 
 Specifying an :OnError codeblock (including a NIL codeblock {||NIL}) will disable the default automatic display of error messages occurring on the target connection.







 

 

***Example:**
```
 oConn:onError := {|oOwner, cError, nRetCode, aErrObj| SQLErrorLog(cError), MsgBox(cError)}
```

---

| *Instance Readonly |  | Password |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Password**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Login password as returned by driver.

---

| *Instance Exported |  | RetryDeadlockVictim |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RetryDeadlockVictim**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

logical



 

 

***Description:** 

Setting for statements and queries that fail due to a deadlock, will be automatically resubmitted. When this property is set to .T. (the default), statements and queries that fail due to a deadlock, will be automatically resubmitted. A deadlock occurs when there is a cyclic dependency between two or more clients for some set of resources.

---

| *Instance Readonly |  | ThreadID |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ThreadID**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Xbase++ ID number of thread that was used to establish connection for current connection object.

---

| *Access/Assign |  | TransactionIsolation |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

TransactionIsolation**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Transaction isolation refers to the ability of a DBMS to shield transactions from the effects of updates performed by other concurrent transactions. Setting transaction isolation levels allows programmers to trade off increased risk of certain integrity problems with support for greater concurrent access to data. Each isolation level offers more isolation than the previous level, but does so by holding more restrictive locks for longer periods. The transaction isolation levels are: 
 
 ** SQL_TXN_READ_UNCOMMITTED** 
 Implements a dirty read where no shared locks are issued and no exclusive locks are honored. When this option is set, it is possible to read uncommitted or dirty data; values in the data can be changed and rows can appear or disappear in the data set before the end of the transaction. This is the least restrictive of the four isolation levels. Transactions running at this level are usually read-only. 
 
 **SQL_TXN_READ_COMMITTED** 
 Specifies that shared locks are held while the data is being read to avoid dirty reads, but the data can be changed before the end of the transaction, resulting in nonrepeatable reads or phantom data. 
 
 **SQL_TXN_REPEATABLE_READ** 
 Locks are placed on all data that is used in a query, preventing other users from updating the data, but new phantom rows can be inserted into the data set by another user and are included in later reads in the current transaction. Because concurrency is lower than the default isolation level, use this option only when necessary. 
 
 **SQL_TXN_SERIALIZABLE** 
 Places a range lock on the data set, preventing other users from updating or inserting rows into the data set until the transaction is complete. This is the most restrictive of the four isolation levels. Because concurrency is lower, use this option only when necessary.

---

| *Instance Readonly |  | UserName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UserName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

character



 

 

***Description:** 

Login user name as returned by driver.

---

| *Instance Readonly |  | Version |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Version**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

String



 

 

***Description:** 

Returns SQLXpp library version number as a string.

---

| *Method |  | ActiveConnections() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ActiveConnections**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nConnectionOpen



 

 

***Description:** 

Returns the total number of open connections.

---

| *Method |  | ActiveStatements() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ActiveStatements**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nStatements



 

 

***Description:** 

Returns total number of active SQL statements managed by current connection object.

---

| *Method |  | BeginTransaction() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

BeginTransaction**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Turns off autocommit and initiates a transaction. Once started a transaction can be committed by 
 calling the method :CommitTransaction() or :EndTransaction() or it can be aborted 
by calling the method :RollbackTransaction() 




 

 

***Hint:**
** NOTE: Nested transactions are not supported. **

---

| *Method |  | BrowseConnect() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

BrowseConnect**(cConnectString, bConnectBlock, [lReadOnly] )
 






 

***Parameter:**
| cConnectString |  | A connection request string. When passed by reference the return value will contain the completed connection string. A connection string consists of keyword-value pairs separated by a semicolon. The initial connection string must containg either a 'DSN' or 'DRIVER' keyword-value pair. For example, if the following connection request is specified: "DRIVER=SQL Server" The driver may return the following string to the bConnectBlock codeblock: "SERVER:Server={web,dev,sales};UID:Login ID=?;PWD:Password=?;*APP:AppName=?;*WSID:WorkStation ID=?" The codeblock may then modify this string as follows: "SERVER=sales;UID=James;PWD=BlueJay;APP=;WSID=" The driver uses this information to connect to the sales server as James with the password BlueJay, and then returns the following string back to the codeblock: "*DATABASE:Database={Employees,History,Orders}" The codeblock modifies the string by selecting the Orders database: "DATABASE=Orders" This is the final piece of information the driver needs to connect to the data source. BrowseConnect returns .T. and cConnectString contains the completed connection string: "DRIVER=SQL Server;SERVER=Sales;UID=James;PWD=BlueJay;APP=;WSID=;DATABASE=Orders" |
|---|---|---|
| bConnectBlock |  | Codeblock to execute for each iteration until a connection is established. The purpose of the codeblock is to process the connection string that is passed to it by reference from the driver. The codeblock must return a logical value, if it returns .F. then the connection request will be cancelled. |
| lReadOnly |  | This is an optional parameter that can be set to .T. in order to establish a read only connection. This mode can be used to optimize locking strategies, transaction management, or other areas as appropriate to the driver or data source. Note that a read only connection may not be supported by all drivers. |
***Return value:** 

lSuccess



 

 

***Description:** 

BrowseConnect provides an iterative method of discovering and enumerating the attributes and attribute values required to connect to a data source. A codeblock bConnectBlock is used to process the successive levels of attributes and attribute values returned by the driver. When all levels have been enumerated, a connection to the data source is completed, cConnectString will contain the complete connection string and the method will return .T. Note; if an open connection already exists on t he current object when this method is called, the open connection will be disconnected. This method can be used to: 
1. Build custom dialog boxes to prompt for connection information. 
2. Browse the system for data sources that can be used by a particular driver, possibly in several steps. For example, the user might first browse the network for servers and, after choosing a server, browse the server for databases accessible by the driver.







 

 

***Example:**
```
cConnection := "DRIVER=SQL Server"oConn := SQLConnection():new()oConn:BrowseConnect( @cConnection, {|cConn| GetUserInput(@cConn)} )
```

---

| *Method |  | Close() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Close**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Close connection. Same as :UnloadDriver()





 

 

***See also:** 

UnloadDriver

---

| *Method |  | CommitAllTransactions() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CommitAllTransactions**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Commits all open transactions on all open connections.

---

| *Method |  | CommitTransaction() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CommitTransaction**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccress



 

 

***Description:** 

Commit a pending transaction.

---

| *Method |  | Connect() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Connect**( [cDataSource], [cUserName], [cPassword], [lReadOnly] )
 






 

***Parameter:**
| cDataSource |
|---|
| cUserName |
| cPassword |
| lReadOnly |
***Return value:** 

lSuccess



 

 

***Description:** 

Establishes a new connection and returns a connection object. If a connection is already active on the current connection object it will first be disconnected. Setting lReadOnly to .T. establishes a connection that is not required to support SQL statements that cause updates to occur. This mode can be used to optimize locking strategies, transaction management, or other areas as appropriate to the driver or data source.





 

 

***See also:** 

GetDataSources

---

| *Method |  | Cursor() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cursor**( [cSQLStatement], [nConcurrency], [nCursorType] )
 






 

***Parameter:**
| cSQLStatement |
|---|
| nConcurrency |
| nCursorType |
***Return value:** 

Object oSqlSelect



 

 

***Description:** 

Create a new SQLSelect cursor object on the current connection. A cursor can also be created directly as follows: 
oCursor := SQLSelect():new(cSQLStatement, oConnection, nConcurrency, nCursorType) 
Refer to the SQLSelect:new() method for further information on parameter values.

---

| *Method |  | DataSet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DataSet**([xSQLSelect], [xSQLParam], [aPrimaryKey], [nMaxRows], [abAddCols], [bFilter], [lTrim], [lDateTimeAsDate], [lReadOnly] )
 






 

***Parameter:**
| xSQLSelect |
|---|
| xSQLParam |
| aPrimaryKey |
| nMaxRows |
| abAddCols |
| bFilter |
| lTrim |
| lDateTimeAsDate |
| lReadOnly |
***Return value:** 

Object oSqlDataSet



 

 

***Description:** 

Create an instance of the SQLDataSet class on the current connection. A dataset object can also be created directly as follows: 
oDataSet := SQLDataSet():new(xSQLSelect, oConnection, xSQLParam, aPrimaryKey, nMaxRows, abAddCols, bFilter, lTrim, lDateTimeAsDate, lReadOnly ) 
Refer to the SQLDataSet:new() method for further information on parameter values.

---

| *Method |  | Destroy() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Destroy**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Kills connection object and disconnects from the data source. All open SQL statements on the current connection are automatically dropped and associated memory is released.

---

| *Method |  | DestroyContext() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DestroyContext**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Kills all connections that were created in current thread. By default a codeblock that calls this method is automatically assigned to the current thread's :atEnd ivar when the ivar is empty. This ensures that all connections (and statements created on that connection) are properly destroyed at thread termination.

---

| *Method |  | Disconnect() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Disconnect**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Disconnects from the data source. All open SQL statements on the current connection are automatically dropped and associated memory is released.

---

| *Method |  | DriverConnect() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DriverConnect**([nWindowHandle], [cConnectString], [nDriverCompletion], [lReadOnly] )
 






 

***Parameter:**
| nWindowHandle |  | Handle of the parent window. Only needed if the method is required to display dialog boxes |
|---|---|---|
| cConnectString |  | A full, partial or empty connect string. This parameter may be passed by reference, in this case the return value will contain the completed connection string. A connection string consists of keyword-value pairs separated by a semicolon, example: "DRIVER=SQL Server;SERVER=(local);UID=Boris;PWD=;DATABASE=Northwind" "DSN=XYZ Corp;UID=Gomez;PWD=Sesame;UIDDBMS=JGomez;PWDDBMS=Shazam;" "DSN=Xtreme sample data;UID=;PWD=" Please consult the documentation supplied with your ODBC driver for driver specific connection information. |
| nDriverCompletion |  | Flag that indicates whether the driver manager must prompt for more connection information. If cConnectString is empty, the default is ***SQL_DRIVER_PROMPT, otherwise the default is ***SQL_DRIVER_COMPLETE_REQUIRED. The following options defined in SQLEXT.CH are available: SQL_DRIVER_PROMPT - The driver presents a dialog box listing all data sources that have been installed. The user can choose which one to connect to. SQL_DRIVER_COMPLETE - If the connection string cConnectString contains enough information, the driver will connect to that source; otherwise, a dialog box will be presented to prompt for information. SQL_DRIVER_COMPLETE_REQUIRED - Behaves like SQL_DRIVER_COMPLETE, except that the driver disables the controls for any information that is not required to connect. SQL_DRIVER_NOPROMPT - Establishes a connection only if the connection string cConnectString contains enough information |
| lReadOnly |  | This is an optional parameter that can be set to .T. in order to establish a read only connection. This mode can be used to optimize locking strategies, transaction management, or other areas as appropriate to the driver or data source. Note that a read only connection may not be supported by all drivers. |
***Return value:** 

lSuccess



 

 

***Description:** 

Alternative method to connect to a data source. Any open connection that already exists on the current object when this method is called will be disconnected. This method can be used to: 
1. Establish a connection using a connection string that contains the data source name, one or more user IDs, one or more passwords, and other information required by the data source. 
2. Establish a connection using a partial connection string or no additional information; in this case, the driver can prompt the user for connection information. 
3. Establish a connection to a data source that is not defined in the system information. If the application supplies a partial connection string, the driver can prompt the user for connection information. 
4. Establish a connection to a data source using a connection string constructed from the information in a .dsn file.

---

| *Method |  | DropStatement() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DropStatement**( oStmt )
 






 

***Parameter:**
| oStmt |
|---|
***Return value:** 

self



 

 

***Description:** 

Drops a SQLStatement or SQLSelect object and releases associated memory. A SQL Statement object can also dropped as follows: 
oStmt:destroy() 




 

 

***Hint:**
** It is very important that all SQLStatement objects, including objects subclassed from the SQLStatement class, are explicitly destroyed when no longer needed. Otherwise the client application (and possibly server) will consume more and more memory and may eventually run out of ODBC statement handles. **

---

| *Method |  | EndTransaction() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

EndTransaction**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSucces



 

 

***Description:** 

Turns on autocommit and terminates a transaction.

---

| *Method |  | ExecuteScript() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ExecuteScript**( cSQLScript )
 






 

***Parameter:**
| cSQLScript |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Execute a batch of SQL statements. Upon completion, the method returns .T. when the entire script is executed successfully and .F. otherwise.







 

 

***Example:**
```
 TEXT INTO cScript WRAP   // find all unused lot numbers and save to a temp table   SELECT * INTO _tmpprodmstr FROM PRODMSTR WHERE PRODMSTR.PRODUCT <> PRODMSTR.EXTENDED   AND NOT EXISTS (SELECT BL.EXTENDED FROM BINLOCAT BL WHERE BL.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT PD.EXTENDED FROM PICKDETL PD WHERE PD.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT PL.EXTENDED FROM PICKLOC PL WHERE PL.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT RD.EXTENDED FROM RECVDETL RD WHERE RD.EXTENDED = PRODMSTR.EXTENDED)   GO   -- remove client base version from the temporary table   DELETE FROM _tmpprodmstr WHERE ( CLIENTNAME IS NOT NULL OR CLIENTNAME <> '' )   AND (EXTENDED = RTRIM( PRODUCT) + space(20 - len(PRODUCT)) + '/' + CLIENTNAME )   GO   -- delete unused lots from prodmstr   DELETE FROM PRODMSTR   WHERE EXISTS (SELECT * FROM _tmpprodmstr WHERE EXTENDED = PRODMSTR.EXTENDED)   GOENDTEXToConn:ExecuteScript(cScript)
```

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( cSQLStatement, [aParameters] )
 






 

***Parameter:**
| cSQLStatement |
|---|
| aParameters |
***Return value:** 

nRowsAffected | -1 | SQL_XPP_WARNING | SQL_XPP_ERROR



 

 

***Description:** 

Execute the specified SQL statement. Use this method if the statement is to be executed only once. The only advantage being; it requires less lines of code than creating a new SQLStatement object and subsequently destroying it.

---

| *Method |  | FindConnection() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FindConnection**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

oSqlConnection / NIL



 

 

***Description:** 

Finds an existing SQLConnection object on current tread. If an active connection does not exist on the current thread, the method returns NIL

---

| *Method |  | GetActiveConnections() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetActiveConnections**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

array: aConnectionObjects



 

 

***Description:** 

Returns an array of objects with references to all active SQLConnection instances.

---

| *Method |  | GetActiveStatements() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetActiveStatements**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

aStatementObjects



 

 

***Description:** 

Returns an array of objects with references to all SQLStatement and SQLSelect instances managed by current connection object.

---

| *Method |  | GetAttribute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetAttribute**( nAttribute [, lReturnAsCharacter] )
 






 

***Parameter:**
| nAttribute |
|---|
| lReturnAsCharacter |
***Return value:** 

xValue



 

 

***Description:** 

Returns the current setting of a connection attribute. When lReturnAsCharacter is specified as .T., the return value will be a character string, otherwise the return value will be a numeric. 
Refer to the Microsoft ODBC API for SQLGetConnectAttr.

---

| *Method |  | GetDataSources() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetDataSources**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

array: { {DSN1, Driver1}, {DSN2, Driver2},... }



 

 

***Description:** 

Return an array of ODBC data sources and drivers available

---

| *Method |  | GetDrivers() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetDrivers**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

array: { {Driver1, Attributes1}, {Driver2, Attributes2},... }



 

 

***Description:** 

Return an array of available ODBC drivers and their attributes as keyword-value pairs.

---

| *Method |  | GetInfo() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetInfo**( nInfoType )
 






 

***Parameter:**
| nInfoType |
|---|
***Return value:** 

cInfoString



 

 

***Description:** 

Returns general information about the driver and data source. Refer to the Microsoft ODBC API for SQLGetInfo.

---

| *Method |  | inTransaction() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

inTransaction**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lReturn



 

 

***Description:** 

Returns whether or not a transaction is pending.

---

| *Method |  | LoadDriver() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

LoadDriver**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Loads the 3.x ODBC driver manager and sets environment attributes. Note this is automatically done at class initialization, you only need to call this method if the driver manager was unloaded.

---

| *Method |  | NativeSQL() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

NativeSQL**( cSQLString [, nMaxLen] )
 






 

***Parameter:**
| cSQLString |
|---|
| nMaxLen |
***Return value:** 

cNativeSQLString



 

 

***Description:** 

Returns the SQL string as modified by the driver. The SQL statement is not executed. The maximum length of the returned string can be specified by nMaxLen, the default is 1024 bytes.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [cDataSource], [cUserName], [cPassword], [lReadOnly] )
 






 

***Parameter:**
| cDataSource |
|---|
| cUserName |
| cPassword |
| lReadOnly |
***Return value:** 

self



 

 

***Description:** 

Establishes a new connection and returns a connection object. Setting lReadOnly to .T. establishes a connection that is not required to support SQL statements that cause updates to occur. This mode can be used to optimize locking strategies, transaction management, or other areas as appropriate to the driver or data source.

---

| *Method |  | NewStatement() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

NewStatement**( [cSQLStatement] )
 






 

***Parameter:**
| cSQLStatement |
|---|
***Return value:** 

Object oSqlStatement



 

 

***Description:** 

Create a new SQLStatement on the current connection. A statement object can also be created directly as follows: 
oStmt := SQLStatement():new(cSQLStatement, oConnection)

---

| *Method |  | RDataSet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RDataSet**( [xSQLSelect], [xSQLParam], [aPrimaryKey], [nMaxRows], [abAddCols], [bFilter], [lTrim], [lDateTimeAsDate] )
 






 

***Parameter:**
| xSQLSelect |
|---|
| xSQLParam |
| aPrimaryKey |
| nMaxRows |
| abAddCols |
| bFilter |
| lTrim |
| lDateTimeAsDate |
***Return value:** 

Object oSqlDataSet



 

 

***Description:** 

This method will create a read-only SQLDataSet instance using the current connection. It is equivalent to calling :DataSet() with the lReadOnly parameter set to .T. A read-only dataset will consume nearly 50% less memory on the client-side vs. an updatable dataset.

---

| *Method |  | Reconnect() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Reconnect**( [lForceReconnect], [nConnectionTimeout])
 






 

***Parameter:**
| lForceReconnect |
|---|
| nConnectionTimeout |
***Return value:** 

lSuccess



 

 

***Description:** 

This method attempts to reconnect to a data source if an existing connection has been lost. The method will not drop any SQLStatement objects that have been previously defined on this connection. If the connection is re-established, it should be theoretically possible to re-execute any failed commands and continue as if the connection was never lost. Executing this method when an active connection already exists, performs no action. If an active connection already exists and lForceReconnect is NIL or .F., then no action is performed, to force a reconnect in this case, set lForceReconnect to .T. 
 
If supported by the driver, a connection timeout may be specified by setting nConnectionTimeout to the number of seconds to wait for a request on the connection to complete before returning to the application. The driver should return SQLSTATE HYT00 (Timeout expired) anytime that it is possible to time out in a situation not associated with query execution or login. If the value is set to 0 (the default), then there is no timeout.

---

| *Method |  | RollbackAllTransactions() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RollbackAllTransactions**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Rolls back all open transactions on all open connections.

---

| *Method |  | RollbackTransaction() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RollbackTransaction**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Void all pending database changes made after calling :BeginTransaction()







 

 

***Example:**
```
oConn:BeginTransaction()oStmt := oConn:NewStatement()oStmt:OnError := {||Break()}BEGIN SEQUENCE   // move order into history tables   oStmt:SQLString := "INSERT INTO ORD_HIST SELECT * FROM ORD WHERE ORD_NUM='12345'"   oStmt:Execute()   oStmt:SQLString := "INSERT INTO ORD_DETAIL_HIST SELECT * FROM ORD_DETAIL WHERE ORD_NUM='12345'"   oStmt:Execute()   // delete the order   oStmt:SQLString := "DELETE FROM ORD WHERE ORD_NUM='12345'"   oStmt:Execute()   oStmt:SQLString := "DELETE FROM ORD_DETAIL WHERE ORD_NUM='12345'"   oStmt:Execute()   // if we get here, commit the transaction   oConn:CommitTransaction()RECOVER   // an error occured, void transaction and log error   oConn:RollbackTransaction()   SQLErrorLog("ERROR: Delete order failed, transaction rolled back")ENDSEQUENCEoConn:EndTransaction()oStmt:Destroy()
```

---

| *Method |  | SetAttribute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SetAttribute**( nAttribute, xValue )
 






 

***Parameter:**
| nAttribute |
|---|
| xValue |
***Return value:** 

lSuccess



 

 

***Description:** 

Sets attributes that govern aspects of connections. Refer to the Microsoft ODBC API for SQLSetConnectAttr.

---

| *Method |  | UnloadDriver() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UnloadDriver**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Unloads ODBC driver manager. Commits all transactions, closes all open connections and unloads ODBC driver manager.

---

#### SQLDataSet
| ***Type: | Class |
|---|---|
***Description:** 

Manages static client side cursors. When instantiated, this class will open the fastest and least expensive (read-only, forward) server side cursor, retrieve the entire result set into memory and then close the server side cursor in order to reduce server resources. Once the result set is retrieved, this class provides very fast; forward and backward scrolling through the dataset and allows relations to be built between other SQLDataSet cursors that may be connected to different data sources.
 

 




 

***See also:** 

Class Methods 
Life Cycle 
Managing Columns 
Record Movement 
Get/Set Data 
Configurable Properties 
Readonly Properties 
 
SqlConnection, SqlStatement, SqlSelect 
SqlColumn, SqlValue, SqlError
| *** class properties and object properties |  |
|---|---|
|  | Define a codeblock filter condition. |
|  | Used to attach additional information to the object as required by the programmer |
|  | Reference to the parent SQLConnection object |
|  | Reference to the base SQLSelect object |
|  | Codeblock that will filter out rows of data. |
|  | Check for SQL datetime values inside the dataset. |
|  | Most recent result code returned by the ODBC driver |
|  | Most recent warning or error message returned by the ODBC driver |
|  | Indicates if query was cancelled from an external thread |
|  | Indicates completion of background fetch data thread initiated by the :ExecuteAsync() method |
|  | Dataset uses a smaller memory footprint |
|  | Check for trimmed character fields in dataset. |
|  | Check if result set was truncated. |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value. |
|  | Get/Set the maximum number of rows to read into the dataset |
|  | Set/get codeblock evaluated when an ODBC and/or data source specific error occurs |
|  | Timeout for execution an SQL query |
|  | Stores a count of the total number of rows affected by the last :Commit() operation |
|  | A numeric array indicating column positions by which dataset set is sorted |
|  | Determine the parameter(s) that will be used for executing the SQL 'SELECT' query. |
|  | The SQL 'SELECT' string used to build the dataset |
| *** class methods and object methods |  |
|  | Add a column of data to dataset |
|  | Append one or more rows of data to the dataset |
|  | Get or set execution priority of the background fetch data thread initiated by :ExecuteAsync() |
|  | Returns |
|  | Undo changes made to a specific row within the dataset |
|  | This method may be used by an external thread to signal the current thread to stop fetching data |
|  | Clears all relations previously defined with :SetRelation |
|  | Clear out all data in current as well as child datasets linked through a relation |
|  | Save changes to source table |
|  | Remove the specified column from the dataset |
|  | Remove all empty columns from the dataset |
|  | Remove the specified row from the dataset |
|  | Only for compatibility |
|  | Clear out all data in current as well as child datasets linked through a relation |
|  | Returns |
|  | Fetch data from server into client side cursor using a background thread |
|  | Maintains compatibility with the SQLSelect class. |
|  | Fast version of :FieldGet. |
|  | Get the count of the number of columns in the dataset |
|  | Fetch data from server into client side cursor |
|  | Retrieve the contents of the specified column |
|  | Get the name of the specified column |
|  | Get the position of a specified column within the result set |
|  | Assign a value to the specified column within the result set |
|  | Get an entire column from the dataset as an array |
|  | Get a reference to the base SQLColumn object |
|  | Position the row pointer on the last row of the result set |
|  | Position the row pointer on the specified row number |
|  | Position the row pointer on the first row of the result set |
|  | Insert one or more rows of data into the dataset |
|  | Determine if the specified column is empty as defined by the Xbase++ function Empty(). |
|  | Check if specified column is NULL |
|  | Indicates if current row in dataset has been modified |
|  | Sequentially search for axbFind within the dataset |
|  | This method is provided to maintain compatibility with the SQLSelect class |
|  | Creates a new instance of the SQLDataSet class used for managing a client-side cursor |
|  | Returns a count of the number of rows in the dataset |
|  | Pointer to current row position in dataset |
|  | Get an entire row from the dataset as an array |
|  | Modify an entire row within the dataset with the contents of the passed array aRowValues |
|  | Import a new row or refresh an existing row in the dataset. |
|  | Signal object to refetch data. |
|  | Perform a fast binary search for axValue within a sorted dataset |
|  | Specify a column or array of columns to be used as a unique index in searched updates and deletes |
|  | Adds a relation to a child SQLDataSet object |
|  | Move forward or backward relative to the current row |
|  | Codeblock that is used to move the row pointer of the cursor |
|  | Sort the dataset |
|  | Maintains compatibility with the SQLSelect class. |

---

| *Instance Exported |  | BrowseFilter |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

BrowseFilter**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current codeblock



 

 

***Description:** 

This property can be used to define a codeblock filter condition that determines the logical visibility of rows in the current dataset. When the codeblock returns .T. (true), the current dataset row is visible. Dataset rows where the codeblock returns .F. (false), are not logically visible, and are skipped during all row positioning operations with the exception of :GoTo() which allows access to rows that do not match the filter condition. 
 
 After a filter condition has been assigned to :BrowseFilter, the row pointer must be moved at least once to guarantee that the current row matches the filter condition. This is generally done by a call to the :GoTop() method which positions the row pointer to the first dataset row matching the filter condition. When no matching rows are available, :RecNo() will return 0 (zero), and both :Bof() and :Eof() will return .T. (true). To clear the filter condition, set :BrowseFilter to NIL. 
 
 When evaluated three parameters are passed to the codeblock:
| (1) | an array element referencing the current dataset row, |
|---|---|
| (2) | an integer numeric value representing the current row position within the dataset, and |
| (3) | an object reference to the SQLDataSet object. |
***Hint:**
** When a filter contains a character expression and the exact equals operator (==) is not used, then the filter condition is dependant on the settings of SET EXACT, SET LEXICAL and SET COLLATION. **





 

 

***Example:**
```
// display only rows with the word "BIKE" in the customer name// using :FieldGet()oDataSet:BrowseFilter := {|aRow,nRow,oData| "BIKE" $ upper(oData:FieldGet("customer name"))}// using direct array access (faster)nField := oDataSet:FieldPos("customer name")oDataSet:BrowseFilter := {|aRow,nRow,oData| "BIKE" $ upper(aRow[nField])}
```

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Readonly |  | Connection |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Connection**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: SQLConnection object



 

 

***Description:** 

Reference to the parent SQLConnection object.

---

| *Instance Readonly |  | Cursor |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cursor**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: SQLSelect object



 

 

***Description:** 

Reference to the base SQLSelect object.

---

| *Instance Exported |  | CustomFilter |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CustomFilter**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: codeblock



 

 

***Description:** 

This property is used to define a codeblock that will filter out rows of data as they are fetched from the data source. A temporary SQLSelect object is passed as a single parameter to the codeblock, if the codeblock returns .T., the current SQLSelect row is fetched otherwise the row is skipped.



 

 

***Hint:**
** When a filter contains a character expression and the exact equals operator (==) is not used, then the filter condition is dependant on the settings of SET EXACT, SET LEXICAL and SET COLLATION. **





 

 

***Example:**
```
// fetch all rows where the IP_NUMBER matches an internal list of bad IP numbersoDataSet:CustomFilter := {|oCursor| AScan(aBadIP, oCursor:FieldGet('IP_NUMBER')) > 0}
```

---

| *Access |  | DateTimeAsDate |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DateTimeAsDate**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: logical



 

 

***Description:** 

When this property is .T. it indicates that the dataset may contain SQL datetime values (not including timestamps) that have been converted to native Xbase++ date types. In such a case, the time portion of a SQL datetime value will be lost in the conversion. When this property is .F., it indicates that SQL datetime values are represented as character strings with complete date and time information.

---

| *Access |  | ErrorCode |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorCode**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: numeric



 

 

***Description:** 

Most recent result code returned by the ODBC driver.





 

 

***See also:** 

ErrorMessage

---

| *Access |  | ErrorMessage |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorMessage**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: character



 

 

***Description:** 

Most recent warning or error message returned by the ODBC driver.





 

 

***See also:** 

ErrorCode

---

| *Instance Exported |  | isCancelled |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isCancelled**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

Indicates if query was cancelled from an external thread.

---

| *Instance Readonly |  | isFinished |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isFinished**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: logical



 

 

***Description:** 

Indicates completion of background fetch data thread initiated by the :ExecuteAsync() method.

---

| *Instance Exported |  | isReadOnly |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isReadOnly**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: logical



 

 

***Description:** 

If .T., dataset uses a smaller memory footprint. When set to .T., dataset uses a smaller memory footprint however changes cannot be commited to the source database. Executing :commit() will return .F. and result in no action.

---

| *Instance Readonly |  | isTrimmed |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isTrimmed**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: logical



 

 

***Description:** 

Indicates if character fields in dataset have been stored in a trimmed format in order to conserve memory. Fixed length fields are automatically padded to their correct length when the field is accessed using the :FieldGet() method. A potential problem however arises when variable length fields are used, since it is impossible to determine if a field had any trailing blank characters. This property can only be defined when the SQLDataSet object is instantiated, see :New(... [lTrim],...)

---

| *Instance Readonly |  | isTruncated |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isTruncated**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: logical



 

 

***Description:** 

Indicates if result set was truncated as a result of: being cancelled from an external thread, or :MaxRows exceeded, or :QueryTimeout expired.

---

| *Access/Assign |  | LastIDSyntax |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

LastIDSyntax**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

Provides the SQL SELECT syntax for retrieving the last inserted identity value from a base table containing a auto-unique field. Note that there is a performance penalty for retrieving auto-unique values since a query must be executed after each INSERT statement. To disable this functionality set this property to NIL.







 

 

***Example:**
```
oDataSet:LastIDSyntax := "SELECT LAST_INSERT_ID()" // MySQL syntax
```

---

| *Instance Exported |  | MaxRows |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MaxRows**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Get/Set the maximum number of rows to read into the dataset. If the value is NIL or less than zero, then the entire result set is retrieved, otherwise if the number of rows in the result set is greater than :MaxRows, the result set is truncated and :isTruncated will be set to .T.

---

| *Access/Assign |  | OnError |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

OnError**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: codeblock



 

 

***Description:** 

Set/get codeblock evaluated when an ODBC and/or data source specific error occurs. Provides the ability to optionally specify a codeblock that will be evaluated when an ODBC and/or data source specific error occurs. When evaluated four parameters will be passed to the codeblock:
| (1) | a reference to the SQLExpress object responsible for the error, |
|---|---|
| (2) | a complete text error string including call stack, |
| (3) | the ODBC API function return code, and |
| (4) | an array of one or more SQLError objects describing the error or diagnostic information. |
Specifying an :OnError codeblock (including a NIL codeblock {||NIL}) will disable the default automatic display of error messages occurring on the target SQLDataSet object. Note that the SQLDataSet object will automatically inherit the :OnError property from it's parent connection object when initialized.







 

 

***Example:**
```
oDataSet:onError := {|oOwner, cError, nRetCode, aErrObj| SQLErrorLog(cError), MsgBox(cError)}
```

---

| *Access/Assign |  | QueryTimeout |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

QueryTimeout**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: integer numeric



 

 

***Description:** 

Timeout for execution an SQL query. Get/Set the number of seconds to wait for an SQL query to execute before returning to the application. If the value is equal to 0 (default), then there is no timeout. If the query takes longer than the specified number of seconds, the result set is truncated and :isTruncated will be set to .T.

---

| *Instance Readonly |  | RowsUpdated |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RowsUpdated**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: numeric



 

 

***Description:** 

Stores a count of the total number of rows affected by the last :Commit() operation.

---

| *Instance Exported |  | SortOrder |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SortOrder**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: array of numeric values



 

 

***Description:** 

A numeric array indicating column positions by which dataset set is sorted. A dataset can be sorted on the server-side by including an 'ORDER BY' clause in the SQL SELECT statement, or it can be sorted on the client-side by using the :Sort() method. A sorted dataset can be quickly searched by using the :Seek() method.

---

| *Instance Exported |  | SQLParameters |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLParameters**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

This property designates the parameter(s) that will be used for executing the SQL 'SELECT' query. If the SQL statement does not contain parameter markers then :SQLParameters should be NIL. A parameter marker is a variable in an SQL statement that is represented by a question mark (?), example: 
 SELECT RowID, * FROM Orders WHERE CustId=? AND DateReq=?/ 
 
 SQLParameters can be represented either as a simple datatype (in the case that there is only one parameter marker), as an array containing the parameter values, or as a codeblock which when evaluated returns either a simple datatype or an array of parameter values.

---

| *Instance Readonly |  | SQLString |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLString**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: character



 

 

***Description:** 

The SQL 'SELECT' string used to build the dataset.

---

| *Method |  | AddColumn() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

AddColumn**( cName, [bDataLink] )
 






 

***Parameter:**
| cName |  | name of the new column that will be used to reference the column using :FieldGet and :FieldPut. |
|---|---|---|
| bDataLink |  | optional codeblock that will be used to fill the column with data, if not specified the new column will be empty. |
***Return value:** 

self



 

 

***Description:** 

Add a column of data to dataset. cName is the name of the new column that will be used to reference the column using :FieldGet and :FieldPut. bDataLink is an optional codeblock that will be used to fill the column with data, if not specified the new column will be empty.

---

| *Method |  | Append() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Append**( [xVal] )
 






 

***Parameter:**
| xVal |
|---|
***Return value:** 

self



 

 

***Description:** 

Append one or more rows of data to the dataset. The optional parameter xVal can be specified as follows (if not specified, one blank record is appended):
| 1. | Another SQLDataSet object with same structure - all data from new object will be appended. |
|---|---|
| 2. | Array of records, example: { {record1}, {record2},... } |
| 3. | Array of data, example: { field1, field2, field3,... } |
| 4. | Numeric indicating the number of blank records to append. |
***See also:** 

Insert

---

| *Method |  | AsyncPriority() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

AsyncPriority**( [nPriority] )
 






 

***Parameter:**
| Return: nPriority \| NIL |
|---|
***Description:** 

Get or set execution priority of the background fetch data thread initiated by :ExecuteAsync(). The optional parameter nPriority can be specified in order to set the priority of the background thread. If not provided, the method returns the current priority. The method returns NIL if a background thread does not exist, or if the specified priority could not be set. 
 
 Constants for nPriority are defined in the Xbase++ THREAD.CH include file. Please refer to the Xbase++ documentation for additional information.

---

| *Method |  | Bof() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Bof**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lAtBof



 

 

***Description:** 

Returns .T. when the row pointer is at top of result set.

---

| *Method |  | CancelUpdate() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CancelUpdate**( [nRow] )
 






 

***Parameter:**
| nRow |
|---|
***Return value:** 

self



 

 

***Description:** 

Undo changes made to a specific row within the dataset. If nRow is not not specified, the current row will be used. Note that changes can be undone only if the :UpdateRow() or :Commit() methods have not been executed.

---

| *Method |  | Cancel() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cancel**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lIsCancelled



 

 

***Description:** 

This method may be used by an external thread to signal the current thread to stop fetching data. When this happens the property :isCancelled will be set to .T.

---

| *Method |  | ClearRelation() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ClearRelation**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Clears all relations previously defined with :SetRelation.

---

| *Method |  | Close() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Close**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

.T.



 

 

***Description:** 

Clear out all data in current as well as child datasets linked through a relation. Use this method to release memory allocated to data without destroying the dataset object.



 

 

***Hint:**
** Same as :Destroy() **



 

 

***See also:** 

Destroy

---

| *Method |  | Commit() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Commit**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Save changes to source table. The method returns .T. if all changes have been successfully applied to the physical table.

---

| *Method |  | DelColumn() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DelColumn**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

self



 

 

***Description:** 

Remove the specified column from the dataset.

---

| *Method |  | DelEmptyColumns() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DelEmptyColumns**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Remove all empty columns from the dataset. An empty column is one where all of it's data is empty as defined by the Xbase++ function Empty(). This method can be used to reduce the memory occupied by the dataset, it can be especially useful in creating efficient Internet applications that generate HTML pages on the fly.

---

| *Method |  | Delete() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Delete**( [nRow] )
 






 

***Parameter:**
| nRow |
|---|
***Return value:** 

self



 

 

***Description:** 

Remove the specified row from the dataset. If nRow is not specified, the current row will be deleted.





 

 

***See also:** 

Deleted

---

| *Method |  | Deleted() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Deleted**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

.F.



 

 

***Description:** 

Only for compatibility. Method always returns .F. since rows are physically removed from the dataset as soon as the :Delete() method is called.





 

 

***See also:** 

Delete

---

| *Method |  | Destroy() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Destroy**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Clear out all data in current as well as child datasets linked through a relation. Use this method to release memory allocated to data without destroying the dataset object.



 

 

***Hint:**
** Same as :Close() **



 

 

***See also:** 

Close

---

| *Method |  | Eof() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Eof**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lAtEof



 

 

***Description:** 

Returns .T. when the row pointer is at bottom of result set.

---

| *Method |  | ExecuteAsync() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ExecuteAsync**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nSuccess



 

 

***Description:** 

Fetch data from server into client side cursor using a background thread. The method returns as soon as the background thread is started, allowing the main thread to continue and possibly display a partial result set to the user. By default, the background thread will run at a low priority, however this can be changed at any time using the :AsyncPriority method. Progress of the background thread may be monitored by other threads using the :RecCount() method. As more data is fetched, the RecCount will increase. Once the entire result set is fetched, the :isFinished property will be set to .T. 
 
 The method returns one of the following numeric return values:
| 1 | the DBMS has returned a non-empty result set. |
|---|---|
| 0 | the DBMS has returned an empty result set. |
| -1 | no data has been fetched. |
| -2 | an error occurred while trying to generate a result set on the DBMS. Use :ErrorCode and :ErrorMessage to determine the cause of the error. |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowsFetched | -1



 

 

***Description:** 

This method is provided to maintain compatibility with the SQLSelect class, it simply calls the :FetchData method.





 

 

***See also:** 

FetchData

---

| *Method |  | FastFieldGet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FastFieldGet**( nColumn, [nRow] )
 






 

***Parameter:**
| nColumn |  | numeric column index |
|---|---|---|
| nRow |  | optional, can be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. |
***Return value:** 

xValue | NIL



 

 

***Description:** 

This is a fast version of :FieldGet, it does not check if the dataset needs to be refreshed and only accepts a numeric column index for the field to be retrieved.





 

 

***See also:** 

FieldGet, FieldPut, RecordGet, RecordPut

---

| *Method |  | FCount() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FCount**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nColumns



 

 

***Description:** 

Get the count of the number of columns in the dataset.

---

| *Method |  | FetchData() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FetchData**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowsFetched | -1



 

 

***Description:** 

Fetch data from server into client side cursor. This method is called implicitly whenever the object detects that it's data needs to be refreshed, such as when SQLParameters change (in cases where SQLParameters are codeblocks). If no data was fetched, the method returns -1.





 

 

***See also:** 

Execute

---

| *Method |  | FieldGet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldGet**( xColumn, [nRow] )
 






 

***Parameter:**
| xColumn |  | xColumn can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
| nRow |  | optional, can be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. |
***Return value:** 

xValue | NIL



 

 

***Description:** 

Retrieve the contents of the specified column.





 

 

***See also:** 

FieldPut, FastFieldGet, RecordGet, RecordPut

---

| *Method |  | FieldName() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldName**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
***Return value:** 

cColumnName or an empty string if the specified column does not exist



 

 

***Description:** 

Get the name of the specified column.





 

 

***See also:** 

FieldPos

---

| *Method |  | FieldPos() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldPos**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

nColumnIndex or 0 if the specified column does not exist.



 

 

***Description:** 

Get the position of a specified column within the result set.





 

 

***See also:** 

FieldName

---

| *Method |  | FieldPut() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldPut**( xColumn, xValue, [nRow] )
 






 

***Parameter:**
| xColumn |  | xColumn can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
| xValue |  | value to be assigned |
| nRow |  | optional, can be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. |
***Return value:** 

xValue | NIL



 

 

***Description:** 

Assign a value to the specified column within the result set. The optional parameter nRow may be provided in order to access a specific row number within the dataset. If not specified, the current row will be used.





 

 

***See also:** 

FieldGet, FastFieldGet, RecordGet, RecordPut

---

| *Method |  | GetColumnData() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetColumnData**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

aColumnData



 

 

***Description:** 

Get an entire column from the dataset as an array. The array returned will be one dimensional with a length equal to the number of rows in the dataset.

---

| *Method |  | GetSQLColumn() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetSQLColumn**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). The method returns NIL if the column does not exist. |
|---|---|---|
***Return value:** 

oSQLColumn | NIL



 

 

***Description:** 

Get a reference to the base SQLColumn object.

---

| *Method |  | GoBottom() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoBottom**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lFound



 

 

***Description:** 

Position the row pointer on the last row of the result set.

---

| *Method |  | GoTo() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoTo**( [nRow] )
 






 

***Parameter:**
| nRow |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Position the row pointer on the specified row number. The method returns .T. if the operation was successful.

---

| *Method |  | GoTop() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoTop**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Position the row pointer on the first row of the result set.

---

| *Method |  | Insert() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Insert**( [nRow], [xVal] )
 






 

***Parameter:**
| nRow |
|---|
| xVal |
***Return value:** 

self



 

 

***Description:** 

Insert one or more rows of data into the dataset. If nRow is not specified, the new row is inserted at the current row position. The optional parameter xVal can be specified as follows (if not specified, one blank record is inserted):
| 1. | Another SQLDataSet object with same structure - all data from new object will be inserted. |
|---|---|
| 2. | Array of records, example: { {record1}, {record2},... } |
| 3. | Array of data, example: { field1, field2, field3,... } |
| 4. | Numeric indicating the number of blank records to insert. |
***See also:** 

Append

---

| *Method |  | IsColumnEmpty() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

IsColumnEmpty**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

lEmpty



 

 

***Description:** 

Determine if the specified column within the dataset is empty as defined by the Xbase++ function Empty().

---

| *Method |  | isNull() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isNull**( xColumn, [nRow] )
 






 

***Parameter:**
| xColumn |  | xColumn can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
| nRow |  | optional, can be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. |
***Return value:** 

True | False Returns .T. if the value for the specified column is NULL.



 

 

***Description:** 

Check if specified column is NULL.

---

| *Method |  | isRowModified() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isRowModified**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lModified



 

 

***Description:** 

Indicates if current row in dataset has been modified.

---

| *Method |  | Locate() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Locate**( axbFind, axColumn, [lRest], [nCount] )
 






 

***Parameter:**
| axbFind |  | can be specified as either a single value or an array of values representing the search expression. Alternatively, axbFind can be specified as a codeblock containing the search expression. When evaluated, the following two parameters are passed to this codeblock: (1) an array representing a row of data from the dataset and (2) the row number being evaluated. |
|---|---|---|
| axColumn |  | When axbFind is provided as a codeblock, then axColumn is not required since the codeblock will control which columns are inspected. Otherwise, axColumn must be specified as either a single value or array of values representing the numeric (column indexes) or character (column names) to be searched. |
| lRest |  | logical value specifies whether all data rows are searched (the default), or only the rows from the current to the last row (lRest = .T.). |
| nCount |  | optional numeric value indicating the number of rows searched, the default is all rows. |
***Return value:** 

lFound



 

 

***Description:** 

Sequentially search for axbFind within the dataset. If a row matching the specified condition is found, the method returns .T. and the row pointer is positioned on this row, otherwise the row pointer is not moved.



 

 

***Hint:**
** The simple equals operator (=) is used when performing comparisons. Due to this, the search of character strings is dependent on the settings SET EXACT, SET LEXICAL and SET COLLATION. **



 

 

***See also:** 

Seek



 

 

***Example:**
```
oData:Locate( "TT Roadster", "MODEL") // single value/fieldoData:Locate( {"Convertible","Chrysler","Sebring"}, {"TYPE","MAKE","MODEL"}) // multiple values/fieldsoData:Locate( {|a|a[2] >= a[3] .and. a[5] < date()} ) // custom codeblock
```

---

| *Method |  | MoreResults() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MoreResults**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

.F.



 

 

***Description:** 

This method is provided to maintain compatibility with the SQLSelect class. It does nothing.

---

| *Method |  | new() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

new**([xSQLSelect],[oConnection],[xSQLParam],[aPrimaryKey],[nMaxRows],[abAddCols],[bFilter],[lTrim],[lDateTimeAsDate],[lReadOnly])
 






 

***Parameter:**
| xSQLSelect |  | Can be specified as a SQL 'SELECT' string or a SQLSelect object. If this parameter is not provided, an empty dataset is returned that can then be populated ad-hoc by the programmer. When a 'SELECT' string is provided, a temporary cursor is created on the DBMS to fetch the result set to the client. Once the entire result set is fetched, the temporary server-side cursor is closed. |
|---|---|---|
| oConnection |  | A SQLConnection object, if not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source. If an SQLSelect object is passed instead of a string for xSQLSelect, then this parameter is ignored. |
| xSQLParam |  | This parameter is used to specify the parameter(s) that will be used for executing the SQL 'SELECT' statement. If the SELECT statement does not contain parameter markers then xSQLParam should be NIL. A parameter marker is a variable in an SQL statement that is represented by a question mark (?), example: SELECT RowID, * FROM Orders WHERE CustId=? AND DateReq=? xSQLParam can be specified either as a simple datatype (in the case that there is only one parameter marker), as an array containing the parameter values, or as a codeblock which when evaluated returns either a simple datatype or an array of parameter values. |
| aPrimaryKey |  | An array of column names or column numbers used for generating unique keys. It is very important that the dataset contain all necessary fields for generating a unique key so that updates and deletes may be applied to the desired row. |
| nMaxRows |  | An optional numeric value specifying the maximum number of rows to read into the dataset. If specified and the the number of rows in the result set is greater than nMaxRows, the result set is truncated and :isTruncated will be set to .T. |
| abAddCols |  | An optional array of codeblocks that will be used to fill additional columns in the dataset set, example: { {\|oDb,x\| iif(x==nil, oDb:FieldGet("MyField"), oDb:FieldPut("MyField",x)) },... } These columns can later be accessed by ordinal position, example: oDataset:FieldGet(4) It is also possible to specify column names by passing an array of subarrays in the following format: {"Column Name", {\|o\| o:FieldGet("MyField")}, example: { {'ColX', bBlockX}, {'ColY', bBlockY}, {'ColZ', bBlockZ},... } |
| bFilter |  | An optional codeblock used to filter out rows of data. If specified, the codeblock will be stored in the :CustomFilter instance variable and will later be evaluated for each row of data fetched from the data source. A temporary SQLSelect object is passed as a single parameter to this codeblock, if the codeblock returns .T., the current SQLSelect row is fetched otherwise the row is skipped. Example, fetch all rows where the IP_NUMBER matches an internal list of bad IP numbers: {\|oCursor\| AScan(aBadIP, oCursor:FieldGet('IP_NUMBER')) > 0} |
| lTrim |  | An optional logical value which when set to .T. will cause columns of character data to be stored in a trimmed format. The advantage of doing this is that it reduces memory usage on the client machine. Fixed length fields are automatically padded to their correct length when the field is accessed using the :FieldGet() method. A potential problem however arises when variable length fields are used, since it is impossible to determine if a field had any trailing blank characters. If not specified, this parameter defaults to .F. (store character data exactly as returned by the data source). |
| lDateTimeAsDate |  | An optional logical value which when set to .T. will cause SQL datetime values (this does not include timestamps) to be converted to native Xbase++ date types. Since Xbase++ does not have a native datetime datatype, the default behaviour is to return datetime values as character strings with complete date and time portions intact. Setting this parameter to .T. will cause the time portion of a SQL datetime value to be lost in the converstion. Default is .F. |
| lReadOnly |  | An optional logical value than can be set to .T. to designate the dataset as read-only. This results in a dataset that uses a smaller client-side memory footprint however changes cannot be commited to the source database. Executing :commit() will return .F. and result in no action. A read-only dataset will automatically be generated (regardless of the lReadOnly setting) when the parent SQLConnection is designated as read-only. |
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLDataSet class used for managing a client-side cursor. When instantiated, this class will open the fastest and least expensive (read-only, forward) server-side cursor, retrieve the entire result set into memory and then close the server side cursor in order to reduce server resources. Once the result set is retrieved, this class provides very fast forward and backward scrolling through the dataset and allows relations to be built between other SQLDataSet objects that may be connected to different database servers.

---

| *Method |  | RecCount() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecCount**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRows



 

 

***Description:** 

Returns a count of the number of rows in the dataset.

---

| *Method |  | RecNo() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecNo**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowNumber



 

 

***Description:** 

Pointer to current row position in dataset.

---

| *Method |  | RecordGet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecordGet**( [nRow] )
 






 

***Parameter:**
| nRow |  | optional, can be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. If the specified row does not exist, the method returns NIL. |
|---|---|---|
***Return value:** 

aRowValues | NIL



 

 

***Description:** 

Get an entire row from the dataset as an array.





 

 

***See also:** 

FieldGet, RecordPut

---

| *Method |  | RecordPut() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecordPut**( aRowValues, [nRow] )
 






 

***Parameter:**
| aRowValues |  |  |
|---|---|---|
| nRow |  | if not specified, the current row will be modified. If the specified row does not exist, the method returns NIL. |
***Return value:** 

aRowValues | NIL



 

 

***Description:** 

Modify an entire row within the dataset with the contents of the passed array aRowValues.



 

 

***Hint:**
** The structure of aRowValues must correspond exactly to the structure of a dataset record. **



 

 

***See also:** 

FieldPut, RecordGet

---

| *Method |  | RefreshRow() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RefreshRow**( oCursor, [lRemoveFromDataset] )
 






 

***Parameter:**
| oCursor |
|---|
| lRemoveFromDataset |
***Return value:** 

self



 

 

***Description:** 

Import a new row or refresh an existing row in the dataset from a passed SQLSelect cursor. The source row to be imported, removed or refreshed is the current row of the passed oCursor object. This method can be used to incrementally synchronize the dataset with the physical source table. In order to maintain a link between the dataset and it's source table, a primary key must be defined using the :SetPrimaryKey method. 
 
 If the target row already exists in the dataset, it will be removed from the dataset when: lRemoveFromDataset is .T., or the source row is marked for deletion, or the source row does not meet the 
 :CustomFilter condition (if one is specified). Otherwise, the existing row in the dataset will be refreshed. Similarly a new row will only be imported when the source row successfully passes the :CustomFilter condition (if one is specified).





 

 

***See also:** 

Refresh

---

| *Method |  | Refresh() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Refresh**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowsFetched | -1



 

 

***Description:** 

Signal object to refetch data the next time a data access method is called or the row pointer is moved (:RecCount, :FieldGet, :Skip, :Eof,...). Data will only be refetched if the object internally detects that a refresh is needed, such as when SQLParameters change (in cases where SQLParameters are codeblocks). If no data was fetched, the method returns -1. To force a refresh of data, call the :FetchData method.





 

 

***See also:** 

RefreshRow

---

| *Method |  | Seek() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Seek**( axValue, [axColumn], [lSoftSeek] )
 






 

***Parameter:**
| axValue |
|---|
| axColumn |
| lSoftSeek |
***Return value:** 

lFound



 

 

***Description:** 

Perform a fast binary search for axValue within a sorted dataset. This method requires that the dataset is sorted by axColumn. If the dataset is not sorted on the desired column, use the :Locate method instead. A dataset can be sorted on the client-side by using the :Sort method or on the server-side by specifying an ORDER BY condition in the SQL SELECT statement. 
 
 If a row matching the specified condition is found, the method returns .T. and the row pointer is positioned on this row, otherwise the row pointer is not moved. lSoftSeek is an optional logical parameter controlling the position of the row pointer in cases where axValue is not found within the dataset. If this parameter is set to .T. and axValue is not found, the row pointer will be positioned on the first row whose value is greater than axValue. Alternatively, if this parameter is set to .F. (the default), the row pointer will not be moved from the current position. axValue can be specified as either a single value or an array of values representing the search expression.



 

 

***Hint:**
** The simple equals operator (=) is used when performing comparisons. Due to this, the search of character strings is dependent on the settings SET EXACT, SET LEXICAL and SET COLLATION. **



 

 

***See also:** 

Locate



 

 

***Example:**
```
oData := oMyConn:DataSet("select * from products")oData:Sort( {"Type","Make","Model"} )oData:Seek( "Camera" ) // single value/fieldoData:Seek( {"Camera","Contax","RTS"} ) // multiple values/fields
```

---

| *Method |  | SetPrimaryKey() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SetPrimaryKey**( xColumn )
 






 

***Parameter:**
| xColumn |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Specify a column or array of columns to be used as a unique index in searched updates and deletes. xColumn can be specified as a character string (column name), numeric (column position) or array containing column names or column positions. It is very important that the dataset contain all necessary fields for generating a unique key so that updates and deletes may be applied to the desired row.

---

| *Method |  | SetRelation() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SetRelation**( oSQLDataSet )
 






 

***Parameter:**
| oSQLDataSet |
|---|
***Return value:** 

self



 

 

***Description:** 

Adds a relation to a child SQLDataSet object. If the child dataset is properly defined using codeblocks for SQLParameters that point to the parent, then as the row pointer is moved in the parent object, the child object will be automatically refreshed as needed.







 

 

***Example:**
```
oHeader := SQLDataSet():new("SELECT * FROM `Orders` WHERE `Payment Received`=0 AND `Shipped`=1 ORDER BY `Required Date`", oConn)oDetails:= SQLDataSet():new("SELECT * FROM `Orders Detail` WHERE `Order ID`=?", oConn, {||{oHeader:FieldGet('Order ID')}})oHeader:SetRelation( oDetails )do while !oHeader:Eof()   // print the order header   ? "ORDER" + oHeader:RecNo + ": "   for i := 1 to oHeader:fieldCount      ?? oHeader:fieldGet(i), ', '   next   // print the details for this order   while !oDetails:Eof()      ? " DETAIL: "      for i := 1 to oDetails:fieldCount         ?? oDetails:fieldGet(i), ', '      next      oDetails:skip()   end   ?   inkey(0)   oHeader:skip()enddo
```

---

| *Method |  | Skip() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Skip**( [nRowCount] )
 






 

***Parameter:**
| nRowCount |  | Number of rows to skip. Positive forward; negative numbers move backward. If omitted, +1 is assumed. |
|---|---|---|
***Return value:** 

True if the operation was successful.



 

 

***Description:** 

Move forward or backward relative to the current row.

---

| *Method |  | Skipper() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Skipper**( nSkip )
 






 

***Parameter:**
| nSkip |  | nSkip specifies the number of rows to skip. Positive forward | negative numbers move backward. |
|---|---|---|---|
***Return value:** 

nSkipps



 

 

***Description:** 

Codeblock that is used to move the row pointer of the cursor. This method can be used to create a TBrowse or XbpBrowse :skipBlock code block that is used to move the row pointer of the cursor. The method returns the number of rows actually skipped. If the number returned is different from the number requested, then either the end or beginning of the dataset has been reached.







 

 

***Example:**
```
oBrowse:SkipBlock := {|n| oCursor:skipper(n)}
```

---

| *Method |  | Sort() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Sort**( [axbOrder], [lAscending] )
 






 

***Parameter:**
| axbOrder |  | axbOrder designates the sort order and can be specified as a numeric for column index, a character for column name, an array of multiple column names/numbers, or a codeblock for custom sorting. The codeblock in this case is used in much the same way as when calling the native Xbase++ ASort() function. If not specified axbOrder defaults to :SortOrder. |
|---|---|---|
| lAscending |  | lAscending is an optional logical parameter controlling whether the dataset is sorted in ascending (.T., the default) or descending format (.F.). When axbOrder is provided as a codeblock, lAscending is not required and is ignored. |
***Return value:** 

self



 

 

***Description:** 

Sort the dataset.







 

 

***Example:**
```
oData:Sort('LastName')                     // sort dataset by the LastName columnoData:Sort({'LastName','FirstName','DOB'}) // sort dataset by multiple columnsoData:Sort({|x,y| x[2] > y[2]})            // sort dataset by column #2 in descending order
```

---

| *Method |  | UpdateRow() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UpdateRow**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

This method is provided to maintain compatibility with the SQLSelect class, it simply calls the :Commit() method.

---

#### SQlError
| ***Type: | Class |
|---|---|
***Description:** 

Used to manage diagnostic error, warning, and status information returned by the ODBC driver manager and/or data source.
 

 




 

***See also:** 

SqlConnection, SqlStatement, SqlSelect, SqlDataSet 
SqlColumn, SqlValue
| *** class properties and object properties |  |
|---|---|
|  | Used to attach additional information to the object as required by the programmer |
|  | An informational message on the error or warning |
|  | A driver/data source-specific native error code |
|  | A reference to the SQLExpress object responsible for generating error |
|  | Return code returned by the ODBC API function that resulted in the error object |
|  | A five-character SQLSTATE code |
|  | The ID number of the Xbase++ thread in which an error occurred |

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Readonly |  | Message |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Message**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: character



 

 

***Description:** 

An informational message on the error or warning. Diagnostic messages come from data sources and components in an ODBC connection, such as drivers, gateways, and the Driver Manager.

---

| *Instance Readonly |  | NativeError |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

NativeError**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: numeric



 

 

***Description:** 

A driver/data source-specific native error code. If there is no native error code, the driver returns 0.

---

| *Instance Readonly |  | Owner |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Owner**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: object



 

 

***Description:** 

A reference to the SQLExpress object responsible for generating error.

---

| *Instance Readonly |  | ReturnCode |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ReturnCode**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: numeric



 

 

***Description:** 

Return code returned by the ODBC API function that resulted in the error object. The return code may be one of the following: 
 SQL_SUCCESS_WITH_INFO, SQL_ERROR, SQL_INVALID_HANDLE, SQL_NO_DATA, SQL_NEED_DATA, SQL_STILL_EXECUTING

---

| *Instance Readonly |  | SQLState |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLState**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: character



 

 

***Description:** 

A five-character SQLSTATE code. The first two characters indicate the class; the next three indicate the subclass. For a complete list of SQLSTATEs, see ODBC Error Codes.

---

| *Instance Readonly |  | Thread |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Thread**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

value: numeric



 

 

***Description:** 

The ID number of the Xbase++ thread in which an error occurred.

---

#### SQLSelect
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

This class is inherited from the SQLStatement class, it is used to manage a result set generating stored procedure or an SQL `SELECT` statement that retrieves a set of rows from an ODBC data source. The rows can be read, modified, or deleted using methods of this class. SQL statements that do not generate a result set should use the parent SQLStatement class.
 

 




 

***See also:** 

Class Methods 
Cursor Life Cycle 
Record Movement 
Get/Set Data 
Configurable Properties 
Readonly Properties 
 
SqlConnection, SqlStatement, SqlDataSet 
SqlColumn, SqlValue, SqlError
| *** class properties and object properties |  |
|---|---|
|  | Get/Set cursor concurrency. |
|  | Get/Set cursor name. |
|  | Get/Set cursor type. |
|  | Converts SQL datetime values to native Xbase++ date types. |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value. |
|  | Get/Set the maximum number of rows to return to the application for a SELECT statement. |
|  | Get/Set the number of seconds to wait for execution of a SQL statement. |
|  | Stores a count of the number of rows affected by the last row update operation |
|  | A numeric array indicating column positions by which result set is sorted |
|  | This property indicates the method that will be used to delete cursor rows |
|  | This property indicates the method that will be used to update cursor rows |
| *** class methods and object methods |  |
|  | Insert a new row. |
|  | Returns |
|  | Cancel changes made to the current row buffer |
|  | Close cursor and free allocated memory. |
|  | Indicates if current row has been marked for deletion |
|  | Mark current row for deletion |
|  | Returns |
|  | Returns a count of the number of columns in the result set |
|  | Retrieve the contents of the specified column |
|  | Get the name of the specified column |
|  | Get the position of a specified column within the result set |
|  | Assign a value to the specified column within the result set |
|  | Returns a reference to the SQLColumn object for the specified cursor column |
|  | Position the row pointer on the last row of the result set |
|  | Position the row pointer on the first row of the result set |
|  | Position the row pointer on the specified row number |
|  | Returns |
|  | Indicates if current row in result set has been modified |
|  | Sequentially search for axbFind within a result set |
|  | Creates a new instance of the SQLSelect class |
|  | Returns a count of the number of rows in the result set, or (-1) if the number of rows is not available. |
|  | Pointer to current row position in result set |
|  | Get the current cursor row as an array |
|  | Modify the current cursor row with the contents of the passed array aRowValues |
|  | Refresh the cursor from the data source. |
|  | Perform a fast binary search for axValue within a scrollable and sorted result set |
|  | Specify a column or array of columns to be used as a unique index in searched updates and deletes |
|  | Move forward or backward relative to the current row |
|  | This method is used to move the row pointer of the cursor. |
|  | Modify the physical table from values in the current row buffer |

---

| *Access/Assign |  | Concurrency |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Concurrency**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as numeric



 

 

***Description:** 

This attribute can only be set before the SQL select statement is executed. The following values are possible (some data sources may not support all options): 
 SQL_CONCUR_READ_ONLY, SQL_CONCUR_LOCK, SQL_CONCUR_ROWVER, SQL_CONCUR_VALUES 
 
 For additional information on cursor concurrency refer to the Microsoft ODBC API documentation.

---

| *Access/Assign |  | CursorName |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CursorName**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as character



 

 

***Description:** 

This attribute can only be set before the SELECT statement is executed.

---

| *Access/Assign |  | CursorType |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CursorType**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as numeric



 

 

***Description:** 

This attribute can only be set before the SQL select statement is executed. The following values are possible (some data sources may not support all options): 
 SQL_CURSOR_FORWARD_ONLY, SQL_CURSOR_DYNAMIC, SQL_CURSOR_STATIC, SQL_CURSOR_KEYSET_DRIVEN 
 
 For additional information on cursor types refer to the Microsoft ODBC API documentation.

---

| *Access/Assign |  | DateTimeAsDate |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DateTimeAsDate**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as logical



 

 

***Description:** 

This attribute can be used to force SQL datetime values (this does not include timestamps) to be converted to native Xbase++ date types. Since Xbase++ does not have a native datetime datatype, the default behaviour is to return datetime values as character strings with complete date and time portions intact. Setting this property to .T. will cause the time portion of a SQL datetime value to be lost in the converstion. This property is inherited from the parent connection object and can only be set before the result set is generated.

---

| *Instance Exported |  | LastIDSyntax |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

LastIDSyntax**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as character



 

 

***Description:** 

Provides the SQL SELECT syntax for retrieving the last inserted identity value from a base table containing a auto-unique field. Note that there is a performance penalty for retrieving auto-unique values since a query must be executed after each INSERT statement. To disable this functionality set this property to NIL.







 

 

***Example:**
```
oCursor:LastIDSyntax := "SELECT SCOPE_IDENTITY()" // MS-SQL Server syntax
```

---

| *Access/Assign |  | MaxRows |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MaxRows**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as numeric



 

 

***Description:** 

If the value equals 0 (the default), then the driver returns all rows. This attribute is intended to reduce network traffic. Conceptually, it is applied when the result set is created and limits the result set to the first :MaxRows rows. If the number of rows in the result set is greater than :MaxRows, the result set is truncated. Consequently, this attribute can only be set before the SELECT statement is executed. May not be supported by all drivers.

---

| *Access/Assign |  | QueryTimeout |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

QueryTimeout**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as integer numeric



 

 

***Description:** 

Get/Set the number of seconds to wait for an SQL statement to execute before returning to the application. If the value is equal to 0 (default), then there is no timeout. This attribute can only be set before the SELECT statement is executed. May not be supported by all drivers.

---

| *Instance Readonly |  | RowsUpdated |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RowsUpdated**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

numeric value



 

 

***Description:** 

Stores a count of the number of rows affected by the last row update operation. An update can be initiated by either executing the :UpdateRow() method or by moving the row pointer to another row. If the row update is successful but a count of the number of rows affected can not be determined, the value stored will be (-1). If the update fails, the value stored will be SQL_XPP_ERROR.

---

| *Instance Exported |  | SortOrder |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SortOrder**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

array of numeric values



 

 

***Description:** 

A numeric array indicating column positions by which result set is sorted. A result set can be sorted by including an 'ORDER BY' clause in the SQL SELECT statement. A sorted result set can be quickly searched with the :Seek() method.

---

| *Access/Assign |  | UsePositionDelete |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UsePositionDelete**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as logical



 

 

***Description:** 

This property indicates the method that will be used to delete cursor rows. When .T., a positioned SQL expression will be used, otherwise a searched SQL expression will be generated. By default this property will always be true if the driver and cursor support positioned deletes. A programmer may force searched expressions to be generated by setting this property to .F.

---

| *Access/Assign |  | UsePositionUpdate |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UsePositionUpdate**
 






 

***Parameter:**
| None |
|---|
***Return value:** 

current setting as logical



 

 

***Description:** 

This property indicates the method that will be used to update cursor rows. When .T., a positioned SQL expression will be used, otherwise a searched SQL expression will be generated. By default this property will always be true if the driver and cursor support positioned updates. A programmer may force searched expressions to be generated by setting this property to .F.

---

| *Method |  | Append() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Append**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

The new row will be physically inserted when the row pointer is moved or when the :UpdateRow() method is called. The operation may be cancelled before the row is physically inserted by executing the :Delete() or :CancelUpdate() methods. The location of the inserted row depends on the database driver. In order to get at the new row it may be necessary to refresh the cursor by executing the :Refresh() method.





 

 

***See also:** 

UpdateRow, Delete, CancelUpdate, Refresh

---

| *Method |  | Bof() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Bof**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lAtBof



 

 

***Description:** 

Returns .T. when the row pointer is at top of result set.

---

| *Method |  | CancelUpdate() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CancelUpdate**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Cancel changes made to the current row buffer. This can only be performed if the row pointer has not been moved from the desired row or if :UpdateRow() has not been executed.





 

 

***See also:** 

UpdateRow

---

| *Method |  | Close() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Close**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Cursors remain open until they are explicitly closed, except when a transaction is committed or rolled back, in which case some data sources close the cursor. Even cursors on empty result sets (result sets created when a statement executed successfully but which returned no rows) must be explicitly closed. A cursor will also be closed when the :Destroy method is called, the only difference between :Destroy and :Close is that :Destroy will also drop the SQL statement object from the connection and release the associated ODBC statement handle.





 

 

***See also:** 

Destroy, Close

---

| *Method |  | Deleted() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Deleted**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lDeleted



 

 

***Description:** 

Indicates if current row has been marked for deletion. The row will be physically deleted from the target data source when the row pointer is moved or when the :UpdateRow() method is called.





 

 

***See also:** 

Delete, UpdateRow

---

| *Method |  | Delete() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Delete**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Mark current row for deletion. The row will be physically deleted when the row pointer is moved or when the :UpdateRow() method is called. The operation may be cancelled before the row is physically deleted by executing the :CancelUpdate() method.





 

 

***See also:** 

Deleted, UpdateRow, CancelUpdate

---

| *Method |  | Eof() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Eof**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lAtEof



 

 

***Description:** 

Returns .T. when the row pointer is at bottom of result set.

---

| *Method |  | FCount() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FCount**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nColumns



 

 

***Description:** 

Returns a count of the number of columns in the result set.

---

| *Method |  | FieldGet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldGet**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

xValue | NIL



 

 

***Description:** 

Retrieve the contents of the specified column.





 

 

***See also:** 

FieldPut

---

| *Method |  | FieldName() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldName**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

cColumnName returns an empty string if the specified column does not exist.



 

 

***Description:** 

Get the name of the specified column.





 

 

***See also:** 

FieldPos

---

| *Method |  | FieldPos() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldPos**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
***Return value:** 

nColumnIndex returns 0 if the specified column does not exist.



 

 

***Description:** 

Get the position of a specified column within the result set.





 

 

***See also:** 

FieldName

---

| *Method |  | FieldPut() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

FieldPut**( xColumn, xValue )
 






 

***Parameter:**
| xColumn |  | xColumn can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
| xValue |  | xValue can be specified as a simple Xbase++ data type or as an SQLValue object |
***Return value:** 

xValue | NIL



 

 

***Description:** 

Assign a value to the specified column within the result set. If the assignment fails, an error is raised and the method returns NIL.



 

 

***Hint:**
** If the column is nullable, it is possible to set xValue to NIL. **



 

 

***See also:** 

FieldGet

---

| *Method |  | GetSQLColumn() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetSQLColumn**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name) |
|---|---|---|
***Return value:** 

oSQLColumn | NIL



 

 

***Description:** 

Returns a reference to the SQLColumn object for the specified cursor column. The method returns NIL if the specified column does not exist.

---

| *Method |  | GoBottom() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoBottom**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Position the row pointer on the last row of the result set. The method returns .T. if the operation was successful.



 

 

***Hint:**
** Some data providers do not support this option. **

---

| *Method |  | GoTop() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoTop**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Position the row pointer on the first row of the result set. The method returns .T. if the operation was successful.



 

 

***Hint:**
** Some data providers do not support this option. **

---

| *Method |  | GoTo() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GoTo**( [nRow] )
 






 

***Parameter:**
| nRow |
|---|
***Return value:** 

lSuccess .T. if the operation was successful.



 

 

***Description:** 

Position the row pointer on the specified row number.



 

 

***Hint:**
** Some data providers do not support movement by row number. **

---

| *Method |  | isNull() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isNull**( xColumn )
 






 

***Parameter:**
| xColumn |  | can be specified as a numeric (column index) or a character (column name). |
|---|---|---|
***Return value:** 

.T. if the value for the specified column is NULL



 

 

***Description:** 

Returns .T. if the value for the specified column is NULL.

---

| *Method |  | isRowModified() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

isRowModified**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lModified



 

 

***Description:** 

Indicates if current row in result set has been modified. The row will be physically written to the target data source when the row pointer is moved or when the :UpdateRow() method is called.





 

 

***See also:** 

UpdateRow

---

| *Method |  | Locate() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Locate**( axbFind, [axColumn], [lRest], [nCount] )
 






 

***Parameter:**
| axbFind |
|---|
| axColumn |
| lRest |
| nCount |
***Return value:** 

lFound



 

 

***Description:** 

Sequentially search for axbFind within a result set. If a row matching the specified condition is found, the method returns .T. and the row pointer is positioned on this row, otherwise the row pointer is not moved. 
 
 axbFind can be specified as either a single value or an array of values representing the search expression. Alternatively, axbFind can be specified as a codeblock containing the search expression. When evaluated, the following two parameters are passed to this codeblock; (1) the SQLSelect cursor object and (2) the current row number. 
 
 When axbFind is provided as a codeblock, then axColumn is not required since the codeblock will control what columns are inspected. Otherwise, axColumn must be specified as either a single value or array of values representing the numeric (column indexes) or character (column names) to be searched. 
 
 The optional logical value lRest specifies whether all data rows are searched (the default), or only the rows from the current to the last row (lRest = .T.). 
 
 nCount is an optional numeric value indicating the number of rows searched, the default is all rows. 




 

 

***Hint:**
** The simple equals operator (=) is used when performing comparisons. Due to this, the search of character strings is dependent on the settings SET EXACT, SET LEXICAL and SET COLLATION. **





 

 

***Example:**
```
:oCursor:Locate( Date(), "DUE_DATE")          // single value/fieldoCursor:Locate( {"James","T","Kirk"}, {"FNAME","INITIAL","LNAME"}) // multiple values/fieldsoCursor:Locate( {|o|o:FieldGet("SALARY")>=100000} )     // custom codeblock
```

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [cSQLStatement], [oConnection], [nConcurrency], [nCursorType] )
 






 

***Parameter:**
| cSQLStatement |
|---|
| oConnection |
| nConcurrency |
| nCursorType |
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLSelect class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source. 
 
 if specified, nConcurrency should be one of the following constants defined in SQLEXT.CH: 
 SQL_CONCUR_READ_ONLY 
 SQL_CONCUR_LOCK 
 SQL_CONCUR_ROWVER 
 SQL_CONCUR_VALUES (this is the default) 
 
 if specified nCursorType should be one of the following constants defined in SQLEXT.CH: 
 SQL_CURSOR_FORWARD_ONLY 
 SQL_CURSOR_DYNAMIC (this is the default) 
 SQL_CURSOR_STATIC 
 SQL_CURSOR_KEYSET_DRIVEN 
 
 For additional information on **cursor concurrency** and **cursor types** refer to the Microsoft ODBC API documentation.

---

| *Method |  | RecCount() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecCount**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRows | -1



 

 

***Description:** 

This method will attempt to retrieve the row count from the driver directly, however if the driver does not provide this information, the row count will be calculated by executing a **"SELECT COUNT(*) FROM..."** statement based on the original SELECT statement. Consequently, the returned value may not always be exact.

---

| *Method |  | RecNo() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecNo**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowNumber



 

 

***Description:** 

Pointer to current row position in result set.

---

| *Method |  | RecordGet() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecordGet**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

aRowValues | NIL



 

 

***Description:** 

Get the current cursor row as an array.





 

 

***See also:** 

RecordPut

---

| *Method |  | RecordPut() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecordPut**( aRowValues )
 






 

***Parameter:**
| aRowValues |
|---|
***Return value:** 

aRowValues | NIL



 

 

***Description:** 

Modify the current cursor row with the contents of the passed array aRowValues.



 

 

***Hint:**
** The structure of the specified array aRowValues must correspond exactly to the structure of a cursor record. **



 

 

***See also:** 

RecordGet

---

| *Method |  | Refresh() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Refresh**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowsAffected | -1 | SQL_XPP_WARNING | SQL_XPP_ERROR



 

 

***Description:** 

Refresh the cursor from the data source (the SELECT statement is re-executed with the same parameters). Once the cursor is refreshed the row pointer will be positioned at the top of the result set.

---

| *Method |  | Seek() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Seek**( axValue, [axColumn], [lSoftSeek] )
 






 

***Parameter:**
| axValue |  | can be specified as either a single value or an array of val |
|---|---|---|
| [axColumn] |  |  |
| [lSoftSeek] |  |  |
***Return value:** 

lFound



 

 

***Description:** 

Perform a fast binary search for axValue within a scrollable and sorted result set. This method requires that the result set is both scrollable and sorted by axColumn. If the result set is not sorted on the desired column, use the :Locate method instead. A result set can be sorted by specifying an ORDER BY condition in the SQL SELECT statement. 
 
 If a row matching the specified condition is found, the method returns .T. and the row pointer is positioned on this row, otherwise the row pointer is not moved. lSoftSeek is an optional logical parameter controlling the position of the row pointer in cases where axValue is not found within the result set. If this parameter is set to .T. and axValue is not found, the row pointer will be positioned on the first row whose value is greater than axValue. Alternatively, if this parameter is set to .F. (the default), the row pointer will not be moved from the current position.



 

 

***Hint:**
** The simple equals operator (=) is used when performing comparisons. Due to this, the search of character strings is dependent on the settings SET EXACT, SET LEXICAL and SET COLLATION. 
 
 A potential problem exists if the collation sequence used for sorting differs between Xbase++ and the ODBC data source. If the sort sequence is different, then the :Seek method may fail to find a valid row. The solution is to change the collation sequence on the DBMS to match the sort sequence of the Xbase++ client (or vice-versa). If this is not possible, then use one of the following alternatives:
| 1. | Switch to SQLDataSet, use :Sort to sort the result set on the client side and then execute :Seek. |
|---|---|
| 2. | Use :Locate instead of :Seek (in this case, the 'ORDER BY' in the SELECT statement will no longer be required). |
**





 

 

***Example:**
```
oCursor := SQLSelect():new("SELECT * FROM Products ORDER BY Type,Make,Model", oMyConn)oCursor:Execute()oCursor:Seek( "Camera" ) // single value/fieldoCursor:Seek( {"Camera","Contax","RTS"} ) // multiple values/fields//==== Example - setting collation sequence for server and client: ===//// MS-SQL Server script to create table using binary collation sequenceCREATE TABLE Products (  ItemNo INT,  Qty INT,  Cost DECIMAL(6,2),  Type VARCHAR(20) COLLATE Latin1_General_BIN,  Make VARCHAR(20) COLLATE Latin1_General_BIN,  Model VARCHAR(20) COLLATE Latin1_General_BIN,  Comments VARCHAR(200))// Xbase++ code to set matching collation sequence on client-sideSET COLLATION TO ASCII // matches Latin1_General_BIN collation in SQL-ServeroCursor := oMyConn:Cursor("SELECT * FROM Products ORDER BY Type")oCursor:Execute()oCursor:Seek("Camera")
```

---

| *Method |  | SetPrimaryKey() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SetPrimaryKey**( xColumn [, cTable] )
 






 

***Parameter:**
| xColumn |  | character string (column name), numeric (column position) or array containing column names or column positions. When xColumn is NIL, all primary key assignments made previously for **cTable are cleared. Otherwise, calling this method more than once will add the newly specified column to the primary key list for cTable |
|---|---|---|
| cTable |  | table name |
***Return value:** 

lSuccess



 

 

***Description:** 

Specify a column or array of columns to be used as a unique index in searched updates and deletes.



 

 

***Hint:**
** To ensure that updates and deletes are applied to the desired row, an ODBC driver and cursor must either support positioned updates and deletes, or the SELECT statement must include a minimum number of columns required to generate a unique key. **

---

| *Method |  | Skip() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Skip**( [nRowCount] )
 






 

***Parameter:**
| nRowCount |  | Number of rows to skip. Positive forward; negative numbers move backward. If omitted, +1 is assumed. If nRowCount is 0, the current row buffer will be refreshed. |
|---|---|---|
***Return value:** 

True if the operation was successful



 

 

***Description:** 

Move forward or backward relative to the current row.



 

 

***Hint:**
** Some data providers are not capable of moving backward. **

---

| *Method |  | Skipper() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Skipper**( nSkip )
 






 

***Parameter:**
| nSkip |  | Number of rows to skip. Positive numbers move forward; negative backward. |
|---|---|---|
***Return value:** 

The number of rows actually skipped.



 

 

***Description:** 

This method can be used to create a TBrowse or XbpBrowse :skipBlock code block that is used to move the row pointer of the cursor. The method returns the number of rows actually skipped. If the number returned is different from the number requested, then either the end or beginning of the result set has been reached.







 

 

***Example:**
```
oBrowse:skipBlock := {|n| oCursor:skipper(n)}
```

---

| *Method |  | UpdateRow() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

UpdateRow**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Modify the physical table from values in the current row buffer. A row will also be updated automatically when the row pointer is moved. Column values that are not explicitly assigned (using :FieldPut()) are not changed by the :UpdateRow() method. In order to ensure that updates and deletes are applied to the desired row, the cursor must contain at minimum all fields required for generating a unique key. A count of the number of rows affected by the update operation will be stored in the instance variable :RowsUpdated.





 

 

***See also:** 

FieldPut, RowsUpdated

---

#### SQLStatement
| ***Type: | Class |
|---|---|
| ***Subclass |  |
***Description:** 

Manages an SQL statement. This class can be used for executing SQL statements that do not generate a result set (CREATE, DROP, ALTER, GRANT, UPDATE, DELETE, INSERT, ...). SQL statements that generate result sets (cursors) such as `SELECT` statements and some stored procedures must use the SQLSelect class.
 

 




 

***See also:** 

Class Methods 
Statement Life Cycle 
Status/Configuration 
Configurable Properties 
Readonly Properties 
 
SqlConnection, SqlSelect, SqlDataSet 
SqlColumn, SqlValue, SqlError
| *** class properties and object properties |  |
|---|---|
|  | Used to attach additional information to the object as required by the programmer |
|  | Reference to the parent SQLConnection object |
|  | Enable or disable console display of driver error and warning messages |
|  | Most recent result code returned by the ODBC driver |
|  | Most recent warning or error message returned by the ODBC driver |
|  | A reference to the current ODBC statement handle |
|  | Optionally codeblock that will be evaluated when an ODBC and/or data source specific error occurs |
|  | Contains a copy of parameters passed to the :Execute() method |
|  | Access existing SQL statement string or assign new SQL statement string for execution |
| *** class methods and object methods |  |
|  | Cancel processing of an SQL statement |
|  | Drop the SQL statement object and release associated memory |
|  | If the statement has not been prepared, it will be submitted to the data source, compiled and executed |
|  | Execute a batch of SQL statements |
|  | Returns the current setting of a statement attribute |
|  | Initiates processing of the next result set in a procedure or a batch of SQL statements |
|  | Creates a new instance of the SQLStatement class |
|  | Prepares an SQL string for execution |
|  | Returns a count of the number of rows affected |
|  | Reinitialize a statement object by dropping the current ODBC statement handle and then creating a new one |
|  | Sets attributes related to the statement object |

---

#### Status/Configuration
| GetAttribute(nAttribute,[lReturnAsCharacter]) | Returns the current setting of a statement attribute. |
|---|---|
| RecCount() | Returns a count of the number of rows affected. |
| SetAttribute(nAttribute,xValue) | Sets attributes related to the statement object. |

---

#### Transaction
Transaction (may not be supported by all data sources)
| BeginTransaction() | Turns off autocommit and initiates a transaction -> lSuccess |
|---|---|
| inTransaction() | Returns whether or not a transaction is pending -> lReturn |
| EndTransaction() | Turns on autocommit and terminates a transaction -> lSucces |
| CommitTransaction() | Commit a pending transaction -> lSuccress |
| RollbackTransaction() | Void all pending database changes -> lSuccess |

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| any |  | data type |
|---|---|---|
***Return value:** 

current setting



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Readonly |  | Connection |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Connection**
 






 

***Parameter:**
| none |
|---|
***Return value:** 

SQLConnection object



 

 

***Description:** 

Reference to the parent SQLConnection object.

---

| *Instance Exported |  | DisplayErrors |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

DisplayErrors**
 






 

***Parameter:**
| logical |
|---|
***Return value:** 

current setting



 

 

***Description:** 

Enable or disable console display of driver error and warning messages. Setting this to .F. disables display of messages on screen. The most recent driver message is saved in the :ErrorMessage variable.





 

 

***See also:** 

ErrorMessage

---

| *Instance Readonly |  | ErrorCode |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorCode**
 






 

***Parameter:**
| none |
|---|
***Return value:** 

numeric



 

 

***Description:** 

Most recent result code returned by the ODBC driver.

---

| *Access |  | ErrorMessage |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ErrorMessage**
 






 

***Parameter:**
| none |
|---|
***Return value:** 

character



 

 

***Description:** 

Most recent warning or error message returned by the ODBC driver.

---

| *Instance Readonly |  | Handle |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Handle**
 






 

***Parameter:**
| none |
|---|
***Return value:** 

numeric



 

 

***Description:** 

A reference to the current ODBC statement handle.

---

| *Instance Exported |  | OnError |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

OnError**
 






 

***Parameter:**
| codeblock |
|---|
***Return value:** 

current setting



 

 

***Description:** 

Optionally codeblock that will be evaluated when an ODBC and/or data source specific error occurs. Provides the ability to optionally specify a codeblock that will be evaluated when an ODBC and/or data source specific error occurs. When evaluated four parameters will be passed to the codeblock:
| (1) | a reference to the SQLExpress object responsible for the error, |
|---|---|
| (2) | a complete text error string including call stack, |
| (3) | the ODBC API function return code, and |
| (4) | an array of one or more SQLError objects describing the error or diagnostic information. |
Specifying an :OnError codeblock (including a NIL codeblock {||NIL}) will disable the default automatic display of error messages occurring on the target SQLStatement object. Note that the SQLStatement object will automatically inherit the :OnError property from it's parent connection object when initialized.







 

 

***Example:**
```
 oCursor:onError := {|oOwner, cError, nRetCode, aErrObj| SQLErrorLog(cError), MsgBox(cError)}
```

---

| *Instance Exported |  | ParamList |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ParamList**
 






 

***Parameter:**
| array |
|---|
***Return value:** 

current setting



 

 

***Description:** 

Contains a copy of parameters passed to the :Execute() method. If parameters were passed as an array, :ParamList will contain a reference to this array (the contents of the array will not be copied).

---

| *Access/Assign |  | SQLString |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLString**
 






 

***Parameter:**
| character |
|---|
***Return value:** 

current setting



 

 

***Description:** 

Access existing SQL statement string or assign new SQL statement string for execution. By assigning a new SQL statement to this property, it is possible to execute the new statement by reusing an existing object. This is slightly faster than destroying and subsequently creating a brand new object.







 

 

***Example:**
```
oStmt := oConn:NewStatement()oStmt:SQLString := "INSERT INTO ORD_HIST SELECT * FROM ORD WHERE ORD_NUM='12345'"oStmt:Execute()oStmt:SQLString := "INSERT INTO ORD_DETAIL_HIST SELECT * FROM ORD_DETAIL WHERE ORD_NUM='12345'"oStmt:Execute()oStmt:Destroy()
```

---

| *Method |  | Cancel() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cancel**()
 






 

***Parameter:**
| lSuccess |
|---|
***Return value:** 

It is very important that all SQLStatement objects, including objects subclassed from the SQLStatement class, are explicitly destroyed when no longer needed@. Otherwise the client application @(and possibly server@) will consume more and more memory and



 

 

***Description:** 

Cancel processing of an SQL statement. This can be either a function on a statement that needs data or a function running on a statement object in another thread.

---

| *Method |  | Destroy() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Destroy**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

self



 

 

***Description:** 

Drop the SQL statement object and release associated memory. An SQL statement object can also be dropped by passing it to it's connection :DropStatement() method, e.g.: oConnection:DropStatement( oStmt )



 

 

***Hint:**
** It is very important that all SQLStatement objects, including objects subclassed from the SQLStatement class, are explicitly destroyed when no longer needed. Otherwise the client application (and possibly server) will consume more and more memory and may eventually run out of ODBC statement handles. **

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [aParameters] )
 


or: 

**Execute**( [xParam1] [, xParam2, …] ) 

 






 

***Parameter:**
| aParameters |  | or xParam1, xParam2, ... |
|---|---|---|
***Return value:** 

nRowsAffected | -1 | SQL_XPP_WARNING | SQL_XPP_ERROR



 

 

***Description:** 

If the statement has not been prepared, it will be submitted to the data source, compiled and executed. If the SQL statement includes parameter markers (one or more question marks), then an array or list of parameter values must be specified when calling this method. A parameter value can be specified as a simple Xbase++ data type or as an SQLValue object. For information about parameters, see "Statement Parameters" in the Microsoft ODBC API documentation. 
 
 If the statement is executed successfully the method will return a count of the number of rows affected by the SQL statement. If the statement is successful but a count of the number of rows affected can not be determined, (-1) is returned. If the statement is executed successfully but with warning messages, SQL_XPP_WARNING is returned, otherwise if execution fails, SQL_XPP_ERROR is returned.

---

| *Method |  | ExecuteScript() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

ExecuteScript**( cSQLScript )
 






 

***Parameter:**
| cSQLScript |
|---|
***Return value:** 

lSuccess



 

 

***Description:** 

Execute a batch of SQL statements. Upon completion, the method returns .T. when the entire script is executed successfully and .F. otherwise.







 

 

***Example:**
```
TEXT INTO cScript WRAP   // find all unused lot numbers and save to a temp table   SELECT * INTO _tmpprodmstr FROM PRODMSTR WHERE PRODMSTR.PRODUCT <> PRODMSTR.EXTENDED   AND NOT EXISTS (SELECT BL.EXTENDED FROM BINLOCAT BL WHERE BL.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT PD.EXTENDED FROM PICKDETL PD WHERE PD.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT PL.EXTENDED FROM PICKLOC PL WHERE PL.EXTENDED = PRODMSTR.EXTENDED)   AND NOT EXISTS (SELECT RD.EXTENDED FROM RECVDETL RD WHERE RD.EXTENDED = PRODMSTR.EXTENDED)   GO   // remove client base version from the temporary table   DELETE FROM _tmpprodmstr WHERE ( CLIENTNAME IS NOT NULL OR CLIENTNAME <> '' )   AND (EXTENDED = RTRIM( PRODUCT) + space(20 - len(PRODUCT)) + '/' + CLIENTNAME )   GO   // delete unused lots from prodmstr   DELETE FROM PRODMSTR   WHERE EXISTS (SELECT * FROM _tmpprodmstr WHERE EXTENDED = PRODMSTR.EXTENDED)   GOENDTEXToStmt := SQLStatement():New(nil, oConn)oStmt:ExecuteScript(cScript)
```

---

| *Method |  | GetAttribute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

GetAttribute**( nAttribute [, lReturnAsCharacter] )
 






 

***Parameter:**
| nAttribute |
|---|
| lReturnAsCharacter |
***Return value:** 

xValue



 

 

***Description:** 

Returns the current setting of a statement attribute. When lReturnAsCharacter is specified as .T., the return value will be a character string, otherwise the return value will be a numeric. Refer to the Microsoft ODBC API for SQLGetStmtAttr.

---

| *Method |  | MoreResults() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

MoreResults**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

It is very important that all SQLStatement objects, including objects subclassed from the SQLStatement class, are explicitly destroyed when no longer needed@. Otherwise the client application @(and possibly server@) will consume more and more memory and



 

 

***Description:** 

Initiates processing of the next result set in a procedure or a batch of SQL statements. After executing a batch or procedure that includes multiple result set-generating statements, the application is positioned on the first result set. The result set may simply include a row count of the number of rows affected or it may include a complete cursor. The application may process the first or any subsequent result sets, just as it would if there were just a single result set. Once it is done with the first result set, the application calls MoreResults() to move to the next result set. If another result set or count is available, MoreResults returns .T. and initializes the result set or count for additional processing. If an error occurs or no more result sets are available, MoreResults returns .F.







 

 

***Example:**
```
// call CalculateDemand stored proc with the following input params: 'HP41CV', 4 , DATE()oStmt := SQLStatement():New("{call CalculateDemand(?,?,?)}", oConnect)nRowsAffected := oStmt:Execute("HP41CV", 4, date())if nRowsAffected != SQL_XPP_ERROR   ? nRowsAffected, "Rows affected"   while oStmt:MoreResults()       ? oStmt:RecCount(), "Rows affected"   endendif
```

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [cSQLStatement], [oConnection] )
 






 

***Parameter:**
| cSQLStatement |
|---|
| oConnection |
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLStatement class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

| *Method |  | Prepare() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Prepare**( [cSQLStatement] )
 








 

***Return value:** 

lSuccess



 

 

***Description:** 

Prepares an SQL string for execution. Prepared execution is faster than direct execution for statements executed more than once. The primarily reason for this is that the statement is compiled only once; statements executed directly are compiled each time they are executed. Prepared execution should not be used for statements executed a single time. For such statements, it is slightly slower than direct execution since it requires additional function calls. For additional information on prepared execution refer to the Microsoft ODBC API for SQLPrepare. 
 
 **Note:** 
 Parameter queries can only be implemented by using a stored query. Most servers implement stored queries using a precompiled query plan, in such cases parameter queries that contain parameters on indexed fields may not execute efficiently. Because the query engine does not know the values to be passed in a parameter in advance, it can only guess as to the most efficient query plan. In some instances, you can substantially improve performance by not preparing the SQL query containing parameters.

---

| *Method |  | RecCount() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

RecCount**()
 






 

***Parameter:**
| None |
|---|
***Return value:** 

nRowsAffected | -1



 

 

***Description:** 

Returns a count of the number of rows affected. Returns a count of the number of rows affected by the current SQL statement, or (-1) if the number of rows is not available.

---

| *Method |  | Reset() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Reset**( [cSQLStatement], [lDropAttributes] )
 






 

***Parameter:**
| cSQLStatement |
|---|
| lDropAttributes |
***Return value:** 

self



 

 

***Description:** 

Reinitialize a statement object by dropping the current ODBC statement handle and then creating a new one. This method will reinitialize a statement object by dropping the current ODBC statement handle and then creating a new one. It is slightly faster than destroying and subsequently creating a brand new object. By default the new statement will inherit the old statement's attributes, if this is not desired then lDropAttributes must be specified as .T.

---

| *Method |  | SetAttribute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SetAttribute**( nAttribute, xValue )
 






 

***Parameter:**
| nAttribute |
|---|
| xValue |
***Return value:** 

lSuccess



 

 

***Description:** 

Sets attributes related to the statement object. Sets attributes related to the statement object. Refer to the Microsoft ODBC API for SQLSetStmtAttr.

---

#### SQLValue
| ***Type: | Class |
|---|---|
***Description:** 

Describe an SQL data value. Used to transfer data from native Xbase++ data types to native ODBC types as required by ODBC drivers.
 

 




 

***See also:** 

SqlConnection, SqlStatement, SqlSelect, SqlDataSet 
SqlColumn, SqlError
| *** class properties and object properties |  |
|---|---|
|  | A numeric value indicating the number of bytes used to represent the SQL value |
|  | Used to attach additional information to the object as required by the programmer |
|  | A numeric value representing the C type of the SQL value |
|  | Size of current column |
|  | A numeric value representing the number of decimal places in the SQL value |
|  | Numeric value representing the SQL type identifier of the SQL value. |
|  | Native C value. |
| *** class methods and object methods |  |
|  | Creates a new instance of the SQLValue class |

---

| *Instance Exported |  | Bytes |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Bytes**
 






 

***Parameter:**
| nNumber |  | numeric value |
|---|---|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

A numeric value indicating the number of bytes used to represent the SQL value.

---

| *Instance Exported |  | Cargo |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Cargo**
 






 

***Parameter:**
| uValue |  | any kind of value |
|---|---|---|
***Return value:** 

current setting: any data type



 

 

***Description:** 

Used to attach additional information to the object as required by the programmer.

---

| *Instance Exported |  | CType |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

CType**
 






 

***Parameter:**
| nNumber |  | numeric value |
|---|---|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

A numeric value representing the C type of the SQL value (such as, SQL_C_CHAR, SQL_C_SLONG, SQL_C_FLOAT, SQL_C_TYPE_TIMESTAMP).

---

| *Instance Exported |  | Precision |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Precision**
 






 

***Parameter:**
| nNumber |  | numeric value |
|---|---|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

Size of current column. Usualy the length of the binary SQL value.

---

| *Instance Exported |  | Scale |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Scale**
 






 

***Parameter:**
| nNumber |  | numeric value |
|---|---|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

A numeric value representing the number of decimal places in the SQL value. If the SQL value is not a numeric then the :Scale should be set to 0 (zero).

---

| *Instance Exported |  | SQLType |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

SQLType**
 






 

***Parameter:**
| nNumber |  | numeric value |
|---|---|---|
***Return value:** 

current setting: numeric



 

 

***Description:** 

A numeric value representing the SQL type identifier of the SQL value (such as, SQL_CHAR, SQL_INTEGER, SQL_FLOAT, SQL_TYPE_TIMESTAMP).



 

 

***Hint:**
** Refer to your ODBC documentation for a complete list of ODBC data types that are available. **

---

| *Instance Exported |  | Value |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Value**
 






 

***Parameter:**
| C-Value |
|---|
***Return value:** 

current setting: character



 

 

***Description:** 

In Xbase++ a native C value can usually be represented as a binary string, for example an Xbase++ integer numeric value can be converted to a native C 32-bit integer value using the L2Bin() function.

---

| *Method |  | new() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

new**( cValue, nSQLType, nCType, nPrecision, nScale, nBytes )
 






 

***Parameter:**
| cValue |
|---|
| nSQLType |
| nCType |
| nPrecision |
| nScale |
| nBytes |
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLValue class. The prime reason for using the SQLValue class is to override the default data conversions performed by SQLExpress. This may be necessary when an ODBC driver does not support certain ODBC types. In such cases an SQLValue object can be passed as a parameter (instead of a native Xbase++ datatype) when executing an SQL statement using SQLStatement:Execute() or when modifying a cursor using SQLSelect:FieldPut(). For additional information on SQL data types refer to the Microsoft ODBC API documentation.

---

#### SQLCatalogQuery
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
| ***Subclass | SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys, SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns, SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo |
***Description:** 

This is an **abstract class** that is inherited from SQLSelect and provides a base from which all SQLExpress catalog classes are subclassed. 
 
 The following methods do not apply to the SQLCatalogQuery class and are therefore provided to override the inherited functionality of the SQLSelect class: 
 :Append() 
 :CancelUpdate() 
 :Delete() 
 :FieldPut() 
 :Prepare() 
 :SetPrimaryKey() 
 :UpdateRow()
| *** class methods and object methods |  |
|---|---|
|  | Creates a new instance of the SQLCatalogQuery class |

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLCatalogQuery class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source. By default, the SQLCatalogQuery and all inherited classes create a cursor of type SQL_CURSOR_STATIC and a concurrency of type SQL_CONCUR_READ_ONLY.

---

#### SqlListColumnPrivileges
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the columns and associated privileges for a specified table.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of columns and associated privileges for the specified table |
|  | Creates a new instance of the SQLListColumnPrivileges class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], cTableName, [cColumnName] )
 






 

***Parameter:**
| cCatalogName |  | If a driver supports names for some catalogs but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those catalogs that do not have names. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | Schema or owner name. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. cSchemaName cannot contain a string search pattern. |
| cTableName |  | TableName must be specified and cannot contain a string search pattern. |
| cColumnName |  | ColumnName can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. If not specified, all columns are returned. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of columns and associated privileges for the specified table. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLColumnPrivileges.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListColumnPrivileges class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListColumns
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the column names in specified tables.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of column names in specified tables |
|  | Creates a new instance of the SQLListColumns class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], [cTableName], [cColumnName] )
 






 

***Parameter:**
| cCatalogName |  | If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those catalogs that do not have names. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | Search string pattern for schema or owner name. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. |
| cTableName |  | Search string pattern for table names. If not specified, all tables are returned. |
| cColumnName |  | Search string pattern for column names. If not specified, all columns are returned. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of column names in specified tables. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLColumns.



 

 

***Hint:**
** A search string can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. **

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListColumns class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListForeignKeys
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the foreign keys in a specified table (columns in the specified table that refer to primary keys in other tables) or the foreign keys in other tables that refer to the primary key in the specified table.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of the foreign keys in a specified table |
|  | Creates a new instance of the SQLListForeignKeys class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cPKCatalogName], [cPKSchemaName], [cPKTableName], [cFKCatalogName], [cFKSchemaName], [cFKTableName] )
 






 

***Parameter:**
| cPKCatalogName |  | Primary key table catalog name. If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have catalogs. cPKCatalogName cannot contain a string search pattern. |
|---|---|---|
| cPKSchemaName |  | Primary key table schema name. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. cPKSchemaName cannot contain a string search pattern. |
| cPKTableName |  | Primary key table name. cPKTableName cannot contain a string search pattern. |
| cFKCatalogName |  | Foreign key table catalog name. If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have catalogs. cFKCatalogName cannot contain a string search pattern. |
| cFKSchemaName |  | Foreign key table schema name. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. cFKSchemaName cannot contain a string search pattern. |
| cFKTableName |  | Foreign key table name. cFKTableName cannot contain a string search pattern. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of the foreign keys in a specified table

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListForeignKeys class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListPrimaryKeys
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the column names that make up the primary key for a table.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of the primary keys in a specified table |
|  | Creates a new instance of the SQLListPrimaryKeys class |

---

| *Method |  | Eexecute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Eexecute**( [cCatalogName], [cSchemaName], cTableName )
 






 

***Parameter:**
| cCatalogName |  | Catalog name. If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have catalogs. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | Schema or owner name. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. cSchemaName cannot contain a string search pattern. |
| cTableName |  | Table name. cTableName must be specified and cannot contain a string search pattern. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of the primary keys in a specified table. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLPrimaryKeys.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListPrimaryKeys class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListProcedureColumns
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the input and output parameters, as well as the columns that make up the result set for the specified procedures.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of the procedure columns stored in a specific data source |
|  | Creates a new instance of the SQLListProcedureColumns class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], [cProcName], [cColumnName] )
 






 

***Parameter:**
| cCatalogName |  | Procedure catalog name. If a driver supports catalogs for some procedures but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those procedures that do not have catalogs. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | String search pattern for procedure schema names. If a driver supports schemas for some procedures but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those procedures that do not have schemas. |
| cProcName |  | String search pattern for procedure names. If not specified, all procedures are returned. |
| cColumnName |  | String search pattern for column names. If not specified, all columns are returned. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of the procedure columns stored in a specific data source



 

 

***Hint:**
** A search string can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. **

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListProcedureColumns class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListProcedures
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the procedure names stored in a specific data source. Procedure is a generic term used to describe an executable object, or a named entity that can be invoked using input and output parameters.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of the procedure names stored in a specific data source |
|  | Creates a new instance of the SQLListProcedures class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], [cProcName] )
 






 

***Parameter:**
| cCatalogName |  | Procedure catalog name. If a driver supports catalogs for some procedures but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those procedures that do not have catalogs. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | String search pattern for procedure schema names. If a driver supports schemas for some procedures but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those procedures that do not have schemas. |
| cProcName |  | String search pattern for procedure names. If not specified, all procedures are returned. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of the procedure names stored in a specific data source. Procedure is a generic term used to describe an executable object, or a named entity that can be invoked using input and output parameters. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLProcedures.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListProcedures class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.



 

 

***Hint:**
** A search string can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. **

---

#### SqlListSpecialColumns
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the optimal set of columns that uniquely identifies a row in the table or the columns that are automatically updated when any value in the row is updated by a transaction.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures 
SqlListStatistics, SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of special column names in specified tables |
|  | Creates a new instance of the SQLListSpecialColumns class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [nColumnType], [cCatalogName], [cSchemaName], cTableName, [nScope], [nNullable] )
 






 

***Parameter:**
| SQL_BEST_ROWID | Returns the optimal column or set of columns that, by retrieving values from the column or columns, allows any row in the specified table to be uniquely identified. A column can be either a pseudo-column specifically designed for this purpose (as in Oracle ROWID or Ingres TID) or the column or columns of any unique index for the table. |
|---|---|
| SQL_ROWVER | Returns the column or columns in the specified table (if any), that are automatically updated by the data source when any value in the row is updated by any transaction (as in SQLBase ROWID or Sybase TIMESTAMP). |
| SQL_NULLABLE | Return special columns even if they can have NULL values. |
|---|---|
| SQL_NO_NULLS | Exclude special columns that can have NULL values. Note that some drivers cannot support SQL_NO_NULLS, and that these drivers will return an empty result set if SQL_NO_NULLS was specified. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of special column names in specified tables

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListSpecialColumns class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListStatistics
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List statistics about a single table and the indexes associated with the table.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListTablePrivileges, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of statistics about a single table and the indexes associated with the table |
|  | Creates a new instance of the SQLListStatistics class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], cTableName, [nUnique], [nAccuracy] )
 






 

***Parameter:**
| SQL_INDEX_UNIQUE | Return only the indexes that are unique. |
|---|---|
| SQL_INDEX_ALL | Return all indexes. |
| SQL_ENSURE | Requests that the driver unconditionally retrieve the statistics. (Drivers that conform only to the X/Open standard and do not support ODBC extensions will not be able to support SQL_ENSURE). |
|---|---|
| SQL_QUICK | Requests that the driver retrieve the CARDINALITY and PAGES only if they are readily available from the server. In this case, the driver does not ensure that the values are current. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of statistics about a single table and the indexes associated with the table. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLStatistics.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListStatistics class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListTablePrivileges
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List tables and the privileges associated with each table.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTables, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of tables and the privileges associated with each table |
|  | Creates a new instance of the SQLListTablePrivileges class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], [cTableName] )
 






 

***Parameter:**
| cCatalogName |  | Catalog name for the table. If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have catalogs. cCatalogName cannot contain a string search pattern. |
|---|---|---|
| cSchemaName |  | String search pattern for schema names. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. |
| cTableName |  | Search string pattern for table names. If not specified, all tables are returned. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of tables and the privileges associated with each table. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLTablePrivileges.



 

 

***Hint:**
** A search string can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. **

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListTablePrivileges class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListTables
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List the table, catalog, or schema names, and table types, stored in a specific data source.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTypeInfo
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of table, catalog, or schema names, and table types, stored in a specific data source |
|  | Creates a new instance of the SQLListTables class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [cCatalogName], [cSchemaName], [cTableName], [cTableType] )
 






 

***Parameter:**
| cCatalogName |  | String search pattern for catalog name. If a driver supports catalogs for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have catalogs. |
|---|---|---|
| cSchemaName |  | String search pattern for schema names. If a driver supports schemas for some tables but not for others, such as when the driver retrieves data from different DBMSs, an empty string or NIL denotes those tables that do not have schemas. |
| cTableName |  | Search string pattern for table names. If not specified, all tables are returned. |
| cTableType |  | List of table types to match (for example, `Table', `View', `Synonym', `System Table', `Alias'). Refer to your driver documentation for a complete list of table types that are available. |
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of table, catalog, or schema names, and table types, stored in a specific data source. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLTables.



 

 

***Hint:**
** A search string can include wildcard characters using wildcard matching patterns of the underlying DBMS. For maximum interoperability, only the percent (%) and underscore (_) standard SQL-92 wildcard characters should be assumed. An _ will match a single character and a % will match any sequence of 0 or more characters. **

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListTables class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

#### SqlListTypeInfo
| ***Type: | Class |
|---|---|
| ***Parentclass: |  |
***Description:** 

List information about data types supported by the data source.
 

 




 

***See also:** 

SqlCatalogQuery, SqlListColumnPrivileges, SqlListColumns, SqlListForeignKeys 
SqlListPrimaryKeys, SqlListProcedureColumns, SqlListProcedures, SqlListSpecialColumns 
SqlListStatistics, SqlListTablePrivileges, SqlListTables
| *** class methods and object methods |  |
|---|---|
|  | Execute a catalog query to obtain a list of information about data types supported by the data source |
|  | Creates a new instance of the SQLListTypeInfo class |

---

| *Method |  | Execute() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

Execute**( [nDataType] )
 






 

***Parameter:**
| nDataType |  | The SQL data type (for example, SQL_INTEGER, SQL_CHAR, SQL_FLOAT, etc.). SQL_ALL_TYPES specifies that information about all data types should be returned (if not specified SQL_ALL_TYPES is assumed). Refer to your driver documentation for a complete list of data types that are available. |
|---|---|---|
***Return value:** 

nSuccess



 

 

***Description:** 

Execute a catalog query to obtain a list of information about data types supported by the data source. If the query fails, SQL_XPP_ERROR is returned. For a description of columns returned by this query, please consult your driver documentation or the Microsoft ODBC API under SQLGetTypeInfo.

---

| *Method |  | New() |
|---|---|---|
| ***Class: |  |  |
***Syntax:* 

New**( [oConnection] )
 






 

***Parameter:**
| oConnection |
|---|
***Return value:** 

self



 

 

***Description:** 

Creates a new instance of the SQLListTypeInfo class. If oConnection is not specified then an existing connection (if one exists on the current thread) will be used, otherwise the user will be prompted to connect to a data source.

---

| *Function |  | SQLErrorHandler() |
|---|---|---|
***Syntax:* 

SQLErrorHandler**( oOwner, cError, nRetCode, aErrObj )
 






 

***Parameter:**
| oOwner |  | A reference to the SQLExpress object responsible for the error. oOwner will typically be derived from one of the following classes: SQLConnection, SQLStatement, SQLSelect or SQLCatalogQuery |
|---|---|---|
| cError |  | A text string describing the error. If the string contains multiple lines, each line should be terminated with a CRLF. |
| nRetCode |  | The ODBC API function return code. Eg: SQL_SUCCESS_WITH_INFO, SQL_ERROR, SQL_INVALID_HANDLE, SQL_NO_DATA, SQL_NEED_DATA, SQL_STILL_EXECUTING |
| aErrObj |  | An array of one or more SQLError objects describing the error or diagnostic information. |
***Return value:** 

NIL



 

 

***Description:** 

This function is typically called from within an :OnError codeblock. It will log the error to a file, flash a brief error message on the console and, if the error is a result of a communications link failure, the function will automatically attempt to reconnect to the data source. If a connection is re-established after the communications link failure, the function will resubmit a failed SQL statement. In this way a mission critical application will continue to run even though there may be sporatic network disconnections. 
 
 The name of the errorlog file can be specified using the SQLConnection:ErrorLogFile property. It defaults to SQLERROR.LOG





 

 

***See also:** 

SQLErrorLog

---

| *Function |  | SQLErrorLog() |
|---|---|---|
***Syntax:* 

SQLErrorLog**(cString, [cFile], [lAppend], [nMaxSize])
 






 

***Parameter:**
| cString |
|---|
| cFile |
| lAppend |
| nMaxSize |
***Return value:** 

lSuccess



 

 

***Description:** 

Write the string cString to a file. If not specified, cFile defaults to SQLERROR.LOG. If the file does not exist, it will be created. If lAppend is set to .T. (the default), then cString will be appended to the end of the file. Otherwise the current file (if there is one) will be overwritten. The function returns .T. if the data was written successfully. 
 
 The optional parameter nMaxSize can be used to specify the maximum size in bytes of the log file. When the file reaches this size, it will be renamed with a tilde "~" extension and a new file will be created. If not provided nMaxSize defaults to 1000000 bytes.





 

 

***See also:** 

SQLErrorHandler

---

## SQLExpress for Xbase++

## Release 3.3.00

## Documentation

---

created by HTML Help Generator 


Copyright ©DS-Datasoft GmbH

---

#### Class Methods
| New([cDataSource],[cUserName],[cPassword],[lReadOnly]) | Establishes a new connection and returns a connection object |
|---|---|
| LoadDriver() | Loads the 3.x ODBC driver manager and sets environment attributes |
| UnloadDriver() | Unloads ODBC driver manager |
| GetDrivers() | Return an array of available ODBC drivers and their attributes as keyword-value pairs |
| GetDataSources() | Return an array of ODBC data sources and drivers available |
| ActiveConnections() | Returns the total number of open connections |
| GetActiveConnections() | Returns an array of objects with references to all active SQLConnection instances |
| FindConnection() | Finds an existing SQLConnection object on current tread |
| CommitAllTransactions() | Commits all open transactions on all open connections |
| RollbackAllTransactions() | Rolls back all open transactions on all open connections |
| Close() | Close connection |
| DestroyContext() | Kills all connections that were created in current thread |

---

#### Class Properties
|  | Returns SQLXpp library copyright information |
|---|---|
|  | Enable or disable console display of driver error and warning messages |
|  | Returns the environment handle used by the ODBC driver manager |
|  | Number of seconds to wait for a login request |
|  | Returns SQLXpp library version number as a string |

---

#### Configurable Properties
|  | Control whether an auto-reconnect is attempted |
|---|---|
|  | Specifies the default maximum buffer size |
|  | Used to attach additional information to the object as required by the programmer |
|  | Number of seconds to wait for any request on the connection to complete before returning to the application |
|  | Force SQL datetime values converted to native Xbase++ date types |
|  | The name of the file where errors are logged |
|  | Starting and ending delimiter of a quoted identifier in a SQL statement |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value from a table containing a auto-unique field |
|  | codeblock that will be evaluated when an ODBC and/or data source specific error occurs |
|  | Setting for statements and queries that fail due to a deadlock, will be automatically resubmitted |
|  | Get/Set transaction isolation |

---

#### Connection Life Cycle
| Connect([cDataSource],[cUserName],[cPassword],[lReadOnly]) | Establishes a new connection and returns a connection object |
|---|---|
| DriverConnect([nWindowHandle],[cConnectString],[nDriverCompletion],[lReadOnly] ) | Alternative method to connect to a data source |
| BrowseConnect(cConnectString,bConnectBlock,[lReadOnly] ) | Connect to a data browse |
| Reconnect([lForceReconnect],[nConnectionTimeout]) | This method attempts to reconnect to a data source |
| Disconnect() | Disconnects from the data source |
| Destroy() | Kills connection object and disconnects from the data source |

---

#### Readonly Properties
|  | A reference to the ODBC connection handle |
|---|---|
|  | Xbase++ ID number of thread that was used to establish connection for current connection object |
|  | Most recent result code returned by the ODBC driver |
|  | Most recent warning or error message returned by the ODBC driver |
|  | Name of the default collation |
|  | Name of the current database in use as defined by the data source |
|  | Name of the DBMS product accessed by the driver |
|  | Version of the DBMS product accessed by the driver |
|  | Determine if identifiers such as table and column names are case sensitive |
|  | Maximum number of active connections supported by the driver |
|  | Maximum number of active statements allowed by driver on current connection |
|  | Maximum length of a SQL statement allowed by driver on current connection |
|  | Check currently connected datasource supports multiple result sets |
|  | Indicates if driver is capable of transaction processing |
|  | Indicates if connection has been defined as readonly |
|  | Check if connection object is currently connected to a data source |
|  | Get final connection string |
|  | Name of ODBC data source currently connected to |
|  | Login user name as returned by driver |
|  | Login password as returned by driver |

---

#### SQL Statement
| Execute(cSQLStatement,[aParameters]) | Execute the specified SQL statement |
|---|---|
| ExecuteScript(cSQLScript) | Execute a batch of SQL statements |
| Cursor([cSQLStatement],[nConcurrency],[nCursorType]) | Create a new SQLSelect cursor object on the current connection |
| DataSet([xSQLSelect],[xSQLParam],[aPrimaryKey],[nMaxRows],[abAddCols],[bFilter],[lTrim],[lDateTimeAsDate],[lReadOnly] ) | Create an instance of the SQLDataSet class on the current connection |
| RDataSet([xSQLSelect],[xSQLParam],[aPrimaryKey],[nMaxRows],[abAddCols],[bFilter],[lTrim],[lDateTimeAsDate]) | This method will create a read-only SQLDataSet instance using the current connection |
| NewStatement([cSQLStatement]) | Create a new SQLStatement on the current connection |
| DropStatement(oStmt) | Drops a SQLStatement or SQLSelect object and releases associated memory |

---

#### Class Methods
| New([xSQLSelect],[oConnection],[xSQLParam],[aPrimaryKey],[nMaxRows],[abAddCols],[bFilter],[lTrim],[lDateTimeAsDate],[lReadOnly]) | Creates a new instance of the SQLDataSet class used for managing a client-side cursor. |
|---|---|

---

#### Configurable Properties
|  | Define a codeblock filter condition. |
|---|---|
|  | Used to attach additional information to the object as required by the programmer. |
|  | Codeblock that will filter out rows of data. |
|  | Indicates if query was cancelled from an external thread. |
|  | If .T., dataset uses a smaller memory footprint. |
|  | Timeout for execution an SQL query. |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value. |
|  | Get/Set the maximum number of rows to read into the dataset. |
|  | Set/get codeblock evaluated when an ODBC and/or data source specific error occurs. |
|  | A numeric array indicating column positions by which dataset set is sorted. |
|  | Determine the parameter(s) that will be used for executing the SQL 'SELECT' query. |

---

#### Get/Set Data
| Append([xVal]) | Append one or more rows of data to the dataset. |
|---|---|
| Insert([nRow], [xVal]) | Insert one or more rows of data into the dataset. |
| Delete([nRow]) | Remove the specified row from the dataset. If nRow is not specified, the current row will be deleted. |
|  | Only for compatibility. |
|  | Indicates if current row in dataset has been modified. |
|  | Maintains compatibility with the SQLSelect class. |
| CancelUpdate([nRow]) | Undo changes made to a specific row within the dataset. |
|  | Get the count of the number of columns in the dataset. |
| FieldPos(xColumn) | Get the position of a specified column within the result set. |
| FieldName(xColumn) | Get the name of the specified column. |
| FieldGet(xColumn, [nRow]) | Retrieve the contents of the specified column. |
| isNull(xColumn, [nRow]) | Check if specified column is NULL. |
| FastFieldGet(nColumn, [nRow]) | Fast version of :FieldGet. |
| FieldPut(xColumn, xValue, [nRow]) | Assign a value to the specified column within the result set. The optional parameter nRow may be provided in order to access a specific row number within the dataset. If not specified, the current row will be used. |
| RecordGet([nRow]) | Get an entire row from the dataset as an array. |
| RecordPut(aRowValues, [nRow]) | Modify an entire row within the dataset with the contents of the passed array aRowValues. |

---

#### Life Cycle
| AsyncPriority([nPriority]) | Get or set execution priority of the background fetch data thread initiated by :ExecuteAsync(). |
|---|---|
| Cancel() | This method may be used by an external thread to signal the current thread to stop fetching data. |
| ClearRelation() | Clears all relations previously defined with :SetRelation. |
| Close() | Clear out all data in current as well as child datasets linked through a relation. |
| Commit() | Save changes to source table. |
| Destroy() | Clear out all data in current as well as child datasets linked through a relation. |
| Execute() | Maintains compatibility with the SQLSelect class. |
| ExecuteAsync() | Fetch data from server into client side cursor using a background thread. |
| FetchData() | Fetch data from server into client side cursor. |
| MoreResults() | This method is provided to maintain compatibility with the SQLSelect class. It does nothing. |
| Refresh() | Signal object to refetch data. |
| RefreshRow(oCursor, [lRemoveFromDataset]) | Import a new row or refresh an existing row in the dataset. |
| SetPrimaryKey(xColumn) | Specify a column or array of columns to be used as a unique index in searched updates and deletes. |
| SetRelation(oSQLDataSet) | Adds a relation to a child SQLDataSet object. |
| Sort([axbOrder], [lAscending]) | Sort the dataset. |

---

#### Managing Columns
| GetSQLColumn(xColumn) | Get a reference to the base SQLColumn object. |
|---|---|
| AddColumn(cName, [bDataLink]) | Add a column of data to dataset. cName is the name of the new column that will be used to reference the column using :FieldGet and :FieldPut. bDataLink is an optional codeblock that will be used to fill the column with data, if not specified the new column will be empty. |
| DelColumn(xColumn) | Remove the specified column from the dataset. |
| DelEmptyColumns() | Remove all empty columns from the dataset. |
| IsColumnEmpty(xColumn) | Determine if the specified column is empty as defined by the Xbase++ function Empty(). |
| GetColumnData(xColumn) | Get an entire column from the dataset as an array. |

---

#### Readonly Properties
|  | Reference to the parent SQLConnection object. |
|---|---|
|  | Reference to the base SQLSelect object. |
|  | Check for SQL datetime values inside the dataset. |
|  | Most recent result code returned by the ODBC driver. |
|  | Most recent warning or error message returned by the ODBC driver. |
|  | Check for trimmed character fields in dataset. |
|  | Check if result set was truncated. |
|  | Stores a count of the total number of rows affected by the last :Commit() operation. |
|  | The SQL 'SELECT' string used to build the dataset. |

---

#### Record Movement
| Bof() | Returns .T. when the row pointer is at top of result set. |
|---|---|
| Eof() | Returns .T. when the row pointer is at bottom of result set. |
| GoTo([nRow]) | Position the row pointer on the specified row number. |
| GoTop() | Position the row pointer on the first row of the result set. |
| GoBottom() | Position the row pointer on the last row of the result set. |
| RecCount() | Returns a count of the number of rows in the dataset. |
| RecNo() | Pointer to current row position in dataset. |
| Skip([nRowCount]) | Move forward or backward relative to the current row. |
| Skipper(nSkip) | Codeblock that is used to move the row pointer of the cursor. |
| Locate(axbFind, axColumn, [lRest], [nCount]) | Sequentially search for axbFind within the dataset. |
| Seek(axValue, [axColumn], [lSoftSeek]) | Perform a fast binary search for axValue within a sorted dataset. |

---

#### Class Methods
| New([cSQLStatement],[oConnection],[nConcurrency],[nCursorType]) | Creates a new instance of the SQLSelect class. |
|---|---|

---

#### Configurable Properties
|  | Get/Set cursor concurrency. |
|---|---|
|  | Get/Set cursor type. |
|  | Get/Set cursor name. |
|  | Converts SQL datetime values to native Xbase++ date types. |
|  | Provides the SQL SELECT syntax for retrieving the last inserted identity value. |
|  | Get/Set the maximum number of rows to return to the application for a SELECT statement. |
|  | Get/Set the number of seconds to wait for execution of a SQL statement. |
|  | This property indicates the method that will be used to delete cursor rows. |
|  | This property indicates the method that will be used to update cursor rows. |

---

#### Cursor Life Cycle
| Close() | Close cursor and free allocated memory. |
|---|---|
| Refresh() | Refresh the cursor from the data source. |
| SetPrimaryKey(xColumn, [cTable]) | Specify a column or array of columns to be used as a unique index. |

---

#### Get/Set Data
| Append() | Insert a new row. |
|---|---|
| Delete() | Mark current row for deletion. |
| Deleted() | Indicates if current row has been marked for deletion. |
| isRowModified() | Indicates if current row in result set has been modified. |
| UpdateRow() | Modify the physical table from values in the current row buffer. |
| CancelUpdate() | Cancel changes made to the current row buffer. |
| GetSQLColumn(xColumn) | Returns a reference to the SQLColumn object for the specified cursor column. |
| FCount() | Returns a count of the number of columns in the result set. |
| FieldPos(xColumn) | Get the position of a specified column within the result set. |
| FieldName(xColumn) | Get the name of the specified column. |
| FieldGet(xColumn) | Retrieve the contents of the specified column. |
| isNull(xColumn) | Returns .T. if the value for the specified column is NULL. |
| FieldPut(xColumn, xValue) | Assign a value to the specified column within the result set. |
| RecordGet() | Get the current cursor row as an array. |
| RecordPut(aRowValues) | Modify the current cursor row with the contents of the passed array aRowValues. |

---

#### Readonly Properties
|  | Stores a count of the number of rows affected by the last row update operation. |
|---|---|
|  | A numeric array indicating column positions by which result set is sorted. |

---

#### Record Movement
| Bof() | Returns .T. when the row pointer is at top of result set. |
|---|---|
| Eof() | Returns .T. when the row pointer is at bottom of result set. |
| GoTo([nRow]) | Position the row pointer on the specified row number. |
| GoTop() | Position the row pointer on the first row of the result set. |
| GoBottom() | Position the row pointer on the last row of the result set. |
| RecCount() | Returns a count of the number of rows in the result set, or (-1) if the number of rows is not available. |
| RecNo() | Pointer to current row position in result set. |
| Skip([nRowCount]) | Move forward or backward relative to the current row. |
| Skipper(nSkip) | This method is used to move the row pointer of the cursor. |
| Locate(axbFind,[axColumn],[lRest],[nCount]) | Sequentially search for axbFind within a result set. |
| Seek(axValue,[axColumn],[lSoftSeek]) | Perform a fast binary search for axValue within a scrollable and sorted result set. |

---

#### Class Methods
| New([cSQLStatement],[oConnection]) | Creates a new instance of the SQLStatement class. |
|---|---|

---

#### Configurable Properties
|  | Used to attach additional information to the object as required by the programmer. |
|---|---|
|  | Enable or disable console display of driver error and warning messages. |
|  | Optionally codeblock that will be evaluated when an ODBC and/or data source specific error occurs. |
|  | Contains a copy of parameters passed to the :Execute() method. |
|  | Access existing SQL statement string or assign new SQL statement string for execution. |

---

#### Readonly Properties
|  | Reference to the parent SQLConnection object. |
|---|---|
|  | Most recent result code returned by the ODBC driver. |
|  | Most recent warning or error message returned by the ODBC driver. |
|  | A reference to the current ODBC statement handle. |

---

#### Statement Life Cycle
| Prepare([cSQLStatement]) | Prepares an SQL string for execution. |
|---|---|
| Execute([aParameters]) | If the statement has not been prepared, it will be submitted to the data source, compiled and executed. |
| Execute([xParam1],[xParam2],...) | If the statement has not been prepared, it will be submitted to the data source, compiled and executed. |
| ExecuteScript(cSQLScript) | Execute a batch of SQL statements. |
| MoreResults() | Initiates processing of the next result set in a procedure or a batch of SQL statements. |
| Cancel() | Cancel processing of an SQL statement. |
| Reset([cSQLStatement],[lDropAttributes]) | Reinitialize a statement object by dropping the current ODBC statement handle and then creating a new one. |
| Destroy() Drop the SQL statement object and release associated memory. |  |