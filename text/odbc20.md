# odbc20

---

## Getting Started
The term "Open Database Connectivity" (ODBC) describes a programming standard
for database access which is accepted and supported by many producers of
Database Management Systems (DBMSs). The Alaska Software ODBC Database Engine
(ODBCDBE) encapsulates the ODBC programming interface and integrates it
transparently into the Xbase++ programming language. This enables an Xbase++
programmer to develop database applications accessing different DBMSs with
the same source code and without the necessity to recompile and relink the
source code if the DBMS is changed. Based on the Alaska Software technology
and the ODBC standard, the ODBCDBE grants a maximum level of interoperability
between an application program and various DBMSs.

To successfully access different DBMSs from the same Xbase++ application,
and to take maximum advantage of the ODBCDBE, requires some basic knowledge
about the architecture of such database applications and the layers they
consist of. This is subject of the following chapters.

---

### About Client/Server Concepts
In its broadest sense, a client/server system can be viewed as a model for
application development where different tasks are performed by at least two
computers. One computer, the
client, sends requests to the second computer, the server, which replies
to the request by returning data to the client, for example. A rudimentary
form of a C/S system is a file server used as a central storage for files
accessed by many client stations. This way, data can be shared between
multiple computers in a network, and is available for multiple users at
the same time.

Many of today's PC-based database applications use a file server for data
sharing, especially those written in an Xbase language. Their common
denominator is the DBF file format for database files which is widely
accepted for its simplicity and ease of use. A DBF file is usually
accompanied by one or more index files which are opened along with the DBF
file and allow for rapid access of the data stored in it. When such data
is requested from a client station in a network, it is the file server which
opens the file for the client and returns the requested data. The client
computer, in turn, presents the data to the user, who may change data. All
changed data is sent back to the file server and written into a DBF file,
so that changes become permanent and visible to all other client computers
in the network.

All Xbase database applications relying only on a file server for
opening, closing and updating database files are easy to maintain since
there is verly little administrative work required for database maintenance.
However, they all suffer from technical restrictions and disadvantages
imposed partly by the Xbase language and partly by the file server concept.
This can lead to a rapidly declining performance in a growing network,
frequent index file corruptions or even a loss of sensitive data.

For example, a file handle is used whenever the file server opens a file
for a client station. If 10 clients request data from the same database
file at the same time, the server opens that file 10 times and uses
10 file handles. When the network grows to 100 client stations it becomes
obvious that file handles can become a limiting factor on the server. The
more so, when a medium sized database application runs which uses 10 DBF
files, each accompanied with four index files. This requires 50 file handles
on the server for one client station, and 5000 handles for 100 clients.

The really critical situation in file server based database applications,
however, occurs each time a user changes data on a client station that
requires the file server to update multiple files. This happens when data
must be written to a single DBF file that is opened along with
index files, or when multiple DBF files must be updated. If something goes
wrong before the file server has updated all files -be it a server break
down, a power outage or something else- the integrity of data
is no longer guaranteed.

This situation is resolved using a Database Management System (DBMS), such
as an SQL Database, as an additional "layer" between file server and
client station. When a DBMS is installed on the file server, it
takes the role of a mediator between the file server's operating system and
a client station by receiving a client's request, routing it to the
file server and returning the reply. This not only leads to a true
client/server architecture but has some major advantages:

1.

Files are opened on the file server by the DBMS only once for
all client stations. This reduces the required number of file handles drastically.

2.

The DBMS can monitor the success of file updates, or transactions,
and secure the integrity of the database.

3.

The client application can take advantage of functionalities built into
the DBMS.

These advantages lead to a high level of data security and relieve the
programmer from programming tasks that can be "outsourced" to the DBMS.
Each task that can be performed by the DBMS results in less network
traffic in a multi-user environment.

---

### ODBC layers (Definition of terms)
A database application that uses the Alaska Software ODBC Database Engine
(ODBCDBE) consists of several layers, for each of which different terms
exist. This may be confusing for a beginner since some terms can be
used as a synonym for other terms. However, in this documentation synonyms
are avoided (if possible) and one term is used for one thing only. This
requires you to understand the meaning of the terms used.

Let us first have a look at the various layers of a database application
that uses the ODBCDBE:

***ODBC layers***

There are six layers, all of which may reside on one computer but are usually
located on two computers (or more). This is indicated in the illustration with
"Client side" and "Server side" of a database application. The diagram
includes several steps which can be described in the following way:

1.

The application program **loads** the ODBCDBE.

2.

The ODBCDBE connects to the ODBC Driver Manager which loads 
an appropriate ODBC driver. The ODBC driver connects to the DBMS.
For the connection, **configuration data** is provided in form of an
ODBC Data Source.

3.

Once connected, the ODBCDBE communicates with the application program
and the ODBC driver manager.

4.

The ODBC driver manager communicates with the ODBCDBE and the 
ODBC driver.

5.

The ODBC driver communicates with the ODBC driver manager and the 
DBMS.

6.

The DBMS manages data and file access.

These steps describe the context for the terms used in this
documentation and what must be done in an application to successfully
access a DBMS via the ODBCDBE.

**Application program**

This is the executable file resulting from compiling and linking the source
code of an Xbase++ application. Synonyms are: Application, Client
application, Client side program, Database application.

**ODBCDBE**

Abbreviation for "ODBC Database Engine". This engine is available
in an application program when the ODBCDBE.DLL file is loaded by calling
the DbeLoad() function.

**ODBC Driver Manager**

A service program that manages different ODBC drivers required for
different data sources.

**ODBC Driver**

A service program that translates requests of a client application sent
to a server application (DBMS). An ODBC driver works similar
to a printer driver which translates the requests of a text processing
program to printer instructions. An ODBC driver translates requests of
a client application to DBMS specific instructions.

**ODBC Data Source**

This term describes the configuration data required by ODBC driver manager
and ODBC driver to connect to the data source accessed by the ODBCDBE.
ODBC data sources contain the data required to connect to a data source.

**Database Management System**

A DBMS is a program on the server side of a database application. It 
handles the file access within a database and may provide for logical
rules when data is changed by a client application.

**Database**

In Xbase programming languages, the term "Database" is used for a single
DBF file. However, one DBF file represents one "Table", and a database
may consist of multiple tables. Therefore, the term "Table" is a synonym
for a single DBF file, while "Database" stands for all tables used by
an application. A DBMS handles databases consisting of multiple
tables, indexes and rules (this is unknown in Xbase programming languages
but common in SQL DBMSs).

**Data source**

A database is a data source, but a data source is not necessarily a
database. The generic term "data source" describes any kind of software
that provides data for an application program. However, this term must
not be confused with "ODBC Data Source". The latter contains configuration
data for an ODBC Driver and the Driver Manager, while "data source" could
be a database, an application server or a live data connection, for example.

It is essential to be aware of the different layers of an application
program that uses the ODBCDBE. Although this looks quite complex at first
sight, the usage is rather simple. The important things to know are how to
load the ODBCDBE in an application program and how to supply configuration
data to the ODBC layers. This is subject of the next chapter.

---

### How to use a foreign DBMS
This chapter demonstrates the basic steps required for accessing
a foreign DBMS, such as an SQL DBMS, for example. The programming
technique follows always the same pattern, no matter what ODBC compliant
software provides for the data source. When you understand the basic steps,
you can access any data source, or database, that is accessible via the
ODBC standard. Here is the source code outlining the basic steps:

```
01:   #pragma Library( "Adac20b.lib" )
02:
03:   PROCEDURE DbeSys
04:      DbeLoad( "ODBCDBE" )
05:      DbeSetDefault( "ODBCDBE" )
06:   RETURN
07:
08:   PROCEDURE Main
09:      LOCAL cConnect, oSession
10:
11:      cConnect := "DBE=ODBCDBE"
12:      cConnect += ";DSN=OrderProcessing"
13:      cConnect += ";UID=John"
14:      cConnect += ";PWD=Camelot"
15:
16:      oSession := DacSession():new( cConnect )
17:
18:      IF .NOT. oSession:isConnected()
19:         ? "Unable to connect to server !"
20:         ? oSession:getLastMessage()
21:         QUIT
22:      ENDIF
23:
24:      USE Customer
25:      Browse()
26:      CLOSE ALL
27:
28:      oSession:disconnect()
29:   RETURN
```
The program starts with a #pragma directive which instructs the linker to
link the import library ADAC20B.LIB to the application program. This is the
best way to make sure that the ADAC20B.DLL file will be loaded when the
program is started. The ADAC20B.DLL contains the DacSession class which is
always required when the ODBCDBE is used by an application program.

The program code continues with the DbeSys() procedure. If you have
developed applications with Xbase++ already, you are familiar with
DbeLoad() and DbeSetDefault() (line #3 and #4). The functions load the
ODBC database engine and define it as the default DBE for opening
tables, or database files.

When DbeSys() returns, procedure Main() is executed and its first task is
to build a **Connection String** (lines #11-14). This is a character string
containing information required for establishing a connection between an
application program (client side) and a data source (server side).
The connection string contains a list of name=value pairs separated with
semi-colons. This string is the most important part for successfully
using the ODBCDBE since a connection will fail if connection data is
incorrect. If the connection fails, the data source is not available
and the ODBCDBE cannot be used.

Once the connection string is prepared, it is used by a DacSession object
created in line #16. This object establishes a connection to the DBMS
on instantiation. A successful connection is then checked in line #18, and
the program terminates when the connection failed. However, this is
not the case in the example program since all data required for a
connection is included in the connection string:

**DBE=**

"ODBCDBE" is the name of the Xbase++ database engine which handles database
access.

**DSN=**

"OrderProcessing" is the ODBC Data Source Name. It identifies the ODBC data
source on the computer to be used for the connection. ODBC data sources are
created with the ODBC Data Source Administrator tool described in
the following chapter. For now it is sufficient to know that an ODBC data
source defines the ODBC driver that must be used, for example, on which
server computer the DBMS is actually running and which database is
accessed on the server. Just assume an SQL database having the same name as
the ODBC data source. The database is used for order processing and consists of
tables holding Customer data, Product data, Order data and Payment data,
for example.

**UID=**

The user ID is required for login. In the example, the user "John" logs in.

**PWD=**

"Camelot" is the password required for login.

When the connection to the server is established by the DacSession object,
the SQL database can be accessed using the Xbase++ programming language. In
line #24, for example, the Customer table of the OrderProcessing database
is opened with the USE command. This SQL table is viewed by calling the
Browse() function in line #25, and is closed in line #26.

The final step in using data sources with the ODBCDBE is line #28 which
interrupts the connection to a data source by calling the *:disconnect()*
method of the DacSession object.

**Summary**

The programming pattern for accessing ODBC compliant data sources with the
ODBCDBE includes always the following steps:

**1.**

Loading the ODBCDBE with DbeLoad().

**2.**

Creating a connection string (this is supplemented by the ODBC Data
Source Administrator tool).

**3.**

Creating a DacSession object by passing the connection string to
the *:new()* method.

**4.**

Accessing the data source using the Xbase++ programming language.

**5.**

Disconnecting from the data source with the *:disconnect()* method
of the DacSession object.

---

### Creating ODBC data sources
ODBC data sources are required for connecting an application program to
a data source, such as an SQL database, for example. An ODBC data source
is created and configured by the ODBC Data Source Administrator, a utility
program accessible via the system control panel. Depending on the
operating system version, the ODBC Data Source Administrator is started
by double clicking the icon "ODBC", "ODBC Data Sources" or
"Data Sources (ODBC)" in the control panel. As an alternative, the
ODBC Data Source Administrator can be started by entering
on the DOS prompt: START ODBCAD32.

***The ODBC Data Source Administrator***

Three different types of ODBC data sources can be defined in three
tab pages. The difference between the types affects only the visibility
of ODBC data sources, or who can access and use them.

**User DSN**

Only the current user of the computer can use this ODBC data source.

**System DSN**

All users having access to the computer can use this ODBC data source.

**File DSN**

The ODBC data source is stored in a DSN file. If the DSN file resides on
a file server, the ODBC data source can be shared across an entire network.

The procedure for creating an ODBC data source is the same for all three
types:

1.

Click the **Add** button. A dialog window presenting a list of installed
ODBC drivers appears.

2.

Select the ODBC driver required for accessing the desired data source
and click **Finish**. A driver-specific configuration dialog window
is displayed.

3.

Enter the symbolic name of the new ODBC data source. It is the Data Source
Name by which the ODBC data source is identified lateron. If a File DSN is
created, this name is also used as the DSN file name.

4.

An optional description for the new ODBC data source can be entered.

5.

Further configuration data may be required or different options can be
selected. This depends on the ODBC driver. For example, if an SQL database
is accessed, the name of the database and the name of the server computer
running the DBMS may be required.

6.

Click the **Ok** button when the configuration is complete. The new
ODBC data source is then displayed in the tab page.

---

## Connections and ODBC configuration
A variety of data sources becomes transparently accessible via the ODBCDBE
using Xbase++ as the programming language. Each data source requires an
appropriate ODBC driver to be available on a computer. In addition,
proper configuration data must be supplied when a connection
between an application program and the data source is established. This
chapter explains how to obtain information about ODBC drivers and ODBC
data sources, and demonstrates how to establish connections to different
data sources.

---

### Retrieving local ODBC configuration data
Information about ODBC drivers and ODBC data sources can be obtained from
the ODBCDBE without connecting to a data source. This is accomplished by
calling the DbeInfo() function and passing to it #define constants
available in the ODBCDBE.CH file. The following sections demonstrate how
to retrieve information about ODBC drivers and ODBC data sources
available on a computer.

---

#### Which ODBC drivers are installed?
When an application program accesses data sources via the ODBCDBE, it
relies on the existence of an appropriate ODBC driver being installed
on a computer. If an application will be installed on computers unkown
to the application programmer, it might be necessary to detect in the
application's start-up routine if the required ODBC driver(s) exist on
that computer.

The following program can be used to list all ODBC drivers available on
a computer:

```
   #include "Odbcdbe.ch"

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN

   PROCEDURE Main
      LOCAL aDriver, cDriverName, aAttributes, i, imax

      aDriver := DbeInfo( COMPONENT_DATA, ODBCDBE_DRIVERS )
      imax    := Len( aDriver )

      FOR i:=1 TO imax
         cDriverName := aDriver[i,1]
         aAttributes := aDriver[i,2]

         ? cDriverName
         AEval( aAttributes, {|x,n| QOut(n,x) } )
      NEXT
   RETURN
```
The #define constant ODBCDBE_DRIVERS causes DbeInfo() to return a 2-column
array. The first column contains the names of available ODBC drivers and
the second column contains arrays of attributes for the ODBC driver:

```
   { { cDriverName1, { xAttribute1, ... , xAttribute1N } }, ;
     { cDriverName2, { xAttribute2, ... , xAttribute2N } }  ;
   }
```
Elements of the array holding ODBC driver attributes can be accessed using
#define constants listed in the following table.

| Constants for the ODBC driver attribute array |  |  |
|---|---|---|
| Constant | Data type | Description |
| *) For a list of possible values see table below. |  |  |
| ODBC_DRIVER_APILEVEL *) | N | API conformance level of driver |
| ODBC_DRIVER_CONNECTFUNCTIONS *) | C | Series of three letters "Y\|N" indicating connect APIs of driver |
| ODBC_DRIVER_CREATEDSN | C | Driver description |
| ODBC_DRIVER_PATH | C | Path of driver DLL |
| ODBC_DRIVER_ODBCVER | C | Supported ODBC version |
| ODBC_DRIVER_FILEEXTNS | C | Comma separated list of supported file extensions |
| ODBC_DRIVER_FILEUSAGE *) | N | Type of data source |
| ODBC_DRIVER_SETUP | C | Path for setup DLL |
| ODBC_DRIVER_SQLLEVEL *) | N | Supported SQL-92 grammar |
| ODBC_DRIVER_USAGECOUNT | N | Number of installed components using this driver |

| Values for ODBC_DRIVER_APILEVEL |  |
|---|---|
| Value | Description |
| 0 | none |
| 1 | level 1 supported |
| 2 | level 2 supported |

| Values for ODBC_DRIVER_CONNECTFUNCTIONS |  |
|---|---|
| Value | Description |
| 1st Y | SQLConnect |
| 2nd Y | SQLDriverConnect |
| 3rd Y | SQLBrowseConnect |

| Values for ODBC_DRIVER_FILEUSAGE |  |
|---|---|
| Value | Description |
| 0 | DBMS (SQL) |
| 1 | Single file (Xbase) |
| 2 | Multi file (Access) |

| Values for ODBC_DRIVER_SQLLEVEL |  |
|---|---|
| Value | Description |
| 0 | SQL-92 entry |
| 1 | FIPS127-2 transitional |
| 2 | SQL-92 intermediate |
| 3 | SQL-92 full |

---

#### Which ODBC data sources are defined?
ODBC Data Sources (DSNs) defined on a computer via the ODBC Data Source
Administrator contain the information required to connect to a data source.
If an application relies on DSNs or if it creates a connection
string on its own is up to the application programmer. DSN usage is much
more comfortable than connecting to a data source programmatically. 
The following code demonstrates how to retrieve DSNs defined on a
computer.

```
   #include "Odbcdbe.ch"

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN

   PROCEDURE Main
      LOCAL aDataSrc, i, imax

      aDataSrc := DbeInfo( COMPONENT_DATA, ODBCDBE_DATASOURCES )
      imax     := Len( aDataSrc )

      FOR i:=1 TO imax
         ? "Data source:", aDataSrc[i,1]
         ? "ODBC driver:", aDataSrc[i,2]
      NEXT
   RETURN
```
DbeInfo() returns a 2-column array holding character strings. The first
column describes a data source and the second column the corresponding
ODBC driver.

```
   { { cDataSource1, cODBCDriver1 }, ;
     { cDataSourceN, cODBCDriverN }  ;
   }
```

---

#### Which keywords must exist in the connection string?
The connection string is the most critical part in ODBCDBE usage when
an application does not use a DSN defined on a computer but creates the
connection string on its own. If a connection string is not properly
formatted or if it does not contain all required data, the connection to
a data source will fail, unless the ODBC driver prompts the user to enter
missing data and the user knows the correct data.

The format of the connection string is usually documented in the manuals
shipped with the software providing the data source. However, it can be
a tedious search-job to find this information. An alternative is to
query the ODBC driver and to obtain the correct format for a connection
string from the driver. This is possible for all non-file-based data
sources (usually, these are SQL DBMSs). It is not possible for
file based data sources. The following program demonstrates this
approach:

```
#include "Odbcdbe.ch"

PROCEDURE DbeSys
   DbeLoad( "ODBCDBE" )
   DbeSetDefault( "ODBCDBE" )
RETURN

PROCEDURE Main
   LOCAL aDriver, cDriver, i, imax

   aDriver := DbeInfo( COMPONENT_DATA, ODBCDBE_DRIVERS )
   imax    := Len( aDriver )

   FOR i:=1 TO imax
      IF aDriver[i,2,ODBC_DRIVER_FILEUSAGE] == 0
         cDriver := aDriver[i,1]
         // start trial
         DbeInfo( COMPONENT_DATA, ;
                  ODBCDBE_SET_TRIAL_SERVER, ;
                 "DRIVER={" + cDriver +"};" )

         ? "--------", cDriver, "---------"
         ? DbeInfo( COMPONENT_DATA, ODBCDBE_GET_TRIAL_SERVER )
         // stop trial
         DbeInfo( COMPONENT_DATA, ODBCDBE_SET_TRIAL_SERVER)
      ENDIF
   NEXT
RETURN
```
Passing ODBCDBE_SET_TRIAL_SERVER along with the name of an ODBC driver
to DbeInfo() instructs the specified ODBC driver (client side) to prepare
itself to retrieve the connection string format from the data source
(server side).

When the ODBC driver is prepared, DbeInfo() receives
ODBCDBE_GET_TRIAL_SERVER and returns the character string the ODBC driver
has received from the data source. The following example is the result of
querying Microsoft SQL Server and demonstrates formatting rules
(NOTE: the result
string below is split into 5 lines for better explanation. A connection
string does not contain line breaks. The example below is effectively a
"one-liner"):

```
01: SERVER:Server={ALASKA02,ALASKA04};
02: UID:Login ID=?;
03: PWD:Password=?;
04: *APP:AppName=?;
05: *WSID:WorkStation ID=?
```
The connection string format includes information about compulsory and
optional data that must or may be provided when connecting to a data
source. Formatting rules are:

1.

Uppercase words must be included in a connection string (SERVER, line #1),
unless they are preceded with an asterisk (*APP, line #4). The asterisk
marks optional keywords in a connection string.

2.

Text between : and = is of informational character. It is a description
of the required data and must not be included in a connection string.

3.

The question mark is a placeholder for data to be filled into the
connection string for a given keyword.

4.

If a set of valid data can be obtained, it is listed in braces on the right
side of the = sign (line #1). Valid data is separated with commas. If a
connection to the server ALASKA02 fails in the example above, the ODBC
driver would try to connect to the server named ALASKA04.

5.

The last call in this sequence stops further trial, frees resources
and disconnects in case the trial was succesful.

```
     DbeInfo( COMPONENT_DATA, ODBCDBE_SET_TRIAL_SERVER)
```

```
     DbeInfo( COMPONENT_DATA, ODBCDBE_SET_TRIAL_SERVER)
```

---

### Connecting to specific data sources
Connection data for a specific data source is stored in a ODBC data source
which is created/modified by the ODBC Data Source Administrator. The
DSN defined on a client computer is sufficient to be included in a
connection string so that a DacSession() object can establish a connection.
A generic programming pattern for establishing a connection is given in
the following code where the name of the ODBC data source is specified
using the DSN keyword (see also: How to use a foreign DBMS):

```
   cConnect := "DBE=ODBCDBE"
   cConnect += ";DSN=ODBC-data-source"
   cConnect += ";UID=User-ID"
   cConnect += ";PWD=Password"

   oSession := DacSession():new( cConnect )
```
However, connecting to a data source is possible without creating DSNs on
a computer. In this case, all data required for a connection must be
included in the connection string when creating a DacSession() object.
The examples in this section demonstrate this approach for different
data sources. All examples use the same DbeSys() procedure for loading
the ODBCDBE:

```
   // DBSESYS.PRG
   #pragma Library( "Adac20b.lib" )

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```
**Note:** Connection data for the examples in this section was obtained by
creating
a DSN file with the ODBC Datasource Administrator and copying relevant data
from the DSN file into PRG source code. The example code may not run on your
computer unless you adapt connection data according to the ODBC drivers and
data sources available on your computer.

---

#### Access database
One MDB file of MS Access contains multiple tables which are accessible
by their names defined in MS Access. The connection string must contain the
MDB file name. Xbase++ then connects to the MDB file and can open individual
tables with USE.

```
   // ACCESS.PRG
   #include "Odbcdbe.ch"

   PROCEDURE Main
      LOCAL cConnect, oSession

      cConnect := "DBE=ODBCDBE"
      cConnect += ";DRIVER=Microsoft Access Driver (*.mdb)"
      cConnect += ";FIL=MS Access"
      cConnect += ";DBQ=testdb.mdb"

      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         USE Customer
         Browse()
         USE
         oSession:disconnect()
      ENDIF
   RETURN
```

---

#### Excel spread sheet
If data in a spread sheet is organized in a continuous row/column scheme it
can be accessed like a database table. The name of the table is the name of
a cell range in the spread sheet (cell ranges are named using Insert->Names
from Excel's menu). This means that one spread sheet may contain multiple
tables from the ODBC point of view. The first row of the cell range
contains character strings describing the name of each column. The column
names are used as the field names of the table when it is opened with the
USE command in Xbase++.

```
   // EXCEL.PRG
   #include "Odbcdbe.ch"

   PROCEDURE Main
      LOCAL cConnect, oSession

      cConnect := "DBE=ODBCDBE"
      cConnect += ";DRIVER=Microsoft Excel Driver (*.xls)"
      cConnect += ";FIL=excel 8.0"
      cConnect += ";UID=Admin"
      cConnect += ";DBQ=testdb.xls"

      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         USE Customer
         Browse()
         USE
         oSession:disconnect()
      ENDIF
   RETURN
```
If the cell range's name is unknown or if it is not named, it can be
addressed using Excel's naming convention for cell ranges:

```
   USE "A1:E22" ALIAS Customer
   Browse()
```
Note, however, that an alias name must be specified when opening a table in
this way. Also, the first row of the specified cell range is used as
field names. If the addressed cells don't contain data which can be used
as valid field names, any further operation can fail.

If a cell range of another worksheet in the same document is to be accessed
the cell range must be preceded by the name of the worksheet and the dollar sign.
Also, the whole name must be enclosed by double quotas.

```
   USE ('"Worksheet$A1:E22"') ALIAS Customer
   Browse()
```
Note, however, that an alias name must be specified when opening a table in
this way.

Use the following statement if a cell range of another worksheet in the same 
document is to be accessed but should not be limited by any cell range.

```
   USE ('"Worksheet$"') ALIAS Customer
   Browse()
```
DbDelete() may cause an error because there is no physical recoed concept, thus
a physical deletion is not possible. The content of a cell can be deleted by 
assigning an empty string, for example.

Excel supports not all data types. For example, there is no character type, only
the memo type.

---

#### Oracle 8.1
The connection to an Oracle DBMS requires the Oracle Client to be installed
on a client computer. This software must be configured using data that is
also required for the ODBC data source. The following steps describe the
configuration of the Oracle Client:

1.

Start the configuration assistant via "Start ->Programs ->Oracle Home
->Network Administration ->Net8 Easy Config".

2.

Enter a new Net Service Name, e.g. "MyOracle8" and click Continue. Note:
the Net Service Name is required lateron for the ODBC data source, or the
connection string.

3.

Choose the appropriate communication protocol and click Continue. Note:
TCP/IP is usually the right choice.

4.

Enter the host name of the computer where the Oracle Server is installed,
and make sure that the correct port number is used. The default port number
can be left unchanged unless the server is configured differently.
Click Continue.

5.

As service name, enter the name of the global database you wish to access,
e.g. "ORA8.YOURDB", and click Continue. Note: The database name is defined
on the server side.

6.

Click Test to check if the Oracle Client configuration is correct. Then
click Finish.

When the Oracle Client is correctly configured, the service name must
be used for connecting to the server. The following code is an example
using "MyOracle8" as the service name. It accesses the DEMO database
and uses the Customer table contained in this database.

```
   // ORACLE81.PRG
   #include "Odbcdbe.ch"

   PROCEDURE Main
      LOCAL cConnect, oSession

      cConnect := "DBE=ODBCDBE"
      cConnect += ";DRIVER=ORACLE ODBC DRIVER"
      cConnect += ";DBQ=MyOracle8"
      cConnect += ";UID=John"
      cConnect += ";PWD=Camelot"

      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         USE DEMO.Customer
         Browse()
         USE
         oSession:disconnect()
      ENDIF
   RETURN
```

---

#### SQL Anywhere 5.0
This example shows a connection string required for connecting to the
sample database of Sybase SQL Anywhere 5.0 running on a server computer.
Connection data include in the *Start=* parameter the location of the
SQL Anywhwere Client (DBCLIENT.EXE) that must be installed on a client
computer.

```
   // SQLANYW.PRG
   #include "Odbcdbe.ch"

   PROCEDURE Main
      LOCAL cConnect, oSession

      cConnect := "DBE=ODBCDBE"
      cConnect += ";DRIVER=Sybase SQL Anywhere 5.0"
      cConnect += ";START=d:\sqlany50\win32\dbclient"
      cConnect += ";UID=dba"
      cConnect += ";PWD=sql"
      cConnect += ";DatabaseName=sademo"
      cConnect += ";AutoStop=yes"

      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         USE Customer
         Browse()
         USE
         oSession:disconnect()
      ENDIF
   RETURN
```
**Note:** When a local server is installed, the START parameter includes
DbEng50 instead of DbClient.

---

#### MS SQL Server
This example shows a connection string required for connecting to 
MS SQL Server running on a server computer. Connection data include
the names or IDs of the client and server computer, user login data and
the database to connect to.

```
   // SQLSRV.PRG
   #include "Odbcdbe.ch"

   PROCEDURE Main
      LOCAL cConnect, oSession

      cConnect := "DBE=ODBCDBE"
      cConnect += ";DRIVER=SQL Server"
      cConnect += ";SERVER=ALASKA02"
      cConnect += ";UID=John"
      cConnect += ";PWD=Camelot"
      cConnect += ";DATABASE=SalesDepartment"
      cConnect += ";WSID=WorkStationID"
      cConnect += ";Trusted_Connection=Yes"

      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         USE Customer
         Browse()
         USE
         oSession:disconnect()
      ENDIF
   RETURN
```
Please pay attention to the regional setting. It should be turned off.
This ensures proper conversion of data with regional dependency, such
as numeric, date, timestamp etc.
Alternatively, the setting can be specified in the connection string:

```
     cConnect += ";Regional=no"
```

---

## Specific Aspects for Database Programming
Data sources available via the ODBCDBE can differ from the Xbase database
model. This requires a Xbase database programmer to recognize differences
in database models and take these into account when developing applications
using non-Xbase databases. Specific aspects for database programming are
outlined in this chapter.

This section gives a brief overview on issues that must be
recognized when accessing SQL DBMSs via the ODBCDBE. SQL databases are
extremely powerful and differ from Xbase databases to a great extent. 
The common denominator of SQL databases is the Structured Query Language
(SQL) used to retrieve data from or change data in a database. However,
you are not required to learn SQL for accessing an SQL database, you can
do this using the Xbase++ programming language. But there are some
technical details you should be aware of.

---

### The data dictionary
All SQL databases have a model that describes how data is organized in 
the database. For example, a Sales database may be comprised
of tables like Customer, Order and Order-Details. Each table, in turn,
consists of columns like Firstname or CustomerID. In addition,
a table has specific attributes such as primary-keys or foreign-keys and
columns have associated attributes like indexed or not.

This model, along with other information such as privileges, is stored 
in a set of system tables called the database's catalog, also 
known as the Data dictionary. We will use the term Dictionary for
consistency.

A data dictionary contains data describing data, it is a meta data
structure. Since all data describing a database is stored in system
tables, all information about the data model can be obtained 
from a DBMS using SQL SELECT statements. Unfortunately, the names of
system tables can differ between DBMS vendors. To overcome this problem,
the ODBCDBE recognizes a predefined set of DBMS independent system-table
names, so that an application developer gains transparent access
to the data dictionary. The syntax for dictionary table names is as
follows:

```
   @db.[table.]KEYWORD
```
The @ sign indicates a meta data request. **db.** is the name of the
database whose dictionary is accessed, **table.** stands for the name
of the database table to retrieve meta data from and KEYWORD indicates
the type of meta data. Note that data stored in the data dictionary is
READ ONLY and cannot be changed by an Xbase++ application. The data
dictionary can only be modified with a Database Administration Tool
each DBMS is accompanied with.

| Pre-defined data dictionary tables |  |
|---|---|
| Table name | Description of meta data |
| @SCHEMAS | All valid schemas for the data source |
| @DATABASES | All valid databases for the data source |
| @TABLETYPES | All valid table types for the data source |
| @db.TABLES | All tables contained in the databases |
| @db.VIEWS | All views defined in the database |
| @db.PROCEDURES | All procedures defined for the database |
| @db.table.COLUMNS | All columns per data source, database and table |
| @db.table.PKEYS | All primary keys per data source, database and table |
| @db.table.FKEYS | All foreign keys per data source, database and table |

The following code demonstrates how meta data can be inspected from an
Xbase++ application. Assume a database named Sales containing a Customer
table:

```
   USE "@Sales.Customer.COLUMNS"

   AEVal( DbStruct(), {|a,i| QOut( a ,"=>", FieldGet(i) ) } )

   CLOSE DATABASES
```
The resulting output of this code as it was obtained from MS SQL Server is
shown below (slightly reformatted). It lists the structure of the
COLUMNS table and displays data stored in the first record. This data
defines the first column in the Customer table, i.e. the database field
holding the customer number (FIELD->CUSTNO):

```
{TABLE_CAT        , Q,    128,   0} => Sales
{TABLE_SCHEM      , Q,    128,   0} => dbo
{TABLE_NAME       , Q,    128,   0} => customer
{COLUMN_NAME      , Q,    128,   0} => CUSTNO
{DATA_TYPE        , N,      5,   0} =>     1
{TYPE_NAME        , Q,    128,   0} => char
{COLUMN_SIZE      , I,     10,   0} =>          6
{BUFFER_LENGTH    , I,     10,   0} =>          6
{DECIMAL_DIGITS   , N,      5,   0} =>     0
{NUM_PREC_RADIX   , N,      5,   0} =>     0
{NULLABLE         , N,      5,   0} =>     1
{REMARKS          , M,    254,   0} =>
{COLUMN_DEF       , Q,   3000,   0} =>
{SQL_DATA_TYPE    , N,      5,   0} =>     1
{SQL_DATETIME_SUB , N,      5,   0} =>     0
{CHAR_OCTET_LENGTH, I,     10,   0} =>          6
{ORDINAL_POSITION , I,     10,   0} =>          1
{IS_NULLABLE      , M,    254,   0} => YES
{SS_DATA_TYPE     , N,      3,   0} =>  39
```

---

### Naming conventions for fields and aliases
Due to the nature of ODBC and its capability to connect to a variety of
server systems and/or file-based data sources, different rules exist for
the naming of symbols. For example, MS Access supports blank spaces in
field names. When a field is accessed by its symbolic name using a
programming language as Xbase++, the blank space is illegal in the field
symbol. Another example is an SQL SELECT statement issued via the USE
command. This command has the ALIAS clause to access the used work area
via a symbolic alias name lateron. However, this clause is optional and
a default alias name is generated from the table name in Xbase++. What
is the default alias name when USE receives a complex SQL SELECT statement?

These are just two examples for problems solved by implicit
naming conventions applied by the ODBCDBE. If an ODBC driver delivers
symbolic names which are illegal in Xbase++, the symbols are converted
to legal names according to the following rules:

1.

All non-alpha-numeric characters and all white spaces are replaced with
an underscore.

2.

The @ sign is removed when it is the first character in a table name.

3.

Opening and closing square brackets are removed when they are the first
and last character in a field name.

**Examples**

A. White spaces in field names are replaced with an underscore character.

```
   // First field is "Customer Name"
   // Xbase++ symbol is
   ? FieldName(1)       // --> Customer_Name
```
B. In data dictionary requests without ALIAS clause, the @ sign
is removed and the period replaced with an underscore in the default
alias name:

```
   USE "@Sales.TABLES"
   ? Alias()            // --> SALES_TABLES
```
C. Duplicate alias names are not allowed. When the same table is opened
multiple times without specifying an alias name, the default alias
is composed of the symbolic name, an underscore and the numeric ordinal
of the corresponding work area.

```
   USE Customer NEW
   USE Orders NEW
   USE Orders NEW
   ? Alias()            // --> ORDERS_3
```
D. If the USE command received an SQL SELECT statement, the default alias name
is created from the first table name in the select expression and the
characters "_DDS" (dynamic dataset) are appended.

```
   cSQL := "SELECT * FROM Customer WHERE Country='US';"
   USE (cSQL)
   ? Alias()            // --> CUSTOMER_DDS
```

---

### Creating tables
The creation or modification of databases and tables defined within a DBMS
is generally the responsibility of the database administrator, it is not
supposed to be the task of client applications. This means that DbCreate()
or CREATE FROM are database operations that may be rejected by the DBMS.

If tables are created by an Xbase++ application (client side) on the
server, the data types supported by a DBMS must be taken into account.
Please refer to the sections Data type mapping
and Defining the data types for table columns
for detailed information.

---

### Opening tables and views
Tables are opened in traditional Xbase programming style with the USE
command. This is also possible when tables are managed by a SQL DBMS and
are accessed via the ODBCDBE. However, there is a major difference between
Xbase tables and SQL tables that require some kind of paradigm shift in
database programming. The reason for this is given by the fact that Xbase
tables are file-based data sources (DBF files) while SQL database tables
are non-file-based data sources. For example:

```
   USE Customer ALIAS Cust NEW   // assume: VIA "DBFNTX"

   USE Customer ALIAS Cust NEW   // assume: VIA "ODBCDBE"
```
The first USE command would open a file CUSTOMER.DBF, it would require a
file handle, and customer data would become accessible in a work area.

The second USE command does not differ from the first one, except that
it is addressed to the ODBCDBE. This DatabaseEngine does not open a
file, but instructs the SQL DBMS it is connected to via a DacSession
object to prepare a resulting data set including all records
of the Customer table. This leads to an important difference to the
traditional Xbase programming approach: **USE requests the server to
transfer data to the client**. The effect is the same as with a DBF table:
data becomes accessible in a work area on the client side of an application
and a work area is used.

When data is managed by a SQL DBMS, the USE command submits a request to
the server. In its simpliest form, USE can be programmed in the traditional
Xbase way by specifying the table name. However, it has an extended
functionality in that SQL SELECT statements can be submitted. This
instructs the server to prepare a subset of records and/or table columns
(fields). For example, this is legal code when using the ODBCDBE:

```
   cSQL := "SELECT LastName, FirstName, Phone FROM Customer;"
   USE (cSQL) ALIAS Cust NEW
   Browse()
```
This SQL SELECT statement requests the server to prepare a data set of
the Customer table including only three columns, or fields. It is coded
as a character string which is passed to USE.
Note the semicolon at the end of the string: it must be included as the
last character and marks the end of the SQL SELECT statement.

The result of this code is that only a limited
amount of customer data is transferred to the client application where it
becomes accessible in a work area. As a matter of fact, the function
FCount() would return 3 (since only 3 table columns are
requested to be available in the work area), although the Customer table,
as it is defined on the server side, may have multiple other columns
storing data for State, Zip, City, Address etc. In turn, the Browse()
function, which displays all fields (columns) of a used work area, would
list only three columns.

The nature of SQL DBMS allows a server to expose tabular data not only
in form of a single database table but also in form of a View. 
A view may span across several individual tables but can
be displayed like a single database table maintained by a DBMS. As a result,
the symbolic name of a view can be passed to the USE command in order to
display the data defined as a view on the server side (DBMS).

**Conclusion**

The USE command has an extended functionality when it is processed by the
ODBCDBE:

```
   USE "single table name"
   USE "SQL SELECT statement;"
   USE "View defined on DBMS"
```
The result is alway the same: a request is submitted from the client
application to the DBMS (server side). The DBMS transfers requested data
to the client where tabular data becomes accessible in a used work area.

---

### Browsing tables
To browse a table means to display tabular data and to
allow for user-navigation within this data. The browse display includes
a limited number of table records that can be scrolled up and down in the
visible display area, record by record and/or page by page. The common
implementation for a database browser in Xbase++ is based on the TBrowse
or XbpBrowse class, both of which implement a navigational model based
on single records, or table rows (the "skip" routines for theses browsers
include DbSkip(-1), DbSkip(+1)).

"Single row" navigation is appropriate in the Xbase database model
(DBF files), but it is not appropriate when tables are provided by a
SQL DBMS. A DBMS does not transfer "single records" to a client 
application, but transfers multiple records at once, or entire "record
sets". Therefore, a browser on the client side must be capable to handle
"record sets" received from the DBMS. Otherwise the browser may
reduce the performance of a client application by sending too many
requests to the server. This can lead -in the worst case- to a situation
where the DBMS is blocked by responding to only one client application.

To support the architecture of SQL DBMS best, an Xbase++ client application
should only use browsers like **XbpQuickBrowse**. This browser class takes
advantage of the DacPagedDataStore class to access the data source.
The **DacPagedDataStore** class is capable of holding entire
"record sets" in its cache (the "record sets" being sent from server to
the client). The cache, in turn, allows for "single row" navigation on the
client side (Xbase style), and reduces the workload on the server to a
minimum when the user navigates through a table within the
browser.

---

### Updating records
The REPLACE command is used in Xbase languages to change data stored in
a single table row. If new data is added to a table, a new row must be
added to the table with the APPEND BLANK command before data can be
written. Both commands must take into consideration that data may be
accessed/changed concurrently from multiple
client stations and this requires a programmer to implement locking
mechanisms. A typical programming pattern demonstrating this issue is
shown in the following code:

```
   IF RLock()
      REPLACE FIELD->LASTNAME WITH cLastName
      DbCommit()
      DbUnlock()
   ELSE
      Alert( "Record is locked. Cannot update data", {"Ok"} )
   ENDIF
```
If a record lock is obtained via RLock(), new data may be written to this
record using REPLACE. The record lock is removed afterwards with DbUnlock().
When the record lock fails, a message is displayed to inform the user that
edited data cannot be written to the database due to a locking conflict.

This code pattern is common in Xbase database programming (DBF files)
but it is unsuitable when accessing SQL DBMSs from Xbase++ programs using
the ODBCDBE. The reason is: SQL DBMS resolve concurrency issues on their own.
It is up to the DBMS to identify "who may change data" and/or to update a
table row. The task to obtain a record lock with RLock() is no longer the
responsibility of the client application, but is resolved by the DBMS.
This means: all locking issues (RLock(), DbRLock(), FLock(), DbRunlock(),
DbUnlock()) can be left to the DBMS. Note, however, that the functions
required for resolving concurrency issues can still be called with the
ODBCDBE. It simulates an appropriate behavior so that the program logic
of an existing Xbase++ application is not affected when a transition is
made from DBF tables to an SQL DBMS.

There is a new category of errors that can occur when a record is updated
in an SQL table by an Xbase++ program, and this is what must be taken into
account.

SQL DBMS allow for defining rules that must be complied with when a table
row is updated. A DBMS may monitor rules for INSERT, UPDATE, DELETE
operations, or it may have defined a limited range of values valid for
single database fields. This means: there is a variety of possible error
conditions that may occur when data is changed in a table managed by a
SQL DBMS. Rules defined on the server side can be violated by a
REPLACE command, and this is what must be taken care of.

A generic programming pattern to handle "rule violations" is given
below:

```
01: LOCAL oErr, bErr
02: LOCAL nNumber := 12345
03:
04: bErr := Errorblock( {|o| Break(o) } )
05:
06: BEGIN SEQUENCE
07:    REPLACE FIELD->TINYINT WITH nNumber
08:    DbCommit()
09:    ErrorBlock( bErr )
10:
11: RECOVER USING oErr
12:    ErrorBlock( bErr )
13:
14:    Alert( "Client error: " + oErr:description + ";" + ;
15:           "Server error: " + DbSession():getLastMessage() )
16:
17:    IF <Error cannot be corrected>
18:       DbRRollback()
19:    ENDIF
20: END SEQUENCE
```
The REPLACE command is embedded in a BEGIN .. RECOVER .. END SEQUENCE
structure. This is required to handle errors that may occur when data
is changed on the client side and sent back to the server. The
database field to store a new value is assumed in this example to have
the SQL data type TINYINT. This data type limits the largest number that
can be stored in the field to 255. As a result, this code would produce
a runtime error since the value 12345 cannot be stored in this field.

The runtime error would occur in line #7 when the REPLACE command is
executed. Xbase++ is able to detect this kind of rule violations since
the valid range of numbers is known from the field's data type.

Another error condition, however, is possible that cannot be detected
immediately when REPLACE is executed. Assume the program would store
the value 200 in the field. This fits into the valid range. Now let
us assume that the database designer has defined a constraint for this
field on the server side and the valid range is restricted to the numbers
1 to 99. In this case, the value 200 violates the constraint and a
runtime error is generated. This error would occur in line #8 when
changed data is commited to the server. Since the constraint is
defined on the server side, Xbase++ is unable to detect these kind
of errors until changed data is validated by the DBMS.

The analysis of an error condition requires an application to react to
both scenarios, i.e. if an error is detected by the client or by the
server. This is indicated in the lines #14 and #15 of the example where
two error messages are displayed in an Alert() box. The first is
the error message generated by the Xbase++ runtime kernel, and the
second is the error message issued by the server. The latter is obtained
via the *:getLastMessage()* method of the DacSession object maintaining
the connection to the server. The object responsible for the current work
area is returned by the DbSession() function.

If the error condition cannot be corrected, the application should
execute the DbRRollback() function. This function voids any changes made
in the internal buffers of the Xbase++ application and restores the
original, unchanged data in these buffers.

**Conclusion**

1.

The code usually required to trap "locking violations" in Xbase++ programs
becomes obsolete with SQL DBMSs. Concurrency issues are no longer a task
of an Xbase++ program (client side) because they are being taken care of by
the DBMS (server side). The ODBCDBE, however, simulates a correct behavior
when locking functions are called in the Xbase++ application.

2.

Instead of "locking issues", an Xbase++ program must be able to trap
"rule violations" when data maintained by SQL DBMSs is changed.

3.

Code for updating data should be embedded in a BEGIN .. END SEQUENCE
structure

4.

Inspecting an error condition requires an application to obtain an
error message from the server via DbSession():getLastMessage().

5.

If an error cannot be corrected, and the error recovery must include
DbRRollback().

6.

The REPLACE command may cause an immediate or a delayed runtime error. This
depends on whether a rule violation is detected by Xbase++
(client side) or by the DBMS (server side) (Note: REPLACE stands for any
command, function, method or operator that changes the value of a
field variable).

---

### Deleting records
In the Xbase++ language, the DbDelete() function marks a database record
for deletion while DbPack() or PACK removes marked records phyiscally from
a DBF table. This behavior does not exist in SQL DBMSs. Instead, a delete
operation removes a record permanently from a table. This record cannot
be recalled using the DbRecall() function unless a database is prepared
for extended DbDelete()/DbRecall() support.

If a database field named _DELETED exists in a table having the datatype
character and the length of one (_DELETED, C, 1), this field is
used for the deletion mark of a record. This way, DbDelete() / DbRecall()
work as with DBF tables, i.e. DbDelete() stores an asterisk ("*") in the
field and DbRecall() overwrites it with a blank space (" "). Records
marked for deletion can then be removed using PACK or DbPack().

---

### Filtering records
A typical task for database applications is to process only a subset
of data stored in a database table. Subsets can be created in different ways,
one of which is provided by the SET FILTER command. It defines a logical
condition for records to become visible in a work area. Records that do
not match the filter condition remain existent but become invisible.

The creation of subsets is greatly enhanced by SQL DBMSs so that SET
FILTER can be assumed to be obsolete, although this command can still
be used:

```
   cSQL := "SELECT * FROM Customer WHERE State='NY';"
   USE (cSQL)

   SET FILTER TO FIELD->LASTNAME > "M"
   Browse()
```
The effect of this code is that the DBMS prepares a subset of records
matching the WHERE clause of the SQL SELECT statement (all customers
living in New York). This means that the subset is prepared on the
server side of the application and only a limited amount of data
is transferred to the client. An additional filter condition defined with
SET FILTER is then executed on the client side of the application
and reduces the visible data of the subset further.

As a result, the creation of subsets of data should be done on the server
side, if possible. This reduces the amount of data transferred to the
client, which, in turn, leads to less network traffic and speeds up the
response time of the client/server application. An additional SET FILTER
command can be used in this case to create sub-subsets efficiently since
the initial subset is sent only once from the server to the client.

---

## Technical Reference
The ODBCDBE has been developed to encapsulate the ODBC 3.0 programming
interface and to integrate the ODBC standard transparently into the
Xbase++ programming language. Using the ODBCDBE, a database developer
can build database applications accessing heterogeneous data sources.
Data managed by DBMSs of different vendors become accessible within one
application program if the DBMSs are ODBC compliant. An application
programmer is no longer restricted to the Xbase DBF file format for
data storage, but can take advantage of an SQL DBMS, for example, and
manipulate SQL databases using native Xbase++ functions and commands.

---

### Header and library files
The #include file ODBCDBE.CH contains #define constants to be used for
*DbeInfo()*, *DbInfo()* and *DacSession:setProperty()*.

The #include file SQLCMD.CH contains the command layer
for the ODBCDBE. See the Technical Reference for further details.
If the SQLCMD.CH is included, the linker will link ODBCUT10.LIB
to an application as it is required to run the commands.

The ErrorSys() and AppExit() which are part of XppRt0.lib
are already aware of the needs of the ODBCDBE. It is required
to explicitly load the ODBCDBE since there is no
ready-to-link DbeSys() that loads the ODBCDBE.
However, the source code of a modified DBESYS can be found in
the samples directory.

---

### Data type mapping
When Xbase++ is used as the data definition language (DDL) and
data manipulation language (DML) for non-Xbase databases, an application
programmer must take into account the differences that may exist between
an Xbase database and a foreign database. This applies mainly to the
data types supported by a DBMS which requires to match different data
types when the DBMS supports other or more data types
than are available in Xbase++.

An SQL DBMS, for example, supports different numeric data types - such
as integer, float or real - while there is only one numeric data type
in Xbase++. This requires the ODBCDBE to match data types and to convert data
when data is read from or written to an SQL table by an Xbase++ application.
This is done automatically and is referred to as Data Type Mapping.
All numeric data types supported by a DBMS are mapped to one numeric
data type in an Xbase++ program. Likewise, the data type Logical of
an Xbase++ program is mapped to the data type Bit in an SQL table,
because Logical is a data type of Xbase languages and does not exist
in SQL databases. Logical, however, is equivalent to Bit.

Xbase++ data types are identified by a single letter, equivalent to
the return value of the ValType() function. In contrast, data types
of non-Xbase databases are usually identified by symbolic names. This
requires a programmer to know what data types are present in an
SQL table and what data type a particular value stored in the table
will have when it is assigned to a memory variable in the Xbase++ program.
The latter raises another issue: some data types cannot exist in memory
but only in tables. An example is variable-length text stored in a memo
field of a DBF table. Assume a memo field having the name NOTES:

```
   ? Valtype( FIELD->NOTES )  // result: M

   cText := FIELD->NOTES      // assign contents of field to variable

   ? Valtype( cText )         // result: C
```
These three lines of code demonstrate that data type mapping exists already
in Xbase++ (and other Xbase languages). The data type of the field value is
"M" (Memo), and it becomes "C" (Character) when the field value is assigned
to a memory variable. Since Xbase++ can be used as data definition language
(DDL) and data manipulation language (DML), it is important to distinguish
data type mapping for data definition and data manipulation. Data
definition means: creation of tables (CREATE FROM, DbCreate()), and data
manipulation covers reading/writing of values stored in fields, or table
columns (REPLACE, FieldGet(), FieldPut()). For example, it makes a
difference if two fields are defined having datatypes "C" and "M", but it
makes no difference when the value of either field is manipulated.

The distinction between DML and DDL is of minor importance as long as data
is stored in DBF tables. However, it becomes important when data sources are
created or accessed via the ODBCDBE. In this case, data type mapping may be
different for data definition and data manipulation. This depends on the
data types supported by the data source. For example, the ODBCDBE is able
to create an SQL table having columns of different numeric data types.
Xbase++, used as the DDL, supports different numeric data types for the data
definition. In contrast, Xbase++, used as the DML, makes no difference between
numeric data types when data is manipulated in an application program.

Xbase programmers are usually not aware of the difference between DDL and
DML since the same programming language is used for both, data definition
and data manipulation. In addition, all Xbase programming languages
hide data type mapping from a programmer, and so does Xbase++/ODBCDBE (the
value of a memo field has type "M" and is mapped to type "C" when it is
assigned to a memory variable). However, data type mapping
is an important issue when non-Xbase databases are accessed. There is a
data type mapping between DDL data types and DML data types, and a mapping
between Xbase data types and non-Xbase data types. To be able to distinguish
the data types from their origin, the following terms are used:

**DDL-type**

Data type for the data definition with Xbase++. A DDL-type is represented by
a single letter used to define the data type of a database field. DDL-types
are listed in the second column of the DbStruct() array.

**DML-type**

Data type for the data manipulation with Xbase++. A DML-type is represented
by a single letter equivalent to the return value of the Valtype() function.

**ODBC-type**

Data type exposed by the data source accessed via ODBCDBE.

**DBMS-type**

Native data type of the data source. It is usually a symbolic name for
non-Xbase databases.

Since ODBC-types are data source specific, the following documentation uses
ODBC data types for explanations.

**Data definition (DDL)**

When a table is created by an Xbase++ application, the table structure
is defined in an array having four columns. The second column of the array
contains letters representing the DDL-types for the table columns. The
resulting ODBC-types are listed in the following table:

| DDL data type mapping |  |  |  |
|---|---|---|---|
| Type description | DDL-type | DML-type | ODBC-type *) |
| *) #define constants come from the ODBC 3.0 SDK. **) Maximum length depends on datasource. When the field length>0 SQL_VARBINARY is used, if length==0 SQL_LONGVARBINARY is used ***) Maximum length depends on datasource. When the field length>0 SQL_VARCHAR is used, if length==0 SQL_LONGVARCHAR is used |  |  |  |
| Single bit value | L | L | SQL_BIT |
| Fixed length character string | C | C | SQL_CHAR |
| Date optionally combined with time | D | D | SQL_DATETIME |
| Numeric value with fixed decimal places | N | N | SQL_NUMERIC |
| Floating point numeric value | F | N | SQL_FLOAT |
| Signed integer (-2^31, 2^32-1) | I | N | SQL_INTEGER |
| Variable length binary data **) | V | C | SQL_LONGVARBINARY or |
| Variable length binary data **) | V | C | SQL_VARBINARY |
| Variable length character string ***) | M | C | SQL_LONGVARCHAR or |
| Variable length character string ***) | M | C | SQL_VARCHAR |
| Time stamp | T | C | SQL_TIMESTAMP |
| Variable length binary data Maximum length must be set | X | C | SQL_VARBINARY |
| Fixed length wide character string (unicode) | W | C | SQL_WCHAR |
| Variable length wide character string (unicode) | Q | C | SQL_WLONGVARCHAR |

**Data manipulation (DML)**

When a table is opened by the ODBCDBE, the ODBC-types are mapped to DML-types
if a value of a field is assigned to a variable in memory. The DDL-types
are listed in the DbStruct() array:

| DML data type mapping |  |  |  |
|---|---|---|---|
| Type description | ODBC-type *) | DDL-type | DML-type |
| *) #define constants come from the ODBC 3.0 SDK |  |  |  |
| Signed integer (-2^63, 2^64-1) | SQL_BIGINT | N | N |
| Fixed length binary data | SQL_BINARY | X | C |
| Single bit value | SQL_BIT | L | L |
| Fixed length character string | SQL_CHAR | C | C |
| Date optionally combined with time | SQL_DATETIME | D | D |
| Numeric value with fixed decimal places | SQL_DECIMAL | N | N |
| Numeric value with "double" precision | SQL_DOUBLE | F | N |
| Floating point numeric value | SQL_FLOAT | F | N |
| Globally unique identifier | SQL_GUID | C | C |
| Signed integer (-2^31, 2^32-1) | SQL_INTEGER | I | N |
| Variable length binary data Maximum length is datasource dependent | SQL_LONGVARBINARY | V | C |
| Variable length character string Maximum length is datasource dependent | SQL_LONGVARCHAR | M | C |
| Signed numeric value | SQL_NUMERIC | N | N |
| Numeric value with "real" precision | SQL_REAL | F | N |
| Signed integer (-2^15, 2^16-1) | SQL_SMALLINT | N | N |
| Time | SQL_TIME | C | C |
| Signed integer (-2^7, 2^8-1) | SQL_TINYINT | N | N |
| Time stamp | SQL_TIMESTAMP | T | C |
| Variable length binary data | SQL_VARBINARY | V | C |
| Variable length character string | SQL_VARCHAR | M | C |
| Fixed length wide character string (unicode) | SQL_WCHAR | W | C |
| Variable length wide character string (unicode) | SQL_WLONGVARCHAR | Q | C |
| Variable length wide character string (unicode) | SQL_WVARCHAR | Q | C |

---

### ODBC data types
The ODBCDBE supports numerous data types that may be available in data
sources accessible via the ODBC 3.0 standard. Which data types are present
in a table depends on the data source and/or the table definition, or
table structure. A description of the data types recognized by the
ODBCDBE is given in the following table.

| Supported ODBC data types |  |
|---|---|
| ODBC-type | Description |
| SQL_BIGINT | Exact numeric value without decimal places Range: signed -2^63 to 2^63-1, unsigned 0 to 2^64-1 |
| SQL_BINARY | Binary data of fixed length. |
| SQL_BIT | Single bit value. |
| SQL_CHAR | Character data of fixed length. |
| SQL_DATETIME | Date value Format: YYYYMMDD. |
| SQL_DECIMAL | Signed exact numeric value with fixed number of decimal places. |
| SQL_DOUBLE | Signed approximate numeric value with variable number of decimal places. Range: +- 10^-308 to 10^308. |
| SQL_FLOAT | Signed approximate numeric value with variable number of decimal places. Range depends on field length. |
| SQL_GUID | Globally unique identifier of fixed length. Format: ABCDEFGH-IJKL-MNOP-QRST-UVWXYZ012345 |
| SQL_INTEGER | Exact numeric value without decimal places. Range: signed -2^31 to 2^31-1, unsigned 0 to 2^32-1. |
| SQL_LONGVARBINARY | Binary data of variable length. The maximum length is data source dependent. |
| SQL_LONGVARCHAR | Character data of variable length. The maximum length is data source dependent. |
| SQL_NUMERIC | Signed exact numeric value with fixed number of decimal places. |
| SQL_REAL | Signed approximate numeric value with variable number of decimal places. Range: +- 10^-38 to 10^38. |
| SQL_SMALLINT | Exact numeric value without decimal places Range: signed -2^15 to 2^15-1, unsigned 0 to 2^16-1. |
| SQL_TIME | Time value. Format: HHMMSS. |
| SQL_TINYINT | Exact numeric value without decimal places Range: signed -2^7 to 2^7-1, unsigned 0 to 2^8-1. |
| SQL_TIMESTAMP | Combined date and time value Format is: YYYYMMDDHHMMSSssssssss with ssssssss being fractions of a second. |
| SQL_VARBINARY | Binary data of variable length and fixed maximum length. |
| SQL_VARCHAR | Character data of variable length and fixed maximum length. |
| SQL_WCHAR | Wide character data (unicode) of fixed length. |
| SQL_WLONGVARCHAR | wide character data (unicode) of variable length. The maximum length is data source dependent. |
| SQL_WVARCHAR | Wide character data (unicode) of variable length and fixed maximum length. |

The SQL_* #define constants in the left column are taken from the ODBC 3.0
SDK. They are used as generic identifiers for data types supported by a
data source. When a database is inspected using the database administration
tool included in the software providing the data source, the symbolic names
of supported data types may differ from the SQL_* constants.

**Length of numeric fields**

The length of numeric fields exposed by a database administration tool
for a SQL DBMS usually does not account for a +- sign and the decimal point.
This means that a numeric field displayed as (SQL_NUMERIC,2,0) in the
administration tool would be represented in Xbase++ by (N,3,0), since the
minus sign is included in the field length. Likewise, a numeric field
displayed as (SQL_NUMERIC,4,2) is represented in Xbase++ by (N,6,2). In this
case, the minus sign and the decimal point are accounted for in the field
length.

---

### Which data types are available on the server?
The data types available on the server being supported by an Xbase++
application can be obtained from the DacSession object after a connection
to the server is established. This is illustrated with the following code:

```
   cConnect := "<... the connection string ...>"

   oSession := DacSession():new( cConnect )

   aTypes   := oSession:setProperty( ODBCSSN_ODBC_TO_XPP )

   ASort( aTypes,,, {|a1,a2| a1[1] < a2[1] } )

   ? "DBMS-type => DDL-type"
   ?
   AEval( aTypes, {|a| QOut( a[1], "=>", a[2] ) } )
```
The *:setProperty()* method returns a two-column array when it
receives as parameter the #define constant ODBCSSN_ODBC_TO_XPP contained
in ODBCDBE.CH. The array contains in its first column the DBMS-types, as
they are exposed by the server, and the second column contains the
corresponding DDL-types (refer to Data type mapping
for an explanation of DDL-types and DBMS-types).

An example output of the code is shown below. It was created after
connecting to MS SQL Server:

```
DBMS-type => DDL-type

binary => X
bit => L
char => C
datetime => D
decimal => N
float => F
image => V
int => I
nchar => W
ntext => Q
numeric => N
nvarchar => Q
real => F
smallint => N
text => M
tinyint => N
uniqueidentifier => C
varbinary => V
varchar => M
```
A character string containing all DDL-types applicable for a server can
be retrieved from a DacSession object in the following way:

```
   ? oSession:setProperty( ODBCSSN_DATATYPES  )  // result: CNLDMIFXVWQ
```

---

### Which data types are present in a table?
The data types that are actually present in a table when it is opened in
a work area can be retrieved using the DbInfo() function and passing to
it the constant ODBCDBO_ODBC_TO_XPP from the ODBCDBE.CH file:

```
   USE Customer

   aTypes := DbInfo( ODBCDBO_ODBC_TO_XPP )

   ASort( aTypes,,, {|a1,a2| a1[1] < a2[1] } )

   ? "DBMS-type => DDL-type"
   ?
   AEval( aTypes, {|a| QOut( a[1], "=>", a[2] ) } )
```
The resulting output of this code can look as follows when the table is
managed by MS SQL Server (refer to Data type mapping
for an explanation of DDL-types and DBMS-types).

```
DBMS-type => DDL-type

bit => L
char => C
numeric => N
text => M
```
The Customer table used for this example has more than four columns, but
only four different data types are used in the table.

---

### How to adapt the resulting Xbase++ data type to my needs?
Some SQL data types do not match perfectly with Xbase++ data types. The
data type mapping may even lead to loss of data. On the other hand, not
all data stored in SQL tables may be relevant for Xbase++ applications.
A good example for this is the data type TIMESTAMP which contains both,
date and time information. By default, this data type is mapped to the
DDL type "T" and to the DML type "C". However, if the time information stored
in the SQL table column is not used in the Xbase++ application, it is
more convenient to map TIMESTAMP to "D" (Date). The default data type
mapping can be changed on a per column basis after the table is opened.
For example:

```
   #include "Odbcdbe.ch"
   #include "types.ch"

   USE Customer

   // assume column #3 is of type TIMESTAMP, mapped to "T",
   // In Xbase++ we want to use this column as a Date type
   DbInfo( ODBCDBO_ODBC_TO_XPP, {{3, XPP_DATE}} )
```
The third column is now used as the Xbase++ data type "D" (date).
Note, however, that not every type can be remapped to any other
data type. If the remapping was not successful, the returning
data type for this column will be undefined and its value NIL.

A general data type mapping problem occurs when using SQL types like
DATETIME, TIMESTAMP etc. They are mapped to XPP_TIMESTAMP by default,
but sometimes only the date-part is of interest. It is possible to
map all fields of those types to the data type XPP_DATE by calling:

```
   oSession:setProperty(ODBCSSN_TIMESTAMP_AS_DATE, .T.)
```

---

### Defining the data types for table columns
The data types of table columns are defined when the table is created.
The usual approach is to define the table structure in an array with four
columns and passing it to the DbCreate() function. Each element of the
array defines the field name, data type, field length and number of decimal
places for one column in the table. For example:

```
   aStructure := {              ;
      { "CHAR"  , "C", 20, 0 }, ;
      { "NUMBER", "N",  8, 2 }  ;
   }

   DbCreate( "Test", aStructure )
```
The data types of the columns are defined in the second array column with
a single character representing the Xbase++ DDL-type for a field variable.
This procedure does not differ from DBF file creation. However,
since the table is created on the server, the DDL-type is mapped to an
equivalent DBMS-type supported by the server (refer to Data type mapping
for an explanation of DDL-types and DBMS-types).

The single character for the DDL-type is not always sufficient to define
the DBMS-type unambiguously. An example is the character "I" which defines
fields holding numeric integer values. There is only one DDL-type "I", but
the DBMS may support SQL_TINYINT, SQL_SMALLINT, SQL_INTEGER and SQL_BIGINT,
i.e. Xbase++ must be able to create tables storing four different integer
data types.

An exact definition of the DBMS-type is achieved by using a specific
combination of DDL-type, field length and decimal places. This is different
to DBF table creation and may also differ between two DBMS. Therefore,
the required combination to define a specific DBMS-type can be retrieved
from a DacSession object once a connection to the server is established.
The code for retrieving this information is listed in the next example:

```
   cConnect := "<... the connection string ...>"

   oSession := DacSession():new( cConnect )

   aMapping := oSession:setProperty( ODBCSSN_XPP_TO_ODBC )

   ASort( aMapping,,, {|a1,a2| a1[1] < a2[1] } )

   ? "DDL-type  FLen  FDec  DBMS-type"
   ?
   AEval( aMapping, {|a| QOut( a ) } )
```
Passing the #define constant ODBCSSN_XPP_TO_ODBC to the *:setProperty()*
method results in an array having four columns. They contain the information
required for defining the DBMS-type of table columns when a table is created
on the server by an Xbase++ application. The contents of the array is now
discussed using an example output of this code. This output was obtained
by connecting to MS SQL Server:

```
DDL-type  FLen  FDec  DBMS-type

{C,          0,    0, char}
{C,         36,    1, uniqueidentifier}
{D,          0,    0, datetime}
{F,          0,    0, float}
{F,         16,    7, real}
{I,          0,    0, int}
{I,          4,    0, tinyint}
{I,          6,    0, smallint}
{L,          0,    0, bit}
{M,          0,    0, text}
{M,        max,    0, varchar}
{N,          0,    0, numeric}
{Q,          0,    0, ntext}
{Q,        max,    0, nvarchar}
{V,          0,    0, image}
{V,        max,    0, varbinary}
{W,          0,    0, nchar}
{X,          0,    0, binary}
```
The first column of the array contains the letters for the DDL-type of
a table column. The second and third column contain the values for
field length and decimal places that must be used to define a table
column of the DBMS-type listed in the fourth column of the array. The
word "max" in the second column is a placeholder for the maximum length
of data that can be stored in a table column having a variable-length
data type with a fixed maximum length. The following code demonstrates how
this information can be used:

```
   aStructure := {                       ;
      { "UID"          , "C",   36, 1 }, ;  // unique identifier
      { "PARTNAME"     , "C",   20, 0 }, ;  // char, max. length 20
      { "DESCRIPTION"  , "M", 1024, 0 }, ;  // varchar, max. length 1024
      { "JPGIMAGE"     , "V",    0, 0 }, ;  // image
      { "COST"         , "F",   16, 7 }  ;  // real
   }

   DbCreate( "Test", aStructure )
```
When this code is executed in a Xbase++ application (client side),
a table with five columns is created on the server, having the
DDL-types *CCMVF*. The MS SQL Server, however, would treat data stored
in the table as *uniqueidentifier, char, varchar, image* and *real*.

---

### Executing stored procedures
Stored procedures can be created and deleted by ODBCDBE through the
SQL CMD command:

```
     #include "sqlcmd.ch"
     PROC MAIN
        // first connect, then:
        SQL CMD (MemoRead("mybatch.sql"))
     RETURN
```
The file mybatch.sql can contain any valid SQL-statement including
CREAE PROCEDURE, like:

```
     CREATE PROCEDURE testproc
      AS
      BEGIN
       INSERT INTO orders VALUES (1, 'AX19292',222)
       SELECT * FROM customers
       SELECT * FROM orders
      END
```
A stored procedure is executed either by constructing an SQL
statement, or by using the EXECSP command. The result is
returned in a workarea.

```
     USE ("EXECUTE testproc;") NEW ALIAS testproc
     // or
     EXECSP "testproc"
```
The EXECSP-command takes care of returning user-defined errors of
the stored procedure as runtime errors.

---

### Dealing with multiple result sets
The stored procedure described in the previous chapter returns
more than one result set, but only one is accessible at a time.
The setting *ODBCSSN_MORE_RESULTS* is responsible how to
retrieve the result set of interest.

The following example shows how to retrieve one specific result set.
Note if the selected result set does not exist or does not deliver
columns, the resulting workarea does not provide fields, but might
be able to deliver RecCount(), that is, the number of affected rows
of this operation.

```
     // retrieve the 2nd result set only
     oSession:setProperty(ODBCSSN_MORE_RESULTS, 2)
     USE ("EXECUTE select_multiple;")
     ? DbStruct()
     CLOSE
```
The following example shows how to retrieve the first result set that
actually delivers data. Note that a simple INSERT, UPDATE or other statements
always creates a result set in the sense of SQL, but the result set
might not contain any columns.

```
     // retrieve 1st result set having columns
     oSession:setProperty(ODBCSSN_MORE_RESULTS, ODBC_MORE_RESULT_AUTO)
     USE ("EXECUTE select_multiple;")
     ? DbStruct()
     CLOSE
```
The following sample demonstrates how to retrieve all result sets subsequently.
The developer can call DbInfo(ODBCDBO_MORE_RESULTS, ODBC_MORE_RESULT_NEWAREA) anytime
on the current result set to abandon processing it and to get the next result set
in a new workarea.
Note that once the next result set has been set active, the previous result set
cannot perform any operations or navigation any longer, only the last record and status
information can be queried. All workareas must be closed afterwards.

```
     USE ("EXECUTE select_multiple;") ALIAS "gettest"
     lMoreResults := .T.
     DO WHILE lMoreResults
        ? Alias()
        DO WHILE !EOF()
           AEval(aStr, {|e, i| Qout(aStr[i][1], FieldGet(i))})
           SKIP
        ENDDO
        DbInfo(ODBCDBO_MORE_RESULTS, ODBC_MORE_RESULT_NEWAREA)
        nInfo := DbInfo(ODBCDBO_MORE_RESULTS)
        lMoreResults := nInfo != ODBC_MORE_RESULT_NOMORE
     ENDDO
     CLOSE ALL
```

---

### Configuration using DbeInfo()
Constants listed in the following table are available to configure the
data component of the ODBCDBE using DbeInfo(COMPONENT_DATA, <constant>, [<value>])
or DbeInfo(COMPONENT_DICTIONARY, <constant>, [<value>]), respectively.
They are listed in ODBCDBE.CH

| Constants for DbeInfo(COMPONENT_DATA) with the ODBCDBE |  |  |  |
|---|---|---|---|
| Constant | *) | Type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| ODBCDBE_DATASOURCES | ro | A | Available ODBC data sources. |
| ODBCDBE_DRIVERS | ro | A | Available ODBC drivers. |
| ODBCDBE_GET_TRIAL_SERVER | ro | A | Obtain names of available servers. |
| ODBCDBE_SET_TRIAL_SERVER | a | C | Set a trial driver for servers. |

**ODBCDBE_DATASOURCES**

Returns an array of available datasources as configured by the ODBC
administration tool found in the Control Panel.

**ODBCDBE_DRIVERS**

Returns an array of installed ODBC drivers. ODBC drivers are installed
by products supporting ODBC or by explicit ODBC driver vendors.

**ODBCDBE_GET_TRIAL_SERVER**

Obtain information missing in the connection string required to
establish a connection to the server / data source set by
ODBCDBE_SET_TRIAL_SERVER.

**ODBCDBE_SET_TRIAL_SERVER**

This is a feature to iteratively gather all information required to
use a driver. To start, pass a driver or data source name.
To stop, pass no parameter or NIL.

| Constants for DbeInfo(COMPONENT_DICTIONARY) with the ODBCDBE |  |  |  |
|---|---|---|---|
| Constant | *) | Type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| ODBCDBE_PROMPT_MODE | a | N | When to display ODBC dialog boxes. |
| ODBCDBE_USE_CURSOR_LIB | a | L | Use ODBC cursor library to try to emulate better navigation if not directly supported by ODBC driver. |
| ODBCDBE_WIN_HANDLE | a | N | Parent window handle used when prompting. |

**ODBCDBE_PROMPT_MODE**

If the connection string does not provide the complete login information,
the ODBC driver can popup a login dialog. This configuration tells the
driver manager/ the driver how to react.

| Values for the prompt mode |  |
|---|---|
| Constant | Description |
| ODBC_PROMPT_ALWAYS | Prompt always. |
| ODBC_PROMPT_COMPLETE | Driver tries to complete info, prompt if necessary. |
| ODBC_PROMPT_NEVER | Never show a dialog box. |

**ODBCDBE_USE_CURSOR_LIB**

Some ODBC drivers don't support the scrollable cursor type but it can be tried
to emulate with the help of the ODBC driver manager's cursor library.

**ODBCDBE_WIN_HANDLE**

If the connection string does not provide the complete login information,
the ODBC driver can popup a login dialog. The ODBCDBE_WIN_HANDLE will
be used as the parent of this dialog.

---

### Configuration using DbInfo()
Once a table is opened via the ODBCDBE, information about the used workarea
can be obtained by calling function DbInfo(). Constants are available in
ODBCDBE.CH that can be used for this purpose.

| Constants for DbInfo() with the ODBCDBE |  |  |  |
|---|---|---|---|
| Constant | *) | Type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| ODBCDBO_CONCURRENCY | ro | N | ODBC concurrency setting as numeric ID. |
| ODBCDBO_CREATE_INDEX | a | L | If .T., INDEX ON will issue CREATE INDEX |
| ODBCDBO_CURSORTYPE | ro | N | ODBC cursor type as numeric ID. |
| ODBCDBO_DELETED_NAME | a | C | Name of the column to be used for DbDelete() |
| ODBCDBO_MORE_RESULTS | ro | N | Number of result set if more expected. |
| ODBCDBO_ODBC_TO_XPP | a | A | Array holding data type mapping information. |
| ODBCDBO_SCROLLABLE | ro | N | Scroll attribute of ODBC cursor as numeric ID. |
| ODBCDBO_SELECT_STMT | ro | C | SQL SELECT statement as string. |
| ODBCDBO_SENSITIVITY | ro | N | ODBC cursor sensitivity as numeric ID. |
| ODBCDBO_UNIQUE_FIELDS | a | A | Use these fields in SQL WHERE clauses for update/delete operations. It is an array of numeric field positions. |

**ODBCDBO_CONCURRENCY**

Returns the current concurrency update scheme in use.

**ODBCDBO_CREATE_INDEX**

If this property is set to .T., the INDEX ON command will issue
an CREATE INDEX to the data source. Normally, creating an index
on the server should be left to the data model of the connected
data source.

**ODBCDBO_CURSORTYPE**

Returns the type of the cursor, see "Values for the ODBC cursor type".

**ODBCDBO_DELETED_NAME**

The default behaviour of DbDelete() is not to delete the record physically
but to mark for later deletion executed by DbPack(). This behaviour can only
be achieved if the table has a field named "_DELETED" of the type Char(1).
In some cases, the ODBC data source forbids this name or the appliaction
already has such a delete field. Using the ODBCDBO_DELETED_NAME info slot
allows the reconfiguration of that field name used by the ODBCDBE.

**ODBCDBO_MORE_RESULTS**

If the result set of interest is known in advance, it can be selected
by setting the session property ODBCSSN_MORE_RESULTS before the
execution and and ODBCDBO_MORE_RESULTS can be inquired to get the number
of the result set after the execution. In this case, only one result set
can be made available at a time. The numbering of result sets starts with 1.

If all result sets are to be retrieved, ODBC_MORE_RESULT_NEWAREA must be
passed as soon as the current result set is not any longer of interest.
After calling *DbInfo( ODBCDBO_MORE_RESULTS, ODBC_MORE_RESULT_NEWAREA )*,
the next result set is made available in a new work. The work area of the
previous result set is still open and status information are functional,
but no operations like skipping, updating etc. can be performed any more.
The new workarea will become the current workarea. If the current value
is read by calling *DbInfo( ODBCDBO_MORE_RESULTS )*, zero is returned
if the new area is opened, or ODBC_MORE_RESULT_NOMORE is returned to indicate
that there are no more result sets available.

The special value ODBC_MORE_RESULT_AUTO will position to the
first result set having columns, that is, it will skip all returned result sets
that are produced by statements like INSERT, UPDATE etc.

**ODBCDBO_ODBC_TO_XPP**

This is is current the data type mapping how an ODBC data type
is seen by Xbase++. A remap is possible if the data types are
conversion compatible, like "C" and "M", or "D" and "T", or "N" and "I".

**ODBCDBO_SCROLLABLE**

Returns ODBC_SCROLLABLE if a bidrectional navigation is possible.
In other words, DbSkip(-1) won't work otherwise. Please pay attention
to this flag if the application (ie. a browse function) requires this.

**ODBCDBO_SELECT_STMT**

Returns the current SQL Select-statement.

**ODBCDBO_SENSITIVITY**

Returns the current update-sensitivity.

**ODBCDBO_UNIQUE_FIELDS**

An update (REPLACE) or delete operation should affect only one
row of a table, but a result set of a SQL statement does not
always have a unique record identifier, ie. no primary key defined,
or the cursor is is not directly updatable. In this case,
all available fields will be used to uniquely identify a row by default.
This property can be retrieved to know which fields the record (row)
identification is based on.

Normally, a primary key is set up on the table on the SQL server.
However, since ODBC also works on drivers which might not have this
feature or simply don't return the information, this property tells ODBCDBE
what the primary fields are. The statements will be shorter, and
probably will execute faster - but that also depends on the backend.
It has no effect if updates are made on the cursor.

---

### Configuration using DacSession:setProperty()
After a session object was established, these properties can be either read only
or also modified using the :setProperty() method.
The assignable properties will influence subsequent operations on that
session, like DbCreate() or DbUseArea().
The readonly attributes are either properties determined by the driver or
are properties configured by a preceding call to DbeInfo().

| Constants for DacSession:setProperty() |  |  |  |
|---|---|---|---|
| Constant | *) | Data type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| ODBCSSN_CONCURRENCY | a | N | ODBC concurrency setting as numeric ID. |
| ODBCSSN_CURRENT_DATABASE | ro | C | String holding database name. |
| ODBCSSN_CURSORTYPE | a | N | ODBC cursor type as numeric ID. |
| ODBCSSN_DATATYPES | ro | C | String of supported data types. |
| ODBCSSN_DBMS_NAME | ro | C | Product name of the database |
| ODBCSSN_DBMS_VERSION | ro | C | Version number of the database as ##.##.#### |
| ODBCSSN_DRIVERODBC_VERSION | a | C | ODBC version of driver |
| ODBCSSN_DROP_BEFORE_CREATE | a | L | Issue DROP before CREATE automatically on DbCreate(). |
| ODBCSSN_INDEX_AUTOOPEN | a | L | If .T., auto open an index for CREATE (XPP->ODBC type mapping). |
| ODBCSSN_LONGDATA_THRESHOLD | a | N | Data length to optimize long data access |
| ODBCSSN_MORE_RESULTS | a | N | number of result set, if more expected |
| ODBCSSN_NATIVE_ERROR_INFO | a | L | Enable NATIVE Error in :getLastMessage(). |
| ODBCSSN_ODBC_TO_XPP | ro | A | Array holding data type mapping information for USE (ODBC->XPP type mapping). |
| ODBCSSN_SCROLLABLE | a | N | Scroll attribute of ODBC cursor as numeric ID. |
| ODBCSSN_SENSITIVITY | a | N | ODBC cursor sensitivity as numeric ID. |
| ODBCSSN_SERVER_NAME | ro | C | Name of the data server or service |
| ODBCSSN_SQLSTATE_INFO | a | L | Include SQLSTATE in :getLastMessage(). |
| ODBCSSN_TIMESTAMP_AS_DATE | a | L | map SQL timestamps to Xbase++-Date |
| ODBCSSN_USE_CURSOR_LIB | ro | L | Use ODBC cursor library (see DbeInfo()). |
| ODBCSSN_XPP_TO_ODBC | ro | A | Array holding data type mapping information |

**ODBCSSN_CONCURRENCY** and ODBCDBO_CONCURRENCY

Set the concurrency type for the next workarea to open.
The value might have been changed after opening a new workarea, see DbInfo().

| Values for the ODBC concurrency attribute |  |
|---|---|
| Constant | Description |
| *) default |  |
| ODBC_CONCUR_LOCK | Pessimistic locking |
| ODBC_CONCUR_READONLY | No write, no locking |
| ODBC_CONCUR_ROWVER *) | Optimistic locking, cheapest method |
| ODBC_CONCUR_VALUES | Optimistic locking, if rowver not available. |
| ODBC_VALUE_UNCHANGED | The attribute is not changed, that means that the call to the respective API is skipped. |

**ODBCSSN_CURRENT_DATABASE**

The name of the database the session is connected to. In case of
a file-based ODBC driver, this usually is a directory or the
full qualified filename of the data file.

**ODBCSSN_CURSORTYPE** (and ODBCDBO_CURSORTYPE)

Set the cursor type for the next workarea to open. The cursor type can
have a different value after opening a new workarea, see DbInfo().

| Values for the ODBC cursor type |  |
|---|---|
| Constant | Description |
| *) default |  |
| ODBC_CURSOR_AUTOMATCH *) | Match cursor type depending on ODBC driver. |
| ODBC_CURSOR_DYNAMIC | Result set reflects all changes. |
| ODBC_CURSOR_FORWARD_ONLY | Cursor skips forward only. |
| ODBC_CURSOR_KEYSET | Cursor rows are determined by keyset. |
| ODBC_CURSOR_STATIC | Result set is a snapshot copy. |
| ODBC_VALUE_UNCHANGED | The attribute is not changed, that means that the call to the respective API is skipped. |

**ODBCSSN_DATATYPES**

A string containing all Xbase++ data type characters which are supported by
this session.

**ODBCSSN_DBMS_NAME**

Returns the name or the product name of the database management system
which is currently connected to that session.

**ODBCSSN_DBMS_VERSION**

Returns the version of the database management system
which is currently connected to that session as a formatted string
using the picture ##.##.####.

**ODBCSSN_DRIVERODBC_VERSION**

Returns the ODBC version fo the driver. This version depicts the
version of ODBC the driver was programmed for. It is used inside
of ODBCDBE to work with drivers of different ODBC versions. The value
can be modified in case a driver does not work correctly on the
version level reported. The value is of the data type string
and is formatted as ##.##.

**ODBCSSN_DROP_BEFORE_CREATE**

The DbCreate() function usually destroys the table (and it's content!)
without warning before creating a new table. If this is not desired,
set ODBCSSN_DROP_BEFORE_CREATE to .F.

**ODBCSSN_INDEX_AUTOOPEN**

Auto-opening an index in the context of SQL is handled as follows:
If an SELECT - statement having an ORDER BY clause was passed to
dbUseArea(), the expression of the ORDER BY clause is used as the index
expression.
Otherwise, the catalog is queried for the first known index expression.
This index will be open after dbUseArea().

ODBCSSN_LONGDATA_THRESHOLD

Long data are data that can be of variable length, and therefore
need special attention on read and on write. The ODBCDBE will handle
long data of the length up to ODBCSSN_LONGDATA_THRESHOLD byte like
fixed data. Changing this value might be necessary to either optimize
data access or to turn off the special handling because the ODBC
driver is not capable of handling variable length data in every case.

**ODBCSSN_MORE_RESULTS**

If more than one result set is expected for an SQL command, it is possible
to determine which result set to retrieve in the workarea by setting
this property. The numbering of result sets starts with 1.

**ODBCSSN_NATIVE_ERROR_INFO**

The native SQL error will be included in the form like

```
        [-4]
```
**ODBCSSN_ODBC_TO_XPP**

This is the data type mapping used on USE.

**ODBCSSN_SCROLLABLE** and ODBCDBO_SCROLLABLE

Set the scrollability of the cursor for the next workarea to open.
The value might have been changed after opening a new workarea, see DbInfo().

| Values for the scrollability attribute |  |
|---|---|
| Constant | Description |
| *) default |  |
| ODBC_NONSCROLLABLE | Cursor can scroll forward only |
| ODBC_SCROLLABLE *) | Cursor can scroll in all directions |
| ODBC_VALUE_UNCHANGED | The attribute is not changed, that means that the call to the respective API is skipped. |

**ODBCSSN_SENSITIVITY** and ODBCDBO_SENSITIVITY
Set the sensitivity of the cursor for the next workarea to open.
The value might have been changed after opening a new workarea, see DbInfo().

| Values for the sensitivity attribute |  |
|---|---|
| Constant | Description |
| ODBC_INSENSITIVE | Don't detect changes of other cursors. |
| ODBC_SENSITIVE | Detect changes of other cursors. |
| ODBC_UNSPECIFIED *) | Don't care if changes can occur. |
| ODBC_VALUE_UNCHANGED | The attribute is not changed, that means that the call to the respective API is skipped. |

**ODBCSSN_SERVER_NAME**

Returns the name of the server the DBMS is running on. Some drivers
return the network name of the server (ie. MS-SQL Server), some
the name of the database service (ie. Oracle).

**ODBCSSN_SQLSTATE_INFO**

The SQL state will be included in the form like

```
        [HY002]
```
ODBCSSN_TIMESTAMP_AS_DATE

Map all SQL-timestamp types (ie.DATETIME, TIMESTAMP etc.) to Xbase++ - Date
(XPP_DATE or Valtype(x)=="D"). If the individual remapping of data types
using DbInfo() goal is to map timestamps as date, it is simpler to
set this session property. Note: If a timestamp is mapped to a date,
only the date-part is accessible, the time-part cannot be read or written.

**ODBCSSN_USE_CURSOR_LIB**

Check if the cursor library could be used if it was configured
by DbeInfo(COMPONENT_DICTIONARY, ODBCDBE_USE_CURSOR_LIB) before
creating this session.

**ODBCSSN_XPP_TO_ODBC**

This is the data type mapping used on DbCreate().

---

## Additional Xbase++ functions
This sections explains how several Xbase++ functions can be used
in the context of the ODBCDBE.

---

## OdbcAdmin()
Displays the ODBC administrator dialog

```
OdbcAdmin([<oParent>]) --> lSuccess
```

#### Parameters

**<oParent>
**

The optional parameter *<oParent>* must be an XbasePart object which
is used as the parent window of the dialog. The default parent is
the desktop window.

#### Return
The function returns .T. if the dialog could be displayed successfully, .F.
otherwise. In the case of .F. is being returned, an invalid parent was passed.

#### Description
ODBC data sources are managed by the ODBC administrator. The ODBC administrator
dialog allows the user to create, edit and delete data sources, as well as
configuring SQL tracing and other options interactively.

The ODBC administrator dialog cannot be used to select a DSN. Please
read about ODBCDBE_PROMPT_MODE
DbeInfo()
how to select a DSN interactively.

#### See also
OdbcTraceFile()
 

OdbcTraceMode()

#### File info

**Include file**

odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcDebug()
Returns current state of ODBCDBE related settings

```
OdbcDebug([<aoSession>]) --> aOdbcInfo
```

#### Parameters

**<aoSession>
**

If aoSession is an array, it is treated as a list of
DacSession() objects, otherwise it is just one DacSession() object.
If the parameter is not passed the current work area's
session will be used. If the current workarea does not have a
session, DacSession():getDefault() is used.

#### Return
The function returns a 2-dimensional array filled with status information.
Each information record consists of 3 array elements: a textual description,
the respective numeric info slot identifier and the information itself,
which can be of any type.

#### Description
Troubleshooting an ODBC based application can be difficult since not only
Xbase++ is involved. There is the ODBC driver manager, the ODBC driver, and
a possible database server as well. OdbcDebug() will help to gather all
important information to be able to find the origin of the problem, or to
create additional informations for a problem report description (PDR).

#### See also
OdbcWriteDebug()
 

OdbcTraceFile()
 

OdbcTraceMode()

#### File info

**Include file**

Odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcListSqlKeywords()
Retrieves SQL keywords of the current data source.

```
OdbcListSqlKeywords([<oSession>]) --> aKeywords
```

#### Parameters

**<oSession>
**

The session object of a connected session to a datasource.
If the parameter is not passed the current work area's
session will be used. If the current workarea does not have a
session, DacSession():getDefault() is used.

#### Return
The function returns an array containing SQL keywords used by
the current ODBC data source.

#### Description
SQL (Structured Query Language) has - like any other programming language -
so called keywords (in Xbase++ more strictly referred to as reserved keywords)
which are used to construct a query statement, but also to manage the database.
These keywords might not be used to name items of the database, like table or
field names inside of a CREATE - statement.

Since not all data sources are conform to the same SQL standard and
every vendor adds specific data types or other commands to the set of
keywords it should be retrieved dynamically by using this function.

#### Potentially dangerous usage of DbCreate() [Top]
```
// DbCreate()
    PROCEDURE Test
      // This is translated by the ODBCDBE into
      // CREATE TABLE View (TIMESTAMP TIMESTAMP)
      // Since "View" and "TIMESTAMP" are considered as keywords, this
      // DbCreate() call will fail.
      DbCreate( "View", {"TIMESTAMP", "D", 0, 0} )
    RETURN
```

#### Check for keywords first [Top]
```
// This is translated by the ODBCDBE into
// CREATE TABLE View_ (TIMESTAMP_ TIMESTAMP)
   PROCEDURE CreateTable(cName, aStruct)
     LOCAL aKw

     aKw := OdbcListSqlKeywords(DacSession():getDefault())
     AEval( aStruct, {|e,i| IF(AScan(aKw, aStruct[i][1]) > 0, aStruct[i][1]] += "_")} )
     IF AScan( aKw, cName) > 0
       cName += "_"
     ENDIF
     DbCreate( cName, aStruct )
   RETURN

```

#### See also

#### File info

**Include file**

Odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcManager()
Manage ODBC data sources

#### Description
The OdbcManager()-class provides acces to the ODBC manager.
It is used to administer ODBC data sources, either interactively
or programmatically.

#### Class methods [Top]
|  | Creates an instance of the OdbcManager() class. |
|---|---|
|  | Retrieve error information. |

#### Methods [Top]
|  | Adds a user data source. |
|---|---|
|  | Removes a user data source. |
|  | Configures (modifies) a user data source. |
|  | Adds a system data source. |
|  | Removes a system data source. |
|  | Configures (modifies) a system data source. |
|  | Removes thr default DSN. |
|  | Validates a DSN name. |
|  | Shows ODBC administrator dialog. |
|  | Displays a wizard dialog to create a DSN. |
|  | Retrieves a list of installed ODBC drivers. |
|  | Retrieve a list of data sources. |
|  | Returns the ODBC installation directory. |

#### Create, configure and remove a DSN [Top]
```
// The sample shows how to add, configure and
// remove a named user data source

   #include "sqlcmd.ch"

   PROC Main()
   LOCAL oMgr
   LOCAL cDsn, cDriver

       oMgr := OdbcManager():new()
       // the name of the DSN and the driver to use
       cDsn := "Test"
       cDriver := "Microsoft dBase-Treiber (*.dbf)"

       // check if name can be used
       IF !oMgr:validateDSNName(cDsn)
          ? "DSN name invalid:"
          ? "Error(s):",oMgr:getLastError()
       ENDIF

       cDsn := "DSN="+cDsn

       // try to configure DSN, if DSN exists
       IF oMgr:configUserDsn(cDriver, cDsn)
          ? cDsn + " configured"
       ELSE
          // otherwise, create a new DSN
          IF !oMgr:addUserDsn(cDriver, cDsn)
            ? oMgr:getLastError()
          ELSE
            ? cDsn + " added."
          ENDIF
       ENDIF

       // remove the specified DSN
       IF oMgr:removeUserDsn(cDriver, cDsn)
            ? cDsn + " removed."
       ELSE
            ? "Error(s):", oMgr:getLastError()
       ENDIF
    RETURN
```

#### Getting information and working interactively [Top]
```
// This sample demonstrates how to retrieve information
// about data sources, and how to work
// with predefined dialogs

   #include "sqlcmd.ch"

   PROC Main()
   LOCAL oMgr
   LOCAL cDsn, cDriver

       oMgr := OdbcManager():new()
       // list all installed drivers
       ? oMgr:getDrivers()
       // list data sources
       ? oMgr:getDSNs()
       // return path to ODBC DLL's
       ? oMgr:getOdbcInstallPath()

       // pop-up the ODBC Administrator dialog
       // to let the user manage data sources interactively
       oMgr:showAdministrator()

       // pop-up the "Create Data Source"- dialog
       // to let the user create a new data sources interactively
       oMgr:createDSNDialog()
    RETURN
```

#### See also
OdbcAdmin()

#### File info

**Include file**

SQLCMD.CH

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcManager:addSystemDSN()
Adds a system data source.

```
:addSystemDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be added successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method adds a data source (DSN) to the group
of system data sources. System data sources are accessible from
every user. The DSN can later be used to connect to a database,
using DacSession():new().

---

## OdbcManager:addUserDSN()
Adds a user data source.

```
:addUserDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be added successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method adds a data source (DSN) to the group
of user data sources. User data sources are accessible from
the current user only. The DSN can later be used to
connect to a database, using *DacSession():new()*.

---

## OdbcManager:configSystemDSN()
Configures (modifies) a system data source.

```
:configSystemDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be configured successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method configures a system data source by passing
named attributed/value pairs.

---

## OdbcManager:configUserDSN()
Configures (modifies) a user data source.

```
:configUserDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be configured successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method configures a user data source by passing
named attributed/value pairs.

---

## OdbcManager:createDSNDialog()
Displays a wizard dialog to create a DSN.

```
:createDSNDialog([<oParent>], [<cDsn>]) --> lSuccess
```

#### Parameters

**<oParent>
**

The optional parameter *<oParent>* is the parent of dialogs
used by other methods of this class. The default value is the
return value of SetAppWindow().

**<cDSN>
**

The name of the DSN to be created.

#### Return
Returns .T. if the data source could be created successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
As an alternative to calling *:addUserDSN()*, a new DSN can
be created interactively by the user calling *:createDSNdialog()*.

---

## OdbcManager:getDrivers()
Retrieves a list of installed ODBC drivers.

```
:getDrivers() --> aList
```

#### Return
Returns a two-dimensional array holding information about
installed ODBC drivers.

#### Description
This method retrieves a list of all installed ODBC drivers on the system.
The name of the driver can be used to create a new DSN using *:addUserDSN()*,
for example.

---

## OdbcManager:getDSNs()
Retrieve a list of data sources.

```
:getDSNs() --> aList
```

#### Return
Returns a two-dimensional array holding the name of the DSN and the name
of the related ODBC driver.

#### Description
This method retrieves a list of data sources installed on the system.
The data source name can be used to configure the data source using
*:configureUserDSN()*, for example.

---

## OdbcManager:getLastError()
Retrieve error information.

```
:getLastError() --> aErrors
```

#### Return
A two-dimensional array.

#### Description
Returns a two-dimensional array of errors caused by previous
operations. The array in the second dimension has two elements,
holding the error number and the corresponding error message.

---

## OdbcManager:getOdbcInstallPath()
Returns the ODBC installation directory.

```
:getOdbcInstallPath() --> cPath
```

#### Return
Returns the ODBC installation directory as a character string.

#### Description
This method returns a path to the ODBC installation, usually all drivers and
ODBC manager are located in this directory. It might be useful to retrieve
version information to ODBC driver DLL's or similar information, using
*LoadResource()*, for example.

---

## OdbcManager:new()
Creates an instance of the OdbcManager() class.

```
OdbcManager():new([<oParent>]) --> self
```

#### Parameters

**<oParent>
**

The optional parameter *<oParent>* is the parent of dialogs
used by other methods of this class. The default value is the
return value of SetAppWindow().

#### Return
Returns an instance of the OdbcManager() class.

---

## OdbcManager:removeDefaultDSN()
Removes thr default DSN.

```
:removeDefaultDSN() --> lSuccess
```

#### Return
Returns .T. if the data source could be removed successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
If there is a default DSN defined, this DSN will be removed.

---

## OdbcManager:removeSystemDSN()
Removes a system data source.

```
:removeSystemDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be removed successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method removes a system DSN. After the data source is removed,
no connection can be made using this data source name.

---

## OdbcManager:removeUserDSN()
Removes a user data source.

```
:removeUserDSN(<cDriver>, <cAttr>) --> lSuccess
```

#### Parameters

**<cDriver>
**

The name of the driver. Installed drivers can be obtained by calling
*:getDrivers()*.

**<cAttr>
**

Data source attributes, in form of named attribute/value pairs: DBQ=test.
The name of the data source must be passed as DSN=<cName>.

#### Return
Returns .T. if the data source could be removed successfully.
If .F. is returned, call *:getLastError()* to retrieve extended
error information.

#### Description
This method removes a user DSN. After the data source is removed,
no connection can be made using this data source name.

---

## OdbcManager:showAdministrator()
Shows ODBC administrator dialog.

```
:showAdministrator([<oParent>]) --> lSuccess
```

#### Parameters

**<oParent>
**

The optional parameter *<oParent>* is the parent of dialogs
used by other methods of this class. The default value is the
return value of SetAppWindow().

#### Return
Returns .T. if

#### Description
ODBC data sources are managed by the ODBC administrator. The ODBC administrator
dialog allows the user to create, edit and delete data sources, as well as
configuring SQL tracing and other options interactively.

The ODBC administrator dialog cannot be used to select a DSN. Please
read about ODBCDBE_PROMPT_MODE
DbeInfo()
how to select a DSN interactively.

---

## OdbcManager:validateDSNName()
Validates a DSN name.

```
:validateDSNName(<cName>) --> lSuccess
```

#### Parameters

**<cName>
**

The name of the data source, without a preceding DSN=.

#### Return
Returns .T. if the data source name is valid.

#### Description
This method checks if the name of a DSN contains invalid characters or not.
It does not check for the existance of a data source.

---

## OdbcTraceFile()
Retrieves or sets the file name of the ODBC trace mode

```
OdbcTraceFile([<cFileName>]) --> cTraceFileName
```

#### Parameters

**<cFileName>
**

This parameter sets the name of the file of the next trace.
If the parameter is not passed, the current file name
is returned only.

#### Return
The function returns the current trace file name.

#### Description
The ODBC driver manager provides a trace mechanism where every call
to itself is recorded, including parameters and return states.
This can be very helpful for troubleshooting and for enhancements
to the ODBCDBE as well.
After setting the output file name, a call to OdbcTraceMode(.T.)
will enable the trace.
As rule of thumb, the previously used file name should be restored
after the trace mode was turned off.

#### See also
OdbcTraceMode()
 

OdbcWriteDebug()

#### File info

**Include file**

Odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcTraceMode()
Retrieves or sets the low-level trace mode of the ODBC driver manager.

```
OdbcTraceMode([<lTraceOn>]) --> lTraceMode
```

#### Parameters

**<lTraceOn>
**

If the parameter is passed, the trace mode will be turned on (.T.)
or off (.F.). If the parameter is not passed, the current
setting is returned only.

#### Return
The function returns the current setting of the trace mode.

#### Description
The ODBC driver manager provides a trace mechanism where every call
to itself is recorded, including parameters and return states.
This can be very helpful for troubleshooting and for enhancements
to the ODBCDBE as well.
The output will be written to a file which can be named by
OdbcTraceFile().

#### Create ODBCDBE trace file [Top]
```
// This sample shows how to
// create a trace file of ODBC calls.

   PROCEDURE MAIN(cConnect)
   LOCAL oSession
   LOCAL cPrevTraceFile

      cPrevTraceFile := OdbcTraceFile("myodbc.log")

      // don't trace the connection calls
      OdbcTraceMode(.F.)
      oSession := DacSession():new( cConnect )

      IF oSession:isConnected()
         // only trace the USE
         OdbcTraceMode(.T.)
         USE test NEW
         DbSkip()
         USE test NEW
         DbSkip()
         CLOSE ALL
         OdbcTraceMode(.F.)
      ENDIF

      OdbcTraceFile(cPrevTraceFile)

   RETURN

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```

#### See also
OdbcTraceFile()
 

OdbcWriteDebug()

#### File info

**Include file**

Odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## OdbcWriteDebug()
Write the OdbcDebug() results to a file

```
OdbcWriteDebug([<aoSession>], [<cFile>]) --> lSuccess
```

#### Parameters

**<aoSession>
**

If aoSession is an array, it is treated as a list of
DacSession() objects, otherwise it is just one DacSession() object.
If the parameter is not passed the current work area's
session will be used. If the current workarea does not have a
session, DacSession():getDefault() is used.

**<cFile>
**

The file name <cFile> will be created.
If the parameter is not passed, the name will be formed of
the name of the application and the postfix "_odbcdbg.txt".

#### Return
If the file could be cretaed, the function returns .T.

#### Description
The function calls OdbcDebug() and writes the output to the file <cFile>.
If the <cFile> already exists, the function will append the information to
the existing file. Otherwise, a new file is created.

#### Create ODBDCBE specific custom error log [Top]
```
// This sample shows how to
// write the current ODBCDBE settings
// to a file for debugging purposes.

   PROCEDURE MAIN(cConnect)
   LOCAL oSession
   LOCAL cPrevTraceFile

      cPrevTraceFile := OdbcTraceFile("myodbc.log")
      OdbcTraceMode(.T.)

      oSession := DacSession():new( cConnect )

      IF !oSession:isConnected()
         OdbcWriteDebug(oSession, "myodbc.log")
      ELSE
         USE test NEW
         ? FieldGet(1)
         CLOSE
      ENDIF

      OdbcTraceMode(.F.)
      OdbcTraceFile(cPrevTraceFile)
   RETURN

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```

#### See also
OdbcDebug()
 

OdbcTraceFile()
 

OdbcTraceMode()

#### File info

**Include file**

Odbcdbe.ch

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## Comments on Xbase++ functions
This sections explains how several Xbase++ functions can be used
in the context of the ODBCDBE.

---

## DbAppend()
Inserts a record into a table

#### Description
*DbAppend()* will flag a forthcoming INSERT INTO but does not insert
a record immediately. The record will be inserted with the next
database operation, like a navigation, DbAppend() etc. If the inserted
data violates server-side constraints, the error will be posted within
the deferred operation. To correct the error, call *DbRRollback()* and retry
the complete append sequence.

*DbAppend()* takes care of non-nullable and non-updatable columns automatically.
However, using *DbAppend()* might require to assign a valid value to
more than one field before executing the next operation.

```
     // Don't use this pattern
     DbAppend()
     field->A := "value for field A"
     DbGoTop()
     DbGoBottom()
     field->B := "value for field B"
```
The pattern described above is a typical pattern used by *TBrowse()*-based browsers
and will fail if there are columns with server-side constraints. Additionally,
it cannot be assumed that a new record is placed at a specific position (record number).

---

## DbRRollback()
Executes a roll back operation on the current table row.

```
DbRRollback() --> NIL
```

#### Return
The return value is always NIL.

#### Description
For a complete description of this function, See Xbase++ Online Help.

---

## DbSeek()
Positions the record pointer to a record based on the value of

an index expression

#### Description
DbSeek() can be used in conjunction with the ODBCDBE since the
ODBCDBE is a compound DBE, consisting of the data, dictionary and the order
component.

It is required to set the session property ODBCSSN_INDEX_AUTOOPEN to .T. (true)
before retrieving the result set by *DbUseArea()*.

**Note:** Using the auto-open index does not create an index, but provides
a virtual index, based on an ordered result set provided by the backend.
The index key compromises either by the primary key or by a given ORDER BY
clause.

#### DbSeek() [Top]
```
// This sample shows how to use a server-side
// created index (created by CREATE INDEX).

    #include "odbcdbe.ch"

    PROCEDURE MAIN(cConnect)
    LOCAL oSesion

       oSession := DacSession():new( cConnect )

       // turn Auto-open on
       oSession:setProperty(ODBCSSN_INDEX_AUTOOPEN, .T.)
       // table test has an index on field NAME
       USE test NEW
       ? IndexKey()                      // returns "NAME"
       IF DbSeek("Meier")
          ? "Found: ", Recno()
       ENDIF
    RETURN
```

#### DbSeek() on ORDER BY [Top]
```
// This sample shows ho to use the order by clause
// to get an index.

    #include "sqlcmd.ch"

    PROCEDURE MAIN
    LOCAL myConn

        CREATE CONNECTION INTO myConn DATASOURCE "Oracle-Demo" ;
               USER "Scott" PASSWORD "Tiger"

        // turn Auto-open on
        oSession:setProperty(ODBCSSN_INDEX_AUTOOPEN, .T.)

        // a select statement with an ORDER BY clause
        SQL "SELECT * FROM CUSTOMER ORDER BY Id, Name"
        ? IndexKey()                      // returns "Str(Id,10,0) + Name"
        IF DbSeek("0001"+"Meier")
            ? "Found at", Recno()
    ELSE
            ? "Not found."
        ENDIF
        CLOSE
        DELETE CONNECTION myConn
    RETURN
```

---

## DbSession()
Retrieves the DacSession object of the current work area.

```
DbSession() --> oDacSession | NIL
```

#### Return
The function returns the DacSession object managing the connection to
the data source of the current work area. If the table open
in the work area is accessed without a DacSession object or if the
work area is not used, the return value is NIL.

#### Description
See Xbase++ Online Help.

---

## Commands for SQL statements
This sections is about the ODBCDBE command layer.

---

## CREATE CONNECTION
Create a connection and connect to a data source

```
CREATE CONNECTION
       INTO        <oSession>
       DATASOURCE  <dsn>
       [DATABASE   <db>]
       [USERID     <user>]
       [PASSWORD   <pwd>]
       [DIALOG
          [PARENT  <parent>]]

or

CREATE CONNECTION
       INTO        <oSession>
       CONNSTRING  <cons>
       [DIALOG
           [PARENT <parent>]]

```

#### Parameters

**INTO <oSession>
**

The *<oSession>* is a variable that holds the connection (the session
object).
It can be used later to refer to the connection.

**<dsn>
**

The *<dsn>* is the name of a DSN that should be
used to establish the connection.

**<db>
**

If the optional argument *<db>* is provided, the connection
string will be passed the name of the database explicitly. If the
DSN is not preconfigured to point to a database, this parameter
should be supplied.

**<user>
**

The argument *<user>* specifies the user identification
for the ODBC data source.

**<pwd>
**

The argument *<pwd>* specifies the password for the ODBC data source.

**<cons>
**

Specifies a connection string for the ODBC data source. The connection
string can be used instead of explicitly including the ODBC data source,
the user identification, and the password.

**DIALOG
**

The ODBC driver will popup a dialog requesting information
to successfully connect to the ODBC data source. If the
*<dsn>* does not exists, or the *<cons>* parameter
contains unknown driver names, the Connection Manager will be
popped up to select a connection before. If *<user>* and
or *<pwd>* are required to login, the ODBC driver will
popup a login dialog to be able to connect.

**<parent>
**

The dialog to be shown will use <parent> as the parent window
which affects the initial window position of this dialog and
the window modality.

#### Description
The command CREATE CONNECTION creates a connection to the specified
ODBC data source, either by supplied a DSN and optional additional
information or by specifying a valid connection string.

#### CREATE CONNECTION [Top]
```
// This example shows how to use the
// CREATE CONNECTION command.

   #include "sqlcmd.ch"

   PROCEDURE main(cDsn)
   LOCAL cConnStr, myConn

        // use an ODBC data source name to connect,
        // provide user name and password
        CREATE CONNECTION INTO myconn DATASOURCE "Oracle-Demo" ;
               USERID "Scott" PASSWORD "Tiger"
        DELETE CONNECTION myconn

        // specify a full connection string if
        // all parameters of the data source are to be supplied
        // or no datasource exists
        CREATE CONNECTION INTO myconn CONNSTRING ;
            "DSN=dBASE-Files;DefaultDir=C:\dbase;"+;
            "DriverId=21;FIL=dBase III;MaxBufferSize=2048;PageTimeout=5"
        DELETE CONNECTION myconn

        // specify a variable holding a connection string
        TEXT INTO cConnStr WRAP ";"
           DRIVER=Microsoft Excel Driver (*.xls)
           FIL=excel 8.0
           DBQ=testdb.xls
        ENDTEXT
        CREATE CONNECTION INTO myconn CONNSTRING (cConnStr)
        // now get some data
        SQL "SELECT * FROM customers"
        DO WHILE !EOF
            ? FirstName, LastName, City
            SKIP
        ENDDO
        DELETE CONNECTION myconn
   RETURN

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```

#### See also

#### File info

**Include file**

SQLCMD.CH

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## DELETE CONNECTION
Deletes a connection

```
DELETE CONNECTION  <oSession>
```

#### Parameters

**<oSession>
**

The *<oSession>* is the variable of the connection that
was used to create the connection.

#### Description
The command DELETE CONNECTION disconnects from the ODBC data source
that was created using CREATE CONNECTION and deletes the connection.

#### DELETE CONNECTION [Top]
```
// This example shows how to use the
// DELETE CONNECTION command.

   #include "sqlcmd.ch"

   PROCEDURE main(cDsn)

        // use an ODBC data source name to connect,
        // provide user name and password
        CREATE CONNECTION INTO myConn DATASOURCE "Oracle-Demo" ;
               USER "Scott" PASSWORD "Tiger"
        // delete the connection
        DELETE CONNECTION myConn

   RETURN

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```

#### See also

#### File info

**Include file**

SQLCMD.CH

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## SQL
Executes an SQL statement

```
SQL <statement> [VIA <session>]

or

SQL <statement> INTO <variable> [VIA <session>]

or

SQL CMD <statement> [VIA <session>]
```

#### Parameters

**<statement>
**

The *<statement>* parameter is the SQL statement to be
executed. After execution, a workarea is open where results
can be fetched.

**<variable>
**

The *<variable>* designates a variable that will hold
the result of the SQL statement. This is useful if the statement
returns one result only, like SELECT AVG(*). There is no
workarea open after execution of this command.

**<statement>
**

The argument *<statement>* will be executed but no result or
workarea is made available. This command is useful to submit
SQL statements not delivering any results.

**<session>
**

The argument *<session>* explicitly determines the session
where the SQL statement is to be executed. If *<session>* was not
passed, the return value of DbSession() or DacSession():getDefault()
is used.

#### Description
The command SQL executes an SQL statement. Depending on which one
of the various forms has been used, a workarea is open after
execution to fetch the results.

#### SQL [Top]
```
// This example shows how to use the various
// forms of the SQL command.

   #include "sqlcmd.ch"

   PROCEDURE main(cDsn)
   LOCAL x, oSession
   LOCAL cSqlCmd

        CREATE CONNECTION INTO oSession DATASOURCE (cDsn)

        // execute an SELECT statement
        // and show results
        SQL "SELECT * FROM customer WHERE custId > 1000"
        LIST ALL
        CLOSE

        // get the sum of orders into the variable x
        SQL "SELECT SUM(price) FROM orders WHERE order_id = 1000" INTO x
        ? "Total of order 1000:", x

        // execute an SQL statement on the server
        // which does not return any results
        SQL CMD "SET LANGUAGE 'Italiano'"
        // check if the command had any effect
        SQL "SELECT @@LANGID AS 'Language ID'" INTO x
        ? "Language-Id:", x

        // declare long SQL statements in TEXT-blocks
        // and store it into a variable
        TEXT INTO cSqlCmd
            SELECT @@CONNECTIONS AS 'Login Attempts',
                  GETDATE() AS 'Today''s Date and Time'
        ENDTEXT
        // submit command using a variable holding
        // the SQL statement
        SQL (cSqlCmd)
        LIST ALL
        CLOSE
   RETURN

   PROCEDURE DbeSys
      DbeLoad( "ODBCDBE" )
      DbeSetDefault( "ODBCDBE" )
   RETURN
```

#### See also

#### File info

**Include file**

SQLCMD.CH

**Static library**

ODBCUT10.LIB

**Dynamic library**

ODBCUT10.DLL

---

## Xbase++ database function support overview
This section lists database related Xbase++ functions and their
degree of support by the ODBC DatabaseEngine.

**Legend:**

```
*  -  function works
+  -  the function call is ignored
%  -  supported but deprecated
?  -  might work depending on conditions of other workareas
-  -  calling this function will result in a runtime error
```

| Function | Supp. | Precondition,Remarks |
|---|---|---|
| Alias() | * |  |
| Bof() | * |  |
| DbAppend() | * | see DbAppend() |
| DbCargo() | * |  |
| DbClearFilter() | * |  |
| DbClearIndex() | * | ODBCSSN_INDEX_AUTOOPEN |
| DbClearRelation() | % |  |
| DbClearScope() | * |  |
| DbCloseAll() | * |  |
| DbCloseArea() | * |  |
| DbCommit() | * | don not confuse with Transactions, see |
| DbCommitAll() | * | DacSession():beginTransaction() |
| DbContinue() | * |  |
| DbCopyExtStruct() | * |  |
| DbCopyStruct() | * |  |
| DbCreate() | * | see Data Type Mapping |
| DbCreateExtStruct() | - |  |
| DbCreateFrom() | * |  |
| DbCreateIndex() | % | ODBCDBO_CREATE_INDEX |
| DbDelete() | * | ODBCDBO_DELETED_NAME |
| DbDescend() | * |  |
| DbEdit() | % | ODBC_SCROLLABLE, see DbAppend() |
| DbeInfo() | * |  |
| DbEval() | * |  |
| DbExport() | ? | same datasource, data type mapping is different |
|  |  | between most datasources |
| Dbf() | * |  |
| DbFilter() | * |  |
| DbGoBottom() | * |  |
| DbGoPosition() | * |  |
| DbGoto() | * |  |
| DbGoTop() | * |  |
| DbImport() | ? | see DbExport() |
| DbInfo() | * |  |
| DbJoin() | ? | see DbExport() |
| DbList() | * |  |
| DbLocate() | * |  |
| DbLocked() | + | returns .F. |
| DbPack() | */- | ODBCDBO_DELETED_NAME, error for SQL-commands |
| DbPosition() | * |  |
| DbRecall() | * | ODBCDBO_DELETED_NAME |
| DbRefresh() | * |  |
| DbReindex() | + | is a secret of the datasource |
| DbRelation() | + |  |
| DbRList() | * |  |
| DbRlock() | */+ | ODBC_CONCUR_LOCK typically supported |
|  |  | by file-based drivers only |
| DbRLockList() | * |  |
| DbRRollback() | * | see DbAppend() for usage |
| DbScope() | * |  |
| DbSeek() | * | ODBCSSN_INDEX_AUTOOPEN |
| DbSelectArea() | * |  |
| DbSetDescend() | % |  |
| DbSetFilter() | * | ODBC_SCROLLABLE, filter is executed on client |
| DbSetFound() | * |  |
| DbSetIndex() | - |  |
| DbSetOrder() | * | ODBCSSN_INDEX_AUTOOPEN |
| DbSetRelation() | ? |  |
| DbSetScope() | * |  |
| DbSkip() | * |  |
| DbSkip(0) | * | refreshes current row if possible |
| DbSkip(-x) | * | ODBC_SCROLLABLE |
| DbSkipper() | % | XbpQuickBrowse() is recommended |
| DbSort() | + |  |
| DbStruct() | * | see Data Type Mapping |
| DbTotal() | - |  |
| DbUnlock() | * |  |
| DbUnlockAll() | * |  |
| DbUpdate() | - |  |
| DbUseArea() | * |  |
| DbZap() | */- | runtime-error for SQL-commands |
| Deleted() | * | ODBCDBO_DELETED_NAME |
| Eof() | * |  |
| FCount() | * |  |
| FieldBlock() | * |  |
| FieldGet() | * |  |
| FieldName() | * |  |
| FieldPos() | * |  |
| Flock() | + | record locks will be unlocked |
| Found() | * | ODBCSSN_INDEX_AUTOOPEN |
| IndexExt() | - |  |
| IndexKey() | * | ODBCSSN_INDEX_AUTOOPEN |
| IndexOrd() | * | ODBCSSN_INDEX_AUTOOPEN, returns 1 |
| LastRec() | % |  |
| LUpdate() | + | returns empty date |
| OrdBagExt() | - |  |
| OrdBagName() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdCondSet() | % |  |
| OrdCount() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdCreate() | % | ODBCDBO_CREATE_INDEX |
| OrdDestroy() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdFor() | % |  |
| OrdIsDescend() | * |  |
| OrdIsUnique() | * |  |
| OrdKey() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdKeyNo() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdList() | * | ODBCSSN_INDEX_AUTOOPEN |
| OrdListAdd() | - |  |
| OrdListClear() | - |  |
| OrdListRebuild() | + | must be done by server |
| OrdName() | * |  |
| OrdNumber() | * |  |
| OrdSetFocus() | * |  |
| RecCount() | * |  |
| RecNo() | * | valid in current result set only |
| Rlock() | */+ | ODBC_CONCUR_LOCK, typically supported |
|  |  | by file-based drivers only |
| RecSize() | + | returns 0 |
| Select() | * |  |
| Used() | * |  |