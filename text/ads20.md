# ads20

---

## General information

---

### Installation
Insert the CD-Rom into your computer and start the Setup program.
By default, the ADSDBE is installed in the directory C:\ALASKA\DBEW32
(indicated as <ROOT> below):

```
<ROOT>
   +---BOOK            ADSDBE online documentation
   |
   +---INCLUDE         #include files
   |
   +---LIB             Runtime libraries for development
   |
   +---RUNTIME         Re-distributable runtime libraries
   |
   +---SOURCE
         |
         +---SAMPLES   Example programs
```
**Requirements**

Using the Alaska ADS DatabaseEngine (ADSDBE) requires the Advantage Database 
Server (ADS) version 5.1 or higher from Extended Systems to be installed on 
the file server, and the client software on any client station accessing
files via the ADS DatabaseEngine.

---

### DatabaseEngine and Client Engine Deployment
The following dynamic linked libraries (DLLs) must be installed on a client 
computer when an Xbase++ application uses the Advantage Database Server. These 
DLLs should be installed in the applications directory. This way different versions
can be installed on the same computer without any side effect. Alaska Software does
not recommend installation of the Advantage Client or ADS DatabaseEngine DLLs in the 
Windows System directory. The following is a complete list of re-distributable DLLs:

**DLLs of the Advantage Database Client Engine**

```
ACE32.DLL
AXCWS32.DLL
```
**DLLs of the Alaska ADS DatabaseEngine**

```
ADSUTIL.DLL
ADSDBE.DLL
```
**Note:** The ADS DatabaseEngine from Alaska Software is designed to work properly
with version 2.1, 2.7, 6.0, 6.2, 7.0 and 7.1 Advantage Database Clients from Extended 
Systems. This is archieved by dynamic resolution of exposed ACE32 client APIs used 
by the ADS DatabaseEngine. Therefore the ADS DatabaseEngine
is able to work with all available ACE32 Client Engines DLL automatically.

---

### Server vs. Client compatibility
**Advantage Database Client Engine and Server compatibility**

Generally the version of the Advantage Database Client must be the same or
older than the Advantage Database Server. When using older Client DLLs new
features introduced with the Version of the ADS Server higher than the Client
are not available. However the following table gives an overview of possible 
deployment scenarios.

| ADS Server | Client | V 2.1 | V 2.7 | V 6.0 | V6.11 | V 6.2 | V 7.0 | V 7.1 | V X.Y |
|---|---|---|---|---|---|---|---|---|---|
| V 5.1 |  | OK | fails | fails | fails | fails | fails | fails | fails |
| V 5.7 |  | OK | OK | fails | fails | fails | fails | fails | fails |
| V 6.0 |  | OK | OK | OK | fails | fails | fails | fails | fails |
| V 6.11 |  | OK | OK | OK | OK | fails | fails | fails | fails |
| V 6.2 |  | OK | OK | OK | OK | OK | fails | fails | fails |
| V 7.0 |  | OK | OK | OK | OK | OK | OK | fails | fails |
| V 7.1 |  | OK | OK | OK | OK | OK | OK | OK | fails |
| V X.Y |  | ... | ... | ... | ... | ... | ... | ... | ... |

**Note:** Alaska Software recommends to always install the Client DLLs matching 
the Version of the Advantage Database Server. Also updating the Client DLL at all 
Xbase++ application deployment sites is strongly recommend when updating the Advantage
Database Server to a higher Version.

---

### About Client/Server Concepts
In its broadest sense, a client/server system can be viewed as a model for
application development where different tasks are performed by at least two
computers. One computer, the client, sends requests to the second computer,
the server, which replies to the request by returning data to the client,
for example. A well known form of a C/S system is a file server used as a
central storage for files accessed by many client stations. This way, data
can be shared between multiple computers in a network, and is available for
multiple users simultaneously.

Many of today's PC-based database applications use a file server for data
sharing, especially those written in an xBase language. Their common
denominator is the DBF file format for database files which is widely
accepted for its simplicity and ease to use. A DBF file is usually
accompanied by one or more index files which are opened along with the DBF
file and allow for rapid access of the data stored in it. When such data
is requested from a client station in a network, it is the file server which
opens the file for the client and returns the requested data. The client
computer, in turn, presents the data to the user, who may change data. All
changed data is sent back to the file server and written into a DBF file,
so that changes become permanent and visible to all other client computers
in the network.

All xBase database applications relying only on a file server for
opening, closing and updating database files are easy to maintain since
there is verly little administrative work required for database maintenance.
However, they all may suffer from disadvantages introduced partly by the file 
server concept. This can lead to a declining performance in a growing 
network with multiple users accessing data at the same point in time,
possible index file corruptions or even a loss of critical data.

The most critical situation in file server based database applications,
however, occurs each time a user changes data on a client station that
requires the file server to update multiple files. This happens when data
must be written to a single DBF file that is opened along with
index files, or when multiple DBF files must be updated. If something goes
wrong before the file server has updated all files -be it a server break
down or a power outage- the integrity of data is no longer guaranteed.

This situation can be resolved by using a database server, such as the 
Advantage Database Server (ADS), as an additional "layer" between file server and
client station. When a database server is installed on the file server, it
takes the role of a mediator between the file server's operating system and
a client station by receiving a client's request, routing it to the
file server and returning the reply. This leads to a true
client/server architecture and has the following major advantages:

1.

The database server can monitor the success of file updates, or transactions,
and secure the integrity of the database.

2.

The database server can respond faster to client requests by caching
frequently accessed records.

3.

The database server writes a log file, which may be used for auditing and other
purposes.

These advantages lead to a high level of data security and an increased
performance in multi-user database applications. For Xbase++ applications,
this client/server technology for DBF tables becomes available with the 
Advantage Database Server from Extended Systems (server side) and the 
Alaska ADS DatabaseEngine (client side). With the Alaska ODBC DatabaseEngine
the Client/Server concept is available for ODBC Datasources such as 
MS SQL, Oracle or MySQL Database Server Systems.

---

### DatabaseEngine overview
The Alaska ADS DatabaseEngine (ADSDBE) can be used by any Xbase++
application to access the Advantage Database Server (ADS). 
Access to the Advantage Database Server needs a network connection to the server 
supporting IPX or IP as the network protocol.

As illustrated below, the ADS DatabaseEngine is using the Advantage 32-bit 
ClientEngine to access the Advantage Database Server.

***ADS DatabaseEngine architecture***

The ADS DatabaseEngine is a fully contained stand-alone database engine. In contrast
to other DatabaseEngines which are divided into Storage-Management and Order-Management
DBEs the ADSDBE implements all of the following capabilities:

1.

Storage Management

2.

Order-Management

3.

Dictionary/Session-Management

The ADS DatabaseEngine supports all standard Xbase++ database manipulation
and access functions such as DbAppend(),DbSkip(), DbGoto() and many others. Transparent FIELD variable support is guaranteed.

---

### The ACE32 Client Engine
The Xbase++ ADS DatabaseEngines uses the Advantage 32-bit Client Engine (ACE32)
to access the Advantage Database Server. After installation of the ADS
DatabaseEngine the runtime part of the Advantage 32-Bit Client Engine
is installed in the LIB and RUNTIME directories and consists out of the following
files:

ACE32.DLL, Advantage 32 bit Client-Engine

AXCWS32.DLL, Advantage Communication DLL

A complete installation package of the Advantage Client Engine including
SDK documentation can be downloaded for free from Extended Systems
web site at http://resolution.extendedsystems.com/ADS/Product+Detail/Advantage+Client+Engine+API/default.htm

In the event the ADS DatabaseEngine does not support a specific
ADS Server functionality the ACE32.DLL and its APIs can be used 
directly by-passing the ADS DatabaseEngine. Using Xbase++ DllCall(),
transparent access to any exposed API by the ACE32 Client Engine is 
possible. A sample illustrating that approach can be found 
at \source\samples\adsdbe\scope. In fact, the ADS DatabaseEngine 
comes with a small set of additional functions which are all implemented 
in Xbase++.

Furthermore, some of the ACE32 APIs require a connection,table or index handle. 
Such handles can be obtained easily as shown in the table below:

| Xbase++ expressions to obtain ACE32 handle |  |
|---|---|
| Handle type | Expression |
| Connection handle | oSession:GetConnectionHandle() |
| Table handle | DbInfo(ADSDBO_TABLE_HANDLE) |
| Index/Order handle | OrdInfo(ADSORD_INDEX_HANDLE) |

---

### Supported file formats and data-types
**File specifications**

The ADS supports database and index files according to the following
specifications:

| File specifications for the ADS |  |
|---|---|
| Element | Specification |
| Long file names | file name = max. 255 characters |
| Max. length for alias names | 10 characters |
| Max. length for field names | 10*) characters |
| Max. number of open index files | 15 per workarea |
| Max. number of tags in CDX files | 50 |
| Max. record length | 65530 bytes |
| Supported data types for index, | C D L N |
| filter and FOR expressions |  |
| Maximum password length | 8 characters |
| for data encryption |  |

**Note:** When using ADS Server Version 7.0 or higher with dictionary support, the maximum length of a fieldname is limited to 128 bytes. However alias-names of workareas are still limited to 10 character length.

**Data types supported**

Depending on the selected file format, the ADS supports different data types
for database fields. They comply with the DBF file specifications for
Clipper and FoxPro, respectively. The following table lists data types
for Clipper compatible DBF files.

| Data types for Clipper compatible DBFNTX files |  |
|---|---|
| Element | Specification |
| Data types | C, D, L, N, M |
| Character | Max. 64 KB |
| Date | Fields always 8 bytes |
| Logical | Fields always 1 bytes |
| Numeric | Fields contain max. 32 bytes, including |
|  | decimal point and negative signed prefix |
| Decimal | Period |
| Memo | Fields always 10 bytes; contents of the |
|  | fields (text in memo file) is terminated |
|  | with Chr(26) |

**Data types available when using the DBFCDX file format**

FoxPro compatible DBF files may contain
additional field types other than *Character*, *Date*, *Logical*,
*Numeric* or *Memo*. These specific field types are automatically
converted to Xbase++ compatible data types whenever an Xbase++ application
accesses such databases via the ADSDBE.

In the data definition language (DDL), each field type
is identified by a letter. The Xbase++ DDL uses the first letter of the type
name for most of the field types. When creating tables the Field Type as specified
in the table below has to be used. For more details see *types.ch*.

| Mapping of ADS field types in the Xbase++ DDL |  |  |  |  |
|---|---|---|---|---|
| Description | Length | Decimals | Field type | Valtype() |
| *) Data is converted according to SET CHARSET |  |  |  |  |
| ADS type name |  |  |  |  |
| Double |  |  | F | N |
| Character (text) *) | max 64KB |  | C | C |
| Date | 8 |  | D | D |
| CompactDate | 3 |  | D | D |
| Float |  | 1-32 | F | N |
| Long signed integer |  |  | I | N |
| Logical |  |  | L | L |
| Memo (text) *) | 10 or 4 |  | M | M |
| Memo (binary) | 10 or 4 |  | V | M |
| Numeric | 1-32 | 0 - Len-2 | N | N |

If a numeric field of the type *Double* is to be created in a new
database file, its field type is specified with the letter *F* for 
declaring a field as *Double* in the call to the DbCreate() function. 
These fields store numeric values in binary format and always require 
8 bytes in the database. In this way, they differ from numeric fields 
having the DDL type "N" where numeric values are stored as a sequence of 
digits and where the range is limited by the field length. However, both 
types of fields store numeric data and the function Valtype() returns the
letter *N* in both cases. Therefore, one must distinguish between
the definition of a field (DDL) and the data type stored in a field.

**Advantage properitary Data types when using the ADT/ADI file format**

The Advantage proprietary file format is only usable by Advantage applications. 
The Advantage proprietary format is a flat-file, record-based file format, but 
is not an Xbase format. The Advantage proprietary file format cannot be read by 
any other Xbase database driver (such as FoxPro or CA-Clipper). The Advantage 
proprietary format consists of ADT tables, ADI index files, and ADM memo files.

The ADT file format supports all standard table data types such as outlined
in the table above. However CompactDate is not supported with ADT and the
NUMERIC type is stored as a float type with ADT tables. Finally all character
data is treated as ANSI data with ADT tables.

| Mapping of Advantage properitary field types in the Xbase++ DDL |  |  |  |  |
|---|---|---|---|---|
| Description | Length | Decimals | Field type | Valtype() |
| *) Data is converted according to SET CHARSET. **) Text data is ANSI only. |  |  |  |  |
| ADT type name |  |  |  |  |
| VarChar (text) *) **) | max 64KB |  | R | C |
| Raw | max 64KB |  | X | C |
| ShortInt | 2 |  | I | N |
| Time |  |  | H | C |
| TimeStamp |  |  | T | C |
| AutoIncrement | Start Val. |  | S | N |
| Money | 8 | 4 | Y | N |
| CurDouble |  |  | I | N |

**Important:**
The Advantage properitary file format treats the NUMERIC data type as a
float value. An alternative datatype should be selected instead. More information
on that topic can be found in the chapter "Special ADT table format considerations".

---

### Limitations of the Advantage Database Server
The ADS imposes some limitations on database and index file handling which
do not exist in Xbase++. However, if an Xbase++ application uses the ADSDBE
and instructs the ADS to create files on the server, the limitations must
receive attention.

**Expression and function calls**

When a database command or function includes an expression that must be
evaluated by the ADS, only a limited number of functions can be used in
the expression. This applies to index creation, filters, relations and
all database commands supporting a FOR clause. The following table
list all supported functions:

| Functions supported by the ADS expression engine |  |  |
|---|---|---|
| *) use Date() in Xbase++ |  |  |
| AllTrim() | IIf() | Round() |
| At() | Left() | RTrim() |
| Chr() | Len() | Space() |
| CtoD() | Lower() | Str() |
| Date() | LTrim() | StrZero() |
| Day() | Month() | SubStr() |
| Deleted() | Pad() | Time() |
| Descend() | PadC() | Today() *) |
| DtoC() | PadL() | Transform() |
| DtoS() | PadR() | Trim() |
| Empty() | Rat() | Upper() |
| I2Bin() | Recno() | Val() |
| If() | Right() | Year() |

The ADS expression engine cannot evaluate expressions containing other
Xbase++ functions or user-defined functions. Also, only field variables
or literal constants may be included in an expression evaluated on the
server side of an application. If the ADS expression engine cannot evaluate
an expression, a runtime error is raised. An exception is the definition
of a filter expression. If a filter is used that cannot be evaluated
by the Advantage Database Server, it will be evaluated locally on the
client machine by the ADSDBE (see ADSDBE and DbInfo())

**ANSI versus OEM**

By default, the Xbase++ runtime kernel uses the OEM character set, which
is compatible with data created by DOS Clipper applications. All data 
exchanged between the Advantage Database Server and an Xbase++
program goes through the Advantage Client Engine (ACE):

ADSDBE <-> Advantage Client Engine <-> Advantage Database Server

The Advantage Client Engine handles character strings only according to
the ANSI specification because it was developed to support Windows
32-bit GUI applications. Such applications always use the ANSI character
set for character strings. Therefore, the 32bit ACE does not provide the
same funtionality as the 16-bit client for DOS (used by Clipper) which
handles only OEM encoded strings.

Therefore the Alaska ADS DatabaseEngine has to transform all data to 
ANSI before passing it to the ACE Client Engine.

The ANSI codepage contains more national characters while the
OEM codepage contains also graphical characters. However, both codepages
are limited to hold 256 characters. The ANSI<->OEM conversion table
contains "best match" characters for those which are unknown within
the other table. Converting a "best matched" character back to the
original codepage may result in a completely different character.
The following example program demonstrates this implicit conversion
problem. It displays all characters whose ANSI<->OEM conversion is
not reversible:

```
PROC Main()
  LOCAL x
  FOR x := 1 TO 255
    IF convToOemCP( convToAnsiCP( CHR( x))) != CHR( x)
      ? x, " "
      ?? CHR( x), " "
      ?? convToAnsiCP( CHR( x)), " "
      ?? convToOemCP( convToAnsiCP( CHR( x))), " "
      ?? ASC( convToOemCP( convToAnsiCP( CHR( x)))), " "
    ENDIF
  NEXT
RETURN
```
This results in 34 characters which can not be converted from
OEM -> ANSI -> OEM without change (or loss) of information. However
in most cases these 34 characters such as grahic characters are not used when
it comes to store business information in tables.

To avoid this data-loss the following strategies can be considered:

1.

Either run your Xbase++ application in an ANSI enviroment and
use SET CHARSET TO ANSI to accomplish this.

2.

Use an binary field type like "X" or "V" which will never converted 
from OEM to ANSI or vice versa.

3.

Not using any character of the previously outlined 34 characters which
are candidates for the data-loss.

**Collation table**

It is important that all client stations accessing data via the ADS use the
same collation table as defined for the server. Otherwise, the integrity
of database files and index files is not guaranteed, or the ADS rejects 
connections from client to server.

When running multiple ADS Servers on different machines, it is not possible 
to have different collation-table settings on the server side. The ACE32 Client
Engine will refuse to connect to that type of deployment scenario.

Extreme care must be demonstrated to ensure that all Server and Client 
systems use the same collation-table. Otherwise data-integrity and/or loss
of data will occur.

---

## Working with the ADS Database Engine

---

### Basic usage example
The ADSDBE is basically used like any other Xbase++ DatabaseEngine (DBE).
It must be loaded with the *DbeLoad()* function and can be defined with
*DbeSetDefault()* as the default DBE. Once the ADSDBE is loaded,
all commands and functions of the DML (Data Manipulation Language) are
directed via the ADSDBE to the ADS and executed on the server station. The
result of a DML command is then returned to the Xbase++ application, or
client station.

**Loading the DatabaseEngine**

Although the ADSDBE usage is quite similar to other Xbase++ DBEs, there
are some differences which must be taken into account. The basic
difference is that the ADSDBE consists of a data component and a built 
in order component, Dictionary and Session component as well. 
Therefore there is no need to use *DbeBuild()* to build a DatabaseEngine
with order/index management capabilitites.

```
01: PROCEDURE DbeSys
02:
03:    IF ! DbeLoad( "ADSDBE" )
04:       Alert( "Unable to load ADSDBE", {"Ok"} )
05:    ENDIF
06:
07:    DbeSetDefault( "ADSDBE" )
08: RETURN
09:
10:
```
Procedure *DbeSys()* is used in this example, just as in any Xbase++
application, to load the required DBE. Since the ADSDBE has an order
component, the function *DbeBuild()* is not called. Instead, the ADSDBE
must be defined with *DbeSetDefault()* as the default DBE (line #7),
although it is the only DBE loaded in the example.

**Connecting to the Server**

The next important difference is that the ADSDBE allows
to access files via a database server (ADS) which runs on a remote site.
This requires the client station to establish a connection to the Server before
any file can be used. This, again, is accomplished by the *DacSession()*
class whose objects have the functionality to build a server connection and
maintain a session while the client station is connected (note: the prefix
DAC stands for Data Access Chain). Therefore, the following steps are
required for sucessfully using a database and index file with the ADSDBE:

```
01: PROCEDURE DbeSys
02:
03:    IF ! DbeLoad( "ADSDBE" )
04:       Alert( "Unable to load ADSDBE", {"Ok"} )
05:    ENDIF
06:
07:    DbeSetDefault( "ADSDBE" )
08: RETURN
09:
10:
11: PROCEDURE Main
12:   LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
13:   LOCAL oSession := DacSession():New( cConnect )
14:
15:    IF .NOT. oSession:isConnected()
16:       Alert( "Unable to establish connection to ADS", {"Quit"} )
17:       QUIT
18:    ENDIF
19:
20:    SET DEFAULT TO "\\ALASKA\VOL1"
21:
22:    USE CUSTOMER EXCLUSIVE
23:    INDEX ON Upper( LastName+FirstName ) TAG Name TO Cust
24:
25:    USE CUSTOMER SHARED INDEX Cust
26:    Browse()
27:
28:    oSession:disconnect()
29: RETURN
```
Line #12 is executed after the ADSDBE is available. It defines the
connection string to be used by the DacSession object created in line #13.
The connection string contains all information required for establishing
a connection to the server. It contains the name of the database engine ("ADSDBE")
and the name of the server or a drive letter. If the application uses a server 
name as the parameter, it must include the share name for Windows NT and Windows 95, 
or volume name for Novell NetWare as well. For example, use "\\server\share" or 
"\\server\volume".

A DacSession object establishes a connection on instantiation
already, so that a successful connection can be tested in line #15 using
the *:isConnected()* method. The sample program then either quits when
the connection fails, or opens a database, creates an index and browses
the data. When the user quits browsing, the DacSession object
disconnects from the server and the program terminates.

The only difference in using the ADSDBE compared to the DBFNTX DBE, is that
the ADSDBE requires the DacSession object to establish a connection
to the ADS and to disconnect from the server. The code for database
and index handling, or data manipulation, is the same. In line #22, for
instance, the Customer database file is opened and line #23 creates an
index file. Both files, however, are located on the server and accessed
via the ADS.

---

### Different methods to connect to the server
**Server identification**

When using DacConnect() to establish a connection to the ADS Server
there must be a way to identify the server. Therefore different ways are 
available to identify the server.

**Using mapped/used drive**

Using Server-Drive is the easiest way to indentify the ADS Server.
However, the drawback of this approach is that the local workstation
accessing the files has been forced to have the drive mapped
to the file-server the ADS Server is installed on.

```
01: DacSession():New("DBE=ADSDBE;SERVER=F:")
```
**Server and share names**

Using Servername and Sharename as a way to specify the server location
in the connection string, the workstation accessing the server does no
longer need the drive being mapped. However the user has to be successfully
authentificated by the server hosting the ADS Server.

```
01: DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\SOMEWHERE")
```
**Dictionary connection using path and filename to dictionary storage**

When using Advantage Database Server 6.x or higher one can connect
to the server and open a dictionary connection using the full UNC
pathname and filename where the dictionary resides. If connections
to the dictionary are required in most cases additional user and password
authentification may be required.

```
01: DacSession():New("DBE=ADSDBE";SERVER=\\ALASKA01\SOMEWHERE\Product Group.add")
```
**Dictionary connection using alias-name**

The ADS Server allows access to a dictionary without knowing the 
physical location of the dictionary and its related database files. 
To connect to the ADS Server, one must specify the alias-name of 
the dictionary straight after the servername.
The following code illustrates this method of establishing a connection.

```
01: DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\ProductGroup")
```
**Connections through the intranet (TCP/IP) or to Linux**

Connection paths to the Advantage Database Server can also be composed out
of an domain-name or ip-address and an optional port number. The port number 
must be specified if the ADS Server is configured to a specific port. The 
IP address must be used when the domain name of the server can not resolved 
using an available DNS service.

```
01: DacSession():New("DBE=ADSDBE;SERVER=\\ads70.alaska-software.com:6200\ProductGroup")
02: DacSession():New("DBE=ADSDBE;SERVER=\\192.168.2.1:6200\ProductGroup")
```
**Connections through the internet**

Connections through the internet (extranet) are a specific type of an TCP/IP
connection. Additional attributes such as ADS_AIS_SERVER and the IP Port are
necessary. The following connection string establishes a connection via the
internet to the public demo server from extended systems. The ADS_AIS_SERVER
connection attribute is required for internet connections, if not specified
the server will refuse the connect.

```
01: DacSession():New("DBE=ADSDBE;"+;
02:                  "SERVER=\\devzone.advantagedatabase.com:4001\addressdata\DD\AIS_demo.ADD;"+;
03:                  "ADS_AIS_SERVER;UID=demo;PWD=demo;")
```

---

### Connection/Session management
As outlined in the previous chapters, a connection to the Server
is established using the DacConnect() class. In general objects of 
this class can be used to establish a connection to any server system
supported by the DBE used.

**Session with implicit connection**

The DacSession() class provides two basic usage scenarios for establishing
a connection. First using a connection string passed to the new() method
when creating the object. Such as outlined below:

```
01: oSession := DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\VOL1")
02: oSession:IsConnected()  // .T.
```
**Session with explicit connection and session reuse**

One can also create a session object without connecting to the server
and later on perform an explicit connect. The session object can also be
disconnected from the server and reused to establish a connection to 
a different server as shown below:

```
01: oSession := DacSession():New()
02: oSession:Connect("DBE=ADSDBE;SERVER=\\ALASKA01\VOL1")
03: oSession:IsConnected()  // .T.
04: oSession:Disconnect()
05: oSession:IsConnected()  // .F.
```
**DbUseArea() and DbCreate() implicit session context**

Whenever a session is established this new session will implicitly become
the default session of the current thread. To define a specific session the 
default of the current thread the :SetDefault() method must be executed. 
The following code illustrates this.

```
01: // create sessions and connect to servers
02: oSession1 := DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\VOL1")
03: oSession2 := DacSession():New("DBE=ADSDBE;SERVER=\\CANADA\VOL1")
04:
05: // now create a new table using server ALASKA01
06: oSession1:SetDefault()
07: DbCreate("TheBear",aStruct,"ADSDBE")
08:
09: // open a table with the CANADA server
10: oSession2:SetDefault()
11: DbUseArea(.T.,"ADSDBE", "Citizen")
```
The implicit session usage of DbUseArea() and DbCreate() provides certain
benefits when having just a single connection to a server and using only the ADS
DatabaseEngine. Whenever different DatabaseEngines are used, the DBE should 
be specified in order to avoid any dependency from the current default 
DatabaseEngine.

**Explicit session context for DbUseArea() and DbCreate()**

The following code shows how the second parameter of DbUseArea() or the 
third parameter at DbCreate() can be used to specify the session context 
for the operation. *<oSession>* optionally specifies the session context 
for the operation. *<oSession>* must be a object of DacSession() or any 
derived class. If *<oSession>* is not specified the current session of the 
current thread is used. More information about this topic can be found in 
the Xbase++ reference documentation.

```
01: // create sessions and connect to servers
02: oSession1 := DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\VOL1")
03: oSession2 := DacSession():New("DBE=ADSDBE;SERVER=\\KANADA\VOL1")
04:
05: // now create a new table using server ALASKA01
06: DbCreate("TheBear",aStruct,oSession1)
07:
08: // open a table with the KANADA server
09: DbUseArea(.T., oSession2 , "Citizen")
```
The benefit of using the *<oSession>* parameter for DbUseArea() and DbCreate()
is that there is no need to switch the context on various Session
objects. Passing the session object to the function clearly defines
the context in which the operation has to be executed. In addition there is no
need to specify the DatabaseEngine (DBE) explicitly. As the Session knows 
already the DatabaseEngine and therefore defines the DatabaseEngine
and the session context for the DbUseArea() or DbCreate() operation.

---

### Selecting file formats
The ADS Server handles Clipper compatible and FoxPro 
compatible file formats (DBT, NTX versus FPT, CDX files) and when using ADS Server
Version 6.xx or higher the properitary ADT file format. However when using
the later, it must be considered that the resulting files can not be
accessed using other xBase tools. Import of data into excel-sheet or query
of data from within reporting tools will neither be possible using the 
ADT file format.

The desired file format can be selected by configuring the ADSDBE as 
outlined below. After configuring the ADSDBE_TBL_MODE all following
DbCreate() operations create files according to the configured file format.
Opening a table or index file requires that the file to be opened conforms
with the configured file format. If this is not the case an open error is
generated.
Check the section about Configuration of the ADSDBE for details about ADSDBE configuration parameters.

1. DBFNTX configuration

```
01 DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_NTX )
02 DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_NTX )
```
2. DBFCDX configuration

```
01 DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_CDX )
02 DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_CDX )
```
3. ADT/ADI configuration

```
01 DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_ADT )
02 DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_ADT )
```
**Autosensing file formats**

The Advantage database server is not able to automatically detect
the file type when performing USE/DbUseArea() operations. However 
when being connected to a Database Dictionary the information stored
in the dictionary is used by the ADS Server to decide which file format 
is needed to open the table. The following code shows how this can be 
achieved.

```
01 // load database engine and make it the default one
02 DbeLoad("ADSDBE")
03 DbeSetDefault("ADSDBE")
04
05 // configure the DBE to use the dictionary for file format specification
06 DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_DATABASE )
07 DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_DATABASE )
08
09 // connect to a dictionary namend ProductGroup
10 oSession := DacSession():New("DBE=ADSDBE;SERVER=\\ALASKA01\ProductGroup")
11
12 // all future DbUseArea() or DbCreate() functions now use the
13 // the information from the dictionary to decide which file format
14 // must be used to open / create the table.
```

---

### Special ADT table format considerations
**ADT,ADI and ADM format considerations**

The new ADT table format is an Advantage properitary file format and
is only usable by applications accessing data through the Advantage
database server. The Advantage proprietary file format cannot be read 
by any other application/driver supporting Xbase file formats. The 
Advantage proprietary format consists of ADT tables, ADI index files, 
and ADM memo file.

In the following the major incompatibilites and differences to 
standard Xbase tables are outlined.

**New datatypes, select carefully**

ADT tables support a whole new range of datatypes, proper datatype selection
and planning is necessary to avoid migration problems. Data types such as
Numeric and ShortDate/CompactDate are not available in ADT.

Special care must be taken into account when migrating financial 
applications or other applications relying on proper rounding if performing
arithmetic operations. With standard Xbase tables the NUMERIC data type is
an exact numeric which means with each arithmetic opertions the value is
rounded to the amount of decimals specified in the table structure. With ADT tables
float and double datatypes are approximate numerics, which means no rounding
takes place and rounding errors occur.

ADT tables do not support the NUMERIC datatype but double and float instead,
therefore rounding errors occur if arithmetic operations are based on fields. However
NUMERIC datatypes with a decimal of 4 can be migrated to the ADT Money datatype
which behaves exactly such as an exact numeric type does. All other NUMERIC
datatypes have to be migrated to Double, Float, Integer or ShortInt depending
on their range of values. In addition, existing source code must be reviewed
and proper rounding must be added to the code.

**DbDelete() can not be recalled**

With ADT tables a DbDelete() operation logically removes the record
from the table. Deleted records cannot be "un-deleted" or "recalled".
Navigation on a deleted record is possible using DbGoto(), however
an attempt to lock or write to the record fails with an runtime error.

Special consideration should be taken to the fact that each DbDelete()
operations decrements the RecCount() of the table. Because LastRec()
is not direct supported by the ADS server traditional coding patters
depending on LastRec()+1 are not possible. In addition, due to the
Client/Server character in general the use of LastRec() to determine
the highest record number used is invalid if the table is used shared.

ADT is ANSI only

The ADT table format supports ANSI data only. Unfortunately the Advantage Database 
Server does not provide an fixed size binary datatype. Therefore it is not possible
with ADT tables to store OEM data. If OEM data is stored data scambling/loss may
occur.

**Note:**Alaska Software strongly advise the developer to use SET CHARSET TO ANSI
in all new projects. OEM charactersets are legacy and supported by
Xbase++ only due to its Clipper compatibility.

**Default value of ADT field is NULL**

With ADT tables the default value of any field is NULL/NIL. This is a major
difference to standard Xbase tables which use as a default value the empty
value correspondig to the data type of the field. Therefore existing source 
code has to be reviewed and adapted to deal properly with NULL/NIL values.

If ADT tables in conjunction with an Advantage Data dictionary are used one
can workaround that behaviour by properly setting up default values for each
field or by explicit disabling NULL/NIL values for that field.

If free ADT tables are used, the SET NULLVALUE OFF setting of Xbase++ 1.9
and higher can be used to force the Xbase++ runtime to create a proper
empty value if a field has a NULL/NIL value.

**Empty date is not supported**

With ADT tables it is not possible to store a empty date value. An empty
date is represented by NULL/NIL when ADT tables are used.

**Index and Filter versus SQL expression**

By design Index and Filter expressions use a different expression engine 
than the SQL engine. As a consequence various ADS functions are only 
support by the SQL expression engine. This should be considered when
forming Filter/Index expression or if using SQL statements such as
Select.

---

### Local versus remote index files
**Local versus remote index files**

Although the ADSDBE has a built-in order component for index handling 
the ADS, it can be combined with another Xbase++ order DBE, such as the
NTXDBE or CDXDBE. This is acomplished with the *DbeBuild()* function 
which creates a compound DBE that uses the data component of the ADSDBE and
an additional order component, the NTXDBE, for example:

```
    DbeLoad ( "ADSDBE" )
    DbeLoad ( "NTXDBE" )
    DbeBuild( "ADSNTX", "ADSDBE", "NTXDBE", ,"ADSDBE" )

    oSession := DacSession():new( "DBE=ADSNTX;SERVER=\\ALASKA\VOL1" )

    USE F:\DATA\Customer EXCLUSIVE VIA "ADSNTX"
    INDEX ON Upper( Lastname+Firstname ) TAG Name TO C:\LOCAL\Cust
```
The result of this code would be that the Customer database file is
managed by the ADS on the server (F: drive), while the index file
is created on a local drive of the client station (C: drive).

**Note:** This technique should be considered when index files are created 
temporarily over the course of database queries. Dramatic performance gains can 
be expected in this case, since the server is free up from a lot of computational 
work plus no additional network overhead is needed to perform client/server operations.

---

### Error handling when data-operations are performed on the server
**Generic Error handling**

If an error occurs on the Advantage Database Server,
error code and descriptive text can be obtained by the Xbase++ application
with two methods of the DacSession object. The Xbase++ runtime is no longer 
able to know all the details about the error, as the error occured on 
the server and not on the client side. Whenever such an error
occured, the session object which is maintaining the connection
to the server can be used to query more detailed information.

```
    nErrorCode := oSession:getLastError()
    cErrorMsg  := oSession:getLastMessage()
```
**Tip:**

The function DbSession() can be used to retrieve the session of the
current workarea. This session is in most cases the one which is related
to a runtime error occured. Therefore this session object can be used
to query the server for further error information. More information
about DbSession() can be found in the Xbase++ reference documentation.

**Rule and data-integration violations**

When using field level validation rules or referential integrity error 
management starts becoming an integral part of the code. All data manipulation 
operations, such as DbAppend(), DbDeleted() or REPLACE have a good chance to 
violate any of the rules which are setup on behalf of the database server. Whenever a 
client application violates a field level validation rule or referential integrity 
constraint the ADS DatabaseEngines gets an error from the Advantage Database Server 
and therefore raises a runtime error.

Due to this behaviour it is important and necessary to write all data 
manipulation code in such a way that the code is embedded into a begin/end sequence
context. This way the error from the Server can be caught, and the
Xbase++ application can react accordingly. The following code illustrates this
pattern.

```
01:FUNCTION MyUpdate()
02:  LOCAL oError
03:  LOCAL oSession
04:  LOCAL cbOldError
05:
06:  // save old error block and have the update operation
07:  // embedded into a sequence block to catch the error
08:  //
09:  cbOldError := ErrorBlock({|e|Break(e)})
10:  BEGIN SEQUENCE
11:
12:    // perform the record lock, update the fields, however
13:    // field AGE has a validation rule AGE>0 which is clearly
14:    // violated with our attempt to assign -15 to the AGE field var.
15:    //
16:    IF(!DbRLock())
17:      RETURN("no update possible, record alread locked by other user")
18:    ENDIF
19:    FIELD->NAME := "Mascot, the bear"
20:    FIELD->AGE  := -15
21:    DbRUnlock()
22:
23:  // the recover part is only executed in case one of the previous
24:  // operations raise a runtime error. Such a runtime error can be
25:  // initiated by the Advantage Server in case a field level validation
26:  // rule was violated.
27:  //
28:  RECOVER USING oE
29:    // first restore the original errorblock otherwise following
30:    // runtime errors would shutdown the process with an error in
31:    // the error-handling message.
32:    //
33:    ErrorBlock(cbOldError)
34:
35:    // retrieve the session object in which context the operation
36:    // has been performed. This way we do not have to pass the
37:    // session object through all functions performing operations
38:    // against the database server
39:    //
40:    oSession := DbSession()
41
42:    // check for error on behalf of the server, if so return the
43:    // descriptive error text to the caller
44:    //
45:    IF(oSession:GetLastErrror!=0)
46:      cErrMsg :=  oSession:GetLastMessage()
47:    ENDIF
48:
49:    // perform a rollback for all FIELD values to ensure the
50:    // original content is available again
51:    //
52:    DbRRollback()
53:
54:    // return descriptive error text to the caller
55:    RETURN(cErrMsg)
56:  END SEQUENCE
57:
58:  // do not forget to restore the errorblock in case of success
59:  //
60:  ErrorBlock(cbOldError)
```

---

### Transaction processing
When an Xbase++ application accesses database files via the ADSDBE, it can
take advantage of the transaction processing system (TPS) implemented in
the ADS. The term "transaction" describes a series of insert, update or
delete operations that must be applied to multiple records by the database
server. This can affect one or more database files. To ensure the data
integrity, however, the database server must guarantee that either all
records participating in a transaction are updated or none of them. In
addition the application must be able to detect whether or not a transaction 
was interrupted due to a file server break down. A technical defect can 
lead to the situation where a transaction is only half complete
which, in turn, can affect the data integrity of an entire database. The
ADS can cope with such a situation by "undoing" incomplete transactions
(roll back), thus leaving a database in its pre-transactional state.

The ADS transaction processing system assures a high level of data integrity
and can be used in an Xbase++ application by a DacSession object. The basic 
steps are as follows:

```
    oSession := DacSession():new( "DBE=ADSDBE;SERVER=\\ALASKA\VOL1" )

    USE \\ALASKA\VOL1\DATA\FileA NEW
    USE \\ALASKA\VOL1\DATA\FileB NEW

    SELECT FileA
    Rlock()
    SELECT FileB
    RLock()

    oSession:beginTransaction()

    REPLACE FileA->FIELD_A WITH "AAA"
    REPLACE FileB->FIELD_B WITH "BBB"

    oSession:commitTransaction()

    FileA->( DbUnlock() )
    FileB->( DbUnlock() )
```
The ADS TPS requires records participating in a transaction to be locked
prior to opening the transaction context. When a client has obtained
the record locks, the method *:beginTransaction()* of the DacSession
object is executed which marks the begin of the transaction. All
consecutive insert, update and delete operations (APPEND, REPLACE and DELETE
commands) are going to be considered as being part of the transaction. Within the
transaction context, the requested changes are "recorded" by the ADS and
applied to the database files when the transaction context is closed with
*:commitTransaction()*. Only this way, the changes become visible to other
client stations.

**Note:** When using transactions, concurrent access to table and/or index files 
by-passing the ADS server is not allowed. Doing so will lead to data and/or index
corruption. If the ADS TPS is used, common data can only shared via the ADS server.

---

### Configuration of the ADSDBE
The Xbase++ function *DbeInfo()* is used to retrieve and/or configure
the current DatabaseEngine set with *DbeSetDefault()*. For example, the
file extension for database files can be specified, or the operating mode
for record locks can be set. The following table gives an overview of the
#define constants that can be passed to the function DbeInfo() for the 
ADSDBE:

| Constants for DbeInfo() with the ADSDBE |  |  |  |  |
|---|---|---|---|---|
| Constant | *) | Value | Data type | Description |
| *) ro=READONLY , rw=READ/WRITEABLE |  |  |  |  |
| ADSDBE_TBL_MODE | rw |  |  | Switches between Clipper and |
|  |  |  |  | FoxPro compatible file formats |
| ADSDBE_INDEX_EXT | rw | NTX | C | Extension for index files |
| ADSDBE_MEMOFILE_EXT | ro | DBT | C | Extension for memo files |
| ADSDBE_MEMOBLOCKSIZE | rw | 512 | N | Block size for memo fields |
| ADSDBE_LOCK_MODE | rw |  | N | Selects compatible or ADS |
|  |  |  | N | specific mode for record locks |
| ADSDBE_RIGHTS_MODE | rw |  | N | Defines if user rights defined |
|  |  |  |  | for network are used for file access |
| ADSDBE_PASSWORD | rw |  |  | Defines encryption password |
| ADSDBE_FREETABLE | rw | .F. | L | Enforce DbUseArea() to treat |
|  |  |  |  | the table as free |
| ADSDBE_TABLENAME_IS_ALIAS | rw | .F. | L | Use Tablename as alias |
| ADSDBE_DELETEOBJECT | rw | .F. | L | Delete dictionary object on disk |
| ADSDBE_DICTIONARY_DATA | rw | .T. | L | Load dictionary meta data |

In its default configuration, the ADSDBE uses Clipper compatible file formats
for memo (DBT) and index (NTX) files, compatible record locking schemes and
checks file access rights defined for a user on the file server. These
default settings can be overridden using *DbeInfo()*.

**ADSDBE_TBL_MODE**

There are two constants defined in ADSDBE.CH that allow for selecting the
file formats used by the ADS:

```
   A) DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_NTX )
      DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_NTX )

   B) DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_CDX )
      DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_CDX )

   C) DbeInfo( COMPONENT_DATA , ADSDBE_TBL_MODE, ADSDBE_ADT )
      DbeInfo( COMPONENT_ORDER, ADSDBE_TBL_MODE, ADSDBE_ADT )
```
The first (variant A) is the default setting and selects the Clipper
compatible file formats for index (NTX) and memo (DBT) files. This complies
with the file specifications for the Xbase++ Database Engines DBFDBE and
NTXDBE.

The second (variant B) selects FoxPro compatible file formats. The ADS
uses CDX index files and FPT memo files in this case. They are compliant
with the file specifications for the CDXDBE and FOXDBE of Xbase++.

The third (variant C) selects Advantage properitary file formats. The ADS
uses ADI index files and ADM memo files in this case. For more information
please be referred to the Advantage Database Server documentation.

**ADSDBE_INDEX_EXT**

This constant allows for defining the extension for the index files created
by the ADS:

```
   DbeInfo( COMPONENT_ORDER, ADSDBE_INDEX_EXT, "IND" )
```
Note that the first parameter passed to *DbeInfo()* must be the
constant COMPONENT_ORDER when redefining the extension of the files
managed by the order component of the ADSDBE.

**ADSDBE_MEMOFILE_EXT**

The extension for memo files cannot be changed, but only retrieved:

```
   cExtension := DbeInfo( COMPONENT_DATA, ADSDBE_MEMOFILE_EXT )
```
**ADSDBE_MEMOBLOCKSIZE**

The size for a single block in a memo file can only be changed for FPT
memo files in the range between 33 and 1024 bytes. The default is 64
bytes. For DBT memo files, the block size is always 512 bytes.

```
   DbeInfo( COMPONENT_DATA, ADSDBE_TBL_MODE, ADSDBE_CDX )
   DbeInfo( COMPONENT_DATA, ADSDBE_MEMOBLOCKSIZE, 128 )
```
This example sets the memo block size for FPT files to 128 bytes.

**ADSDBE_LOCK_MODE**

There are two modes for file and record locking: a compatible
mode allows for concurrent locking of files by ADS and non-ADS applications,
and an ADS proprietary locking mode that requires files to be accessed only
by ADS applications:

```
   DbeInfo( COMPONENT_DATA, ADSDBE_LOCK_MODE, ADSDBE_COMPATIBLE_LOCKING  )
   DbeInfo( COMPONENT_DATA, ADSDBE_LOCK_MODE, ADSDBE_PROPRIETARY_LOCKING )
```
**ADSDBE_RIGHTS_MODE**

The ADS supports two modes for file access: checking the access rights
defined for a user on the server, or using "hidden" files that can only
be accessed by the ADS.

```
   DbeInfo( COMPONENT_DATA, ADSDBE_RIGHTS_MODE, ADSDBE_CHECKRIGHTS  )
   DbeInfo( COMPONENT_DATA, ADSDBE_RIGHTS_MODE, ADSDBE_IGNORERIGHTS )
```
In the "check rights" mode, sufficient file access rights must be defined
for a user on the server. When the ADS proprietary "ignore rights" mode
is selected, an application can access files only via the ADS.

**ADSDBE_PASSWORD**

The ADS allows for data encryption using a password. The password can be
defined as follows:

```
   DbeInfo( COMPONENT_DATA, ADSDBE_PASSWORD, "KLINGON" )
```
**ADSDBE_FREETABLE**

Depending on the connection type, the Advantage Database Server treats
DbUseArea() operations differently. If the connection was made to a
dictionary, DbUseArea() can only open tables which are part of that
dictionary. If one wants to open DBF Tables which are not part
of a dictionary - so called free tables - a runtime errors occurs. 
To force the DbUseArea() operation to open a free table and not use the
dictionary, free-table access must be enabled as follows:

```
   DbeInfo( COMPONENT_DATA, ADSDBE_FREETABLE, .T. )
```
**Note:** In case your application depends largely on dictionary bound
and free tables it makes sense to establish two different connections. One
connection is to the dictionary and the other connection is to the share of
the ADS server. Using the DacSession object as the 2.nd parameter when
performing a DbUseArea() operation allows opening bound and free tables
without any need to reconfigure the freetable behaviour of the ADS server.

**ADSDBE_TABLENAME_IS_ALIAS**

By default the ADS DatabaseEngine forwards any specified alias-name to
the database-server. However the Advantage Database Server supports alias-names
only up to a length of 10 characters. Whenever the filename is
larger than 10 characters and no alias-name was specified the ADS Server 
calculates the alias-name out of the filename which in turn results in a 
alias-name longer than 10 characters. To ensure that Xbase++ does not 
specify the alias-name whether explicitly nor implicitly the ADSDBE_TABLENAME_IS_ALIAS 
can be set to .T. which forces the DatabaseEngine to ignore any alias-settings 
and strictly uses the alias-names as calculated by the Advantage Database Server.

**ADSDBE_DELETEOBJECT**

This constant allows to define the behaviour of the ADS server if data objects
are removed from the dictionary. If ADSDBE_DELETEOBJECT is .T. the ADS 
server automatically removes the file related to an object stored in the 
dictionary. For example, removal of an index/order from the dictionary 
leads to a phyiscal deletion of the associated file or tag. By default 
ADSDBE_DELETEOBJECT is .F., which ensures that a index file, if removed 
from the dictionary, is still existing on the hardisk and 
can be manually opened using SET INDEX TO or OrdListAdd().

**ADSDBE_DICTIONARY_DATA**

This constant allows to define the behaviour of the ADS DatabaseEngine when
opening tables. By default (.T.), the ADSDBE loads field-related 
metadata from the dictionary so the client application is aware of default
values, validation rules, null-value behaviour and other details. However,
querying this information from the ADS Dictionary is very time-consuming
and may lead to performance problems in WAN environments, or when having
tables with hundreds of fields. To increase the performance of table-use 
operations in the previous scenarios, the ADSDBE_DICTIONARY_DATA setting 
can be used to disable dictionary data retrieval.

---

### ADSDBE and DbInfo()
The Xbase++ functions DbInfo() can be used to obtain information 
about a workarea provided a table is open. When a table is 
opened with the ADSDBE, information specific to this table can 
be retrieved by passing #define constants listed in ADSDBE.CH to DbInfo().

| Constants for DbInfo() with the ADSDBE |  |  |  |  |
|---|---|---|---|---|
| Constant | *) | Value | Data type | Description |
| *) ro=READONLY, rw=READ/WRITEABLE |  |  |  |  |
| ADSDBO_MEMOBLOCKSIZE | ro | numeric | N | Size of one block of a |
|  |  |  |  | memo field |
| ADSDBO_LOCALFILTER | ro | .T.\|.F. | L | Indicates if a filter expression |
|  |  |  |  | is evaluated locally (.T.) |
|  |  |  |  | or by the ADS (.F.) |
| ADSDBO_TABLE_HANDLE | ro | numeric | N | ADS server handle of table |
| ADSDBO_REFRESHRECORD | rw | .T.\|.F. | L | reload record with each navigation |
| ADSDBO_READAHEAD | rw | numeric | N | # of records to be preloaded |
| ADSDBO_DELETEOBJECT | rw | .T.\|.F. | L | Delete dictionary object on disk |

| Constants for OrdInfo() with the ADSDBE |  |  |  |  |
|---|---|---|---|---|
| Constant | *) | Value | Data type | Description |
| *) ro=READONLY |  |  |  |  |
| ADSORD_INDEX_HANDLE | ro | numeric | N | ADS server handle of index |

**ADSDBO_LOCALFILTER**

If a filter expression is active in a workarea that cannot be evaluated
by the Advantage Database Server, it will be evaluated locally on the client
machine by the ADSDBE. This situation can be queried by passing
ADSDBO_LOCALFILTER to DbInfo().

ADSDBO_TABLE_HANDLE

Using the constant ADSDBO_TABLE_HANDLE with DbInfo() returns the ACE32 API
handle of the current workarea. The handle returned can be used in calls to the ACE32 
Client Engine API. The handle returned is corresponding to the following API declarations
*ADSHANDLE hTable* and *ADSHANDLE hObj*.

**ADSORD_INDEX_HANDLE**

Using the constant ADSORD_INDEX_HANDLE with OrdInfo() returns the ACE32 API
handle of the leading order in the current workarea. The handle returned can 
be used in calls to the ACE32 Client Engine API. The handle returned is 
corresponding to the following API declaration *ADSHANDLE hIndex*.

**ADSDBO_REFRESHRECORD**

By default the ADSDBE loads each record explicit from the ADS Server 
when navigation is performed. This ensures highest level of data integrity and
conforms with the behaviour of other Xbase++ DatabaseEngines. In situations
where data integrity is of lower priority, such as it is the case when
running queries, setting ADSDBO_REFRESHRECORD to .F. can increase
performance and reduce network traffic. An explicit reload of the current
record can be achieved via a DbSkip(0) or SKIP 0 operation.

**ADSDBO_READAHEAD**

Using the ADSDBO_READAHEAD constant, one can define the number of records
to read ahead into client cache on skip operations. The default value is 1, 
effectively disabling read ahead cashing but ensuring highest data integrity
between client and server. To increase performance in skip operations, 
ADSDBO_READAHEAD should be set to a value larger than 1. The optimium amount 
of records to be read ahead can be calculated by dividing the network packet 
size by the record size. The resulting number reflects the amount of records 
which can be transfered to the client with a single request/reply packet 
transfer between client and server. Setting ADSDBO_READAHEAD to a value 
larger than 1 automatically sets ADSDBO_REFRESHRECORD to .F., setting 
ADSDBO_READAHEAD to 1 implicit sets ADSDBO_REFRESHRECORD to .T.. A DbSkip(0) or
SKIP 0 operation purges the clients read ahead cache and forces a reload of
the current record.

**ADSDBO_DELETEOBJECT**

The constant ADSDBO_DELETEOBJECT inherits its setting from the constant
ADSDBE_DELETEOBJECT. The default value is .F.. For a complete explanation 
see Configuration of the ADSDBE

---

### DacSession connection parameters
Establishing a session to the Advantage Database Server requires a properly
setup connection string. For a generic discussion about connection strings
and the DacSession() class see the Xbase++ Reference documentation. For connection
string examples see Different methods to connect to the server. The table
below lists the generic connection parameters supported by the ADSDBE:

| Standard name/value pairs in a connection string supported by the ADSDBE |  |
|---|---|
| Name | Value description |
| *) must be DBE=ADSDBE |  |
| DBE *) | The database engine for accessing the remote data source |
| SERVER | The server name where the data source resides |
| UID | The user ID required for login |
| PWD | The password required for login |

The ADSDBE introduces an additional set of connection attributes such as Server types
and Server options. Server types are used to control the types of Advantage Database 
Servers to which the ADSDBE can connect. Server options are used to specify options when
connecting to an Advantage Database Server.

| Advantage Server type |  |
|---|---|
| Attribute | Description |
| ADS_REMOTE_SERVER | Advantage Database Server |
| ADS_AIS_SERVER | Advantage Internet Server |
| ADS_LOCAL_SERVER | Advantage Local Server |

The Advantage Server type setting changes the default Advantage server type to 
which the ADSDBE will try to connect. If a connection to an Advantage Server 
over the internet via IP/Port is made the ADS_AIS_SERVER type must be specified. 
The default server type used by the ADSDBE is ADS_REMOTE_SERVER. More than one 
server types can be specified in a connection string, each of seperated by a 
semicolon. Using a connection string as below establishes a connection to the 
local-server on the \\alaska01\data share, even if a Advantage Server is present.

```
01: cConnStr := "SERVER=\\alaska01\data;ADS_LOCAL_SERVER;UID=demo;PWD=demo"
02: oS       := DacSession():New("DBE=ADSDBE;"+cConnStr)
```
| Server options |  |
|---|---|
| Attribute | Description |
| ADS_INC_USERCOUNT | Each connection counts as user |
| ADS_STORED_PROC_CONN | Required when implementing stored procedures |
| ADS_COMPRESS_ALWAYS | Compress all data communication |
| ADS_COMPRESS_NEVER | No compression |
| ADS_COMPRESS_INTERNET | Compress only if connection type is ADS_AIS_SERVER |

**ADS_INC_USERCOUNT**

Naturally, if the same workstation connects multiple times to the server 
the user count is only incremented once while the connection count is incremented 
with each connection established. If the ADS_INC_USERCOUNT option is used, the user 
count on the Advantage Database Server will be incremented with each connection
established. This options must be used when developing middleware applications
accessing the Advantage Database Server to conform with the server license 
agreement.

**ADS_STORED_PROC_CONN**

Used to avoid the increase of the user count on the server. If implementing
a stored procedure this option must be used. Otherwise execution of a
stored procedure would increment the user count.

**ADS_COMPRESS_ALWAYS**

If this option is specified, then all data communications between the client 
and server will be compressed.

**ADS_COMPRESS_NEVER**

If this option is specified, then compression will not be used for 
communications between the client and server.

**ADS_COMPRESS_INTERNET**

If this option is specified, then all data communications for ADS_AIS_SERVER 
connections will be compressed. The sample code below establishes a connection
to an ADS server over the internet and ensures that data communication is compressed
for performance reason.

```
01: cConnStr := "SERVER=\\ads001.alaska-software.com\data:6262;"
02: cConnStr += "ADS_AIS_SERVER;ADS_COMPRESS_INTERNET;UID=demo;PWD=demo"
03: oS       := DacSession():New("DBE=ADSDBE;"+cConnStr)
```

---

### Inquiring information about the ADS
The *:setProperty()* method of the DacSession class allows for retrieving
and/or setting properties of the server. The Advantage Database Server, however,
has only properties that are read-only and cannot be changed by a client
application. To retrieve server properties, #define constants contained in
the ADSDBE.CH file must be passed to *oDacSession:setProperty()*. The
DacSession object forwards a defined value to the server and the method
returns the server response.
The constants listed in the following table are available to inquire
server properties:

| Constants for oDacSession:setProperty() |  |
|---|---|
| Constant | Return value of method |
| ADSDBE_SERVER_TYPE | Numeric value equivalent with a #define constant. |
|  | It indicates the type of the ADS in use: |
|  | - ADSDBE_NETWARE |
|  | - ADSDBE_NT |
|  | - ADSDBE_LOCAL |
|  | - ADSDBE_WIN9X |
|  | - ADSDBE_NETWARE5 |
|  | - ADSDBE_LINUX |
| ADSDBE_SERVER_VERSION | Character string indicating the ADS version |
| ADSDBE_ANSI_LANG | Character string describing the fixed ANSI |
|  | character set of your ADS Server installation. |
| ADSDBE_OEM_LANG | Character string describing the fixed OEM |
|  | character set of your ADS Server installation. |

**Note:** The ADS DatabaseEngine establishes a management connection to the
ADS server to retreive the information listed above. However in case of internet/port
connections (ADS_AIS_SERVER), management connections are not supported by the ADS
server, consequently the information above is not available in such cases.

---

### Query field properties
When connecting to the Advantage Database Server and using a dictionary connection 
extended attributes such as field description and validation rules are available. The
table below lists the DAC constants supported by the ADSDBE.

Access to the extended attributes is provided through the :setProperty() method of
the DacField() class.

| DacField() extended properties |  |  |
|---|---|---|
| Constant | *) | Description |
| *) ro = read only, rw = read write |  |  |
| DAC_FIELD_NULLABLE | ro | if .T. field is nullable |
| DAC_FIELD_READONLY | ro | if .T. field is read only |
| DAC_FIELD_DEFAULT | ro | default value for append operation |
| DAC_FIELD_DESCRIPTION | ro | descriptive text for field |
| DAC_FIELD_RULE | ro | validation rule |
| DAC_FIELD_RULEMESSAGE | ro | message if validation rule is violated |

**DAC_FIELD_NULLABLE**

If .T. field can be nullable, NIL can be assigned and NIL is a valid "value" of the
database field. Note that ADT tables always default to DAC_FIELD_NULLABLE = .T.

**DAC_FIELD_READONLY**

If .T. the database field can only read. An attempt to write to the field
will raise an runtime error. If.F. read and write operation with the database 
field are allowed. Note that fields of type AUTOINC are always readonly.

**DAC_FIELD_DEFAULT**

If specified this is the default value of the database field at append or
insert operations.

**DAC_FIELD_DESCRIPTION**

Holds a descriptive text for the specific database field.

**DAC_FIELD_RULE**

The Advantage Database Server supports validation rules for fields. Using the
Advantage Dictionary one can specify a maximum and minimum value for a specific
database field. The ADSDBE automatically creates a valid Xbase++ expression
to be used by the client application. If for example your table CUSTOMER has an
AGE field of type numeric and the dictionary has stored a min value of 1 and a 
max value of 120 the validation rule returned is "FIELD->AGE >=1 .AND. FIELD->AGE <= 120".
The rule expression returned can be used by the client application to perform 
input validation on the client side instead of relaying on the validation
mechanism of the Advantage Database Server.

**Note:**It is considered a good practice to perform input validation as soon
as the user enters data, instead of relying on the server side validation
which happens only when a commit operation takes place.

**DAC_FIELD_RULEMESSAGE**

This is the message the application can show to the user if the validation
rule is violated.

The following sample code illustrates how DacField() objects can be retrieved and
this way access to the extended attributes provided by the Advantage Data Dictionary
can be achieved.

```
01: #include "dac.ch"
02: #include "adsdbe.ch"
03:
04: #pragma library("adac20b.lib")
05:
06: PROCEDURE MAIN
07:
08: // establish a dictionary connection to the the SALES database
09: //
10: oSession := DacSession():New("DBE=ADSDBE";SERVER=\\alaska01\somewhere\sales.add")
11:
12: // open tables
13: //
14: USE Customer VIA oSession
15: USE Orders VIA oSession
16:
17: // assuming the customer table has an AGE field
18: // the DacField object can be retrieved as following:
19: //
20: oAge := DacField():QueryObject("CUSTOMER->AGE")
21:
22: // assuming customer has a ZIP Code field the DacField
23: // object can be retrieved through the dataset reflecting
24: // the workarea.
25: //
26: oCustomer := DacSDataset():QueryObject("CUSTOMER")
27: oZip      := oCustomer:QueryField("ZIPCODE")
28:
29: // access to extended field attributes is provided through
30: // the :setProperty() method of the object
31: //
32: ? "Description:", oAge:setProperty(DAC_FIELD_DESCRIPTION)
33: ? "Rule       :", oAge:setProperty(DAC_FIELD_RULE)
34:
33: RETURN
```

---

## ADS Database Engine Commands
This is the reference for the commands that can be used with the Alaska ADS
database engine. Each command has a function opponent that is described in the
ADS functions reference.

---

## APPEND FROM
Appends records from a source table into the current workarea

```
APPEND FROM <cSourceTableName> [FOR <cForCondition>] [VIA <cDBE>]
```

#### Parameters

**<cSourceTableName>
**

*<cSourceTableName>* specifies the name of a table which should be imported into
the current workarea. It can be specified either as a literal file
name or a character expression in parentheses. If the file name is specified
without a file extension, the default extension predetermined by the ADSDBE
is used.

**Note:** if a path has been specified the path has to be visible from the ADS
server's point of view. The complete operation will be handled by the ADS server.

**<cForCondition>
**

*<cForCondition>* is an optional logical expression defining a condition. Only
records of the source table for which *<cForCondition>* returns the value .T.
(true) will be appended.

**<cDBE>
**

*<cDBE>* optionally specifies the database engine (DBE) used to manage the files in
the desired workarea. It is a character string containing the name of the DBE.
If *<cDBE>* is not specified, the DBE defined as the default with DbeSetDefault() is
used. If the option SDF or DELIMITED is specified, or *<cDBE>* does not refer to ADSDBE,
the Xbase++ native APPEND FROM implementation is used.

#### Description
The function appends the content of the specified table to the current selected
workarea. The source table has to exist.

The command APPEND FROM will be entirely processed on the ADS server.
This makes it necessary that both, source and target table, must be
ADS driven tables and the FOR condition must be executable by the ADS
server. If one of those preconditions can not be fulfilled, the APPEND FROM
command will be executed by the client (see \SOURCE\SYS\DBBULK.PRG). The
same applies if options like REST, WHILE or ALL as supported by Xbase++
are used. This is because the ADS server does not provide such a 
functionality. For more details about APPEND FROM see the Xbase++ Online
Documentation.

**Note:** The structure of both - the source and target table - must
be exactly identical or the append will fail and a runtime error will
be raised.

#### [Top]
```
   #include "ads.ch"
   #include "adsdbe.ch"

   // Load ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be loaded!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF !oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // open table on ADS server
      USE Test NEW SHARED

      // appends all records matching the FOR condition to
      // the current workarea.
      APPEND FROM MyBackup FOR Age < 20

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
COPY TO

#### File info

**Include file**

ADSDBE.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## COPY TO
Copies a table to another target table on ADS server.

```
COPY TO <cFilename> [FOR <cForCondition>] [VIA <cDBE>]
```

#### Parameters

**<cFilename>
**

*<cFilename>* specifies the name of the new file where the exported records are
written to. The name must contain the drive and path if they are necessary. It
can be specified either as a literal file name or a character expression in
parentheses. If the file name is specified without a file extension, the default
extension predetermined by the ADSDBE is used.

**Note:** the specified path has to be visible from the ADS servers point of
view. The complete operation will be handled by the ADS server.

**<cForCondition>
**

*<cForCondition>* is an optional logical expression. Only records for which
*<cForCondition>* returns the value .T. (true) are exported/copied from the
source file.

**<cDBE>
**

*<cDBE>* optionally specifies the database engine (DBE) used to manage the files in
the desired workarea. It is a character string containing the name of the DBE.
If *<cDBE>* is not specified, the DBE defined as the default with DbeSetDefault()is
used. If the option SDF or DELIMITED is specified, or *<cDBE>* does not refer to ADSDBE
the Xbase++ native COPY TO implementation is used.

#### Description
COPY TO allows to copy a table on the ADS server. This will be completely
handled and processed remotely which in turn reduces network traffic and
is less timeconsuming.

The command COPY TO will be entirely processed on the ADS server.
This makes it necessary that both, source and target table, must be
ADS driven tables and the FOR condition can be executable on the ADS
server. If one of those preconditions can not be fulfilled the COPY TO
command will be executed on the client (see \SOURCE\SYS\DBBULK.PRG). The
same applies if options like REST, WHILE or ALL as supported by Xbase++
are used. This is because the ADS server does not provide such a 
functionality. For more details about COPY TO see the Xbase++ Online
Documentation.

**Note:** The COPY TO command does not respect any SCOPE setting
on the source table.

#### [Top]
```
   #include "ads.ch"
   #include "adsdbe.ch"

   // Load ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be loaded!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF !oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // open table on ADS server
      USE Test NEW SHARED

      // copies source table "Test" to "MyBackup"
      COPY TO MyBackup FOR Age > 34

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
APPEND FROM

#### File info

**Include file**

ADSDBE.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## SET AXS LOCKING
Set the ADS locking scheme.

```
SET AXS LOCKING on|OFF
```

#### Parameters

**
**

The parameter ON|OFF determines either to set the ADS
locking scheme to *ADSDBE_PROPRIETARY_LOCKING* (ON) or to
*ADSDBE_COMPATIBLE_LOCKING* (OFF).

#### Description
With this command, the proprietary locking scheme of the ADSDBE can be
turned ON or OFF. See the function AX_AXSLocking() for further details.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF !oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Activate compatible locking scheme
      SET AXS LOCKING OFF

      /*
       * Operations...
       */

      // Activate proprietary locking scheme.
      SET AXS LOCKING ON

      /*
       * Operations...
       */

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_AXSLocking()

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## SET PASSWORD TO
Sets the password used for data encryption/decryption.

```
SET PASSWORD TO [<cPassWord>]
```

#### Parameters

**<cPassword>
**

In *<cPassword>* the character string is stored which represents the chosen
password. Please note that the string may only be up to eight characters long
and that it will be handled case-sensitive. That means that "HOBBIT" will be
interpreted as a different password than "Hobbit".

Using the command without *cPassWord* will clear the password.

#### Description
To initiate encryption and decryption in the current workarea, this command should
be executed.

After the password has been successfully set, all new records appended or
updated will be encrypted as they are stored.

Please note that if a file has been encrypted without a prior usage of
*SET PASSWORD TO*, it also needs to be decrypted without a call of this function.
If no password has been set, eight ASCII 0's will be used for encryption and decryption.

To assure that the password is not easy accessible at runtime, it is stored in an
encrypted form in memory.

**Note:** If you accidentally decrypted a file with a wrong password, you have
to do the following to decrypt it properly:

1. Re-encrypt the table with the WRONG password. (Put it back to its former state.)

2. Set the CORRECT password.

3. Now decrypt the file with the CORRECT password.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF, set a password for this workarea and
      // encrypt the table.
      USE Test NEW EXCLUSIVE
      SET PASSWORD TO Hobbit

      IF AX_DBFEncrypt()
         ? "Encryption ok."
      ELSE
         ? "Encryption FAILED!"
      ENDIF

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFDecrypt()
 

AX_DBFEncrypt()
 

AX_IDType()
 

AX_TableType()
 

AX_SetPass()

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## SET RIGHTS CHECKING
Set the security method used to open or create files.

```
SET RIGHTS CHECKING ON|OFF
```

#### Parameters

**
**

The parameter ON|OFF determines wether to use the access
rights of the connected user (ON) or not (OFF). The default
setting is ON, what results in a usage of the connected user's rights.

#### Description
This command allows to enable or disable the usage of connected user's access
rights. By setting *ON*, the usage will be enabled, setting *OFF* forces
ADS Server to ignore the connected user's rights and use its own 
access rights instead to perform File I/O operations on the file server.

Note that changing this setting will only affect newly opened workareas.
Therefore it is possible to determine the method of security on a per-workarea
basis.

See the function AX_RightsCheck() for further details.

#### [Top]
```
   #include "ads.ch"

   // Load ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be loaded!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      SET RIGHTS CHECKING OFF   // Use access rights of ADS Server
      USE TEST1 NEW

      SET RIGHTS CHECKING ON    // Use access rights of connected user
      USE TEST2 NEW

      /*
       * Operations...
       */

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_RightsCheck()

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## ADS Database Engine Functions
This is the reference for the functions that can be used with the Alaska ADS
database engine. These functions implement some additional features of the
Alaska ADS database engine, which e.g. provide for an interface to the ADS
security functions or manipulation of the ADS locking scheme.

---

## AX_AXSLocking()
Query or set the ADS locking scheme.

```
AX_AXSLocking( [<lScheme>] ) --> lLockMode
```

#### Parameters

**<lScheme>
**

The optional parameter *<lScheme>* determines either to set the ADS
locking scheme to *ADSDBE_PROPRIETARY_LOCKING* ( .T. ) or to
*ADSDBE_COMPATIBLE_LOCKING* ( .F. ).

#### Return
This function returns whether the ADSDBE is set to proprietary locking ( .T. )
or compatible locking ( .F. ).

#### Description
If this function is called without a parameter, it returns whether the ADSDBE
is operating with a proprietary locking scheme ( .T. ) or with a compatible
locking scheme ( .F. ).

By passing a logical value to the function call, it is further possible to
set a new locking scheme for the ADSDBE. By passing *.T.* to the function,
the ADSDBE is instructed to use a proprietary locking scheme. Passing *.F.*
will result in a usage of the compatible locking scheme.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Determine the type of the locking scheme.
      IF AX_AXSLocking()
         ? "ADSDBE is using the proprietary locking scheme."
      ELSE
         ? "ADSDBE is using the compatible locking scheme."
      ENDIF

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
SET AXS LOCKING

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_DBFDecrypt()
Decryption of a previously encrypted table.

```
AX_DBFDecrypt() --> lSuccess
```

#### Return
This function returns the logical value .T. if the file is
successfully decrypted. It returns .F. if the decryption failed.
On a failure of the operation, the methods *:getLastError()* and
*:getLastMessage()* of the DacSession object can be used to obtain
information about the reason of the failure.

#### Description
The function *AX_DBFDecrypt()* will decrypt a table using the password
set with the *AX_SetPass()* function (or its command opponent).

After a successful completion of the decryption, the password value will be
cleared.

**Note:** a file must be opened in EXCLUSIVE mode for data decryption.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF, set a password for this workarea and
      // decrypt the table.
      USE Test NEW EXCLUSIVE
      AX_SetPass( "Hobbit" )

      IF AX_DBFDecrypt()
         ? "Decryption ok."
      ELSE
         ? "Decryption FAILED!"
      ENDIF

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFEncrypt()
 

AX_Decrypt()
 

AX_Encrypt()
 

AX_IDType()
 

AX_SetPass()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_DBFEncrypt()
Encryption of a table.

```
AX_DBFEncrypt() --> lSuccess
```

#### Return
This function returns the logical value .T. if the file is
successfully encrypted. It returns .F. if the encryption failed.
On a failure of the operation, the methods *:getLastError()* and
*:getLastMessage()* of the DacSession object can be used to obtain
information about the reason of the failure.

#### Description
The function *AX_DBFEncrypt()* will encrypt a table using the password
set with the *AX_SetPass()* function (or its command opponent).

**Note:** A file must be opened in EXCLUSIVE mode for data encryption.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF, set a password for this workarea and
      // encrypt the table.
      USE Test NEW EXCLUSIVE
      AX_SetPass( "Hobbit" )

      IF AX_DBFEncrypt()
         ? "Encryption ok."
      ELSE
         ? "Encryption FAILED!"
      ENDIF

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFDecrypt()
 

AX_Decrypt()
 

AX_Encrypt()
 

AX_IDType()
 

AX_SetPass()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_Decrypt()
Decryption of a previously encrypted string.

```
AX_Decrypt( <cString> [, <cPassword>] ) --> cDecrypted
```

#### Parameters

**<cString>
**

The parameter *<cString>* contains that string that is to be decrypted.

**<cPassword>
**

The optional parameter *<cPassword>* may contain the password to be
used for decryption. If the parameter is not used, the decryption is based
on the password set by a prior call of the *AX_SetPass()* function.

#### Return
This function returns the decrypted character string.

#### Description
The function *AX_Decrypt()* decrypts a string using the password
set with the *AX_SetPass()* function (or its command opponent). If the optional
parameter *<cPassword>* is used, the decryption is based upon the value
of this parameter.

If *<cString>* does not contain a character string, the value of *<cString>*
is returned unchanged.

#### [Top]
```
   PROCEDURE Main
      LOCAL cString, cPassword, cEncryt

      cString   := "The fall of Hyperion"          // String to be encrypted
      cPassWord := "Shrike"                        // Password
      cEncrypt  := AX_Encrypt( cString, cPassWord) // Encryption of string

      ? cEncrypt

      cString := AX_Decrypt( cEncrypt, cPassword ) // Decryption of string
      ? cString

      AX_SetPass( "Kassad" )              // Set password for workarea

      cEncrypt := AX_Encrypt( cString )   // Encrypt using workarea's password
      ? cEncrypt

      cString := AX_Decrypt( cEncrypt )   // Decrypt using workarea's password
      ? cString
   RETURN
```

#### See also
AX_DBFEncrypt()
 

AX_Encrypt()
 

AX_IDType()
 

AX_SetPass()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_Encrypt()
Encryption of a string.

```
AX_Encrypt( <cString> [, <cPassword>] ) --> cDecrypted
```

#### Parameters

**<cString>
**

The parameter *<cString>* contains that string to be encrypted.

**<cPassword>
**

The optional parameter *<cPassword>* may contain the password to be
used for encryption. If the parameter is omitted, the encryption is based
on the password set by a prior call of the *AX_SetPass()* function.

#### Return
This function returns the encrypted character string.

#### Description
The function *AX_Encrypt()* encrypts a string using the password
set with the *AX_SetPass()* function (or its command opponent). If the optional
parameter *<cPassword>* is used, the encryption is based on the value
of this parameter.

If *<cString>* does not contain a character string, the value of *<cString>*
is returned unchanged.

#### [Top]
```
   PROCEDURE Main
      LOCAL cString, cPassword, cEncryt

      cString   := "The fall of Hyperion"          // String to be encrypted
      cPassWord := "Shrike"                        // Password
      cEncrypt  := AX_Encrypt( cString, cPassWord) // Encryption of string

      ? cEncrypt

      cString := AX_Decrypt( cEncrypt, cPassword ) // Decryption of string
      ? cString

      AX_SetPass( "Kassad" )              // Set password for workarea

      cEncrypt := AX_Encrypt( cString )   // Encrypt using workarea's password
      ? cEncrypt

      cString := AX_Decrypt( cEncrypt )   // Decrypt using workarea's password
      ? cString
   RETURN
```

#### See also
AX_DBFEncrypt()
 

AX_Decrypt()
 

AX_IDType()
 

AX_SetPass()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_IDType()
Determine if the current record is encrypted.

```
AX_IDType() --> nType
```

#### Return
The return value corresponds to one of the following #define constants:

| Return values of AX_IDType() |  |
|---|---|
| Return | Description |
| ADS_NO_RECORD | No current record |
| ADS_STANDARD_RECORD | Standard record |
| ADS_ENCRYPTED_RECORD | Encrypted record |

#### Description
This function detects if the current record
is encrypted.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )
      LOCAL nCount, nType

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF, set a password for this workarea and
      // encrypt the table.
      USE Test NEW EXCLUSIVE
      AX_SetPass( "Hobbit" )

      IF AX_DBFEncrypt()
         ? "Encryption ok."
      ELSE
         ? "Encryption FAILED!"
      ENDIF

      // Now clear the password value.
      AX_SetPass("")

      // Append some more records.
      FOR nCount := 1 to 10
         DbAppend()
         Test->REMARK := "Simply a test."
      NEXT

      // Now go to the top of the database and check all records
      // for their status.
      DbGoTop()
      DO WHILE !eof()
         ? RecNo()

         nType := AX_IDType()
         DO CASE
            CASE nType == ADS_NO_RECORD
               ?? ": No record!"
            CASE nType == ADS_STANDARD_RECORD
               ?? ": Not encrypted."
            CASE nType == ADS_ENCRYPTED_RECORD
               ?? ": Encrypted."
         ENDCASE

         DbSkip()
      ENDDO

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFDecrypt()
 

AX_DBFEncrypt()
 

AX_Decrypt()
 

AX_Encrypt()
 

AX_SetPass()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_RightsCheck()
Query or set the security method used to open or create files.

```
AX_RightsCheck( [<lNewSetting>] ) --> lOldSetting
```

#### Parameters

**<lNewSetting>
**

The optional parameter *<lNewSetting>* determines wether to use the access
rights of the connected user (value .T.) or not (value .F.). The default
setting is *.T.*, what results in a usage of the connected user's rights.

#### Return
This function returns whether or not the ADSDBE is using the connected
user's access rights.

#### Description
If this function is called without a parameter, it returns whether the ADSDBE
is using the connected user's access rights ( .T. ) or not ( .F. ).

By passing a logical value to the function call, it is possible to
enable or disable the usage of connected user's access rights. Passing *.T.*,
the usage will be enabled, passing *.F.* forces ADS Server to ignore the
connected user's rights and use its own access rights instead to perform
File I/O operations on the file server.

Please note that changing this setting only affects newly opened workareas.
Therefore it is possible to determine the method of security on a per-workarea
basis.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      AX_RightsCheck( .F. )  // Use access rights of ADS Server
      USE TEST1 NEW

      AX_RightsCheck( .T. )  // Use access rights of connected user
      USE TEST2 NEW

      /*
       * Operations...
       */

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
SET RIGHTS CHECKING

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_SetPass()
Sets the password used for encryption/decryption operations.

```
AX_SetPass( <cPassword> ) --> lSuccess
```

#### Parameters

**<cPassword>
**

In *<cPassword>* the character string is stored which represents the chosen
password. Note that the string may only be up to eight characters long
and that it is case-sensitive. This means that "HOBBIT" is
interpreted as a different password than "Hobbit".

Passing an empty string ( "" ) to the function clears the password.

#### Return
The function returns a logical value indicating whether the password
is successfully set ( .T. ) or if the operation failed ( .F. ). A failed
operation causes an error code that can be retrieved via the
*:getLastError()* method of the DacSession object.

#### Description
To initiate encryption and decryption in the current workarea, a single call
to *AX_SetPass()* should be made.

After the password is successfully set, all new records appended or
updated are encrypted before are stored.

Note that if a file has been encrypted without a prior call to *AX_SetPass()*,
it also needs to be decrypted without a call of this function. If no password has
been set, eight ASCII 0's are used for encryption and decryption.

To assure that the password is not easy accessible at runtime, it is stored in an
encrypted form in memory.

**Note:** when a file is accidentally decrypted with a wrong password, the
following steps are required to decrypt it properly:

1. Re-encrypt the table with the WRONG password. (Put it back to its former state.)

2. Set the CORRECT password.

3. Now decrypt the file with the CORRECT password.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF, set a password for this workarea and
      // encrypt the table.
      USE Test NEW EXCLUSIVE
      AX_SetPass( "Hobbit" )

      IF AX_DBFEncrypt()
         ? "Encryption ok."
      ELSE
         ? "Encryption FAILED!"
      ENDIF

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFDecrypt()
 

AX_DBFEncrypt()
 

AX_Decrypt()
 

AX_Encrypt()
 

AX_IDType()
 

AX_TableType()
 

SET PASSWORD TO

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL

---

## AX_TableType()
Determine whether the current database file is encrypted.

```
AX_TableType() --> nType
```

#### Return
The return value corresponds to one of the following #define constants:

| Return values of AX_TableType() |  |
|---|---|
| Return | Description |
| ADS_NO_TABLE | No open database file |
| ADS_STANDARD_TABLE | Standard database file |
| ADS_ENCRYPTED_TABLE | Encrypted database file |

#### Description
The function detects if the current database file is encrypted.

#### [Top]
```
   #include "ads.ch"

   // Install ADSDBE as default database engine.
   PROCEDURE DbeSys
      IF !DbeLoad( "ADSDBE" )
         Alert( "ADSDBE could not be installed!" )
      ENDIF
      DbeSetDefault( "ADSDBE" )
   RETURN

   PROCEDURE Main
      // Connect to database server.
      LOCAL cConnect := "DBE=ADSDBE;SERVER=\\ALASKA\VOL1"
      LOCAL oSession := DacSession():new( cConnect )
      LOCAL nType

      IF .NOT. oSession:isConnected()
         Alert( "Connection to server could not be established!" )
         QUIT
      ENDIF

      // Open TEST.DBF and determine whether it is encrypted.
      USE Test NEW EXCLUSIVE

      nType := AX_TableType()
      DO CASE
         CASE nType == ADS_NO_TABLE
            ?? ": No database file in use!"
         CASE nType == ADS_STANDARD_TABLE
            ?? ": Not encrypted."
         CASE nType == ADS_ENCRYPTED_TABLE
            ?? ": Encrypted."
      ENDCASE

      // Close databases and disconnect from server.
      DbCloseAll()
      oSession:disconnect()
   RETURN
```

#### See also
AX_DBFDecrypt()
 

AX_DBFEncrypt()
 

AX_Decrypt()
 

AX_Encrypt()
 

AX_IDType()
 

AX_SetPass()

#### File info

**Include file**

ADS.CH

**Static library**

ADSUTIL.LIB

**Dynamic library**

ADSUTIL.DLL