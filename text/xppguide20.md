# xppguide20

---

## The Xbase++ DatabaseEngine
This chapter describes the concepts of the Xbase++ DatabaseEngine and
many aspects of its use. Contrary to other Xbase development
environments, there is not a single monolithic database driver in
Xbase++ (even one that is replaceable such as a Replaceable Database
Driver, or "RDD"). Instead, Xbase++ uses the concept of a "database
engine" ("DBE"), which consists of individual components. These
components are objects which make services (methods) available for data
and file management. The individual components can be assembled into a
compound DBE. With this modular concept the programmer has the
flexibility to access the various database models available today, as
well as any model in the future.

Basics of DatabaseEngines

DatabaseEngines and programming language

Determine information about DatabaseEngines

The function DbeInfo()

The function DbInfo()

The function FieldInfo()

---

### Basics of DatabaseEngines
The architecture of the Xbase++ DatabaseEngines (DBE) is designed to be
applicable to any database model. This includes both record oriented
databases (for example, Xbase databases) as well as set oriented and
relational databases (for example, SQL databases). A database can be
described abstractly as having four components:

DATA component

This component describes the database model or how the data itself is
stored. "Database" here can be considered analogous to a "table" in the
relational model or a "structure" in the hierarichal database model.

ORDER component

This component makes a mechanism available to allow the definition of
logical sort orders based on expressions. This allows leaving the
pre-existing physical order of the tables intact.

RELATION component

This component defines the relationships between data. It links tables
either physically or logically based on expressions. The task of this
component can be considered analogous to the "JOIN operator" in the
relational model or the "Set-pointer" in the file-based network
database model.

DICTIONARY component

This component describes the database structure and/or integrity rules.

A DatabaseEngine represents one or more of these four components and
defines how they interact with the underlying database. The DBE itself
is contained in a DLL file and is loaded at runtime of a program. For
example, the file DBFDBE.DLL contains the DBE which provides the
component for managing DBF files (DATA component). The file NTXDBE.DLL
contains a DBE which represents a component for orders (ORDER component)
that is valid for record oriented databases (for example, DBF files).
This DBE manages index files in the NTX format. The DBFDBE and the
NTXDBE are DatabaseEngines which each contain only one component for
data and file management. They are each designated as a "component DBE".

Two component DBEs which provide different components can be assembled
into one new DatabaseEngine which then controls both components and
combines all the characteristics of the component DBEs within the new
DBE. Such an assembled DatabaseEngine is called a "compound DBE". A
compound DBE exists only in memory and is not saved in a file on the
hard disk. Component DBEs, on the other hand, are stored in files.

Compound DBEs are generally needed when programming with databases and
must be created at the start of the program. The appropriate component
DBEs are loaded into memory using the function DbeLoad() and the
compound DBE is created using the function DbeBuild(). The following
program example shows the basic approach:

```
   IF .NOT. DbeLoad( "DBFDBE", .T. )          // load component DBE
      Alert( "DatabaseEngine DBFDBE not loaded", {"OK"} )
   ENDIF

   IF .NOT. DbeLoad( "NTXDBE", .T. )          // load component DBE
      Alert( "DatabaseEngine NTXDBE not loaded", {"OK"} )
   ENDIF
                                              // create compound DBE
   IF .NOT. DbeBuild( "DBFNTX", "DBFDBE", "NTXDBE" )
      Alert( "DBFNTX DatabaseEngine not created", {"OK"} )
   ENDIF
```
In the example, two component DBEs stored in the files DBFDBE.DLL and
NTXDBE.DLL are loaded into memory. From these two component DBEs a
compound DBE is created with the name "DBFNTX". This compound DBE can
manage DBF files (DATA component) as well as NTX files (ORDER
component).

The example uses only two of the four basic functions available for
programming using DatabaseEngines. The next table lists all four
functions:

| Functions for the preparation of DatabaseEngines |  |
|---|---|
| Function | Description |
| DbeLoad() | Loads component DBE into memory |
| DbeBuild() | Creates compound DBE and defines it as current DBE |
| DbeSetDefault() | Defines default DBE for file operations |
| DbeUnLoad() | Removes DBE from memory |

The function DbeLoad() loads a component DBE into main memory. Such a
DBE can be loaded in two ways: hidden and visible. A component DBE which
is loaded as "hidden" can only be used for creating compound DBEs and
not directly used for data and file management.

```
   DbeLoad( "DBFDBE", .F. )           // load component DBE as visible
   USE Customer                       // open DBF file
   Browse()                           // perform file operations
```
In this example, the component DBE is loaded as visible (.F. means not
"hidden" here). Therefore the DBE can be used to open a DBF file, and
execute file operations. The following example shows the opposite:

```
   DbeLoad( "DBFDBE", .T. )           // load component DBE as hidden
   USE Customer                       // runtime error
```
Here the component DBE is loaded as "hidden" and any attempt to use it
for file management leads to a runtime error. The DBE can only be used
to create a compound DBE using the function DbeBuild().

**Note:**
The compound DBE "DBFNTX" is created by default each time an Xbase++
program is started. This means that all file and index commands and
functions work with this DatabaseEngine by default. The DBFNTX DBE is
created in the file DBESYS.PRG. The function DbeSys() contained in this
file is called each time an Xbase++ program starts.

The DBFNTX DatabaseEngine consists of only two components and is able
to mimic the database model of Clipper in how it handles DBF files
and NTX files. The RELATION component is unique in this database model
in that no DBE is required for the RELATION component. Also there is no
DICTIONARY component, because this is not supported by the database
model.

---

### DatabaseEngines and programming language
For a complete understanding of DatabaseEngines, an explanation of the
internal mechanisms which create the relationship between the
programming language and the database model is required. As an example,
the command USE and the function DbUseArea() open one or more files in a
work area. The actual file opening is performed by a DatabaseEngine, in
this case by the DATA component of the DBE. The command INDEX ON creates
an index for a file open in the work area. This operation is also
performed by a DBE, but the DBE uses the ORDER component.

Certain commands and functions exist within the confines of the
programming language and can only be executed by a specific component of
a DatabaseEngine. With these commands and functions, the request must
be routed to the proper DBE capable of executing the command or
function. This task is performed by an internal mechanism called the
"Database Management Language Broker", abbreviated as DMLB. The DMLB
routes requests from the program to a specific component of a DBE.

The DatabaseEngine DBFDBE, for example, is not capable of creating an
index. To accomplish this, the DatabaseEngine NTXDBE must be loaded.
Likewise, this DBE cannot open a DBF file. In order for the command
USE and the command INDEX ON to be executed, a compound DBE must be
available that contains all components required by the program. The
task of the DMLB is to direct requests from the program to the
components of a compound DBE that are able to perform the required
task. If no corresponding component is available, the DMLB attempts to
perform the task itself based on its own abilities. If this is not
successful, a runtime error occurs. This model provides the ability to
exclude components that are not needed. For example, it is possible to
write a program that does not use an index. In this case, the
DatabaseEngine NTXDBE (more precisely, the ORDER component) does not need to be
loaded.

The distribution of specific functionalities to component DBEs and the
ability to make all functionalities dynamically available using a
compound DBE offers much flexibility in data and file management. For
example, an index can be created for a file that exists in SDF format
(System Data Format). The NTXDBE (ORDER component) merely needs to be
combined with the SDF DatabaseEngine (DATA component). The result is
an SDFNTX DatabaseEngine that allows logical sorting of ASCII files
that are in SDF format. The following program code illustrate this.

**Note:** 
The example assumes that the compound DBE DBFNTX is already
created.

```
   USE Customer VIA DBFNTX             // open DBF file
   COPY TO Address.txt SDF             // copy file into ASCII file
   CLOSE Customer                      // (System Data Format)

   DbeLoad( "SDFDBE", .T.)             // load SDF engine and
                                       // create compound DBE
   DbeBuild( "SDFNTX", "SDFDBE", "NTXDBE" )

   USE Address.txt VIA SDFNTX          // open ASCII file
   INDEX ON Upper(Name) TO Temp        // create index
```
The fact that DATA components can be combined with ORDER components to
create a compound DBE allows the functionality of various file
operations to be available for different file formats. In the example a
TXT file (ASCII file) is opened using the same command (USE) previously
used to open a DBF file. Also database operations, like DbAppend() and
DbSeek(), can now be performed on the TXT file. The addition of a new
data record using DbAppend() is accomplished via the SDF component and
the search for data in the TXT file using DbSeek() occurs via the NTX
component.

There is, however, the limitation that it must be
possible to perform the particular file operation with files of the
file format. In the case of the SDF DatabaseEngine, deleting data
records using the function DbDelete() is not possible. This function
flags a record for deletion and there is no provision in the SDF file
format for deletion flags. Consequently, calling the function
DbDelete() for a file managed by the SDF DatabaseEngine would lead to
a runtime error because this operation is not supported.

---

### Determine information about DatabaseEngines
At runtime of a program it is sometimes necessary to determine
information about loaded DBEs, work areas, or individual fields in work
areas. Xbase++ provides the four functions listed in the following table
for this:

| Functions for information about DatabaseEngines |  |
|---|---|
| Function | Description |
| DbeList() | Determines which DBEs are loaded |
| DbeInfo() | Returns information about the current DBE |
| DbInfo() | Returns information about a work area |
| FieldInfo() | Determines information about a field based on ordinal position |

For a deeper understanding of these functions, knowledge of the internal
mechanisms used for opening files with USE or DbUseArea() is required.
These mechanisms are not immediately recognizable at the language level.
A file can only be opened when at least one DBE is loaded that provides
the DATA component for the requested file format. Only after such a
component is available can a file be opened in a work area, otherwise a
runtime error occurs. Whether or not a DBE is currently available can be
determined at runtime using the function DbeList(). DbeList() returns a
two column array: the first column contains the names of DBEs and the
second column contains logical values representing the "hidden-flag"
(see previous section).

Opening a file using the current DBE creates an instance of the DBE
which is called a "database object" (DBO). The DBO makes use of all the
characteristics of the current DBE and it is actually the database
object that opens and manages files. A DBO represents the work area
where the files are opened.

It is helpful to distinguish between the DatabaseEngine, which provides
the functionality that allows files to be opened in a work area and the
database object which exists only while the file is open in the work
area. The database object is created by the DatabaseEngine when the
file is opened. It manages the file and is automatically discarded when
the file is closed.

---

#### The function DbeInfo()
The function DbeInfo() provides information about the current DBE.
Therefore, it can only be executed when a DBE is loaded. It is similar
to the functions DbInfo() and FieldInfo() that can only be called when a
file is open in the current work area. Otherwise a runtime error occurs.

As well as returning information, DbeInfo() also allows a DBE to be
configured in specific ways. Several settings of a DBE are changeable
and can be redefined using DbeInfo(). As an example, the default
extension for files can be changed:

```
   #include "Dmlb.ch"
   #include "DbfDbe.ch"

   DbeLoad( "DBFDBE", .T.)
   DbeLoad( "NTXDBE", .T.)                  // create the compound DBE
   DbeBuild( "DBFNTX", "DBFDBE", "NTXDBE" ) // DBFNTX

                                        // default extension DBF->FBD
                                        // for database files
   DbeInfo( COMPONENT_DATA , DBE_EXTENSION, "FBD" )
                                        // default extension NTX->XTN
                                        // for index files
   DbeInfo( COMPONENT_ORDER, DBE_EXTENSION, "XTN" )

   DbCreate( "Temp", { { "LName", "C", 20, 0 }, ;
                       { "FName", "C", 20, 0 }, } )

   USE Temp                             // create database and
   INDEX ON Field->LName TO TempA       // index files
   INDEX ON Field->FName TO TempB
   CLOSE Temp
                                        // display file names. Result:
   AEval( Directory( "Temp*.*" ), ;     //   Temp.FBD
          {|a| QOut(a[1]) } )           //   TempA.XTN
                                        //   TempB.XTN
```
In this example, the default extensions for two different kinds of files
are redefined using DbeInfo(). This affects the files managed by the
DATA component of the DBFNTX DBE (the DBF file is created as a FBD file)
and the files which are managed by the ORDER component (the NTX files
are created as XTN files). All this happens in just two lines of the
example:

```
   DbeInfo( COMPONENT_DATA , DBE_EXTENSION, "FBD" )

   DbeInfo( COMPONENT_ORDER, DBE_EXTENSION, "XTN" )
```
A special aspect of DbeInfo() is shown: if the function is called with
parameters, the first parameter must always be a #define constant from
the file DMLB.CH specifying one of the four components that can be
contained in a DBE. Also, the second parameter must be a #define
constant. There some constants that are universally valid and can be
used with every DBE and other constants that may be used only with a
specific DBE. The difference can be recognized by the prefix of the
#define constant. The prefix DBE_ identifies universally valid constants
and the prefix DBFDBE_ identifies constants which are only valid for the
DBFDBE (more precisely, for the DATA component which manages DBF files).
Constants containing the prefix DBFDBE_ are defined in the #include file
DBFDBE.CH. The third parameter specifies the value which is to be set
for the specific setting (in the example, the file extension) of a DBE.

Not all settings of a DBE are changeable, so the third parameter is only
processed by DbeInfo() when the DBE allows the corresponding setting to
be changed. The following table gives an overview of the universally
valid settings that exist for all DBEs. The only setting which can be
changed is the file extension:

| Universal constants for characteristics of DatabaseEngines |  |  |  |
|---|---|---|---|
| Constant | *) | Data type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| DBE_DATATYPES | ro | C | Supported data types |
| DBE_EXTENSION | a | C | Default file extension |
| DBE_MANUFACTURER | ro | C | Producer of the DBE |
| DBE_NAME | ro | C | Name of the DBE |
| DBE_VERSION | ro | C | Version of the DBE |

Along with these general constants, most DatabaseEngines have specific
#define constants that can only be used for the specific DBE (more
precisely, for a specific component). In the chapter "Database Engines"
DBE specific constants for DbeInfo() are described.

---

#### The function DbInfo()
When a file is opened in a work area, a database object (DBO) is created
by the current DatabaseEngine to manage the file open in the work area.
The DBO represents the work area and the function DbInfo() can read
information about the DBO and can change settings of the DBO. DbInfo()
requires that a file be open in the corresponding work area.

DbInfo(), as well as DbeInfo(), receives parameters that are constants
defined in an #include file. Universally valid constants can be found in
the file DMLB.CH and are listed in the next table:

| Universal constants for database objects (work areas) |  |  |  |
|---|---|---|---|
| Constant | *) | Data type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| DBO_ALIAS | ro | C | Alias name |
| DBO_FILENAME | ro | C | Name of the open file |
| DBO_ORDERS | ro | N | Number of orders (indexes) |
| DBO_RELATIONS | ro | N | Number of relations |
| DBO_SHARED | ro | L | .T. if data is accessed in SHARED mode |
| DBO_REMOTE | ro | L | .T. if the data is stored on a remote drive |
| DBO_SERVER | ro | L | .T. if the data is managed by a server |
| DBO_DBENAME | ro | L | Name of the DatabaseEngine managing this workarea |

The universally valid #define constants for DbInfo() starts with the
prefix DBO_ (for database object). There are also constants which can be
used only with DBOs created by a specific DatabaseEngine. An example of
constants that can be passed to DbInfo() is given in the following
program code:

```
   #include "Dmlb.ch"
   #include "DbfDbe.ch"

   DbeLoad( "DBFDBE", .T.)
   DbeLoad( "NTXDBE", .T.)                  // create DBFNTX
   DbeBuild( "DBFNTX", "DBFDBE", "NTXDBE" ) // compound DBE

   USE Customer ALIAS Cust

   ? DbInfo( DBO_ALIAS )                // result: Cust
   ? DbInfo( DBO_FILENAME )             // result: C:\DATA\Customer.DBF

                                        // file handles
   ? DbInfo( DBFDBO_DBFHANDLE )         // result: 8
   ? DbInfo( DBFDBO_DBTHANDLE )         // result: 9
```
The example illustrates that the first parameter passed to DbInfo() is a
#define constant which is either a universally valid constant (prefix
DBO_) or a specific DBE constant. In the case of the DBFDBE, the
specific constants for the function DbInfo() start with the prefix
DBFDBO_ and are contained in the #include file DBFDBE. (To summarize:
constants which contain DBE_ are valid for a DatabaseEngine, and for
the function DbeInfo(). Constants which contain DBO_ are valid for
database objects and for the function DbInfo()). The constants for
DbInfo() that are dependent on the current DatabaseEngine are listed in
the chapter "Database Engines".

A DBO is initialized with all the current settings of the DBE when the
file is opened. If changes are later made to the DBE using DbeInfo(),
all DBOs remain unaffected by the change. This means that all work areas
where files are open are not affected by changes made to a database
engine. Such changes affect only those work areas where a file is opened
after the change is made.

---

#### The function FieldInfo()
As soon as a file is opened in a work area, field variables (fields)
exist within this work area. Similar to Clipper, information about a
field can be determined using the functions FieldName() or FieldPos().
Xbase++ also includes the function FieldInfo() to read or change
information about an individual field in a work area. The function
FieldInfo() behaves in a manner similar to DbeInfo() and DbInfo(), and
takes a #define constant as the second parameter. The valid constants
for FieldInfo() are listed in the following table:

| Universal constants for field variables in a work area |  |  |  |
|---|---|---|---|
| Constant | *) | Data type | Description |
| *) ro=READONLY , a=ASSIGNABLE |  |  |  |
| FLD_LEN | ro | N | Length of field |
| FLD_DEC | ro | N | Number of decimal places |
| FLD_TYPE | ro | C | Data type of field variable on the Xbase++ language level |
| FLD_TYPE_AS_NUMERIC | ro | N | as character and numeric value |
| FLD_NATIVETYPE | ro | C | Original data type of field variable as defined in the DBE |
| FLD_NATIVETYPE_AS_NUMERIC | ro | N | as character and numeric value |

FieldInfo() provides important pieces of information about fields in the
database such as the length and the number of decimal places. Example:

(In this example, it is assumed that the DBFDBE is loaded)

```
   #include "Dmlb.ch"

                                        // create database
   DbCreate( "Part", { { "PartNo"   , "C",  6, 0 }, ;
                       { "Part"     , "C", 20, 0 }, ;
                       { "Price"    , "N",  8, 2 }  } )

   USE Part

   ? FieldInfo( 3, FLD_LEN )            // result: 8
   ? FieldInfo( 3, FLD_DEC )            // result: 2

   ? FieldInfo( 1, FLD_LEN )            // result: 6
   ? FieldInfo( 2, FLD_LEN )            // result: 20
```
The first parameter of the function FieldInfo() is the ordinal position
of a field (as returned by FieldPos()) and the second parameter is a
#define constant designating what information is being requested. To
determine the length of a field or its decimal places, two simple pseudo
functions can be defined for translation by the preprocessor into calls
to FieldInfo():

```
   #xtranslate  FieldLen( <nPos> ) => FieldInfo( <nPos>, FLD_LEN )
   #xtranslate  FieldDec( <nPos> ) => FieldInfo( <nPos>, FLD_DEC )
```
The data type of a field is also important information and can be
determined by passing the constant FLD_TYPE or FLD_NATIVETYPE. In both
cases FieldInfo() returns a character value identifying the data type.
Using the two constants, the data type which is available to be
manipulated by the appropriate Xbase++ commands and functions can be
distinguished from the original data type stored in the database. They
are often, but not always identical. For example, at the language level
of Xbase++ only a single numeric type exists. When numbers are stored in
fields, however, integers and floating point numbers might be treated
differently. Xbase++ recognizes the different representations for
numbers and other data internally and distinguishes between data types
that can exist on the language level and on the database level.
Correspondingly, FieldInfo() can read the data type of a field as it
exists on the language level (FLD_TYPE) or on the database level
(FLD_NATIVETYPE). To determine the data type of a field on the Xbase++
language level, the constant FLD_TYPE is passed to FieldInfo(). The data
type is returned by FieldInfo() equivalent to the return values of
Valtype() or Type().

The numeric identification of data types uses constants defined in the
#include file TYPES.CH. The constants from the following table are
available for determining data types using FieldInfo() along with
FLD_TYPE_AS_NUMERIC and FLD_NATIVETYPE_AS_NUMERIC:

| Constants for data types (FieldInfo() return values) |  |
|---|---|
| Constant | Description |
| *) Return values with FieldInfo() are dependent on the DBE |  |
| XPP_CHARACTER | Character value |
| XPP_DATE | Date value |
| XPP_LOGICAL | Logical value |
| XPP_MEMO | Memo field |
| XPP_NUMERIC | Numeric value |
| XPP_ARRAY *) | Array |
| XPP_BLOCK *) | Code block |
| XPP_DOUBLE *) | Numeric value as double |
| XPP_ILLEGAL *) | Invalid data type |
| XPP_OBJECT *) | Object |
| XPP_UNDEF *) | Undefined value (NIL) |

---

## Object-Oriented Programming
This chapter describes the fundamentals of object-oriented programming
(OOP) from three different perspectives. The first chapter introduces 
general terms and concepts, providing the reader with basic knowledge 
on the subject. The second chapter focuses onto the features and 
capabilities of the Xbase++ object-oriented programming model. The 
third chapter outlines basic design considerations and provides guidelines 
for which feature of the object-oriented programming model is to 
be used under what circumstances.

These chapters are intended not only for beginners, but also are a
recommended read for developers coming from other languages.

Introduction

General description of an object

Definition of terms

Working with objects and classes

Declaration of a class

Creation of objects

Programming methods

Access to member variables and methods

The concept of SELF

Initialization of objects - the method init()

Inheritance and Override

The concept of SUPER

Dynamic classes

Dynamic objects (DataObjects)

Reflection

---

### Introduction
General description of an object

Definition of terms

---

#### General description of an object
The concept of an *object* can be illustrated using an example from
the real world. Imagine two objects which have different colors that can
both travel. These objects have the two essential aspects necessary for
describing objects either in the real world or in relation to OOP:
objects have state and behavior.

The two objects have different state but share the same
behavior. One could expand the example by classifying everything that
has a color and can travel like a car. This leads to the concept of a
*class*. A class is an abstraction of things from the real world and
describes the state and behavior of all objects that can be
classified using a particular definition. The two car objects above have
the state and the behavior described by the class
*car*. Below is a generalized description of the car class:

*Class* and *object* are two of the most important concepts in
object-oriented programming. The class defines the state and the
behavior which describe the class. Objects of a class are generated
based on this definition. The process of creating objects from the
class definition is referred to as *creating an instance*. The term
*instance* is frequently used and is synonymous with the term
*object*. A *car* object is an instance of the *car* class.

The example can be expanded to show other important OOP concepts by
adding the abstraction of a bicycle as an object. Consider adding two
bicycles: a red one and a white one. Now there are four objects, each of
which has a color and can travel. Two of these objects are white and two
are red.

Should the bicycle be an object of the car class (or vice versa), just
because cars and bicycles have the same state (*color*) and
display the same behavior (*travel*)? Other than these specific
aspects, the two have little in common. They are started differently,
are powered by different sources, turn differently, etc. Yet both
objects have state and behavior which allow a common
definition. The car and bicycle objects could all be defined as
*vehicles*, with each vehicle having the state *color*
and displaying the behavior *travel*. In this sense, the "travel"
behavior is similar because both vehicles have wheels and both travel on
roads.

If this classification scheme is transferred to OOP, a *vehicle*
class can be defined that describes all the state and
behavior of objects with wheels that travel on roads.

In order to describe a car object or a bicycle object it is no longer
necessary to say they are objects which have a color and wheels and that
can travel. This is all implicit if they are described as vehicles.
Within this group of vehicles there are differences: one type of object
has a motor and the other does not, for example. To define classes for
bicycles and cars it is sufficient to define the state and
behavior which are specific to a bicycle and a car. The other
state and behavior can just be taken from the vehicle class.
In OOP the vehicle class is called the *superclass*, since it
describes things that are common to many classes. The car and bicycle
classes are derived from this superclass.

The behavior and state which is common between a bicycle
object and a car object is described in the *vehicle* class. The
vehicle class is the superclass for the bicycle class and the car class.
The bicycle and car classes are called *subclasses*, because they assume
the state and behavior of another class. This is called
*inheritance* in OOP, and implies that the *travel* behavior does
not need to be defined in the bicycle and car classes. When a bicycle
object is created using the bicycle class, it automatically receives the
state and behavior defined for the vehicle class as well. This
is also true when a car object is created from the car class: a car
object "inherits" the behavior *travel* from the vehicle class.

This process of *inheritance* plays a central role in OOP. In
describing objects, a very general class is first created and this class
is specialized using additional subclasses. A car object and a bicycle
object can be schematically represented as follows:

This abstraction of a car and a bicycle can be used to describe a real
world situation:

Two red vehicles are on US Highway 64. One must be a
car because it is a vehicle that has four wheels. The other might be
either a bicycle or a motorcycle because it has two wheels. A closer
look shows that one vehicle is a five passenger car with a turbo charged
engine and the other vehicle is a tandem bicycle with 10 gears. The
bicycle and car objects are first described as objects of the superclass
vehicle but this does not adequately describe or differentiate the two
vehicles. A closer look at the objects shows additional details about
each vehicle. Without the vehicle object the color, number of wheels and
road being traveled are not defined for each car and bicycle. The
vehicle-car object and vehicle-bicycle object are units used to create a
precise description of the objects.

In the class definitions shown above, both the bicycle and car classes
can start and accelerate. Why is this behavior not defined in
the vehicle class? What is the difference between travel and accelerate?
The process of traveling is the same for a bicycle and a car (wheels
turn on a road) but the acceleration and method of starting are
different. Only the name and the effect is
the same. How the object's behavior is actually carried out can be completely
different in the two classes. A bicycle accelerates by someone pushing
hard on the pedals while the same effect is achieved in a car by simply
stepping on the gas pedal.

This situation is enormously important in OOP. The behavior of two
objects is described using the same name, but the implementation of the
behavior is different. In OOP this is called *polymorphism* which
literally means "many forms".

Almost all concepts in OOP are derived from the real world and attempt
to abstract the real world. There is the concept of an object, which
essentially unites the state and behavior of things. The
class gives a general definition of objects by specifying what
state and behavior each object has. Objects and classes are
inseparably linked with each other: without a class there is no object.
An object is always the instance of a class.

The relationship between superclasses and subclasses is extremely
important in describing classes. A superclass contains a general
definition and the subclass implements specialization. When a class is
based on one or more other classes, the resulting class hierarchy is
often referred to as the *inheritance tree*.

When an object is created from a subclass, it always inherits the
state and the behavior defined in the superclass as well as
the subclass. Objects can be created from subclasses that differ from
the superclass in only a few ways.

When a behavior has the same name and results in the same basic effect
(but can be implemented differently) in various classes, the situation
is referred to as *polymorphism*.

---

#### Definition of terms
The terminology used in object-oriented programming (OOP) is not
consistent and often leads to confusion when programmers make the
transition from procedural programming to OOP. Specific terms are used
in different levels of abstraction, often synonymously. The result is
that the programmer's basic understanding of the term *object* and
the power of OOP is generally slow to develop.

At a basic level, an *object* is a data type with a complex structure
that unites values (state) and functionality (behavior). Each
object uses its own variables. The variables of an object are called
*member variables* to distinguish them from the normal memory
variables used in procedural programming. Memory variables can contain
objects that in turn have their own variables (the member variables)
with their own variable names.

Along with variables (state), an object also has its own
functions (behavior). The term *method* is used for the functions
that are part of an object in order to distinguish them from traditional
procedural functions. Methods can only be called or executed by an
object. They contain program code and are similar in other ways to
procedures or user-defined functions. When an object executes a method,
the object is always visible within the code of the method.

*Class* is the term used to describe an abstract definition of a
data type which is called an *object*. The class defines the
structure of its objects by specifying the member variables and methods
of each object of the class. Within a program the class is defined in
the *class declaration*. The class declaration declares the member
variables and methods that objects of the class can use during runtime
of the application.

The compiler creates the *class function* from the class declaration.
The class function returns the *class object* which represents 
the class at runtime. The class object exists
only once per class and only the class object can create
instances (or objects) of the class.

The class object can have its own member variables and its own methods:
*class variables* and *class methods*. A variable declared as a
class variable exists only once per class and is similar to a file-wide
STATIC variable in procedural programming. A class method can be
executed only by the class object.

The following diagram illustrates the terms which are used in the
Xbase++ documentation and shows the relationships between them:

The diagram displays the *class* as an abstract definition describing
the structure of objects in terms of their member variables and methods.
A class is defined in the class declaration, which is translated by the
compiler to the class function. The class function creates the class
object at runtime. Only the class object can create instances of the
class.

The term *instance* refers to an object created by the class object
at runtime. Instances as well as class objects are of the object data
type, since they can have member variables and methods.

The member variables of the instances are also called *instance
variables*. All instances have the same set of instance variables but
may contain different values in them. Class variables exist only in the
class object but can be read and/or changed by any instance, since all
instances can access "their" class object. Since the class object exists
only once, the values in the class variables are the same regardless of
which instance is used to access them.

The term *method* is used to refer to both *instance methods* and
*class methods*. Instance methods are methods which can be executed
only by instances. Class methods can be called by the class object or by
instances, but they are only executed by the class object. The term
*instance* and *object* are used synonymously in Xbase++
documentation.

---

### Working with objects and classes
In the following chapters basic programming tasks and features of the
Xbase++ object-oriented programming model are explained. However,
object-oriented programming is more than just using particular features. OOP 
rather is a new way of thinking with regard to the process of analyzing 
problems and developing solutions.

Keep in mind: in object-oriented programming, a program is considered
to be a set of entities which are loosely interconnected. These entities
are named objects (or instances) and each object is responsible 
for specific tasks.

Declaration of a class

Creation of objects

Programming methods

Access to member variables and methods

The concept of SELF

Initialization of objects - the method init()

Inheritance and Override

The concept of SUPER

Dynamic classes

Dynamic objects (DataObjects)

Reflection

---

#### Declaration of a class
A class defines the objects that perform specific tasks within a
program. The class defines the instance variables and methods for
objects of the class. All objects of a class have the same set of
instance variables and can execute the same methods. Two objects of the
same class can have different values in their instance variables, but
they execute the same methods. When a new object of a class is created,
the process is called *creating an instance*. An object is an
*instance* of a class. The following is an example of a class
declaration:

```
     CLASS Cursor
        EXPORTED:
        VAR    nRow, nCol, nShape
        METHOD Show, Hide
     ENDCLASS
```
This declaration defines the *cursor* class. Objects of this class
are designed to control the screen cursor. Each object of the class has
three instance variables (declared by the VAR statement) which contain
the cursor coordinates and cursor shape. Each object also has two
methods (declared by the METHOD statement) which "show" or "hide" the
cursor. The class defines the interface that the programmer must use
when he works with objects of the class. It defines names for the
instance variables and methods of each object belonging to the class.

The keyword EXPORTED: specifies that access to the instance variables of
the class is permitted from outside the program code of the methods of
the class. The methods of each object created from the example class can
also be executed from anywhere in the program (more information about
visibility of methods and instance variables can be found in the
description of EXPORTED: , PROTECTED: and HIDDEN: 
in the reference documentation).

---

#### Creation of objects
A class is defined by the declaration CLASS *<ClassName>* ...
ENDCLASS. This declaration instructs the compiler to create a function
with the name *<ClassName>* and to designate this function as a class
function. The return value of a class function is the class object
representing the declared class. The class object includes the method
*:new()* which is used to create objects of the class. New objects
have the instance variables and methods specified in the class
declaration. The following code shows an example of creating a class
object and an instance of this class:

```
    oClass  := Cursor()
    oCursor := oClass:new()

    // or simplified

    oCursor := Cursor():new()
```
The class object declared by CLASS *Cursor* is returned by the class
function *Cursor()*. When the class object executes the method
*:new()*, it returns a new object of the *Cursor* class.

The fact that a *class object is itself an Iobject* needs to be
emphasized since the terminology is confusing. The class object is an
independent part of the class. One of the tasks of the class object is
to generate new objects (instances). The class object always includes a
method called *:new()* and a method called *:className()*. The
class object can execute additional methods and can have additional
member variables (class variables) if they are specified in the class
declaration.

In order to be precise, it is necessary to distinguish between "instance
object" and "class object". Both are objects in the sense of data type.
However, the term "object" is generally used as a shortened version of
"instance object" or to identify a variable that contains a value of the
"object" data type.

---

#### Programming methods
After declaring a class using CLASS...ENDCLASS, the declared methods
must be programmed. Programming methods is very similar to programming
user-defined functions, except that the declaration METHOD must be used
instead of the declaration FUNCTION. Within a source code file (PRG
file) the name for a method may be used only one time per class. When
additional classes are programmed in the same PRG file, methods within
the file can have the same name if they exist in different classes. The
following code shows an example of the program code for methods:

```
     CLASS Cursor                  // declare class
        VAR    nRow, nCol, nShape  // declare instance variables
        METHOD Show, Hide          // and methods
     ENDCLASS

     METHOD Show()                 // code for the methods
        SetCursor(1)
     RETURN

     METHOD Cursor:Hide()          // declaration includes the class
        SetCursor(0)
     RETURN
```
The example shows that the methods are first declared within
CLASS...ENDCLASS using the keyword METHOD. Then the METHOD declarations
appear at the start of the program code for each of the declared
methods. The name of the class where the method is declared can
optionally be placed in front of the method name. This allows several
small classes to be programmed in a single file even if different classes
have methods with the same name. However, it is good programming style
to preceed a method's name with the name of the class it belongs to,
even if a single class is programmed in one file. Furthermore is it
necessary that all methods declared in a class be implemented in the
same PRG file where the class declaration is located. Otherwise the
compiler will generate an error message.

---

#### Access to member variables and methods
In order to access the value of an instance variable in an object, the
instance variable name must be sent to the object using the send
operator : (the colon). The following is an example:

```
    ? oCursor:nRow           // result: 4
```
An object reference is contained in the variable *oCursor*. This
object's instance variable named *nRow* is accessed using the send
operator. The process can be viewed as sending a message containing the
name of an instance variable to the object. The object answers the
message by returning the value of the corresponding instance variable.
Programming with objects resembles a conversation where messages are
sent to objects, the object returns an answer and the program
continues.

One special aspect of objects is that they can return not only the value
of an instance variable but also the RETURN value of a method in
response to a message. Within a method any program code can be executed.
Methods are different from user-defined functions in that the object
executing the method is always visible within the context of the method.
This means that all member variables of an object can be accessed within
a method. Generally, instance variables of the object are processed
within the program code of a method. An object executes a method when it
receives the name of the method followed by parentheses () as a message
via the send operator. Examples of how methods are called are shown in
the following code:

```
     oCursor:Show()
     oCursor:Hide()
```
The message *:Show()* instructs the object to execute the program
code of the show method declared using the keyword METHOD in the oCursor
class definition.

---

#### The concept of SELF
As already outlined earlier in this chapter, a message is passed 
 to an object (receiver) which then carries out an action by executing 
 a method or accessing an member variable. In situations when it is 
 necessary to access the receiver object within a method body,
 a "pseudo-variable" SELF is used. SELF is like an ordinary variable,
 only it need not to be declared and cannot be modified. SELF can be
 used inside of methods as if it refers to the object the message
 is sent to.

This behavior is shown in the code below. The message *bark* is
 send to an object of class *Output*. The object receives the message and
 decides which method is to be executed. In this case, the method *:Bark()*
 of the class *Output* is executed. The method *:Bark()* in turn uses
 *SELF:Say(...)* to send the message *say* to the same object the message
 *bark* was sent to. In other words, *SELF* in method *:Bark()* 
 references the same object instance as the variable *oOutput* in 
 the procedure *Main()*.

```
  CLASS Output
    EXPORTED:
    INLINE METHOD Bark()
      SELF:Say("WuffWuff")
    RETURN
    INLINE METHOD Say(cText)
      ? cText
    RETURN
  ENDCLASS

  PROCEDURE Main
    LOCAL oOutput
    oOutput := Output():New()
    oOutput:Bark()
  RETURN
```
The operator *::* is an abbreviated way of writing *SELF:*. It is used to 
send messages only to the object *SELF*. The *::* operator and *SELF* can
both be used only inside a method implementation.

---

#### Initialization of objects - the method init()
Immediately after an object is created, all its instance variables
contain the value NIL. In most cases these instance variables should be
assigned default values. The optional method *:init()* can be
specified in the declaration of a class. If it is included, this method
is automatically executed right after an object is created. The example
of the cursor class is expanded in the code below to include an
*:init()* method:

```
     CLASS Cursor                  // declare class
        EXPORTED:                  // set visibility attribute
        VAR    nRow, nCol, nShape  // declare instance variables
        METHOD init, Show, Hide    // and methods
     ENDCLASS

     METHOD init()                 // initialize object
        ::nRow   := Row()          // assign initial
        ::nCol   := Col()          // values to instance
        ::nShape := SetCursor()    // variables
     RETURN self

     METHOD Show()                 // code for the methods
        SetPos( ::nRow, ::nCol)
        SetCursor(::nShape)
     RETURN self

     METHOD Hide()
        SetCursor(0)
     RETURN self
```
Within the method *:init()*, the instance variables of the previously
generated object are initialized with default values. The characters
*::* are used as an abbreviation for *self:*. This means the code
for the *:init()* method could also be written as:

```
     METHOD init()                 // initialize object
        self:nRow   := Row()       // assign initial
        self:nCol   := Col()       // values to instance
        self:nShape := SetCursor() // variables
     RETURN self
```
A LOCAL variable with the name *self* implicitly exists in the
program code of all methods. This variable contains a reference to the
object executing the method. Any attempt to redeclare the variable
*self* or assign a value to this variable leads to a syntax error
during compiling.

---

#### Inheritance and override
The term *inheritance* describes a very important mechanism in OOP.
Using inheritance, a new class can be declared based on previously
defined classes. The new class is derived from the existing class and
assumes the entire structure of the existing class, including its member
variables and all the program code of its methods. The new class has
access to the program code of the existing class. This code does not
have to be available as source code but can be in a compiled form in a
LIB or DLL file. The following two class declarations show the basic
mechanism of inheritance:

```
   ************
   CLASS ClassA                        // declare "ClassA"
      EXPORTED:
      VAR     iVar
      METHOD  init, show
   ENDCLASS

   METHOD ClassA:init
      ::iVar := "A"                    // initialize instance variable
   RETURN self

   METHOD ClassA:show
      ? ::iVar                         // display instance variable
   RETURN self

   **************************
   CLASS ClassB  FROM  ClassA          // derive class "ClassB"
      EXPORTED:                        // from "ClassA"
      METHOD  init                     // redeclare only method "init"
   ENDCLASS

   METHOD ClassB:init
      ::iVar := "B"                    // initialize instance variable
   RETURN self
```
The class *ClassB* is derived from the class *ClassA* and inherits
its *:show()* method and the *:iVar* instance variable.
*ClassB* has its own *:init()* method which initializes the
inherited instance variable with a different value than the value
assigned in the *:init()* method of *ClassA*. Objects of
*ClassB* can execute the method *:show()*, even though the
corresponding program code is in *ClassA*. The following program code
illustrates this relationship:

```
   LOCAL objectA, objectB

      objectA := ClassA():new()
      objectB := ClassB():new()

      objectA:show()                     // result: A
      objectB:show()                     // result: B
```
*ObjectB* executes the *:show()* method of *ClassA*, because
*ClassB* is derived from this class. In *ClassB* the *:init()*
method is redefined and it is this method that is executed after
*objectB* is created, rather than the *:init()* method from
*ClassA*. The *:init()* method from *ClassA* has been
overridden in *ClassB*. The *:iVar* in *objectB* contains the
character "B" which is output on the screen using the method
*:show()*. Since *ClassB* inherits the methods of *ClassA*,
objects of *ClassB* can also execute the *:init()* method of
*ClassA* as shown below:

```
   LOCAL objectA, objectB

      objectA := ClassA():new()
      objectB := ClassB():new()

      objectA:show()                     // result: A
      objectB:show()                     // result: B

      objectB:ClassA:init()
      objectB:show()                     // result: A
```
When inherited methods are overridden, the method in the superclass can
be executed if the corresponding superclass name is sent to the object
before the name of the method. In the code above, *ClassA* is the
superclass of *ClassB* as shown in the earlier examples.

Sending the name of the superclass to an instance is called a *cast*.
A *cast* changes the calling context of a method call to one
of the superclasses of the instance.
A cast is not a member variable. Attempting to save a cast implicitly 
reverts the cast back to the original instance:

```
   LOCAL o
      o := objectB:ClassA
      // is equal to objectB now
```
Because the cast is created for a specific context, it is
usable in this context only. Saving casts is prevented
to avoid unpredictable behavior if executed in a different 
calling context.

---

#### The concept of SUPER
In addition to SELF, Xbase++ provides another "pseudo-variable" named
SUPER. Like SELF, SUPER refers to the receiver of the message for the 
method currently being executed. However, using SUPER for sending
messages is different than using SELF. 
A message passed to SELF locates the corresponding method or member 
variable within the class of the receiver. A message passed to SUPER, 
on the other hand, invokes the method or member variable declared
in a superclass if one exists.

The following code shows the usage of SUPER and SELF. In the 
*Init()* method of the class *Dog*, *SELF:Name* is used to access 
the member variable *Name*. Similarly, *SELF* is used
to access the same member variable in the method *Say()*.
However, *Say()* also uses *SUPER:Say()* to send the message 
*Say* to the baseclass. Because the class *Dog* is derived from 
*Animal* and *Output*, the message sent using *SUPER* 
is automatically routed to the *Output* class and 
its *Say()* method implementation. This example illustrates 
how functionality inherited from a baseclass can be
used to augment the behaviour of a derived class. In this case,
the method *Say()* in the class Output (which knows how to 
output text) is used within a method overridden in the derived
class Dog.

```
  CLASS Animal
    EXPORTED:
    INLINE METHOD IsAnimal()
    RETURN(.T.)
  ENDCLASS

  CLASS Output
    EXPORTED:
    INLINE METHOD Say(cText)
      ? cText
    RETURN
  ENDCLASS

  CLASS Dog FROM Animal,Output
   VAR Name
   EXPORTED:
   INLINE METHOD Init(cName)
    SELF:Name := cName
   RETURN
   INLINE METHOD Say(cText)
     SUPER:Say( SELF:Name + " is Barking: " + cText )
   RETURN
  ENDCLASS

  PROCEDURE Main
    LOCAL oMyDog
    oMyDog := Dog():New("Wuffi")
    oMyDog:Say("WufWuf")
  RETURN
```
In addition to the SUPER "pseudo-variable", there also is a 
SUPER statement which is shown in the code snippet below. 
Using the SUPER statement, the current message is automatically 
passed to the baseclass, along with all its parameters.
In this case, the *Say()* method in the baseclass Output
is executed. Note that the message name is automatically 
inserted by the compiler. Using this approach, the code 
becomes more robust against parameter list changes.
Likewise, relocating a method from one baseclass to another 
does not affect the implementation in derived classes. Therefore, 
the SUPER statement should be preferred to using explicit 
casts such as SELF:baseclass:methodname(). Because of its 
independence from the message name, using SUPER is also 
recommended over sending messages directly via the send 
operator (:) as in the following statement: SUPER:methodname().

```
  CLASS Output
    EXPORTED:
    INLINE METHOD Say(cText)
      ? cText
    RETURN
  ENDCLASS

  CLASS Dog FROM Output
   VAR Name
   EXPORTED:
   INLINE METHOD Init(cName)
    SELF:Name := cName
   RETURN
   INLINE METHOD Say(cText)
     ? SELF:Name+" says:"
     SUPER
   RETURN
  ENDCLASS

  PROCEDURE Main
    LOCAL oMyDog
    oMyDog := Dog():New("Wuffi")
    oMyDog:Say("WufWuf")
  RETURN
```

---

#### Dynamic classes
In contrast to other dynamic languages, Xbase++ does not actually create 
classes dynamically by default. Instead, class declarations are processed
by the compiler which creates the corresponding class objects and the
class functions for accessing the classes at runtime. The advantage of 
this approach is a performance gain because many calculations required
for accessing member variables or methods can be done at compile-time.

To create a class at runtime, the function ClassCreate() has to be used. 
This function creates a class object based on definitions gathered at
runtime. Behavior is added to dynamic classes using code blocks. Once created,
a dynamic class object and its instance objects behave exactly 
like a compile-time class and its instances. 
Because classes behave the same irrespective of how they were created,
class names can be considered a type name with a guaranteed behavior 
and state.

For more details see the function ClassCreate() .

The example below implements the user-defined function DbRecord() which creates a 
class object for an open table. Objects of the class have instance variables whose 
names match with the field names of the database. The program code for the methods
:init(), :get() and :put() is provided by code blocks which call STATIC functions. 
There, the instance variables of an object are accessed using the macro operator.

```
   #include "Class.ch"

   PROCEDURE Main
      LOCAL oRecord
      CLS
      USE Customer

      ? Alias()                        // Result: CUSTOMER
      ? FIELD->LASTNAME                // Result: Miller

      oRecord := DbRecord():new()

      ? oRecord:className()            // Result: CUSTOMER
      ? oRecord:lastname               // Result: Miller
      ? oRecord:lastname := "Jones"    // Result: Jones
      ? oRecord:put()                  // Result: .T.

      ? FIELD->LASTNAME                // Result: Jones

      ? Recno()                        // Result: 1
      oRecord:skip( 10 )
      ? Recno()                        // Result: 11
      USE
   RETURN

   ** Return class object for database in the current work area
   ** and create it if necessary.
   FUNCTION DbRecord()
      LOCAL aIVar, aMethod, oClass, nAttr, bSkip

      oClass := ClassObject( Alias() )

      IF oClass <> NIL
         RETURN oClass                 // Class already exists
      ENDIF

      nAttr   := CLASS_EXPORTED + VAR_INSTANCE
      aIVar   := AEval( DbStruct(), {|a| a:={a[1], nAttr} } ,,, .T.)

      nAttr   := CLASS_EXPORTED + METHOD_INSTANCE
      aMethod := {{ "INIT" , nAttr, {|self| GetRecord(self) } }, ;
                  { "GET"  , nAttr, {|self| GetRecord(self) } }, ;
                  { "PUT"  , nAttr, {|self| PutRecord(self) } }  }

      // Method with parameter according to obj:skip( n )
      bSkip   := {|self,n| DbSkip(n), ::get() }
      AAdd( aMethod, { "SKIP" , nAttr, bSkip } )

   RETURN ClassCreate( Alias(),, aIVar, aMethod )

   ** Transfer values from fields to instance variables
   STATIC FUNCTION GetRecord( oRecord )
      AEval( DbStruct(), {|a,i| oRecord:&(a[1]) := FieldGet(i) } )
   RETURN oRecord

   ** Transfer values from instance variables to fields
   STATIC FUNCTION PutRecord( oRecord )
      LOCAL lLocked := RLock()
      IF lLocked
         AEval( DbStruct(), {|a,i| FieldPut(i, oRecord:&(a[1])) } )
         DbUnlock()
      ENDIF
   RETURN lLocked
```

---

#### Dynamic objects (DataObjects)
Even though objects with arbitrary state and behavior can be 
defined through a dynamic class created with ClassCreate() , 
the state and behaviour of an object cannot be changed once its 
class is created. In other words, it is not normally possible to have
different kinds of object instances without first creating a
class.

However, that is exactly what DataObjects are designed for: they are
objects without a class. Even though DataObject instances are created the 
same way as other instances (by executing the :new() method of a DataObject 
class object), each instance can have its own state and behavior.
The following sections discuss several usage scenarios for 
DataObjects. Also demonstrated is a powerful new way of dynamic 
object-oriented programming which is made possible by the unique 
properties of the DataObject class.

**Adding new instance variables**

Adding instance variables to a data object instance is done 
simply by assigning a value to a member. Instead of raising a 
runtime error due to the access of a non-existing member, data 
objects create the corresponding instance variable the first 
time a value is assigned. This behavior is analogous to the 
behaviour of dynamic variables such as privates or publics.

Accessing a member variable which does not exist always returns 
NIL. No runtime error is raised in this case.

The dynamic member mechanism of DataObjects fully supports reflection.
Therefore, IsMemberVar() and 
 :ClassDescribe() reflect 
dynamic members. Likewise, dynamic members are visible in the debugger 
and the macro execution engine. Most importantly, there is no 
performance penalty compared to ordinary/declared members
after the dynamic member is created with the first assignment.

```
   oContact := DataObject():New()
   oContact:LastName  := "Kirk"
   oContact:FirstName := "James"
   ? IsMemberVar(oContact, "lastname")
   ? IsMemberVar(oContact, "fistname")

   ? oContact:Age // NIL
```
**Adding functionality**

In order to add functionality (behavior) to an existing DataObject,
 :defineMethod( <cMessage>, <cFunction>|<bCodeblock> ) 
must be used. Behavior can be implemented using either a code block 
or a function. In both cases, the first parameter passed is the 
DataObject to which the message is sent. Existing behavior
can be redefined in the same fashion.

```
   FUNCTION CalcDisplayName(oSelf)
   RETURN(AllTrim(oSelf:FirstName)+" "+AllTrim(oSelf:LastName))

   oContact:DefineMethod("displayname", "CalcDisplayName")
   ? oContact:DisplayName() // James Kirk
   ? oContact:DisplayName   // NIL

   oContact:DefineMethod("displayname", {||"Mr. "+AllTrim(oSelf:LastName)})
   ? oContact:DisplayName() // Mr. Kirk

```
**Dependent objects**

Sometimes, objects with the same function and member definition
need to be created, for example, if DataObjects are used
to store records of a table or cursor. 
To create objects which are identical in terms of initial state 
and behavior, the method :Copy() can 
be used. In this case, 
the data object instance which defines the desired set of 
members and methods is also referred to as a prototype.
In addition to being identical at the time of creation, data 
objects created from a prototype also retain the same structure
throughout their lifetime. For example, if a new member is 
added to one of the objects, all other data object instances 
simultaneously support that member, too. A redefiniton
of an existing method or the addition of a new method also 
affects all other object instances created using the 
:Copy() method. The following example outlines this behavior.

```
   o1 := DataObject()
   o1:Lastname := "James"
   ? IsMemberVar(o1,"Lastname") // .t.
   ? o1:Lastname                // James
   o2 := o1:Copy()
   ? IsMemberVar(o2,"Lastname") // .t.
   ? o2:Lastname                // James
   o2:Age      := 55
   o2:Lastname := "Scott"

   ? o1:Lastname                // James
   ? IsMemberVar( o1,"age" )    // .t.
   ? o1:Age                     // NIL

   ? o2:Lastname                // Scott
   ? IsMemberVar( o2,"age" )    // .t.
   ? o2:Age                     // 55
```
**Summary**

Working with DataObjects is like using objects of any other 
class. However, DataObjects do not necessarily share the same state 
and behavior as it is the case with ordinary class-based objects. 
Data objects therefore do not give the same guarantee regarding their
exported interface a classes does. 
However, due to their dynamic nature data objects are perfectly suited
for being used as a universal data container in Xbase++ applications.

---

#### Reflection
In object-oriented programing languages reflection allows the inspection 
of classes, interfaces, members and methods at runtime without 
knowing the names of these entities at compile-time. Reflection also 
allows to create new object instances and to execute methods.

Xbase++ as a dynamic language implements reflection using dedicated
methods and functions, but also with language features such as macro 
expansion and code block evaluation.

**Getting information about methods and members**

Using the function IsMemberVar() , it is easy to test if an 
object defines a certain member variable. Similarly, the function 
 IsMethod() determines if a certain method is defined 
in a particular object instance.

More details about an object can be retrieved using the method
 :ClassDescribe() . This
method retrieves a complete description of a class. For example, 
*:classDescribe()* can be used to retrieve an array with the 
names of all exported member variables defined in the class.

**Class names and inheritance**

The method :className() is used to 
retrieve the name of the class an object is an instance of. 
Using :isDerivedFrom() allows 
to test whether an object is an instance of a sub-class of
a given class. :isDerivedFrom() method is generally used to test 
for interface guarantees.

**Dynamically creating object instances**

Using the function ClassObject() , the class object for a 
class can be queried. An alternative way for retrieving a class object 
is by using the macro operator to execute the corresponding class 
function. Once the class object is known, an instance of the class 
can be created by sending :new() to the class object as shown in 
the following example.

```
   // Retrieve class object and create
   // instance
   coAccountManager := ClassObject( "accountmanager" )
   oAccount := coAccountManager:new()
```
**Macros, codeblocks and objects**

The object-oriented programming model fully supports macros and 
code blocks. The following code illustrates different usage 
patterns.

```
   // Macro execution of function
   cSymbol          := "accountmanager"
   coAccountManager := &(cSymbol)()

   // Macro execution of method
   cSymbol          := "new"
   oAccount         := coAccountManager:&(cSymbol)()

   // Execution of method via code block
   cbNew := {|coSelf|coSelf:New()}
   oAccount := Eval( cbNew, coAccountManager )

   // Accessing member variable via macro execution
   ? oAccount:&cSymbol.
```

---

## User Interface and Dialog Concepts
A large part of the program code for most applications is associated
with the user interface and allowing the user to access features of the
application. The operating system offers two operating modes for the user
interface, the VIO mode (Video Input Output Mode) and GUI mode
(Graphic User Interface). The VIO mode is a text based operating mode which is
selected when the full screen mode is active or when a DOS program
is running in a DOS window. The GUI mode is a graphic operating mode. An
example of the GUI mode is the desktop. Xbase++ supports both
operating modes which makes it possible to easily port existing Xbase
programs written for DOS to a 32bit operating system.

To simplify migration of existing DOS Xbase programs from the text based
VIO mode to the GUI mode, Xbase++ also includes a special
"hybrid" mode. In this mode, character based program elements can be
mixed with graphic dialog elements. This allows the programmer to
transition existing text based DOS Xbase programs in a stepwise manner
to applications with a full graphic user interface.

This chapter describes how programs can be created for the different
operating modes and illustrates various concepts for programming user
interfaces. This includes aspects of data input and output for both the
procedural programming of VIO applications and the event driven, object
oriented programming of GUI applications.

Applications in character mode (VIO mode)

Unformatted input and output

Formatted input and output

Keyboard and mouse

The default Get system

Modification of the Get system

Display of tables

Applications in graphics mode (GUI mode)

Basics of Xbase Parts

Windows and relationships

XbpCrt() - The window for hybrid mode

XbpDialog() - The window for GUI mode

Class hierarchy of Xbase Parts

DataRef() - The connection between XBP and DBE

Creating GUI applications

Tasks of AppSys()

The menu system of an application

Tasks of the Main procedure

A DataDialog class for integrating databases

DataDialog and data entry screens

Program control in dialog windows

Touch input

Touch Gestures

Processing touch gestures

Touch input in character mode applications

---

### Applications in character mode (VIO mode)
This section describes the most important commands, functions, and
dialog concepts used in programming VIO applications. With only a few
exceptions, all relevant language elements of Xbase++ are compatible
with Clipper. Programmers familiar with Clipper can just read the
"Keyboard and mouse" and "The default Get system" sections of this
chapter. Note that the functionality of a VIO application is guaranteed
in hybrid mode as well as in GUI mode.

---

#### Unformatted input and output
The simplest form of data input and output is unformatted. Data is input
or output at the current position of the screen cursor or print head.
Xbase++ provides a set of commands for unformatted input and output.
These are listed in the following table:

| Commands for unformatted input and output |  |
|---|---|
| Command | Description |
| ? \| ?? | Output the result of one or more expressions |
| ACCEPT | Input characters at the current cursor position |
| DISPLAY | Output the contents of a database file |
| INPUT | Input an expression at the current cursor position |
| LIST | Output the contents of a database file |
| SET ALTERNATE | Turn output to a file on or off |
| SET COLOR | Set the screen color |
| SET CONSOLE | Turn screen output on or off |
| SET PRINTER | Turn printer output on or off |
| TEXT...ENDTEXT | Output one or more lines of text |
| TYPE | Output the contents of any file |
| WAIT | Input a single character |

The three commands ACCEPT, INPUT and WAIT provide unformatted input.
WAIT accepts a single keystroke while ACCEPT and INPUT allow any number
of characters to be entered. Input via ACCEPT and INPUT is ended when
the user presses the Enter key. Characters entered using INPUT are
considered as an expression and are compiled using the macro operator
(an error in the expression leads to a runtime error). Characters
entered using the ACCEPT command remain unchanged and can be assigned to
a memory variable as a character string.

The most commonly used commands for unformatted output are the single
and the double question marks (? or ??). These are equivalent to the
functions QOut() and QQOut(), respectively. The results of one or more
expressions can be output using these commands. The default output
device is the screen. The results of the expressions can also be saved
in a file (after SET ALTERNATE ON) or sent to a printer (after SET
PRINTER ON). If the command SET CONSOLE OFF is called before output,
screen output is suppressed. After screen output has been suppressed,
the screen output must be reactivated using SET CONSOLE ON after output
to the file and/or printer is complete.

The commands LIST and DISPLAY are both used to output records from a database
file. The command TYPE outputs the contents of any text file. The
options TO PRINTER and TO FILE are valid with all three of these
commands, so simultaneous output to a printer or a file can be performed
without calling SET PRINTER ON or SET ALTERNATE ON. The screen output of
these commands can be suppressed by first calling SET CONSOLE OFF.

The command SET COLOR changes the color for the display of screen
output. The command is not really an output command, but allows the
color of the output to be modified.

Detailed descriptions of the commands for unformatted input and output,
including program examples, are found in the reference documentation.

---

#### Formatted input and output
Formatted input and output allows the exact position on the screen or
printer (the row and column) for data input or output to be specified.
Xbase++ includes commands and functions for formatted input and output.
The commands are translated by the preprocessor to the equivalent
function, which means that the difference between commands and functions
is just a difference in syntax. The command syntax sometimes allow more
readable program code, since many commands imply several function calls
and the command syntax provides additional keywords. The following table
lists the most important functions and commands for formatted input and
output:

| Commands and functions for formatted input and output |  |
|---|---|
| Command/function | Description |
| @ | Position screen cursor and delete screen line |
| @...BOX | Output box on the screen |
| @...CLEAR | Delete screen area |
| @...GET | Input data |
| @...SAY | Output data |
| @...TO | Output box on the screen |
| CLEAR | Delete entire screen |
| Col() | Return column position of screen cursor |
| DispOut() | Output the result of an expression, and update cursor position |
| DispOutAt() | Like DispOut() but cursor position not updated |
| DevOut() | Output expression results on the current output device |
| Row() | Return row position of screen cursor |
| MaxCol() | Return maximum number of columns on the screen |
| MaxRow() | Return maximum number of rows on the screen |
| PCol() | Return current column position of the print head |
| PRow() | Return current row position of the print head |
| SaveScreen() | Save screen area |
| SET DEVICE | Specify current output device |
| SetColor() | Set or return screen color |
| SetPos() | Change screen cursor position |
| SetPrc() | Set row and column coordinates of the print head |
| RestScreen() | Redisplay a saved screen area |

Some of these functions and commands affect only the position of the
screen cursor but are included because the cursor coordinates mark the
position where data is displayed. Other functions and commands manage
the screen itself. In VIO mode, the origin (0, 0) of the coordinate
system is the upper left corner of the screen or window. The lower right
corner (MaxRow(), MaxCol()) represents the largest coordinate values
that are visible. The position of the cursor is set by specifying the
Row() and Col() to either the command @ or the function SetPos(). The
screen is generally cleared using CLEAR at the start of each program
prior to displaying anything for the first time. The commands @...BOX
and @...TO draw boxes on the screen. They are only valid for the screen
and are not available for the printer.

The most important command for formatted output is @...SAY which outputs
the result of an expression. Output using @...SAY can occur on the
screen or on the printer. Formatted output differs from unformatted
output in that simultaneous output on the screen and printer is not
possible. Selecting an output device is done using the command SET
DEVICE (TO PRINTER or TO SCREEN). Output on the printer is at the
current position of the print head which can be set using the functions
PRow() and PCol(). The function SetPrc() resets the internal values for
the row and column coordinates of the print head but does not reposition
the print head.

The command @...SAY can be expanded to include data input using the GET
option. Alternatively, an input field can be defined using the command
@...GET. These commands are used to define one or more data entry fields
prior to the actual data input which occurs within the READ command or
the function ReadModal(). READ and ReadModal() both activate the default
Get system of Xbase++ (see the later section on this).

---

#### Keyboard and mouse
Under an operating system with graphic user interface, the mouse
(not the keyboard) is the
most important input device for controlling the application. Because of
this, running programs or individual modules is not controlled by
program logic but by "events". These events are usually caused by
actions of the user. Events, which come from outside the application,
are temporarily stored by the operating system in an event queue and then sequentially
processed by the application. Some examples of events would be: the
mouse was moved, the right mouse button was clicked, the left mouse
button was double clicked, etc. A keypress is also an event, which shows
that events can come from various devices.

Each event is identified within the program by a numeric code. Each key
has an associated unique numeric value and different mouse events have
different numeric codes. In Xbase++, events are all handled by a group
of event functions, regardless of their origin. There is also a group of
functions and commands which assure language compatibility with Clipper. These
compatibility functions and commands can only respond to the keyboard and they only
consider the keyboard codes defined in Clipper. It should be noted
that the numeric values associated with the various keys in Clipper
do not necessarily match the event codes of the operating system or
Xbase++ and the
old keycodes are offered only for compatibility. A correlation is found
between key codes and ASCII characters only in the range of 0 to 255.
These compatibility functions and commands only consider the key codes defined in
Clipper. The distinction between "event functions" and "keyboard
functions and commands" is also shown in the following tables:

| Event functions supporting both keyboard and mouse input |  |
|---|---|
| Function | Description |
| AppEvent() | Read event and remove it from the queue |
| LastAppEvent() | Return the last event |
| NextAppEvent() | Read next event without removing it from queue |
| PostAppEvent() | Put event into the queue |
| SetAppEvent() | Associate event with a code block |
| SetMouse() | Toggle availability of mouse events on or off |

| Keyboard functions and commands supporting only keyboard input |  |
|---|---|
| Function / Command | Description |
| Inkey() | Read key code |
| KEYBOARD | Write characters into keyboard buffer |
| LastKey() | Return last key code |
| NextKey() | Read next key code |
| SetKey() | Associate key code with a code block |

A detailed description of the compatibility functions can be found in
the reference documentation.

AppEvent() reads events from the queue and also removes them from the
queue. The return value of AppEvent() is the numeric code that uniquely
identifies the event. The function SetMouse(.T.) must have been
previously called for the AppEvent() function to register mouse events
in VIO mode. The following program example is terminated when the right
mouse button is pressed:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent := 0

      CLEAR
      @ 0,0 SAY "Press right mouse button to terminate"
      SetMouse(.T.)                       // register mouse events

      DO WHILE nEvent <> xbeM_RbDown      // event: right mouse button
         nEvent := AppEvent(,,,0)         // wait until event occurs

         IF nEvent < xbeB_Event           // event: keypress
            ? "The event code for the key is:", nEvent
         ELSE
            ? "The event code for the mouse is:" , nEvent
         ENDIF
      ENDDO

   RETURN
```
The large number of possible events makes it impractical to directly
program events using the numeric codes. Instead, the constants defined
in the #include file APPEVENT.CH should be used. These constants all
begin with the prefix xbe (which stands for **xb**ase **e**vent)
followed by an uppercase letter or an underscore. The uppercase letter
identifies the category for the event and the underscore separates the
prefix from the rest of the descriptive event name:

| Event categories |  |  |
|---|---|---|
| Category | Prefix | Example |
| No event | xbe_ | xbe_None |
| Keyboard event | xbeK_ | xbeK_RETURN |
| Base event | xbeB_ | xbeB_Event |
| Mouse event | xbeM_ | xbeM_LbDown |
| Xbase Part event | xbeP_ | xbeP_Activate |

In addition to the return value identifying the event, the function
AppEvent() modifies two parameters that are passed by reference. These
are called "message parameters" and contain additional information about
the event. In an event driven system such as Xbase++, it is often
insufficient to receive only a single event code. For example, it is
generally necessary to know the position of the mouse pointer if the
event is "mouse click". When the function AppEvent() is called, two
parameters must be passed by reference to contain additional information
about the event after AppEvent() returns. If the event is a mouse click,
the coordinates of the mouse pointer are contained in the first message
parameter as an array of two elements. The following example illustrates
this:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent := 0, mp1, nRow, nCol

      CLEAR
      @ 0,0 SAY "Press right mouse button to cancel"
      SetMouse(.T.)                       // register mouse event

      DO WHILE nEvent <> xbeM_RbDown      // event: right mouse button
         nEvent := AppEvent(@mp1,,,0)     // wait until event
                                          // occurs
         IF nEvent < xbeB_Event           // event: keypress
            ? "Event code:", nEvent
         ELSEIF nEvent <> xbeM_Motion     // mouse events exept
                                          // 'mouse moved'
            nRow := mp1[1]                // mouse coordinates
            nCol := mp1[2]
            @ nRow, nCol SAY "The event code is:" + Str(nEvent)
         ENDIF
      ENDDO

   RETURN
```
The variable *mp1* is passed by reference to the function AppEvent().
After each mouse event it contains the row and column coordinates of the
mouse pointer in an array of two elements. In the example, the contents
of the array are assigned to the two variables *nRow* and *nCol*.
The event code is output at this position, unless it is a mouse movement.
The xbeM_Motion event occurs very frequently during mouse movement and
would clutter the screen if displayed.

In VIO mode, the mouse coordinates are the most important information
contained in the message parameters. In many other cases the parameters
contain the value NIL in this operating mode but contain additional
information when Xbase Parts are used (of course, Xbase Parts are not
available in VIO mode) or when user-defined events are created using the
function PostAppEvent(). The following example illustrates the basic
relationship between the functions AppEvent() and PostAppEvent() which
(along with their message parameters) create the basis for event driven
programming:

```
   #include "Appevent.ch"

   #define  xbeU_DrawBox  xbeP_User + 1   // xbeP_User is the base value
   #define  xbeU_Quit     xbeP_User + 2   // for User events

   PROCEDURE Main
      LOCAL nEvent := 0, mp1, mp2

      CLEAR
      @ 0,0 SAY " Draw Box |  QUIT"       // mouse sensitive region
      SetMouse(.T.)                       // register mouse

      DO WHILE .T.                        // infinite event loop
         nEvent := AppEvent( @mp1, @mp2 ,,0 )

         DO CASE
         CASE nEvent == xbeU_DrawBox      // user event
            DrawBox( mp1, mp2 )           // mp1 = Date(), mp2 = Time()
                                          // from PostAppEvent()
         CASE nEvent == xbeU_Quit         // second user event
            QUIT

         CASE nEvent < xbeB_Event         // key was pressed
            @ MaxRow(), 0
            ?? "Key code is:", nEvent

         CASE nEvent == xbeM_LbClick      // left mouse button click
            @ MaxRow(), 0
            ?? "Coordinates are:", mp1[1], mp1[2]

            IF mp1[1]== 0 .AND. mp1[2] <= 21 // in mouse sensitive
                                             // region
               IF mp1[2] <= 15
                  PostAppEvent( xbeU_DrawBox, Date(), Time() )
               ELSE
                  PostAppEvent( xbeU_Quit )
               ENDIF
            ELSE
               @ mp1[1], mp1[2] SAY "No selection made"
            ENDIF

         ENDCASE
      ENDDO

   RETURN

   *********************************      // define position and display
   PROCEDURE DrawBox( dDate, cTime )      // box using mouse clicks
      LOCAL nEvent := 0, mp1, nTop, nLeft, nBottom, nRight

      SAVE SCREEN
      @ 0, 0 SAY "Click on upper left corner of box"

      DO WHILE nEvent <> xbeM_LbClick     // wait for left mouse click
         nEvent := AppEvent( @mp1,,, 0 )
      ENDDO

      nTop  := mp1[1]
      nLeft := mp1[2]

      nEvent := 0
      @ nTop, nLeft SAY "Click on lower right corner of box"

      DO WHILE nEvent <> xbeM_LbClick     // wait for left mouse click
         nEvent := AppEvent( @mp1,,, 0 )

         IF nEvent == xbeM_LbClick .AND. ;
            ( mp1[1] <= nTop .OR. mp1[2] <= nLeft )
            Tone(1000,1)                  // lower right corner
            nEvent := 0                   // is invalid
         ENDIF
      ENDDO

      nBottom  := mp1[1]
      nRight   := mp1[2]

      RESTORE SCREEN
      @ nTop, nLeft TO nBottom, nRight    // output box

      @ nTop+1,nLeft+1 SAY "Date:"        // display values of
      ?? dDate                            // PostAppEvent()
      @ nTop+2,nLeft+1 SAY " Time:"
      ?? cTime

   RETURN
```
In the example, one of the two user-defined events is generated when the
mouse is clicked in the hot spot region of the first screen row. The
mouse coordinates (contained in the message parameter *mp1*) are used
to distinguish whether the xbeU_DrawBox event or the xbeU_Quit event is
placed in the queue by PostAppEvent(). The user-defined event
xbeU_DrawBox receives the return values of Date() and Time() as message
parameters. When this event is retrieved from the queue by AppEvent(),
the message parameters are placed in the variables *mp1* and
*mp2*. These values are passed to the procedure *DrawBox()* and
displayed on the screen by this function.

The program is a simple example showing the logic of event driven
programming. Events are identified by a unique numeric value (using a
#define constant) and additional information about the event is
contained in the two message parameters. The values contained in the two
parameters *mp1* and *mp2* vary depending on the event. The
message parameter values can range from NIL in the simplest case to
complex data structures such as arrays or objects. PostAppEvent() can be
used to place any event in the queue that can then be retrieved from any
place in the program using AppEvent().

---

#### The default Get system
Xbase++ provides a Get system for formatted data input in VIO mode. The
source code of this system is contained in the GETSYS.PRG file. The open
architecture of the Get system offers tremendous possibilities such as
data validation before, during and after data entry. It also offers a
specific place where a programmer can identify and process events that
occur during data input without having to change the basic language
elements for defining input fields.

An input field is most easily created using the command @...SAY...GET.
The data entry itself is started using the command READ:

```
   USE Address ALIAS Addr

   @ 10,10 SAY "First Name:" GET Addr->FIRSTNAME  // define data
   @ 12,10 SAY " Last Name:" GET Addr->LASTNAME   // entry fields

   READ                                           // read input
```
In these four lines a database file is opened, two data entry fields are
defined and input is performed via the READ command. Input is terminated
when the entry in the second field is finished using the Return key or
if the Esc key is pressed during input.

The command syntax is the easiest way to program data entry fields. This
syntax is translated by the preprocessor into code that creates Get
objects and stores them in the *GetList* array. Get objects include
methods that allow the formatted display of values and interactive data
entry. The data entry values can be contained in memory variables or in
field variables. Access to the contents of data entry variables does not
occur directly, but through a code block. This code block is called the
data code block. The data code block is used by the Get object to read
the value of a variable into the Get object's edit buffer and then to
write the modified value back into the variable.

When a Get object has input focus, the user can modify the contents of
the edit buffer. A Get object uses various methods to control cursor
navigation and transfer characters into the edit buffer. Get objects can
also perform data validation before and after data input. Rules for data
validation are specified in code blocks contained in instance variables
of the Get object.

The command @...GET creates a Get object that already contain a code
block to access the specified variable. When Get objects are created
directly using the class method *Get():new()*, a data code block must
be specified. Get objects are stored in an array that is passed to the
function ReadModal(). If the @...GET command is used, the array
referencing the Get objects is contained in the variable *GetList*.
The READ command passes the GetList array to the function ReadModal().
The ReadModal() function is the default edit routine which accesses
various edit and display methods of the Get objects. The default Xbase++
Get system includes the ReadModal() function along with the other
globally visible utility routines listed in the following table:

---

#### Functions of the Get system

| READ Service routines |  |
|---|---|
| Function | Description |
| ReadModal() | Activates data input for all Get objects |
| ReadExit() | Defines termination keys for data entry fields |
| ReadInsert() | Toggles between insert and overwrite mode |
| ReadKill() | Terminates data input for all Get objects in the current GetList array |

| GET Service routines |  |
|---|---|
| Function | Description |
| GetEventReader() | Get Reader for AppEvent() |
| GetHandleEvent() | Allows event processing by current Get object |
| GetPrevalidate() | Prevalidates before a Get object receives focus |
| GetPostvalidate() | Postvalidates before a Get object loses focus |
| GetDoSetkey() | Executes code block which is linked to a key or an event |
| GetActive() | Sets the Get object that has the focus |
| GetKillActive() | Removes focus from the active Get object |
| Getlist() | Determines current GetList array |
| GetlistPos() | Returns position of current Get object in the GetList array |
| GetEnableEvents() | Toggles between Inkey() and AppEvent() |
| GetToMousePos() | Positions cursor in entry field at the mouse pointer |

| Compatibility functions supporting only keyboard entry |  |
|---|---|
| Function | Description |
| GetReader() | Get reader for Inkey() |
| GetApplykey() | Allows keys to be processed by the current Get object |

Two of the functions in the GETSYS.PRG file exist in order to ensure
compatibility with the Clipper Get system. In these functions, the
compatibility function Inkey() is used to retrieve keyboard entry. This
is not compatible with the AppEvent() function which is used to read
Xbase++ events. To make it easier to port existing Clipper
applications to Xbase++, the compatibility functions are used by default
in VIO mode. This means that the Get system reads only the keyboard
using Inkey() and does not process any events. In this default mode, the
Get system is completely compatible with Clipper but the mouse is not
available.

The default setting is switched when SetMouse(.T.) is called before the
first READ command or the first call to ReadModal(). Events in the Get
system are then processed using the functions GetEventReader() and
GetHandleEvent() instead of the functions GetReader() and GetApplykey().
In this setting the mouse is available. The function SetAppEvent() must
be used instead of SetKey() to associate keystrokes with code blocks.
The function GetEnableEvents( .T. | .F.) can also be used to switch
between the compatibility mode and the event driven mode of the Xbase++
Get system.

The service functions of the Get system are rarely needed. The
@...SAY...GET command is sufficient to allow complex data entry screens
to be easily programmed. A detailed knowledge of the additional Get
system functions is required when the default Get system is modified to
meet unique requirements.

---

#### Modification of the Get system
The source code of the Xbase++ Get system is contained in the file
GETSYS.PRG and can be modified in just about any way. Changes should not
be performed in the file itself but in a copy of the file. Before
substantial changes to GETSYS.PRG are performed, other ways to modify
the default behavior to meet individual requirements should be explored.
For example, the instance variable *oGet:reader* contains a code
block that calls a user-defined Get reader that can be used to provide
special features. The Get reader code block must accept one parameter
(the Get object) which must be passed as the first parameter to the
function or procedure that implements the Get reader. The basic approach
to implementing a special Get reader is shown in the following example.
This code uses the compatibility function Inkey() to read keyboard
input. The purpose of the example reader is to handle German language
umlauts and "ß" entered as characters in the entry field. These
characters are translated into their two character equivalents in the
user-defined reader *NoUmlauts()* :

```
   #include "Get.ch"

   **************
   PROCEDURE Main
      LOCAL cName1 := Space(20),  cName2 := Space(20)

      @  8,10 SAY "Input without umlauts and ß"

      @ 10,10 SAY "First Name:" GET cName1 ;    // define Get Reader
                             SEND reader := {|oGet| NoUmlauts(oGet) }
      @ 12,10 SAY " Last Name:" GET cName2 ;
                             SEND reader := {|oGet| NoUmlauts(oGet) }
      READ

   RETURN
```
The definition of these input fields occurred using the command syntax.
The code block which assigns the user-defined Get reader is specified
using the SEND option. In it the reader code block is assigned to the
instance variable *oGet:reader*. The Get reader itself is programmed
in the following procedure:

```
   ***************************
   PROCEDURE NoUmlauts( oGet )
      LOCAL bBlock, cChar, nKey

      IF GetPreValidate( oGet )           // perform prevalidation
         oGet:setFocus()                  // set input focus to Get

         bBlock := {|o,n1,n2| ;           // translate within the code
            GetApplykey(o,n1),;           // block into two characters
            IIf( o:typeOut, NIL, GetApplykey(o,n2) ) }

         DO WHILE oGet:exitState == GE_NOEXIT

            IF oGet:typeOut               // no editable characters
               oGet:exitState := GE_ENTER // right of the cursor
            ENDIF

            DO WHILE oGet:exitState == GE_NOEXIT
               nKey := Inkey(0)           // read keyboard
               cChar:= Chr(nKey)

               DO CASE                  // translate special characters
               CASE cChar == "Ä"
                  Eval( bBlock, oGet, Asc("A"), Asc("e") )
               CASE cChar == "Ö"
                  Eval( bBlock, oGet, Asc("O"), Asc("e") )
               CASE cChar == "Ü"
                  Eval( bBlock, oGet, Asc("U"), Asc("e") )
               CASE cChar == "ä"
                  Eval( bBlock, oGet, Asc("a"), Asc("e") )
               CASE cChar == "ö"
                  Eval( bBlock, oGet, Asc("o"), Asc("e") )
               CASE cChar == "ü"
                  Eval( bBlock, oGet, Asc("u"), Asc("e") )
               CASE cChar == "ß"
                  Eval( bBlock, oGet, Asc("s"), Asc("s") )
               OTHERWISE
                  GetApplykey( oGet, nKey )
               ENDCASE

            ENDDO

            IF ! GetPostValidate( oGet )
               oGet:exitState:= GE_NOEXIT // postvalidation
            ENDIF                         // has failed
         ENDDO

         oGet:killFocus()                 // set back input focus

      ENDIF

   RETURN
```
Within the user-defined Get reader *NoUmlauts()*, keys are read using
Inkey(). The keyboard input is then tested to see if it includes one of
the German language characters Ä, Ö, Ü, ä, ö, ü and ß. If one of these
characters is present, it is translated to the two equivalent characters
Ae, Oe, Ue, ae, oe, ue, or ss. All other characters are passed along
with the Get object to the function GetApplykey() which defines the
default behavior for transferring characters into the edit buffer of Get
objects.

In order to modify this Get reader to use the function AppEvent() for
reading events (instead of just keystrokes), additional variables must
be declared for the message parameters passed by reference to
AppEvent(). Instead of GetApplykey(), the function GetHandleEvent() must
be used for default handling of other events.

---

#### Display of tables
Along with formatted data input using @...SAY...GET with READ or using
Get objects with ReadModal(), displaying an entire table is an important
and frequently used interface feature. A table allows the user to
interactively view large amounts of data. Data in a table is organized
into rows and columns. This data can be from a database file open in a work
area or from an array stored in memory. The TBrowse class and the
TBColumn class are included in Xbase++ to allow tables to be displayed.
These classes are used together but each performs a specific set of
tasks when displaying tables. Table display is possible only through the
combined efforts of objects of both classes. A TBrowse object performs
the screen display and controls the current row and column of a table. A
TBColumn object provides the data for a column of the table displayed by
the Tbrowse object. TBColumn objects must be assigned to the TBrowse
object and are used by the TBrowse object when a user views a table.

| Classes for the display of tables and database files |  |
|---|---|
| Class | Description |
| TBrowse() | Browsing of data that can be represented as a table of rows and columns |
| TBColumn() | Display a single column of data in the browse window of the TBrowse object |

The *TBrowse* and *TBColumn* classes are associated with a set of
functions that exist in Xbase++ only to provide compatibility with
Clipper. The source code for the compatibility functions listed in
the following table are contained in the files DBEDIT.PRG, BROWSYS.PRG
and BROWUTIL.PRG.

| Compatibility functions for the display of tables and database files |  |
|---|---|
| Function | Description |
| Browse() | Browse database file, including DELETE and APPEND |
| DbEdit() | Browse database file with UDF control |
| TBrowseNew() | Create TBrowse object |
| TBrowseDb() | Create TBrowse object for database file |
| TBColumnNew() | Create TBColumn object |

TBrowse objects provide a versatile mechanism for displaying data in the
form of a table. TBrowse objects display tabular data in a defined
section of the screen (the browse window).

Tables are often too large to be entirely displayed on the screen.
TBrowse objects provide methods that allow tables to be viewed
interactively on the screen. The TBrowse class is designed so that an
object of this class does not know anything about the data source it
displays. To display data, a TBrowse object relies on one or more
objects of the TBColumn class to provide the data for individual
columns in the table. A TBrowse object displays the data provided by
the TBColumn objects on the screen. Each TBColumn object deals with
only one column of the associated table. The TBrowse object manages its
own cell cursor and displays the data in the current row and column of
a table (the current cell) in a highlighted color.

A user can position the cell cursor in the table using the cursor keys.
A TBrowse object includes many methods which move the cell cursor. As
soon as the user tries to move the cell cursor out of the Browse window,
the TBrowse object automatically synchronizes the visible data on the
screen with the data of the underlying table and scrolls the data in the
browse window.

Since the data source of the table is not known to the TBrowse object,
three functions must be specified to execute the three basic operations
that can be performed on a table: jump to the start of the table, jump
to the end of the table and change the current row within the table.
These operations are comparable to the file commands GO TOP, GO BOTTOM
and SKIP. These functions are provided to TBrowse objects as code blocks
that are automatically executed within specific methods of the TBrowse
object.

The browse window where the TBrowse object displays tabular data can be
divided into three areas: headers or column titles, data lines
containing the data, and footers at the bottom of each column. Each
area, as well as each individual column, can be optionally delimited by
a separating line.

In contrast to TBrowse objects, TBColumn objects are very simple objects
that contain instance variables but do not have their own methods.
TBColumn objects are needed to provide data for tables displayed using
TBrowse objects and are useless without an associated TBrowse object. A
TBColumn object contains in its instance variable all of the information
required for displaying a single column of a table in the browse window
of the TBrowse object.

The most important TBColumn instance variable (*:block*) contains a
data code block that provides the data from the data source for a column
of data. This code block might access a field variable in a work area,
or a column in an array. TBColumn objects can also control the color of
the data displayed based on its value.

If new values are assigned to the instance variables of a TBColumn
object after the TBrowse object has already displayed data using the
TBColumn object, the method oTBrowse:configure() must be executed to
update the columns in the browse window (see TBrowse class).

---

### Applications in graphics mode (GUI mode)
This section describes the concepts that are important when programming
with Xbase Parts and developing GUI applications. It starts with an
overview of Xbase Parts and how events are processed by code blocks or
callback methods. The XbpCrt() and XbpDialog() classes that provide
objects for managing the application window of an Xbase++ program are
then detailed. XbpCrt windows are suitable for porting existing DOS
programs to a graphic user interface and allow simultaneous text based
and graphic output.
These windows are used in hybrid applications that transition existing
DOS programs to GUI applications in a series of steps. Only graphic
output can occur in XbpDialog windows which are thus used only in
GUI applications.

---

#### Basics of Xbase Parts
Programming graphical user interfaces for applications 
is easily performed using the
Xbase++ object model and system resources available on the Xbase++
language level. Through its "Xbase Parts" (XBPs), Xbase++ offers ways
for the programmer still thinking in procedural terms to create
programs with graphical user interfaces. Xbase Parts provide graphic
dialog elements, like pushbuttons and checkboxes, that can be
integrated into character based applications as well as into pure
graphic applications. All Xbase Parts are based on operating
system resources and fit into the event driven design of the
operating system. In order
to use Xbase Parts the program must be linked for GUI mode. All Xbase
Parts use the same basic mechanisms which are described in this
section.

**What are Xbase Parts?**

XBPs are objects that provide the complex mechanisms of the operating
system on the
Xbase++ language level. A distinction can be made between Xbase Parts
(XBPs) designed for screen interaction with the user and those that are
used only for graphic output or are not visible. The second group of
XBPs is described in the chapter "The Xbase++ Graphics Engine (GRA)"
and is not discussed in this chapter. The XBPs for user interaction each
provide a single dialog element as a graphic component. For this reason,
XBPs can only be used in a program that is linked for the GUI mode. In
Xbase++, there are Xbase Parts for windows, pushbuttons, checkboxes,
data entry fields, etc., as well as standard dialogs for such tasks as
selecting fonts or files.

**The life cycle of Xbase-Parts**

All XBPs are subject to what is called the "life cycle", which
distinguishes them from other objects like TBrowse objects or Thread
objects. All objects, including XBP objects are created from their class
object using the method *:new()*. However, if the object is an XBP
object it is not yet capable of doing anything except requesting system
resources from the operating system. This is done using the method *:create()*. An
XBP is operational only after execution of the *:create()* method.
The following program code is an example of this process for a
pushbutton:

```
   // create object for XBP and specify coordinates
   oButton := XbpPushButton():new( , , {10,20}, {80,30} )

   // define variables for configuring system resources: in this
   // case the text which is displayed on the pushbutton
   oButton:caption := " Delete "

   // request system resource
   oButton:create()
```
These lines show the basic process for creating an operational XBP. The
object is first created using the class method *:new()*. Then values
are assigned to the instance variables used to configure the system
resource, and finally *:create()* is used to request the system
resource from the operating system (in this case, a pushbutton). It is important to
distinguish between *:new()* and *:create()*. Both methods must be
called to generate an operational Xbase Part. The *:new()* method
generates the object and the *:create()* method requests system
resources. Most XBPs use instance variables only to configure
the system resource. Assigning values to instance variables used for
configuration must occur before the *:create()* method is called.

The system resource can be reconfigured after an XBP is created and has
requested the system resource from the operating system. If new values
are assigned to
the instance variables used for configuration of the system resource,
the method *:configure()* must be called to implement the changes.
The following shows an example:

```
// reconfigure a loaded system resource
   oButton:caption := " Recall "
   oButton:configure()
```
The text (or caption) displayed on the pushbutton is part of the
"pushbutton" system resource. In order to change it, the system resource
must be reconfigured. The XBP method *:configure()* is used to
accomplish this (and is one of the "life cycle" methods of an XBP).

The last method in the "life cycle" of an XBP is *:destroy()*. This
method releases the system resources that were requested from the
operating system by the method *:create()*. This renders the XBP
non-operational but it remains in existence and can request system
resources again. In other words, the method *:destroy()* has no
influence on the object created using *:new()*, but releases the
system resources requested using *:create()*. The following diagram
illustrates the "life cycle" of an Xbase Part and clarifies when each of
the methods are called:

The method *:destroy()* is generally not needed. However, it can be
used to explicitly release memory intensive system resources (for
example, bitmaps). System resources are implicitly released as soon as
there are no further references to the Xbase Part object. In this case,
an Xbase Part is handled like any other memory variable and is removed
from memory by the garbage collector.

**Important:** As long as the *:create()* method has not been called
an XBP is unable to execute any other method (there are some rare
exceptions which are explicitly outlined). Immediately after the call to
*:new()* it is only possible to assign values to instance variables
which are used to configure system resources. Only after the system
resource has been retrieved from the operating system using *:create()*
an XBP is fully functional. Then it can execute all available methods
except *:create()*. This method can be called again only after a call
to the *:destroy()* method which releases system resources.

**Xbase Parts and events**

XBPs are seamlessly inserted into the message stream used to control a
GUI application. Messages identify the events that have taken
place. Examples of events that a program would receive are keyboard
entry and mouse clicks. Events such as these are read using the function
AppEvent(), which returns a numeric event code
(see "Keyboard and mouse"
in the section "Applications in character mode" of this chapter). The
function AppEvent() plays a central role in controlling the Xbase Parts
that provide graphic dialog elements. The following program code shows
the basic relationship:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp

      // create first pushbutton
      oXbp:= XbpPushButton():new()
      oXbp:caption := "A"
      oXbp:create( , , {10,20}, {100,40} )
      oXbp:activate := {|| QOut( "Pushbutton A" ) }

      // create second pushbutton
      oXbp := XbpPushButton():new()
      oXbp:caption := "B"
      oXbp:create( , , {150,20}, {100,40} )
      oXbp:activate := {|| QOut( "Pushbutton B" ) }

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN
```
In this example, two pushbuttons are created and the entire program
control lies within a single DO WHILE loop (the event loop). In this
event loop, events are read from the event queue using AppEvent(). The
third parameter passed by reference to the function is assigned a
reference to the addressee for the event. The addressee might be the
window or one of the pushbuttons. The event is processed in the
*:handleEvent()* method of this addressee object. Each pushbutton has
an "activate" code block that is automatically executed within the
*:handleEvent()* method when a pushbutton is clicked with the mouse.
Within these code blocks a character is output on the screen using
QOut(). The following illustration shows what the output on the screen
might look like if each of the two pushbuttons were clicked several
times:

***Output from the example program***

An important point shown in the example program is that the function
AppEvent() in the event loop not only reads the event from the event
queue, but also determines the addressee for the event. The addressee
is always an Xbase Part and each XBP includes the method
*:handleEvent()*. Three parameters are always passed by reference to
the *:handleEvent()* method: the numeric event code and the two
message parameters. When the message is processed within the
*:handleEvent()* method, the code block stored in the *:activate*
instance variable of the pushbutton is executed. This code block
contains the XBP's reaction to the specific event. When the left mouse
button is clicked on a pushbutton, the xbeP_Activate event is generated
and the numeric event code (corresponding to a #define constant) is
returned by AppEvent(). When this numeric code is passed on to
*:handleEvent()*, the method executes the code block contained in
the instance variable *:activate*.

For each XBP there are many instance variables that can contain code
blocks that are executed in response to specific events. The event is
first read from the event queue using AppEvent(). Then the reaction
occurs when the code block provided for the event is executed. This
sequence of events is called a "callback" approach. For this reason, all
instance variables that contain code blocks defining reactions to events
are referred to as "callback slots". A callback slot contains either the
value NIL or a code block to be executed by the *:handleEvent()*
method when the specific event occurs. The following tables list the
#define constants of predefined events for user interaction and the
corresponding callback slots available for all XBPs:

| Default events which are processed by Xbase Parts - Mouse events |  |  |
|---|---|---|
| Event code | Callback slot | Description |
| xbeM_LbClick | :LbClick | Click left button |
| xbeM_LbDblClick | :LbDblClick | Double click left button |
| xbeM_LbDown | :LbDown | Left button pressed |
| xbeM_LbUp | :LbUp | Left button released |
| xbeM_MbClick | :MbClick | Click middle button |
| xbeM_MbDblClick | :MbDblClick | Double click middle button |
| xbeM_MbDown | :MbDown | Middle button pressed |
| xbeM_MbUp | :MbUp | Middle button released |
| xbeM_Motion | :Motion | Mouse moved |
| xbeM_RbClick | :RbClick | Click right button |
| xbeM_RbDblClick | :RbDblClick | Double click right button |
| xbeM_RbDown | :RbDown | Right button pressed |
| xbeM_RbUp | :RbUp | Right button released |

| Default events which are processed by Xbase Parts - Other events |  |  |
|---|---|---|
| Event code | Callback slot | Description |
| xbeP_Keyboard | :Keyboard | Keyboard entry occurred |
| xbeP_HelpRequest | :HelpRequest | Help requested |
| xbeP_SetInputFocus | :SetInputFocus | Input focus granted |
| xbeP_KillInputFocus | :KillInputFocus | Input focus lost |
| xbeP_Move | :Move | XBP moved |
| xbeP_Paint | :Paint | XBP redrawn |
| xbeP_Quit | :Quit | Application terminated |
| xbeP_Resize | :Resize | Size of XBP changed |

The callback slots in this table are included in all XBPs and allow user
interaction by processing events. Many XBPs have additional callback
slots for events that only occur with specific XBPs. For example,
pushbuttons have the *:activate* callback slot, that can contain a
code block to execute in response to the xbeP_Activate event. This
callback slot is not present in other XBPs.

In summary, the example program above shows the basic process for
programming using Xbase Parts. An XBP is created and receives the
"knowledge" of how it should react to events through the code blocks
that are assigned to the callback slots. The *:handleEvent()* method
processes events and executes the corresponding code block. The program
is controlled in the event loop where events are read using AppEvent().
This function also determines which Xbase Part is to process each
event. In the end, the application is controlled entirely by the user
who generates the events.

**Callback methods for processing events**

The preceding section presents the basic approach to processing events
with XBPs and describes the simple model where the reaction to an event
is defined by a code block assigned to one of the predefined callback
slots. Xbase++ also offers a second model. Although this model is more
complicated, it has broader capabilities for processing events. This
approach utilizes callback methods. Along with each callback slot, Xbase
Parts contains a callback method of the same name that is executed
instead of the code block contained in the callback slot. Like the
callback code block, the corresponding callback method is also executed
by the method *:handleEvent()* for each event it receives. Callback
methods within the predefined XBPs do not execute any code. They are
available for user-defined XBPs where the reaction to an event is
programmed as a method rather than as a code block. The following
example program demonstrates this approach. Its effect is the same as
the example in the previous section and it displays the same results on
the screen:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp
      SetColor("N/W")
      CLS

      // create user-defined pushbuttons
      MyPushButton():new( "A", { 10,20}, {100,40} ):create()
      MyPushButton():new( "B", {150,20}, {100,40} ):create()

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN

   // user-defined pushbutton
   CLASS MyPushbutton FROM XbpPushbutton
      EXPORTED:
      METHOD init, activate
   ENDCLASS

   // initialize superclass and self
   METHOD MyPushbutton:init( cCaption, aPos, aSize )
      ::XbpPushButton:init(,, aPos, aSize )
      ::caption := cCaption
   RETURN self

   // callback method for the event xbeP_Activate
   METHOD MyPushbutton:activate
      QOut( "Pushbutton ", ::caption )
   RETURN self
```
This program differs from the example in the previous section in a
couple of ways. The Main procedure is abbreviated and the MyPushButton
class is instantiated instead of the XbpPushButton class. The method
*:activate()* has been redefined in the user-defined class
MyPushButton to produce output using QOut(). In the previous example,
the output was programmed within callback code blocks. The role of the
callback code blocks in the previous example is replaced by the
callback method *:activate()* in this example. The method
*:activate()* is then executed when the left mouse button is clicked
on either one of the two pushbuttons. Callback methods are used to
process events in user-defined Xbase Parts that are inherited from
existing XBPs. They generally replace the code in callback code blocks
and require that the new class be derived from an existing Xbase Part.
The callback method of the new class contains the program code that is
executed when a specific event occurs. When a callback method is
defined, a code block generally should not also be assigned to the
callback slot of the same name, since it would then be executed after
the callback method.

**Instance variables and methods existing in all Xbase Parts**

All Xbase Parts, even those that do not process events or have a visual
representation, include the instance variable *:cargo*. This instance
variable is not used by any Xbase Part but allows user-defined data to
be contained in the XBP without requiring that a new class be created.

XBPS also include the *:status()* method, which returns the current
condition of an XBP in its life cycle. This method returns a numeric
value corresponding to a #define constant from the XBP.CH file. The
possible return values are listed in the following table:

| Constants for the return value of :status() |  |
|---|---|
| Constant | Description |
| XBP_STAT_INIT | Xbase Part initialized |
| XBP_STAT_CREATE | System resources request successful |
| XBP_STAT_FAILURE | System resources could not be provided |

The method *:status()* is mainly useful for debugging purposes. It can be
called after the method *:create()* to determine whether the system
resources were provided for an Xbase Part.

---

#### Windows and relationships
All output in a GUI application occurs in a window on the screen. The
general meaning of the term "window" is a rectangular screen area
containing a graphic display. The application window visible on the
screen actually consists of a frame and a number of additional windows.
All Xbase Parts that have a visible representation are windows in the
sense of this broader definition.

The program itself runs in an application window which limits the area
that an application uses on the screen. The application window contains
dialog elements (Xbase Parts) that also represent windows. Each GUI
application is made up of many windows. A hierarchical relationship
exists between these windows and is described using the terms "parent"
and "child". A parent window provides the display area for child
windows and child windows are contained in the parent window.

The parent-child relationship between windows represents a physical
relationship and is the most important relationship in programming using
Xbase Parts. Returning to the example from the previous section, the
pushbuttons are children of the application window and are contained in
it. Viewed from the other direction, the application window is the
parent of the two pushbuttons and contains the Xbase Parts. This
relationship is very significant in processing keyboard events. Whenever
a child XBP receives a key that it is not able to process or does not
understand, the event is sent on to the parent for processing. A
modification of the example in the previous section illustrates this
relationship:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp
      SetColor("N/W")
      CLS

      // get application window
      oXbp := SetAppWindow()

      // display character corresponding to key pressed
      oXbp:KeyBoard := {|mp1| QQOut( Chr(mp1) ) }

      // create user-defined pushbuttons
      MyPushButton():new( "A", { 10,20}, {100,40} ):create()
      MyPushButton():new( "B", {150,20}, {100,40} ):create()

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN
```
In this example, the application window is determined using the function
SetAppWindow(). The application window is assigned a callback code block
for the event xbeP_Keyboard. Any keys that the pushbuttons cannot
process are output as characters in the window. The display on the
screen might appear as follows:

***Display of example program***

Pushbutton "B" has input focus. A pushbutton processes the space
bar itself and is activated by this key. In the example the string
"Input via keyboard" was entered and only the blank spaces were
recognized by the pushbutton. Any other characters input
from the keyboard are not understood by the pushbutton, and are instead
processed by the parent of the pushbutton. The callback code block
assigned to the *:keyBoard* instance variable in the application window
uses QQOut() to display the keyboard character that was pressed.

**The child list**

Relations between windows, or Xbase Parts, respectively, are managed
by the XbpPartHandler class. It is the root class for all XBPs having
a visual representation. When an XBP executes the *:create()*
method, the object is automatically added to an internal array of its
parent window: the child list. The child list references all XBPs 
contained in a window.

**Note:** The child list array is returned by the
*:childList()* method.

Therefore, in a program it is sufficient
to assign the reference of the application window to a variable in order
to be able to access all contained XBPs. These are added to the child
list array in the same order as they execute the *:create()* method.
If the creation order is known an XBP can be retrieved using a numeric
index. For example:

```
    oButton := oXbp:childList()[2]
    ? oButton:caption                  // result: B
```
In the example program, the pushbutton "B" is created second. It is
referenced in the second element of the child list array of the
application window.

**Overlapping XBPs**

On the one hand, the creation order of XBPs determines their position in
a parent window's child list. On the other hand, it determines the order
of display. The XBP which executes its *:create()* method first is
displayed first, too. The one created last is displayed last. Therefore,
it appears in front of all other XBPs. This aspect becomes important
when XBPs have the same positions in a window or are overlapping each other.
This is the case when XBPs are grouped visually by a surrounding frame.
For instance, if single line entry fields (XbpSLE) are to be grouped by
a static frame (XbpStatic), the frame must be created first and then the
entry fields are to be positioned inside the frame.

Additional information about the relationships between windows can be
found in the reference documentation for this class.
At this point, two Xbase Parts which may be used as the first or highest
parent in the parent-child hierarchy of a GUI application need to be
described first. These provide the application window. The application
window manages the area on the screen where all output of a PM
application occurs and where all other Xbase Parts are displayed (an
exception is MDI applications which can have several application
windows). The application window for a GUI application is created in the
function AppSys() when the Xbase++ program starts. The source code for
AppSys() is contained in the file ..\SOURCE\SYS\APPSYS.PRG. A
window of the XbpCrt class is generated by default and allows both
text-based and graphic output. However, the function AppSys() can be
modified so that the application window is provided as an object of the
XbpDialog class. In this case, only graphic output is possible.

---

#### XbpCrt() - The window for hybrid mode
The default application window used by a GUI application is an XbpCrt
window. This type of window is a hybrid between text mode (VIO mode) and
graphics mode. It was created for Xbase++ to allow a seamless
migration from DOS applications (Clipper programs) to a 32bit
operating system with graphic user interface. Within an XbpCrt window, data can be output
using pure text oriented functions like DispOut() or QOut() as well as pure
graphic output using functions of the GRA engine. An XbpCrt window
combines the text mode capabilities of a VIO application with the
graphics mode capabilities of a GUI application. This combined form is
called "hybrid mode", and allows stepwise porting of existing DOS text
mode applications into 32bit GUI applications.

An XbpCrt window allows graphic and text oriented output. Also, Xbase
Parts can be displayed in XbpCrt windows so that a program originally
developed under DOS can be transitioned step by step into a GUI
application. Special adaptations for processing events are not required,
since an XbpCrt window performs these tasks independently. As an
example, consider a simple program created using a purely procedural
approach that implements data entry using a series of Get objects. The
current record is changed during input via the F6 and F7 function keys:

```
   #include "Inkey.ch"

   PROCEDURE Main

      SetColor( "N/W,W+/N" )
      CLS
      @ MaxRow()-1, 2 SAY "<F6>-Next  <F7>-Previous"

      SetKey( K_F6, {|| DbSkip( 1), RefreshGetList() } )
      SetKey( K_F7, {|| DbSkip(-1), RefreshGetList() } )

      USE Customer EXCLUSIVE

      DO WHILE LastKey() <> K_ESC
         @ 3,1 SAY "First Name:" GET Customer->FIRSTNAME
         @ 5,1 SAY "Last Name :" GET Customer->LASTNAME
         READ
      ENDDO
   RETURN

   PROCEDURE RefreshGetList
      AEval( GetList, {|oGet| oGet:reset() , ;
                              oGet:display() } )
   RETURN
```
The program logic for changing records is implemented via code blocks
that are associated with function keys using SetKey(). The
function keys that are linked to code blocks are ideal candidates for
replacement with pushbuttons in a hybrid mode application. This would
help give the text mode application a more GUI look. Pushbuttons are
easily added to the XbpCrt window. The two pushbuttons just need to be
created in the Main procedure and replace the function SetKey():

```
   #include "Inkey.ch"

   PROCEDURE Main
      LOCAL oXbp
      SetColor( "N/W,W+/N" )
      CLS

      SetMouse(.T.)
      oXbp:= XbpPushButton():new()
      oXbp:caption := "Next"
      oXbp:activate:= {|| DbSkip( 1), RefreshGetList() }
      oXbp:create( ,, {10,10}, {90,30})

      oXbp:= XbpPushButton():new()
      oXbp:caption := "Previous"
      oXbp:activate:= {|| DbSkip(-1), RefreshGetList() }
      oXbp:create( ,, {110,10}, {90,30})

      USE Customer EXCLUSIVE

      DO WHILE LastKey() <> K_ESC
         @ 3,1 SAY "First Name:" GET Customer->FIRSTNAME
         @ 5,1 SAY "Last Name :" GET Customer->LASTNAME
         READ
      ENDDO
   RETURN
```
The result of this change in the example program is shown in the next
illustration:

***Migration from text mode to a hybrid application***

There are a couple of important points in these two examples. First,
only control of database movement is handled by objects of the
XbpPushButton() class. The actual logic of the data input screen is not
changed and the program still appears to be procedural. It is now
somewhat more event driven, but only the task of handling pushbutton
events is assumed by the XbpCrt window. The call to the function
SetMouse(.T.) at the start of the second example causes the Get entry
fields to react to mouse events. This means that within the Get system
events are retrieved using AppEvent() instead of the compatibility
function Inkey(). This process offers a very easy way to port existing
DOS applications into a GUI environment in a stepwise manner. As another
example, all @...PROMPT / MENU TO commands for program control are
easily transitioned to a menu system with a main menu appearing as a
menu bar at the top of the XbpCrt window.

The modified program shows another characteristic of an XbpCrt window:
text mode row and column coordinates with an origin in the upper left
corner of the window can be used as well as graphic xy coordinates with
the origin at the bottom left (the pushbuttons are positioned in the
window based on xy coordinates). Within an XbpCrt window dialog
functions like AChoice() or MemoEdit() can be used and their output can
be displayed next to graphic output such as Xbase Parts, bitmaps or a
bar chart. The XbpCrt window also supports the text mode color system
along with graphics mode colors which means that colors can be set using
SetColor() or GraSetColor().

Since an XbpCrt window also allows text oriented output, its maximum
size is limited to the function values of MaxRow() and MaxCol(). The
default window size is 25 text lines and 80 columns corresponding to
the size of a text screen. On the OS/2 platform, the size of the screen
can be reduced using the mouse, but it cannot be made larger than MaxRow()
and MaxCol(). This is not possible on the Windows platfroms. However,
the size of a text mode window can be set when creating an XbpCrt window
to any number of rows and columns desired.

In summary, all commands and functions in the scope of the Clipper
language and the additional functionality of Xbase++ and Xbase Parts can
be used in an XbpCrt window. An XbpCrt window is created for the
exclusive purpose of allowing an easy way to port existing DOS
applications to the GUI environment.
This has the advantage of allowing the seamless migration of
existing text mode applications to GUI. The disadvantage of this
approach is the increased memory requirement of an XbpCrt window as
opposed to a dialog window that does not allow text based output. The
increased memory requirement of an XbpCrt window is inevitably paid for
in a loss of performance. For this reason, it is recommended that new
development of applications under Xbase++ not use the XbpCrt window.
This is accomplished by modifying the function AppSys() in APPSYS.PRG to
create an object of the XbpDialog() class as the application window.

---

#### XbpDialog() - The window for GUI mode
The class XbpDialog() provides an application window for pure graphic
mode. Text based output is not possible in these dialog windows. This
means that all output commands and functions that perform text based
screen output under Clipper can no longer be used. Screen output
occurs in a dialog window using only Xbase Parts and the functions of
the GRA engine. XbpDialog objects are used to program pure
GUI applications that are optimized for the operating system and use most
of its capabilities.

Before continuing the discussion of the XbpDialog object, it is
worthwhile to clarify which functions and commands are no longer
available. The commands and functions listed in the following table can
not be used if the current window is an XbpDialog object:

| Commands and functions that cannot be used in dialog windows |  |  |  |
|---|---|---|---|
| Commands |  | Functions |  |
| ? \| ?? | SET CURSOR | AChoice() | QOut() \| QQOut() |
| @...BOX | SET DELIMITERS | Alert() | Read...() |
| @...CLEAR | SET INTENSITY | Browse() | RestScreen() |
| @...GET | SET MESSAGE | Col() | Row() |
| @...PROMPT | SET SCOREBOARD | ColorSelect() | SaveScreen() |
| @...SAY | SET WRAP | DbEdit() | Scroll() |
| @...TO | TEXT | DevOut() | SetBlink() |
| ACCEPT | TYPE | DevOutPict() | SetColor() |
| CLEAR ALL | WAIT | DevPos() | SetCursor() |
| CLEAR GETS |  | DispBegin() | SetMode() |
| CLEAR SCREEN |  | DispCount() | SetMouse() |
| DISPLAY |  | DispEnd() | SetPos() |
| INPUT |  | DispOut() | TBApplyKey() |
| LIST |  | DispOutAt() | TBColumn() |
| MENU TO |  | Get() | TBColumnNew() |
| READ |  | Get...() | TBHandleEvent() |
| RESTORE SCREEN |  | GetNew() | TBrowse() |
| SAVE SCREEN |  | MaxCol() | TBrowseDb() |
| SET COLOR |  | MaxRow() | TBrowseNew() |
| SET CONSOLE |  | MemoEdit() | TBtoMousePos() |

All of the commands and functions affecting the cursor are no longer
available, since the cursor as it is used in text mode does not exist in
graphics mode. Similarly, the commands and functions that manipulate the
text mode screen (such as SaveScreen(), DispBegin(), Scroll() and
RESTORE SCREEN) cannot be used in a dialog window which operates in
graphics mode. Xbase Parts and functions of the GRA engine are used in
place of these text based output functions and commands.

Along with these commands and functions there are two other small groups
of functions. The first represents compatibility functions that should
no longer be used. The second group of functions only operate if the
printer has been set as the output device using the command SET DEVICE
TO PRINTER. The following table gives an overview:

| Commands and functions which are not to be used in dialog windows |  |
|---|---|
| Command/Function | Only usable with SET DEVICE TO PRINTER |
| SET KEY | DevOut() |
| Inkey() | DevOutPict() |
| SetKey() | DevPos() |
| LastKey() | PRow() |
| NextKey() | PCol() |
| IsPrinter() |  |

In order for the application window to be provided as a graphics dialog
window, an XbpDialog object needs to be created in the function
AppSys(). This function is normally executed prior to the call of the
MAIN procedure. The default source code for AppSys() appears in the
APPSYS.PRG file, but it can be included in another file if it is linked
to the executable file. The following lines are taken from the example
program SDIDEMO.PRG (the example is shortened) and give an example of
modifications made to AppSys():

```
   ********************************************************************
   * Example for AppSys() in an SDI application
   * The function is executed prior to Main()
   ********************************************************************
   PROCEDURE AppSys
      LOCAL oDlg, oXbp, aPos[2], aSize, nHeight:=400, nWidth := 615

      // Get size of desktop window
      // to center the application window
      aSize    := SetAppWindow():currentSize()
      aPos[1]  := Int( (aSize[1]-nWidth ) / 2 )
      aPos[2]  := Int( (aSize[2]-nHeight) / 2 )

      // Create application window
      oDlg := XbpDialog():new()
      oDlg:title := "Toys & Fun Inc. [Xbase++ - SDI Demo]"
      oDlg:border:= XBPDLG_THINBORDER
      oDlg:create( ,, aPos, {nWidth, nHeight},, .F. )

      // Set background color for drawing area
      oDlg:drawingArea:SetColorBG( GRA_CLR_PALEGRAY )

      // Select font
      oDlg:drawingArea:SetFontCompoundName( "8.Helv.normal" )

      // Display application window and set focus to it
      oDlg:show()
      SetAppWindow( oDlg )
      SetAppFocus ( oDlg )

   RETURN
```
In this procedure, a reference to the desktop window is returned by the
function SetAppWindow() and is used to determine its size. This allows
the Xbase++ application window to be centered on the screen when opened,
regardless of the screen resolution. The dialog window created in the
example has a fixed size, because the box type XBPDLG_THINBORDER does
not allow the user to change the size of the window. This is the
simplest variation, since changing the size of the application window
also involves repositioning or redimensioning the dialog elements (XBPs)
contained in the window.

After the dialog window has been created, it is recommended that the
background color for the drawing area be set. This also sets the
background color for text displayed as captions for XBPs such as
XbpStatic, XbpRadioButton or XbpCheckBox. The method *:setColorBG()*
returns the color of the drawing area and sets the default color used
for displaying all XBPs with captions.

**The drawing area of XbpDialog**

The background color is set using the method *:setColorBG()*. This
method is not executed by the XbpDialog object in the example, but by
an object contained in the instance variable *:drawingArea*. This is
because the XbpDialog objects contain additional objects of the
XbpIWindow class. Objects of this class provide implicit windows that
do not have a title bar or a frame, but that manage rectangular screen
areas. An XbpDialog object basically consists of a frame that limits
the screen area which is available for an application. The title bar of
the dialog window as it appears on the screen is a window, as is the
drawing area within the dialog. Both these windows are implicit windows
of the XbpDialog object. They are objects of the XbpIWindow class and
are contained in the instance variables *:titleBarArea* and
*:drawingArea*. The drawing area of the XbpDialog object plays an
important role when programming with dialog windows.

**Important:** Each dialog element (XBP) that is displayed in a dialog window must

have *:drawingArea* as the parent rather than the XbpDialog object
itself. Otherwise the sizeable border of the dialog window becomes
the parent and an XBP would be visible only in this 2-8 pixel wide frame.

For example, if a pushbutton is to be displayed in a dialog window, it
must be a child of the drawing area (*:drawingArea*) of the
XbpDialog object. This is a difference between how a dialog window
works and an XbpCrt window which can itself act as parent. An XbpDialog
object is the parent of only the two implicit windows that manage the
drawing area and the title bar. Both of these windows are accessible
through instance variables of the XbpDialog object. An example of
displaying a pushbutton in a dialog window is shown in the following
program code:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp

      // Create pushbutton
      oXbp:= XbpPushButton():new( SetAppWindow():drawingArea )
      oXbp:caption := "Cancel"
      oXbp:create( , , {10,20}, {100,40} )
      oXbp:activate := {|| PostAppEvent( xbeP_Close) }

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN
```
Here the parent for the pushbutton is specified in the call to a
method. The function SetAppWindow() returns the XbpDialog object created
in AppSys() and a reference to its drawing area is passed to
the pushbutton method *:new()*. If the drawing area is not specified
as the parent for Xbase Parts, it inevitably leads to an error in the
display or no display at all within the dialog window. It is important
to remember that with XbpDialog objects the drawing area
(*oXbpDialog:drawingArea*) must be set as the parent, not the
XbpDialog object itself.

---

#### Class hierarchy of Xbase Parts
This section gives an overview of the class hierarchy of Xbase Parts.
The relationship between different Xbase Parts is illustrated in the
illustration below as well as which XBPs utilize the capabilities of another
class. The classes marked with "[A]" are abstract classes which cannot
themselves be instantiated on the Xbase++ language level. All Xbase Parts
that have a visible representation are derived from the XbpPartHandler
class. The XbpPartHandler class implements the parent-child relationship
and defines the method *:handleEvent()*.

---

#### DataRef() - The connection between XBP and DBE
In the class hierarchy of Xbase Parts, nine classes are derived not only
from XbpPartHandler or XbpWindow but also from the DataRef class. The
DataRef class provides objects that reference data. It provides data
from either a memory variable or a field variable for use in an XBP. All
Xbase Parts that can modify data also have DataRef as a superclass. The
DataRef class provides services for accessing data. In the simplest
case, this data is a value that only exists in the edit buffer of an
Xbase Part and is changed there. The following Xbase Parts use an edit
buffer for storing data:

| Xbase-Parts derived from DataRef (XBPs with edit buffer) |  |
|---|---|
| XBP | Data type in the edit buffer |
| XbpSLE | Unformatted character string (single line) |
| XbpMLE | Formatted character string (multiline) |
| Xbp3State | Numeric value (0, 1, 2) |
| XbpCheckBox | Logical value |
| XbpRadioButton | Logical value |
| XbpSpinButton | Numeric value (in the limits Min and Max) |
| XbpListBox | Array (numeric position of the selected entries) |
| XbpComboBox | Array and character string (special case) |
| XbpScrollBar | Numeric value (-2^15 to +2^15) |

Access to data stored in the edit buffer of an Xbase Part occurs in the
method *:getData()* which is implemented in the DataRef class.
*:getData()* returns the value in the edit buffer. In the following
example, an entry field is created and after each keypress the current
contents of the edit buffer are displayed:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp

      CLS                                   // This is an XbpCrt window

      // Create entry field
      oXbp:= XbpSLE():new()
      oXbp:create( , , {50,50}, {100,30} )
      oXbp:keyBoard := {|mp1, mp2, obj|;
          IIf( mp1== xbeK_ESC, ;            // Esc key was pressed
               PostAppEvent( xbeP_Close), ; // terminate program
               QOut( obj:getData() )    ) } // display buffer

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN
```
In the example, the contents of the edit buffer of the XbpSLE object are
read in the code block assigned to the *:keyBoard* callback slot.
This code block is evaluated after each keypress and receives the XbpSLE
object as the third parameter *obj*.

The example illustrates that managing and changing data in a program
just requires Xbase Parts that include an edit buffer. The value to be
edited is stored in this edit buffer. Generally, no other memory
variable referencing the value is needed.

The DataRef class provides the instance variable *:dataLink* to link
an Xbase Part to a database field in order to display or change field
variables. A data code block that defines how to access a database field
can be assigned to this instance variable. This data code block provides
the connection between an Xbase Part, a field variable and
DatabaseEngine. The following example uses an XbpSLE object to access a
database field:

```
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp, oSLE
      FIELD LASTNAME

      // open database (for exclusive access)
      USE Customer EXCLUSIVE

      // create entry field
      oSLE := XbpSLE():new()
      oSLE:create( ,, {50,100}, {100,30} )

      // reference database field
      oSLE:dataLink := {|x| IIf( x==NIL, LASTNAME, LASTNAME:=x ) }

      // copy database field into SLE
      oSLE:setData()

      // Pushbutton to cancel program
      oXbp := XbpPushButton():new()
      oXbp:caption := "Cancel"
      oXbp:create( , , {50,50}, {80,30} )
      oXbp:activate := {|| PostAppEvent( xbeP_Close ) }

      // Pushbutton to go to next record
      oXbp := XbpPushButton():new()
      oXbp:caption := "Next"
      oXbp:create( ,, {150,50}, {80,30} )
      oXbp:activate := {|| oSLE:getData(), ;  // write data
                           DbSkip( 1 )   , ;  // skip forwards
                           oSLE:setData()  }  // read new data

      // Pushbutton: go to previous record
      oXbp := XbpPushButton():new()
      oXbp:caption := "Previous"
      oXbp:create( ,, {250,50}, {80,30} )
      oXbp:activate := {|| oSLE:getData(), ;  // write data
                           DbSkip( -1 )  , ;  // skip backwards
                           oSLE:setData()  }  // read new data

      // Event loop
      nEvent := 0
      DO WHILE nEvent <> xbeP_Close
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN
```
The example is a little more complex because it creates three kinds of
dialog elements: an XbpSLE object that can edit a database field, a
pushbutton to cancel the program and two pushbuttons to perform database
navigation. One of the most important elements in this example is the
data code block assigned to the instance variable *:dataLink*. This
code block defines access to the database field LASTNAME. This code block is
executed within the methods *:setData()* and *:getData()* which
are implemented in the DataRef class (the XbpSLE class also inherits
from DataRef!). The method *:setData()* evaluates the data code block
without passing a parameter to it and assigns the return value of the
code block to the edit buffer of the XbpSLE object. In other words, the
method *:setData()* reads the value of the database field LASTNAME and
copies it into the edit buffer of the entry field. The method
*:getData()* performs the reverse function: it reads the value from
the edit buffer of the XbpSLE object and passes this value to the data
code block in the instance variable *:dataLink*. An assignment to the
field variable occurs within this data code block. *:getData()* reads
the edit buffer of an Xbase Part and writes it into the database field
via *:dataLink*.

In the example, two pushbuttons are programmed to provide navigation in
the database. At any given time they can be used to select the next or
previous record. This occurs in code blocks assigned to the
*:activate* callback slots of the pushbuttons. In both code blocks
the method *:getData()* is called before the record pointer is moved
and *:setData()* is called after the DbSkip(). One of the special
characteristics of an event driven GUI application is that the user
controls the program execution. In the program itself it cannot be
predicted when a particular pushbutton will be pushed or when input in
the entry field will be performed. Due to this uncertainty, the current
value in the edit buffer of the entry field must be written back into
the database before the record pointer is moved. And in reverse, the contents
of the database field must be copied into the edit buffer immediately
after the pointer is moved.

In summary, the functionality of the DataRef class is used by all Xbase
Parts that can edit data (all those that have an edit buffer). These
XBPs are derived from both the XbpWindow and the DataRef classes.
DataRef provides the mechanism for the connection between the XBP and
variables (either field variables or memory variables). To create this
connection, the DataRef class uses the code block *:dataLink* and
the methods *:setData()* and *:getData()*.

The DataRef class also provides methods that perform data validation
(the *:validate()* method) or void changes made to the edit buffer
(the *:undo()* method).

---

### Creating GUI applications
This section shows how to design and program GUI applications. It serves
both as a guide for programmers new to a graphic user interface and
as a source of solutions
to some of the problems that may arise when programming GUI applications.
Most of the example programs discussed in this section are also provided
in the Xbase++ installation. Tips are included for organizing GUI
applications and the answers to questions such as "How is this
programmed?" and "Where is this implemented?" are discussed.

---

#### Tasks of AppSys()
The main task of the AppSys() function is to create the application
window. Since AppSys() is an implicit INIT PROCEDURE, it is always
called prior to the Main procedure. The application window object
created in AppSys() depends on the type of application. It could be an
XbpCrt window or an XbpDialog window. In order to ensure the widest
possible compatibility, the default AppSys() routine included in
Xbase++ creates an XbpCrt window. When developing new GUI applications
using Xbase++, AppSys() should generally be changed to create an
XbpDialog window instead. Additional tasks that must be performed only
once at application startup can also be included in this procedure.
This often includes creating the menu system, providing a help
routine and initializing system wide variables or other necessary
resources. These tasks can be accomplished before the application
window is even visible, which allows the essential parts of the
application to already be available when the Main procedure is called.

The first decision in implementing AppSys() is whether to use XbpCrt or
XbpDialog windows. In the case of a GUI application, the application type
must also be considered. The concept "application type" designates the
kind of user interface that the application will provide. The simpler
case is an SDI application (Single Document Interface) where the
application consists of a single window. The alternative is an MDI
application (Multiple Document Interface). An MDI application runs in
multiple windows and AppSys() just creates the main window allowing the
additional windows within the main window to be generated later in the
program. The size of the application window generally depends on the
application type. The application window of an SDI application can be
smaller than that of an MDI application, since no additional windows are
needed in an SDI application. Also, the window size of an SDI
application can be fixed, not allowing the user to change the size. The
size of the application window of an MDI application must be changeable
by the user.

The following example is the AppSys() procedure from the file
SDIDEMO.PRG that presents a complete example of an SDI application. The
various tasks performed by AppSys() are demonstrated in the following
procedure:

```
   PROCEDURE AppSys
      LOCAL oDlg, oXbp, aPos[2], aSize, nHeight:=400, nWidth := 615

      // Get size of desktop window
      // to center the application window
      aSize    := SetAppWindow():currentSize()
      aPos[1]  := Int( (aSize[1]-nWidth ) / 2 )
      aPos[2]  := Int( (aSize[2]-nHeight) / 2 )

      // Create application window
      oDlg := XbpDialog():new()
      oDlg:title := "Toys & Fun Inc. [Xbase++ - SDI Demo]"
      oDlg:border:= XBPDLG_THINBORDER
      oDlg:create( ,, aPos, {nWidth, nHeight},, .F. )

      // Set background color for drawing area
      oDlg:drawingArea:SetColorBG( GRA_CLR_PALEGRAY )

      // Select font
      oDlg:drawingArea:SetFontCompoundName( "8.Help.normal" )

      // Create menu system (UDF)
      MenuCreate( oDlg:menuBar() )

      // Provide online help via UDF
      oXbp := XbpHelpLabel():new():create()
      oXbp:helpObject := ;
           HelpObject( "SDIDEMO.HLP", "Help for SDI demo" )
      oDlg:helpLink := oXbp

      // Display application window and set focus to it
      oDlg:show()
      SetAppWindow( oDlg )
      SetAppFocus ( oDlg )

   RETURN
```
In this example, a dialog window is created with the size 615 x 400
pixels. This size allows it to be completely displayed even on a low
resolution screen. The window is provided for an SDI application and
has a fixed size (XBPDLG_THINBORDER). The first call to SetAppWindow()
provides a reference to the desktop on which the application
window is displayed. The *:currentSize()* method of this object
provides the size of the desktop window corresponding to the current
screen resolution. This information is used to position the application
window when the Xbase++ application is called. In the example, the
application window is displayed centered on the screen.

After the background color for the drawing area of the dialog window is
set, the menu system is generated in the function MenuCreate(). This
user-defined function (UDF) receives the return value of the method
*:menuBar()* as an argument. The *:menuBar()* method creates an
XbpMenuBar object and installs it in the application window. The menu
system must then be constructed in the UDF. This approach is
recommended because the menu system construction can be performed
before the application window is visible. The mechanics of constructing
a menu system is described in the next section.

In this AppSys() example, the mechanism for the online help is
implemented after the menu system is created in MenuCreate(). This
includes the generation of an XbpHelpLabel object that is assigned to
the instance variable *:helpLink*. The help label object references
help information and activates the window of the online help. The
online help window is in turn managed by an XbpHelp object which must
be provided to the XbpHelpLabel object. This is done by assigning an
XbpHelp object to the *:helpObject* instance variable of the
XbpHelpLabel object. The XbpHelp object manages online help windows and
should exist only once within an Xbase++ application. For this reason
it is created in the user-defined function HelpObject() which is shown
below:

```
   ********************************************************************
   * Routine to retrieve the help object. It manages the online help
   ********************************************************************
   FUNCTION HelpObject( cHelpFile, cTitle )
      STATIC soHelp

      IF soHelp == NIL
         soHelp := XbpHelp():new()
         soHelp:resGeneralHelp := IPFID_HELP_GENERAL
         soHelp:resKeysHelp    := IPFID_HELP_KEYS
         soHelp:create( SetAppWindow(), cHelpFile, cTitle )
      ENDIF
   RETURN soHelp
```
An XbpHelp object is created and stored in a STATIC variable the first
time this function is called. The XbpHelp object manages the online help
window of an Xbase++ application and a reference to it can be retrieved
by calling the function HelpObject() at any point in the program. This
allows any number of XbpHelpLabel objects to be created that always
activate the same XbpHelp object (or the same online help).

The function HelpObject() needs to receive the file name for the HLP
file and the window title for the online help. Otherwise this function
is generic. It also uses two #define constants which reference the two
help windows available in each application. These constants can
only be user-defined and must be used in the source code of the online
help as numeric IDs in order to reference the specific help window.

---

#### The menu system of an application
The menu system of a GUI application plays a centrol role for program
control. This menu must be created only once, generally within the
function AppSys() prior to the first display of the application window.
When the menu system is created within AppSys() or before the
application window is displayed, the user does not see the construction
of the menu system. The menu in the application window is already
complete when the window is displayed for the first time.

The menu system consists of an XbpMenuBar object which manages the
horizontal menu bar in the application window and several XbpMenu
objects that are inserted in the menu bar as submenus. There are several
ways to implement program control using menus. The simplest form is
shown in the SDIMENU.PRG file (which presents an example SDI
application). The most important steps are shown in the following code:

```
   /* Call in AppSys() */

   MenuCreate( oDlg:menuBar() )

   ********************************************************************
   * Create menu system in the menu bar of the dialog
   ********************************************************************
   PROCEDURE MenuCreate( oMenuBar )
      LOCAL oMenu

      // First sub-menu
      //
      oMenu := SubMenuNew( oMenuBar, "~File" )

      oMenu:addItem( { "Options", } )
      oMenu:addItem( MENUITEM_SEPARATOR )
      oMenu:addItem( { "~Exit" , NIL } )

      oMenu:itemSelected := ;
         {|nItem,mp2,obj| MenuSelect(obj, 100+nItem) }

      oMenuBar:addItem( {oMenu, NIL} )

      // Second sub-menu  -> customer data
      //
      oMenu := SubMenuNew( oMenuBar, "C~ustomer" )
      oMenu:setName( CUST_MENU )

      oMenu:addItem( { "~New"   , NIL } )
      oMenu:addItem( { "~Seek"  , NIL } )
      oMenu:addItem( { "~Change", NIL } )
      oMenu:addItem( { "~Delete",NIL , 0, ;
                       XBPMENUBAR_MIA_DISABLED } )
      oMenu:addItem( { "~Print" ,NIL , 0, ;
                       XBPMENUBAR_MIA_DISABLED } )

      oMenu:itemSelected := ;
         {|nItem,mp2,obj| MenuSelect(obj, 200+nItem) }

      oMenuBar:addItem( {oMenu, NIL} )

     /* And so forth... */
```
XbpMenu objects are created to contain the menu items. These submenus
are created in the user-defined function SubMenuNew() (which is shown
below), and menu items are attached to the submenus using the
*:addItem()* method. A menu item is an array containing between two
and four elements. In the simplest case the first element is the
character string to be displayed as the menu item caption and the second
element is NIL. Any character in the character string can be identified
as a short-cut key by placing a tilde (~) in front of it. The second
element is the code block to be executed when the menu item is selected
by the user. In this example, instead of defining individual code blocks
for each menu item a callback code block is defined for the entire
submenu and the numeric position of the selected item and the menu
object itself are passed to the selection routine MenuSelect(). In this
routine a simple DO CASE...ENDCASE structure provides branching to the
appropriate program module.

The second menu in the example is assigned a numeric ID (#define
constant CUST_MENU) in the call to the method *:setName()*. This
allows a specific XbpMenu object to be found later, since this value is
found in the child list of the XbpMenuBar object which in turn is stored
in the child list of the application window. The expression
SetAppWindow():childFromName( CUST_MENU ) would provide a reference to
this XbpMenu object. This can be used to make individual menu items
temporarily unavailable (or available again) if this is desired in a
specific program situation.

Inserting submenus into the main menu is done using the method
*:addItem()* executed by the XbpMenuBar object. The title of a menu
serves as text for the menu item. In the example program this text is
set for a new submenu as follows:

```
   ********************************************************************
   * Create sub-menu in a menu
   ********************************************************************
   FUNCTION SubMenuNew( oMenu, cTitle )
      LOCAL oSubMenu := XbpMenu():new( oMenu )
      oSubMenu:title := cTitle
   RETURN oSubMenu:create()
```
In this function the main menu (or the immediately higher menu) is
provided as the parent of the submenu. Assigning the title must occur
prior to the call of the method *:create()* for correct positioning:

**The default help menu**

Each application should have a "Help" menu item that generally
includes the same set of menu items. In the example program, this help
menu is created by a separate procedure which creates the default menu
items. Program control is implemented by code blocks that are passed to
the menu in the method *:addItem()*. In this case the callback code
block *:itemSelected* is not used.

```
   ********************************************************************
   * Create standard help menu
   ********************************************************************
   PROCEDURE HelpMenu( oMenuBar )
      LOCAL oMenu := SubMenuNew( oMenuBar, "~Help" )
      oMenu:addItem( { "Help ~index", ;
                       {|| HelpObject():showHelpIndex() } } )

      oMenu:addItem( { "~General help", ;
                       {|| HelpObject():showGeneralHelp() } } )

      oMenu:addItem( { "~Using help", ;
                       {|| HelpObject():showHelp(IPFID_HELP_HELP) } } )

      oMenu:addItem( { "~Keys help", ;
                       {|| HelpObject():showKeysHelp() } } )

      oMenu:addItem( MENUITEM_SEPARATOR )

      oMenu:addItem( { "~Product information", ;
                       {|| MsgBox("Xbase++ SDI Demo") } } )

      oMenuBar:addItem( {oMenu, NIL} )
   RETURN
```
The online help is managed by the XbpHelp object that is stored as a
static variable in the user-defined function HelpObject(). This means it
is always available when the function HelpObject() is called. Default
help information can be called from the help menu by executing the
XbpHelp object's methods provided for these purposes. A special method
does not exist for the item "Using help". Here a #define
constant is specified to the XbpHelp object that designates the numeric
ID for the appropriate help window in the online help. The same ID must
also be used in the IPF source code.

**A dynamic menu for managing windows**

In addition to the help menu that is available in both SDI and MDI
applications, MDI applications have a second default menu that is used
to bring different child windows of the MDI application to the front.
The text in the title of each opened window appears as a menu item and
selecting a menu item sets focus to the corresponding child window.
This requires a dynamic approach to the menu, because the number of
menu items corresponds to the number of open windows. A dynamic window
menu is implemented for this purpose in the MDIMENU.PRG file (which is
part of the source code for the MDIDEMO sample application). It is a
good example of deriving new classes from an Xbase Part. To accomplish
this, a way to easily determine the main menu of the application window
(the parent window) is needed. The function AppMenu() is included in
MDIDEMO.PRG for this purpose and returns the main menu of the
application. There is also only one window menu per application so it
can be stored in a STATIC variable. The function WinMenu() performs
this task as shown in the following code:

```
   ********************************************************************
   * Create menu to manage open windows
   ********************************************************************
   FUNCTION WinMenu()
      STATIC soMenu

      IF soMenu == NIL
         soMenu := WindowMenu():new():create( AppMenu() )
      ENDIF
   RETURN soMenu
```
The window menu is an instance of the class WindowMenu and receives the
return value of AppMenu() as its parent. This means it is displayed as a
submenu of the MDI application main menu. The user-defined class
WindowMenu is derived from XbpMenu:

```
   ********************************************************************
   * Menu class for management of open windows
   ********************************************************************
   CLASS WindowMenu FROM XbpMenu
     EXPORTED:
       CLASS VAR windowStack
       CLASS METHOD initClass
       METHOD init, addItem, delItem, setItem
   ENDCLASS

   ********************************************************************
   // Stack for open dialog windows as class variable
   //
   CLASS METHOD WindowMenu:initClass
      ::windowStack := {}
   RETURN self
```
The class variable *:windowStack* is declared to reference opened
windows. The class method *:initClass()*, whose only task is to
initialize the class variable with an empty array is also included. The
four methods of the XbpMenu class are overloaded. The method
*:init()* is executed immediately after the class method *:new()*
terminates. The *:init()* method of the XbpMenu class must also be
called in order to initialize the member variables implemented there:

```
   ********************************************************************
   // Select a window via callback code block
   //
   METHOD WindowMenu:init( oParent, aPresParam, lVisible )
      ::xbpMenu:init( oParent, aPresParam, lVisible )
      ::title        := "~Window"
      ::itemSelected := ;
         {|nItem,mp2,obj| SetAppFocus( obj:windowStack[nItem] ) }
   RETURN self
```
After the superclass is initialized, the menu title is assigned in
*:init()*. A code block is assigned to the callback slot
*:itemSelected*. This code block sets the focus to the window whose
window title is selected from the menu. The numeric position of the
selected menu item is passed to the code block as the parameter
*nItem* and *obj* contains a reference to the menu object itself.
Within this code block, the class variable *:windowStack* is
accessed. *:windowStack* contains references to all the child windows
of the MDI application. The selected window is passed to the function
SetAppFocus() which sets it as the foreground window.

The last three methods of the window menu class allow menu items to be
inserted, changed or deleted. These methods have the same names as
methods of the XbpMenu class but the parameter passed to the methods are
different. Instead of an array with between two and four elements, the
passed parameter is an XbpDialog or XbpCrt object that is to receive
focus if the menu item is selected.

```
   ********************************************************************
   // Use title of the dialog window as text for menu item
   //
   METHOD WindowMenu:addItem( oDlg )
      LOCAL cItem := oDlg:getTitle()

      AAdd( ::windowStack, oDlg )

      ::xbpMenu:addItem( {cItem, NIL} )
      IF ::numItems() == 1
         ::setParent():insItem( ::setParent():numItems(), {self, NIL} )
      ENDIF
   RETURN self
```
An opened window is passed to the *:addItem()* method. Within this
method, the window is added to the class variable *:windowStack* and
the window title is added as a menu item by passing it to the
:addItem() method of the XbpMenu class. A special characteristic of the
window menu is that it is only displayed in the main menu when at least
one child window is open. Otherwise the "Window" menu item does not
appear in the main menu. The window menu inserts itself as a menu item
in its parent (the main menu) after the first time the method
*:addItem()* is executed.

```
   ********************************************************************
   // Transfer changed window title to menu item
   //
   METHOD WindowMenu:setItem( oDlg )
      LOCAL aItem, i := AScan( ::windowStack, oDlg )

      IF i == 0
         ::addItem( oDlg )
      ELSE
         aItem := ::xbpMenu:getItem(i)
         aItem[1] := oDlg:getTitle()
         ::xbpMenu:setItem( i, aItem )
      ENDIF

   RETURN self

   ********************************************************************
   // Delete dialog window from window stack and from menu
   //
   METHOD WindowMenu:delItem( oDlg )
      LOCAL i    := AScan( ::windowStack, oDlg )
      LOCAL nPos := ::setParent():numItems()-1  // window menu is always
                                                // next to last
      IF i > 0
         ::xbpMenu:delItem( i )
         ADel( ::windowStack, i )
         Asize( ::windowStack, Len(::windowStack)-1)
         IF ::numItems() == 0
            ::setParent():delItem( nPos )
         ENDIF
      ENDIF
   RETURN self
```
The *:setItem()* method is used when the window title of an opened
dialog window changes. This change must also be made in the menu item of
the dynamic window menu. The *:delItem()* method is called when a
dialog window is closed. This method removes the title of the dialog
window from the window menu. If no child windows remain open, the window
menu removes itself from the main menu (the parent) and the menu item
"Window" is no longer visible.

---

#### Tasks of the Main procedure
After the application window including the menu system has been created
in AppSys(), program execution continues in the Main procedure
(assuming there is no other INIT PROCEDURE). At the start of the Main
procedure all conditions required for an error free run of the GUI
application should be checked. For example, this might include testing
for the existence of all required files, creating index files that are
not available and initialization of variables required throughout the
application (PUBLIC variables). Retrieving configuration variables
using the command RESTORE FROM should also generally occur within the
Main procedure before the program goes into the event loop. The event
loop performs the central task of the Main procedure. In this loop,
events are retrieved and sent on to the addressee. The following
program code is from the MDIDEMO.PRG file and shows some of what needs
to be included in the Main procedure or in functions called by the Main
procedure.

**Note:** The example is not intended to cover all aspects
that might be included in a Main procedure.

```
   #include "Gra.ch"
   #include "Xbp.ch"
   #include "AppEvent.ch"
   #include "Mdidemo.ch"

   ********************************************************************
   * Main procedure and event loop
   ********************************************************************
   PROCEDURE Main
      LOCAL nEvent, mp1, mp2, oXbp
      FIELD CUSTNO, LASTNAME, FIRSTNAME, PARTNO, PARTNAME

      // Check index files and create them if not existing
      IF ! AllFilesExist( { "CUSTA.NTX", "CUSTB.NTX", ;
                            "PARTA.NTX", "PARTB.NTX"  } )
         USE Customer EXCLUSIVE
         INDEX ON CustNo                    TO CustA
         INDEX ON Upper(LastName+Firstname) TO CustB

         USE Parts EXCLUSIVE
         INDEX ON Upper(PartNo)    TO PartA
         INDEX ON Upper(PartName)  TO PartB

         CLOSE DATABASE
      ENDIF

      SET DELETED ON

      // Infinite loop. The program is terminated in AppQuit()
      DO WHILE .T.
         nEvent := AppEvent( @mp1, @mp2, @oXbp )
         oXbp:handleEvent( nEvent, mp1, mp2 )
      ENDDO
   RETURN

   ********************************************************************
   * Check if all files of the array 'aFiles' exist
   ********************************************************************
   FUNCTION AllFilesExist( aFiles )
      LOCAL lExist := .T., i:=0, imax := Len(aFiles)

      DO WHILE ++i <= imax .AND. lExist
         lExist := File( aFiles[i] )
      ENDDO
   RETURN lExist
```
In this example, the Main procedure simply tests whether all the index
files exist and recreates the index files if any are not found. The
existence of the files is tested in the function AllFilesExist(). When
this is complete, the Main procedure enters an infinite loop that reads
events from the queue using AppEvent() and sends them on to the
addressee by calling the addressee's method *:handleEvent()*.

Looking at this implementation, the inevitable question is: Where and
how is the program terminated? The infinite loop in the Main procedure
cannot be terminated based on its condition DO WHILE .T.. A separate
routine is used to terminate the program. The code for this routine is
shown below:

```
   ********************************************************************
   * Routine to terminate the program
   ********************************************************************
   PROCEDURE AppQuit()
      LOCAL nButton

      nButton := ConfirmBox( , ;
                    "Do you really want to quit ?", ;
                    "Quit", ;
                     XBPMB_YESNO , ;
                     XBPMB_QUESTION+XBPMB_APPMODAL+XBPMB_MOVEABLE )

      IF nButton == XBPMB_RET_YES
         COMMIT
         CLOSE ALL
         QUIT
      ENDIF

   RETURN
```
In the termination routine AppQuit(), confirmation that the program
should actually be terminated is received from the user via the
ConfirmBox() function. If the application is to be terminated, all data
buffers are written back into the files and all database are closed
using CLOSE ALL. The command QUIT then terminates the program. If the
user does not confirm that the program should be terminated, the
infinite loop in the Main procedure is continued.

It is generally recommended that the source code for a GUI application be
broken down into three sections: program start, program execution and
program end. The program start is contained in AppSys() and the program
code executed within the Main procedure prior to the event loop. The
event loop itself is the program execution. Often within this loop the
program code that was generated in MenuCreate() during program start up
is called by the menu system. Program termination occurs in the user
defined procedure AppQuit(), where verification by the user can be
requested and any data can be saved.

There are only two places in a program where the procedure AppQuit() is
called. AppQuit() is generally called from a menu item and from a
callback code block or from a callback method. The next two lines
illustrate this:

```
   oMenu:addItem( {"~Quit", {|| AppQuit() } } )
   oDialog:close := {|| AppQuit() }
```
In the first line, AppQuit() is executed after a menu item is selected
so there must obviously be a menu containing a menu item to terminate
the application. The second line defines a callback code block for the
dialog window to execute after the system menu icon of the dialog
window is double clicked or the "Close" menu item is selected in the
system menu of the window. Generally, the routine for terminating a GUI
application should be available in the menu of the application as well
as in response to the xbeP_Close event.

---

#### A DataDialog class for integrating databases
An important aspect in programming GUI applications is the connection
between the elements of the dialog window and the DatabaseEngine. The
link between a single dialog element and a single database field is
created via the data code block contained in the instance variable
*:dataLink* of the DataRef class that manages data. This mechanism is
described in the
section "DataRef() - The connection between XBP and DBE".
A window generally contains several dialog elements that are
linked to different database fields. Special situations can result that
must be considered when programming GUI applications. The programmer must
also remember that such an application is completely event driven. As soon
as there is a menu system in a window, an exactly defined order of
program execution is no longer assured since the user has control of the
application rather than the programmer.

The two example applications SDIDEMO and MDIDEMO are provided as
examples for GUI applications under Xbase++. The difficulties that arise
in accessing databases are taken into account in different ways in these
two programs. In SDIDEMO, a procedural approach is implemented and an
object-oriented style is used in MDIDEMO. Both of these program examples
solve the problem of non-modality of entry fields resulting from the
event driven nature of a GUI application. The problems of non-modality
are described by the questions: "When and how is data input validated?"
and "When is data written to the database?". Since data entry fields can
be activated with a mouse click, prevalidation (validation before data
is entered) is not possible (after a mouse click an entry field has the
input focus). This condition requires some consideration by programmers
who have previously developed only under DOS without a mouse. Validating
data in a GUI application can occur in the framework of postvalidation
(validation after data is entered). The *:validate()* method in the
DataRef class serves this purpose. If postvalidation fails, the method
*:undo()* of the entry field (Xbase Part) should be called. In an
event driven application, this is the only way to assure that no
invalid data is written into the database.

However, the major task in programming GUI applications is generally not
validating the data, but transferring the input data to the database.
In the SDIDEMO and MDIDEMO example programs, the philosophy is used
that the data needs to be written to the database when the record
pointer is changed. All Xbase Parts have their own edit buffer to hold
the modified data and the value to write into the database fields is
stored in this edit buffer of each Xbase Part. For all of the database
fields that can be changed within a dialog window, an Xbase Part must
exist to store the value in its edit buffer. The following code
fragment illustrates this:

```
      oXbp := XbpSLE():new( oDlg:drawingArea,, {95,135}, {180,22} )
      oXbp:bufferLength := 20
      oXbp:dataLink := {|x| IIf( x==NIL, LASTNAME, LASTNAME := x ) }
      oXbp:create():setData()
```
In this code, an entry field is created for editing the data in the
database field LASTNAME. Calling the method *:setdata()* in connection
with *:create()* copies the data from the database field into the
edit buffer of the XbpSLE object. Within a dialog window any number of
entry fields can exist to access database fields. The edit buffer of all
entry fields in the dialog window can be changed at any time (a mouse
click in an entry field is sufficient to begin editing). For this
reason, it must be determined when changes to the data in an entry field
will be copied back into the file. There are two approaches: changes to
individual data entry fields are written into the file as soon as the
change occurs or all changes from all data entry fields in a window are
written into the file as soon as a "Save" routine is explicitly called
or the record pointer is repositioned.

The second approach is preferred in GUI applications that are designed
for simultaneous access on a network. This approach allows several data
entry fields to be changed in a dialog window without each change being
individually copied to the database. In concurrent or network operation
saving each change to the database would require a time consuming lock
and release of the current record. A performance optimized GUI
application only locks a record when it can write several fields to the
database or when the record pointer changes.

The problems of validating and saving data into databases is present in
every application. The following code shows several aspects of this
problem and is based on the example application MDIDEMO. In this example
application the DataDialog class is used to provide dialog windows for
accessing the DatabaseEngine. A DataDialog object coordinates a
DatabaseEngine with a dialog window. The source code for this class is
contained in the file DATADLG.PRG. An example of an input screen based
on DataDialog, is shown in the following illustration:

***Input screen for customer data***

The DataDialog class is derived from XbpDialog. It adds seven new
instance variables and eleven additional methods for transferring data
from a database to the dialog and vice versa. Three of the instance
variables are for internal use only and are declared as PROTECTED:. The
four methods *:init()*, *:create()*, *:configure()* and *:destroy()* perform steps in
the "life cycle" of a DataDialog object:

```
   #include "Gra.ch"
   #include "Xbp.ch"
   #include "Dmlb.ch"
   #include "Common.ch"
   #include "Appevent.ch"

   ********************************************************************
   * Class declaration
   ********************************************************************
   CLASS DataDialog FROM XbpDialog
      PROTECTED:
        VAR appendMode           // Is it a new record?
        VAR editControls         // List of XBPs for editing data
        VAR appendControls       // List of XBPs enabled only
                                 // during APPEND

      EXPORTED:
        VAR area      READONLY   // current work area
        VAR newTitle             // code block to change window title
        VAR contextMenu          // context menu for data dialog
        VAR windowMenu           // dynamic window menu in
                                 // application window

        METHOD init              // overloaded methods
        METHOD create
        METHOD configure
        METHOD destroy
        METHOD addEditControl    // register XBP for edit
        METHOD addAppendControl  // register XBP for append
        METHOD notify            // process DBO message
        METHOD readData          // read data from DBF
        METHOD validateAll       // validate all data stored in XBPs
        METHOD writeData         // write data from XBPs to DBF
        METHOD isIndexUnique     // check index value for uniqueness
   ENDCLASS
```
The protected instance variable *:appendMode* contains the logical
value .T. (true) only when the phantom data record (record number
LastRec()+1) is current. The other two protected instance variables
*:editControls* and *:appendControls* are arrays containing lists
of Xbase Parts that can modify data. In order to create a data dialog,
editable XBPs are required as well as Xbase Parts that cannot edit data
but display static text or boxes (XbpStatic objects). The instance
variable *:editControls* contains a list of references to those XBPs
in the child list (all XBPs that are displayed in the dialog window are
contained in this list) that can be edited.

The task of the *:appendControls* instance variable is similar and
contains a list of XBPs that are only enabled when a new record is
appended. In all other cases, these XBPs are disabled. They only
display data and do not allow the data in them to be edited. This is
useful for editing database fields that are contained in the primary
database key which should not be changed once they are entered in the
database. *:editControls* and *:appendControls* are both
initialized with empty arrays. This is done in the *:init()* method
after it calls the *:init()* method of the XbpDialog class as shown
below:

```
   ********************************************************************
   * Initialize data dialog
   ********************************************************************
   METHOD DataDialog:init( oParent, oOwner , ;
                           aPos   , aSize  , ;
                           aPParam, lVisible )

      DEFAULT lVisible TO .F.

      ::xbpDialog:init( oParent, oOwner, ;
                        aPos   , aSize , ;
                        aPParam, lVisible )

      ::area            := 0
      ::border          := XBPDLG_THINBORDER
      ::maxButton       := .F.
      ::editControls    := {}
      ::appendControls  := {}
      ::appendMode      := .F.
      ::newTitle        := {|obj| obj:getTitle() }

   RETURN self
```
All instance variables are set to values with the valid data type in the
*:init()* method. Only the instance variables *:border* and
*:maxButton* change the default values assigned in the XbpDialog
class. The window of a DataDialog object is fixed in size and cannot be
enlarged. The method has the same parameter list as the method
*:new()* and *:init()* in the XbpDialog class. This allows it to
receive parameters and simply pass them on to the superclass. The
DataDialog is different in that it is created as hidden by default. This
is recommended when many XBPs will be displayed in the window after the
window is generated. The construction of the screen with the method
*:show()* is faster if everything can be displayed at once after the
XBPs have been added to the dialog window.

The instance variable *:newTitle* must contain a code block that the
DataDialog object is passed to. For this reason a code block is defined
in the *:init()* method, but it must be redefined later. This code
block changes the window title while the dialog window is visible. The
default code block is assigned to the instance variable in the
*:init()* method to ensure that the instance variable has the
correct data type.

The next method in the "life cycle" of a DataDialog object is
*:create()*. A database must be open in the current work area prior
to this method being called. A DataDialog object continues to use the
work area that is current when the *:create()* method is executed:

```
   ********************************************************************
   * Load system resources
   * Register DataDialog in current work area
   ********************************************************************
   METHOD DataDialog:create( oParent, oOwner , ;
                             aPos   , aSize  , ;
                             aPParam, lVisible )

      ::xbpDialog:create( oParent, oOwner , ;
                          aPos   , aSize  , ;
                          aPParam, lVisible )

      ::drawingArea:setColorBG( GRA_CLR_PALEGRAY )

      ::appendMode      := Eof()
      ::area            := Select()

      ::close           := {|mp1,mp2,obj| obj:destroy() }
      ::setDisplayFocus := {|mp1,mp2,obj| ;
                             DbSelectArea( obj:area ) }

      DbRegisterClient( self )

   RETURN self
```
The most important task of *:create()* is requesting system
resources for the dialog window. This occurs when the method of the
same name in the superclass is called and the parameters are simply
passed on to it. The background color for the drawing area
(*:drawingArea*) of the dialog window is then set. The call to
*:setColorBG()* also defines the background color for all XBPs later
displayed in the dialog window. This affects all XBPs that have a
caption for displaying text. This simplifies programming because the
background color of the individual XBPs with captions do not have to be
set separately. Generally when the system colors defined in the 
system configuration are to be used *:setColorBG()* cannot be called.

The lines that follow are important because they link the DataDialog
object and the work area. First, whether the pointer is currently at
Eof() is determined, then Select() determines the number of the current
work area. Two code blocks are assigned to the callback slots
*:close* and *:setDisplayFocus*. The method *:destroy()*
(described below) is called after the xbeP_Close event. As soon as the
DataDialog object receives focus, the code block in
*:setDisplayFocus* is executed. In this code block, the work area
managed by the DataDialog object is selected as the current work area
using DbSelectArea(). This means that if the mouse is clicked in a
DataDialog window, the correct work area is automatically selected.

The call to DbRegisterClient() is critical for the program logic. This
registers the DataDialog object in the work area so that it is
automatically notified whenever anything in the work area changes. This
includes notification of changes in the position of the record pointer.
When the record pointer changes, the new data must be displayed by the
XBPs that are listed in the instance variable *:editControls*. This
is done using the method *:notify()* which is described later after
the remaining methods in the DataDialog "life cycle" are discussed. The
method *:configure()* is provided to handle changes in the work area
managed by the DataDialog object and is shown below:

```
   ********************************************************************
   * Configure system resources
   * Register data dialog in new work area if necessary
   ********************************************************************
   METHOD DataDialog:configure( oParent, oOwner , ;
                                aPos   , aSize  , ;
                                aPParam, lVisible )
      LOCAL lRegister := (::area <> Select())

      ::xbpDialog:configure( oParent, oOwner , ;
                             aPos   , aSize  , ;
                             aPParam, lVisible )
      IF lRegister
        (::area)->( DbDeRegisterClient( self ) )
      ENDIF

      ::area       := Select()
      ::appendMode := Eof()

      IF lRegister
         DbRegisterClient( self )
      ENDIF

   RETURN self
```
A DataDialog object always manipulates the current work area. Because of
this, the method *:configure()* compares the instance variable
*:area* to Select() to determine whether the current area has
changed. If it has changed, the object is deregistered in the old work
area and registered in the new area. In addition, the system resources
for the dialog window are also reconfigured in the call to the
*:configure()* method of the superclass.

The final method of the DataDialog life cycle is *:destroy()*. This
method closes the database used by the DataDialog object and releases
the system resources. The instance variables declared in the DataDialog
class are reset to the values assigned in the method *:init()*:

```
   ********************************************************************
   * Release system resources and unregister data dialog from work area
   ********************************************************************
   METHOD DataDialog:destroy()

      ::writeData()
      ::hide()

      (::area)->( DbCloseArea() )

      IF ! Empty( ::windowMenu )
         ::windowMenu:delItem( self ) // delete menu item in window menu
         ::windowMenu := NIL
      ENDIF

      IF ! Empty( ::contextMenu )
         ::contextMenu:cargo := NIL   // Delete reference of data
         ::contextMenu := NIL         // dialog and context menu
      ENDIF

      ::xbpDialog:destroy()           // release system resources
      ::Area           := 0           // and set instance variables
      ::appendMode     := .F.         // to values corresponding to
      ::editControls   := {}          // :init() state
      ::appendControls := {}
      ::newTitle       := {|obj| obj:getTitle() }

   RETURN self
```
The method *:writeData()* is called in *:destroy()* in order to
write all the data changes into the database before it is closed using
DbCloseArea(). After the database is closed, the DataDialog object is
implicitly deregistered from the work area and a call to
DbDeRegisterClient() is not necessary. If a menu object is contained in
the instance variable *:windowMenu*, the DataDialog object is
removed from the list of menu items in this menu (the WindowMenu class
is described in a previous section). The instance variable
*:contextMenu* can contain a context menu that is activated by
clicking the right mouse button. This mechanism is described in a later
section. It is essential that the reference to the DataDialog object in
the instance variable *:cargo* of the context menu be deleted
because the method *:destroy()* is expected to eliminate all
references to the DataDialog object. If a DataDialog object remains
referenced anywhere, whether in a variable, an array, or an instance
variable, it will not be removed from memory by the garbage collector.
This concludes the discussion of the methods that perform tasks in the
"life cycle" of a DataDialog object.

One of the most important method of the DataDialog class is the
*:notify()* method. This method is called whenever something is
changed in the work area associated with the object. An abbreviated
version of this method highlighting its essential elements is shown
below:

```
   ********************************************************************
   * Notify method:
   *   - Write data to fields prior to moving the record pointer
   *   - Read data from fields after moving the record pointer
   ********************************************************************
   METHOD DataDialog:notify( nEvent, mp1, mp2 )

      IF nEvent <> xbeDBO_Notify           // no notify message
         RETURN self                       // ** return **
      ENDIF

      DO CASE
      CASE mp1 == DBO_MOVE_PROLOG          // record pointer is about
         ::writeData()                     // to be moved

      CASE mp1 == DBO_MOVE_DONE .OR. ;     // skip is done
           mp1 == DBO_GOBOTTOM  .OR. ;
           mp1 == DBO_GOTOP
         ::readData()

      ENDCASE
   RETURN self
```
Calling the function DbRegisterClient() in the *:create()* method of
the DataDialog object registers the object in the work area it uses.
As soon as anything changes in this work area, the *:notify()* method
is called. For record pointer movement, this method is called twice. The
first time the DataDialog object receives the value represented by the
constant DBO_MOVE_PROLOG (defined in the DMLB.CH file) as the *mp1*
parameter. This is a signal that means "Warning the record pointer
position is about to change." When it receives this message, the
DataDialog object executes the method *:writeData()* which writes the
data of the current record into the database. In the second call to
*:notify()*, the object receives the value of the constant
DBO_MOVE_DONE. This message tells the object "Ok, the pointer has been
changed." In response to this message, the object executes the
*:readData()* method which copies the fields of the new record into
the edit buffers of the XBPs that are in the data dialog's
*:editControls* instance variable. This allows the data in the new
record to be edited.

The *:notify()* method provides important program logic for the
DataDialog object. In this method, the DataDialog object reacts to
messages sent by the work area it uses. This method is only called
after the object is registered in the work area using
DbRegisterClient(). Or more precisely, it is only called when the
object is registered in the database object (DBO) that manages the work
area (a DBO is automatically created when a database is opened). Based
on the event passed, the *:notify()* event determines whether a
record should be read into XBPs or whether the data in the XBPs should
be written into the database. The DataDialog object does not directly
manage the data but does manage the XBPs contained in the array
*:editControls*. Adding XBPs to this array is done using the method
*:addEditControl()*.

```
   ********************************************************************
   * Add an edit control to internal list
   ********************************************************************
   METHOD DataDialog:addEditControl( oXbp )
      IF AScan( ::editControls, oXbp ) == 0
         AAdd(  ::editControls, oXbp )
      ENDIF
   RETURN self

   ********************************************************************
   * Add an append control to internal list
   ********************************************************************
   METHOD DataDialog:addAppendControl( oXbp )
      IF AScan( ::appendControls, oXbp ) == 0
         AAdd(  ::appendControls, oXbp )
      ENDIF
   RETURN self
```
The two methods *:addEditControl()* and *:addAppendControl()* are
almost identical. One adds an Xbase Part to an array stored in the
instance variable *:editControls* and the other adds an Xbase Part to
*:appendControls*. When a DataDialog object executes the method
*:readData()* or *:writeData()*, it sequentially processes the
elements in the *:editControls* array and sends each element (each
Xbase Part) the message to read or write its data. A code fragment is
included below to illustrate how Xbase Parts can be added to the window
of a DataDialog object and to the *:editControls* instance variable
if appropriate. The variable *oDlg* references a DataDialog object.

```
   oXbp := XbpStatic():new( oDlg:drawingArea,, {5,135}, {80,22} )
   oXbp:caption := "Lastname:"          // static text is stored
   oXbp:options := XBPSTATIC_TEXT_RIGHT // only in the child list
   oXbp:create( )

   oXbp := XbpSLE():new( oDlg:drawingArea,, {95,135}, {180,22} )
   oXbp:bufferLength := 20              // entry field linked to
   oXbp:tabStop  := .T.                 // database
   oXbp:dataLink := {|x| IIf( x==NIL, LASTNAME, LASTNAME := x ) }
   oXbp:create():setData()

   oDlg:addEditControl( oXbp )          // adds new XBP to :editControls
```
The Xbase Parts appear in the drawing area of a dialog window, so
*oDlg:drawingArea* must be specified as the parent. The code
fragment creates an XbpStatic object to display the text "Lastname:"
and an XbpSLE object to access and edit the database field called
LASTNAME. Passing the XbpSLE object to the method
*:addEditControl()* adds this Xbase Part to the *:editControls*
array. In the child list of the DataDialog object there are now two
XBPs but the *:editControls* array contains only the XBP for data
that can be edited. The methods *:readData()*, *:validateAll()*
and *:writeData()* assume that all the Xbase Parts that can edit
data are included in the *:editControls* array. The program code
for *:readData()* is shown below:

```
   ********************************************************************
   * Read current record and transfer data to edit controls
   ********************************************************************
   METHOD DataDialog:readData()
      LOCAL i, imax  := Len( ::editControls )

      FOR i:=1 TO imax                       // Transfer data from file
         ::editControls[i]:setData()         // to XBPs
      NEXT

      Eval( ::newTitle, self )               // Set new window title

      IF Eof()                               // enable/disable XBPs
         IF ! ::appendMode                   // active only during
            imax  := Len( ::appendControls ) // APPEND
            FOR i:=1 TO imax                 //
               ::appendControls[i]:enable()  // Hit Eof(), so
            NEXT                             // enable XBPs
         ENDIF
         ::appendMode := .T.
      ELSEIF ::appendMode                    // Record pointer was
         imax  := Len( ::appendControls )    // moved from Eof() to
         FOR i:=1 TO imax                    // an existing record.
            ::appendControls[i]:disable()    // Disable append-only
         NEXT                                // XBPs
         ::appendMode := .F.
      ENDIF

   RETURN
```
The *:setData()* method in the first FOR...NEXT loop causes all the
XBPs referenced in the instance variable *:editControls* to re-read
their edit buffers by copying the return value of the data code block
contained in *:dataLink* into their edit buffer. The remaining code
just enables and disables the XBPs in the *:appendControls* list. In
addition to reading the data in the database fields, this method is the
appropriate place to enable or disable those Xbase Parts that should
only be edited when a new record is being appended.

The counterpart of *:readData()* is the *:writeData()* method. In
this method, the data in the edit buffer of each Xbase Part listed in
*:editControls* is written back to the database. This method involves
relatively extensive program code, because it performs record locking
and identifies whether a new record should be appended.

```
   ********************************************************************
   * Write data from edit controls to file
   ********************************************************************
   METHOD DataDialog:writeData()
      LOCAL i, imax
      LOCAL lLocked   := .F. , ;       // Is record locked?
            lAppend   := .F. , ;       // Is record new?
            aChanged  := {}  , ;       // XBPs containing changed data
            nOldArea  := Select()      // Current work area

      dbSelectArea( ::area )

      IF Eof()                         // Append a new record
         IF ::validateAll()            // Validate data first
            APPEND BLANK
            lAppend  := .T.
            aChanged := ::editControls // Test all possible changes
            lLocked  := ! NetErr()     // Implicit lock
         ELSE
            MsgBox("Invalid data")     // Do not write invalid data
            DbSelectArea( nOldArea )   // to new record
            RETURN .F.                 // *** RETURN ***
         ENDIF
      ELSE
         imax := Len( ::editControls ) // Find all XBPs containing
         FOR i:=1 TO imax              // changed data
            IF ::editControls[i]:changed
               AAdd( aChanged, ::editControls[i] )
            ENDIF
         NEXT

         IF Empty( aChanged )          // Nothing has changed, so
            DbSelectArea( nOldArea )   // no record lock necessary
            RETURN .T.                 // *** RETURN ***
         ENDIF

         lLocked := DbRLock( Recno() ) // Lock current record
      ENDIF

      IF ! lLocked
         MsgBox( "Record is currently locked" )
         DbSelectArea( nOldArea )      // Record lock failed
         RETURN .F.                    // *** RETURN ***
      ENDIF

      imax := Len( aChanged )          // Write access is necessary
      FOR i:=1 TO imax                 // only for changed data
         IF ! lAppend
            IF ! aChanged[i]:validate()
               aChanged[i]:undo()      // invalid data !
               LOOP                    // undo changes and validate
            ENDIF                      // next XBP
         ENDIF
         aChanged[i]:getData()         // Get data from XBP and
      NEXT                             // write to file

      DbCommit()                       // Commit file buffers
      DbRUnlock( Recno() )             // Release record lock

      IF ::appendMode                  // Disable append-only XBPs
         imax  := Len( ::appendControls ) // after APPEND
         FOR i:=1 TO imax
            ::appendControls[i]:disable()
         NEXT
         ::appendMode := .F.

         IF ! Empty( ::contextMenu )
            ::contextMenu:disableBottom()
            ::contextMenu:enableEof()
         ENDIF
      ENDIF

      DbSelectArea( nOldArea )

   RETURN .T.
```
Appending a new record requires special logic in the *:writeData()*
method of the DataDialog object. A special empty record (the phantom
record) is automatically available when the pointer is positioned at
Eof(). If the pointer is positioned at Eof(), the method
*:readData()* has copied "empty" values from the database fields
into the XBP edit buffers for all of the XBPs listed in the instance
variable *:editControls*. Because of this, all XBPs contain valid
data types. But there is no guarantee that valid data is also
contained in the edit buffers of each XBP. This means that data
validation must be performed before the record is even appended. Since
there is not yet a record, all the data to be saved is found only in
the edit buffer of the corresponding Xbase Parts. The method
*:validateAll()* is called before a new record is appended which is
to receive data from the edit buffers of the Xbase Parts.

Data validation is especially important when a new record is appended
because no previously valid data exists to allow the changes to the
individual edit buffers to be voided. For records that are being edited,
the method *:undo()* allows changes to the values in the edit buffers
to be voided. But this approach assumes there is an original field value
that is valid. This is only true if the record being edited existed
prior to editing. When a record is appended, the original values are
"empty" values which are probably not valid.

In *:writeData()*, this situation is handled by calling the method
*:validateAll()* before the new record is appended to the file using
APPEND BLANK. If data validation fails on even one field, a message box
containing the text "Invalid data" is displayed and a new record is not
appended. The invalid data remains in the edit buffers of the
corresponding Xbase Parts (*:editControls*) and can be corrected by
the user. When an existing record is edited, data validation occurs
individually for each Xbase Part. If the *:validate()* method of an
XBP returns the value .F. (false) (indicating invalid data), the
*:undo()* method of the XBP is executed which copies the original,
valid data back into the edit buffer.

If any XBPs listed in *:editControls* have been changed, the record
is locked using DbRLock(). After validation, data from the edit buffers
is written into the database by calling the method *:getData()*. The
function DbCommit() ensures that data in the file buffers are written
into the database. Finally the record lock is released.

The *:writeData()* method handles the problems of data validation and
appending records as they occur in an event driven environment. This
process is controlled by the mouse or rather by the user who causes the
mouse clicks. Even though *:writeData()* is called from only one
place in the *:notify()* method, it is impossible to foresee when
this method will be called. While it is clear that it is called when the
record pointer moves it is not possible to predict which record will be
current when the method *:writeData()* is called. The special case
occurs when the pointer is located on the phantom record. In this case
data validation cannot be reversed using the *:undo()* method because
no previously validated data exists. For this reason, all data must be
validated before a new record can be appended. The method which checks
that all data is valid is called *:validateAll()* and is shown below:

```
   ********************************************************************
   * Validate data of all edit controls
   * This is necessary prior to appending a new record to the database
   ********************************************************************
   METHOD DataDialog:validateAll()
      LOCAL i := 0, imax := Len( ::editControls )
      LOCAL lValid := .T.

      DO WHILE ++i <= imax .AND. lValid
         lValid := ::editControls[i]:validate()
      ENDDO

   RETURN lValid
```
The method consists only of a DO WHILE loop that is terminated as soon
as the XBP :validate method signals invalid data. The method
*:validate()* is executed for all XBPs listed in *:editControls*.
This method always returns the value .T. (true) unless there is a code
block contained in the instance variable *:validate*. If a code block
is contained in this instance variable, it is executed and receives the
XBP as the first parameter. This code block performs data validation and
returns .T. (true) if the data is valid.

Special data validation is needed for the primary key in a database.
The primary key is the value in the database that uniquely identifies
each record. There is always an index for the primary key. The method
*:isIndexUnique()* (shown below) tests whether a value already
exists as a primary key in an index file of the database. This method
demonstrates an extremely important aspect for the use of DataDialog
objects (more precisely: for the use of the function
DbRegisterClient()):

```
   ********************************************************************
   * Check whether an index value does *not* exist in an index
   ********************************************************************
   METHOD DataDialog:isIndexUnique( nOrder, xIndexValue )
      LOCAL nOldOrder := OrdNumber()
      LOCAL nRecno    := Recno()
      LOCAL lUnique   := .F.

      DbDeRegisterClient( self )       // Suppress notification from DBO
                                       // to self during DbSeek()       OrdSetFocus( nOrder )

      lUnique := .NOT. DbSeek( xIndexValue )

      OrdSetFocus( nOldOrder )
      DbGoTo( nRecno )

      DbRegisterClient( self )

   RETURN lUnique
```
The functionality of the *:isIndexUnique()* method is very limited.
All it does is search for a value in the specified index and return the
value .T. (true) if the value is not found. An important point shown
here is that the DataDialog object executing the method must be
deregistered in the work area. It was initially registered in the work
area by the method *:create()*, causing the method *:notify()* to
be called every time the record pointer changes. In this case, it is a
method of the DataDialog object changing the pointer by calling
DbSeek(). If the DataDialog object were not deregistered, an implicit
recursion would result since each change to the pointer via DbSeek()
calls the method *:notify()*. For this reason, DbDeRegisterClient()
is used to deregister the DataDialog object prior to the call to
DbSeek(). It is again registered in the work area using
DbRegisterClient() after DBSeek().

In summary, the DataDialog class solves many problems which must be
considered when programming GUI applications that work with databases.
Record pointer movements are easily identified in the method
*:notify()* that is automatically called when the DataDialog object
is registered in the current work area using the function
DbRegisterClient(). Before the record pointer is moved, a DataDialog
object copies the changed data in *:editControls* back into the
database. After the record pointer is changed, a DataDialog object
displays the current data. Data validation occurs prior to data being
written into the database either by a new record being appended or
existing data being overwritten. Whether new data is being saved or
existing data modified is determined by the DataDialog object.

---

#### DataDialog and data entry screens
Objects of the DataDialog class described in the previous section are
appropriate for programming data entry screens in GUI applications. Each
input screen is an independent window that is displayed as a child of
the application window. In each child window (input screen) Xbase Parts
are added to edit the database fields. Because they are separate
windows, it is recommended that each entry screen be programmed in a
separate routine. The tasks of this routine include opening all
databases required for the entry screen, creating the child window
(DataDialog), and adding the Xbase Parts needed for editing the database
fields to the entry screen. In the example application MDIDEMO, two
entry screens are programmed, one for customer data and one for parts
data. The process of creating the data entry screen is the same in both
cases. Sections of the program code from the file MDICUST.PRG are
discussed below to illustrate various aspects significant when
programming data entry screens:

```
   ********************************************************************
   * Customer Dialog
   ********************************************************************
   PROCEDURE Customer( nRecno )
      LOCAL oXbp, oStatic, drawingArea, oDlg
      FIELD CUSTNO, MR_MRS, LASTNAME, FIRSTNAME, STREET, CITY, ZIP , ;
            PHONE , FAX   , NOTES   , BLOCKED  , TOTALSALES

      IF ! OpenCustomer( nRecno )       // open customer database
         RETURN
      ENDIF

      oDlg := DataDialog():new( RootWindow():drawingArea ,, ;
                                {100,100}, {605,315},, .F.  )
      oDlg:title := "Customer No: "+ LTrim( CUSTNO )
      oDlg:icon  := ICON_CUSTOMER
      oDlg:create()
      /* ... */
```
The Customer() procedure creates a new child window in the MDI
application where customer data can be edited. LOCAL variables are
first declared to reference the Xbase Parts created and all of the
database fields are identified to the compiler as field variables.
Before the child window (DataDialog) is created, the required
database(s) must be open. This occurs in the function OpenCustomer()
which returns the value .F. (false) only if the customer database could
not be opened. Opening the database might fail because another
workstation has the file exclusively open or the file is simply not
found.

**Note:** Testing for the existence of files should have already
been done at startup in the Main procedure.

When the required file(s) can be opened, the dialog window is created.
This is done using DataDialog class method *:new()* which generates
a new instance of the DataDialog class. The parent of the new object is
the drawing area (*:drawingArea*) of the application window created
in AppSys() and returned by the user-defined function RootWindow(). As
soon as the child window is created, the Resource ID for an icon must
be entered into the instance variable *:icon*. This icon is
displayed within the application window when the child window is
minimized. In this example, the #define constant ICON_CUSTOMER is used.
An icon is declared in a resource file and must be linked to the
executable file using the resource compiler. If no icon ID is
specified for a child window, the window contents in the range from
point {0,0} to point {32,32} are used as the icon when the window is
minimized. This means everything visible in the lower left corner of
the child window up to the point {32,32} appears as the symbol for the
minimized child window.

In the example program MDICUST.PRG, only the CUSTOMER.DBF database file
needs to be opened. It is important for the customer database to be
reopened each time the procedure Customer() is called. This is shown in
the program code of the function OpenCustomer():

```
   ********************************************************************
   * Open customer database
   ********************************************************************
   FUNCTION OpenCustomer( nRecno )
      LOCAL nOldArea := Select(), lDone := .F.

      USE Customer NEW
      IF ! NetErr()
         SET INDEX TO CustA, CustB
         IF nRecno <> NIL
            DbGoto( nRecno )
         ENDIF
         lDone := .T.
      ELSE
         DbSelectArea( nOldArea )
         MsgBox( "Database cannot be opened" )
      ENDIF

   RETURN lDone
```
Each instance of the DataDialog class (each data entry screen) manages
its own work area. If the Customer() procedure is executed 10 times, 10
data entry screens are created for customer data and the CUSTOMER.DBF
file is opened 10 times. This rule is standard for event oriented GUI
applications: **Each dialog opens its own database**. This requires
some consideration for programmers coming from DOS procedural
programming, since the same approach is not appropriate under DOS
because of the 255 file handle limit. This limit does not exist under
a 32bit operating system. Access to a single database file from several dialogs does
require that protection mechanisms be implemented in the Xbase++
application. The mechanisms for locking records or files is sufficient
under Xbase++ so that when the program allows simultaneous access on a
network, it will also handle the file being opened multiple times
within a single application.

Each call to OpenCustomer() opens the customer database in a new work
area and the method *DataDialog:create()* registers the dialog window
in this new work area. From this point on, the DataDialog object is
notified about each change in the work area (via the method
*:notify()*) and can be assigned the appropriate XBPs (via
*:editControls*) so that they can automatically be handled by the
DataDialog methods. (Note for Clipper programmers: the expression USE
Customer NEW is allowed in Xbase++ without specifying an alias name. If
a database is opened multiple times, Xbase++ provides a unique alias
name formed from the file name and the number of the current work area).

When the database is open and the DataDialog (the child window) is
created, the most important processes for programming a data entry
screen are nearly complete. Xbase Parts must still be added to the
dialog window. These include both XBPs that contribute to the visual
organization of the data entry screen (borders and text) and XBPs that
allow access to database fields via *:dataLink*. This second group is
primarily made up of objects from the classes XbpSLE, XbpCheckBox and
XbpMLE. XbpSLE objects provide single line data entry fields,
XbpCheckBox objects manage logical values and XbpMLE objects provide
multiple line data entry fields that allow memo fields to be edited.
Objects of the classes XbpSLE, XbpCheckBox and XbpMLE are sufficient to
program the sections of data entry screens where database fields are
edited.

Boxes that are displayed by XbpStatic objects are used to provide
visually organization of data entry screens. Entry fields are not only
visual separated when they appear in a box, but the fields can also be
grouped in the program logic. The following program section shows
another example of code defining a part of a data entry screen. This
example is a continuation of the Customer() procedure:

```
      // Get drawing area from dialog
      drawingArea := oDlg:drawingArea

      oStatic := XbpStatic():new( drawingArea ,, {12,227}, {579,58} )
      oStatic:type := XBPSTATIC_TYPE_GROUPBOX
      oStatic:create()
```
In the above sample, the drawing area (*:drawingArea*) of the dialog
window is retrieved and passed as the parent for the dialog elements to
be displayed in the window. The first dialog element is an XbpStatic
object responsible for displaying a group box. This box displays text
(the caption) in the upper left corner. A group box is used for
grouping data entry fields and acts as the parent for all the Xbase
Parts which are displayed within the group box. In other words: the
parent for a group box is the *:drawingArea* and the parent for the
Xbase-Parts displayed within the group box is the XbpStatic object
representing the box. For this reason the XbpStatic object is
referenced in the variable *oStatic* and is used as the parent in
the example of creating data entry fields shown below:

```
   oXbp := XbpSLE():new( oStatic,, {95,135}, {180,22} )
   oXbp:bufferLength := 20
   oXbp:dataLink := {|x| IIf( x==NIL, Trim(LASTNAME), LASTNAME := x ) }
   oXbp:create():setData()

   oDlg:addEditControl( oXbp )   // register Xbp as EditControl
```
In the above sample, a data entry field is created for display within a
group box (the parent of the data entry field is oStatic). The XbpSLE
object accesses the database field NAME and the length of the edit
buffer is limited to the length of the database field. The field LASTNAME
has 20 characters in the example. A general incompatibility between
database fields and XbpSLE objects is handled in the *:dataLink* code
block. When data is read from the database field, the padding blank
spaces are included. If the data is copied directly from the field LASTNAME
into the edit buffer of the XbpSLE object, 20 characters are always
included in the edit buffer even for a name such as "Smith" that is only
five characters long. The blank spaces stored in the database field are
copied into the edit buffer of the XbpSLE object. The result is that the
edit buffer of the XBP object is already full and characters can only be
added to the edit buffer in "Overwrite" mode. An XbpSLE object considers
blank spaces as fully valid characters and to prevent these problems,
the blank spaces at the end of the name (trailing spaces) are explicitly
removed using Trim() when the data is read from the database field LASTNAME
within *:dataLink*.

An XbpSLE object can only edit values in its edit buffer that are of
"character" type. The maximum number of characters is 32KB. Values of
numeric or date type must be converted to a character string when copied
into the edit buffer of an XbpSLE object and converted back to the
correct type before being written into the database field. This must be
done in the data code block contained in *:dataLink*. Examples for
code blocks which perform type conversions are shown below:

```
   oXbp:dataLink := {|x| IIf(x==NIL, Transform( FIELD->NUMERIC, "@N"), ;
                                     FIELD->NUMERIC := Val(x) ) }
   oXbp:dataLink := {|x| IIf(x==NIL, DtoC( FIELD->DATE ), ;
                                     FIELD->DATE := CtoD(x) ) }
```
When database fields are read into the edit buffer of an XbpSLE object
blank spaces must be deleted and numeric and date values must be
converted to character strings. When the modified data is saved to the
database fields, values for date and numeric fields must again be
converted to the correct data type. This task is performed by the data
code block assigned to the instance variable *:dataLink*.

Another task of the data code block contained in *:dataLink* occurs
when more than one file is required for the data entry screen (the
DataDialog). In this case, fields from several databases are edited in a
single data entry screen and the data code block must also select the
correct work area for the field variable.

---

#### Program control in dialog windows
The previous discussions of GUI application concepts have focused on the
basic organization of a GUI program. The key issues discussed were the
program start, program execution, and program end. These correspond to
AppSys() with a menu system, the Main procedure with the event loop and
AppQuit(), respectively. The DataDialog class was discussed as a
mechanism for linking dialog windows with DatabaseEngines. This class
offers solutions to problems that can occur during simultaneous access
on a network or when a database is opened multiple times in a single
application. In the previous section, incorporating Xbase Parts into a
dialog window was illustrated. The final remaining question for
programming GUI applications is: How is the program controlled within an
individual dialog window?

A distinction must be made between controlling a window and controlling
an application. The overall running of the application is controlled by
the application menu installed in the application window. In an SDI
application, control of the application is basically the same as control
of the dialog window, since the application consists of only a single
dialog window. In the SDIDEMO example application, control of the
application through the menu system includes selecting the data entry
screens for customer data or for parts data. Control within windows
occurs using pushbuttons that allow record pointer movement within the
customer file or parts file, cause the current data to be saved or
terminate the data input.

In the example application MDIDEMO, the application control is limited
to opening the customer or parts data entry screen. A child window
presents data for a customer or a part. As soon as a child window is
opened, the application and the application menu no longer have control
over the newly opened window. Program control within a child window is
performed in an MDI application by a context menu that is an essential
control element for program control. A context menu is
generally activated by clicking the right mouse button. It is displayed
on the screen as a Popup menu. Its menu items provide a selection of
actions that are appropriate to execute within the window or in relation
to the dialog element where the right mouse click occurred.

The context menu in the MDIDEMO example application includes program
control of database navigation (DbSkip(), DbGoBottom(), DbGoTop()) and
elementary database operations such as "Search", "Delete" and "New
record". Programming a context menu requires the definition of an
XbpMenu object and is otherwise similar to programming application menu
objects. As an example, the program code to create the context menu for
the customer database used in MDIDEMO is shown below:

```
   ********************************************************************
   * Create context menu for customer dialog
   ********************************************************************
   STATIC FUNCTION ContextMenu()
      STATIC soMenu

      IF soMenu == NIL
         soMenu       := DataDialogMenu():new()
         soMenu:title := "Customer context menu"
         soMenu:create()

         soMenu:addItem( { "~New", ;
                           {|mp1,mp2,obj| DbGoTo( LastRec()+1 ) } ;
                       } )

         soMenu:addItem( { "~Seek" ,  ;
                           {|mp1,mp2,obj| SeekCustomer( obj:cargo ) } ;
                       } )

         soMenu:addItem( { "~Delete" , ;
                           {|mp1,mp2,obj| DeleteCustomer( obj:cargo ) } ;
                       } )

         soMenu:addItem( { "S~ave" , ;
                           {|mp1,mp2,obj| obj:cargo:writeData()  } ;
                       } )

         soMenu:addItem( MENUITEM_SEPARATOR )

         soMenu:addItem( { "~First" , ;
                           {|mp1,mp2,obj| DbGoTop() } ;
                       } )

         soMenu:addItem( { "~Last" , ;
                           {|mp1,mp2,obj| DbGoBottom() } ;
                       } )

         soMenu:addItem( MENUITEM_SEPARATOR )

         soMenu:addItem( { "~Previous" , ;
                           {|mp1,mp2,obj| DbSkip(-1) } ;
                       } )

         soMenu:addItem( { "~Next" , ;
                           {|mp1,mp2,obj| DbSkip(1) } ;
                       } )

         // menu items are disabled after Bof() or GoTop()
         soMenu:disableTop    := { 6, 9 }

         // menu items are disabled after GoBottom()
         soMenu:disableBottom := { 7, 10 }

         // menu items are disabled at Eof()
         soMenu:disableEof    := { 1, 2, 3 }

      ENDIF

   RETURN soMenu
```
A code block is defined for each menu item in the context menu. This
code block is executed when the user selects the menu item. Many of the
code blocks control database navigation using functions such as
DbSkip(), DbGoTop(), and DbGoBottom(). The DataDialog object is
automatically notified of these operations (its *:notify()* method is
called) since it is registered in the work area. The context menu itself
can only be activated on the DataDialog object (child window) which
currently has focus. The menu is activated with a right mouse click that
must occur within the DataDialog window. The DataDialog window activates
its context menu through the following callback code block (see
MDICUST.PRG file, function Customer()):

```
      drawingArea:RbDown := {|mp1,mp2,obj| ;
           ContextMenu():cargo := obj:setParent(), ;
           ContextMenu():popup( obj, mp1 ) }
```
The *:drawingArea* is the drawing area of the DataDialog window. The
ContextMenu() function is shown above. This function returns the
contents of the STATIC variable *soMenu*, which is the context menu.
The code block parameter *obj* contains a reference to the Xbase
Part that is processing the event xbeM_RbDown (right mouse button is
pressed). In this case, this is the drawing area of the DataDialog
(*:drawingArea*) and the expression *obj:setParent()* returns the
DataDialog object that is assigned to the *:cargo* instance variable
of the context menu. This all occurs before the context menu is
displayed using the method *:popUp()*. The current mouse coordinates
(relative to *obj*) are contained in *mp1*. This allows the
return value of ContextMenu() (the context menu) to be displayed at the
position of the mouse pointer.

When a menu item is selected in the context menu, the DataDialog object
where the context menu is activated is always contained in the
*:cargo* instance variable. This DataDialog object has the focus
(otherwise it would not react to a right mouse button click). The
DataDialog object with the focus was previously selected via the
callback code block *:setDisplayFocus* which sets the appropriate
work area as the current work area. Database navigation can occur in the
context menu by simply calling DbSkip() or DbGobottom() without the work
area where the movement is to occur being specified. The work area is
selected by the DataDialog object when it receives the focus. The
context menu can only be activated on a DataDialog object that has the
focus because only the DataDialog object with focus reacts to the event
xbeM_RbDown and the context menu is only activated in the callback code
block *:RbDown*.

This discussion outlines program control via a context menu as it is
used in the example application MDIDEMO (it may be easier to follow by
stepping through the code in the debugger). In conclusion, a context
menu can be an important control element in a GUI application. Generally
a context menu is not specific to a work area but calls functionality
that must operate regardless of the work area. In short: a context menu
controls an Xbase Part.

---

### Touch input
On computers with a touch digitizer, another means of input exists in
addition to the mouse and the keyboard. On these machines, one or more
fingers can be used to execute commands and to operate the controls in 
an application's user interface. For example, a push button can be 
operated by performing a so-called tap gesture, which means tapping
a finger at the appropriate position on the screen.

The system recognizes a set of pre-defined gestures which are outlined
in the chapter "Touch gestures".

Whenever one of the pre-defined gestures is performed by the user, 
the application is notified using a dedicated event. Code can be written
by the application developer which implements the behavior or command 
corresponding to the gesture, and which is executed automatically upon 
reception of the event. The chapter 
"Processing touch gestures"
contains further details about the interfaces and protocols associated
with processing touch input.

> **Note:** Touch input is supported on machines running Windows 7 or newer.

---

#### Touch gestures
The system recognizes a number of pre-defined gestures which can be
used to operate the controls or execute commands in an application.
The following table lists the touch gestures which are supported.

| Supported touch gestures |  |
|---|---|
| Gesture | Description |
|  | Tap Gesture A one-finger gesture used to select an item. Equivalent to and reported as a mouse button left-click. |
|  | Double-Tap Gesture Used to activate an object’s default action, equivalent to and reported as a mouse-button double-click. |
|  | Pan Gesture Used to move objects on the screen or to scroll within a list of items. This is a one- or two-finger gesture. |
|  | Rotate Gesture Used to rotate objects on the screen. This is a two-finger gesture. |
|  | Zoom Gesture Used to change an object’s size. This is a two-finger gesture. |
|  | Two-Finger Tap Gesture A tap gesture performed with two fingers. |
|  | Press-and-Tap Gesture Executed by first selecting an object with a finger, and performing a tap with a second finger. Configurable as the equivalent to a mouse button right-click on some platforms. In this case, a press-and-tap gesture is reported as a right-click. |
|  | Press-and-Hold Gesture A tap gesture with the finger being left on the screen for a certain period of time. Equivalent to and reported as a mouse button right-click under Windows 8. |

> **Note:** The Xbase Part library currently recognizes two touch points, 
> which translates to two fingers which can be used simultaneously for 
> executing gestures.

**Note:** Touch input is supported on machines running Windows 7 or newer.

---

#### Processing touch gestures
The following interfaces are used with touch input:

| Interfaces for processing touch events |  |  |
|---|---|---|
| Interface | Type | Description |
| :InputMode | Member var. | Controls touch behavior for an UI element |
| :Gesture, Gesture() | Event | Notifies application about touch gestures |
| IsTouchEnabled() | Function | Determines system capabilities |

Setting up the application for processing touch events generally
involves the following steps:

1. Enabling touch events on the respective UI element

2. Configuring the touch sub-system

3. Writing an event handler which implements the desired behavior

The following paragraphs outline each of these steps in turn.

Enabling touch events
By default, the system automatically performs touch-processing 
for certain UI elements in order to implement platform
compatible behavior. For this reason, standard UI elements 
such as list boxes and push buttons can be operated using touch 
gestures without having to write additional code.

In certain cases, however, this default behavior may have to be
altered, or new behavior may have to be implemented for a custom
control. In these cases, touch events must be explicitly enabled.
This is done by assigning the constant XBP_INPUTMODE_TOUCHGESTURES 
to the :inputMode member variable 
of the respective Xbase Part.
Afterwards, the system generates an xbeP_Gesture event whenever
a touch gesture is performed by the user involving the respective
Xbase Part. More information about handling 
 xbeP_Gesture is provided
in subsequent paragraphs.

> Applications can use the IsTouchEnabled() environment
> function to determine whether a touch digitizer is installed
> in the computer, and whether touch input is enabled in the 
> operating system.

By default, the constant XBP_INPUTMODE_SYSTEMDEFAULT is contained
in the member variable *:inputMode* of an Xbase Part after it
is created. In this mode, platform compatible behavior
is active. In some cases, this behavior is implemented in the 
corresponding Xbase Part class (using Gesture events). However, 
often the way a certain elements reacts to touch gestures is
due to behavior which is intrinsic to the underlying operating system
control.

> Applications should not make assumptions on whether the system
> generates touch events for a particular UI element as part
> of the default processing. Instead, applications 
> should use the :inputMode 
> member variable to explicitly enable touch events.

Configuring the touch sub-system
The system allows for a much finer control of the touch
feature than just enabling touch gesture events for an UI 
element. To do this, additional constants are defined in the
file xbp.ch which can be assigned to the *:inputMode*
instance variable. This allows to disable individual touch 
gestures, for example, so that xbeP_Gesture events are 
generated only for those touch gestures the application is
actually prepared to handle. In addition, constants exist 
to configuring certain properties of the touch sub-system.
See the documentation on 
 :inputMode member 
variable for further details on the various options which 
can be configured via this instance variable.

```
  Example, TBD
```
Writing an event handler
If touch gesture events are enabled for one of its UI
elements, the application gets notified whenever one of 
the pre-defined gestures is executed. This occurs via 
a dedicated event (xbeP_Gesture) which is generated by 
the system.

In order to implement behavior for a certain touch gesture, 
a suitable event handler must be implemented by the 
application developer. This handler can coded as a code 
block, or it can be implemented in a method of a
user-defined Xbase Part class. If the event handler 
is coded as a code block, it must be assigned to the
 :gesture callback
slot of the Xbase Part for which the behavior is to be 
implemented.

Note that for compatibility reasons, the gestures which
correspond to a left-click or a right-click with the
mouse are reported as mouse events to the application.
No gesture event is generated in this case. This means
that the tap gesture can be handled in the same way
as a mouse click, for example. In fact, no additional
code needs to be written if the application already
contains code handling mouse events.

```
Example, TBD
```
A touch gesture being performed by the user may result
in a stream of xbeP_Gesture events being sent to the
application, each corresponding to a certain state
within the overall gesture. The speed with which 
each event is processed directly affects how responsive 
the front-end of the application feels to the user.
For this reason, xbeP_Gesture events are sent synchronously 
to the application. This is done by executing the 
 :handleEvent() 
method of the respective Xbase Part directly. This means
that the xbeP_Gesture event code will never be retrieved
by the function AppEvent() , because the system 
bypasses the application's event queue.

In Xbase++, Xbase Parts are created and maintained 
by a special system thread called the UI thread.
Because of their synchronous nature, the application-defined
event handlers for processing xbeP_Gesture are executed
in that thread.

> Applications must assume all thread-local settings to be 
> at their default values when processing xbeP_Gesture
> events.

Gesture event routing
When a touch gesture is performed by the user, the
gesture events generated for the gesture are first 
routed to the UI element the finger is positioned over. 
If a touch gesture is performed over
a group of elements which are stacked upon each other,
the corresponding events are first sent to element
which is in the foreground (at the top of the z-order).
This behavior is similar to the way mouse events are 
processed by the system.

Unlike with regular computers which tend to be 
operated with a mouse and keyboard, however, on a 
touch-enabled device the finger often is the sole means 
of input. Also, touch gestures tend to have far less
precision than the strict point-and-click methodology
employed using a mouse. For this reason, touch gesture
events are handled in a slightly different way. Whereas
a mouse click occurs (and hence is handled) only on
a single object, a gesture event travels upwards in
the parent/child hierarchy. For example, if a pan
gesture is performed over a push button, for example,
the corresponding xbeP_Gesture events will cause the
code block in the push button's *:gesture* callback 
slot as well as its *:gesture()* callback method
to be executed. Afterwards, the gesture event will
be routed to the parent object and so on. This kind
of event delegation makes it easier to implement
behavior for compound objects such as a browse, for
example, and also simplifies using gestures for
triggering application-wide commands.

In some cases this scheme may cause problems, however, 
because it introduces the risk of triggering event
handling code several times for a single event. 
In this case, the default processing normally performed
by the system must be disabled to prevent gesture
events from being routed to the parent object.

> The system default event processing can be disabled 
> via the XBP_INPUTMODEGF_NOLEGACYSUPPORT constant.
> See the documentation on the 
>  :inputMode 
> member variable for further information.

---

#### Touch input in character mode applications
Touch input is not supported in console (VIO) applications. 
However, the XbpCrt class which is used as the console 
window in Hybrid Mode applications features all of the
touch-related interfaces described in the previous
chapters.

> A Hybrid Mode application is a character mode application 
> which is linked using the /PM:PM linker switch. In this case, 
> a special console window is used which allows using
> text-mode commands in a graphics mode (GUI) 
> application.

If touch input is to be supported in a character mode
application, the application must be linked as a GUI
application. Also, an XbpCrt window must be used as 
the console window, which is the default established
by the standard AppSys() procedure provided in the
appsys.prg file. Also, SetMouse(.T.) must be called
to enable mouse/non-keyboard events.

Once the character mode application has been set up 
correctly, touch gestures can be processed using the 
(XbpCrt) console window's 
 :gesture 
callback slot. Also, certain gestures are used to 
simulate standard events. A tap gesture is reported
as a regular mouse click, which ensures text-mode
commands such as AChoice() continue
to operate as expected.

```
  Example, TBD
```

---

## The Xbase++ Graphics Engine (GRA)
This chapter describes the Xbase++ GraphicsEngine (GRA engine) which
provides the programmer a convenient environment for graphic output. The
GRA engine provides functional access to the graphic output system.
It includes a total of 32 functions which can be used to easily
create simple, up-to-date business graphics such as bar charts and pie
diagrams. The GRA engine can also display bitmaps and metafiles and
modify the appearance of dialog elements (Xbase-Parts).

Basics for graphic output

Graphic primitives

Attributes for graphic primitives

Graphic segments

Graphic paths

Graphic transformations and raster operations

---

### Basics for graphic output
Using the GRA engine requires that an Xbase++ program be linked in for the
GUI mode. Graphic output cannot be done in VIO mode.
All graphic functions begin with the prefix
"Gra". They often require graphic coordinates which are generally
specified in "pixel units". A pixel is a dot on the screen. The default
size of a window in which an Xbase++ application is run is 640x400
pixels. The origin of the graphic coordinate system (the point 0,0) is
at the bottom left corner of a window.

In text mode (VIO mode), the coordinates of the screen cursor are
determined using the functions Row() and Col(). The origin of the
coordinate system in text mode is the upper left corner of the window
and the default size of a window is 25 rows and 80 columns. When
programming using graphic functions, a different graphic coordinate
system must be used. It has a different origin than the text mode
coordinate system, and row and column coordinates are not used. Graphic
X and Y coordinates are used instead. The XY coordinates are in relation
to the geometric X axis (horizontal) and Y axis (vertical).

Graphic output does not involve a screen cursor such as the one used in
text mode to identify the current position on the screen. Instead,
graphics mode incorporates a "pen". The pen position in graphics mode is
similar to the cursor position in text mode. The pen position is defined
as a point in the coordinate system and the cursor position is defined
in terms of its row and column position. In graphics programming, a
point is always represented by an array containing two elements which
represent the X and Y coordinates for a point. The following code shows
a comparison of cursor and pen position:

```
   SetPos( 10, 20 )             // position cursor in text mode
   ? Row()                      // result: 10
   ? Col()                      // result: 20

   GraPos( , {20,10} )          // position pen in graphics mode
   ? GraPos()                   // result: { 20, 10}
```
**Note:** The origin of the coordinate system for graphic output is
lower left while in text mode it is upper left. The unit for the
coordinate system is "pixel". One pixel (or point) is specified
using a two-element array.

Graphic output generally occurs in the current window. When the output
is not in a window (for example, it may be sent to a printer), the
output mechanism for graphics must be taken into account.
Graphic output occurs only in what is called a "presentation
space".

**Note:** In Xbase++, presentation spaces are provided by the
XbpPresSpace() class.

A presentation space contains the part of the
definition for graphic output that is independent of the output device.
A graphic can look different depending on the output device used for
the display. Example: he display of a graphic on the screen occurs in
a window. The unit for the coordinate system is the "pixel". When the
graphic is output to a printer, the unit "0.1 cm" could be selected
instead of pixel. The output of the graphic on the printer would then
differ considerably from the output in the window.

In the discussion of graphic output, the device independent output
must be distinguished from device dependent output.
A presentation space defines everything required for
device independent display of graphics. This includes, for example:

- Origin and unit of the coordinate system

- Colors for the display

- Type of line for lines

- Fill pattern for areas

- Font type and size for characters

- Size of the display area

The presentation space can be thought of as an abstract drawing area
for graphic output (a presentation space can also be thought of as
similar to an empty piece of paper that can be drawn on). It defines
all attributes for graphic output that are independent of the output
device. An output device is, for example, a window (the screen) or a
printer. A physical output device is called a "device context".
A device context contains all device dependent attributes. To display
graphic output, a presentation space (device independent) must be
combined with a device context (device dependent). Nothing drawn in the
presentation space is visible. Only by linking the presentation space
with a device context can graphic output in the presentation space be
made visible on the physical output device.

As long as graphic output occurs only in an XbpCrt window, the
presentation space does not need to be dealt with because that window
has a presentation space associated with it and makes the device
context available. In the description of the GRA engine and its
functions other windows or output devices are not considered. They are
described in the chapters Presentation Spaces for Graphic Output
and Graphic output devices.

In all graphic functions the first parameter
specifies the presentation space for drawing. The current XbpCrt window
is the default presentation space so that neither a device context nor
a presentation space need to be specified when drawing in the current
window. If a window is created in the default size, a drawing area of
640x350 pixels is available. The pen position is at the point {0,0}
after the window is created. Drawing output always begins at the
current pen position. Because it sets the pen position, the function
GraPos() is an important, fundamental function of the GRA engine.
Another basic function is GraError() which determines whether graphic
output was successful or an error occurred.

| Basic functions for the GRA engine |  |
|---|---|
| Function | Description |
| GraPos() | Return or set pen position |
| GraError() | Return numeric error code for last graphic output |

The GRA engine is dependent on the hardware and on installed device
drivers in the same way as the operating system does. If graphic output does
not occur as expected, GraError() tests whether the graphic operation is
unsupported by the hardware or device driver.

---

### Graphic primitives
"Graphic primitives" are required to produce graphics. They are
functions that draw elementary graphic figures, like lines, circles and
rectangles. They always draw in a presentation space which displays
itself in a device context that makes the result of graphic primitives
visible on a physical output device.

Graphic primitives are the basic building blocks for graphic output. The
GRA engine makes use of the six graphic primitives listed in the
following table:

| Graphic primitives |  |
|---|---|
| Function | Description |
| GraMarker() | Draws marker |
| GraLine() | Draws line |
| GraBox() | Draws box or rectangle |
| GraStringAt() | Draws character string |
| GraSpline() | Draws curve (Splines) |
| GraArc() | Draws circle, arc or ellipse |
| GraQueryTextBox() | Returns the coordinates of a character string |

The functions in this table draw six elementary graphic figures:
markers, lines, rectangles, circles, splines and character strings. The
function GraQueryTextBox() is not a graphic primitive and does not
display anything. This function determines the coordinates of the area
occupied by a character string when it is output. This is significant
for correct positioning of character strings on the display, especially
with proportional fonts. The following illustration shows the result of
various graphic primitives.

***Output of graphic primitives***

This illustration shows a few of the possibilities provided by the GRA
engine through its graphic primitives. The illustration is created
using Xbase++ and contains four examples. In the upper left quadrant
lines, splines and markers are shown (the GraMarker(), GraLine() and
GraSpline() functions). The upper right quadrant is drawn using
GraStringAt(), GraQueryTextBox() and GraBox(). In the bottom half of
the illustration two business graphs are shown. The bar graph is drawn
mainly using GraBox() and GraLine() and the pie chart uses the function
GraArc().

---

### Attributes for graphic primitives
Attributes are set before drawing in order to modify the output of
graphic primitives. These settings are valid until they are reset. For
example, colors, line types and fill patterns for areas can be defined.
The number of attributes differs for different graphic primitives.
Attributes are defined in the form of an attribute array whose size and
elements are determined using constants defined in the GRA.CH file.
Also, the values that are entered in the elements of the attribute array
are represented using #define constants. The basic procedure for
changing attributes of graphic primitives is shown in the following
code:

```
aAttribute := Array( GRA_AL_COUNT )       // create empty attribute
                                          // array for lines

aAttribute[ GRA_AL_TYPE ]  := GRA_LINETYPE_SHORTDASH
aAttribute[ GRA_AL_COLOR ] := GRA_CLR_RED // select line type "short
                                          // dash" and the color red

GraSetAttrLine( , aAttribute )            // set line attributes
```
This code illustrates the naming convention used by the GRA engine for
the #define constants. All the constants begin with the prefix GRA_.
Generally another prefix is also included to identify the group of GRA_
constants and a suffix is included at the end which uniquely defines
the constant. Attributes can be set for markers, lines, areas and
character strings. Thus, there are four possible attribute arrays that
are created using the four constants:

```
aAttrMarker := Array( GRA_AM_COUNT ) // attribute array for markers
aAttrLine   := Array( GRA_AL_COUNT ) // attribute array for lines
aAttrArea   := Array( GRA_AA_COUNT ) // attribute array for areas
aAttrString := Array( GRA_AS_COUNT ) // attribute array for string
```
The letters AM, AL, AA and AS are abbreviations for "attribute marker",
"attribute line", "attribute area" and "attribute string". Each element
of an attribute array defines a specific attribute. An element is
identified by a #define constant which is prefixed by the attribute
array prefix such as GRA_AM_, GRA_AL_, GRA_AA_ or GRA_AS_. An attribute
is set by assigning a value to the appropriate element in the attribute
array. For each attribute there is only a limited number of valid values
which are again used in the form of #define constants.

```
aAttribute[ GRA_AL_TYPE ] := GRA_LINETYPE_SHORTDASH
```
In this line of code, the attribute "line type" receives the value for a
short dashed line. Valid values for line types (more precisely, for the
attribute GRA_AL_TYPE) are constants that are prefixed with
GRA_LINETYPE_. For each attribute there is a group of #define constants
like this that can be assigned as the value for the attribute.

Attributes are defined for a presentation space and therefore the
attribute array must be passed to the presentation space after the
attribute is inserted into the array. Only then are the attributes
actually set and used for the graphic primitives during drawing. The
functions used to assign the attribute arrays to the presentation space
are listed in the following table.

| Functions for attributes of graphic primitives |  |
|---|---|
| Function | Description |
| GraSetAttrMarker() | Sets attributes for markers |
| GraSetAttrLine() | Sets attributes for lines |
| GraSetAttrArea() | Sets attributes for areas |
| GraSetAttrString() | Sets attributes for character strings |
| GraSetColor() | Sets colors for all graphic primitives |
| GraSetFont() | Sets font for graphic output of characters |

The GraSetAttr..() functions pass an attribute array to a presentation
space.

**Note:** These functions are coded in the GRASYS.PRG file. They
call corresponding methods of an XbpPresSpace object.

The attributes
set for markers are used by the graphic primitive GraMarker(). The
attributes for lines are used by GraLine() and GraSpline(). They are
also used by GraArc() and GraBox() when a circle or a rectangle is
drawn with a border (the border is a line). If a circle or a rectangle
is to be filled with a pattern, the attributes for areas are used.
These are defined by GraSetAttrArea(). The graphic primitives GraArc()
and GraBox() use line attributes as well as area attributes. Attributes
for character strings are used exclusively by GraStringAt(). The
following tables give an overview of the attributes that can be set for
markers, lines, areas and character strings.

| define constants for the attribute array for markers - GraSetAttrMarker() |  |  |
|---|---|---|
| Array element | #define \| value | Description |
| GRA_AM_COLOR | GRA_CLR_* | Foreground color |
| GRA_AM_BACKCOLOR | GRA_CLR_* | Background color |
| GRA_AM_MIXMODE | GRA_FGMIX_* | Mix attribute for foreground color |
| GRA_AM_BGMIXMODE | GRA_BGMIX_* | Mix attribute for background color |
| GRA_AM_SYMBOL | GRA_MARKSYM_* | Marker symbol |
| GRA_AM_BOX | {nXsize, nYsize} | Size of the marker symbol |

| define constants for the attribute array for lines - GraSetAttrLine() |  |  |
|---|---|---|
| Array element | #define group | Description |
| GRA_AL_COLOR | GRA_CLR_* | Foreground color |
| GRA_AL_MIXMODE | GRA_FGMIX_* | Mix attribute for foreground color |
| GRA_AL_WIDTH | GRA_LINEWIDTH_* | Line width |
| GRA_AL_TYPE | GRA_LINETYPE_* | Line type |

| define constants for the attribute array for areas - GraSetAttrArea() |  |  |
|---|---|---|
| Array element | #define \| value | Description |
| GRA_AA_COLOR | GRA_CLR_* | Foreground color |
| GRA_AA_BACKCOLOR | GRA_CLR_* | Background color |
| GRA_AA_MIXMODE | GRA_FGMIX_* | Mix attribute for foreground color |
| GRA_AA_BGMIXMODE | GRA_BGMIX_* | Mix attribute for background color |
| GRA_AA_SYMBOL | GRA_SYM_* | Fill pattern for areas |

| define constants for the attribute arrays for character strings |  |  |
|---|---|---|
| Array element | #define \| value | Description |
| GRA_AS_COLOR | GRA_CLR_* | Foreground color |
| GRA_AS_BACKCOLOR | GRA_CLR_* | Background color |
| GRA_AS_MIXMODE | GRA_FGMIX_* | Mix attribute for foreground color |
| GRA_AS_BGMIXMODE | GRA_BGMIX_* | Mix attribute for background color |
| GRA_AS_BOX | {nXsize,nYsize} | Size of each character |
| GRA_AS_ANGLE | {nX,nY} | Output angle of character strings |
| GRA_AS_SHEAR | {nX,nY} | Shear of characters (italics) |
| GRA_AS_DIRECTION | GRA_CHDIRN_* | Write direction |
| GRA_AS_HORIZALIGN | GRA_HALIGN_* | Horizontal alignment |
| GRA_AS_VERTALIGN | GRA_VALIGN_* | Vertical alignment |
| GRA_AS_EXTRA | nExtra | Distance between characters in character strings |
| GRA_AS_BREAK_EXTRA | nBreakExtra | Distance between words |

**Colors for graphic primitives**

The function GraSetColor() defines the foreground and background color
for the graphic primitives of the GRA engine. Colors defined using the
function SetColor() are valid only for display in text mode and in
hybrid mode. The GraSetAttr..() functions can individually set colors
for markers, lines, areas and character strings that are then used
instead of the globally defined colors. With the exception of lines,
graphic primitives have a foreground and a background color. Lines have
only a foreground color. The background color is not generally visible.
It is used when displaying characters, which are always surrounded by a
rectangle. The rectangle surrounding each character is drawn in the
background color and the character itself (the letter) is displayed in
the foreground color. The mix attribute for the background color must
be defined in order to make the background color visible. Color mix
attributes can be defined for the foreground color as well as for the
background color. They determine how the colors of graphic primitives
are mixed with each other when the output of a graphic primitive covers
an already existing drawing.

***Mix of foreground and background colors***

In this illustration, the circles are drawn first. The mix attribute for
the foreground color is changed from GRA_FGMIX_OVERPAINT (the default
value, that causes the new primitive to cover the old) to GRA_FGMIX_OR
prior to display of the lower square. When this mix attribute is set,
the foreground color of the square is mixed with the foreground color of
the existing drawing. When GRA_FGMIX_OR is set, the mix occurs using a
bitwise OR between the color values of the existing colors and the
colors of the new graphic being drawn. The area where the circle and
square are combined is visible in the mix color and this section appears
somewhat lighter than the rest of the circle. The color of the rest of
the square in the illustration is the result of the color mix between
dark gray (square) and pale gray (window color).

In the right part of the illustration, character strings are drawn over
a circle. Within the circle, the background color for characters is
visible. It causes the fill pattern of the circle to appear lighter. In
this case, the mix color is a result of the value GRA_BGMIX_OR for the
mix attribute of the background color of GraStringAt(). By default the
mix attributes are set so that the foreground color paints over
everything already displayed (GRA_FGMIX_OVERPAINT) and the background
color remains unaffected (GRA_BGMIX_LEAVEALONE). The mix attribute for
the foreground color is always significant when graphic primitives
overlap each other and the shared section is to remain visible. When
character strings are displayed, the mix attribute for the background
color should also be considered, since both the foreground color
(letter) and the background color (the rectangle which surrounds a
letter) are shown.

A special value for the color mix attribute for foreground colors is
GRA_FGMIX_XOR. The result of displaying graphic primitives when this
value is set is that the graphic primitives are deleted from the screen
if they are drawn at the same location a second time. Also, the
resulting mix color of a graphic primitive which paints over an existing
drawing depends on the color of the existing drawing and the color of
the graphic primitive. The following two tables list the constants that
can be used for the mix attribute of the foreground color and the
background color:

| Mix attributes for foreground colors |  |
|---|---|
| Constant | Description |
| GRA_FGMIX_OVERPAINT | Paints over existing colors |
| GRA_FGMIX_LEAVEALONE | Uses existing colors |
| GRA_FGMIX_OR | Mixes new and existing colors using bitwise OR of the color bits |
| GRA_FGMIX_XOR | Mixes new and existing colors using bitwise XOR of the color bits |
| GRA_FGMIX_AND | Mixes new and existing colors using bitwise AND of the color bits |
| GRA_FGMIX_NOTMERGESRC | Inverts mix color of GRA_FGMIX_OR |
| GRA_FGMIX_NOTMASKSRC | Inverts mix color of GRA_FGMIX_AND |
| GRA_FGMIX_NOTXORSRC | Inverts mix color of GRA_FGMIX_XOR |
| GRA_FGMIX_INVERT | Inverts existing color |
| GRA_FGMIX_NOTCOPYSRC | Inverts new color |
| GRA_FGMIX_SUBTRACT | Inverts new color and mixes it with existing color using bitwise AND of the color bits |
| GRA_FGMIX_MERGENOTSRC | Inverts new color and mixes it with existing color using bitwise OR of the color bits |
| GRA_FGMIX_MASKSRCNOT | Inverts existing color and mixes it with new color using bitwise AND of the color bits |
| GRA_FGMIX_MERGESRCNOT | Inverts existing color and mixes it with new color using bitwise OR of the color bits |
| GRA_FGMIX_ZERO | Resulting color is black (all color bits are set to 0) |
| GRA_FGMIX_ONE | Resulting color is white (all color bits are set to 1) |

| Mix attributes for background colors |  |
|---|---|
| Constant | Description |
| GRA_BGMIX_OVERPAINT | Paints over existing colors |
| GRA_BGMIX_LEAVEALONE | Uses existing colors |
| GRA_BGMIX_OR | Mixes new and existing color using bitwise OR of the color bits |
| GRA_BGMIX_XOR | Mixes new and existing color using bitwise XOR of the color bits |

**Set font for characters**

The function GraSetFont(), along with GraSetAttrString(), affects the
display of characters and character strings. GraSetFont() passes to a
presentation space an XbpFont object defining the font for graphic
display of characters. By default, the font "System VIO" is used. To
change the font, an XbpFont object must be created and passed to the
presentation space. The size can be defined when an XbpFont object is
created (the size is in points). When an XbpFont object is created
using XbpFont():new(), a font is not yet available, but is only loaded
into memory by the method *:create()* (refer to the
section "Basics of Xbase Parts" and
the discussion of their life cycle). Also, an XbpFont
object can only load fonts that are available as system fonts. A
distinction must be made between fonts that are device dependent (for
example, fonts only available for a printer) and those that are device
independent.

It is recommended that fonts be loaded using XbpFont():new() and then
modifid using GraSetAttrString(). The attributes for character strings
allow the creation of diverse font displays. This begins with the size
of individual characters and includes the angle in which a character is
displayed relative to the horizontal axis.

Because of internal differences between XbpFont()and GraSetAttrString(),
XbpFont() should be used only to load a font and GraSetAttrString()
should be used to define the attributes for displaying characters. It
should be noted that many attributes are valid only for vector fonts. A
vector font is drawn as the outline of the letters using graphic
primitives and then the outline is filled. A letter in a bitmap font
consists of a raster image. Because of this, the characters of a bitmap
font cannot be automatically converted to italics. In order to display
the characters of a bitmap font in italics, a separate italic bitmap
font is required.

---

### Graphic segments
A graphic segment contains one or more graphic primitives and allows the
result of several graphic primitives to be redrawn without having to
call the graphic primitives again. Graphic segments can also have a
numeric ID and can be found based on a specified point in the coordinate
system. For example, this can allow an application to determine which
graphic segment a mouse click occurred in. The definition of a graphic
segment is initiated using the function GraSegOpen() which returns the
numeric ID for the new segment. All subsequent calls to graphic
primitives are recorded in the segment until the definition of the
graphic segment is completed using GraSegClose().

After the graphic segment is defined, all graphic primitives contained
in the segment are redrawn when the function GraSegDraw() is called. The
functions used to program graphic segments are listed in the following
table:

| Functions for graphic segments |  |
|---|---|
| Function | Description |
| GraSegOpen() | Initiates definition of graphic segment |
| GraSegClose() | Terminates definition of graphic segment |
| GraSegPriority() | Sets drawing order of graphic segment |
| GraSegDestroy() | Releases graphic segment |
| GraSegDraw() | Draws graphic segment |
| GraSegDrawMode() | Specifies drawing mode for graphic segments |
| GraSegFind() | Locates graphic segment based on position |
| GraSegPickResolution() | Sets resolution used in searching for segments |

A graphic segment can be viewed as a complex primitive consisting of
many graphic primitives that are executed between GraSegOpen() and
GraSegClose(). Drawing, or making a graphic segment visible, depends on
the drawing mode defined in the presentation space when the segment is
opened with GraSegOpen(). There are three different modes that are set
using the function GraSegDrawMode():

| Drawing modes for graphic segments |  |
|---|---|
| Constant | Description |
| GRA_DM_DRAW | Primitives between GraSegOpen() and GraSegClose() are drawn but not stored |
| GRA_DM_RETAIN | Primitives between GraSegOpen() and GraSegClose() are stored but not drawn |
| GRA_DM_DRAWANDRETAIN | Primitives between GraSegOpen() and GraSegClose() are drawn and stored |

The GRA_DM_DRAW mode draws but does not store the primitives defined in
the segment. The segment cannot be redrawn using GraSegDraw(). This
mode is only useful when a drawing is to be stored in a metafile (see
the sub-section "The metafile - XbpMetaFile()"
in the section "Graphic output devices").

The GRA_DM_RETAIN drawing mode stores all graphic primitives in a
segment, but does not display them. This allows complex drawings to be
defined invisibly to the user step by step, and then made visible all
at once using GraSegDraw(). In the third drawing mode, output occurs
while the segment is being defined and all graphic primitives are
already visible when the segment is closed using GraSegClose(). In
this mode, the function GraSegDraw() only has to be called if the
segment needs to be redrawn.

If graphic segments are defined for a window, only graphic primitives
can be stored in the segment and not the attributes for the graphic
primitives. When a segment is drawn, the attributes for points, lines,
areas and characters that are set when GraSegDraw() is called are used
for the display.

**Note:** When graphic segments are stored in a metafile,
the attributes are also stored.

The defined graphic segments are arranged in priority which increases in
the order the segments were defined. The first segment defined has the
lowest priority and the last segment defined has the highest priority.
The priority determines the order in which graphic segments are drawn.
If the function GraSegDraw() is called without parameters, all graphic
segments are redrawn. The segment with the lowest priority is drawn
first and the segment with the highest priority is drawn last. This is
significant when graphic segments overlap each other during drawing. The
segments with higher priority paint over segments with lower priority.
The result is that segments with high priority appear "in front" and
segments with low priority appear "behind" the segments with high
priority. The priority can be thought of as the z axis in a three
dimensional coordinate system. The higher the priority, the more toward
the front the graphic segments appear if they overlap other segments.
The function GraSegPriority() raises or lowers the priority of an
individual segment in relation to a second segment.

A unique characteristic of graphic segments is the fact that they can be
"found" based on their position. This is done using the function
GraSegFind() which is passed the coordinates for a point as a parameter
and returns an array containing the numeric IDs of all the graphic
segments which encompass this point. The graphic segments can then be
used for user interaction. After a mouse click, for example, the
coordinates of the mouse pointer can be passed to the function
GraSegFind() in order to identify all graphic segments that include the
point where the mouse was clicked. The function GraSegFind() does not
consider the exact coordinates of the mouse pointer (the point at the
tip of the mouse pointer), but works with a virtual rectangle which is
moved along with the mouse pointer. It is possible to find a graphic
segment where the mouse pointer is near the segment but remains just
outside. In this case the virtual rectangle around the mouse pointer
overlaps the edge of the segment. The size of the virtual rectangle can
be set using the function GraSegPickResolution() and determines the
preciseness or resolution used by the function GraSegFind() in searching
for graphic segments.

---

### Graphic paths
A graphic path is very similar to a graphic segment. It is initiated
using the function GraPathBegin() and terminated using GraPathEnd().
Graphic primitives which are called between these two functions
describe the graphic path. The graphic path is defined in a manner
similar to the definition of a graphic segment but it has an entirely
different purpose: it defines the borders of an area.

After a graphic path is defined, the area described by it can be made
visible by any one of three path operations. An overview of path
operations is presented in the next table:

| Functions for graphic paths |  |
|---|---|
| Function | Description |
| GraPathBegin() | Initiates definition of graphic path |
| GraPathEnd() | Terminates definition of graphic path |
| GraPathFill() | Fills graphic path |
| GraPathOutline() | Outlines graphic path |
| GraPathClip() | Specifies graphic path as a clipping path |

Graphic primitives that are called between GraPathBegin() and
GraPathEnd() define the outline of an area that forms the graphic path.
The primitives are not drawn and remain hidden. The defined area can
then be filled with a color and/or pattern using GraPathFill(). The
attributes for areas set with GraSetAttrArea() are used. The border of
the defined area can be drawn using GraPathOutline() which makes the
primitives visible. In this case, the line attributes set with
GraSetAttrLine() are used.

After one of the two path operations (GraPathFill() or GraPathOutline())
are executed, the graphic path is discarded and is no longer available.
When an area is to be outlined as well as filled, a graphic path can be
defined within a graphic segment. The path can then be redefined using
GraSegDraw(). Example:

```
   nSegmentID := GraSegOpen()             // open segment

      GraPathBegin()                      // initiate path
      /* execute graphic primitives */
      GraPathEnd()                        // end path

   GraSegClose()                          // close segment

   GraPathFill()                          // fill area

   GraSegDraw( , nSegmentID )             // redefine path

   GraPathOutline()                       // outline path
```
Unlike GraPathOutline(), the path operation GraPathFill() requires that
the area described by the path be closed. If this is not the case, the
entire window is filled by GraPathFill().

A special path operation is performed using GraPathClip(). Anything
drawn in the window is limited to the area defined by the graphic path.
Output outside this area is not possible while the clipping path is set.
This includes all graphic functions as well as the functions available
in hybrid mode, like QOut() and Alert(). The clipping path is activated
using GraPathClip(, .T.) and must be deactivated using
GraPathClip(, .F.).

***Graphic paths***

This illustration shows some of the ways in which graphic paths can be
used. On the left a clip path is defined by two concentric circles
(using the function GraArc()). Within the clip path, a character string
is drawn several times using GraStringAt(). The "paper airplane"
consists of only seven points. The points are connected to each other
using GraLine() and the graphic paths are defined and then outlined and
filled with various patterns. Three fill patterns are used to illustrate
the separate graphic paths, (the two "wings" are one graphic path). The
text "Alaska" is drawn between GraPathBegin() and GraPathEnd() and then
filled with a pattern using GraPathFill().
This shows that a graphic path itself can consist of several
individually enclosed areas. Each letter forms a separate closed area.

---

### Graphic transformations and raster operations
The GRA engine allows drawings created with graphic primitives to be
transformed. "Transformed" means that a drawing can be turned, inverted,
enlarged or reduced in size. There is an important distinction here
between vector and raster images. A vector image is a drawing defined
only by points in the coordinate system and how these points are
connected with each other by lines. The lines can define the border for
an area and the area can be filled with a color or a pattern. A raster
image, however, is just an area filled with dots of color. The area is
divided up by a raster and each dot in the raster has its own color. A
raster image is generally called a "bitmap". A dot in a bitmap is called
a "pixel".

There are three functions in the GRA engine for transforming vector
images and a single function for performing raster operations. These
four functions are listed in the following table:

| Functions for transformations and raster operations |  |
|---|---|
| Function | Description |
| GraRotate() | Calculates rotation transformation matrix |
| GraScale() | Calculates scaling transformation matrix |
| GraTranslate() | Calculates translation transformation matrix |
| GraBitBlt() | Performs operations with raster images (bitmaps) |

**Transformation from vector images**

The six graphic primitives of the GRA engine are used to create vector
images (except that when a bitmap font is set, character strings are
drawn as raster images). A vector image can be transformed in any
manner. There is the practical limitation that transformation of graphic
primitives is not possible, but only the transformation of
graphic segments (these contain graphic primitives). Thus, when drawings
are to be transformed they must be defined within graphic segments.

The three possible graphical transformations of a vector image involve
the operations of "rotating" (turn an image), "scaling" (enlarge or
reduce an image) and "translating" (move, copy or invert an image). Each
of these operations requires that a transformation matrix be calculated.
The calculations for the three possible transformations are done using
the functions GraRotate(), GraScale() and GraTranslate(). The three
functions only calculate a transformation matrix for one of these three
possible graphical transformations, they do not display anything. The
transformation matrix itself is a two dimensional array with three rows
and three columns. The array must be created before the transformation
using GraInitMatrix(). GraInitMatrix() is a pseudo function defined in
GRA.CH. It is translated into a two dimensional array which must be used
for calculating a transformation matrix.

To make the transformation visible, the graphic segment must be redrawn.
This occurs using the function GraSegDraw() and passing the
transformation matrix containing the result of the calculations for the
desired transformation to this function. Here is an example:

```
   #include "Gra.ch"

   PROCEDURE Main
      LOCAL  nSegment, i, aMatrix := GraInitMatrix()

      SetColor("N/W")                   // fill window with pale gray
      CLS

      nSegment := GraSegOpen()          // define segment
         GraBox( NIL, {200,150}, {300,230}, GRA_OUTLINE )
      GraSegClose()                     // create a box in a segment

      GraSegDraw( NIL, nSegment )       // display box

      FOR i:=1 TO 12                    // draw box 12 times rotating
                                        // each one 30 degrees left
         GraRotate ( NIL, aMatrix, -30, {200,150}, GRA_TRANSFORM_ADD )
         GraSegDraw( NIL, nSegment, aMatrix )
      NEXT
   RETURN
```
In this example, a graphic segment is created that contains only one
graphic primitive (GraBox()). Within the FOR..NEXT loop, the segment is
drawn 12 times and each time a rotation of -30 degrees is calculated
based on a turning point at the lower left corner of the box (the point
{200,150}). The negative angle -30 degrees causes a rotation to the left
(a positive angle would cause a rotation to the right). The example
shows that it is essential to first calculate the transformation matrix.
To calculate the transformation matrix, a matrix created by
GraInitMatrix() is needed. The result of the calculation of GraRotate()
is visible only after GraSegDraw() is called. The transformation matrix
must be passed to the function GraSegDraw().

A graphic transformation requires a total of four steps. First, the
transformation matrix must be created using GraInitMatrix(). The second
step is defining the graphic segment containing the drawing to be
transformed. Third, the transformation is calculated using GraRotate(),
GraScale() or GraTranslate() to create the transformation matrix.
Finally, the graphic transformation is displayed using GraSegDraw(). The
transformation matrix previously calculated using GraRotate(),
GraScale() or GraTranslate() must be passed to the function
GraSegDraw().

**Note:**
The two #define constants GRA_TRANSFORM_ADD and GRA_TRANSFORM_REPLACE
affect the calculation of repeated transformations. If GRA_TRANSFORM_ADD
is specified the transformation matrix is left unchanged after it is
used to display the segment. GRA_TRANSFORM_REPLACE (default) causes the
transformation matrix to be reset to the initial value of
GraInitMatrix() when the display using the matrix calculation is
complete. Using GRA_TRANSFORM_ADD, several transformations can
effectively be added together. GRA_TRANSFORM_REPLACE begins each graphic
transformation with the initial matrix predetermined by GraInitMatrix().

**Important:** These transformations are valid only for vector images.
They cannot be applied to raster images (bitmaps).

**Transformation of bitmaps - Raster operations**

Raster images (bitmaps) can be transformed in a manner similar to vector
images, with the limitation that images in the form of a bitmap cannot
be turned (rotation is not possible with bitmaps). Bitmaps can be
copied, enlarged or reduced in their entirety or in sections. The
function GraBitBlt() handles these tasks. No transformation matrix needs
to be calculated for transformations of raster images. The source and
the target coordinates are passed to the function GraBitBlt() in the form of an
array. GraBitBlt() processes the coordinates for the area of the bitmap
which is to be copied and the coordinates for the area into which it is
to be copied. The source coordinates correspond to the presentation
space in which the raster image is already displayed and the target
coordinates correspond to the presentation space into which it is
copied. Both presentation spaces can be associated with the same device
context. In this case, a raster image from the area of the source
coordinates is copied to the area of the target coordinates. When the
source and target coordinates describe areas of different sizes,
automatic scaling of the raster image occurs. The following illustration
shows the result of various raster operations using GraBitBlt(). The
initial image is displayed upper left:

***Raster operations with GraBitBlt()***

To create this illustration, a bitmap is initially displayed in the
upper left of the image and then the function GraBitBlt() is called
four times using different source and target coordinates. The raster
image is copied, enlarged, and reduced as a whole and in sections.

A special characteristic of the function GraBitBlt() is that the source
and target areas of the raster operation can occur in two different
presentation spaces. The output of the raster image depends on the
device context linked to the presentation space when the display occurs.
For example, it is possible to copy a raster image from a presentation
space associated with a window to a presentation space associated with a
printer device context. In this way raster images visible in a window
can be output to a printer.

---

## Presentation Spaces for Graphic Output
A presentation space is the central element for graphic output.
Xbase++ uses the class XbpPresSpace() to provide a simple
mechanism to access presentation spaces on the Xbase++ language
level. The essential elements of a presentation space have already been
described in the
section "Basics for graphic output".
As discussed, a
presentation space makes an abstract drawing area available that
contains all the device-independent information about a drawing. The
output of a drawing on the physical output device depends on the device
context associated with the presentation space. A device context
manages an output device and is accessed in Xbase++ using instances of
classes, like XbpPrinter() or XbpFileDev(). The interaction between the
presentation space and various device contexts is described in the next
section. This chapter discusses different presentation spaces. It begins
with a description of the features common to all presentation spaces.

Coordinate system and view port

The intelligent presentation space - XbpCrt:presSpace()

The high speed presentation space - XbpWindow:lockPS()

The complete presentation space - XbpPresSpace()

---

### Coordinate system and view port
This section covers the most important aspect of a presentation space:
the coordinate system. The presentation space determines the unit of
measure for the coordinate system used to output graphics. The unit can
be pixel, centimeter, inch or an arbitrary unit.

The presentation space determines the origin of the coordinate system
(the point {0,0}) along with the unit of measurement for the output.
All graphic output is in relation to the coordinate system of the
presentation space and this in return relates to the coordinate system
of the output device. When graphic elements are output, two coordinate
systems are to be considered: the coordinate systems of the
presentation space and the coordinate system of the device context.

The coordinate system of the presentation space is predetermined by the
page size. The page determines the available space where graphic output
can occur. Since all graphic output occurs in the presentation space,
the output uses the page coordinates of the presentation space.

A presentation space displays the page in the device context. It uses
what is called a "viewport". The entire page of a presentation space is
completely displayed in the viewport. The viewport relates to the
coordinates of the output device, meaning the size of the viewport
determines what is visible on the output device. The size of the page,
however, determines what can be displayed in the presentation space.

The page size of a presentation space as well as the size of the
viewport can be set for a presentation space. The size of the page is
determined using the method *:setPageSize()* and the size of the
viewport is set using the method *:setViewPort()*. The page
determines the display in the presentation space and the viewport
determines the display on the output device (in the device context). The
following illustration shows the effect of different size viewports with
two pages of equal size and equal size output devices in two windows:

***Viewport A is smaller than the window (viewport B > window)***

The illustration shows two equal size windows with a drawing area of approximately
260 * 200 pixels (excluding the title bar) which both display the same
image. The only difference between the windows is the size of the
viewport of their respective presentation spaces. The gray area in the
illustration represents the viewport. In the left window the
viewport is smaller than the window. In the right window the image
spills out over the window border, because the viewport is larger than
the window. Everything that is outside the window border of the right
window would not be visible on the screen. The following program code
shows how the viewport can be influenced:

```
   oPS1 := oWindowA:presSpace()
   oPS1:setViewPort( {20, 20, 240, 180} )   // viewport < window

   DisplayGraphic( oPS1 )                   // draw image

   oPS2 := oWindowB:presSpace()
   oPS2:setViewPort( {-20, -20, 280, 240} ) // viewport > window

   DisplayGraphic( oPS2 )
```
In both windows, the image is drawn with the same coordinates. However,
in the left window the viewport of the presentation space is smaller
than the output device (the window). Correspondingly, the image is
reduced. In the right window, the viewport is larger than the output
device. The display in the window is enlarged and parts of the image are
cut off. The gray area corresponds to the viewport. This program code
illustrates that the coordinates of the viewport are specified as
coordinates of the window. Thus, the viewport in the left window begins
with the point {20,20}, which lies within the window. The viewport in
the right window, however, lies outside the window because it begins at
the point {-20,-20}.

A presentation space transfers graphic output through the viewport into
the device context. The viewport of a presentation space always relates
to the coordinate system of the output device. In the example, the
output device is 260*200 pixels large and two different size viewports
are defined. In this way images can be scaled in any way in the display,
because the viewport determines the coordinates in the output device
where the graphic output occurs. If the viewport does not have the same
size as the output device, a graphic transformation is automatically
performed during the output of the image to the device context.

Along with the viewport, the size of the abstract drawing area which
represents the presentation space can be set for a presentation space.
This occurs using the method *:setPageSize()* to define the size of
the "page" in a presentation space. The page size affects the
dimensions of the coordinate system in a presentation space.

***Page of the presentation space in the right window is 4x larger***

The illustration again shows two equal size windows with a drawing area
of 260*200 pixels, and in both windows the same image is displayed.
Here the page sizes of the two presentation spaces are different:

```
   oPS1 := oWindowA:presSpace()
   oPS1:setViewPort( {0, 0, 260, 200} )     // viewport = window
   oPS1:setPageSize( {260, 200} )           // page size = window

   DisplayGraphic( oPS1 )                   // draw image

   oPS2 := oWindowB:presSpace()
   oPS2:setViewPort( {0, 0, 260, 200} )     // viewport = window
   oPS2:setPageSize( {520, 400} )           // page size > window

   DisplayGraphic( oPS2 )
```
In both cases, the viewport is the same size as the window. This means
that everything drawn in the presentation space also appears in the
window. But the page size for the presentation space in the right
window is four times larger than in the left window. In the left window
the coordinate system of the presentation space extends from 0 to 260
in the x direction (horizontal) and from 0 to 200 in the y direction
(vertical), meaning the page is 260*200 pixels large. In the right
window the x axis of the presentation space extends from 0 to 520 and
the y axis from 0 to 400. Since the image in both cases is displayed at
the same coordinates in the presentation space, it is four times
smaller in the presentation space of the right window than in the left
window.

The method *:setPageSize()* defines the size of the page or the
dimensions of the coordinate system in a presentation space. The method
*:setViewPort()*, on the other hand, specifies the device coordinates
of the device context where output occurs. Both methods cause an
automatic transformation when the page size of the presentation space
does not match the size of the output device or when the viewport does
not match the dimensions of the coordinate system of the device context.

The two methods *:setPageSize()* and *:setViewPort()* offer two
ways to scale a graphic. Both methods can be used for output in a
window. The method *:setViewPort()* can only be used for screen
output in a window and is limited to graphic output containing vector
images. No automatic scaling is performed in the display of raster
images (bitmaps) or raster operations (the function GraBitBlt() ). The
display of bitmaps or bitmap fonts always occurs in the coordinates of
the device context. Characters which are displayed with a bitmap font
cannot be scaled and bitmaps must be explicitly scaled using
GraBitBlt().

---

### The intelligent presentation space - XbpCrt:presSpace()
An XbpCrt window is created in the AppSys() procedure as the default
application window. It provides the Xbase++ hybrid mode where
text-oriented and graphic screen output can be combined. This is the
easiest way to develop programs for GUI.

As a special feature, the XbpCrt window already has a presentation space
and serves as device context for it. An XbpCrt window forms
a unit with its presentation space and thus allows easiest possible
usage of the GraphicsEngine. The *:presSpace()* method of an XbpCrt
window returns its presentation space. This method exists only in the
XbpCrt class. As long as the application window is an XbpCrt window,
Gra..() functions may be called without passing a presentation space
as the first parameter, since it defaults to *SetAppWindow():presSpace()*.

Besides of providing the default presentation space, an XbpCrt window
has some inbuilt intelligence which encapsulates complexities of the GUI
that a programmer normally has to deal with. The presentation space of an
XbpCrt 'remembers' what is currently displayed in the window. It buffers
graphic output. This intelligence becomes obvious when an XbpCrt window
is covered temporarily by another window and then brought back into the
foreground. In this case, the covered part of the XbpCrt window must be
refreshed or repainted, respectively. 
To repaint itself, a window receives the xbeP_Paint event from the
operating system. It is normally a programmer's task to implement code
for a window's repaint. This is not the case with XbpCrt windows. It
processes xbeP_Paint messages on its own and causes its presentation
space to redisplay lost parts of the window's contents.

Due to its inbuilt intelligence, the presentation space of an XbpCrt window
guarantees all visible output to be redisplayed when the XbpCrt window
is covered temporarily and brought into the foreground again. Assume the
following line of code:

```
    GraLine( , {0,0}, {640,400} )
```
This call to the GraLine() function draws a line, diagonal from the lower
left to the upper right corner. It remains visible even if other
windows are clicked to the forground temporarily. The line is redisplayed
when the XbpCrt window regains focus, and no code must be implemented
to process the xbeP_Paint event.

---

### The high speed presentation space - Xbp:lockPS()
For common graphic output with Gra..() functions, a so called Micro
presentation space is used (Micro PS). The operating system itself has
a buffer of Micro PSs and supplies them on request to an application
program. A Micro PS is optimized for high speed graphic output and is
reused by the operating system. When a window uses a Micro PS and graphic
output is done, the Micro PS is returned to the operating system where it
is collected in a buffer for further requests. Therefore, time-consuming
allocation and release of memory does not occur with a Micro PS.

A Micro PS can be used by all Xbase Parts subclassed from the XbpWindow
class. It is requested and returned by the *:lockPS()* method. An
Xbase Part has exclusive access to this Micro PS until it releases it
with *:unlockPS()* and returns it to the operating system. On the
Xbase++ language level, a Micro PS is represented by an object. It has
the same methods as the XbpPresSpace class, except of the *:create()*,
*:configure()* and *:destroy()* methods. Due to technical details of
the operating system, a Micro PS can only be created by *:lockPS()*
and must be released with *:unlockPS()*.

**Note:** The XbpCrt class is
not subclassed from XbpWindow. Therefore, a Micro PS cannot be used by
an XbpCrt window.

The general usage of a Micro PS follows this pattern:

```
     oPS := oXbp:lockPS()              // request Micro PS
     Gra???( oPS, ... )                // graphic output
     oXbp:unlockPS()                   // release Micro PS
```
A drawing is displayed in a Micro PS in the same way as in the
presentation space of an XbpCrt window. However, due to its performance
optimization, a Micro PS does not recognize graphic segments.
The function GraSegOpen() plus corresponding functions for managing graphic 
segments cannot be used with a Micro PS. Furthermore, a Micro PS performs no 
screen buffering. This requires an Xbase Part to react to the xbeP_Paint 
event. When using a Micro PS, code must be implemended for graphic output 
to be displayed after each repaint event. This code can be programmed either 
in a function that is called by the *:paint* callback code block, or it 
must be programmed in the *:paint()* callback method of a derived class.
An example of using a Micro PS can be found in the PRG file 
...\SAMPLES\BASICS\PRESPACE\MICROPS.PRG.

---

### The complete presentation space - XbpPresSpace()
Instances of the XbpPresSpace class are complete presentation spaces (PS).
They can be used by all functions of the GRA Engine. This includes complex
graphic output that consists of graphic segments. If a complex graphic is 
to be displayed in Xbase Parts subclassed from XbpWindow, an XbpPresSpace 
object must be connected to the window device of this Xbase Part. If a 
drawing is displayed in an XbpDialog window, for example, the output device 
is *XbpDialog:drawingArea* and the PS must be connected to its window 
device:

```
    oDialog := XbpDialog():new()               // Create an XbpDialog
    oDialog:create( ,, {0,0}, {600,400} )      // window

    oPS     := XbpPresSpace():new()            // Create a PS
    oDevice := oDialog:drawingArea:winDevice() // Get the device context

    oPS:create( oDevice )                      // Link device context
                                               // to PS
    GraLine( oPS, {0,0}, {600,400} )           // Display drawing
```
The example demonstrates different steps necessary for using a
complete PS. The device context (the output device) is returned by the
*:winDevice()* method, and linked to the PS by passing it to the
*:create()* method. Then a drawing can be created in the PS using
Gra..() functions and the output appears in the XbpDialog window. Since
the PS does not buffer screen output, the code that creates a drawing must
repeatedly be executed after xbeP_Paint events.

---

## Graphic output devices
In order to make the graphic output in a presentation space of a GUI
application visible, the presentation space must be linked to a device
context. A device context contains all device dependent information
required for output of a drawing on an output device. In most cases the
display of graphics occurs in a window on the screen. A window
represents a device context. The GRA engine and its functions do not
need to consider either a presentation space or a device context as
long as the output occurs on the screen in an XbpCrt window. But the
output of a graphic can also occur to a file or printer. In this case,
a corresponding device context must be associated with a presentation
space. Output to a printer is extremely device dependent. It requires
the correct installation of a printer driver in the workplace shell. A
printer is used for output in Xbase++ by an object of the
XbpPrinter() class. XbpPrinter objects prepare a device context for
graphic output to a printer. If the output is to be sent to a file, a
decision must be made whether the file will contain a metafile or a
raster image (bitmap). Both types of files contain graphic data and
there are object classes to manage the file formats for both file
formats. These classes are: XbpMetafile() and XbpBitmap(),
respectively.

The printer - XbpPrinter()

The metafile - XbpMetaFile()

The raster image - XbpBitmap()

Using windows as output devices

Output to window and printer - WYSIWYG

---

### The printer - XbpPrinter()
Objects of the XbpPrinter class are used for printed output. This requires
that a printer driver appropriate for the physical printer be installed.

**Basics for printing of graphics**

The XbpPrinter class creates a connection to printer drivers, or printer
objects, respectively, installed on the system.
If a printer object is not correctly
configured, correct graphic output to the printer from Xbase++ is not
guaranteed. Printer objects are identified in Xbase++ by their name which
is displayed underneath a printer icon.
An XbpPrinter object controls a printer
object and represents the device context for a presentation space in
which graphic information is displayed. To set up for printing an
image, therefore, the printer device context (XbpPrinter object) is
associated with a presentation space. The following user-defined
function is suitable for this:

```
    FUNCTION PrinterPS( cPrinterObjectName )
       LOCAL oPS, oDC := XbpPrinter():new()

       oDC:create( cPrinterObjectName )

       oPS := XbpPresSpace():new()
       oPS:create( oDC, oDC:paperSize(), GRA_PU_LOMETRIC )
    RETURN oPS
```
The user-defined function PrinterPS() creates a presentation space
associated with a printer device context. It receives as a parameter
the name of one of the printer objects installed on the system
as a character string and creates an XbpPrinter object that
maintains the connection to the printer object. In the function, a
new presentation space is created, and the XbpPrinter object is
provided as the device context. The return value of the method
*:paperSize()* is used for the page size of the presentation space.
This assures that the presentation space and the device context have
the same size coordinate systems. Since the paper size is always
returned by the method *:paperSize()* in the units of 1/10
millimeter, the constant GRA_PU_LOMETRIC is specified in the call to
*oPS:create()* to set the same units in the presentation space.

The output of graphics on the printer can be performed using the
function PrinterPS() as shown in the following example:

```
   oPS := PrinterPS()                  // presentation space with
                                       // default printer object
   oPS:device():startDoc()             // start print output
                                       // (open spooler)
   GraBox( oPS, {0,0}, {1000,1000} )   // draw box

   oPS:device():endDoc()               // end print output
                                       // (close spooler)
```
These four lines of code show the basic procedure for printing graphics.
A presentation space associated with an XbpPrinter object (printer
device context) must be available. In the example, the method
*:device()* returns the XbpPrinter object and begins the print output
using the call to *:startDoc()*. Generally, print jobs are spooled
and *:startDoc()* opens the spooler. All graphic output which occurs
in the presentations space is sent to the spooler. The end of the print
job is signalled by the method *:endDoc()* which closes the spooler.

The function PrinterPS() shows how a presentation space for output on
the printer is created, and also shows the basic difficulty of graphic
output: the coordinate systems of the output devices "screen" and
"printer" differ in things like the units of the coordinate system of
the two devices. The following program code illustrates this:

```
   GraBox( oPS, {0,0}, {1000,1000} )
```
This call to GraBox() draws a square with an edge length of 1000 units.
How and where the square is displayed depends on the device context
associated with the presentation space *oPS* and on the units for
the coordinate system. The device unit for the screen is "pixel" and
the square would only partially be visible on screen except at
extremely high screen resolution. If a printer is the device context,
the unit is 1/10 millimeter and the square would be displayed with 10cm
edge length which fits the most common paper formats.

**Print text as graphics**

The problem of different coordinate systems and units becomes especially
obvious when outputting text or characters. The function GraStringAt()
draws a character string in a presentation space. The font which is set
in the presentation space is significant. There are fonts which can only
be output on the screen, others that can only be output on a printer,
and others which can be output on either device. When text is output on
a printer, fonts which are only for display on screen obviously cannot
be used. The following example program illustrates this problem:

```
   #include "Gra.ch"
   #include "Xbp.ch"

   PROCEDURE Main
      LOCAL oWindowPS, oPrinterPS, oFont, aFontList
      LOCAL i, imax, nY, nPointSize, cText, aSize

      // presentation space for window and printer
      oWindowPS  := SetAppWindow():presSpace()
      oPrinterPS := PrinterPS()

      // create font object
      oFont := XbpFont():new( oWindowPS )

      // read list of available fonts
      aFontList := oFont:list()

      // output fonts on the printer
      oPrinterPS:device():startDoc()

      imax       := Len( aFontList )
      nY         := oPrinterPS:device():paperSize()[2] - 100
      nPointSize := 1

      FOR i:=1 TO imax

         // print only universally valid vector fonts
         IF aFontList[i]:generic .AND. aFontList[i]:vector

            oFont := aFontList[i]
            oFont:nominalPointSize := ++nPointSize

            // create text to print
            cText := Str( nPointSize, 2 ) + "." + ;
                          oFont:compoundName

            // set font for printer
            GraSetFont( oPrinterPS, oFont )

            // calculate size and new y position of the string
            aSize := GraQueryTextBox( oPrinterPS, cText )
            nY    := nY - aSize[1,2]

            // print string and release font
            GraStringAt( oPrinterPS, {20,nY}, cText )
            oFont:destroy()

         ENDIF
      NEXT

      oPrinterPS:device():endDoc()
   RETURN
```
This example program prints the size and name of all vector fonts that
can be output on the printer. First, the presentation space of the
application window is determined. The function PrinterPS() creates a
presentation space which is linked with a printer device context. An
XbpFont object is then generated to manage the fonts. The call
*oFont:list()* returns an array containing the font objects for all
fonts that can be displayed in a window. The print output then begins.
The text to be printed is created in the FOR..NEXT loop. It is only
printed when the instance variables *:generic* and *:vector* of a
font object in the array *aFontList* both contain .T. (true). This is
the prerequisite for fonts that can be displayed in a window and can
also be output to scale on a printer. Within the FOR..NEXT loop, font
objects which fulfill this prerequisite are passed using GraSetFont() to
the presentation space *oPrinterPS* which is associated with the
printer device context. At this point in the example program, the
presentation space knows which font is to be printed and the metric data
for the size of the letters. Since the point size for a font is
increased by one after each pass through the loop, the y position of the
character string must continually be adjusted to the height of the
letters. The height of the character string *cText* is determined
using the function GraQueryTextBox().

The example program touches on all the problems that must be considered
in programming graphic output of text for a printer. Text is output in
graphics mode using the function GraStringAt(). In order for the
characters to be printed on paper, the output must occur in a
presentation space linked with a printer device context (an XbpPrinter
object). The font used for the print output is set using an XbpFont
object. The available fonts are determined using the *:fontList()*
method of a font object. In the example, all fonts which can be
displayed in a presentation space for a window are tested, since the
presentation space of the application window is provided to the XbpFont
object (*XbpFont():new(oWindowPS)*). Only device independent vector
fonts (*:generic* and *:vector* are .T.) can also be used for
printing. When *:generic* and *:vector* are .T., this indicates
that the font can be scaled correctly during printing. The exact
position where a character string *cText* is printed in the example
program must be calculated after each pass through the loop using the
function GraQuerytextBox(), since the point size of the font is
continually changed.

Using XbpPrinter objects to output text or graphics can be summarized as
follows:

- The printer object must be installed and configured correctly.

- The output must occur in a presentation space which has an XbpPrinter
object as its device context.

- The coordinate system of the XbpPrinter object is based on the unit of
1/10 millimeter.

- The font for the output of text is set using an XbpFont object.

- The size of a character string is determined by GraQueryTextBox().

These five points must always be considered when using XbpPrinter
objects or sending graphic output to a printer.

---

### The metafile - XbpMetaFile()
Metafiles play a central role in storing and exchanging graphic data and
drawings. Metafiles store images in the same form they are
drawn in the presentation space and allow the drawing to be redisplayed
as necessary in the same or in another application. Images can be stored
and printed in the format of the metafile, they can be exchanged between
two work stations in this format, and they can be temporarily stored in
the Clipboard while being transferred from one application to another.

The sequence of graphic primitives used to create a drawing is stored in
the metafile. This includes the coordinates of the graphic primitives
and their attributes. A metafile generally contains a vector image,
because it stores a sequence of graphic primitives that can be "played
back" again after the metafile is loaded in a presentation space.
Metafiles are also used to exchange drawings between two work stations.
As long as the metafile contains a drawing created using only graphic
primitives, a drawing can be output on different screens or printers.
Raster images can also be stored in a metafile (see function GraBitBlt() ),
and in this case the correct redisplay of a metafile on
different output devices is not guaranteed since it is device dependent.

Xbase++ allows loading, displaying, storing and creating metafiles. For
loading and displaying, objects of the class XbpMetaFile() are used.
They manage metafiles that are already stored on a disk. The following
lines of code show how metafiles are displayed in a window:

```
   oMF := XbpMetaFile():new():create() // create metafile object
   oMF:load( "METAFILE.MET" )          // load metafile

   oPS := SetAppWindow():presSpace()   // get presentation space
                                       // from the window

   oMF:draw( oPS )                     // redisplay the contents of the
                                       // metafile in presentation space
```
This procedure is designed to load existing metafiles into an Xbase++
application. But it is also possible to store graphic output created by
an Xbase++ application in a metafile. To accomplish this, an XbpFileDev
object must be created. It represents the device context where the
graphic output of the Gra...() functions is recorded. Example:

```
    PROCEDURE Main
       LOCAL oPS, oDC, oMF

       SetColor( "N/W" )                  // fill window pale gray
       CLS

       oDC := XbpFileDev():New():Create() // create device context
                                          // create presentation space
       oPS := XbpPresSpace():New():Create( oDC ) // and combine with DC

       GraBox( oPS, {10,10}, {400,100} )  // graphic output
       GraStringAt( oPS, {20,50}, ;
                   "Image will be stored in metafile")
       oPS:configure()                    // detach device context

       oMF := oDC:metaFile()              // create XbpMetaFile object
       oDC:destroy()                      // release device context

       IF File( "Test.met" )              // assure that no TEST.MET
          FErase( "Test.met" )            // file exists
       ENDIF

       oMF:save( "Test.met" )             // save image in file
       WAIT "Metafile is created, press key..."

       oMF:= XbpMetaFile():new():create() // new MetaFile object
       oMF:load( "Test.met" )             // load file

       oPS:= SetAppWindow():presSpace()   // get PS from window
       oMF:draw( oPS )                    // output in this PS

       WAIT                               // wait for keypress
    RETURN
```
In this example, an XbpFileDev object is created as a device context and
associated with a presentation space. The graphic output is performed in
this presentation space. When the output is completed, the device
context is detached from the presentation space using a call to
the *:configure()* method of the presentation space.
The XbpFileDev object is now able to create an
XbpMetaFile object containing the graphic output of GraBox() and
GraStringAt(). The method *:save()* saves this graphic information in
a new metafile.

---

### The raster image - XbpBitmap()
A raster image (bitmap) contains graphic information in the form of
pixels. All the pixels in a bitmap that are required to display the
image are saved. The XbpBitmap class provides the ability to create and
display bitmaps. Raster images saved in a file are connected to an
executable file as a resource and can be identified, loaded and
displayed using an XbpBitmap object based on the numeric resource ID.
Using XbpBitmap objects in this way starts with the declaration of a
bitmap file (BMP file) as a resource within an RC file. For example:

```
/* Type of resource    Resource ID     File name */
   ICON                1       =      "\XPP\RESOURCE\XPPPMT.ICO"
   POINTER             2       =      "\XPP\RESOURCE\XPPPOINT.PTR"

   BITMAP              2000    =      "\XPP\BITMAP\PHOTO.BMP"
```
If this resource file is compiled by the resource compiler and
linked to the executable file, an
XbpBitmap object can load and display the resource 2000. This is done
in the following example:

```
    PROCEDURE Main
       LOCAL oBMP, oPS

       SetColor( "N/W" )
       CLS

       // get presentation space from XbpCrt window
       oPS := SetAppWindow():presSpace()

       // create XbpBitmap for this PS
       oBMP:= XbpBitmap():new():create( oPS )

       // load bitmap
       oBMP:load( NIL, 2000 )

       // display bitmap in the PS
       oBMP:draw( oPS, {50,100} )

       WAIT
    RETURN
```
Before an XbpBitmap object can be created, the presentation space and
its device context must exist that will be used for output of the
raster image. In the example, output occurs in the
presentation space of an XbpCrt window and this represents the output
device. The presentation space must be specified in the call to the
method *:create()* which prepares the XbpBitmap object for the
display on the screen. The raster image from the PHOTO.BMP file with
the resource ID 2000 is then loaded using the method *:load()* and
displayed in the presentation space of the window using *:draw()*.

An XbpBitmap object is also used if a raster image is to be temporarily
created in main memory. The methods *:presSpace()* and *:make()*
are provided for this situation. An XbpBitmap object is associated with
a presentation space using *:presSpace()*. Graphic output can then
occur directly in the raster image, and is not visible on the screen.
After an XbpBitmap object has received its own presentation space using
the method *:presSpace()*, the size of the raster image must be
specified using the method *:make()*. The memory for screen
information (pixels) is then allocated. Graphic output can then occur
in the presentation space of the bitmap.

The most important area for this use of XbpBitmap objects is in
buffering graphic mode screen output. The entire display in a window or
a section of a window can be stored as a raster image of an XbpBitmap
object and redisplayed at a later time. Graphic information from the
presentation space of a window is copied to the presentation space of an
XbpBitmap object using the function GraBitBlt(). This is shown in the
following example in the code for the user-defined function
GraSaveScreen():

```
   PROCEDURE Main
      LOCAL oPS, oBitmap

      // get presentation space from the XbpCrt window
      oPS := SetAppWindow():presSpace()

      // draw box
      GraBox( oPS ,{10,10}, {100,100} )

      // save box
      oBitmap := GraSaveScreen( oPS, {10,10}, {91,91} )

      // delete display in the window again
      CLS
      WAIT "Box is saved"

      GraRestScreen( oPS, {10,10}, oBitmap )
      WAIT "Box is redisplayed"
   RETURN

   FUNCTION GraSaveScreen( oSourcePS, aPos, aSize )
      LOCAL oBitmap   := XbpBitmap():new():create( oSourcePS )
      LOCAL oTargetPS := XbpPresSpace():new():create()
      LOCAL aSourceRect[4], aTargetRect

      aSourceRect[1] := aSourceRect[3] := aPos[1]
      aSourceRect[2] := aSourceRect[4] := aPos[2]
      aSourceRect[3] += aSize[1]
      aSourceRect[4] += aSize[2]

      aTargetRect    := {0, 0, aSize[1], aSize[2]}

      oBitmap:presSpace( oTargetPS )
      oBitmap:make( aSize[1], aSize[2] )

      GraBitBlt( oTargetPS, oSourcePS, aTargetRect, aSourceRect )
   RETURN oBitmap
```
The function GraSaveScreen() receives the presentation space of a window
in the parameter *oSourcePS*. This contains the graphic information
to be saved by copying it into the presentation space *oTargetPS*. An
XbpBitmap object is created as an output device which is suitable for
output on the screen (*oSourcePS* is passed to *:create()*). For
the XbpBitmap object to be able to save graphic output, it needs its own
presentation space, which is passed to the object using the method
*:presSpace()*. The newly created presentation space is referenced by
*oTargetPS*. The size of the raster image is specified in
*:make()*. The size corresponds to the parameter *aSize* which
defines the dimensions of the screen section to be saved in the x
direction and y direction. Finally, the function GraBitBlt() copies the
pixels from the presentation space of the window into the presentation
space of the XbpBitmap object.

The user-defined function GraRestScreen() is used to redisplay the saved
section of the screen. The raster image managed by an XbpBitmap object
is redisplayed in the presentation space of a window. Calling the method
*:draw()* is sufficient to accomplish this task:

```
   FUNCTION GraRestScreen( oTargetPS, aPos, oBitmap )
      oBitmap:draw( oTargetPS, aPos )
   RETURN NIL
```
An XbpBitmap object needs a presentation space where the raster image
managed by the object is output. When a bitmap is attached as a
resource to an executable file, calling the method *:load()* is
sufficient to allow display of the raster image. This method implicitly
requests a presentation space for the XbpBitmap object. If, however, a
raster image is to be created (during screen buffering, for example),
the XbpBitmap object must have its own presentation space which is
provided to the object by the method *:presSpace()*. This method
must be executed before the call to *:make()*. *:make()* defines
the dimensions for a raster image and the memory required to hold all
the pixels of the raster image. The required memory can only be
determined when a presentation space associated with a device context
is provided.

---

### Using windows as output devices
In the discussion of windows serving as output devices it is necessary to
distinguish an application window (as provided by the XbpCrt and
XbpDialog classes) from all other Xbase Parts having a visual
representation. These, of course, are windows as well. The easiest way
to achieve graphic output is by using an XbpCrt window. It serves as
device context for its specialized presentation space and performs
buffered screen output. Therefore, Gra..() functions can be used to draw
in an XbpCrt window without the necessity of reacting to the xbeP_Paint
event. This event is created by the operating system when a window
needs to (partially) repaint itself.

Since an XbpDialog window does not buffer screen output, it must react
to the xbeP_Paint message if Gra..() functions are used to draw in the
window. The same is true for all other Xbase Parts. Regarding screen
output, an XbpDialog window does not differ from a pushbutton or an
XbpStatic object. The only difference is that an XbpDialog window is
a compound object and drawing must be done in the drawing area below
the title bar of the window (*XbpDialog:drawingArea*). In an XbpStatic
element, for example, screen output appears in the object itself.

In order to enable an Xbase Parts to react to the xbeP_Paint event, a
code block must be assigned to the *:paint* instance variable. This 
code block must call a routine where graphic output is implemented.
As an alternative, a user-defined class can be derived from an Xbase Part.
In this case, the *:paint()* method must be overloaded and code for
graphic output must be implemented in this method. Either possibility
requires a presentation space to be associated with the Xbase Part
when Gra..() functions are called. This can be a Micro presentation
space returned by the *:lockPS()* method, or an XpbPresSpace object
which is linked to the device context of the Xbase Part. It is the return
value of the *:winDevice()* method.

The different aspects of graphic output in windows, or Xbase Parts, are
illustrated in the example program CHARTS.PRG which is located in the
..\SOURCE\SAMPLES\GRAFIC directory. This program draws a simple line
chart by connecting a set of points with lines using GraLine():

```
    // x and y values for a line chart in the range 0-300
    aValues := ;
      { { 30, 184}, ;
        { 60,  84}, ;
        { 90, 144}, ;
        {120, 254}, ;
        {150, 170}, ;
        {180, 235}, ;
        {210, 289}, ;
        {240, 190}, ;
        {270, 152}, ;
        {300,  36}  }

   LineChart( , aValues )

   PROCEDURE LineChart( oPS, aPoints )
      GraPos( oPS, {0,0} )
      AEval( aPoints, {|aPos| GraLine( oPS, , aPos )} )
   RETURN
```
This code would already work if an XbpCrt window was being used for display.
The procedure LineChart() simply receives an array of values specifying
xy coordinates for the points to be connected with lines. However, the
CHART.PRG example program uses an XbpDialog and an XbpStatic object
for display.

***Output of the sample program CHART.PRG***

The program draws the line chart first in the XbpDialog window and then
in reduced size in the XbpStatic object (frame). The program code that
displays the XbpDialog is given below. It consists of creation of the
window, the definition of the *:paint* code block, display of the
window and an event loop:

```
   // Create window hidden
   oDlg := XbpDialog():new(,,{10,10},{400,400},,.F.)
   oDlg:title := "Line chart"
   oDlg:create()

   // Define :paint code block
   oDlg:drawingArea:paint := ;
       {|mp1,mp2,obj| mp1 := obj:lockPS(), ;
                LineChart( mp1, aValues ), ;
                      obj:unLockPS()       }

   // Display window
   oDlg:show()

   // Process events
   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO
```
The *:paint* code block must be assigned to the drawing area of the
XbpDialog object (*oDlg:drawingArea*) because it displays the drawing.
The code block calls the LineChart() procedure which draws the chart.
Evaluation of the code block, however, takes place in the *:handleEvent()*
method when the xbeP_Paint event is returned from AppEvent(). The following
steps lead to the display of the line chart:

```
   Calling oDlg:show() creates an xbeP_Paint event in the event queue

   AppEvent() returns xbeP_Paint and oXbp contains oDlg:drawingArea

   oXbp:handleEvent( xbeP_Paint, mp1, mp2 )
   evaluates the :paint code block

   Eval( oXbp:paint, mp1, mp2, oXbp ) displays the line chart
```
The final result of the xbeP_Paint event is that *oDlg:drawingArea*
is passed to the *:paint* code block as third parameter. Inside the
code block, a Micro PS is requested using *:lockPS()* which gets passed
together with *aValues* to the LineChart() procedure. Calling a
drawing routine in this way via the *:paint* code block also guarantees
that the procedure is executed again when the window is covered temporarily
by another one and regains focus. In this case, the operating system
creates a new xbeP_Paint event and the *:paint* code block is
evaluated again.

Displaying the line chart in the XbpStatic object follows the same logic:
LinChart() is called from the *:paint* code block. But instead of
a Micro PS, an XbpPresSpace object is used which is linked to the window
device context of the XbpStatic object:

```
   // Create static frame inside oDlg:drawingArea
   oXbp      := XbpStatic():new( oDlg:drawingArea,,{270,250}, {80,80} )
   oXbp:type := XBPSTATIC_TYPE_RAISEDBOX
   oXbp:create()

   // Link presentation space to window device
   oPS := XbpPresSpace():new()
   oPS:create( oXbp:winDevice(), {310,310} )

   // Set viewport to the size of the frame
   oPS:setViewPort( {0,0,80,80} )

   oXbp:paint := {|| LineChart( oPS, aValues ) }
```
The line chart is drawn inside the XbpStatic object at the exact same
coordinates as in the XbpDialog object. The reason why it is completely
visible is given by page size and viewport of the presentation space.
The page is large enough to display all points (310*310 pixel size vs.
range of 0-300). The page is scaled to the viewport which is as large
as the static frame (80*80 pixel). Therefore, the chart is reduced in
size but completely visible.

---

### Output to window and printer - WYSIWYG
A presentation space contains all device-independent information of a
drawing. It can be linked to different output devices and therefore, a
drawing can be displayed in a window or output to a printer. Depending
on the device context a presentation space is linked to, printer output
can be previewed in a window. In order to comply with the WYSIWYG rule
(What You See Is What You Get), a drawing must be displayed in the window
in correct scale. The proportions of a drawing displayed in a window
must be the same as on paper after printing.

Displaying printer output in a window in correct scale involves three
different levels of abstraction: one presentation space and device
contexts for both window and printer. In addition, the device contexts
for the two output devices have different units of measurement for their
coordinate system. A window displays a drawing based on pixel while a
printer uses units of 1/10th of a millimeter.

***Previewing printer output in a window***

This illustration is based on the example program PREVIEW.PRG.
It demonstrates
various aspects for correctly scaled output on different devices. The
program lists database records in a window and can print them. The
contents of database fields are drawn with the function GraStringAt().

On the left of the illustration, the application window is shown which
is created by the example program. Database records are displayed in
this window by an instance of the user-defined XbpPreview class,
implemented in the example program. Its size is 270 x 380 pixel. On the
right side of the XbpPreview object, there are pushbuttons that
enlarge (zoom ++), reduce (zoom --) or print the display. If the display
is enlarged, it can be scrolled by means of two scroll bars. The
XbpPreview object provides the device context for screen output
(window device).

A sheet of paper is shown on the right of the illustration. It represents
printed output (the printer device) and has A4 format. This means its size
is 2100 x 2970 units, one unit being 1/10th of a millimeter.

Between window device and printer device, a presentation space is displayed.
Depending on the device context this presentation space is linked to,
the output appears either in the window or on paper. The different aspects
resulting from WYSIWYG display are demonstrated in PREVIEW.PRG.

**Scaling**

An automatic scaling of the drawing and the transformation of the coordinate
systems of both output devices is done by the presentation space. It
defines unit and size of the coordinate system. For printed output, the
coordinate system must be dimensioned according to the paper size. It
can be determined with the *:paperSize()* method of an XbpPrinter object.
This method returns an array containing the size of a sheet of paper in
1/10th mm units. For some printers, especially laser printers, the size
must be adjusted since there are margins that cannot be printed on.

Printer coordinates are used for drawing in the presentation space. This
means that the page size of the presentation space is identical to the
printable area on a sheet of paper. In order to display the complete page
of the presentation space in the window, the viewport must be set
to the window's size. In this case, window coordinates are used (pixel).
If page size and viewport are dimensioned properly, all graphic output
drawn at printer coordinates appears in correct scale in a window.

In addition to viewport and page size, it is necessary to select a
vector font in the presentation space. This is required for correct
scaling of text since bitmap fonts cannot be scaled. Therefore, a
presentation space must be prepared in several steps to achieve a WYSIWYG
preview of printed output. These steps are discussed in the following
code.

**Note:** It is assumed that the variable *oPrinter* references
an XbpPrinter object and *oWindow* references an Xbase Part:

```
    // Determine page size
    aSize := oPrinter:paperSize()

    // Deduct margins that cannot be printed on
    aSize := { aSize[5]-aSize[3], aSize[6]-aSize[4] }

    // Link presentation space with window device context
    // but use printer coordinates and units
    oPresSpace := XbpPresSpace():new()
    oPresSpace:create( oWindow:winDevice(), ;
                       aSize              , ;
                       GRA_PU_LOMETRIC      )

    // Set viewport to the size of the window
    aSize := oWindow:currentSize()
    oPresSpace:setViewPort( {0, 0, aSize[1], aSize[2] } )

    // Select vector font for presentation space
    oFont            := XbpFont():new( oPresSpace )
    oFont:familyName := "Helvetica"
    oFont:nominalPointSize := 12
    oFont:create()
    oPresSpace:setFont( oFont )
```
When a presentation space is prepared in this way, Gra..() functions can
be used to produce graphic output. Display in the window then corresponds
to printed output and appears in correct scale. However, screen output is
extremely reduced in size compared to printed output.

**Zooming**

If details of a print preview are to be checked, the display in the window
must be enlarged (zoomed). This is achieved by enlarging the viewport
of the presentation space. In this case, only a part of the viewport is
visible in the window. Assume the following code:

```
    // Get current viewport size (e.g. { 0, 0, 270, 380 } )
    aViewPort := oPresSpace:setViewPort()

    // Double height and width of the viewport
    // Its size is now 540 x 760 pixel
    aViewPort[3] *= 2
    aViewPort[4] *= 2

    // Set new viewport in presentation space
    oPresSpace:setViewPort( aViewPort )
```
The window is assumed to be 270 pixel wide and 380 pixel high. If the
viewport is enlarged to double width and height (540 x 760 pixel), the
window displays only the lower left quarter of the viewport. Since the
window's size is unchanged, only one-quarter is displayed instead of the
entire drawing. This part of the drawing appears four times enlarged.

**Scrolling**

As soon as the viewport is larger than the window, only a part of a
drawing is visible and the rest is clipped. To see different parts of
the drawing, it must be scrolled inside the window. Scrolling is done
by changing the origin of the viewport relative to a window's origin.
The origin of the viewport is set to negative coordinates:

```
    // Get current viewport size (e.g. { 0, 0, 540, 760 } )
    aViewPort := oPresSpace:setViewPort()
    aViewPort[1] -= 270
    aViewPort[2] -= 380
    aViewPort[3] -= 270
    aViewPort[4] -= 380

    oPresSpace:setViewPort( aViewPort )
```
In this example, the viewport of the size 540 x 760 pixel is set to
the coordinates {-270,-380,270,380}. This is relative to the point {0,0}
in the window. The viewport origin has moved down left while its
size is unchanged. As a result, the upper right part of the
drawing becomes visible in the window.

If the viewport origin is set to negative coordinates, all parts of an
enlarged drawing can be viewed in a window. In the PREVIEW.PRG example
program, this is accomplished by using two scroll bars so that the drawing
can be scrolled with mouse clicks.

**Printing**

When a presentation space is created using printer coordinates, a drawing
visible on screen can be printed easily by exchanging the device context
of the presentation space. For printing, an XbpPrinter object is used
as device context and the drawing must be redisplayed for appearance on
paper. The following steps are necessary to print a drawing:

```
    // Save current viewport
    aViewPort := oPresSpace:setViewPort()

    // Link presentation space with printer device
    oPresSpace:configure( oPrinter )

    // Open the spooler
    oPrinter:startDoc()

    // Redisplay the drawing
    Gra..( oPresSpace )

    // Close the spooler
    oPrinter:endDoc()

    // Link presentation space to window device
    oPresSpace:configure( oWindow:winDevice() )

    // Reset viewport for window
    oPresSpace:setViewPort( aViewPort )
```
The device context is exchanged by passing a corresponding object to the
*:configure()* method of the presentation space. This switches graphic
output from screen to the printer. Since the viewport is lost when 
devices are changed, it must be saved and reset.

---

## Error Handling Concepts
In addition to code that addresses the problem that the program is
designed to solve, code to handle error conditions is another important
area of program development. In complex programs errors or exception
conditions always occur, since no single programmer can test every
possible combination in an extensive application, and no one can foresee
every one of the large number of exception conditions which are
possible. Potential error conditions must be considered when the
application is being developed. Various strategies can be used in order
to rectify potential errors within a program. There is no universal
strategy. This chapter illustrates various approaches to planning for
error conditions within a program during application development.

Offensive and defensive error handling

Use of error objects

Default error handling - ERRORSYS.PRG and XPPERROR.LOG

---

### Offensive and defensive error handling
There are two "philosophies" in planning for handling error conditions
during program development: one assumes that everything might be wrong
and the other assumes that everything is right. These strategies have
significant consequences on how procedures, user-defined functions, and
methods are written, especially those that can receive arguments.
Passing arguments to routines is a critical area for error handling
because it frequently leads to errors, especially when individual
arguments must have a specific data type or must lie within a specific
range of values. A simple example is a user-defined function which
performs a simple division operation.

```
   FUNCTION Divide(nDividend, nDivisor)
   RETURN  nDividend / nDivisor
```
This function presumes that both parameters are always of the numeric
data type and that the parameter *nDivisor* is never equal to zero.
If the programmer can guarantee these conditions, the function is
acceptable as it is shown here. However, one must normally assume that
incorrect arguments that could lead to a program error may be passed.
Such a case can be avoided if the parameters are tested.

```
   FUNCTION Divide(nDividend, nDivisor)
      LOCAL nResult := 0

      IF Valtype(nDividend) + Valtype(nDivisor)=="NN" .AND. ;
         nDivisor <> 0

         nResult := nDividend / nDivisor

      ENDIF
   RETURN nResult
```
In this example, the function covers all possible error conditions. It
tests whether both parameters are of numeric data type and avoids
division by zero. In this form, the function *Divide()* follows the
defensive strategy of error handling because the function avoids all
potential sources of error. If an incorrect parameter is passed, the
function simply substitutes a numeric result (the value zero).

The strategy of avoiding the source of all possible errors guarantees
stable programs, but can lead to a significant reduction in the runtime
performance of programs. In a carefully programmed application errors
do not occur often. The frequent testing for potential errors is not
generally required and these tests use significant time.

Thus, the defensive strategy of error handling has a negative effect on
the runtime performance of a program. This is because tests are
frequently executed that are seldom necessary and are often superfluous.
It is more advantageous to use an offensive error handling strategy
which avoids superfluous test routines and assumes that no error will
occur. This philosophy is basic in a 32bit operating system and should
also be followed when programming using Xbase++.

The control structure BEGIN SEQUENCE...ENDSEQUENCE, in connection with
the function ErrorBlock() and an error handling code block, form the
basis for offensive error handling. The example function *Divide()*
appears as follows using an offensive strategy:

```
   FUNCTION Divide(nDividend, nDivisor)
      LOCAL nResult, bError

      bError := ErrorBlock( {|e| Break(e)} ) // install new error
                                             // handling code block
      BEGIN SEQUENCE
         nResult := nDividend / nDivisor     // normal program code
      RECOVER
         ErrorBlock( bError )                // re-install old error
                                             // handling code block for
                                             // error handling
         nResult := 0
      ENDSEQUENCE

      ErrorBlock( bError )                   // re-install old error
                                             // handling code block
   RETURN nResult
```
In this example, no test is performed on the passed parameters. Instead,
it is assumed that the passed parameters always have the correct values
and data types. The function contains two kinds of program code
embedded in the BEGIN SEQUENCE ...ENDSEQUENCE structure. There is the
program code which processes the normal, error free condition and
additional program code that is executed if an error occurs. When an
error occurs at runtime, the program code after the RECOVER statement is
executed. Otherwise, this part of the function is skipped. In order for
the RECOVER code to be executed, a local error handling code block is
installed using the function ErrorBlock(). This code block calls the
function Break() and is executed only if an error occurs. The function
Break() interrupts the normal program execution and causes the program
flow to continue after the RECOVER statement.

Although the function *Divide()* is not really needed, it
demonstrates the two basic "philosophies" of runtime error handling.
Offensive error treatment is generally advantageous since it provides
improved runtime performance. For the programmer, offensive error
handling means that, from inception of the development process, program
code is organized into two parts. These parts are embedded in a BEGIN
SEQUENCE...ENDSEQUENCE structure. One part contains the normal program
logic. The other part captures error conditions and returns the program
to a stable condition assuring a continued, uninterrupted run.
Offensive error handling protects the main program code, which greatly
improves the quality and maintainability of the program. All errors can
be trapped with offensive error handling, which is not possible using
the defensive strategy unless all possible conditions are explicitly
tested. It should be noted that there is no universal rule to use in
determining what program conditions are defined as errors and when
simple error handling should be performed. The simple error conditions,
like division by zero, are the exception rather than the rule. When in
doubt, a subjective decision must be made concerning what constitutes
an error and what form of error handling will be used. In many error
conditions, it makes sense not to attempt error recovery, but to simply
abort the program. In most error conditions, program termination is the
default reaction of the error handling system of Xbase++ (see the file
ERRORSYS.PRG).

---

### Use of error objects
Objects containing information about runtime errors play a central role
in the Xbase++ error handling system. Error objects are simple objects
containing instance variables but no methods. An error object is
automatically created when an error occurs and information about the
error is contained in this object's instance variables. After an error
object is created, it is passed to the error code block that was
installed using the function ErrorBlock(). The error code block can call
any functions or procedures and pass on to them the error object
received by the code block. Using the function ErrorBlock(), user
defined functions that use the information from an error object can be
called to perform error handling when runtime errors occur.

In order to use the information in an error object, a parameter must be
defined in the error code block. In case of an error, the parameter
receives an error object that can be passed on to any function. The
simplest case is passing the error object to the function Break() which
continues the program flow after the RECOVER statement. This is
implemented in the following program example. The program tests the
operating readiness of drives. The test occurs in the user-defined
function *IsDriveReady()* called from *Main()*. In the procedure
*Main()*, a drive letter can be entered and this drive is tested for
readiness.

```
   **************
   PROCEDURE Main                               // test drives for
      LOCAL cDrive := "C" , nReady              // readiness

      CLS                                       // clear screen
      DO WHILE LastKey() <> 27                  // terminate with ESC key

         @ 0,0 SAY "Drive to test:" GET cDrive  // enter drive
         READ
         nReady := IsDriveReady( cDrive )       // test drive

         @ 10,10                                // position cursor and
                                                // clear screen
         IF nReady == 0                         // display message
            @ 10,10 SAY  "Drive ready"
         ELSEIF nReady == -1
            @ 10,10 SAY  "Drive not ready"
         ELSE
            @ 10,10 SAY  "Drive not found or invalid"
         ENDIF
      ENDDO

   RETURN

   #define  DRIVE_NOT_READY    21         // OS error code

   *******************************
   FUNCTION IsDriveReady( cDrive )        // Is drive ready ?
      LOCAL nReturn   := 0
      LOCAL cOldDir := CurDirectory()     // save current dir
      LOCAL bError
      LOCAL oError

      cDrive += ":\"

      bError    := ErrorBlock( {|e| Break(e) } )
      BEGIN SEQUENCE

         CurDirectory( cDrive )           // change drive

      RECOVER USING oError                // error has occurred
         ErrorBlock( bError )             // reset error code block
                                          // for error handling

         IF oError:osCode == DRIVE_NOT_READY
            nReturn := -1                 // drive not ready
         ELSE
            nReturn := -2                 // drive not available
         ENDIF                            // or invalid

      ENDSEQUENCE

      ErrorBlock( bError )                // reset error code block

      CurDirectory( cOldDir )             // and current dir

   RETURN nReturn
```
The user-defined function *IsDriveReady()* includes some important
techniques for error handling. It starts by assigning the error code
block {|e| Break(e) } which is executed if an error occurs. The code
block passes an error object to the function Break(). For example, an
error occurs when one of the characters "&/(123" is entered in
*Main()* or when IsDriveReady("K") is called and drive "K" does not
exist.

The function Break() continues the program flow after the RECOVER
statement. In the example program, the RECOVER statement includes the
USING option defining the variable *oError*. This variable receives
the parameter passed to Break(), in this case it is the error object.
The variable *oError* references an error object only after an error
occurs. Otherwise it contains the value NIL and the program code between
RECOVER and ENDSEQUENCE is not executed.

If an error occurs, an error object is automatically created and passed
to the error code block. This error object contains information about
the error in the values of its instance variables. Within the code
block, the object is passed to the function Break() which branches to
RECOVER. The error object is finally assigned to the variable
*oError* specified in RECOVER USING. After an error occurs, the
instance variables of the error object can then be accessed by the
program code between RECOVER and ENDSEQUENCE. In the example, only the
instance variable *:osCode* is inspected because it contains the
error code for the errors that might occur during the test to determine
the operating readiness of a drive (osCode = Operating System Code).
Testing the drive is done by using the operating system which generates
an error when a drive is not ready or does not exist. In the Xbase++
error handling system, the errors generated by the operating system
are captured.

The function *IsDriveReady()* assigns the various return values in
the error handling program code. This program code is not executed when
the drive to be tested is ready. In this case, the essential program
code contains only two lines. The function *IsDriveReady()* is a good
example of the strategy of offensive error handling, demonstrates how
errors can be captured, and shows how information about runtime errors
can be used.

The most essential item for successful error handling is the error code
block, which receives an error object. The error object contains
information about the error that occurred. The program code for error
handling appears between RECOVER and ENDSEQUENCE. The RECOVER statement
occurs between BEGIN SEQUENCE and ENDSEQUENCE and can optionally
receive a value as a parameter. The option RECOVER USING defines a
variable to be assigned the value of the argument passed to Break().

---

### Default error handling - ERRORSYS.PRG and XPPERROR.LOG
The default error handling of Xbase++ is implemented in the ERRORSYS.PRG
file. It contains the function ErrorSys() which installs the default
error code block at program startup. When a runtime error occurs, information
about the error is displayed on screen. Depending on the error condition,
the user can decide whether to ignore the error, retry the last operation
or terminate the program.

In case of program temination an error log can be created optionally which
gets written to the XPPERROR.LOG file. The error log contains important
data about the error condition and provides the developer with valuable
information. The situation when the error occured can be analyzed in
detail which allows a programming error to be identified directly or helps to
localize the error using the Xbase++ debugger. Information that may get
listed in the error log is too numerous to describe. Therefore an example
of an error log is discussed below. It explains how to
interprete information contained in the log file. The example originates
from the MDIDEMO sample program which is part of the Xbase++ installation.

```
   ------------------------------------------------------------
   ERROR LOG

   Xbase++ version     : Xbase++ (R) Version 1.10.153
   Operating system    : Windows NT  4. 0 Build 01381
   ------------------------------------------------------------
   oError:args         :
            -> VALTYPE: L VALUE: .T.
            -> VALTYPE: U VALUE: NIL
            -> VALTYPE: C VALUE: Customer
            -> VALTYPE: U VALUE: NIL
            -> VALTYPE: U VALUE: NIL
            -> VALTYPE: L VALUE: .F.
   oError:canDefault   : .T.
   oError:canRetry     : .T.
   oError:canSubstitute: .F.
   oError:cargo        : NIL
   oError:description  : Operating system error
   oError:filename     :
   oError:genCode      :         40
   oError:operation    : DbUseArea
   oError:osCode       :          2
   oError:severity     :          2
   oError:subCode      :          4
   oError:subSystem    : BASE
   oError:thread       :          1
   oError:tries        :          1
   ------------------------------------------------------------
   CALLSTACK:
   ------------------------------------------------------------
   Called from STANDARDEH(155)
   Called from (B)ERRORSYS(24)
   Called from OPENCUSTOMER(230)
   Called from CUSTOMER(27)
   Called from (B)MENUCREATE(28)
   Called from MAIN(46)
```
The error log begins with version information about Xbase++ and the
operating system. Two main sections follow: the contents of the
error object and the call stack. The call stack lists the sequence of
calls to functions, procedures or methods that has led to the error
condition. The function name is followed by the line number of the
PRG file where the function is called. In the example, the error log is
initiated in line 155 of the *StandardEH()* function. This function
is called from a code block which is programmed in line 24 of
*ErrorSys()*. Both functions are part of the ERRORSYS.PRG file and
implement the default error handling of Xbase++. They do not contribute
to a runtime error but are part of the call stack when the error log
is created. The runtime error occured in line 230 of the *OpenCustomer()*
function which is programmed in the MDICUST.PRG file. The call stack
clearly identifies the program line that raises the runtime error. It
cannot display the name of the PRG file, only line number and function
name.

If the information contained in the error object is not sufficient to
clearly identify a programming error, the error situation can be
analyzed easily with the Xbase++ debugger. For this, the application
must be started from the debugger and a break point must be set on line
230 of the MDICUST.PRG file.

In this example, however, the error object provides sufficient information
to identify the error: the CUSTOMER.DBF file could not be found. The
following code has raised the runtime error:

```
   USE Customer NEW
```
This line of code is translated by the preprocessor and the actual
code executed at runtime looks like this:

```
   DbUseArea( .T., NIL, NIL, "Customer", .F. )
```
In its instance variable *:operation*, the error object contains a string
with the name of the failed operation or function, respectively, and the
instance variable *:args* contains all arguments or formal parameters
passed to the function. The error log lists data types and values of the
arguments (VALTYPE and VALUE). The instance variable *:description*
gives a short description of the failed operation. In the example, the
error is raised by the operating system, not by the Xbase++ application.
This is also indicated by the instance variable *:osCode* which 
contains the value 2 in this case. If this instance variable contains a
number not equal to zero, then this is an operating system error code.

Another important information is stored in the *:genCode* instance
variable. It is the generic Xbase++ error code that corresponds to
#define constants found in the ERROR.CH file. The number 40 shown in
the example equals to the constant XPP_ERR_DOS and indicates the error to
be raised by the Disk Operating System.

**Summary**

The error log records the contents of an error object together with the
call stack. The call stack indicates WHERE a runtime error occured
while the error object provides information WHY it is raised. In many
cases the contents of the instance variables *:arg*, *:description*,
*:operation*, *:osCode* and *:genCode* are sufficient to clearly
identify and resolve a runtime error (please refer to the reference
documentation for a description of other instance variables of the error
object).

**Fatal errors - XPPFATAL.LOG**

If a fatal error occurs that is not possible to be handled by the default
error handling system, the Xbase++ runtime kernel creates the file
XPPFATAL.LOG in the current directory. This file contains information
about what happened and where the fatal error occurred, and should be
sent to Alaska Software for "forensic" analysis.

Note that the XPPFATAL.LOG file is also created when an application is
terminated by pressing Alt+C. In this case, do not send XPPFATAL.LOG
to Alaska Software.

---

## Multi-tasking and Multi-threading
This chapter describes functions which allow the Xbase++
programmer to access special capabilities of the operating system
at the Xbase++ language level. These functions provide access to
multi-tasking and multi-threading.

"Multi-tasking" is the capability of the operating system to run several
application programs simultaneously. Each application program is embedded
in a process. A process contains at least one "thread" where the program
code is executed. Program code is executed only in a thread, not in a
process. Several threads can be active within a process. This
multi-threading capability of the operating system allows various parts
of the same application program to run at the same time.

Start multiple processes - multi-tasking

Using multiple threads

Execution paths in a program

Visibility of variables in threads

Priorities of threads

Getting information about threads

Thread objects know the time

(De)Initialization routines for Threads

User-defined Thread classes

Controlling threads using wait states

Controlling threads using signals

Mutual exclusion of threads

---

### Start multiple processes - multi-tasking
The function RunShell() executes any program from within an Xbase++
application as a new process.
The number of processes that can be started depends on available memory
(including free space on the hard disk), but is limited by the operating
system. To take full advantage of
RunShell(), a comprehensive knowledge of the command START and of
the commands associated with the command processor are
required. When commands are passed to the command processor, the switch /C should
always be considered. Detailed information is given in the online
help of the operating system.

The function RunShell() starts a new instance of the command processor
and passes a character string to it that is executed on the command
line. Under Windows 95 the default command processor is COMMAND.COM
and for OS/2 and Windows NT it is CMD.EXE. The function
RunShell() must receive at least one parameter to be passed on to
the command processor, which can be a null string (""):

```
   xResult := RunShell( "" )
```
In the line above, RunShell() starts a new instance of the command
processor, a new window is opened and the Xbase++ application is stopped
until the window is closed. This is a result of the default values for
other parameters that can be passed to RunShell(). These additional
parameters can specify whether an Xbase++ application is dependent on or
independent of the newly started command processor.

```
      // calling a program without specifying
      // command line parameters (""), but specifying
      // asynchronous execution (.T.)

      RunShell( "", "PROGRAM.EXE", .T.)
```
This line of code starts a program asynchronously in
a new window. The program name is specified as the second parameter and
no command line arguments are passed. The execution of the Xbase++
application which invoked RunShell() is continued by clicking on the
Xbase++ application window with the mouse. When the third parameter
contains the logical value .T. (true), the new program is started and
the Xbase++ application continues to execute independently. If the value
is .F. (false), the Xbase++ application waits until the newly started
program has terminated before it continues executing.

The program can also be started as a background process and, in such
case, the Xbase++ application remains active.

```
      // Calling a program without specifying
      // command line parameters ("").
      // Use asynchronous execution (.T.)
      // and run it as a background process (.T.)

      RunShell( "", "PROGRAM.EXE", .T., .T.)
```
The fourth parameter determines whether the new process is started in
the background or foreground of the Xbase++ application. By default,
RunShell() starts new processes in the foreground. This means that the
new window is brought to the front and receives input focus. If a
"full screen" session is started using RunShell(), the function
automatically switches to character mode. When the logical value .T.
(true) is specified as the fourth parameter, the new process starts in
the background of the Xbase++ application and the Xbase++ application
keeps input focus.

The examples of calling a program show how an application
can be started by passing the file name. The file name can also be
passed to the function RunShell() as a command line parameter. The
following two lines are equivalent:

```
      RunShell( "", "PROGRAM.EXE", .T.)
      RunShell("/C PROGRAM.EXE", , .T.)
```
In both cases, the program is started asynchronously. In
the second line, the file name is contained in the command line
parameter for the command processor. For this to work, the command
line must begin with "/C". The following code shows additional examples
for using the function RunShell():

```
   // execute the program REVERSI.EXE asynchronously in
   // the background

      RunShell( "", "REVERSI.EXE", .T., .T. )

   // DOS session (/DOS) in the foreground (/F) in a window (/WIN)
   // with the window title "DOS session" under OS/2

      RunShell( '/C START "DOS session" /F /WIN /DOS' )

   // Full-Screen DOS session (/DOS) in the background (/B) under OS/2

      RunShell( '/C START /B /DOS' )

   // Indirekt call of the Windows program EXPLORER.EXE
   // using the START command.
   // The explorer displays the current directory

      ? RunShell( "/C START EXPLORER.EXE ." )
```
The command START invokes a new command processor and passes a command
line to it. This allows for the execution of any program including passing
of parameters. When used with START, RunShell() offers tremendous flexibility
in starting any program from an Xbase++ application and passing parameters
to it.

**Note:** Enter "Help Start" or "Start /?" on the command line to get detailed 
information about the START command from the operating system's online help.

---

### Using multiple threads
Multi-threading is a special characteristic of the operating system
which allows an application program to be divided into various
components which can be executed independently and simultaneously. The
classic example for this is an application that provides the ability to
evaluate data and print reports from one database while data input in
another database is occurring. The idea is that the user starts one
time-consuming procedure, and immediately begins working with another
procedure while the first one is still running. In this example, the
evaluation and reporting on one database runs in a different thread than
the routine for data input. However, the database evaluation and report
procedure, and the data input procedure are components of the same
application. Another example is a program for data collection where the
data is collected from various sources, with each source being
controlled by a separate thread. Even when data is being received
simultaneously from different sources, it can be reliably recorded.

---

#### Execution paths in a program
An application program (the EXE file) is started as a process.
A process consists of one or more threads. Within a process, a thread
can be thought of as a separate execution path
where functions and procedures are executed
independently from other threads. When a process consists of several
threads, the operating system allocates the
microprocessor (CPU) time for the different threads. Which thread
gains access to the CPU (which thread is executed) depends first on the
priority of a thread and then on whether it should execute instructions
or whether it is currently in an idle mode. In multi-threading, the operating system
allots each thread a limited amount of CPU time (called the time slice),
and each thread is given its time in turn. In this way several processes
are executed at the same time (multi-tasking), and within a process
several threads can be executed (multi-threading). However, from the
point of view of the CPU, only one thread is executing at any point in
time.

The Thread class of Xbase++ offers the programmer a tool for taking
advantage of multi-threading in a simple straightforward manner. A
thread object must be created and the object must receive information
as to what program code to execute in the thread. The following example
shows the basic approach:

```
   PROCEDURE Main
      LOCAL oThread := Thread():new()   // create thread object

      CLS
      oThread:start( "Sum", 10000 )     // sum numbers from 1
                                        // to 10000
      DO WHILE .T.                      // display characters during
         ?? "."                         // the calculation
         Sleep(10)
         IF ! oThread:active            // Check if thread still runs
            EXIT
         ENDIF
      ENDDO

      ? "The sum is:", oThread:result
   RETURN

   FUNCTION Sum( nNumber )
      LOCAL i, nSum := 0

      FOR i:=1 TO nNumber
         nSum += i
         IF i % 100 == 0                // progress display
            DispOutAt( MaxRow(), 0, i )
         ENDIF
      NEXT
   RETURN nSum
```
The program has the sole purpose of demonstrating the use of a thread
object in a short example (otherwise it is meaningless). The thread
object is created using the *:new()* method of the Thread class. As
soon as a thread object is created, a new thread is available. The
thread is then ready to run. The program code to be executed in
the new thread is specified by calling the *:start()* method of the
thread object. The first parameter is a character string specifying the
identifier for the function or procedure to be executed in the thread. In
the example, the user-defined function Sum() is specified. All other
parameters (10000 in this case) are passed as arguments to the function
being executed. After the method *:start()* is called, the specified
program code is executed in the new thread.

In the example program, two loops run simultaneously. The DO WHILE loop
in the Main procedure outputs a dot on the screen on each pass through
the loop. The FOR...NEXT loop in the function Sum() simultaneously
calculates a sum. When the FOR...NEXT loop in the new thread is
terminated, the DO WHILE loop is also terminated, because the instance
variable *:active* signals that the new thread is no longer executing
code. The result of the calculation is contained in the *:result*
instance variable of the thread object.

The thread is created when the thread object is created. Execution of code
in the thread is started using the method *:start()*. The identifier for
the function or procedure to be executed in the thread is passed to this
method as a character string. The symbol or identifier for the function
or procedure must be available at runtime. This means the function or
procedure started in a new thread cannot be declared as a STATIC
FUNCTION or STATIC PROCEDURE. As long as a thread is executing program
code, the instance variable *:active* has the value .T. (true). When
the thread has terminated, the return value of the last function or
procedure executed in the new thread is assigned to the instance
variable *:result*.

---

#### Visibility of variables in threads
The ability to divide a program up into different threads presents a
new dimension for programmers who have not previously programmed in a
multi-threading environment. Although creating threads is simple in
Xbase++, programming a multi-threaded application adds new complexity
and requirements for the design of programs. In addition, new
sources of error must be considered which may result from different
parts of an application being executed at the same time. First of all,
multi-threading affects the visibility of variables in different
threads. The following table shows the differences:

| Visibility of variables in different threads |  |
|---|---|
| Storage class | Visibility |
| PUBLIC | process-wide (all threads) |
| STATIC | process-wide (all threads) |
| LOCAL | thread-local (this Thread) |
| PRIVATE | thread-local (this Thread) |
| FIELD | thread-local (this Thread) |

Variables declared as LOCAL or PRIVATE are only visible in the thread
where the declaration occurred. The variables declared with
PUBLIC or STATIC are visible in all threads of a process
(application program). Field variables (FIELD) are visible in a
work area of a work space. A work space is bound to a thread. Since
work spaces can be moved between threads, field variables can become visible
in different threads. At a given point in time, a field variable is
visible only in one thread.

Whenever program code is divided up into different threads, the
possibility of multiple threads having simultaneous access to the same
variable (PUBLIC or STATIC) and changing it should be avoided.
If multiple threads are modifying the same variable, the value of the
variable is not predictable. The following example demonstrates this
situation:

```
   STATIC snNumber := 0                  // file-wide visible STATIC

   PROCEDURE Main
      LOCAL i, oThread := Thread():new() // create thread object

      oThread:start( "Decrement" )       // decrement snNumber

      FOR i:=1 TO 10000
         snNumber ++                     // increment snNumber
      NEXT

      ? "Result:", snNumber              // theoretically this is 0
   RETURN

   PROCEDURE Decrement
      LOCAL i
      FOR i:=1 TO 10000
         snNumber --                     // decrement snNumber
      NEXT
   RETURN
```
In the example, two FOR...NEXT loops run simultaneously in two
different threads. The same STATIC variable is accessed in both
threads. The first thread increments the variable 10000 times and the
second thread decrements the variable 10000 times. Theoretically, the
result would be the value zero. In practice this value is seldom
reached. Generally the value of *snNumber* at the end of the program
is greater than zero. This is because the operating system
independently allocates the
processor time for the two threads. The FOR...NEXT loop in the Main
procedure begins incrementing as soon as the first thread is started.
Switching between the threads takes time, and the STATIC variable
increments several times before the second thread has actually started.
When the FOR...NEXT loop in the first thread ends, the entire process
is terminated, including the second thread. This means that the
FOR...NEXT loop in the second thread is cancelled before the counter
variable *i* reaches the value 10000. For this reason, the value of
*snNumber* at the end of the program is almost always greater than
zero.

This program demonstrates that programming multiple threads requires
consideration of special issues. Simultaneous access to the same
variables or files by multiple threads should be avoided. When two
threads are using the same variables, the result (or the value of the
variable) is not predictable, since the operating system allocates which
thread is to receive available processor time. The thread which last
performed an assignment sets the value of the variable. As a general
rule, the part of the program that is to run in a separate thread should
be written in such way that it can be compiled and linked as an independent
program. All variables in a thread should be protected from access by
other threads.

---

#### Priorities of threads
Multi-threading allows different programs to
run at the same time or the same program code to be simultaneously
executed multiple times in different threads. When a value is assigned
to a variable, the value of the variable depends on the thread which is allocated
processor time by the operating system. The processor time allocated to
a thread can be influenced by its defined priority. So the result of the
last example program can be changed if a single program line is added:

```
   STATIC snNumber := 0                  // file-wide visible STATIC

   PROCEDURE Main
      LOCAL i, oThread := Thread():new() // create thread object
                                         // increase priority level
      oThread:setPriority( PRIORITY_ABOVENORMAL )
      oThread:start( "Decrement" )       // decrement snNumber

      FOR i:=1 TO 10000
         snNumber ++                     // increment snNumber
      NEXT

      ? "Result:", snNumber              // this is always 0
   RETURN

   PROCEDURE Decrement
      LOCAL i
      FOR i:=1 TO 10000
         snNumber --                     // decrement snNumber
      NEXT
   RETURN
```
In this example, the priority of the new thread is increased
in relation to the current thread using the method *:setPriority()*.
This causes processor time to be preferentially allocated to the new
thread. This means that the FOR...NEXT loop in the Decrement procedure
is processed first, since the thread in which this loop runs has a
higher priority than the thread in which the Main procedure is running.
In this case, the FOR...NEXT loop in the Decrement procedure runs
before the FOR...NEXT loop in the Main procedure. The result of the
program is always zero because *snNumber* is first decremented 10000
times and then incremented 10000 times.

The example represents an extreme case in which the order of execution
can be precisely controlled by raising the priority of individual
threads. Generally, the order of execution of threads (the allocation
of processor time) depends on several factors which are controlled
by the operating system.

By default, threads in an Xbase++ program have the priority PRIORITY_NORMAL
and this is generally adequate. This results in an Xbase++
application being given processor time on equal precedence with most
other programs. In normal situations, the priority should not be changed.
Changing the priority requires a detailed knowledge of the manner in
which the operating system distributes processor time. Threads receive
processor time based on their priority. Low priority threads receive
CPU access if no thread with higher priority is running or if a
higher priority thread has entered a wait state. A higher priority may
be temporarily assigned to a thread with a lower priority to allow it
to be executed (starvation boost).

The thread object allows the priority of threads to be changed and it
remains the programmer's responsibility to use this power responsibly.
Raising the priority of threads only provides more processor time to
the thread from the operating system. It does not cause the program to
run faster. In the worst scenario, if the priority is set too high,
multi-tasking and multi-threading are no longer possible, since the
Xbase++ application (or a single thread in the Xbase++ application) is
allocated all the processor time. In this case, other programs cannot
run until the Xbase++ application has terminated. Changing the priority
of threads demands special care. These settings directly
influence preemptive execution of several programs, or processes,
respectively (multi-tasking). They do not affect the performance of an
individual Xbase++ application.

---

#### Getting information about threads
Two functions exist in Xbase++ which are very useful in the context
of multi-threading. They are used in the implementation of program code
where the thread object which executes this code is unknown. The functions
are *ThreadID()* and *ThreadObject()*.

Each thread managed by a Thread object can be identified by a numeric ID. 
Thread IDs are consecutive numbers, i.e. the first thread has the ID 1
and it executes the Main procedure. A Thread object stores the thread ID in
its instance variable *:threadID*. When the function ThreadID() is
called, it retrieves the Thread object of the current thread and returns
the value of the instance variable *:threadID*. This again is the
numeric ID of the current thread.

The function *ThreadObject()* is used in a similar way. But instead of
the numeric ID, it returns the complete Thread object which executes
the function. Therefore, the result of the following expressions
is always identical:

```
    ThreadID()               // Return value of a function
    ThreadObject():threadID  // Value of an instance variable
```

---

#### Thread objects know the time
A thread is started by calling the *:start()* method of a Thread object.
Normally, execution of program code within the thread begins immediately
after the method is called. However, it is possible to define the exact
time when the thread is to begin with program execution. This is done
with the *:setStartTime()* method which must receive a numeric
value indicating "seconds since midnight". Example:

```
    oThread:setStartTime( 12*60*60 )  // 12 o'clock
    oThread:start( {|| HighNoon() } )
```
A Thread object monitors the system timer. Therefore, the routine
*HighNoon()* in the example is executed at 12 o' clock although
the thread is started earlier. The current thread which has called the
*:start()* method continues to run.

Another form of time-dependent execution of program code is provided
by the *:setInterval()* method. It defines a time interval for
repeated execution of program code by a Thread object. Each time
the interval expires, the Thread object automatically restarts its
thread. This functionality is also provided in a simplified form
by the function SetTimerEvent(). A typical example for this is
the continuous display of the current time which can be programmed
in different ways:

```
    // -------------------  Example 1 ---------------------------
    SetTimerEvent( 100, {|| DispOutAt( 0, 0, Time() ) } )

    // -------------------  Example 2 ---------------------------
    oThread:start( "ShowTime_A" )

    PROCEDURE ShowTime_A
       DO WHILE .T.
          DispOutAt( 0, 0, Time() )
          Sleep( 100 )
       ENDDO
    RETURN

    // -------------------  Example 3 ---------------------------
    oThread:setInterval( 100 )
    oThread:start( "ShowTime_B" )

    PROCEDURE ShowTime_B
       DispOutAt( 0, 0, Time() )
    RETURN
```
The result of all three examples is identical: the time is displayed
once a second in the upper left corner of the screen (the unit for
the time interval is 1/100ths of a second). The easiest implementation
is given by the SetTimerEvent() function which repeatedly evaluates
a code block.

A comparison of the procedures ShowTime_A() and ShowTime_B() reveals
an important implication which results from using the method *:setInterval()*. 
Example #2 uses a DO WHILE loop and an explicit wait state
(function Sleep()) for continuous display, while example #3 works
continuously without a DO WHILE loop. In example #3, a time interval
which is monitored by the Thread object is defined. Therefore, the
procedure ShowTime_B() is executed each time the interval elapses, and
the thread implicitly enters a wait state in between two execution
cycles.

---

#### (De)Initialization routines for Threads
The program code invoked in a thread by calling the *:start()*
method can be differentiated in greater detail by additional
(de)initialization routines which are executed once at the beginning
of a thread and once before it terminates. The instance variables *:atStart* 
and *:atEnd* of a Thread object serve this particular purpose.
Both can be assigned names of functions or code blocks:

```
    oThread:atStart := {|| DbUseArea( .T., , "CUSTOMER" ) }
    oThread:atEnd   := {|| DbCloseArea() }
    oThread:setInterval( 0 )
    oThread:start( "CustomerList", {|| FIELD->CITY = "New York" } )

    <other program code which runs parallel>

    PROCEDURE CustomerList( bForCondition )
       IF Eval( bForCondition )
          QOut( FIELD->LASTNAME )
       ENDIF

       SKIP

       IF Eof()
          ThreadObject():setInterval( NIL )
       ENDIF
    RETURN
```
In this example, a database query which lists data of all customers
living in New York is programmed. The file is opened when the thread starts,
i.e. before the query begins, and it is closed before the thread
terminates. This occurs in the *:atStart* and *:atEnd* code blocks.
The program code for the evaluation of the database is implemented
without the typical DO WHILE .NOT. Eof() loop. This becomes possible
because the time interval for repeated execution of this code is set
to zero. As a result, the code is immediately started again whenever
the RETURN statement is reached. When the record pointer is moved
to the end of file (Eof() == .T.), the interval is set to NIL which
causes the thread not to repeat the code but to terminate.

---

#### User-defined Thread classes
The Thread class can serve as superclass for user-defined Thread classes
whose instances each have their own thread. Three methods are provided for
use in derived Thread classes. They have the PROTECTED: visibility
attribute and can therefore be used in subclasses only. These methods
are *:atStart()*, *:execute()* and *:atEnd()*, of which at least
the *:execute()* method must be programmed in a user-defined Thread
class. It contains the code to be executed in the separate thread
after the *:start()* method is called.

The example for the database query in the previous section is used as
basis for the following Thread class which performs the same database
operations:

```
    oThread := CustomerList():new()
    oThread:start( , {|| FIELD->CITY = "New York" } )

    <other program code which runs parallel>

    ******************************
    CLASS CustomerList FROM Thread
       PROTECTED:
       METHOD atStart, execute, atEnd
    ENDCLASS

    // Open database file when thread starts
    METHOD CustomerList:atStart
       USE CUSTOMER
       ::setInterval( 0 )
    RETURN self

    // Perform database query
    METHOD CustomerList:execute( bForCondition )
       IF Eval( bForCondition )
          QOut( FIELD->LASTNAME )
       ENDIF

       SKIP

       IF Eof()
          ::setInterval( NIL )
       ENDIF
    RETURN self

    // Close database file before thread terminates
    METHOD CustomerList:atEnd
       CLOSE CUSTOMER
    RETURN self
```
The user-defined class is instantiated and a code block with the condition
for the query is passed to the *:start()* method. The three methods
*:atStart()*, *:atEnd()* and *:execute()* are then automatically
invoked and executed within the thread. The code block passed to
*:start()* is also passed to the method *:execute()*. The code of
this method is repeatedly executed until the end of file is reached.

The example shows the methods which can or must be implemented in a
user-defined Thread class. It uses the mechanism for time-controlled
repeated execution of code in a thread. Instead of *:setInterval( 0 | NIL )*,
a DO WHILE loop can be used as well.

---

#### Controlling threads using wait states
In multi-threaded programs, each thread can be viewed as a separate
execution path in which different parts of a program may be executed
at the same time. It is also possible to run one and the same part of
a program simultaneously in multiple threads. A DO WHILE loop, for example,
can be programmed once but may be executed 10 times at the same time.
Therefore, all language elements which control program flow in one thread
are not appropriate for controlling the program flow between multiple
threads. This applies to statements like FOR..NEXT, DO WHILE..ENDDO,
IF..ENDIF, DO CASE..ENDCASE or BEGIN SEQUENCE..ENDSEQUENCE. All of
these control structures are translated by the compiler at compile time
and are only valid for one thread.

The possibilities for coordinating different threads begin with halting
the current thread until one or more other threads have terminated.
The functions ThreadWait(), ThreadWaitAll() and the method *:synchronize()*
of the Thread class are used for this purpose. Whenever one of these
functions or the method is called, the current thread stops program
execution and enters a wait state. The thread waits for the end of
one or more other threads and resumes afterwards. While waiting, the
thread consumes no CPU resoures. The following scheme demonstrates this:

```
   Thread A             Thread B

   running
      |
   oThreadB:start()
      |                 running
      |                    |           // simultaneous execution
      |                    |           // of program code
   oThreadB:synchronize(0) |
                           |           // thread B executes code
   wait state              |
                        RETURN         // thread B terminates
   running                             // thread A resumes
      |
```
Thread A starts thread B and waits for its end at a particular point in
the program by calling the *:synchronize()* method. It is not possible
to terminate thread B explicitly from thread A.

Normally, the coordination of threads via wait states is necessary if
one thread A needs the result of another thread B. For example, the
calculation of extensive statistics can be done in multiple threads
where each thread collects data from a particular database and calculates
just one part of the statistic. The consolidation of the entire statistic
then occurs in one single thread which needs to wait for the results
of all other threads. In this scenario, all threads execute different
parts of a program at the same time and must be coordinated
or synchronized at a particular point in the program. The coordination
can be implemented by one thread waiting for all others, or by one thread
telling other threads to leave their wait state. The latter possibility
requires a Signal object for communication between threads.

---

#### Controlling threads using signals
There is a possibility for coordinating threads which does not require a thread
to terminate before another thread resumes. However, this requires the
usage of an object of the Signal class. The Signal object must be visible
in two threads at the same time. With the aid of a Signal object, one thread
can tell one or more other threads to leave their wait state and to
resume program execution:

```
   Thread A             Thread B

   running              running        // simultaneous execution
      |                    |           // of program code
      |                 oSignal:wait() // thread B stops
      |
      |                 wait state     // thread A executes code
   oSignal:signal()
      |                 running        // thread B resumes
      |                    |
```
Whenever a thread executes the *:wait()* method of a Signal object,
it enters a wait state and stops program execution. The thread leaves
its wait state only after another thread calls the *:signal()* method
of the same Signal object. In this way a communication between threads
is realized. One thread tells other threads to leave their wait state
and to resume program execution.

---

#### Mutual exclusion of threads
As long as multiple threads execute different program code at the same
time, the coordination of threads is possible using wait states
as achieved with *:synchronize()* or ThreadWait(). However,
wait states are not possible if the same program code is
running simultaneously in multiple threads. A common example for this
situation is adding/deleting elements to/from a globally visible
array:

```
   PUBLIC aQueue := {}

   FOR i:=1 TO 10000                   // This loop cannot
      Add( "Test" )                    // be executed in
      Del()                            // multiple threads
   NEXT

   **********************
   FUNCTION Add( xValue )
   RETURN AAdd( aQueue, xValue )

   **************
   FUNCTION Del()
      LOCAL xValue

      IF Len(aQueue) > 1
         xValue := aQueue[1]
         ADel ( aQueue, 1 )
         ASize( aQueue, Len(aQueue)-1 )
      ENDIF
   RETURN xValue
```
In this example, the array *aQueue* is used to temporarily store
arbitrary values. The values are retrieved from the array according to
the FIFO principle (First In First Out). Function Add() adds an element
to the end of the array, while function Del() reads the first element
and shrinks the array by one element.

**Note:** This kind of data management is called a Queue.

When the functions Add() and Del() are executed in different threads,
the PUBLIC array *aQueue* is accessed simultaneously by multiple
threads. This leads to a critical situation in function Del() when the
array has only one element. In this case, a runtime error can occur:

```
   Thread A                Thread B

   LOCAL xValue
   IF Len(aQueue) > 1
      Thread is            Thread executes function completely
      interrupted by the
      operating system     LOCAL xValue
                           IF Len(aQueue) > 1
                              xValue := aQueue[1]
                              ADel ( aQueue, 1 )
                              ASize( aQueue, Len(aQueue)-1 )
                           ENDIF
                           RETURN xValue
      Thread resumes

      xValue := aQueue[1]

      Runtime error:
      Meanwhile, the array is empty
```
The operating system can interrupt a thread at any time in order to
give another thread access to the CPU. If threads A and B execute
function Del() at the same time, it is possible that thread A is
interrupted immediately after the IF statement. Thread B may then
run the function to completion before thread A is scheduled again
for program execution. In this case, a runtime error can occur because
the function Del() is not completely executed in one thread before
another thread executes the same function.

The example function Del() represents those situations in multi-threading
which require muliple operations to be executed in one particular thread
before another thread may execute the same operations. This can be resolved
when thread B is stopped while thread A executes the Del() function.
Only after thread A has run this function to completion may thread B
begin with executing the same function. Such a situation is called
"mutual exclusion" because one thread excludes all other threads from
executing the same code at the same time.

Mutual exclusion of threads is achieved in Xbase++ not on the
PROCEDURE/FUNCTION level but with the aid of SYNC methods. The SYNC
attribute for methods guarantees that the method code is executed by only
one thread at any time. However, this is restricted to one and the same
object. If one object is visible in multiple threads and the method
is called simultaneously with that object, the execution of the method
is serialized between the threads. In contrast, if two objects of the
same class are used in two threads and the same method is called with
both objects, the program code of the method runs parallel in both threads.
As a result, mutual exclusion is only possible if two threads
attempt to execute the same method with the same object. The object must
be an instance of a user-defined class that implements SYNC methods.
A SYNC method is executed entirely in one thread. All other threads
are automatically stopped when they attempt to execute the same
method with the same object.

The example with the beforementioned PUBLIC array *aQueue* must be programmed as
a user-defined class in order to safely access the array from
multiple threads:

```
   PUBLIC oQueue := Queue():new()

   FOR i:=1 TO 10000                   // This loop can run
      oQueue:add( "Test" )             // simultaneously in
      oQueue:del()                     // multiple threads
   NEXT

   ***********
   CLASS Queue                         // Class for managing
      PROTECTED:                       // a queue
      VAR aQueue

      EXPORTED:
      INLINE METHOD init
         ::aQueue := {}                // Initialize array
      RETURN self

      SYNC METHOD add, del             // Synchronized methods
   ENDCLASS

   METHOD Queue:add( xValue )          // Add an element
   RETURN AAdd( ::aQueue, xValue )

   METHOD Queue:del                    // Remove first element
      LOCAL xValue                     // and shrink array

      IF Len(::aQueue) > 1
         xValue := aQueue[1]
         ADel ( ::aQueue, 1 )
         ASize( ::aQueue, Len(::aQueue)-1 )
      ENDIF
   RETURN xValue
```
In this example, the Queue class is used for managing a dynamic array
that may be accessed and changed from multiple threads simultaneously.
The array is referenced in the instance variable *:aQueue* and it
is accessed within the SYNC methods *:add()* and *:del()*. The
Queue object which contains the array is globally visible. The
execution of the *:del()* method is automatically serialized between
multiple threads:

```
   Thread A               Thread B
      |                      |
    oQueue:del()             |
      |                    oQueue:del()
    <...>
    ADel( ::aQueue, 1 )      thread is stopped
    <...>
    RETURN xValue            thread resumes
      |                    <...>
      |                    ADel( ::aQueue, 1 )
      |                    <...>
      |                    RETURN xValue
      |                      |
```
When thread B wants to execute the *:del()* method while this method
is executed by thread A, thread B is stopped because
it wants to execute the method with the same Queue object. Therefore,
SYNC methods are used whenever multiple operations must be guaranteed to
be executed in one thread before another thread executes the same operations.
A SYNC method can be executed with the same object only in one thread at
any time.

**Note:** If a class method is declared with the SYNC attribute,
its execution is serialized for all objects of the class.

---

## Mastering Multi-threaded Programs
This chapter gives you the knowledge to effectively use
multiple threads in your programs and to take full advantage of
multi-threading. As you know, multi-threading is a key feature of 32-bit
operating systems and every developer who can master this technology not
only makes their life easier but has an enormous advantage. If you use
multi-threading wisely, you can produce user-friendly applications which
include features that will answer your (future) customer's question
whether "to buy or not to buy" your software. If you have previously
used multi-threading in other programming languages, try to forget how
frustrating and complicated this process was. This chapter discusses
typical problems associated with multi-threading and provides elegant
solutions for multi-threading.

Multi-threading is known to be complicated in other programming languages,
but with Xbase++ you have this feature at your finger tips. There are
many things you don't need to care about - because Xbase++ does them for
you. You can use multiple threads right out of the box without problems.
However, you will need to be somewhat familiar with the concept of
multi-threading to avoid improper use of program logic required when
different parts of a program run in different threads at the same time.

The classical example of multi-threading is a program that lets a user
enter data while a print job is being processed in the background at the
same time. There is no problem if data entry and printing is implemented in
two threads. But there are more exciting examples where multiple threads
are useful, such as animation, tooltips, agents, watchdogs or incremental
search in browsers, just to name a few. What would you think if an
application reminds you five minutes in advance that you have an appointment
with your boss at 4:15pm while you are concentrating on other tasks at your
desk or computer. Of course, there are products specialized for this task, but
wouldn't your customers appreciate this feature without having such a
specialized product? If you know how to do it, you can add such a feature
to your application in less than 2 hours using Xbase++. The major task of
this chapter is to explain *program logic* required in multi-threading
and to open the tremendous possibilities for solving common programming
problems by using multiple threads.

---

### Displaying animated bitmaps
This section discusses a variety of multi-threading issues using animation
as an example. Animated graphic images have become popular because they
attract the user's attention and provide for some kind of entertainment.
This can be advantageous but can also have the opposite effect of
distracting the user from their original task while using the software.
Just as in real life, the rule "too many is too much" applies to animated
images as well, and the technique should be used sparsely in an application.
If used in the right places, however, animated images can be very
informative for the user. So every developer should know how animated images
are programmed and how this is achieved in the easiest way. Besides this,
animation is a perfect topic to highlight different aspects of a multi-threaded
program.

---

#### The fundamental technique
An animation consists of a series of single images each of which shows
a distinct phase of the animation. We are using bitmaps for the animation
and the first thing to start with is creating the bitmaps. An example of
a series of three bitmaps is shown below.

***Three phases of an animation***

A black and white circle rotated twice by 30 degrees is not very
exciting but is a sufficient example to demonstrate animation and multi-threading.
A user gets the impression of a rotating circle when the three bitmaps are
displayed one after the other at the same place and that is basically the
whole story of animation: displaying different images (or phases) at the
same or changing position. Once the series of bitmaps is available, we
need the following two classes to bring the animation to life:

XbpBitmap 

One XbpBitmap object is required to load one bitmap file and display its
contents. We will create three of these objects for a three-phased
animation and collect them in an array for easy access.

XbpStatic 

An XbpStatic object is used as a kind of canvas where the bitmaps are
drawn. It provides for the presentation space required by XbpBitmap
objects when displaying the image.

Knowing these two classes we can put the pieces together and discuss the
basic technique for an animation using a simple program:

```
01: PROCEDURE Main
02:    LOCAL oXbp, aBitmaps
03:
04:    Setcolor( "N/W" )
05:    CLS
06:
07:    oXbp     := XbpStatic():new( ,, {10,300}, {44,44} )
08:    oXbp:create()
09:
10:    aBitmaps := PrepareAnimation( { "Phase1.bmp", ;
11:                                    "Phase2.bmp", ;
12:                                    "Phase3.bmp"  } )
13:    DO WHILE .T.
14:       Animate( oXbp, aBitmaps )
15:       Sleep( 10 )
16:    ENDDO
17: RETURN
18:
19:
20: // Loads bitmap files
21: FUNCTION PrepareAnimation( aFiles )
22:    LOCAL i, imax := Len( aFiles )
23:    LOCAL aBitmaps:= Array( imax )
24:
25:    FOR i:=1 TO imax
26:       aBitmaps[i] := XbpBitmap():new():create()
27:       aBitmaps[i]:loadFile( CompleteFileName( aFiles[i] ) )
28:    NEXT
29: RETURN aBitmaps
30:
31:
32: // Displays a collection of bitmaps
33: PROCEDURE Animate( oXbp, aBitmaps )
34:    STATIC nCurrent := 0
35:    LOCAL oPS := oXbp:lockPS()
36:
37:    nCurrent ++
38:    IF nCurrent > Len( aBitmaps )
39:       nCurrent := 1
40:    ENDIF
41:
42:    aBitmaps[ nCurrent ]:draw( oPS, {1,1} )
43:    oXbp:unlockPS()
44: RETURN
45:
46:
47: // Iterate the XPPRESOURCE environment variable for the file
48: FUNCTION CompleteFileName( cFileName )
49:    LOCAL nAt, cPath, cEnvPath
50:
51:    cEnvPath := GetEnv( "XPPRESOURCE" )
52:    DO WHILE .NOT. Empty( cEnvPath )
53:      nAt := At( ";", cEnvPath )
54:      cPath    := AllTrim( Left( cEnvPath, nAt-1 ) )
55:      IF File( cPath + [\] + cFileName )
56:        RETURN( cPath + [\] + cFileName )
57:      ENDIF
58:      cEnvPath := AllTrim( SubStr( cEnvPath, nAt+1 ) )
59:    ENDDO
60: RETURN ""
```
The bitmap files participating in the animation are loaded into the
program by XbpBitmap objects in a separate function *PrepareAnimation()*.
The function receives an array of bitmap file names and creates for each file
an XbpBitmap object in line #26 which in turn loads the bitmap file.
The objects are collected in an array which is returned.

The animation is executed by calling procedure *Animate()* continuously
within a DO WHILE loop (line #14). The procedure receives the XbpStatic
object as the place *where* to draw the bitmaps, and the
array containing XbpBitmap objects which know *how* to draw a bitmap.
A bitmap becomes visible on the screen in line #42 where the *:draw()*
method of an XbpBitmap object is called. Once a bitmap is drawn, the program
pauses for 0.1 seconds in line #15 (the unit for the Sleep() function is one
hundredth of a second).

The key for the animation is the variable *nCurrent*. It is declared
as STATIC (line #34) and retains its value when procedure Animate()
returns. The only thing necessary for displaying the next bitmap of the
animation is, therefore, to increment the STATIC variable and reset it to
One if its value exceeds the number of available bitmaps (line #37
through #40). As a result, each call to procedure Animate() displays
another bitmap.

This program demonstrates the basic techniques required for programming
an animation: one XbpBitmap object is created for each phase of the
animation. Each XbpBitmap object loads a single bitmap file and draws
the image in another Xbase Part. This Xbase Part must know the
method *:lockPS()* which returns a presentation space required by an
XbpBitmap object for drawing its bitmap. The program uses an XbpStatic
object as a canvas but it could be any Xbase Part derived
from *XbpWindow()* (*:lockPS()* is a method in the *XbpWindow()*
class that is inherited by any object derived from *XbpWindow()*, such as
*XbpStatic()*). You can draw an animation in a pushbutton, for
example, when you use an XbpPushbutton object instead
of an XbpStatic object. If you change XbpStatic() in line #7 to
XbpPushbutton(), you see the animation within a pushbutton. So, it lies
within your imagination how to use this technique in your applications.

---

#### Identifying program code for a thread
The example program cannot be used for anything but loading and
displaying bitmaps. As a matter of fact, the program cannot be stopped
unless you press Alt+C. So, what is its purpose in the
multi-threading area? The answer lies in the question: Why is the program
code separated into *PrepareAnimation()* and *Animate()*? The whole
animation could have been programmed in *Main()*. To find the
answer, take the *program logic* point of view and think what
makes *PrepareAnimation()* logically different from *Animate()*?
The difference is that *PrepareAnimation()* is called once
while *Animate()* is called multiple times, and this is how the example
program is structured: The part which needs to be called once is separated
entirely from the part that must be called multiple times. This again
leads to a key question you have to answer when using
multi-threading: **how often is a procedure or function called?** Answering
this "key question" will help to structure your multi-threaded programs.

To make the example a bit more useful we will allow for user input while
bitmaps are being displayed. The easiest way to accomplish this is @..SAY..GET
followed by the READ command, which is as good as any other approach for
obtaining user input in this discussion. We add a new level of complexity
to the program and it consists now of two completely different things:

```
   User input                     Animation

   @ 10, 10 SAY "X" GET varX      DO WHILE .T.
   @ 12, 10 SAY "Y" GET varY         Animate( oXbp, aBitmaps )
                                     Sleep( 10 )
   READ                           ENDDO
```
This is an ideal situation: something requires user input and something else
does not. In fact, an animation must run independently of user interaction
and this makes it a perfect candidate for a separate thread. The main thread
allows for data entry in the program while a second thread is busy
with displaying bitmaps. The second thread, however, will execute only that
part of the animation which must be executed repeatedly.

---

#### Starting a thread
Once the program code that can be run in a separate thread is identified,
we can encapsulate it in a procedure and let a Thread object handle the
program execution. A Thread object represents an additional thread,
or execution path, so that two procedures can be executed
at the same time. This requires only few modifications in our example
program:

```
01: // User enters data in Main
02: PROCEDURE Main
03:    LOCAL oXbp, aBitmaps, oThread
04:    LOCAL cFirst := "Henry  ", cLast := "Miller "
05:
06:    Setcolor( "N/W,W+/B" )
07:    CLS
08:
09:    oXbp     := XbpStatic():new( ,, {10,300}, {44,44} )
10:    oXbp:create()
11:
12:    aBitmaps := PrepareAnimation( { "Phase1.bmp", ;
13:                                    "Phase2.bmp", ;
14:                                    "Phase3.bmp"  } )
15:
16:    oThread := Thread():new()
17:    oThread:start( "ExecuteAnimation", oXbp, aBitmaps )
18:
19:    SET CURSOR ON
20:    @ 10, 10 SAY "Firstname:" GET cFirst
21:    @ 12, 10 SAY " Lastname:" GET cLast
22:    READ
23: RETURN
24:
25:
26: // This runs in a separate thread
27: PROCEDURE ExecuteAnimation( oXbp, aBitmaps )
28:    DO WHILE .T.
29:       Animate( oXbp, aBitmaps )
30:       Sleep( 10 )
31:    ENDDO
32: RETURN
33:
34:
35: // Loads bitmap files
36: FUNCTION PrepareAnimation( aFiles )
37:    LOCAL i, imax := Len( aFiles )
38:    LOCAL aBitmaps:= Array( imax )
39:
40:    FOR i:=1 TO imax
41:       aBitmaps[i] := XbpBitmap():new():create()
42:       aBitmaps[i]:loadFile( CompleteFileName( aFiles[i] ) )
43:    NEXT
44: RETURN aBitmaps
45:
46:
47: // Displays a collection of bitmaps
48: PROCEDURE Animate( oXbp, aBitmaps )
49:    STATIC nCurrent := 0
50:    LOCAL  oPS
51:
52:    nCurrent ++
53:    IF nCurrent > Len( aBitmaps )
54:       nCurrent := 1
55:    ENDIF
56:
57:    oPS := oXbp:lockPS()
58:    aBitmaps[ nCurrent ]:draw( oPS, {1,1} )
59:    oXbp:unlockPS()
60: RETURN
61
62
63: // Iterate the XPPRESOURCE environment variable for the file
64: FUNCTION CompleteFileName( cFileName )
65:    LOCAL nAt, cPath, cEnvPath
66:
67:    cEnvPath := GetEnv( "XPPRESOURCE" )
68:    DO WHILE .NOT. Empty( cEnvPath )
69:      nAt := At( ";", cEnvPath )
70:      cPath    := AllTrim( Left( cEnvPath, nAt-1 ) )
71:      IF File( cPath + [\] + cFileName )
72:        RETURN( cPath + [\] + cFileName )
73:      ENDIF
74:      cEnvPath := AllTrim( SubStr( cEnvPath, nAt+1 ) )
75:    ENDDO
76: RETURN ""
```
**
The effect of this program is that a user can enter data while three
bitmaps are continuously displayed in a round robin scheme. The code for
loading and displaying the bitmaps is not listed here because it is
the same as discussed in The fundamental technique.
The important changes are:

1.

The Main() procedure covers user interaction and allows for data entry
using the READ command in line #22.

2.

The DO WHILE loop is moved to a separate procedure (line #28 through line #31),
so that it can be executed by the Thread object created in line #16.

The example program consists now of two threads and both execute program
code performing two completely different tasks: data entry versus display
of bitmaps. This situation is perfect for multi-threading since both tasks
have nothing in common. The two threads use different memory variables
and different code which is the best (or easiest) situation a programmer
can have in multi-threading. The only task required is creating a
Thread object and telling it what program code to execute. This is done by
calling the *:start()* method (line #17) which receives as first
parameter the name of the function/procedure to be executed in the new
thread. All following parameters passed to *:start()* are just passed on
to the called procedure.

Since the program flow is not obvious from the program code it must be
emphasized that the DO WHILE loop is executed **at the same time** as the
READ command. This is something the operating system takes care of and
clearly reveals the nature of multi-threading. It also shows the
superiority of the multi-threaded approach over a single-threaded solution.
It is possible to display bitmaps every 0.1 seconds while READ is executed
in a single-threaded application. It is impossible, however, to program this
with less code. One would have to hook into the Get system
using a customized Get reader or would need to modify the Get system
accordingly. Both approaches result in an unnecessary programming overhead
and would create a logical dependency between two tasks which don't have
anything in common.

---

#### Stopping a thread
Although the example program is now capable of performing two tasks
simultaneously (user input and animation) it has a major disadvantage:
the thread displaying the animation cannot be stopped when the READ command
is finished. This does not matter in the example program because the READ
command is followed by the RETURN statement which ends the entire
program, including the second thread. But what if some other code would
follow the READ command? The animation would continue to run and there
is absolutely no way to stop the thread displaying bitmaps because
of the DO WHILE .T. condition. This loop runs forever and
we must find a way to stop the animation, or thread.

Stopping a thread is not as simple as starting it because a Thread object
does not have a *:stop()* method, there is only a *:start()* method.
A Thread object terminates its thread automatically if the code has run to
completion in the thread. In other words, if a RETURN statement is
executed in that part of a program which is invoked via the *:start()*
method.

The RETURN statement is never reached in procedure ExecuteAnimation() of
the example. The only possibility for this is to exit the DO WHILE .T.
loop. This could be achieved by using a PUBLIC variable serving as logical
condition for the loop. The variable would have to be PUBLIC because it
must be visible in two threads. The first thread would set this variable
to .T. before the second thread starts, and would set it to .F. in order
to exit the loop. This in turn would cause the second thread to terminate.

At first thought, this is a feasible scenario but there is a more elegant
solution which uses a special feature of the Thread object. Have a look
at the modified example program below which uses special features of a
Thread object:

```
01: // User enters data in Main
02: PROCEDURE Main
03:    LOCAL oXbp, aBitmaps, oThread
04:    LOCAL cFirst := "Henry  ", cLast := "Miller "
05:
06:    Setcolor( "N/W,W+/B" )
07:    CLS
08:
09:    oXbp     := XbpStatic():new( ,, {10,300}, {44,44} )
10:    oXbp:create()
11:
12:    aBitmaps := PrepareAnimation( { "Phase1.bmp", ;
13:                                    "Phase2.bmp", ;
14:                                    "Phase3.bmp"  } )
15:
16:    oThread := Thread():new()
17:    oThread:setInterval( 10 )
18:    oThread:start( "Animate", oXbp, aBitmaps )
19:
20:    SET CURSOR ON
21:    @ 10, 10 SAY "Firstname:" GET cFirst
22:    @ 12, 10 SAY " Lastname:" GET cLast
23:    READ
24:
25:    oThread:setInterval( NIL )
26:    oThread:synchronize( 0 )
27:
28:    WAIT "Thread has stopped"
29: RETURN
30:
31:
32: // Displays a collection of bitmaps
33: PROCEDURE Animate( oXbp, aBitmaps )
34:    STATIC nCurrent := 0
35:    LOCAL oPS := oXbp:lockPS()
36:
37:    nCurrent ++
38:    IF nCurrent > Len( aBitmaps )
39:       nCurrent := 1
40:    ENDIF
41:
42:    aBitmaps[ nCurrent ]:draw( oPS, {1,1} )
43:    oXbp:unlockPS()
44: RETURN
45:
46:
47: // Loads bitmap files
48: FUNCTION PrepareAnimation( aFiles )
49:    LOCAL i, imax := Len( aFiles )
50:    LOCAL aBitmaps:= Array( imax )
51:
52:    FOR i:=1 TO imax
53:       aBitmaps[i] := XbpBitmap():new():create()
54:       aBitmaps[i]:loadFile( CompleteFileName( aFiles[i] ) )
55:    NEXT
56: RETURN aBitmaps
57:
58:
59: // Iterate the XPPRESOURCE environment variable for the file
60: FUNCTION CompleteFileName( cFileName )
61:    LOCAL nAt, cPath, cEnvPath
62:
63:    cEnvPath := GetEnv( "XPPRESOURCE" )
64:    DO WHILE .NOT. Empty( cEnvPath )
65:      nAt := At( ";", cEnvPath )
66:      cPath    := AllTrim( Left( cEnvPath, nAt-1 ) )
67:      IF File( cPath + [\] + cFileName )
68:        RETURN( cPath + [\] + cFileName )
69:      ENDIF
70:      cEnvPath := AllTrim( SubStr( cEnvPath, nAt+1 ) )
71:    ENDDO
72: RETURN ""
```
**
The solution is that a DO WHILE loop is not required at all when program
code must be executed repeatedly in a thread. This is an important shift
in program logic and becomes possible due to a Thread object's intelligence.
The key to the program logic is line #17 where a time interval of 10
hundredths of a second (0.1 seconds) is set for the Thread object to
restart the Animate() procedure. This procedure is executed in the new
thread and called for the first time in line #18. Once the procedure is
finished, it is restarted automatically after 0.1 seconds by the Thread
object. This means that program code is executed repeatedly which runs
parallel to the READ command:

From the *program logic* point of view it is important to understand
that while the READ command is executed in thread A (line #23) the
Animate() procedure is executed entirely in thread B from line #33 down
to line #44. The RETURN statement is **really** executed in thread B but
this does not end the thread. Instead, thread B is just halted for
0.1 seconds due to the time interval set. It resumes with executing
Animate() again when the interval has elapsed. The thread consumes no
system resources while it pauses, it is -literally spoken- put to
sleep for 0.1 seconds.

The *:setInterval()* method of the Thread object is the easiest way to
achieve repeated execution of the same program code in a thread, once a
thread is started. This again shows a major difference in program logic
compared to single-threaded programs: Instead of using a DO WHILE loop
for code repetition, a time interval is defined which causes the Thread
object to execute program code again when the time interval has elapsed.
Of course, we could use a DO WHILE loop as well, but there is one big
advantage using the *:setInterval()* approach: the time interval can be
voided and this is our chance to stop a thread easily:

```
25:      oThread:setInterval( NIL )
26:      oThread:synchronize( 0 )
```
These two lines allow you to effectively stop thread B from thread A because
thread B does not execute the Animate() procedure again when the interval is
set to NIL. The *:synchronize()*
method accepts as a parameter a time-out value. Passing the value zero
to this method means: there is no time-out condition. This causes thread A
to wait forever until thread B has ended. This again is the only
way to be sure that thread B is no longer running and only then may thread A
resume with program execution.

Calling the *:synchronize()* method in line #26 makes sure that
thread A waits until thread B has terminated. This is something you
must be aware of when using multiple threads. If you want to stop
a thread you have to assure in your program that the thread you want to
stop has definitely ended. Otherwise you will have a good chance of
getting inconsistent runtime errors in your multi-threaded programs.
One time your application bombs, or ends unexpectedly, but when you restart
it to find the error it just runs fine. Such an occasional runtime error
is a worst case scenario in multi-threaded programs and you are well advised
to avoid this kind of problem right from the beginning. You should keep in
mind, therefore, that "stopping a thread" means **be sure that the thread
has ended**.

---

#### Making it thread-safe
The example program is now in a stage where we can start an animation,
retrieve user input while the animation is running, stop the thread and
restart it if this is necessary. However, there is still one major design
flaw that makes the example unsuitable for reuse. Just recall how the
animation is displayed:

```
01: // Displays a collection of bitmaps
02: PROCEDURE Animate( oXbp, aBitmaps )
03:    STATIC nCurrent := 0
04:    LOCAL oPS := oXbp:lockPS()
05:
06:    nCurrent ++
07:    IF nCurrent > Len( aBitmaps )
08:       nCurrent := 1
09:    ENDIF
10:
11:    aBitmaps[ nCurrent ]:draw( oPS, {1,1} )
12:    oXbp:unlockPS()
13: RETURN
```
**
Since the Animate() procedure is entirely executed before it is called
again, the usage of a STATIC variable for tracing the current bitmap of
the animation is obvious at first sight. A STATIC variable retains its
last value and we get the next bitmap to be displayed in a new execution
cycle by simply incrementing the STATIC variable *nCurrent* in line #6.
This is an absolutely correct implementation and a sound program logic
as long as there is only one animation running.

But what happens if two animations are displayed using two threads? The
STATIC variable *nCurrent* would be incremented alternating from two
threads and this would spoil both animations since the sequence of bitmap
display is not guaranteed in either case. So, this implementation is
not thread-safe because procedure Animate() is **not re-entrant**. It
cannot be called simultaneously from more than one thread.

This situation is something you will most probably run into if you are not
familiar with multi-threading, and you must be aware of it! Remember
the key question: **How often is a procedure or function called?** This
question includes not only how often something is called in one thread,
but also **How many threads execute the same code simultaneously?**
If a program code runs perfectly in one thread, it does not mean
that it will work simultaneously in many threads. Take a look back to the
discussion in the The fundamental technique
section where the STATIC variable *nCurrent* is said to be "the key"
for an animation. In fact, using a STATIC variable is a great idea from
the "animation" point of view, but when we look at the program logic from
the "multi-threading" point of view, we have to come up with a better idea.

The solution for the problem is to program only functions etc. which are
re-entrant. This means that the value of variables a function relies on
must not be changed in different threads at the same time. STATIC variables
are in most cases unsuitable for multi-threading and we have to change the
implementation of the Animate() procedure. The easiest way to replace the
variable *nCurrent* is the array *aBitmaps*. The problem is solved
when the array contains not only XbpBitmap objects but also the array index
pointing to the current bitmap:

```
   { Array index, { XbpBitmap1, XbpBitmap2, XbpBitmap3 } }
```
Using an array of this structure, the Animate() procedure becomes
thread-safe and looks as follows:

```
01: #define BMP_IDX 1
02: #define BITMAP  2
03:
04: // User enters data in Main
05: PROCEDURE Main
06:    LOCAL oXbp, aAnimContext, oThread
07:    LOCAL cFirst := "Henry  ", cLast := "Miller "
08:
09:    Setcolor( "N/W,W+/B" )
10:    CLS
11:
12:    oXbp     := XbpStatic():new( ,, {10,300}, {44,44} )
13:    oXbp:create()
14:
15:    aAnimContext := PrepareAnimation( { "Phase1.bmp", ;
16:                                        "Phase2.bmp", ;
17:                                        "Phase3.bmp"  } )
18:
19:    oThread := Thread():new()
20:    oThread:setInterval( 10 )
21:    oThread:start( "Animate", oXbp, aAnimContext )
22:
23:    SET CURSOR ON
24:    @ 10, 10 SAY "Firstname:" GET cFirst
25:    @ 12, 10 SAY " Lastname:" GET cLast
26:    READ
27:
28:    oThread:setInterval( NIL )
29:    oThread:synchronize( 0 )
30:
31:    WAIT "Thread has stopped"
32: RETURN
33:
34: // Displays a collection of bitmaps
35: PROCEDURE Animate( oXbp, aAnimContext )
36:    LOCAL nBitmap, aBitmaps, oPS := oXbp:lockPS()
37:
38:    aAnimContext[BMP_IDX] ++
39:    IF aAnimContext[BMP_IDX] > Len( aAnimContext[BITMAP] )
40:       aAnimContext[BMP_IDX] := 1
41:    ENDIF
42:
43:   nBitmap  := aAnimContext[BMP_IDX]
44:   aBitmaps := aAnimContext[BITMAP]
45:   aBitmaps[ nBitmap ]:draw( oPS, {1,1} )
46:   oXbp:unlockPS()
47: RETURN
48:
49:
50: // Loads bitmap files
51: FUNCTION PrepareAnimation( aFiles )
52:    LOCAL i, imax := Len( aFiles )
53:    LOCAL aBitmaps:= Array( imax )
54:
55:    FOR i:=1 TO imax
56:       aBitmaps[i] := XbpBitmap():new():create()
57:       aBitmaps[i]:loadFile( CompleteFileName( aFiles[i] ) )
58:    NEXT
!B59: RETURN { 1, aBitmaps }
60:
61:
62: // Iterate the XPPRESOURCE environment variable for the file
63: FUNCTION CompleteFileName( cFileName )
64:    LOCAL nAt, cPath, cEnvPath
65:
66:    cEnvPath := GetEnv( "XPPRESOURCE" )
67:    DO WHILE .NOT. Empty( cEnvPath )
68:      nAt := At( ";", cEnvPath )
69:      cPath    := AllTrim( Left( cEnvPath, nAt-1 ) )
70:      IF File( cPath + [\] + cFileName )
71:        RETURN( cPath + [\] + cFileName )
72:      ENDIF
73:      cEnvPath := AllTrim( SubStr( cEnvPath, nAt+1 ) )
74:    ENDDO
75: RETURN ""
```
**
The result of this implementation is that all data required for an animation
is stored in one array. Two animations, or threads, respectively, use two
different arrays holding different data for each animation. This means that
procedure Animate() can be called from different threads, but each thread
uses its own array when Animate() is executed. The key for the
program logic is now that each thread gets its own set of data because
different arrays arrive in the parameter *aBitmaps* when the procedure
is called simultaneously from multiple threads.

---

### Building an Animation class
The chapter focuses on the various aspects for defining a
user-defined Thread class
that inherits the ability to manage a thread from the built-in Thread class.
Inheriting from the Thread class is just as easy as from any other class.
However, there are some implementational rules that must be followed for
successfully using objects of a user-defined Thread class. The
example of displaying animated bitmaps is discussed again, using
an object-oriented approach.

The different pieces of code discussed in this chapter are put together to
a complete sample at the end of the chapter.

---

#### Specifications
Before we begin to implement a class we have to find a name for it.
A good one is *Animation* because this is a synonym for what objects of
the class will do in general. The next step is to define what data an
Animation object will *have*, or *know*, and what it
will *do* with the data. You have a pretty good idea about this from
the example program in the previous section and should try to
define the specifications on your own. Each animation, for example, must
maintain its own array index for selecting the current bitmap, each must
have its own XbpBitmap objects and so on. Since different data is required
in different threads it becomes obvious that we must tell a Thread object
what data to use for the animation and store the corresponding values
directly in the object. Now this is what instance variables are good for:
holding the data required for processing an animation. Instance variables
have a symbolic name used to access their value and it is a good idea to
specify not only the required data but also the names of the corresponding
instance variables.

Data is used in the methods of an object and the different stages of an
animation must be implemented in different methods. The entire animation
is split into a number of methods, which also have symbolic names.
The following tables show both the name and description of member variables
(data) and methods (functionality) for the Animation class.

**Specification of an Animation class**

| Data (Instance variables) for an Animation object (what it knows) |  |
|---|---|
| MemberVar/Method | Description |
| :aSource | Array holding names of bitmap files or their resource IDs if a resource file is used |
| :cDllName | Name of DLL if a resource file is linked to a DLL |
| :aBitmaps | Array holding XbpBitmap objects |
| :nTotal | Total number of bitmaps for the animation |
| :nCurrent | Array index pointing to the current bitmap |
| :aRect | Coordinates where to draw the bitmaps in an Xbase Part |

| Functionality (Methods) of an Animation object (what it does) |  |
|---|---|
| MemberVar/Method | Description |
| :init() | Creates a new thread |
| :atStart() | Loads bitmap files when the thread starts |
| :execute() | Displays bitmap files while the thread is running |
| :atEnd() | Releases bitmaps before the thread ends |
| :stop() | Stops the animation |

| Inherited from the Thread class |  |
|---|---|
| MemberVar/Method | Description |
| :start() | Starts the animation |

---

#### Pre-requisites for program logic
The specifications are detailed enough for declaring and implementing
the Animation class. The key for this class to work properly is the
built-in Thread class which enables objects of the Animation class to
manage their own thread. As a matter of fact, each Animation object is a
thread that knows how to display bitmaps. An Animation object uses data
stored in member variables and processes them in its methods. For a
better understanding of the implementation of the Animation class, let
us first see how an object of this class is used:

```
01: // User enters data in Main
02: PROCEDURE Main
03:    LOCAL cFirst := "Henry  ", cLast := "Miller "
04:    LOCAL oXbp, oThread
05:
06:    Setcolor( "N/W,W+/B" )
07:    CLS
08:
09:    oXbp := XbpStatic():new(,, {10,300},{44,44} )
10:    oXbp:create()
11:
12:   oThread := Animation():new( { CompleteFileName("Phase1.bmp" ), ;
13:                                 CompleteFileName("Phase2.bmp" ), ;
14:                                 CompleteFileName("Phase3.bmp" ) } )
15:    oThread:start( , oXbp )
16:
17:    SET CURSOR ON
18:    @ 10, 10 SAY "Firstname:" GET cFirst
19:    @ 12, 10 SAY " Lastname:" GET cLast
20:    READ
21:
22:    oThread:stop()
23:
24:    WAIT "Thread has stopped"
25: RETURN
```
**
The effect of this program is the same as in the previous example
program: a series of three bitmaps is shown in the XbpStatic object
created in line #9 and #10, while the user can enter data due to the
READ command in line #20. The object representing the second thread is
referenced in a LOCAL variable which enables us to start and stop
the thread as desired.

The usage of an Animation object is very simple. It is created in
line #12 where an array of bitmap file names is passed to the *:new()*
method. The animation is started in line #15 and stopped in line #22.
That means: we need to call only three (!) methods in a program for
effectively using an Animation object. These methods are *:new()*,
*:start()* and *:stop()*. What happens with the member variables
and other methods shown in the table listing the Specification of an
Animation class? Well, they are used internally by the Animation object
and provide for its "intelligence". There is something going on behind
the scenes when calling *:start()* and *:stop()*. You cannot
see this in the example code, but you must understand it for
the implementation of the Animation class:

When an Animation object executes the *:start()* method, it loads
the bitmaps when thread B begins with executing program code
or displaying bitmaps. The bitmaps are displayed in a round
robin scheme while thread B is running and they are released before
thread B terminates.

This circumscribes three vital stages of a thread that must be understood
for successfully implementing user-defined Thread classes, such as the
Animation class: a thread *starts*, it *runs* and it *ends*. The
Thread class has three pre-defined methods that are to
be used in user-defined Thread classes for the three stages:

:atStart()

This method is called once. It is called automatically before a thread
runs the *:execute()* method. An Animation object uses the *:atStart()*
method to create XbpBitmap objects which actually load the bitmap files
required for the animation.

:execute()

This method may be called repeatedly as long as the thread runs. It is
called automatically after *:atStart()* and implements the code which
is executed in the new thread. An Animation object displays bitmaps in
the *:execute()* method.

:atEnd()

This method is is called once. It is called automatically before a thread
terminates code execution. An Animation object uses the *:atEnd()* method
to release XbpBitmap objects and their system resources.

---

#### Creating an Animation object
Up to now you have seen the specification of the Animation class, how
objects of this class can be used within a program and how the program
flow looks like when an Animation object is active. You also know that
the Xbase++ Thread class has three methods which are called implicitly
when a thread is started, while it is running and when it ends. With this
knowledge it should be easy to understand the implementation of the
Animation class:

```
01: CLASS Animation FROM Thread
02: PROTECTED:
03:
04:    // data required for displaying animated bitmaps
05:    VAR cDllName, aSource
06:    VAR aBitmaps, nCurrent, nTotal
07:    VAR aRect
08:
09:    // overloaded methods
10:    METHOD atStart, execute, atEnd
11:
12: EXPORTED:
13:    // overloaded method
14:    METHOD init
15:
16:    // new method in Animation class
17:    METHOD stop
18: ENDCLASS
19:
20:
21: METHOD Animation:init( aSource, cDllName )
22:    SUPER:init()
23:    ::aSource  := AClone( aSource )
24:    ::cDllName := cDllName
25: RETURN self
```
The class declaration defines all instance variables an Animation object has
in addition to the ones available in the Thread class. The
methods *:atStart()*, *:execute()*, *:atEnd()* and *:init()*
must be declared again, although they do exist in the super class. These
methods are called implicitly and implement code that makes an Animation
object different from a Thread object. The *init()* method is called
implicitly within *:new()*. Just remember how an Animation
object is created:

```
12:    oThread := Animation():new( { "Phase1.bmp", ;
13:                                  "Phase2.bmp", ;
14:                                  "Phase3.bmp"  } )
```
The same parameters passed to *:new()* are passed on to *:init()* and
that's how an Animation object obtains the "knowledge" which bitmaps
participate in the animation. When an array is passed to a method and
stored in an instance variable, it is always a good idea to make a copy of
that array (line #23). The most important part of the *:init()* method,
however, is line #22 where the super class's *:init()* method is called.
An Animation object cannot start a thread without initializing its super class,
it would create a runtime error instead. But everything is fine here, the
Animation object is properly initialized and ready to run the new thread.

---

#### Running the animation
The thread is started by calling the *:start()* method
inherited from the Thread class. When this method is invoked the following
code is executed in the new thread. It brings the animation to life and
displays the bitmaps.

```
28: METHOD Animation:atStart( oXbp, nInterval, aRect )
29:    LOCAL i
30:
31:    IF nInterval == NIL
32:       nInterval := 10
33:    ENDIF
34:
35:    IF aRect == NIL
36:       aRect := oXbp:currentSize()
37:       aRect := { 0, 0, aRect[1], aRect[2] }
38:    ENDIF
39:
40:    ::aRect    := aRect
41:    ::nCurrent := 0
42:    ::nTotal   := Len( ::aSource )
43:    ::aBitmaps := Array( ::nTotal )
44:
45:    FOR i:=1 TO ::nTotal
46:       ::aBitmaps[i] := XbpBitmap():new():create()
47:       IF Valtype( ::aSource[i] ) == "N"
48:          ::aBitmaps[i]:load( ::cDllName, ::aSource[i] )
49:       ELSE
50:          ::aBitmaps[i]:loadFile( ::aSource[i] )
51:       ENDIF
52:    NEXT
53:
54:    ::setInterval( nInterval )
55: RETURN self
56:
57:
58: METHOD Animation:execute( oXbp )
69:    LOCAL oPS := oXbp:lockPS()
60:
61:    ::nCurrent ++
62:    IF ::nCurrent > ::nTotal
63:       ::nCurrent := 1
64:    ENDIF
65:
66:    ::aBitmaps[ ::nCurrent ]:draw( oPS, ::aRect )
67:    oXbp:unlockPS()
68: RETURN self
```
The *:atStart()* method provides for all resources required
by the *:execute()* method to run successfully.
The XbpBitmap objects, for example, are created in line #46 and
load the bitmaps in turn so that they are available when *:execute()*
draws the images in line #66. Also, the time interval for an automatic
repetition of *:execute()* is set in line #54 when the thread begins
to run. It defaults to 10 hundredths of a second (line #32) and causes the
Animation object to "sleep" for this period of time before
calling *:execute()* again. This program logic is the same as we have
discussed in the previous section. The only difference is how the thread
is started:

```
   1st try:    oThread:start( "Animate", oXbp, aBitmaps )

   2nd try:    oThread:start( , oXbp )
```
When using the built-in Thread class, the name of the procedure a Thread
object excutes in the new thread is passed to the *:start()* method.
This is not the case in user-defined Thread classes since the code for the
new thread is implemented in the *:execute()* method, which is reserved
for this very purpose. All but the first parameters received by
the *:start()* method are passed also to *:atStart()*, *:execute()*
and *:atEnd()*.
The Animation object knows where to draw the bitmaps because the parameter
*oXbp* references an XbpStatic object, or Xbase Part.
This parameter is passed to *:execute()* each time the method is
invoked. So this is something to consider for the class design of
user-defined Thread classes: We could store the Xbase Part in an
instance variable but this is not necessary since it remains accessible
via the parameter list. This approach has the additional advantage that
there is less code to write for the clean-up at the end of a thread.

---

#### Memory issues
Cleaning up memory is good programming practice once you enter the
multi-threading business. A perfect time for doing a clean-up is when
a thread ends and that is exactly what the *:atEnd()* method does:

```
71: METHOD Animation:atEnd( oXbp )
72:    AEval( ::aBitmaps, {|o| o:destroy() } )
73:    oXbp:invalidateRect( ::aRect )
74:    ::aBitmaps := NIL
75:    ::aRect    := NIL
76: RETURN self
```
In line #72 system resources allocated by XbpBitmap objects are released.
Then the Xbase Part *oXbp* is informed that the rectangle on the
screen occupied by the bitmaps is no longer valid (line #73) - which
causes a screen update. Finally, all array references created in
the *:atStart()* method are destroyed by assigning NIL to the
corresponding instance variables.

Although memory issues are nothing you are bothered with in Xbase++ you
should follow these rules when you define your own Thread classes:

1.

Implement an *:atEnd()* method that does a clean-up.

2.

Call the *:destroy()* method for all Xbase Parts that become obsolete
or unaccessible (PROTECTED instance variables!) when the thread has ended.

3.

Assign NIL to all instance variables that contain references to arrays,
code blocks or objects when they become obsolete or unaccessible.

---

#### Stopping the animation
We have discussed now the code that runs in the thread created by an
Animation object. The code implemented in the *:execute()* method
is repeated forever unless we tell the object to terminate the thread.
This is done in the method *:stop()* whose code is listed below:

```
80: METHOD Animation:stop
81:    ::setInterval( NIL )
82:    ::synchronize( 0 )
83: RETURN self
```
The method consists effectively of two lines of code (line #81 and #82)
which make it both simple to implement and hard to understand if you
are not familiar with multi-threaded program logic. However, it is imperative for you to
understand these two lines of code when you intend to implement your own
Thread classes. To stop a thread is a vital issue in multi-threaded programs
but you have absolutely no control over the time when a thread ends because
this lies within the
responsibility of the operating system. There are different strategies
how to stop a thread and you have to implement different code depending on
how your Thread class runs, better to say: how the *:execute()* method
is implemented.

An Animation object relies on a time interval being set for
repeated execution of the *:execute()* method and this makes it
easy to stop the thread. When the time interval is set to NIL (line #81),
the *:execute()* method is not called again and the thread ends.

We have already discussed that *:synchronize( 0 )* causes one thread
to halt until another thread has ended. However, calling this method
from within a user-defined Thread class makes line #82 really hard to
digest and you ought to recall the situation when the *:stop()* method
is executed. We have two threads running, A and B. Thread A knows the
Animation object that represents thread B. Thread A stops thread B and
must wait until thread B has actually ended:

The *:stop()* method is called in thread A which implies that the
code of this method is also executed in thread A. From this it becomes
obvious that *::synchronize( 0 )* (line #82) is executed in thread A
and that it is thread A which is "synchronized" with thread B. During
the synchronization, the *:execute()* method runs to completion and
the *:atEnd()* method is executed before thread B finally ends:

The point of this discussion is to make it clear that a Thread object
will always have methods that are executed in two different threads.
The *:stop()* method, for example, is a method that cannot be
executed in the thread represented by the Animation object. Just
think what would happen when *:stop()* would be called
inside the *:execute()* method? The thread would be synchronized with
itself, or, in other words, it would be busy with waiting for its own end,
which is a deadlock situation. As a matter of fact, this would be a major
logical programming error and Xbase++ prevents you from a deadlock by
raising a runtime error if your program runs into this situation.

---

#### The complete sample
Here you find the complete sample discussed in this chapter. You can
copy the source from this place to paste it into your own prg file.

```
// User enters data in Main
  PROCEDURE Main
     LOCAL cFirst := "Henry  ", cLast := "Miller "
     LOCAL oXbp, oThread

     Setcolor( "N/W,W+/B" )
     CLS

     oXbp := XbpStatic():new(,, {10,300},{44,44} )
     oXbp:create()

     oThread := Animation():new( { CompleteFileName("Phase1.bmp" ), ;
                                   CompleteFileName("Phase2.bmp" ), ;
                                   CompleteFileName("Phase3.bmp" ) } )
     oThread:start( , oXbp )

     SET CURSOR ON
     @ 10, 10 SAY "Firstname:" GET cFirst
     @ 12, 10 SAY " Lastname:" GET cLast
     READ

     oThread:stop()

     WAIT "Thread has stopped"
  RETURN

  CLASS Animation FROM Thread
  PROTECTED:

     // data required for displaying animated bitmaps
     VAR cDllName, aSource
     VAR aBitmaps, nCurrent, nTotal
     VAR aRect

     // overloaded methods
     METHOD atStart, execute, atEnd

  EXPORTED:
     // overloaded method
     METHOD init

     // new method in Animation class
     METHOD stop
  ENDCLASS

  METHOD Animation:init( aSource, cDllName )
     SUPER:init()
     ::aSource  := AClone( aSource )
     ::cDllName := cDllName
  RETURN self

  METHOD Animation:atStart( oXbp, nInterval, aRect )
     LOCAL i

     IF nInterval == NIL
        nInterval := 10
     ENDIF

     IF aRect == NIL
        aRect := oXbp:currentSize()
        aRect := { 0, 0, aRect[1], aRect[2] }
     ENDIF

     ::aRect    := aRect
     ::nCurrent := 0
     ::nTotal   := Len( ::aSource )
     ::aBitmaps := Array( ::nTotal )

     FOR i:=1 TO ::nTotal
        ::aBitmaps[i] := XbpBitmap():new():create()
        IF Valtype( ::aSource[i] ) == "N"
           ::aBitmaps[i]:load( ::cDllName, ::aSource[i] )
        ELSE
           ::aBitmaps[i]:loadFile( ::aSource[i] )
        ENDIF
     NEXT

     ::setInterval( nInterval )
  RETURN self

  METHOD Animation:execute( oXbp )
     LOCAL oPS := oXbp:lockPS()

     ::nCurrent ++
     IF ::nCurrent > ::nTotal
        ::nCurrent := 1
     ENDIF

     ::aBitmaps[ ::nCurrent ]:draw( oPS, ::aRect )
     oXbp:unlockPS()
  RETURN self

  METHOD Animation:atEnd( oXbp )
     AEval( ::aBitmaps, {|o| o:destroy() } )
     oXbp:invalidateRect( ::aRect )
     ::aBitmaps := NIL
     ::aRect    := NIL
  RETURN self

  METHOD Animation:stop()
     ::setInterval( NIL )
     ::synchronize( 0 )
  RETURN self

  // Iterate the XPPRESOURCE environment variable for the file
  FUNCTION CompleteFileName( cFileName )
     LOCAL nAt, cPath, cEnvPath

     cEnvPath := GetEnv( "XPPRESOURCE" )
     DO WHILE .NOT. Empty( cEnvPath )
       nAt := At( ";", cEnvPath )
       cPath    := AllTrim( Left( cEnvPath, nAt-1 ) )
       IF File( cPath + [\] + cFileName )
         RETURN( cPath + [\] + cFileName )
       ENDIF
       cEnvPath := AllTrim( SubStr( cEnvPath, nAt+1 ) )
     ENDDO
  RETURN ""
```

---

### The two sides of a Thread object
It is not obvious from the implementation of a user-defined
Thread class which methods are executed in which thread, unless you know the
purpose of the three pre-defined methods *:atStart()*, *:execute()*
and *:atEnd()*. Code that must run in the thread represented by the Thread
object must be implemented in these methods. However, a Thread object has
methods which must be called from another thread. This makes
it necessary to distinguish two kinds of methods from a logical point of
view which is most easily done using the terms *Client* and *Server*.

You may think of a Server being the black box in the computer room down
the hallway and a Client being a similar thing sitting on your desk. This
view is correct in the context of hardware. But in the field of software,
Client/Server is a concept not necessarily related to physical entities.
Instead, different parts of a software can play the Client/Server roles
when the program is split into multiple threads. Assume a browser that
displays a monthly consumer statistic. If a thread calculates consolidated
data, a user can start viewing the results for the first months already
while the thread still calculates the rest of the year. This would
need two threads, one for the display and one for the calculation:

In this scenario, thread A uses data created by thread B, or, in other
words, thread A is being served with data by thread B. Hence, it is
legitimate to state that thread A is a Client of thread B while thread B
is the Server thread. Looking at this from the Thread object's point of
view we can conclude that *:start()* is a method which must be called
in the Client thread because it causes the Server thread to run. Since
a thread cannot be started twice while it is running, the *:start()*
method is restricted to a Client thread, it is a client-side method.

In contrast, the *:execute()* method always runs in the thread represented
by the Thread object. It is impossible that this method runs in another
thread, it is a server-side method. We can, therefore, distinguish two
sides of a Thread object by the thread in which methods are executed:
client-side and server-side. The former consists of methods which cannot be
executed in the thread represented by the object, while the latter is a group
of methods that are always executed in this particular thread. There is,
however, a third group of methods which can be executed in any thread.
They define settings about *how* a thread is executed. This covers
thread priority and timing issues.

| Method groups of the Thread class |  |  |
|---|---|---|
| Client side | Server side | Settings |
| :new() | :atStart() | :setInterval() |
| :init() | :execute() | :setPriority() |
| :setStartTime() | :atEnd() |  |
| :start() | :quit() |  |
| :synchronize() |  |  |

The distinction beween client-method and server-method of a Thread object
is useful since both terms help to structure a multi-threaded program
easily. Server-methods perform tasks independently of the rest of a program
(they serve something else), while client-methods create threads and control
the program flow between them.

---

### Programming techniques using threads
Thread usage and creating a user defined-Thread class is discussed in
detail in the chapter Building an Animation class
where a variety of program-logic related issues is outlined. This
chapter deals with programming techniques and implementation issues
relevant for applying multi-threading in your programs.

---

#### Calculating statistics from databases
The calculation of a statistic is a common task in database applications
and it provides a good example for a variety of issues relevant for
multiple thread usage. In its broadest sense, the term "statistic" implies
that a program has to pass through all records of a database and compute
a result from its field values. For example, a question that can be answered
by computing a sales statistic might be; "What is the gross revenue of
last year?". Let us take this question as starting point in this discussion
and look at a simple implementation:

```
01:   LOCAL nRevenue
02:
03:   USE Sales
04:
05:   SUM FIELD->SALES TO nRevenue ;
06:   FOR Year( FIELD->SALESDATE ) = Year( Date() ) - 1
07:
08:   CLOSE Sales
09:
10:   ? nRevenue
```
The code shows five major characteristics common to all statistics: we
need variables to hold the result (line #1), a database is opened (line #3),
the statistic is computed (lines #5 and #6), the database is closed (line #8)
and the result is displayed (line #10). What the code does not show, but
what is also a common feature of all statistics, is that the calculation
can be very time consuming until the result can be displayed. Let us assume
now that a user would like to do some other things while the statistic is being
calculated in lines #5 and #6. There is no chance in the above
implementation to accomplish this unless we use a thread that runs the time
consuming part of the code.

Keep the term "time consuming" in mind. It is the key for identifying the
code that must be isolated in order to be executed in a separate thread. In
the example, it is the SUM command that takes time and we convert it to
its functional equivalent before we run it in a thread.

**Note:**
The functional form of a command is easily obtained by compiling a PRG file
using the /p switch and copy/paste the result from the PPO file into the
PRG file.

The modified example shown below does the same as
before:

```
01:   LOCAL nRevenue, bEval, bFor
02:
03:   USE Sales
04:
05:   nRevenue := 0
06:   bEval    := {|| nRevenue += FIELD->SALES }
07:   bFor     := {|| Year( FIELD->SALESDATE ) = Year( Date() ) - 1}
08:
09:   DbEval( bEval, bFor )
10:
11:   CLOSE Sales
12:
13:   ? nRevenue
```
**
The statistic is defined in two code blocks that are passed to the DbEval()
function (line #9). The function steps through the database and computes
the result by evaluating the code blocks. That means: we have a function
name (*DbEval*), two variables (*bEval, bFor*) used as parameters
for the function, and this is all we need to run a thread. When we create
a thread object, line #9 could run in the thread:

```
08:   oThread := Thread():new()
09:   oThread:start( "DbEval", bEval, bFor )
```
**
The DbEval() function is executed in the thread and gets two parameters
passed by the thread object. This looks correct, but the code will bomb
with the error message "Unknown/Invalid symbol for alias"!
The reason why it will produce a runtime error is due to the
fact that work areas are thread-local resources in Xbase++.
Although the database is
opened in line #3, its fields are not visible when the code blocks are
evaluated in the second thread. The expressions FIELD->SALES and FIELD->SALESDATE
lead to the error because the fields exist only in the current thread,
not in the second one.

To resolve this problem, we have to open the database in the second thread
before DbEval() is actually executed. The easiest way for this is by
assigning two additional code blocks to the thread object:

```
01:   LOCAL nRevenue, bEval, bFor, oThread
02:
03:   USE Sales
04:
05:   nRevenue := 0
06:   bEval    := {|| nRevenue += FIELD->SALES }
07:   bFor     := {|| Year( FIELD->SALESDATE ) = Year( Date() ) - 1}
08:
09:   oThread         := Thread():new()
10:   oThread:atStart := {|| DbUseArea(,,"Sales") }
11:   oThread:atEnd   := {|| DbCloseArea() }
11:   oThread:start( "DbEval", bEval, bFor )
12:
13:   Browse()            // <... do something else ...>
14:
15:   CLOSE Sales
16:   oThread:synchronize(0)
17:   ? nRevenue
```
**
The code blocks assigned to the instance variables *:atStart* and
*:atEnd* (lines #10 and #11) are evaluated by the Thread object
when the thread starts and when it ends, respectively. They are
perfect to use for tasks that are required only once in
a thread, like opening and closing a database, for example.

The statistic is now calculated independently from any other code
which means that a user can do something else while the thread computes the
result. To demonstrate this in the example code, the function Browse() is
called in line #13 which allows the user to view the Sales database while
the thread iterates through the same file and computes the statistic.
There is no possibility, however, that the current thread (*Browse()*)
interferes with the second thread (*DbEval()*) when changing the record
pointer of the database, since the file is opened twice (lines #3 and #10)
and each thread maintains its own work area (thread-local). When the
user is done with browsing, the result of the calculation is displayed after
calling *:synchronize(0)* in line #16 (remember: always make sure a
thread has ended!).

The example shows that you can execute basically any Xbase++ function in
a thread without having to build a specialized Thread class. The DbEval()
function is a very good candidate for a separate thread because it iterates
through a database on its own.

**Note:** DbEval() is faster than a DO WHILE .NOT. Eof()
loop.

This, again, can be pretty time consuming, depending on
how many records exist that must be processed. However, this does not really
matter as long as the user can do other things and does not have to wait until
DbEval() returns. Since the task for DbEval() is defined in a code block,
you can perform calculations of any complexity using this approach. All you
have to make sure is to open/close the necessary database(s) in the thread
when it starts/ends.

---

#### Average and standard deviation
After we have seen how to calculate a simple statistic from a database in
a separate thread, we will discuss now a more complex example. Normally,
a single figure, like a total, is not sufficient to give a full picture,
there are more things to look at. Average, percentage, total count or
standard deviation are common figures in statistical analysis and they are
quite useful for obtaining meaningful information from a set of data.
Assume the question "How many cars did we sell in the first quarter of
this year, what was the average price and what was the total revenue
compared to the last quarter?".

To compute such figures fast, we must get as much information as
possible by passing once through a database since skipping through a file
is the "most expensive" operation. This implies that we have to program a
function that computes multiple results by passing once through a database.
Let us first see what this means in terms of code. The function programmed
in the following example calculates the standard deviation, total count and
total sum for a numeric database field.

**Note:** The standard deviation
indicates how much single values deviate from the average of all values. A
detailed description of the standard deviation goes beyond the scope of this
discussion. It can be found in any good statistics book.

```
01: PROCEDURE Main
02:    LOCAL nStdDev, nTotal, nCount, bFor
03:
04:    USE Cars
05:
06:    bFor    := {|| Month(FIELD->SELLDATE) < 4 }
07:
08:    nStdDev := DbStdDev( "SELLPRICE", bFor, @nTotal, @nCount )
09:
10:    ? "# of cars sold:", nCount
11:    ? "Gross income  :", nTotal
12:    ? "Average price :", nTotal / nCount
13:    ? "Std. deviation:", nStdDev
14: RETURN
15:
16:
17: FUNCTION DbStdDev( cFieldName, bFor, nSum, nCnt )
18:    LOCAL nPos := Fieldpos( cFieldName )
19:    LOCAL nSqr := 0
20:
21:    nSum := 0
22:    nCnt := 0
23:
24:    DbEval( {|n| n := FieldGet( nPos ), ;
25:                 nSum += n            , ;
26:                 nSqr += n ^ 2        , ;
27:                 nCnt ++              ;
28:            }, bFor                     )
29:
30: RETURN Sqrt( ( (nCnt*nSqr) - (nSum^2) ) / ;
31:                (nCnt * (nCnt-1) ) )
```
The common single-threaded approach to calculate multiple results with one
function is to pass parameters with the reference operator (@) to the
function (line #8) where they are used for computation (lines #21-#27).
The results are displayed after the function returns (line #10-#13).
However, it is not possible to pass a parameter by reference to a function
that is executed in a thread. This would mean to use the @ operator when
calling the *:start()* method of a Thread object and in this case, the
operator is ignored. The parameter would "arrive" in the thread but its
value would remain unchanged in the calling routine when the thread ends.

There are two possibilities to make the function DbStdDev() "threadable".
We could replace the LOCAL variables *nTotal* and *nCount* with a
two element array. If it holds the value zero in both elements, the
array elements can be used for the calculations done in lines
#25 and #26. In this case, function DbStdDev() would receive the array
as third parameter and the fourth could be dropped.

Although this possibility is feasible, it is not optimal in terms of
performance because accessing an array element is slightly slower than
acessing a LOCAL variable. Since the access takes place within the
DbEval() code block, the "slightly slower" can accumulate to a considerable
loss in speed, depending on the size of the database. The better approach is,
therefore, to embed the LOCAL variables in a code block and pass it to the
*:start()* method. This is done in the following code which shows the
modifications that allow the DbStdDev() function to be executed in a thread.
Note the lines #6 and #36 when you read the code:

```
01: PROCEDURE Main
02:    LOCAL nStdDev, nTotal, nCount, bFor, bAssign, oThread
03:
04:    bFor            := {|| Month(FIELD->SELLDATE) < 4 }
05:
06:    bAssign         := {|n1,n2| nTotal:=n1, nCount:=n2 }
07:
08:    oThread         := Thread():new()
09:    oThread:atStart := {|| DbUseArea(,,"Cars") }
10:    oThread:atEnd   := {|| DbCloseArea() }
11:
12:    oThread:start( "DbStdDev", "SELLPRICE", bFor, bAssign )
13:    oThread:synchronize(0)
14:
15:    nStdDev         := oThread:result
16:
17:    ? "# of cars sold:", nCount
18:    ? "Gross income  :", nTotal
19:    ? "Average price :", nTotal / nCount
20:    ? "Std. deviation:", nStdDev
21: RETURN
22:
23:
24: FUNCTION DbStdDev( cFieldName, bFor, bAsgn )
25:    LOCAL nPos := Fieldpos( cFieldName )
26:    LOCAL nSqr := 0
27:    LOCAL nSum := 0
28:    LOCAL nCnt := 0
29:
30:    DbEval( {|n| n := FieldGet( nPos ), ;
31:                 nSum += n            , ;
32:                 nSqr += n ^ 2        , ;
33:                 nCnt ++              ;
34:            }, bFor                     )
35:
36:    Eval( bAsgn, nSum, nCnt )
37:
38: RETURN Sqrt( ( (nCnt*nSqr) - (nSum^2) ) / ;
39:                (nCnt * (nCnt-1) ) )
```
**
The code demonstrates an elegant solution to work around the shortcoming of
the reference operator when a function is to run in a thread. The programming
technique of embedding LOCAL variables in a code block can be used whenever
LOCALs must be accessible outside the function where they are declared.
By embedding the two LOCALs *nTotal* and *nCount* in line
#6, they remain accessible **inside** the code block, and the values
computed in DbStdDev() are assigned to the variables in line #36 where the
code block is evaluated and receives the computed data as parameters.

Function DbStdDev() is very useful for statistical analysis since it
computes three key figures (total count, total sum, standard deviation) that
can be used to derive other key figures easily, like average or percentage,
for example. During significant "number crunching" -which can be
very time consuming- the user can do other things while the thread is
running. As a matter of fact, you could insert whatever code you like between
line #12 and #13 where the new thread is started and synchronized with the
current thread. Note also line #15: the return value of DbStdDev() is obtained
from the Thread object. It stores the return value of the function
executed in the thread in its instance variable *:result*.

---

#### About threads and event loops
After we have seen how easy it is to calculate extensive statistics
in a separate thread, or asynchronously, we have to look at ways how
to present the results in a better way. Up to now, the examples
have used the Qout() function (? command) to display the results which
is not appropriate in a pure GUI application. When we choose an XbpDialog
object as the application window, computed results are easily displayed using
XbpStatic objects. Let us assume that a user can enter data in an XbpDialog
window while a thread computes the statistic. When the thread is done, an
additional window pops up and displays the result. That means, there is more
than one thread and more than one window, or Xbase Part, involved.

If you plan to use Xbase Parts in more than one thread, there are two rules
you have to keep in mind:

1.

Each thread that creates Xbase Parts must run an event loop.

2.

Xbase Parts receive events only in the thread that has created them.

Both rules are equally important when you design your programs to use
multiple windows **and** multiple threads. If you don't comply with these
rules, your application will not work. It will rather appear to you that
some parts of your program work while others "hang", or don't do anything
at all. However, there are two approaches you could follow: A) one thread
computes the statistic and displays the result, or B) one thread displays
all windows, another computes the statistic.

You can find working examples for both approaches at the end of this section.
We will focus on the differences in program logic rather than discussing the
entire code (most of it is required for the user interface which is not covered
in this chapter).

**One window per thread**

The first approach is programmed in MAIN1.PRG where the Main procedure
creates the application window and a thread is started via a pushbutton.
The thread calculates the statistic and displays the results in a window
when the database is entirely scanned. The following diagram illustrates
the program flow.

**Note:** Thread B stands for any number of threads
that can be started from Thread A.

Thread A (the Main() procedure) opens a database, creates the application
window and runs an event loop. When a pushbutton is clicked,
thread B is started via the *:activate* code block (not indicated in
the diagram). The new thread opens a database, computes a statistic, creates
a window and runs an event loop. Thus, we have (at least) two event loops
running parallel. The first addresses events to the window created in
thread A and the second loop sends events to the window of thread B. Thread B
ends when its event loop is exited, i.e. when the second window is
closed. The program is terminated when the application window
is closed because this exits the event loop in thread A and ends
the Main() procedure.

**Multiple windows in one thread**

Opening multiple windows in one thread is a common situation and you have
most likely done this already. However, we have to deal now with the
situation that we do not know how long the calculation of the statistic
will take. That means, we have to detect when the thread ends and
only then should a new window pop up to display the results. We cannot
create the new window in thread B because it would not receive events
(remember rule #1).

In the example program MAIN2.PRG this problem is solved elegantly. Have a
look at the next diagram, which shows the program
flow of MAIN2.PRG (by the way, it does the same as MAIN1.PRG but uses a
different programming technique):

The entire screen output is confined to thread A while thread B executes
the invisible part of the program. As in the previous example, the new
thread is started via *:activate* code block of a pushbutton. The thread
does its "number crunching" task and posts a user-defined event to thread A,
just before it ends. Well, to be exact, the event is not
posted to thread A but to a window created in thread A: the application
window. Let us see first how this looks in the code and discuss the
implications afterwards (only the relevant parts are shown below):

```
01:   /*
02:    * Code running in thread A
03:    */
04:
05:    #define xbeUser_Eval     xbeP_User + 1
06:
07:    SetAppWindow( oDlg )
08:
09:    DO WHILE .T.
10:       nEvent := AppEvent( @mp1, @mp2, @oXbp )
11:       IF nEvent == xbeUser_Eval
12:          Eval( mp1 )
13:       ELSE
14:          oXbp:handleEvent( nEvent, mp1, mp2 )
15:       ENDIF
16:    ENDDO
17:
18:
19:   /*
20:    * Code executed at the end of thread B
21:    */
22:    bUser := {|| ResultWindow( <...> ) }
23:
24:    oThread:atEnd := ;
25:     {|| DbCloseArea() , ;
26:         PostAppEvent( xbeUser_Eval, bUser,, SetAppWindow() ) }
```
At first we define a new event constant in line #5 as a precondition for
the program logic. This user-defined event constant must use xbeP_User as
offset, otherwise it might interfere with events created by Xbase++. The
application window is made accessible for all threads in line #7 where it
is passed to SetAppWindow(). Note that *oDlg* stands for an XbpDialog
window created in thread A before the program enters the event loop in
lines #9 to #16. This loop runs until the program ends.

Now, what happens when thread B is done with the calculation? The code
to be executed at thread B's end is defined as code block that is assigned
to the *:atEnd* instance variable so that it is executed automatically.
Within the code block in line #26, the database is closed and the
user-defined event constant is posted to SetAppWindow(). The PostAppEvent()
function receives as second parameter the code block defined in line #22.
It calls a function which creates the window displaying the results of the
statistic. Because SetAppWindow() returns a window created in thread A,
the event is retrieved from the event queue of thread A in line #10 and
the code block *bUser* arrives in the first message parameter *mp1*
of the AppEvent() function. This again closes the circle: the code block
is evaluated in line #12 which causes the result window to be created in
thread A and to receive events in thread A's event loop.

User-defined events provide a very powerful programming technique. They can
be used to control a single-threaded application but they show their real
strength in a multi-threaded program. When you know which thread an
Xbase Part was created in, you can post events along with arbitrary values
across thread boundaries, just by using a particular Xbase Part as addressee
of the event (remember rule #2 stated at the beginning of this section).

Here you find two samples that implement the different approaches discussed
in this chapter. First you find source code that is common to both samples.
Then you find those pieces of code where the approaches differ.

Source Code common to both samples:

```
//////////////////////////////////////////////////////////////////////
//
//  Copyright:
//      Alaska Software, (c) 2011. All rights reserved.
//
//  Contents:
//      Build the application window for the sales statistic example
//
//////////////////////////////////////////////////////////////////////

#include "Gra.ch"
#include "Xbp.ch"
#include "Appevent.ch"
#include "Font.ch"
#include "Controls.ch"

FUNCTION CreateAppWindow
   LOCAL oDlg, oXbp, drawingArea, aEditControls := {}, oXbp1, oXbp2
   LOCAL aPos, aSize

   SET DEFAULT TO ..\..\source\samples\data\misc

   USE CARS.DBF

   aSize := {320,215}
   aPos  := CenterPos( aSize, AppDesktop():currentSize() )

   oDlg := XbpDialog():new( AppDesktop(), ,aPos ,aSize , , .F.)
   oDlg:border   := XBPDLG_DLGBORDER
   oDlg:maxButton:= .F.
   oDlg:taskList := .T.
   oDlg:title    := "Thread example (Cars)"
   oDlg:create()

   drawingArea := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oXbp1 := XbpStatic():new( drawingArea, , {8,40}, {160,136} )
   oXbp1:caption := "Car sold"
   oXbp1:clipSiblings := .T.
   oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp1:create()

   oXbp := XbpStatic():new( oXbp1, , {16,88}, {48,24} )
   oXbp:caption := "Producer:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpSLE():new( oXbp1, , {72,88}, {72,24} )
   oXbp:bufferLength := 15
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->PRODUCER ), CARS->PRODUCER := x ) }
   oXbp:create():setData()
   oXbp:setName( SLE_PRODUCER )
   AAdd ( aEditControls, oXbp )

   oXbp := XbpStatic():new( oXbp1, , {16,48}, {48,24} )
   oXbp:caption := "Make:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpSLE():new( oXbp1, , {72,48}, {72,24} )
   oXbp:bufferLength := 15
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->MAKE ), CARS->MAKE := x ) }
   oXbp:create():setData()
   oXbp:setName( SLE_MAKE )
   AAdd ( aEditControls, oXbp )

   oXbp := XbpStatic():new( oXbp1, , {16,16}, {48,24} )
   oXbp:caption := "Color:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpSLE():new( oXbp1, , {72,16}, {72,24} )
   oXbp:bufferLength := 15
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->COLOR ), CARS->COLOR := x ) }
   oXbp:create():setData()
   oXbp:setName( SLE_COLOR )
   AAdd ( aEditControls, oXbp )

   oXbp2 := XbpStatic():new( drawingArea, , {176,40}, {120,136} )
   oXbp2:caption := "Sales"
   oXbp2:clipSiblings := .T.
   oXbp2:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp2:create()

   oXbp := XbpPushButton():new( oXbp2, , {16,88}, {96,24} )
   oXbp:caption := "Run Statistic"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:setName( PSHBTN_START )

   oXbp := XbpCheckbox():new( oXbp2, , {16,48}, {96,24} )
   oXbp:caption := "Include MAKE"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:setName( CHKBOX_MAKE )

   oXbp := XbpCheckbox():new( oXbp2, , {16,16}, {96,24} )
   oXbp:caption := "Include COLOR"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:setName( CHKBOX_COLOR )

   oXbp := XbpPushButton():new( drawingArea, , {8,8}, {72,24} )
   oXbp:caption := "Previous"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| DoSkip( -1, aEditControls ) }
   oXbp:setName( PSHBTN_PREV )

   oXbp := XbpPushButton():new( drawingArea, , {96,8}, {72,24} )
   oXbp:caption := "Next"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| DoSkip( 1, aEditControls ) }
   oXbp:setName( PSHBTN_NEXT )

   oXbp := XbpPushButton():new( drawingArea, , {224,8}, {72,24} )
   oXbp:caption := "Ok"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| DoSkip( 0, aEditControls ), PostAppEvent( xbeP_Close,,, oDlg ) }

   oDlg:show()

   SetAppWindow( oDlg )
RETURN oDlg

PROCEDURE DoSkip( nSkip, aEditControls )

   IF RLock()
      AEval( aEditControls, {|o| o:getData() } )
      DbSkip( nSkip )
      AEval( aEditControls, {|o| o:setData() } )
      DbUnlock()
   ENDIF

RETURN

FUNCTION CenterPos( aSize, aRefSize )
RETURN { Int( (aRefSize[1] - aSize[1]) / 2 ) ;
       , Int( (aRefSize[2] - aSize[2]) / 2 ) }

FUNCTION ResultWindow( cProducer, cMake , cColor, ;
                       nTotal   , nCount, nStdDev )

   LOCAL oDlg, oXbp, drawingArea
   LOCAL aPos, aSize, aPresParam := { { XBP_PP_FGCLR, GRA_CLR_BLUE } }

   aSize   := {247,169}
   aPos    := SetAppWindow():currentPos()
   aPos[1] += SetAppWindow():currentSize()[1] + 5

   oDlg := XbpDialog():new( AppDesktop(), , aPos, aSize, , .F.)
   oDlg:taskList := .F.
   oDlg:border   := XBPDLG_DLGBORDER
   oDlg:title    := "Sales Statistic"
   oDlg:create()

   drawingArea := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oXbp := XbpStatic():new( drawingArea, , {8,8}, {224,128} )
   oXbp:clipSiblings := .T.
   oXbp:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp:caption := cProducer

   IF ! Empty( cMake )
      oXbp:caption += ", " + cMake
   ENDIF

   IF ! Empty( cColor )
      oXbp:caption += ", " + cColor
   ENDIF
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {40,88}, {80,24} )
   oXbp:caption := "# of cars sold:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {40,64}, {80,24} )
   oXbp:caption := "Gross income:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {40,40}, {80,24} )
   oXbp:caption := "Average price:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {40,16}, {80,24} )
   oXbp:caption := "Std. deviation:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {128,88}, {72,24}, aPresParam )
   oXbp:caption := LTrim( Str( nCount, 6, 2 ) )
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {128,64}, {72,24}, aPresParam )
   oXbp:caption := LTrim( Str( nTotal, 12, 2 ) )
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {128,40}, {72,24}, aPresParam )
   oXbp:caption := IIf( nCount == 0, "0.00", LTrim( Str( nTotal/nCount, 12, 2 ) ) )
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( drawingArea, , {128,16}, {72,24}, aPresParam )
   oXbp:caption := LTrim( Str( nStdDev, 12, 2 ) )
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oDlg:show()

RETURN oDlg

FUNCTION DbStdDev( cFieldName, bFor, bAsgn )
   LOCAL nPos := Fieldpos( cFieldName )
   LOCAL nSqr := 0
   LOCAL nSum := 0
   LOCAL nCnt := 0

   DbEval( {|n| n := FieldGet( nPos ), ;
                nSum += n            , ;
                nSqr += n ^ 2        , ;
                nCnt ++                ;
           }, bFor                     )

   Eval( bAsgn, nSum, nCnt )

   IF nCnt < 2
      RETURN 0
   ENDIF

RETURN Sqrt( ( (nCnt*nSqr) - (nSum^2) ) / ;
               (nCnt * (nCnt-1) ) )
```
Sample that displays the result window in a new thread:

```
//////////////////////////////////////////////////////////////////////
//
//  Copyright:
//      Alaska Software, (c) 2011. All rights reserved.
//
//  Contents:
//      Example program for calculating a sales statistic and
//      displaying the result window in the new thread
//
//////////////////////////////////////////////////////////////////////

#include "Appevent.ch"
#include "Controls.ch"

PROCEDURE AppSys
RETURN

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp

   CreateAppWindow()
   SetAppFocus( SetAppWindow():childFromName( PSHBTN_NEXT ) )

   oXbp := SetAppWindow():childFromName( PSHBTN_START )
   oXbp:activate := {|| OneWindowPerThread() }

   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO
RETURN

PROCEDURE OneWindowPerThread
   LOCAL oThread := Thread():new()

   oThread:atStart := {|| DbUseArea(,,"Cars" ) }
   oThread:atEnd   := {|| DbCloseArea() }
   oThread:start( "SalesStatistic" )
RETURN

PROCEDURE SalesStatistic
   LOCAL nEvent, mp1, mp2, oXbp
   LOCAL cBlock, nStdDev, nTotal, nCount, bFor, bAssign
   LOCAL oDlg      := SetAppWindow()
   LOCAL cProducer := oDlg:childFromName( SLE_PRODUCER ):editBuffer()
   LOCAL cMake     := oDlg:childFromName( SLE_MAKE     ):editBuffer()
   LOCAL cColor    := oDlg:childFromName( SLE_COLOR    ):editBuffer()

   cProducer  := Trim( cProducer )
   cBlock     := "{|| Upper(FIELD->Producer)='" + Upper(cProducer) + "'"

   IF oDlg:childFromName( CHKBOX_MAKE ):getData()
      cMake   := Trim( cMake )
      cBlock  += " .AND. Upper(FIELD->MAKE)='" + Upper(cMake) + "'"
   ELSE
      cMake   := ""
   ENDIF

   IF oDlg:childFromName( CHKBOX_COLOR ):getData()
      cColor  := Trim( cColor )
      cBlock  += " .AND. Upper(FIELD->COLOR)='" + Upper(cColor) + "'"
   ELSE
      cColor  := ""
   ENDIF

   bFor       := &( cBlock + "}" )
   bAssign    := {|n1,n2| nTotal:=n1, nCount:=n2 }

   nStdDev    := DbStdDev( "SELLPRICE", bFor, bAssign )

   oDlg       := ResultWindow( cProducer, cMake , cColor, ;
                               nTotal   , nCount, nStdDev )

   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO

   oDlg:destroy()
RETURN
```
Sample that displays the result in the main thread:

```
//////////////////////////////////////////////////////////////////////
//
//  Copyright:
//      Alaska Software, (c) 2011. All rights reserved.
//
//  Contents:
//      Example program for calculating a sales statistic and
//      displaying multiple result windows in the main thread.
//
//////////////////////////////////////////////////////////////////////

#include "Appevent.ch"
#include "Controls.ch"

#define  xbeUser_Eval    xbeP_User + 1

PROCEDURE AppSys
RETURN

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp

   oXbp          := CreateAppWindow()
   oXbp:close    := {|| AppQuit() }

   SetAppFocus( oXbp:childFromName( PSHBTN_NEXT ) )

   oXbp          := oXbp:childFromName( PSHBTN_START )
   oXbp:activate := {|| MultipleWindowsPerThread() }

   DO WHILE .T.
      nEvent := AppEvent( @mp1, @mp2, @oXbp )

      IF nEvent == xbeUser_Eval
         Eval( mp1 )
      ELSE
         oXbp:handleEvent( nEvent, mp1, mp2 )
      ENDIF
   ENDDO
RETURN

PROCEDURE AppQuit
   CLOSE ALL
   QUIT
RETURN

PROCEDURE MultipleWindowsPerThread
   LOCAL cBlock, nTotal, nCount, bFor, bAssign, lExit, bUser
   LOCAL oThread   := Thread():new()
   LOCAL oDlg      := SetAppWindow()
   LOCAL cProducer := oDlg:childFromName( SLE_PRODUCER ):editBuffer()
   LOCAL cMake     := oDlg:childFromName( SLE_MAKE     ):editBuffer()
   LOCAL cColor    := oDlg:childFromName( SLE_COLOR    ):editBuffer()

   cProducer  := Trim( cProducer )
   cBlock     := "{|| Upper(FIELD->Producer)='" + Upper(cProducer) + "'"

   IF oDlg:childFromName( CHKBOX_MAKE ):getData()
      cMake   := Trim( cMake )
      cBlock  += " .AND. Upper(FIELD->MAKE)='" + Upper(cMake) + "'"
   ELSE
      cMake   := ""
   ENDIF

   IF oDlg:childFromName( CHKBOX_COLOR ):getData()
      cColor  := Trim( cColor )
      cBlock  += " .AND. Upper(FIELD->COLOR)='" + Upper(cColor) + "'"
   ELSE
      cColor  := ""
   ENDIF

   bFor       := &( cBlock + "}" )
   bAssign    := {|n1,n2| nTotal:=n1, nCount:=n2 }
   bUser      := {|| SalesStatistic( cProducer, cMake , cColor, ;
                                     nTotal   , nCount, oThread:result ) }

   oThread:atStart := {|| DbUseArea(,,"Cars" ) }

   oThread:atEnd   := {|| DbCloseArea(), ;
                          PostAppEvent( xbeUser_Eval, bUser,, SetAppWindow() ) }

   oThread:start( "DbStdDev", "SELLPRICE", bFor, bAssign )
RETURN

PROCEDURE SalesStatistic( cProducer, cMake , cColor, ;
                          nTotal   , nCount, nStdDev )

   oDlg       := ResultWindow( cProducer, cMake , cColor, ;
                               nTotal   , nCount, nStdDev )

   oDlg:close := {|mp1,mp2,obj| obj:destroy() }
RETURN
```

---

#### Incremental search in browses
The programming technique of using two event loops in two threads allows
for an easy implementation of a generic incremental search routine for
a browser. All we need to do is to combine the various features
of Xbase++ and "play the multi-threading piano" using a database, an
XbpBrowse object and an XbpSLE object as the key components. The database
is opened in two threads, the XbpBrowse displays the records in thread A,
and the XbpSLE receives user input that is searched for in the
database in thread B. To be independent of an index, we use the DbLocate()
and DbContiue() functions for searching. If a value is found in thread B,
an event is posted to thread A in order to reposition the record pointer
and refresh the browser. That's about all we have to implement and the
following diagram illustrates the tasks of the two threads:

The whole secret of the incremental search routine lies in the fact that
two record pointers exist for the same database file. One record pointer
is moved by the browser in thread A for displaying the records, and the
other is moved in thread B when input data is searched for. The latter
takes place each time a letter is typed into the XbpSLE's edit buffer.
When a matching record is found, the record pointer in thread A is
synchronized with the record pointer in thread B and the browse display
is refreshed. Now, let us look at the relevant lines of code:

```
01: #define xbeUser_Eval   xbeP_User + 1
02:
03: PROCEDURE Main
04:    LOCAL nEvent, mp1, mp2, oXbp, oThread
05:    LOCAL oDlg, drawingArea, oFrame1, oFrame2, oBrowse
06:
07:    USE Cars
08:
09:    oDlg            := XbpDialog():new( AppDesktop()):create()
10:    drawingArea     := oDlg:drawingArea
11:    oFrame1         := XbpStatic():new( drawingArea ):create()
12:    oFrame2         := XbpStatic():new( drawingArea ):create()
13:
14:    oBrowse         := CreateBrowser( oFrame1 )
15:
16:    oThread         := Thread():new()
17:    oThread:start( ;
18:          {|| XbpSLE():new( oFrame2, , {100,4}, {128,24} ) } )
19:    oThread:synchronize(0)
10:
21:    oXbp            := oThread:result
22:    oXbp:keyboard   := ;
23:        {|nKey,mp2,obj| IncrementalSearch( nKey, obj, oBrowse ) }
24:    oXbp:create()
25:
26:    oThread:start( "RunEventLoop", DbInfo( DBO_FILENAME ) )
27:
28:    oDlg:show()
29:    oBrowse:show()
30:    SetAppFocus( oXbp )
31:
32:    nEvent := xbe_None
33:    DO WHILE nEvent <> xbeP_Close
34:       nEvent := AppEvent( @mp1, @mp2, @oXbp )
35:
36:       IF nEvent == xbeUser_Eval
37:          Eval( mp1, oXbp )
38:       ELSE
39:          oXbp:handleEvent( nEvent, mp1, mp2 )
40:       ENDIF
41:    ENDDO
42: RETURN
```
Procedure Main begins with the creation of an XbpDialog window that contains
the XbpSLE and the browser (line #9-14). However, the code above is
abbreviated -the configuration variables are omitted- so that we can
concentrate on the important parts for the program logic. These are
line #1 with the user-defined
event constant, line #23 defining the code block for keyboard events
addressed to the XbpSLE, and the lines #16-26 which create the second
thread and start it. Note that the thread is started twice: in line #17,
a code block is passed to the *:start()* method and executed in the
thread. This way, the XbpSLE object is instantiated in
the thread and that is how we effectively make sure that the SLE receives
events in the second thread. The additional event loop is then started
in line #26 after calling the *:synchronize()* method. This assures
that the thread has ended and is ready to run the second event loop
programmed in procedure *RunEventLoop()*:

```
43: PROCEDURE RunEventLoop( cDbfFile )
44:    LOCAL nEvent, mp1, mp2, oXbp
45:
46:    USE (cDbfFile)
47:
48:    nEvent := xbe_None
49:    DO WHILE nEvent <> xbeP_Close
50:       nEvent := AppEvent( @mp1, @mp2, @oXbp )
51:       oXbp:handleEvent( nEvent, mp1, mp2 )
52:    ENDDO
53:
54:    USE
55: RETURN
```
This procedure basically runs an event loop so that the XbpSLE receives
events in the second thread. The database to search values in is opened
before the loop starts and closed when it is exited. Note that a workarea
is not selected! This means that the USE commands in procedure Main
(line #7) and in line #46 both open the database in workarea #1. However,
since USE is executed in two different threads, the database is opened
in two different work spaces and is open two times when both event loops
start in line #33 and #49.

The program is then controlled by the user, and the routine that effectively
performs the incremental search is called via the *:keyBoard* code block
defined in line #23. Each time a key is pressed, the current value of the
XbpSLE's edit buffer is searched. For simplicity, only field variables of
the Character data type are accepted in the search routine:

```
56: PROCEDURE IncrementalSearch( nKey, oSle, oBrowse )
57:    LOCAL cValue  := Upper( AllTrim( oSle:editBuffer() ) )
58:    LOCAL oColumn := oBrowse:getColumn( oBrowse:colPos )
59:    LOCAL cField  := oColumn:cargo[1]
60:    LOCAL cType   := oColumn:cargo[2]
61:    LOCAL cSearch := '{|| Upper( Left(%1,%2) )=="%3" }'
62:    LOCAL nRecno, bGoto
63:
64:    IF cType <> "C" .OR. Empty( cValue )
65:       PostAppEvent( xbeP_Keyboard, nKey, NIL, oBrowse )
66:       RETURN
67:    ENDIF
68:
69:    IF nKey == xbeK_RETURN
70:       DbContinue()
71:    ELSE
72:       cSearch := StrTran( cSearch, "%1", cField )
73:       cSearch := StrTran( cSearch, "%2", LTrim(Str(Len(cValue))))
74:       cSearch := StrTran( cSearch, "%3", cValue )
75:       DbLocate( &(cSearch) )
76:    ENDIF
77:
78:    IF Found()
79:       nRecno := Recno()
80:       bGoto  := {|o| DbGoto(nRecno), o:refreshAll() }
81:       PostAppEvent( xbeUser_Eval, bGoto, NIL, oBrowse )
82:    ELSE
83:       Tone(1000)
84:    ENDIF
85: RETURN
```
Information about the database field to be used in the search is stored
in the *:cargo* slot of the column objects displayed by the browser.
This information is obtained via the XbpBrowse object (line #58) that is
passed as a parameter to *IncrementelSearch()* by the *:keyboard*
code block defined in line #23. If the current column does not display
a character field or if the edit buffer of the SLE is empty, the keystroke
received by the SLE in the second thread is posted to the XbpBrowse object
(#line 65) so that keys, like Page Up/Down, for example, are processed by
the browser in the main thread. This way, database navigation occurs in
the browser while the SLE has input focus.

The search expression is initially defined as a character string (line #61)
that is compiled to a code block (line #75) after the placeholders for
values in the expression are replaced with the StrTran() function. The first
search is then initiated by the DbLocate() function, while subsequent lookups
of the same value are performed when the user presses the Return key (#line 70).

If the value from the SLE's edit buffer is found, the record pointer of
the database in the main thread is synchronized with the database in the
second thread. This is accomplished by the code in the lines #79-81 which
form the key logic of the incremental search. The code block in line #80
calls the DbGoto() function and refreshes the browse display. It is posted
to the browser (line #81) along with the user-defined event constant. Since
the browse object is created in the main thread, the code block is retrieved
from the event loop of this thread (AppEvent() in line #34) and exeuted in
line #37. This, again, causes the DbGoto() function to be executed in the
work space of the main thread. As a result, the record pointer in thread #1
is positioned to the record found in thread #2. Note that the variable *nRecno*
passed to the DbGoto() function is embedded in the code block. The code block
can be viewed as a vessel for transporting a LOCAL variable declared in the
second thread to the main thread. That way, the record pointers in both
threads are finally synchronized.

The following sample aggregates the different pieces of code discussed
in this chapter:

```
//////////////////////////////////////////////////////////////////////
//
//    Example program for a multi-threaded incremental search
//    in a browser.
//
//////////////////////////////////////////////////////////////////////
#pragma Library( "XppUI2.lib" )

#include "Appevent.ch"
#include "Gra.ch"
#include "Font.ch"
#include "Dmlb.ch"
#include "Xbp.ch"

#define xbeUser_Eval   xbeP_User + 1

PROCEDURE AppSys
RETURN

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp, oThread
   LOCAL oDlg, drawingArea, oFrame1, oFrame2, oBrowse

   SET DEFAULT TO ..\..\source\samples\data\misc
   USE Cars

   oDlg            := XbpDialog():new( AppDesktop(), , {50,100},     ;
                                       {465,352}, , .F.)
   oDlg:taskList   := .T.
   oDlg:maxButton  := .F.
   oDlg:border     := XBPDLG_DLGBORDER
   oDlg:title      := "Incremental Search Example"
   oDlg:create()
   SetAppWindow( oDlg )

   drawingArea     := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oFrame1         := XbpStatic():new( drawingArea, ,{0,0},{456,292})
   oFrame1:type    := XBPSTATIC_TYPE_RAISEDRECT
   oFrame1:create()

   oFrame2         := XbpStatic():new( drawingArea, ,{0,292},{456,32})
   oFrame2:type    := XBPSTATIC_TYPE_RAISEDBOX
   oFrame2:create()

   oBrowse         := CreateBrowser( oFrame1 )

   oXbp            := XbpStatic():new( oFrame2, , {4,4}, {80,24} )
   oXbp:caption    := "Search String:"
   oXbp:options    := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oThread         := Thread():new()

   oThread:start( {|| XbpSLE():new( oFrame2, , {100,4}, {128,24} ) } )
   oThread:synchronize(0)

   oXbp            := oThread:result
   oXbp:keyboard   := {|nKey,mp2,obj| IncrementalSearch( nKey, obj,  ;
                                                         oBrowse ) }

   oXbp:create()
   oThread:start( "RunEventLoop", DbInfo( DBO_FILENAME ) )

   oDlg:show()
   oBrowse:show()
   SetAppFocus( oXbp )

   nEvent := xbe_None
   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )

      IF nEvent == xbeUser_Eval
         Eval( mp1, oXbp )
      ELSE
         oXbp:handleEvent( nEvent, mp1, mp2 )
      ENDIF
   ENDDO
RETURN

FUNCTION CreateBrowser( oParent )
   LOCAL oBrowse, oColumn, i, imax, aStruct, bFieldBlock
   LOCAL aPos  := {1,1}
   LOCAL aSize := oParent:currentSize()

   aSize[1] -=2
   aSize[2] -=2

   oBrowse               := XbpBrowse():new( oParent,, aPos, aSize )
   oBrowse:create()
   oBrowse:skipBlock     := {|n| DbSkipper(n) }
   oBrowse:goTopBlock    := {| | DbGoTop()    }
   oBrowse:goBottomBlock := {| | DbGoBottom() }
   oBrowse:phyPosBlock   := {| | Recno()      }

   oBrowse:posBlock      := {| | OrdKeyNo()   }
   oBrowse:lastPosBlock  := {| | LastRec()    }
   oBrowse:firstPosBlock := {| | 1            }

   imax    := FCount()
   aStruct := DbStruct()
   FOR i:=1 TO imax
      IF .NOT. aStruct[i,2] $ "BMOVTXY"
         bFieldBlock := FieldBlock(aStruct[i,1])
         oColumn := oBrowse:addColumn( bFieldBlock, , aStruct[i,1] )
         oColumn:cargo := aStruct[i]
      ENDIF
   NEXT
RETURN oBrowse

/*
 * The following routines run in the second thread
 */

PROCEDURE RunEventLoop( cDbfFile )
   LOCAL nEvent, mp1, mp2, oXbp

   USE (cDbfFile)

   nEvent := xbe_None
   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO

   USE
RETURN

PROCEDURE IncrementalSearch( nKey, oSle, oBrowse )
   LOCAL cValue  := Upper( AllTrim( oSle:editBuffer() ) )
   LOCAL oColumn := oBrowse:getColumn( oBrowse:colPos )
   LOCAL cField  := oColumn:cargo[1]
   LOCAL cType   := oColumn:cargo[2]
   LOCAL cSearch := '{||Upper(Left(%1,%2))=="%3"}'
   LOCAL nRecno, bGoto

   IF cType <> "C" .OR. Empty( cValue )
      PostAppEvent( xbeP_Keyboard, nKey, NIL, oBrowse )
      RETURN
   ENDIF

   IF nKey == xbeK_RETURN
      DbContinue()
   ELSE
      cSearch := StrTran( cSearch, "%1", cField )
      cSearch := StrTran( cSearch, "%2", LTrim( Str(Len(cValue)) ) )
      cSearch := StrTran( cSearch, "%3", cValue )
      DbLocate( &(cSearch) )
   ENDIF

   IF Found()
      nRecno := Recno()
      bGoto  := {|o| DbGoto(nRecno), o:refreshAll() }
      PostAppEvent( xbeUser_Eval, bGoto, NIL, oBrowse )
   ELSE
      Tone(1000)
   ENDIF
RETURN
```

---

#### A database watchdog
There is an intrinsic problem in multi-user database programming arising
from the fact that two users may run the same program on two
computers at the same time. Each instance of the program may use the
same database file and both users may edit data of the same record
simultaneously. The user who saves changed data first will loose
edited data since it will be overwritten when the second user stores
changed data to the same record. This is commonly termed as "lost update
situation" (data updated by the first user is lost) and there are a
variety of strategies to deal with this problem.

The Xbase++ DBFDBE, for example, can be configured via DbeInfo(DBFDBE_LOCKMODE)
to raise a runtime error before data is written to a record when a lost
update occurs. This is a legitimate way of handling lost updates. However,
we will look at another solution and use a thread that warns a user about
a lost update while data is edited. Literally spoken, a thread is used as a
kind of "watchdog" that "barks" when something is changed in the current
record by another program running somewhere else in a network.

Since data can exist not only in a database file but also in the memory
of multiple computers, the task of the "watchdog" thread is to monitor data
stored in a database file and compare it with data loaded into the memory
of the computer which runs the program:

This diagram visualizes the programming problem to be solved: Thread A uses
a database and allows for editing, saving and navigating records, while
thread B compares data in memory with file data and displays a message if
there is a mismatch. A mismatch can occur when data is saved to the file
by another program while a record is edited and data is held in memory.

We are going to solve this problem using the same approach as in the
"incremental search" example discussed in the previous section. By opening
the same database file in two threads and synchronizing both record pointers,
we take advantage of the Xbase++ work spaces. However, since all Xbase Parts
for editing field values are displayed in thread A we cannot run an
event loop in thread B and intercept events. Instead, we use a feature of
the Xbase++ DatabaseEngine: notifications. When a database is open, objects
can be registered in the corresponding work area which are notified
when the record pointer changes. All we need to make sure of is that the
object has a method named *:notify()* because this method is called by
a DatabaseEngine for registered objects. This means that
we have to build a user-defined thread class and implement the record
pointer synchronization using notifications instead of events.

Before we look at the DbWatchDog class implementation let us first see
a usage example of that class:

```
042: PROCEDURE Main
043:    LOCAL nEvent, mp1, mp2, oXbp, oDlg, nHSem, lSemOwner
044:
045:     nHSem := FCreate( "SampleSemaphore.sem" )
046:     lSemOwner := .NOT. (nHSem==F_ERROR)
047:
048:    SET DEFAULT TO ..\..\source\samples\data\misc
049:    USE Customer
050:
051:    oDlg := FrontEnd( lSemOwner )
052:    oDlg:show()
053:    SetAppWindow( oDlg )
054:
055:    mp1 := mp2 := oXbp := NIL
056:    nEvent := xbe_None
057:    DO WHILE nEvent <> xbeP_Close
058:
059:       nEvent := AppEvent( @mp1, @mp2, @oXbp )
060:
061:       IF     nEvent==WD_RECORD_UPDATED
062:          MsgBox( "The current record was changed by" +Chr(13)+       ;
063:                  "another process or client station!",               ;
064:                  SetAppWindow():Title )
065:       ELSE
066:          oXbp:handleEvent( nEvent, mp1, mp2 )
067:       ENDIF
068:
069:    ENDDO
070:
071:    CLOSE
072:
073:    oDlg:destroy()
074:
075:    FClose( nHSem )
076: RETURN
```
After startup the example program is creating a simple filesemaphore with 
the function *FCreate()* (line #45). The local variable *lSemOwner* is used
as flag whether the file could be created and then passed to the function
*FrontEnd()*. Depending on whether the first instance of the process is
running or not the user interface is adapted regarding its title and position.

Beginning from line #57 the program implements an event loop that is 
continiously fetching the next event in the event queue (line #59) and forwards
that event to the corresponding Xbase Part (line #66). As we will see lateron a
seperate thread is continiously comparing a record of the database Customer
with the field values stored in memory. When this thread is detecting a mismatch
(the record was modified from another thread or process on the same computer 
or any other computer in the network) a user defined event
is posted to the application window. In line #57 and line #59 those events are
handled and a message box is displayed.

As the additional thread is continiously comparing the database record with
the values available in memory, it is important that when fetching the
field values no data is read from the database engines internal cache.
This is accomplished in the procedure DbeSys() by setting the lifetime of the
data component to zero in line #38. Any read operation is enforced to
fetch the field values from drive:

```
030: PROCEDURE DbeSys()
031:    IF ! DbeLoad( "DBFDBE" )
032:       MsgBox( "DBFDBE not loaded. Will exit now" )
033:       QUIT
034:    ENDIF
035:    DbeSetDefault( "DBFDBE" )
036:    // Any change in the workarea will be visible to different
037:    // thread immediatly
038:    DbeInfo( COMPONENT_DATA, DBFDBE_LIFETIME, 0 )
039: RETURN
```
```
079: FUNCTION FrontEnd( lFirstInstance )
080:    LOCAL oDlg, oXbp, drawingArea, aEditControls, oXbp1, aPos, cTitle
081:    LOCAL oWatchDog, nArea
082:
083:    aEditControls := {}
084:
085:    nArea := Select()
086:
087:    oWatchDog := DbWatchDog():new()
088:    oWatchDog:start()
089:
090:    IF lFirstInstance
091:      aPos := {104, 150}
092:      cTitle := "First instance"
093:    ELSE
094:      aPos := {350, 150}
095:      cTitle := "Second instance"
096:    ENDIF
097:
098:    oDlg := XbpDialog():new( AppDesktop(), , aPos,{230,160},, .F.)
099:    oDlg:taskList := .T.
100:    oDlg:title := cTitle
101:    oDlg:create()
102:
103:    drawingArea := oDlg:drawingArea
104:    drawingArea:setFontCompoundName( FONT_HELV_SMALL )
105:
106:    oXbp1 := XbpStatic():new( drawingArea, , {12,44}, {200,60} )
107:    oXbp1:caption := "Attributes"
108:    oXbp1:clipSiblings := .T.
109:    oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
110:    oXbp1:create()
111:
112:    oXbp := XbpStatic():new( oXbp1, , {16,4}, {60,20} )
113:    oXbp:caption := "Firstname:"
114:    oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
115:    oXbp:create()
116:
117:    oXbp := XbpStatic():new( oXbp1, , {16,24}, {60,20} )
118:    oXbp:caption := "Lastname:"
119:    oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
120:    oXbp:create()
121:
122:    oXbp := XbpSle():new( oXbp1, , {78, 4}, {116,20} )
123:    oXbp:tabStop := .T.
124:    oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( (nArea)->FIRSTNAME ),;
125:                                            (nArea)->FIRSTNAME := x ) }
126:    oXbp:create()
177:    AAdd ( aEditControls, oXbp )
128:
129:    oXbp := XbpSle():new( oXbp1, , {78,24}, {116,20} )
130:    oXbp:tabStop := .T.
131:    oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( (nArea)->LASTNAME ),;
132:                                            (nArea)->LASTNAME := x ) }
133:    oXbp:create()
134:    AAdd ( aEditControls, oXbp )
135:
136:
137:    oXbp := XbpPushButton():new( drawingArea, , {12,8}, {24,24} )
138:    oXbp:caption := "<"
139:    oXbp:clipSiblings := .T.
140:    oXbp:create()
141:    oXbp:activate := {|| (nArea)->( DoSkip( aEditControls, -1 ) ) }
142:
143:    oXbp := XbpPushButton():new( drawingArea, , {36,8}, {24,24} )
144:    oXbp:caption := ">"
145:    oXbp:clipSiblings := .T.
146:    oXbp:create()
147:    oXbp:activate := {|| (nArea)->( DoSkip( aEditControls, 1 ) ) }
148:
149:    oXbp := XbpPushButton():new( drawingArea, , {100,8}, {48,24} )
150:    oXbp:caption := "Commit"
151:    oXbp:clipSiblings := .T.
152:    oXbp:create()
153:    oXbp:activate := {|| (nArea)->( Write( aEditControls, oWatchDog ) ) }
154:
155:    // Set Initial values for the controls
156:    AEval( aEditControls, {|o| o:setData() } )
157:
158: RETURN oDlg
159:
160:
161: STATIC PROCEDURE DoSkip( aEditControls, nSkip )
162:    DbSkip( nSkip )
163:    AEval( aEditControls, {|o| o:setData() } )
164: RETURN
```
In the function *FrontEnd()* the user interface is created with an
XbpDialog object (line #98) whereby the position of the dialog on the desktop
and the dialog's title differ depending on whether the application is the
first instance of the process or not (line #90). Among other Xbase Parts used to
display statics and single line entry fields (from line #106 to #134) two
XbpPushButton in line #137 and line #134 navigate the record pointer (line #162) and
updating the user interface (line #163).
A third XbpPushButton (line #149) invokes the procedure Write() that performs an
an update of the database:

```
167: STATIC PROCEDURE Write( aEditControls, oWatchDog )
168:
169:    IF RLock()
170:
171:       IF .NOT. oWatchDog:beginUpdate()
172:          UNLOCK
173:          RETURN
174:       ENDIF
175:
176:       AEval( aEditControls, {|o| o:getData()} )
177:
178:       // Unlocking the record also commits
179:       UNLOCK
180:
181:       oWatchDog:endUpdate()
182:
183:    ELSE
184:       MsgBox( "Record is locked" )
185:    ENDIF
186:
187: RETURN
```
The function RLock() (line #169) guaranties that no other process is able to
modify the record. At this place the DbWatchDog object, which is created in line #87,
is informed about the update being in progress by calling the method *:beginUpdate*.
In case the method returns .F. (false) a lost update situation was detected and
a corresponding event is about to be processed by the message queue, thus
the function returns without updating the record.
When the record is written to the drive (line #179) or after the record pointer
is moved (line #162) the oWatchDog object's method *:notify()* is called that loads
the field values of the new record. Details about the method *:notify()* is
discussed later. The DbWatchDog's object *:endUpdate()* then is called to indicate
that the update has been accomplished.

According to the discussion in the
chapter The two sides of a Thread object
we can distinguish a client-side work area from a server-side work area.
The database in the client-side work area is opened in line #49 and used
by the XbpDialog, while the Customer database is opened a second time
in the server-side work area when the thread starts (its method *:atStart*
is executing). This two-sided view of the DbWatchDog class helps for understanding
its implementation:

```
195: CLASS DbWatchDog FROM Thread
196:    PROTECTED:
197:    VAR aData, nRecno, cFileName, lIsInUpdate
198:
199:    // server-side methods
200:    METHOD atStart, execute, atEnd, readRecord
201:
202:    EXPORTED:
203:
204:    VAR lMsgPending
205:
206:    METHOD init
207:
208:    // client-side methods
209:    METHOD register, notify, beginUpdate, endUpdate, stop
210:
211:    // client-side and server-side
212:    METHOD verifyUpToDate
213: ENDCLASS
```
```
235: METHOD DbWatchDog:init()
236:     SUPER:init()
237:     ::register()
238:     ::setPriority( PRIORITY_IDLE )
239:     ::lIsInUpdate := .F.
240:     ::lMsgPending := .F.
241: RETURN self
242:
243: //
244: // client-side methods
245: //
246:
247:
248: METHOD DbWatchDog:register
249:    ::aData     := Array( FCount() )
250:    ::cFileName := DbInfo( DBO_FILENAME )
251:
252:    DbRegisterClient( self )
253:    DbSkip( 0 )
254: RETURN self
```
When the DbWatchDog object is instantiated the method *:init()* is called (line #236)
from the superclass to create the operating system's thread that then is standing
by for executing code. Then the *:register()* method is
called in line #237 which provides the key logic of the DbWatchDog class by
registering the object in the current work area (line #252). Note that this work
area is the client-side work area used by the XbpDialog in the example
program. This means that the object receives notifications from this work 
area and that the server-side work area is not used until now, because
the thread is not started yet. Only the name of the database file open in
the client-side work area is obtained with the DbInfo() function.
The first notification is sent to the object due to the DbSkip(0) call
(line #253) and this causes the *:notify()* method to be invokded.
The priority of the thread then is set to lowest (line #238) so that the
thread runs only if no other thread of the process executes code.
Finally the flag *::lIsInUpdate* is initialize as indication 
whether to allocate and deallocate resources in the event that the thread is
shutting down (*:atEnd()*) or starting up (*:atStart()*).

The DbWatchDog provides the methods *:beginUpdate()* and *:endUpdate()*
to prepare for a record modification from the client side and for recovering
from such an update situation. From the DbWatchDog's perspective a client-side
update of the record means to stop the monitoring thread while the update
is in progress:

```
273: METHOD DbWatchDog:beginUpdate()
274:    LOCAL lUpdatePossible := .T.
275:
276:    ::lIsInUpdate := .T.
277:
278:    ::setInterval( NIL )
279:    ::synchronize( 0 )
280:
281:    DbSuspendNotifications()
282:    IF ::lMsgPending .OR. (.NOT. ::verifyUpToDate())
283:       lUpdatePossible := .F.
284:    ENDIF
285:    DbResumeNotifications()
286:
287:    IF .NOT. lUpdatePossible
288:      ::start()
289:    ENDIF
290:
291: RETURN lUpdatePossible
292:
293:
294: METHOD DbWatchDog:endUpdate()
295:    ::start()
296: RETURN self
```
Prior the thread is halted (line #278 and #279) the flag *:lIsInUpdate* is set
to .T. (true). This is an indication for the methods *:atEnd()* and *:atStart()*
not to free and allocate resources as they are reused after the thread is
again started in line #288 or line #295. The method *:beginUpdate()* is returning .T. (true)
only if no lost update situation is pending. Note that after returning from 
the method *:synchronize()* two conditions are met: The record that is
monitored by the watchdog thread is locked (line #169) and the watchdog thread does not execute
code. In case a lost update situation was already detected by the watchdog thread
the IVAR *:lMsgPending* evaluates to .T.. In the other case the method
*::verifyUpToDate()* is called to compare the record of the database with the field
values stored in hold in memory. As the method *:beginUpdate()* is called from
client-side and a *DbSkip()* is performed in *:verifyUpToDate()* the
notifications must be suspended (line #281). In case a lost-update situation is pending
the monitoring thread is again started in line #288. After the new values are written to the
database and committed (line #176 and 179) the DbWatchDog's method *:endUpdate()*
is called in line #181 and thus the monitoring thread is restarted in line #295.

The method *:notify()* stores the current position of the record pointer and
transfers the field values of the record to the *:aData* instance
variable (line #265):

```
257: METHOD DbWatchDog:notify( nEvent, mp1 )
258:    IF nEvent <> xbeDBO_Notify
259:      RETURN self
260:    ENDIF
261:
262:    DO CASE
263:    CASE mp1 == DBO_TABLE_UPDATE .OR. mp1 == DBO_MOVE_DONE
264:       ::nRecno := Recno()
265:       ::readRecord()
266:
267:    CASE mp1 == DBO_CLOSE_REQUEST
268:       ::stop()
269:
270:    ENDCASE
271: RETURN self
```
Whenever a field of the current record is changed, or when the record pointer
is moved, a DbWatchDog object is notified and reads the current record and field
values so that it always has the same data buffered as the XbpDialog in the
example program. When the database is closed, the object is notified
accordingly and calls its *:stop()* method (line #268), where it
removes itself from the notification list with DbDeRegisterClient() (line #300) and
voids the time interval of the thread so that it is not re-started.

```
299: METHOD DbWatchDog:stop()
300:    DbDeRegisterClient( self )
301:    ::setInterval( NIL )
302:    ::synchronize( 0 )
303: RETURN self
```
When the *:start()* method is called this invokes *:atStart()* at the
beginning of the thread:

```
310: METHOD DbWatchDog:atStart()
311:    IF .NOT. ::lIsInUpdate
312:       USE (::cFileName)
313:    ENDIF
314:    ::lIsInUpdate := .F.
315:    ::setInterval( 0 )
316: RETURN self
```
Since the thread is active in *:atStart()*, the client-side work area
is not visible and the database is opened a second time if permitted by the flag
::lIsInUpdate. In any
case the flag *:lIsInUpdate* is set to it's default value (line #311) so that the
method *:atEnd()* will release resources in case the thread is shutting down.
From line #312 on, the server-side work area is used and memory
data held in the *:aData* array can be compared with field data. This is done
in the *:execute()* method which is called continiously as the interval is
set to zero (line #315):

```
319: METHOD DbWatchDog:execute()
320:    ::lMsgPending := .F.
321:    IF .NOT. ::verifyUpToDate()
322:       ::lMsgPending := .T.
323:       PostAppEvent( WD_RECORD_UPDATED, , , SetAppWindow() )
324:       ::readRecord()
325:    ENDIF
326: RETURN self
```
When comparison of data fails in line #321 an event is sent to the application
window's message queue. The memory holding the record values then is updated
in line #324 to be ready for the next iteration of method *:execute()*.
It is important to understand that in case the thread is halted in the method
*:beginUpdate()* (line #278 and #279) and a message was just posted to the window's message
queue (line #323) then the IVAR ::lMsgPending evaluates to true (line #322). This is an
indication in *:beginUpdate()* that a lost update situation is pending
allthough *:verifyUpToDate()* evaluates to .T. (true) as the field values
holded in memory have been updated in line #324.

```
221: METHOD DbWatchDog:verifyUpToDate()
222:    LOCAL i, iMax
223:
224:    iMax := FCount()
225:    DbGoTo( ::nRecno )
226:
277:    FOR i:=1 TO imax
228:       IF .NOT. (::aData[i] == Fieldget(i))
229:          RETURN .F.
230:       ENDIF
231:    NEXT
232: RETURN .T.
```
When the data comparison fails in line #377, the FOR..NEXT loop does not
run to completion which indicates that a field value has changed. The key
for the comparison, however, is *:nRecno*. It holds the record pointer
of the client-side work area which is assigned in the *:notify()* method
(line #264). This means that the DbGoto() function (line #225)
positions the record pointer of the server-side work area to the same
record. Although both work areas have the same database file open, a
notification does not occur when DbGoto() is executed since the object is
not registered in the server-side work area.

The thread is terminated from the client in the methods *:beginUpdate()*
and *:stop()*. The method *:beginUpdate* is called prior the record
is updated, the method *:stop()* is called in line #268 within *:notify()*
when the client-side workarea is closed.
Depending on the flag *:lIsInUpdate* the server-side work area
is closed, just before the thread finnally ends executing code (line #336):

```
329: METHOD DbWatchDog:atEnd()
330:    IF .NOT. ::lIsInUpdate
331:       DbCloseAll()
332:       ::aData     := NIL
333:       ::cFileName := ""
334:       ::nRecno    := 0
335:    ENDIF
336: RETURN self
```
Although the DbWatchDog class is limited in this discussion to the
comparison of the current record in one database and a simple message box
displayed in a lost update situation, it demonstrates a pretty advanced
programming technique. The combination of notifications, threads and
work spaces allows for extending the functionality of almost any database
application without big changes in the original code. The only thing
required is to register a user-defined thread object in the used work
areas so that it can react to notifications. For example, it is very easy
to extend the DbWatchDog class and detect lost updates for all records
that have been edited on one computer during the last two hours. This can
even include a higher granularity on a single field basis instead of
an entire record. Also, monitoring the number of records in a database and
displaying new records automatically in a fixed time interval is easily
programmed using this technique.

The following sample aggregates the different pieces of code discussed
in this chapter:

```
//////////////////////////////////////////////////////////////////////
//
//  DBWATCH.PRG
//
//  Copyright:
//      Alaska Software, (c) 2011. All rights reserved.
//
//  Contents:
//      Test for the database watch dog example.
//
//      Run this program a second time on the same or another
//      computer that has access to the ..\data\misc directory, and edit
//      a field while both programs display the same record.
//
//////////////////////////////////////////////////////////////////////

#include "fileio.ch"
#include "thread.ch"
#include "dbfdbe.ch"
#include "appevent.ch"
#include "xbp.ch"
#include "font.ch"

#define  WD_RECORD_UPDATED         xbeP_User + 1

PROCEDURE AppSys
RETURN

PROCEDURE DbeSys()
   IF ! DbeLoad( "DBFDBE" )
      MsgBox( "DBFDBE not loaded. Will exit now" )
      QUIT
   ENDIF
   DbeSetDefault( "DBFDBE" )
   // Any change in the workarea will be visible to different
   // thread immediatly
   DbeInfo( COMPONENT_DATA, DBFDBE_LIFETIME, 0 )
RETURN

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp, oDlg, nHSem, lSemOwner

    nHSem := FCreate( "SampleSemaphore.sem" )
    lSemOwner := .NOT. (nHSem==F_ERROR)

   SET DEFAULT TO ..\..\source\samples\data\misc
   USE Customer

   oDlg := FrontEnd( lSemOwner )
   oDlg:show()
   SetAppWindow( oDlg )

   mp1 := mp2 := oXbp := NIL
   nEvent := xbe_None
   DO WHILE nEvent <> xbeP_Close

      nEvent := AppEvent( @mp1, @mp2, @oXbp )

      IF     nEvent==WD_RECORD_UPDATED
         MsgBox( "The current record was changed by" +Chr(13)+       ;
                 "another process or client station!",               ;
                 SetAppWindow():Title )
      ELSE
         oXbp:handleEvent( nEvent, mp1, mp2 )
      ENDIF

   ENDDO

   CLOSE

   oDlg:destroy()

   FClose( nHSem )
RETURN

FUNCTION FrontEnd( lFirstInstance )
   LOCAL oDlg, oXbp, drawingArea, aEditControls, oXbp1, aPos, cTitle
   LOCAL oWatchDog, nArea

   aEditControls := {}

   nArea := Select()

   oWatchDog := DbWatchDog():new()
   oWatchDog:start()

   IF lFirstInstance
     aPos := {104, 150}
     cTitle := "First instance"
   ELSE
     aPos := {350, 150}
     cTitle := "Second instance"
   ENDIF

   oDlg := XbpDialog():new( AppDesktop(), , aPos,{230,160},, .F.)
   oDlg:taskList := .T.
   oDlg:title := cTitle
   oDlg:create()

   drawingArea := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oXbp1 := XbpStatic():new( drawingArea, , {12,44}, {200,60} )
   oXbp1:caption := "Attributes"
   oXbp1:clipSiblings := .T.
   oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp1:create()

   oXbp := XbpStatic():new( oXbp1, , {16,4}, {60,20} )
   oXbp:caption := "Firstname:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( oXbp1, , {16,24}, {60,20} )
   oXbp:caption := "Lastname:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpSle():new( oXbp1, , {78, 4}, {116,20} )
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( (nArea)->FIRSTNAME ),;
                                           (nArea)->FIRSTNAME := x ) }
   oXbp:create()
   AAdd ( aEditControls, oXbp )

   oXbp := XbpSle():new( oXbp1, , {78,24}, {116,20} )
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( (nArea)->LASTNAME ),;
                                           (nArea)->LASTNAME := x ) }
   oXbp:create()
   AAdd ( aEditControls, oXbp )

   oXbp := XbpPushButton():new( drawingArea, , {12,8}, {24,24} )
   oXbp:caption := "<"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| (nArea)->( DoSkip( aEditControls, -1 ) ) }

   oXbp := XbpPushButton():new( drawingArea, , {36,8}, {24,24} )
   oXbp:caption := ">"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| (nArea)->( DoSkip( aEditControls, 1 ) ) }

   oXbp := XbpPushButton():new( drawingArea, , {100,8}, {48,24} )
   oXbp:caption := "Commit"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| (nArea)->( Write( aEditControls, oWatchDog ) ) }

   // Set Initial values for the controls
   AEval( aEditControls, {|o| o:setData() } )

RETURN oDlg

STATIC PROCEDURE DoSkip( aEditControls, nSkip )
   DbSkip( nSkip )
   AEval( aEditControls, {|o| o:setData() } )
RETURN

STATIC PROCEDURE Write( aEditControls, oWatchDog )

   IF RLock()

      IF .NOT. oWatchDog:beginUpdate()
         UNLOCK
         RETURN
      ENDIF

      AEval( aEditControls, {|o| o:getData()} )

      // Unlocking the record also commits
      UNLOCK

      oWatchDog:endUpdate()

   ELSE
      MsgBox( "Record is locked" )
   ENDIF

RETURN

//////////////////////////////////////////////////////////////////////
//
//      The watchdog class
//
//////////////////////////////////////////////////////////////////////

CLASS DbWatchDog FROM Thread
   PROTECTED:
   VAR aData, nRecno, cFileName, lIsInUpdate

   // server-side methods
   METHOD atStart, execute, atEnd, readRecord

   EXPORTED:

   VAR lMsgPending

   METHOD init

   // client-side methods
   METHOD register, notify, beginUpdate, endUpdate, stop

   // client-side and server-side
   METHOD verifyUpToDate
ENDCLASS

METHOD DbWatchDog:readRecord()
   AEval( ::aData, {|x,i| x := FieldGet(i) } ,,, .T. )
RETURN self

METHOD DbWatchDog:verifyUpToDate()
   LOCAL i, iMax

   iMax := FCount()
   DbGoTo( ::nRecno )

   FOR i:=1 TO imax
      IF .NOT. (::aData[i] == Fieldget(i))
         RETURN .F.
      ENDIF
   NEXT
RETURN .T.

METHOD DbWatchDog:init()
    SUPER:init()
    ::register()
    ::setPriority( PRIORITY_IDLE )
    ::lIsInUpdate := .F.
    ::lMsgPending := .F.
RETURN self

//
// client-side methods
//

METHOD DbWatchDog:register
   ::aData     := Array( FCount() )
   ::cFileName := DbInfo( DBO_FILENAME )

   DbRegisterClient( self )
   DbSkip( 0 )
RETURN self

METHOD DbWatchDog:notify( nEvent, mp1 )
   IF nEvent <> xbeDBO_Notify
     RETURN self
   ENDIF

   DO CASE
   CASE mp1 == DBO_TABLE_UPDATE .OR. mp1 == DBO_MOVE_DONE
      ::nRecno := Recno()
      ::readRecord()

   CASE mp1 == DBO_CLOSE_REQUEST
      ::stop()

   ENDCASE
RETURN self

METHOD DbWatchDog:beginUpdate()
   LOCAL lUpdatePossible := .T.

   ::lIsInUpdate := .T.

   ::setInterval( NIL )
   ::synchronize( 0 )

   DbSuspendNotifications()
   IF ::lMsgPending .OR. (.NOT. ::verifyUpToDate())
      lUpdatePossible := .F.
   ENDIF
   DbResumeNotifications()

   IF .NOT. lUpdatePossible
     ::start()
   ENDIF

RETURN lUpdatePossible

METHOD DbWatchDog:endUpdate()
   ::start()
RETURN self

METHOD DbWatchDog:stop()
   DbDeRegisterClient( self )
   ::setInterval( NIL )
   ::synchronize( 0 )
RETURN self

//
// server-side methods
//

METHOD DbWatchDog:atStart()
   IF .NOT. ::lIsInUpdate
      USE (::cFileName)
   ENDIF
   ::lIsInUpdate := .F.
   ::setInterval( 0 )
RETURN self

METHOD DbWatchDog:execute()
   ::lMsgPending := .F.
   IF .NOT. ::verifyUpToDate()
      ::lMsgPending := .T.
      PostAppEvent( WD_RECORD_UPDATED, , , SetAppWindow() )
      ::readRecord()
   ENDIF
RETURN self

METHOD DbWatchDog:atEnd()
   IF .NOT. ::lIsInUpdate
      DbCloseAll()
      ::aData     := NIL
      ::cFileName := ""
      ::nRecno    := 0
   ENDIF
RETURN self
```

---

#### Combo boxes and database fields
Combo boxes offer a convenient possibility to present a limited set
of valid values for editing to a user. However, from a programmer's point of
view, they are not as easily used as other Xbase Parts because a combo box
is a combination of a single line edit field (SLE) and a listbox. Both parts
of a combo box can have a *:dataLink* code block and this is what
makes an XbpComboBox object more complex to program with than a simple XbpSLE
object, more so when the combo box is used for editing database fields.
In this case, the SLE part displays the value of the field of the current
record, while the listbox part holds all values valid for that field. The
latter adds another level of complexity if the valid values are unknown
at programming time, i.e. if they are stored in a database. For example,
a combo box for selecting a month's name is easier programmed than one
for selecting attributes of parts in a sales database. Names of months
represent a fixed set of values (they could be hard coded) while data
representing part attributes, such as the color, for example, may change in
the life time of an application. This, in turn, makes it necessary to
provide for a changing set of valid values presented in a combo box.

This introduction outlines the different problems that may occur in the
usage of combo boxes and we are going to discuss the implementation of
a DbComboBox() class that makes a programmer's life easier. This class
is especially designed for database field editing and includes the
following features:

1.

Correct assignment of the *:dataLink* code block

2.

Automatic collection of the value-set in alphabetic order

3.

"Self learning" capability when a user enters new, or unknown, data

As usual, we start with a usage example and look at the implementation
later. The combo box programmed below allows for selecting a color for
a car when a purchase order is entered, for example:

```
01:   USE CARS
02:
03:   oXbp := DbComboBox():new( oParent, , aPos, aSize )
04:   oXbp:tabStop := .T.
05:   oXbp:dataLink := ;
06:      {|x| IIf( PCOUNT()==0, Trim(CARS->COLOR), CARS->COLOR:=x ) }
07:   oXbp:create()
```
This code is not much different from the creation of a standard XbpSLE
control, only another class function is called in line #3. However, *oXbp*
is a combo box and it displays the value of the field COLOR of the
current record when *:create()* is executed. That means, the combo box
is programmed as easily as an XbpSLE control. What is not obvious in the
code is that the listbox part of the combo box is still empty after *:create()*,
but it is automatically filled with unique values from the COLOR field, and
this is accomplished in a second thread. Here is what happens:

The diagram illustrates that thread A is already running the event loop
while thread B is still busy with scanning the database and collecting
unique field values. However, this does not matter since the listbox part
of the combo box is not visible and the SLE part displays the value of
the current record in thread A. This way, the dialog window containing
the combo box can be displayed without the user having to wait until the
value-set for the listbox part is entirely collected in thread B from the
same database.

Now we can look at the implementational part of the DbComboBox() class and
discuss the interesting lines of code. The class declaration shows the
instance variables available in addition to the XbpComboBox() class, and
which methods are overloaded:

```
01: CLASS DbComboBox FROM XbpComboBox
02:    EXPORTED:
03:    VAR alias, autoFill, dataLink
04:
05:    METHOD init, create
06:    ACCESS ASSIGN METHOD dataLink
07:    METHOD editBuffer , setData , getData
08:    METHOD getAllItems, autoFill, _autofill
09: ENDCLASS
10:
11:
12: METHOD DbComboBox:init( <parameter list,...> )
13:    ::XbpComboBox:init( <parameter list,...> )
14:    ::autoFill := .T.
15:    ::alias    := Alias()
16: RETURN self
17:
18:
19: METHOD DbComboBox:create( <parameter list,...> )
20:    ::XbpComboBox:create( <parameter list,...> )
21:    IF ::autoFill
22:       ::autoFill()
23:    ENDIF
24: RETURN self
```
The two instance variables *:alias* and *:autoFill* serve for
configuration purposes and must be set when the *:create()* method is
called. They are initialized with default values in *:init()*, and it
is obvious that objects of the DbComboBox() class require an open database
as a prerequisite to work. The alias name is required later for the methods
*:autoFill()*, *:setData()* and *:getData()*.
It matches with the alias name used in the
code block assigned to *:dataLink*. Access to this instance variable is
overloaded in line #6. This way, we make sure that the code block is always
assigned to -or retrieved from- the SLE part of the combo box. This is
also the case for the methods declared in line #7 which use the SLE part's
methods for editing:

```
25: METHOD DbCombobox:dataLink( bData )
26:    IF PCount() == 1
27:       ::XbpSLE:datalink := bData
28:    ENDIF
29: RETURN ::XbpSLE:datalink
30:
31:
32: METHOD DbCombobox:editBuffer
33: RETURN ::xbpSLE:editBuffer()
34:
35:
36: METHOD DbCombobox:setData( xValue )
37:    IF xValue == NIL
38:       xValue := ::xbpSLE:setData()
39:    ELSE
40:       xValue := ::xbpSLE:setData( xValue )
41:    ENDIF
42: RETURN xValue
43:
44:
45: METHOD DbCombobox:getData
46:    LOCAL cValue := ::xbpSLE:getData()
47:    LOCAL aItems := ::getAllItems()
48:    LOCAL nPos
49:
50:    IF Ascan( aItems, {|c| Upper(c) == Upper(cValue) } ) == 0
51:       nPos := AScan( aItems, {|c| Upper(c) > Upper(cValue) } )
52:       IF nPos == 0
53:          ::addItem( cValue )
54:       ELSE
55:          ::insItem( nPos, cValue )
56:       ENDIF
57:    ENDIF
58: RETURN cValue
```
It might be helpful to recall the *:datalink* code block for understanding
the "self learning" feature of a DbComboBox() object implemented in the
lines #47-57:

```
   oXbp:dataLink := ;
      {|x| IIf( PCOUNT()==0, Trim(CARS->COLOR), CARS->COLOR:=x ) }
```
Assume that the combo box is editable and the user has typed a value into
the SLE part that does not yet exist in the database, or listbox part,
respectively. The *:getData()* call in line #46 evaluates the code block
and passes the contents of the SLE's edit buffer on to it. This value is
assigned to the database field within the code block and returned by
*:getData()*. Line #47 obtains all strings existing in the listbox
part and the following lines check if *cValue* exists and find the
proper insertion point when it is not found. This way, a user can select
new values from the combobox without having to type them again.

The "self learning" feature is very convenient for the user, but now let
us look into what makes the DbComboBox() class convenient for the
programmer: the *:autoFill()* method. Remember, this method is called
in *:create()* if the *:autoFill* instance variable is set to .T.
(true), and it fills the listbox part of the combo box with values from
the database:

```
59: METHOD DbCombobox:autoFill
60:    LOCAL cFileName := (::alias)->( DbInfo(DBO_FILENAME) )
61:    LOCAL oThread   := Thread():new()
62:
63:    oThread:atStart := {|| DbUseArea(,, cFileName, ::alias ) }
64:    oThread:atEnd   := {|| DbCloseArea() }
65:    oThread:start( {|| ::_autoFill() } )
66:    ::setData()
67: RETURN self
```
As we have discussed in an earlier chapter, the "secret" of the *:autoFill()*
method is a Thread object that opens the same database a second time via the
*:atStart* code block in line #63. The database is then available in the
thread's work space when the additional *:_autoFill()* method is executed
(line #65). The key-logic, however, is provided by the fact that the
database is opened twice using the **same** alias name. This way, it
becomes possible to evaluate the *:dataLink* code block simultaneously
in two threads, for two different work areas.

The code block is evaluated in line #66 within *:setData()* (work area
for displaying the field value in the SLE part), and in line #77 below
(work area for collecting field values in the listbox part). Note that
the code block is referenced in a LOCAL variable (line #71) so that the
ACCESS method *:dataLink()* is just called once:

```
68: METHOD DbCombobox:_autoFill
69:    LOCAL nCount := 0
70:    LOCAL nMax   := 100
71:    LOCAL bData  := ::dataLink
72:    LOCAL aData[ nMax ]
73:    LOCAL cValue, nPos
74:
75:    DO WHILE ! Eof()
76:       cValue := Eval ( bData )
77:       nPos   := AScan( aData, cValue, 1, nCount+1 )
78:       IF nPos == 0
79:          nCount ++
80:          IF nCount > nMax
81:             nMax += 100
82:             ASize( aData, nMax )
83:          ENDIF
84:          aData[ nCount ] := cValue
85:       ENDIF
86:       SKIP
87:    ENDDO
88:
89:    ASize( aData, nCount )
90:    ASort( aData,,, {|c1,c2| Upper(c1) < Upper(c2) } )
91:    FOR nPos := 1 TO nCount
92:       ::addItem( aData[nPos] )
93:    NEXT
94: RETURN self
```
The only task of the second thread is to collect those field values (return value
of the *:dataLink* code block) in an array which are not found in the
array, and to add each array element in sorted order to the listbox part
when the database is entirely scanned (line #92). That means, the thread
will end automatically and there is no need to provide for a method that
stops the thread.

This discussion points out another interesting area where multiple threads
make an application more comfortable to use: data not required for immediate
display can be collected in the background while the user decides what to
do with a dialog window that is freshly displayed. It may take one, two
or more seconds until a user has made up his or her mind, and this is quite
a long time for a background thread to collect data.

Here you find the complete source of the sample

```
#include "Gra.ch"
#include "Xbp.ch"
#include "Appevent.ch"
#include "Font.ch"
#include "Dmlb.ch"

PROCEDURE AppSys
RETURN

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp

   oDlg := FrontEnd()
   oDlg:show()

   nEvent := xbe_None
   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO
RETURN

FUNCTION FrontEnd
   LOCAL oDlg, oXbp, drawingArea, aEditControls := {}, oXbp1

   SET DEFAULT TO ..\..\source\samples\data\misc

   USE Cars ALIAS CARS

   oDlg := XbpDialog():new( AppDesktop(), , {104,150}, {230,185}, , .F.)
   oDlg:taskList := .T.
   oDlg:title := "DbComboBox Example"
   oDlg:create()

   drawingArea := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oXbp1 := XbpStatic():new( drawingArea, , {12,44}, {200,100} )
   oXbp1:caption := "Attributes"
   oXbp1:clipSiblings := .T.
   oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp1:create()

   oXbp := XbpStatic():new( oXbp1, , {16,64}, {48,20} )
   oXbp:caption := "Producer:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( oXbp1, , {16,36}, {48,20} )
   oXbp:caption := "Make:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := XbpStatic():new( oXbp1, , {16,8}, {48,20} )
   oXbp:caption := "Color:"
   oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
   oXbp:create()

   oXbp := CARS->( DbComboBox():new( oXbp1, , {68, 4}, {116,80} ) )
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->PRODUCER ),         ;
                                           CARS->PRODUCER := x ) }
   oXbp:create()
   AAdd ( aEditControls, oXbp )

   oXbp := CARS->( DbComboBox():new( oXbp1, , {68,-24}, {116,80} ) )
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->MAKE ),             ;
                                           CARS->MAKE := x ) }
   oXbp:create()
   AAdd ( aEditControls, oXbp )

   oXbp := CARS->( DbComboBox():new( oXbp1, , {68,-52}, {116,80} ) )
   oXbp:tabStop := .T.
   oXbp:dataLink := {|x| IIf( PCOUNT()==0, Trim( CARS->COLOR ),            ;
                                           CARS->COLOR := x ) }
   oXbp:create()
   AAdd ( aEditControls, oXbp )

   oXbp := XbpPushButton():new( drawingArea, , {12,8}, {92,24} )
   oXbp:caption := "Previous"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| CARS->( LockSkip( aEditControls, -1 ) ) }

   oXbp := XbpPushButton():new( drawingArea, , {120,8}, {92,24} )
   oXbp:caption := "Next"
   oXbp:clipSiblings := .T.
   oXbp:create()
   oXbp:activate := {|| CARS->( LockSkip( aEditControls, 1 ) ) }
RETURN oDlg

STATIC PROCEDURE LockSkip( aEditControls, nSkip )
   IF RLock()
      AEval( aEditControls, {|o| o:getData() } )
      DbSkip( nSkip )
      AEval( aEditControls, {|o| o:setData() } )
      DbUnlock()
   ELSE
      MsgBox( "Record is locked" )
   ENDIF
RETURN

CLASS DbComboBox FROM XbpComboBox
   EXPORTED:
   VAR alias, autoFill

   METHOD init, create
   INTRODUCE ACCESS ASSIGN METHOD setDataLink  VAR Datalink
   METHOD editBuffer, setData, getData, getAllItems
   METHOD autoFill  , _autofill
ENDCLASS

METHOD DbComboBox:init( oParent, oOwner, aPos, aSize, aPP, lVisible )
   SUPER:init( oParent, oOwner, aPos, aSize, aPP, lVisible )
   ::autoFill := .T.
   ::alias    := Alias()
RETURN self

METHOD DbComboBox:create( oParent, oOwner, aPos, aSize, aPP, lVisible )
   SUPER:create( oParent, oOwner, aPos, aSize, aPP, lVisible )
   IF ::autoFill
      ::autoFill()
   ENDIF
RETURN self

METHOD DbCombobox:setDataLink( bData )
   IF PCount() == 1
      ::XbpSLE:datalink := bData
   ENDIF
RETURN ::XbpSLE:datalink

METHOD DbCombobox:editBuffer()
RETURN ::xbpSLE:editBuffer()

METHOD DbCombobox:setData( xValue )
   IF xValue == NIL
      xValue := ( ::alias )->( ::xbpSLE:setData() )
   ELSE
      xValue := ( ::alias )->( ::xbpSLE:setData( xValue ) )
   ENDIF
RETURN xValue

METHOD DbCombobox:getData
   LOCAL cValue := ( ::alias )->( ::xbpSLE:getData() )
   LOCAL aItems := ::getAllItems()
   LOCAL nPos

   IF Ascan( aItems, {|c| Upper(c) == Upper(cValue) } ) == 0
      nPos := AScan( aItems, {|c| Upper(c) > Upper(cValue) } )
      IF nPos == 0
         ::addItem( cValue )
      ELSE
         ::insItem( nPos, cValue )
      ENDIF
   ENDIF
RETURN cValue

METHOD DbCombobox:getAllItems
RETURN AEval( Array( ::numItems() ), ;
              {|x,i| x := ::getItem(i) },,, .T. )

METHOD DbCombobox:autoFill
   LOCAL cFileName := (::alias)->( DbInfo(DBO_FILENAME) )
   LOCAL oThread   := Thread():new()

   oThread:atStart := {|| DbUseArea(,, cFileName, ::alias ) }
   oThread:atEnd   := {|| DbCloseArea() }
   oThread:start( {|| ::_autoFill() } )
   ::setData()
RETURN self

METHOD DbCombobox:_autoFill
   LOCAL nCount := 0
   LOCAL nMax   := 100
   LOCAL bData  := ::dataLink
   LOCAL aData[ nMax ]
   LOCAL cValue, nPos

   DO WHILE ! Eof()
      cValue := Eval( bData )
      nPos   := AScan( aData, cValue, 1, nCount+1 )
      IF nPos == 0
         nCount ++
         IF nCount > nMax
            nMax += 100
            ASize( aData, nMax )
         ENDIF
         aData[ nCount ] := cValue
      ENDIF
      SKIP
   ENDDO

   ASize( aData, nCount )
   ASort( aData,,, {|c1,c2| Upper(c1) < Upper(c2) } )
   FOR nPos := 1 TO nCount
      ::addItem( aData[nPos] )
   NEXT
RETURN self
```

---

#### High-speed browsing of record subsets
The browse display of a subset of records stored in a database is one of
the most challenging programming problems in database applications, and
there are many approaches to achieve a high performance in creating a subset
and accessing it with a browser. Conditional indexes, for example, provide
for one of the fastest ways of accessing a subset of records, since a FOR
condition is monitored by a Database Engine (DBE), and only those records included
in an index file can be accessed in the database file (INDEX ON expression
FOR condition TO file). The fastest possibility for data access is to create
a temporary database file that holds only those records which fit into the
subset (COPY TO file FOR condition), while the easiest way is to use a filter
so that only records matching a condition are visible (SET FILTER TO
condition). However, each approach has advantages and disadvantages in terms of
performance, flexibility and ease of maintenance which must be weighed
depending on the size of the database, the amount of data a subset may
include, and whether or not it is suitable in a multi-user environment.

| Advantages and Disadvantages of creating subsets |  |  |
|---|---|---|
| Approach | Pro | Contra |
| INDEX ON .. FOR .. | Fast data access | Not flexible |
|  | Easy to maintain |  |
| COPY TO .. FOR .. | Fastest data access | Slow creation of subset |
|  | Index not required | Duplication of data leads to high programming overhead in multi-user environments when data is edited |
| SET FILTER TO .. | Very flexible | Slow access |
|  | Definition "on the fly" | Unsuitable for large databases |

The table lists only a few pro/con arguments for the standard approaches
available to create subsets, but it includes the major points: Speed,
Flexibility and Ease of maintenance. For example, SET FILTER is extremely
flexible but it is also very slow, especially when a filter is defined
for a large database and the resulting subset contains only few records.
This scenario leads to a poor performance if the subset is displayed with
a browser because database navigation takes place and the DBE
evaluates the filter condition for each record until a matching record is
found.

Creating a conditional index file leads to high speed on the browser display
but limits the flexibility of defining a subset to the index expression.
That means: there is no flexibility to change the subset during runtime
unless conditional index files are created (and deleted). If a user wants
to define the subset during runtime, for example, the conditional index
approach becomes unsuitable for large databases since the index file must
be created "on the fly" and this implies that the user has to wait until
the index file is created.

The COPY TO approach has the advantage of fastest data access in a multi-user
environment since data can be copied from a server to a client
station. This can be done easily at runtime, but the creation of the temporary
database file needs time and data must be copied back to the server when it
is edited. This leads to a high programming overhead.

These standard approaches for creating subsets of records can be combined
so that data access within a browser is optimized in terms of Speed,
Flexibility and Ease of maintenance. The solution is to create an array
"on the fly" that holds the record numbers of all records being part of
a subset, and to tell a browser to use this array for database navigation.
This way, it is possible to achieve the flexibility of a SET FILTER command
while keeping the speed of a conditional index.

**The programming problem**

The major programming problem to solve is not the collection of record
numbers in an array for all records being part of a subset, the problem to
solve is to do this "behind the scenes". For example, if a user selects a
menu option that invokes the browse display of the subset, the user wants to
see the browser immediately. That means: there is little or no time to
create the subset "on the fly". We must present the subset of records as
fast as possible.

Assume a database has 20000 records but the subset to display has only
1000 records. How do we present this subset as fast as possible? The answer
is: we use a 2-step approach for collecting the matching record
numbers. In the first step, only the number of records are collected in an
array as the browser can display. The second step completes the collection
while the user can view data already included in the initial subset. For
example, if the browser can display 50 records, we prepare the subset to
include 50 records, display the browser, and continue with the collection
of the remaining 950 record numbers. This way, the user can start with
browsing data and the application has time to collect the rest of the
subset while the user is reading -not browsing- data.

**The programming solution**

The 2-step approach becomes possible when we split the programming task
into two threads: the first thread displays the browser and the second
thread prepares the array holding record numbers of the subset. This leads
to a very powerful and flexible solution. However, the implementation
is quite complex because the program flow in the first thread depends on
an intermediate result of the second thread: the first thread can display
the browser only after the second thread has collected a number of records
sufficient to fill the browse display. That means: the first thread
starts the second one and must wait until a sufficient number of records
is collected before the browser can be built. In other words, the
second thread must tell the first thread "Ok, I have found enough records
to keep the user busy. You can build the browser now!", i.e. the second
thread controls the program flow of the first thread.

Controlling the program flow between threads is possible using Signal
objects. If two threads use the same Signal object, one thread can wait
for a signal until another thread triggers the signal. The waiting thread
suspends program execution and resumes when the other thread triggers the
signal. This is basically the key-logic of a user-defined DbSubset class
which allows for flexible high-speed browsing of record subsets. The
subset creation, or collection of record numbers, can be done in two steps
so that the user can see an initial part of the subset quickly, and the
program can complete the subset while the user is busy with viewing the
initial part of the subset.

The diagram illustrates the program flow within the two required threads:
Thread A opens a database, starts thread B and suspends program
execution. Thread B opens the same database and collects record numbers
while thread A is waiting for a signal. The signal is triggered in thread B
when enough records are found to fill the browser. Thread A resumes program
execution in turn, while thread B is waiting until the browser is displayed.
Then, both threads are running parallel. Thread A runs an event loop while
thread B scans the remaining records and terminates when the last record
of the database is reached.

**The DbSubset class**

A solution for the programming problem is the user-defined DbSubset class
whose usage is quite simple:

```
   USE database
   SET INDEX TO file

   oSubset := DbSubset():new( {|| FOR condition } )
   oSubset:prepare( 50 )

   < creation and display of browser >

   oSubset:finish()
```
The DbSubset object receives the knowledge what record numbers to collect
on instantiation by passing a FOR condition defined as a code block to the
*:new()* method. The initial subset is created in the *:prepare()*
method, the browser is displayed, and the subset is completed within *:finish()*.

The browser uses methods of the DbSubset object for database navigation which
is quite similar to a standard browse solution where a browser displays an
entire database. Just compare the navigation code blocks of a browser below:

```
   Standard solution
      oBrowse:skipBlock     := {|n| DbSkipper(n) }
      oBrowse:goTopBlock    := {| | DbGoTop()    }
      oBrowse:goBottomBlock := {| | DbGoBottom() }

   Subset solution
      oBrowse:skipBlock     := {|n| oSubset:skip(n)    }
      oBrowse:goTopBlock    := {| | oSubset:goTop()    }
      oBrowse:goBottomBlock := {| | oSubset:goBottom() }
```
It is obvious that the only difference in browsing an entire database vs.
browsing a subset lies within the navigation code blocks of the browse
object. Instead of calling functions for database navigation directly in
the code blocks, there is one level of indirection and the DbSubset object
effectively takes care of record pointer movement. Since it knows which
records are part of a subset it can limit database navigation to exactly
these records.

All that is left to discuss now is "How does the DbSubset object know of
the subset?". For this we look into the class implementation (Note:
you should be familiar with the terms Client-side and Server-side of a
Thread object. Client-side methods are executed in thread A, server-side
methods are executed in thread B. Refer
to The two sides of a Thread object
if you are not sure. ).

```
01: CLASS DbSubset FROM Thread
02:    PROTECTED:
03:    VAR cDbfFile, cIndexFile
04:    VAR aRecno  , nRecno, nLastRec
05:    VAR oSignal , nPrepare
06:
07:    METHOD atStart, execute, atEnd      // server-side methods
08:
09:    EXPORTED:
10:    VAR    alias, area
11:    VAR    subsetBlock
12:                                        // client-side methods:
13:    METHOD init, prepare, finish, clear // for subset creation
14:
15:    METHOD bof , eof , recno, lastRec   // for dbf-state and
16:    METHOD skip, goto, goTop, goBottom  // record navigation
17: ENDCLASS
```
A DbSubset object knows which database (and index file) to use (line #3),
the record numbers of the subset, the current record and the size of the
subset (#line 4). There are three groups of methods: the server-side
methods collect record numbers in the array *:aRecno*, which is done
in the thread managed by a DbSubset object. On the client-side, the methods
declared in line #13 are required for initialization and subset creation,
while those in line #15 and #16 provide for database navigation.

The initialization of the object and the preparation of the initial part
of the subset is the task of the methods *:init()* and *:prepare()*.
Both are client-side methods:

```
18: METHOD DbSubset:init( bSubset )
19:    SUPER
20:    ::subsetBlock := bSubset
21:    ::nRecno      := 0
22:    ::nLastRec    := 0
23:    ::oSignal     := Signal():new()
24: RETURN self
25:
26:
27: METHOD DbSubset:prepare( nFirstSubset )
28:    IF Valtype( nFirstSubset ) <> "N"
29:       nFirstSubset := 25
30:    ENDIF
31:
32:    ::alias      := Alias()
33:    ::area       := Select()
34:
35:    ::nPrepare   := nFirstSubset
36:    ::cDbfFile   := DbInfo( DBO_FILENAME )
37:    ::cIndexFile := OrdbagName( OrdNumber() )
38:    ::aRecno     := Array( ::nPrepare )
49:
40:    ::start()
41:    ::oSignal:wait()
42:
43:    ::goTop()
44: RETURN self
```
The integral logic for a DbSubset object is provided by the code block *:subsetBlock*,
which defines the condition for records to be included in the subset, and the
Signal object created in line #23. When the *:prepare()* method is
called (in thread A), a DbSubset object collects alias, work area and file
information (lines #32-37) of the current work area and starts its own
thread in line #40 (thread B). The method then suspends program execution in
line #41 and waits for the signal to be triggered by a server-side method
running in the started thread. The methods executed at the start/end of
the thread simply open/close the database in a work area of the
thread's work space that corresponds to the client-side work area:

```
45: METHOD DbSubset:atStart
46:    DbSelectArea( ::area )
47:    USE (::cDbfFile) ALIAS (::alias) SHARED
48:    IF .NOT. Empty( ::cIndexFile )
49:       SET INDEX TO (::cIndexFile)
50:    ENDIF
51: RETURN self
52:
53:
54: METHOD DbSubset:atEnd
55:    DbCloseAll()
56: RETURN self
```
At this point of the program, we have thread A waiting for a signal in line #41
to resume program execution, and thread B running the *:execute()*
method. This method uses DbLocate() / DbContinue() to search for records
matching the condition of *:subsetBlock*:

```
57: METHOD DbSubset:execute
58:    LOCAL nStep  := 500
59:    LOCAL nMax   := Len( ::aRecno )
60:    LOCAL nCount
61:
62:    DbLocate( ::subsetBlock )
63:    ::nLastRec := 0
64:    nCount     := 0
65:
66:    DO WHILE Found()
67:       IF ++ nCount > nMax
68:          ASize( ::aRecno, nMax += nStep )
69:       ENDIF
70:       ::aRecno[ nCount ] := Recno()
71:
72:       ::nLastRec ++
73:       DbContinue()
74:
75:       IF ::nLastrec == ::nPrepare
76:          ::oSignal:signal()
77:          ::oSignal:wait(500)
78:       ENDIF
79:    ENDDO
80:
81:    ASize( ::aRecno, ::nLastRec )
82:    ::oSignal:signal()
83: RETURN self
```
The search is initiated in line #62 and all numbers of records matching
the condition are subsequently stored in the array *:aRecno* within
the DO WHILE Found() loop. Note that the array's size is incremented in
steps of 500 elements (line #68) when the number of found records exceeds
the number of available array elements. This is by far more efficient than
using the AAdd() function for each found record. A final adjustment of
the *:aRecno* array is then required in line #81 when the loop has ended.

When the number of found records has reached the number of records required
for displaying the initial subset, the signal is triggered in line #76 and
*:execute()* suspends program execution in line #77.
This way, the client-side method *:prepare()* resumes and
positions the record pointer in the client-side work area to the first
record of the subset by calling *:goTop()* in line #43. As a result,
the record pointer is already positioned correctly when the browser is
built in thread A.

The browser is created when *:prepare()* has finished. This is not part
of the DbSubset class but the task of another routine that creates a browser.
However, browser creation takes place while thread B waits for the signal
in line #77. It could be the following code, for example, that is executed
in thread A while thread B is suspended:

```
   // Creating a browser
   oBrowse := GuiBrowseDb( oParent,,, oSubSet )
   FOR i:=1 TO FCount()
      cField := FieldName( i )
      oBrowse:addColumn( FieldBlock(cField), , cField )
   NEXT

   oBrowse:show()

   oSubSet:finish()
```
Once the browser has executed its *:show()* method, the initial subset
is visible and thread B can resume. This is accomplished by calling
the *:finish()* method in thread A:

```
84: METHOD DbSubset:finish
85:    ::oSignal:signal()
86: RETURN self
```
The only task of this method is to trigger the signal thread B is waiting
for in line #77 of the *:execute()* method. That means, thread B resumes,
completes the DO WHILE Found() loop and closes the server-side work area
upon thread termination in line #55. From here on, only client-side methods
for database navigation are called via navigation code blocks of the browser:

```
      oBrowse:skipBlock     := {|n| oSubset:skip(n)    }
      oBrowse:goTopBlock    := {| | oSubset:goTop()    }
      oBrowse:goBottomBlock := {| | oSubset:goBottom() }
```
The navigation methods of the DbSubset class include access to internal
state variables used to determine the current record of the subset,
the entire number of records and whether or not the record pointer is
moved in front of the first (bof) or behind the last record (eof).

```
87: METHOD DbSubset:bof
88: RETURN ::nRecno < 1
89:
90: METHOD DbSubset:eof
91: RETURN ::nRecno > ::nLastRec
92:
93: METHOD DbSubset:recno
94: RETURN ::nRecno
95:
96: METHOD DbSubset:lastRec
97: RETURN ::nLastRec
98:
99: METHOD DbSubset:gotop
100: RETURN ::goto( 1 )
101:
102: METHOD DbSubset:goBottom
103: RETURN ::goto( ::nLastRec )
104:
105: METHOD DbSubset:skip( nSkip )
106:    IF Valtype( nSkip ) <> "N"
107:       nSkip := 1
108:    ENDIF
110:
110:   IF ::nRecno < 1
111:      ::nRecno := 1
112:   ELSEIF ::nRecno > ::nLastRec
113:      ::nRecno := ::nLastRec + 1
114:   ENDIF
115: RETURN ::goto( ::nRecno + nSkip )
```
Since the navigation operates on an array of physical record numbers, a
DbSubset object maintains a virtual record number in its instance variable
*:nRecno* which points to the array element of *:aRecno* holding the
current physical record number. Therefore, the navigation to the top/bottom
of the subset is easily done in line #100 and #103 by passing the values for
the virtual record number to the *:goto()* method. The same approach
is implemented in the *:skip()* method which validates the value for
the virtual record number before passing it along with the desired
number of records to skip to *:goto()*. It is this method
where physical record pointer movement effectively takes place:

```
116: METHOD DbSubset:goto( nRecno )
117:    LOCAL nOldRec := ::nRecno
118:    LOCAL nSkipped
119:
120:    ::nRecno := nRecno
121:
122:    IF ::bof()
123:       nSkipped := 1 - nOldRec
124:       ::nRecno := 0
125:       IF ::nLastRec > 0
126:          DbGoto( ::aRecno[1] )
127:       ELSE
128:          DbGoto( LastRec()+1 )
129:       ENDIF
130:
131:    ELSEIF ::eof()
132:       nSkipped := ::nLastRec - Min( nOldRec, ::nLastRec )
133:       ::nRecno := ::nLastRec + 1
134:       DbGoto( LastRec()+1 )
135:
136:    ELSE
137:       nSkipped := ::nRecno - nOldRec
138:       DbGoto( ::aRecno[ ::nRecno ] )
139:    ENDIF
140: RETURN nSkipped
```
The record pointer of the browsed work area on the client-side is moved
using the DbGoto()
function so that only those records become visible in the browser whose
record numbers are stored in the *:aRecno* array (line #138). If the
virtual record pointer is moved outside the subset's boundaries, the
physical record pointer is positioned either to the first record of the
subset (line #126) or to the ghost record of the work area (line #128 or #134).

The most important part of the *:goto()* method, however, is its
return value. It indicates the number of records that could be skipped.
This, again, is required by the browser for correct incremental display.
In other words, the browser passes the number of records it wants to skip
to its *:skipBlock* which must return the actual number of records
that could be skipped. This is vital when the top/bottom of the browse
display is reached during the stabilization cycle of the browser.

This ends the discussion of the DbSubset class and it might be valuable
to summarize its powerful features:

1.

The client-side methods of a DbSubset object can be
used by a browser for database navigation.

2.

The server-side methods collect record numbers of a subset of records.

3.

A Signal object provides for an automatic "hand shake protocol" between two
threads so that database access for browse display and subset collection
is optimized.

4.

Subsets can be defined for indexed or non-indexed databases.

5.

The flexibility of subset definition is the same as with SET FILTER.

6.

The speed for browsing a subset is the same as with an entire database,
once the record numbers for the subset are collected.

As a conclusion, the DbSubset class is a pretty sophisticated example for
applied multi-threading technology. It creates a table of
record numbers "on the fly" in an optimized manner. The optimization is
achieved by a Signal object so that database access only takes place in
either of two threads until a sufficient number of records is collected for
initial display. This way, an initial part of data can be presented to the
user quickly so that a program can respond fast, no matter how large a
database may be. Well, to be precise: the approach is not suitable if the
subset would contain one million records. In this case, the array holding
record numbers would grow to one million elements. This may exhaust main
memory so that the operating system is forced to start swapping.

Another advantage of the DbSubset class is the fact that it does no matter
whether a subset is created on an indexed or non-indexed database. A DbSubset
object maintains a virtual record pointer for database navigation and it
knows the first and last record, plus the number of records in the subset.
This makes it easy to navigate the subset with a browser's scroll bar,
for example. Also, the DbSubset class can easily be extended with client-side
methods that allow for adding/deleting record numbers to/from the internal
array. This way, a browser can assume the functionality of a multi-selection
listbox by using the navigation methods of a DbSubset object.

The following sample aggregates the different pieces of code discussed
in this chapter:

```
//////////////////////////////////////////////////////////////////////
//
//    Test routine for the DbSubset class.
//
//////////////////////////////////////////////////////////////////////

#include "Appevent.ch"
#include "Common.ch"

#pragma Library( "XppUi2.lib" )

PROCEDURE AppSys
RETURN

PROCEDURE Main( cSubset )
   LOCAL nEvent, mp1, mp2, oXbp, oBrowse, cField, i, oSubset
   LOCAL time1, cDefault, cMsg

   cDefault := "..\..\source\samples\data\misc"
   SET DEFAULT TO (cDefault)
   IF ! File( cDefault + "\Cars.ntx" )
      USE Cars EXCLUSIVE
      INDEX ON PRODUCER TO (cDefault + "\Cars")
   ENDIF

   USE Cars SHARED
   SET INDEX TO Cars

   oSubSet := DbSubSet():new( {|| Left(FIELD->PRODUCER,1) $ "BFMP" } )
   oSubSet:prepare( 30 )

   // Create a hidden dialog window
   oXbp := GuiStdDialog( "Standard GUI Browser for DBF" )

   // Create browser in the window
   oBrowse := GuiBrowseDb( oXbp:drawingArea,,, oSubSet )

   // Add columns for Recno() and all fields of the database
   oBrowse:addColumn( {|| PadL( oSubset:physRecno(), 6 ) }, , "Recno")

   FOR i:=1 TO FCount()
      cField := FieldName( i )
      oBrowse:addColumn( FieldBlock(cField), , cField )
   NEXT

   // The browser always fills the entire window after :resize()
   oXbp:drawingArea:resize := ;
      {|mp1,mp2,obj| obj:childList()[1]:setSize(mp2) }

   oXbp:show()
   SetAppWindow( oXbp )

   oBrowse:show()

   oSubSet:finish()

   cMsg := ""
   cMsg += "Browser displays a subset of "
   cMsg += LTrim(str(LastRec())) +" records" + Chr(13)
   cMsg += "of an indexed database"
   MsgBox( cMsg )

   SetAppFocus( oBrowse )
   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO
RETURN

******************************************************************
* Create a GUI browser with navigation code blocks for a database
******************************************************************
FUNCTION GuiBrowseDB( oParent, aPos, aSize, oSubSet )
   LOCAL oBrowse

   oBrowse := XbpBrowse():new( oParent,, aPos, aSize ):create()

   // Navigation code blocks for the browser using a DbSubSet object
   oBrowse:skipBlock     := {|n| oSubSet:Skip(n)    }
   oBrowse:goTopBlock    := {| | oSubSet:GoTop()    }
   oBrowse:goBottomBlock := {| | oSubSet:GoBottom() }

   oBrowse:phyPosBlock   := {| | oSubset:Recno()    }

   // Navigation code blocks for the vertical scroll bar
   oBrowse:posBlock      := {| | oSubSet:Recno()    }
   oBrowse:lastPosBlock  := {| | oSubSet:LastRec()  }
   oBrowse:firstPosBlock := {| | 1                  }
RETURN oBrowse

******************************************************************
* Create a hidden dialog window
******************************************************************

FUNCTION GuiStdDialog( cTitle )
   LOCAL oDlg, oParent

   DEFAULT cTitle TO "Standard Dialog Window"

   oParent := AppDesktop()

   oDlg          := XbpDialog():new( oParent,,{10,60},{600,400},, .F.)
   oDlg:icon     := 1
   oDlg:taskList := .T.
   oDlg:title    := cTitle
   oDlg:create()
   oDlg:drawingArea:setFontCompoundName( "8.Helv" )

RETURN oDlg

//////////////////////////////////////////////////////////////////////
//
//  DBSUBSET.PRG
//
//  Copyright:
//      Alaska Software GmbH, (c) 1999. All rights reserved.
//
//  Contents:
//      The DbSubset class.
//
//////////////////////////////////////////////////////////////////////

#include "Dmlb.ch"

CLASS DbSubset FROM Thread
   PROTECTED:
   VAR cDbfFile, cIndexFile
   VAR aRecno  , nRecno, nLastRec
   VAR oSignal , nPrepare

   METHOD atStart, execute, atEnd         // server-side methods

   EXPORTED:
   VAR    alias, area
   VAR    subsetBlock
                                          // client-side methods:
   METHOD init, prepare, finish           // for subset creation

   METHOD recno, lastRec, skip, physRecno // for dbf state and
   METHOD goto, goTop, goBottom, goGhost  // record navigation
ENDCLASS

/*
 * Client-side methods for subset creation
 */
METHOD DbSubset:init( bSubset )
   ::thread:init()
   ::subsetBlock := bSubset
   ::nRecno      := 0
   ::nLastRec    := 0
   ::oSignal     := Signal():new()
RETURN self

METHOD DbSubset:prepare( nFirstSubset )
   IF Valtype( nFirstSubset ) <> "N"
      nFirstSubset := 25
   ENDIF

   ::alias      := Alias()
   ::area       := Select()

   ::nPrepare   := nFirstSubset
   ::cDbfFile   := DbInfo( DBO_FILENAME )
   ::cIndexFile := OrdbagName( OrdNumber() )
   ::aRecno     := Array( ::nPrepare )

   ::start()
   ::oSignal:wait()

   ::goTop()
RETURN self

METHOD DbSubset:finish()
   ::oSignal:signal()
RETURN self

/*
 * Methods for server-side work area
 */
METHOD DbSubset:atStart()
   DbSelectArea( ::area )
   USE (::cDbfFile) ALIAS (::alias) SHARED
   IF .NOT. Empty( ::cIndexFile )
      SET INDEX TO (::cIndexFile)
   ENDIF
RETURN self

METHOD DbSubset:atEnd()
   DbCloseAll()
RETURN self

METHOD DbSubset:execute()
   LOCAL nStep  := 500
   LOCAL nMax   := Len( ::aRecno )
   LOCAL nCount

   DbLocate( ::subsetBlock )
   ::nLastRec := 0
   nCount     := 0

   DO WHILE Found()
      IF ++ nCount > nMax
         ASize( ::aRecno, nMax += nStep )
      ENDIF
      ::aRecno[ nCount ] := Recno()

      // This may only be incremented after the Recno() assignment.
      // Otherwise, the class is not thread safe due to
      //    DbGoto( ::aRecno[ ::nRecno ] ) in the :goto() method
      ::nLastRec ++
      DbContinue()

      IF ::nLastrec == ::nPrepare
         ::oSignal:signal()
         ::oSignal:wait()
      ENDIF
   ENDDO

   ASize( ::aRecno, ::nLastRec )
   ::oSignal:signal()
RETURN self

/*
 * State and navigation methods for client-side work area
 */
METHOD DbSubset:recno()
RETURN ::nRecno

METHOD DbSubset:physRecno()
RETURN ::aRecno[ ::nRecno ]

METHOD DbSubset:lastRec()
RETURN ::nLastRec

METHOD DbSubset:gotop()
RETURN ::nRecno := 1

METHOD DbSubset:goBottom()
RETURN ::nRecno := ::nLastRec

METHOD DbSubset:skip( nSkip )
   IF Valtype( nSkip ) <> "N"
      nSkip := 1
   ENDIF
RETURN ::goto( ::nRecno + nSkip )

METHOD DbSubset:goto( nRecno )
   LOCAL nSkipped

   IF nRecno < 1
      nSkipped := 1 - ::nRecno
      IF ::nLastRec > 0
         DbGoto( ::aRecno[1] )
      ELSE
         ::goGhost()
      ENDIF
      ::nRecno := 1

   ELSEIF nRecno > ::nLastRec
      nSkipped := ::nLastRec - Min( ::nRecno, ::nLastRec )
      ::goGhost()
      ::nRecno := ::nLastRec

   ELSE
      nSkipped := nRecno - ::nRecno
      DbGoto( ::aRecno[ nRecno ] )
      ::nRecno := nRecno
   ENDIF

RETURN nSkipped

METHOD DbSubset:goGhost()
   DO WHILE .NOT. Eof()
      DbGoto( LastRec()+1 )
   ENDDO
RETURN self
```

---

#### A personal reminder
We are going to discuss in this section a new area of problems that have
little or nothing to do with database programming but can easily be solved
with a user-defined thread class. We will talk about time-controlled
execution of code and persistency of Thread objects. Assume the following
scenario: shortly after you have entered your office in the morning, your
boss pops in and announces a general meeting at 4:00pm in the conference
room. Bad luck for you, because your time table is full with programming
tasks to meet a dead-line for a next software release. You are going to
work on the computer the whole day and -we all know it- there is a good
chance to forget the time while hunting down the last bugs in your source
code. You could set up an alarm clock in order not to forget the time, but
there is a better way: have your computer remind you just-in-time before
the meeting. For example, it could pop up a message box at 3:55pm that
tells you about the meeting.

This scenario describes a situation where program code is to be executed
at a particular point in time. The Xbase++ Thread class allows for defining
the exact time when a Thread object is to start its thread. This can be
defined in the unit "seconds passed since midnight" using
the *:setStartTime()* method. Assume this code:

```
   nHour   := 15 // = 3pm
   nMinute := 55

   oThread := Thread():new()
   oThread:setStartTime( nHour * 3600 + nMinute * 60 )

   oThread:start( "MsgBox", "You have a meeting at 4pm" )
```
What happens here? The Thread object has executed its *:start()* method,
but no code is executed in the thread until 3:55pm. Instead, a timer is
set by the Thread object so that the thread is active but does not use
any CPU resources until the specified time is reached. The MsgBox()
function is executed at 3:55pm and the message is displayed just-in-time.

This is the basic functionality we are going to take advantage of in a
user-defined Reminder class.
A Reminder object is to display a message box
at a particular point in time. However, we make the class a little bit
more useful and allow for storing and retrieving Reminder objects to/from
a file (persistent Thread objects). This way, a program can define multiple
reminders for one day, it can be terminated and restarted so that reminders
become active again which have not yet displayed their message text. This
gives us also the opportunity to learn about a powerful mechanism of
Xbase++ in conjunction with object persistency: the *:notifyLoaded()* method.

But first things first! What we start with is a class designed around the
*:setStartTime()* method. Each instance of the class knows a message
text and the point in time when to display the message. A basic usage
scenario of that class can be defined as follows:

```
01: PROCEDURE RemindMe( cText, nHour, nMinute )
02:    LOCAL oThread
03:
04:    oThread := Reminder():new( cText, nHour, nMinute )
05:    oThread:start()
06: RETURN
07:
08:
09: EXIT PROCEDURE SaveReminders
10:    Reminder():save( "Remind.me" )
11: RETURN
12:
13:
14: INIT PROCEDURE RestoreReminders
15:    IF File( "Remind.me" )
16:       Reminder():restore( "Remind.me" )
17:       FErase( "Remind.me" )
18:    ENDIF
19: RETURN
```
All that is missing in this code is the user-interface so that a user
can enter the start time (hour and minute) and a text for the reminder.
Procedure RemindMe() would be called from the user-interface code, and it
simply creates a Reminder object which starts its thread (lines #4 and #5).
Pending reminders are automatically saved in the file REMIND.ME when the
program terminates (line #10; Note: It is an EXIT PROCEDURE) and automatically
loaded from this file when the program is started again (line #16; Note: This
is an INIT PROCEDURE). This is a simple and straightforward code and there
is nothing more to care about when using Reminder objects. Now, let's go
into class details:

It is possible that the RemindMe() procedure above is called multiple times
so that multiple Reminder objects exist for displaying messages at
different points in time. Therefore, it is necessary to keep track of them
until they have displayed their message. For this, we are using an array, or
stack, to collect them in, and remove each Reminder object from the stack
when it has displayed its message.

The best place for keeping track of instances of a class is a member variable
of the class object since this exists only once for all instances of a class.
Using an array assigned to a class variable is sufficient, and here we
go with the class declaration:

```
01: CLASS Reminder FROM Thread
02:    PROTECTED:
03:    CLASS VAR aThreads
04:
05:    CLASS METHOD push
06:    SYNC CLASS METHOD pop
07:
08:    METHOD execute, atEnd
09:
10:    EXPORTED:
11:    CLASS METHOD initClass, save, restore
12:
13:    VAR    nHour, nMinute, cText
14:    METHOD init , start  , notifyLoaded
15: ENDCLASS
16:
17:
18: CLASS METHOD Reminder:initClass
19:    ::aThreads := {}
20: RETURN self
```
The class variable *:aThreads* is used as stack for collecting Reminder
objects and initialized with an empty array within *:initClass()*
(line #19). The class methods *:push()* and *:pop()* collect the
instances in this array or remove them from the stack:

```
21: CLASS METHOD Reminder:push( oReminder )
22:    AAdd( ::aThreads, oReminder )
23: RETURN self
24:
25:
26: CLASS METHOD Reminder:pop( oReminder )
27:   LOCAL nPos := AScan( ::aThreads, oReminder )
28:   ARemove( ::aThreads, nPos )
29: RETURN self
```
Note that the *:pop()* method is declared with the SYNC attribute (line #6).
This is required because the method performs two operations on the array:
it queries the position of the element in the array (line #27) and removes
the element (line #28).
Both operations must be guaranteed to run to completion in a multi-threading
scenario. For example, if two Reminder objects remove themselves from the
stack at the same time, they may do so only one after the other. If
the *:pop()* method is called from two threads, or Reminder objects,
simultaneously, the two method calls are automatically serialized due to
the SYNC attribute.

These two class methods are sufficient to keep track of all instances of
the Reminder class. Now we can look into what happens when a Reminder
object is created at runtime:

```
30: METHOD Reminder:init( cText, nHour, nMinute )
31:    ::cText   := cText
32:    ::nHour   := nHour
33:    ::nMinute := nMinute
34:    SUPER
35: RETURN self
36:
37:
38: METHOD Reminder:start
39:    ::push( self )
40:    ::setStartTime( 3600 * ::nHour + 60 * ::nMinute )
41:    ::thread:start()
42: RETURN self
43:
44:
45: METHOD Reminder:execute
46:    MsgBox( ::cText )
47: RETURN self
48:
49:
50: METHOD Reminder:atEnd
51:    ::pop( self )
52: RETURN self
```
A Reminder object stores data for the time and message text in the
corresponding instance variables and initializes its super class. When
the *:start()* method is called, it pushes itself onto the stack (line #39),
sets the start-timer and starts its thread (line #41). Note that an
instance object can call a class method because the instance "knows" its
class object (the expression in line #39 is equivalent to *Reminder():push(self)*).

When the *:start()* method returns, nothing happens until either the
specified time is reached or the program is terminated. In the former case,
the thread effectively executes the code programmed in *:execute()* and
*:atEnd()*. That is: it displays a message box. The thread ends when the
user clicks the Ok button in the box, and the Reminder object removes itself
from the stack (line #51).

Let us assume now that the stack is not empty when the program terminates
(remember, there must be an EXIT PROCEDURE that calls the *:save()* method),
and the program is re-started at a later point in time. These situations
are covered by the follwing code:

```
53: CLASS METHOD Reminder:save( cFileName )
54:    IF .NOT. Empty( ::aThreads )
55:       WriteStream( cFileName, Var2Bin( ::aThreads ) )
56:    ENDIF
57: RETURN
58:
59:
60: CLASS METHOD Reminder:restore( cFileName )
61:    LOCAL cStream
62:    IF ReadStream( cFileName, @cStream )
63:       Bin2Var( cStream )
64:    ENDIF
65: RETURN
66:
67:
68: METHOD Reminder:notifyLoaded
69:    SUPER
70:    ::start()
71: RETURN self
```
The *:save()* method accepts as parameter a file name where to store
the pending Reminder objects (those which have not yet displayed their
message box). Instead of traversing the array *:aThreads* and storing
each Reminder object individually, the entire stack is converted with
Var2Bin() to a binary stream of data (string) that is written to a
file (line #55). When this is done, we know the objects are in a safe
place and the program can terminate.

When the program is started again, the *:restore()* method is called via
an INIT PROCEDURE executed automatically at program start:

```
    Reminder():restore( "Remind.me" )
```
This line of code is worth a careful look. What happens? The call
to the class function Reminder() initializes the class object via *:initClass()*
so that an empty array is assigned to *:aThreads* and the stack is ready
to collect Reminder objects (line #19). The class object is returned from
Reminder() and executes its *:restore()* method. The stream of binary
data is read from the file (line #62) and all that is required for restoring
the previous state is line #63 where binary data (string) is converted back
to its original data type. The Bin2Var() function creates an array holding
binary data of Reminder objects and implicitly iterates the array to restore
the objects. When an object is converted to its original data type, the
method *:notifyLoaded()* is called implicitly, if it exists. This is the
case for the Reminder class. In turn, the super class is initialized
(line #69) so that volatile system resources for managing a thread become
available again ("volatile" means: data that cannot be stored because it
can exist only during runtime). Line #70 simply calls the *:start()*
method. That means, the object pushes itself to the stack, sets the
start-timer, starts its thread, and we end up with having the same state
as we had when the program was terminated.

The Reminder class is quite simple since it knows only the time and doesn't
know the date. This could be a good extension useful in a generic
calendar class for monitoring a time table. However, it demonstrates two
important programming techniques that open up a new field of easy solutions
to non-trivial programming problems. Optimizing the work load in a computer
network between day and night, for example, can be done using
the *:setStartTime()* method. By making thread objects persistent, they
can be sent across a network so that a user-defined Thread object is created
in one computer and "wakes up" in another computer (Warning: be extremely
careful in doing so! You might open Pandora's box).

The Bin2Var() function is extremely helpful in conjunction with *:notifyLoaded()*
since the implicit method call allows for automatic allocation of system resources
that cannot be made persistent.

The following sample aggregates the different pieces of code discussed
in this chapter:

```
//////////////////////////////////////////////////////////////////////
//
//    Test routine for the Reminder class.
//
//////////////////////////////////////////////////////////////////////
#include "Gra.ch"
#include "Xbp.ch"
#include "Appevent.ch"
#include "Font.ch"
#include "FileIO.ch"

PROCEDURE Main
   LOCAL nEvent, mp1, mp2, oXbp
   SetAppWindow():useShortCuts := .T.

   ?
   ? "Enter a reminder and wait until the reminder pops up."

   oXbp := XbpPushButton():new(,, {10,10}, {96,24} )
   oXbp:caption  := "Remind Me"
   oXbp:activate := {|mp1,mp2,obj| RemindMe( obj ) }
   oXbp:create()

   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO
RETURN

PROCEDURE RemindMe( oPushBtn )
   LOCAL oThread := Thread():new()

   IF oPushBtn <> NIL
      oThread:atStart := {|| oPushBtn:disable() }
      oThread:atEnd   := {|| oPushBtn:enable()  }
   ENDIF

   oThread:start( {|| _RemindMe() } )
RETURN

//////////////////////////////////////////////////////////////////////
//
//    FrontEnd for the Personal Reminder
//
//////////////////////////////////////////////////////////////////////
#define ID_HOUR     1
#define ID_MINUTE   2
#define ID_TEXT     3

STATIC PROCEDURE _RemindMe
   LOCAL nEvent, mp1, mp2, oXbp
   LOCAL oDlg, drawingArea, oXbp1, aPos, aSize
   LOCAL oHrs, oMin, oMLE

   aSize    := {332,253}
   aPos     := AppDesktop():currentSize()
   aPos     := { (aPos[1]-aSize[1])/2, (aPos[2]-aSize[2])/2 }

   oDlg := XbpDialog():new( AppDesktop(), , aPos, aSize, , .F.)
   oDlg:taskList  := .F.
   oDlg:maxButton := .F.
   oDlg:border    := XBPDLG_DLGBORDER
   oDlg:title     := "Your Personal Reminder"
   oDlg:create()

   drawingArea := oDlg:drawingArea
   drawingArea:setFontCompoundName( FONT_HELV_SMALL )

   oXbp1 := XbpStatic():new( drawingArea, , {4,184}, {316,40} )
   oXbp1:caption := "Set time for reminder (Hour / Minute)"
   oXbp1:clipSiblings := .T.
   oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
   oXbp1:create()

   oHrs := XbpSpinbutton():new( oXbp1, , {92,4}, {48,20} )
   oHrs:setNumLimits( 0, 23 )
   oHrs:tabStop      := .T.
   oHrs:clipSiblings := .T.
   oHrs:create()
   oHrs:setName( ID_HOUR )
   oHrs:setData( Val( SubStr( Time(), 1, 2 ) ) )

   oMin := XbpSpinbutton():new( oXbp1, , {148,4}, {48,20} )
   oMin:setNumLimits( 0, 59 )
   oMin:tabStop      := .T.
   oMin:clipSiblings := .T.
   oMin:create()
   oMin:setName( ID_MINUTE )
   oMin:setData( Val( SubStr( Time(), 4, 2 ) ) + 1 )

   oMle := XbpMle():new( drawingArea, , {4,36}, {316,144} )
   oMle:clipSiblings := .T.
   oMle:ignoreTab    := .T.
   oMle:tabStop      := .T.
   oMle:create()
   oMle:setName( ID_TEXT )

   oXbp := XbpPushButton():new( drawingArea, , {4,4}, {72,24} )
   oXbp:caption      := "Save"
   oXbp:clipSiblings := .T.
   oXbp:tabStop      := .T.
   oXbp:activate     := {|| StartThread( oDlg ),                 ;
                            PostAppEvent( xbeP_Close,,, oDlg ) }
   oXbp:create()

   oXbp := XbpPushButton():new( drawingArea, , {248,4}, {72,24} )
   oXbp:caption      := "Close"
   oXbp:clipSiblings := .T.
   oXbp:tabStop      := .T.
   oXbp:activate     := {|| PostAppEvent( xbeP_Close,,, oDlg ) }
   oXbp:create()

   oDlg:show()
   SetAppFocus( oDlg )

   DO WHILE nEvent <> xbeP_Close
      nEvent := AppEvent( @mp1, @mp2, @oXbp )
      oXbp:handleEvent( nEvent, mp1, mp2 )
   ENDDO

   oDlg:destroy()
RETURN

/*
 * create a Reminder thread
 */
STATIC PROCEDURE StartThread( oDlg )
   LOCAL oThread, cText, nHour, nMinute

   cText   := oDlg:childFromName( ID_TEXT   ):getData()
   nHour   := oDlg:childFromName( ID_HOUR   ):getData()
   nMinute := oDlg:childFromName( ID_MINUTE ):getData()

   oThread := Reminder():new( cText, nHour, nMinute )

   oThread:start()
RETURN

/*
 * Save pending reminders
 */
EXIT PROCEDURE SaveReminders
   Reminder():save( "Remind.me" )
RETURN

/*
 * Load saved reminders
 */
INIT PROCEDURE RestoreReminders
   IF File( "Remind.me" )
      Reminder():restore( "Remind.me" )
      FErase( "Remind.me" )
   ENDIF
RETURN

//////////////////////////////////////////////////////////////////////
//
//    The Reminder class displays a message at a given point
//    in time on the screen.
//
//////////////////////////////////////////////////////////////////////
CLASS Reminder FROM Thread
   PROTECTED:
   CLASS VAR aThreads

   CLASS METHOD push
   SYNC CLASS METHOD pop

   METHOD execute, atEnd

   EXPORTED:
   CLASS METHOD initClass, save, restore

   VAR    nHour, nMinute, cText
   METHOD init , start  , notifyLoaded
ENDCLASS

CLASS METHOD Reminder:initClass
   ::aThreads := {}
RETURN self

CLASS METHOD Reminder:push( oReminder )
   AAdd( ::aThreads, oReminder )
RETURN self

CLASS METHOD Reminder:pop( oReminder )
   LOCAL nPos := AScan( ::aThreads, oReminder )
   ARemove( ::aThreads, nPos )
RETURN self

CLASS METHOD Reminder:save( cFileName )
   IF .NOT. Empty( ::aThreads )
      WriteStream( cFileName, Var2Bin( ::aThreads ) )
   ENDIF
RETURN self

CLASS METHOD Reminder:restore( cFileName )
   LOCAL cStream
   IF ReadStream( cFileName, @cStream )
      Bin2Var( cStream )
   ENDIF
RETURN self

METHOD Reminder:init( cText, nHour, nMinute )
   ::cText   := cText
   ::nHour   := nHour
   ::nMinute := nMinute
   ::thread:init()
RETURN self

METHOD Reminder:start
   ::push( self )
   ::setStartTime( 3600 * ::nHour + 60 * ::nMinute )
   ::thread:start()
RETURN self

METHOD Reminder:execute
   MsgBox( ::cText )
RETURN self

METHOD Reminder:atEnd
   ::pop( self )
RETURN self

METHOD Reminder:notifyLoaded
   ::thread:init()
   ::start()
RETURN self

**********************************************************************
* Read/write streams of data from/to file
*
* NOTE: cStream must be passed by reference
**********************************************************************
STATIC FUNCTION ReadStream( cFile, cStream )
   LOCAL nHandle := FOpen( cFile )
   LOCAL nFSize

   IF FError() <> 0
      RETURN .F.
   ENDIF

   nFSize  := FSeek( nHandle, 0, FS_END )
   cStream := Space( nFSize )
   FSeek( nHandle, 0, FS_SET )
   FRead( nHandle, @cStream, nFSize )
   FClose( nHandle )
RETURN ( FError() == 0 .AND. .NOT. Empty( cStream ) )

STATIC FUNCTION WriteStream( cFile, cStream )
   LOCAL nHandle := FCreate( cFile )

   IF FError() <> 0
      RETURN .F.
   ENDIF

   FWrite( nHandle, cStream, Len(cStream) )
   FClose( nHandle )
RETURN ( FError() == 0 )
```

---

## Service Applications
This chapter provides information on how to implement services
in Xbase++.

Services are a special kind of applications that may be invoked automatically
by the operating system when it boots. Services are therefore suitable for
implementing Server Applications, such as Web Servers or Database Servers,
that may run unattended on Windows versions capable of running service
applications, like Windows NT, Windows 2000 and Windows XP.

Controlling services

Implementing services

Your Xbase++ comes with two samples demonstrating the programming, debugging 
and usage of services. Please have a look at

```
  \source\samples\apps\simpleservice\readme.txt
```
and

```
  \source\samples\apps\httpservice\readme.txt
```

---

### Controlling services
This chapter discusses the basic functionality of a service control
application. Please refer to the reference documentation of the
ServiceController() class for details, further reading and an example.

Since services normally start during system startup, they are not controlled
like ordinary GUI applications that provide a user interface.
A user starts and executes such applications by double clicking their
icon. Service applications, in contrast, are controlled by the Service
Control Manager (SCM). It is the responsibility of the SCM to forward any
control request to a specific service.

**Install and uninstall**

A service application must be installed so that the operating system knows
of its existence and recognizes the service in future. The user who is
installing (and uninstalling services of course) must be logged in as
System Administrator.

To install a service means in technical terms that the service application
is simply registered in the Windows Registry. In Xbase++, this is a task
of the ServiceController() class which provides an interface for (un)installing 
services. When the operating system boots, the SCM simply iterates through 
the respective registry entries and
tries to start all service applications that are scheduled to run immediately
after system startup.

It must be emphasized that the installation of a service is complete when
data required to start a service is entered in the Registry. However,
there is no data validation at this stage. Whether or not data is correct
is determined only when a service is started, not when it is installed.
A common error at installation is, for example, a lack of security rights
of the user account under which a service is scheduled to be started.

When installing a service, its behaviour may be specified. It is possible,
for example, to force a system reboot with the last known working
configuration when a single service fails to start.

When a service is no longer needed, it can be uninstalled. This removes it
from the Windows Registry and the application is no longer executed 
during system startup.

**Security rights**

By default, services exist in a special account named *LOCAL ACCOUNT*
when being started. This must be taken into account when deploying service
applications. Services must not use any resources unavailable in this
environment, like network resources, for example. As a rule of thumb,
services programmed with Xbase++ should be deployed on a local drive and
the entire Xbase++ runtime environment should be accessible for
the service application. This requires the environment variables *PATH*
and *LIB* to point to the location of the Xbase++ runtime libraries.

It is possible, however, to run a service under a different account. In this
case it must be installed accordingly and, again, security issues must be
taken care of. An account under which a service is executed must gain the
rights *Log on as service*, otherwise the start of the service fails.

**Control requests**

A service is running immediately after system startup since the SCM
sends a *Start* Control Request to the service. If the service is
successfully started, it changes its state from *Stopped* to
*Running*. A service may then be stopped by instructing the SCM to
pass a *Stop* Control Request to the service. Sending *Start* and
*Stop* requests via SCM to a service is usually done during maintenance
and, of course, development of services.

The state *Running* of a service indicates that it is successfully
started by the SCM. The service keeps this state until it receives a new
Control Request from the SCM that changes this state. It is important
to know that the operating system does not grant any mechanism to detect
whether or not a particular service is still alive. If, for example, a
runtime error occurs after a service is started, the service keeps the
state *Running* even if it may have terminated. Thus, a service's state
reflects the last control message received by a service and does not
necessarily indicate its current state in traditional way.

This fact must be taken into account when developing and analyzing service
applications. An unpredictable error resulting in a runtime
error cannot be detected as in ordinary applications. The state
of a service is only changed by passing Control Requests via the SCM.

Refer to the documentation of ServiceController() for details.

---

### Implementing services
This section discusses the basic functionality of a service application.
Please refer to the class description of ServiceApp() for details, 
further reading and an example.

**Service startup**

Ordinary applications are started by double clicking their icon.
The operating system then loads the application into memory, spawns a
new process and calls the initial procedure or function. The application
then gains control over the new process.

Services work in a similar way. Instead of double clicking an icon, however,
the operating system's Service Control Manager spawns a new process, forces
the executable to be loaded and calls the executable's entry point. After
this, the SCM waits for an acknowledgement from the service.

If there is no acknowledgement within a certain period of time (usually
30 seconds) the Service Control Manager kills the service process and raises the 
message that the service does not respond.

When a service has acknowledged its startup procedure, it changes its state
to *Running* and can be controlled by the SCM until the service is
terminated.

**Callbacks for Control Requests**

Since a service application can be controlled by the SCM, it must know how
to react to Control Requests received by the SCM. For example, a service
application must know what functions or
procedures to execute as a reaction to a *Stop* and *Start*
Control Request. That means, a service application must register
callbacks prior to returning control back to the SCM.

Only after callback functions are registered, a service application
can return control to the SCM. The SCM then calls
the function registered as the entry point of the service.

---

## ActiveX Overview
This chapter describes the classes and functions used to integrate
COM/ActiveX components into Xbase++ applications.

The chapter is organized by subject. It begins defining the 
terms used and touching the issues involved setting up a development 
or client machine. The remaining subjects explain how COM/ActiveX
components can be used in Xbase++ applications. They provide a good
starting point for developers new to the COM/ActiveX component
technology.

Installation and deployment

Basic usage

Reacting to COM/ActiveX events

Using ActiveX controls

Handling errors

Using COM/ActiveX constants and types

Terms and definitions

**Note:** This document does not deal with COM/ActiveX component-specific
features and behaviour.
Please consult the documentation that comes with your specific COM/ActiveX
component to learn how it operates.

---

### Installation and deployment
A COM/ActiveX component must be installed on the computer before it can
be used in an Xbase++ application. COM/ActiveX components usually come as
binary files with a specific extension (.OCX). In addition,
the component must be registered with the operating system.

The installed COM/ActiveX component can be found in the Windows registry. 
They are listed under the key HKEY_CLASSES_ROOT in the 
form ApplicationName.ObjectName.Version.

**Installing a COM/ActiveX component**

A COM/ActiveX component usually comes as part of an installation package, that
should always be used to install the component on a computer. If this is not 
possible, then all used COM/ActiveX components must be distributed with the 
Xbase++ application. The required binary files may reside in the folder 
<WINDOWS>\SYSTEM32. Alternatively, the files can be installed alongside 
the application they are used with.

**Note:**
Unless a COM/ActiveX component is used by several applications, it is 
recommended to install the component in the same folder as the 
Xbase++ application.

Registration of a COM/ActiveX component is taken care of by the utility 
REGSVR32.EXE which is shipped with the Windows operating system.
To register a COM/ActiveX component, the utility must be used
as follows:

```
  REGSVR32 <mycomponent.ocx>
```
To deregister a COM/ActiveX component prior to removing it from
a computer, use REGSVR32 as follows:

```
  REGSVR32 /u <mycomponent.ocx>
```

---

### Basic usage
**Identifying COM/ActiveX components**

Every installed COM/ActiveX component is listed in the Windows registry under the 
key HKEY_CLASSES_ROOT. It appears as follows:

```
ApplicationName.ObjectName.Version
```
Additionally, all of those keys have a subkey called CLSID. The default value 
of this subkey can also be used to identify the COM/ActiveX component. The
Microsoft Word Application can be accessed in the following way, for example:

```
  oWord := CreateObject( "{000209FF-0000-0000-C000-000000000046}" )
```
**Creating COM/ActiveX components**

A COM/ActiveX component can be created using the function 
*CreateObject()*. *CreateObject()* returns 
an object of class *AutomationObject()*, 
which is connected to the newly created COM/ActiveX component.
The Xbase++ application then uses the AutomationObject to interoperate 
with the COM/ActiveX component.

The functionality made available by a COM/ActiveX component may actually 
be supplied by another (non-Xbase++) application! Often, the AutomationObject
obtained through *CreateObject()* can be used to control the
supplying application itself. This process is known as Automation
and is illustrated in the following example.

```
#pragma library( "ascom10.lib" )
PROCEDURE MAIN
   LOCAL oWord

   //
   // Create a new Word application.
   // The object returned can subsequently be used to
   // automate the new copy of Word.
   //
   oWord := CreateObject( "Word.Application" )
   IF NIL == oWord
      ? "Error"
      ? ComLastError()
      ? ComLastMessage()
      WAIT
      RETURN
   ENDIF
   oWord:quit()
RETURN
```
**Using existing COM/ActiveX components**

For accessing a COM/ActiveX component that has already been created,
the function *GetObject()* is used. A character string passed as a parameter identifies
the class of the COM/ActiveX component. Similar to the function
*CreateObject()*, *GetObject()* returns an instance
of class *AutomationObject()*.

If a corresponding COM/ActiveX component has not been created yet,
then GetObject() creates a component, applying the same method
as CreateObject().

```
#pragma library( "ascom10.lib" )
PROCEDURE MAIN
   LOCAL oWord

   //
   // Access an existing Word Application.
   // Run a new copy of Word only if it
   // hadn't been started yet
   //
   oWord := GetObject( NIL, "Word.Application" )
   IF NIL == oWord
      ? "Error"
      ? ComLastError()
      ? ComLastMessage()
      WAIT
      RETURN
   ENDIF
   oWord:quit()
RETURN
```
**Accessing COM/ActiveX functionality**

Similar to an object in Xbase++, a COM/ActiveX component offers
functionality through methods and properties. Xbase++ provides
access to the properties and methods of a COM/ACtiveX component
through the class *AutomationObject()*.
Whenever a COM/ActiveX component is requested using functions such
as *GetObject()* or *CreateObject()*, the component will be 
supplied as an instance of class AutomationObject.

To invoke a method on an COM/ActiveX component, an application calls 
a method of the AutomationObject. The AutomationObject then
forwards the method call to the COM/ActiveX component to which it is
connected to. It also takes care of converting parameters and handling
errors that may result from the COM/ActiveX method invoked.
An AutomationObject always provides the same methods as the connected
COM/ActiveX component.

Similarly, the AutomationObject provides a member variable of 
the same name for each property provided by the connected 
COM/ActiveX component. Reading or writing the value of a COM/ActiveX 
property is done through manipulation of the AutomationObject's 
member variable.

```
#pragma library( "ascom10.lib" )
PROCEDURE MAIN
   LOCAL oWord

   oWord := GetObject( NIL, "Word.Application" )
   IF NIL == oWord
      ? "Error"
      ? ComLastError()
      ? ComLastMessage()
   ENDIF

   //
   // Use the AutomationObject to
   // access the COM/ActiveX property
   // "visible"
   //
   oWord:visible := .T.

   WAIT

   //
   // Use the AutomationObject to
   // call the COM/ActiveX method
   // "quit"
   //
   oWord:quit()

RETURN

```
**Multi-parameter properties**

COM/ActiveX components sometimes implement properties that
use multiple parameters. Such a property can be seen as
a member variable that stores a complex type and thus
requires additional information to manipulate its value.
The cells contained in a spreadsheet document may be
maintained as a multi-parameter property, for example. 
In Xbase++, the syntactical equivalent to such a property 
is a method. Consequently, an application uses methods 
of the connected AutomationObject to access the 
multi-parameter COM/ActiveX property. The special method
*:getProperty()* is used whenever you intend to retrieve the value of the
property. Alternatively, a method call can be performed to
obtain the property value. This is similar to calling 
an ACCESS method defined for a member variable directly.

To write the value of a multi-parameter COM/ActiveX
property, the method *:setProperty()* must be used.

```
#pragma library( "ascom10.lib" )
PROCEDURE MAIN()
   LOCAL oExcel, oSheet, oCell

   oExcel := CreateObject( "Excel.Application" )
   IF NIL == oExcel
      ? "Error"
      ? ComLastError()
      ? ComLastMessage()
   ENDIF
   oExcel:visible := .T.

   oSheet := oExcel:workbooks:add():activeSheet

   //
   // Access the property "cells" that takes two
   // parameters. Syntactically, this looks like
   // a method call. In this case, the value of
   // the property is another AutomationObject.
   // Alternatively, the following code can
   // be used:
   //   oSheet:getProperty( "Cells", 1, 1 )
   oCell := oSheet:Cells( 1, 1 )

   //
   // Manipulate the AutomationObject retrieved
   //
   oCell:Value := "Hallo"

   WAIT

   oExcel:quit()

RETURN
```

---

### Reacting to COM/ActiveX events
Similar to the callback slots provided by the Xbase Parts,
COM/ActiveX components often use events to communicate with 
the user of the COM/ActiveX component. The additional functionality 
required to react to COM/ActiveX events is provided by the class
*ActiveXObject()*, which is derived from class *AutomationObject()*.

To react to a COM/ActiveX event, the Xbase++ application needs to 
supply a code block which is evaluated when the event is fired. 
The code block must be assigned to a callback slot that has the 
same name as the COM/ActiveX event.

Alternately, a callback method for processing the
COM/ActiveX method can be defined in a class derived
from class ActiveXObject. The callback method must
have the same name as the associated COM/ActiveX
event. It is called automatically whenever the
COM/ActiveX event is fired.

**Creating objects of class ActiveXObject**

Instances of class ActiveXObject can be created in one of two ways.
To create an object from scratch, use the class method
*:create()*. 
To use an object which has been previously created (via the functions
CreateObject() or GetObject()), a cast to an object of a dedicated 
class ActiveXObject must be created. For this, the method
*:dynamicCast()* is provided. This method accepts the name or class object of 
the target class as a parameter.

```
#pragma library( "ascom10.lib" )
PROCEDURE MAIN
   LOCAL oWord, cMsg

   oWord := GetObject( NIL, "Word.Application" )
   IF NIL == oWord
      ? "Error"
      ? ComLastError()
      ? ComLastMessage()
   ENDIF

   oWord:visible := .T.

   //
   // Cast AutomationObject to instance of class
   // ActiveXObject. This is a prerequisite for
   // being able to react to COM/ActiveX events
   //
   oWord := oWord:dynamicCast( "ActiveXObject" )

   //
   // Assign a code block to the callback slot of
   // the "quit" COM/ActiveX event
   //
   oWord:quit := { || MsgBox("Word sent quit event") }

   cMsg := "Close Word to see the message box. "
   cMsg += "Push button to continue"

   WAIT cMsg

RETURN
```

---

### Using ActiveX controls
COM/ActiveX components can be used to extend the capabilities
of an Xbase++ application in many ways. In addition to the
functionality provided by automation, developers can 
use COM/ActiveX components to extend the user interface of
their applications. If a COM/ActiveX has a visual representation, it
is called an ActiveX control.

In Xbase++, ActiveX controls are utilized using objects of class 
XbpActiveXControl. The class is derived from the class ActiveXObject and 
implements the functionality required for embedding visual 
ActiveX controls into an application. Using objects of the
class is very similar to using an ordinary Xbase Part. Please
be referred to class 
*XbpActiveXControl()* for more
details and an example.

Xbase++ provides several Xbase Parts which internally use ActiveX
controls. The following Xbase Part classes 
are derived from XbpActiveXControl and can be studied
for didactic purposes. Their implementation can be found
in the file \source\runtime\dui\axctrls.prg.

*XbpHtmlViewer()*
is a wrapper class for the Microsoft Internet
Explorer ActiveX control.

*XbpRtf()*
is a wrapper class for the Microsoft RTF ActiveX control.

*XbpStatusBar()*
is a wrapper class for the Microsoft Status Bar ActiveX control.

*XbpToolBar()*
is a wrapper class for the Microsoft Tool Bar ActiveX control.

To find out which ActiveX controls are installed on your computer,
either check the Registry or use the FormDesigner application
(XPPFD.EXE). Select the "ActiveX Control" entry from the "XbaseParts"
menu to view a list of controls installed. For more information about 
how ActiveX control installation affects the Registry of a computer, 
inspect the chapter 
Installation and deployment

---

### Handling errors
**Obtaining error information**

The Xbase++ runtime system maintains an internal error status for
operations performed by the automation sub-system. The functions
*ComLastError()* and
*ComLastMessage()* can be used to
determine the error status of the last COM/ActiveX operation
performed. This information is useful in situations where
the reason for a certain error is not readily obvious.

If the functions *GetObject()* or *CreateObject()* fail, the 
value NIL is returned, for example. To get information about the
reason why the COM/ActiveX component could not be created or accessed, 
*ComLastError()* and/or 
*ComLastMessage()* should be used.

**Runtime errors**

If an error occurs involving a COM/Active component, a regular
Xbase++ runtime error is generated.

When using COM/ActiveX, common causes for runtime errors are:

- Attempting to access non-existing methods or properties of
a COM/ActiveX component

- Attempting to assign a code block to a non-existing event
callback slot

- Passing incorrect parameters to a COM/ActiveX method or property

- Using a COM/ActiveX component or control that is not installed
on the computer or that is installed incorrectly

- Attempting to perform an operation that violates
an internal protocol of the COM/ActiveX component. For instance,
a connection object may not support sending data if the 
network is currently unavailable. Such prerequisites should
be listed in the documentation that accompanies the COM/ActiveX
component.

**Catching errors**

COM/ActiveX-specific errors are in no way different from the
errors raised from other run-time system components. To handle
runtime errors generated by COM/ActiveX, the normal
error-handling strategies can be applied. In most cases, this
involves using a BEGIN SEQUENCE..END control structure to
protect sensitive code. Furthermore, a code block that calls
a custom error routine is often specified via the function 
*ErrorBlock()*.

The following code snippet illustrates how an application might
handle the case that an ActiveX control cannot be created.
The code was taken from the example 
\SOURCE\SAMPLES\ACTIVEX\ACROBAT\MAIN.PRG.

```
   (...)

   oControl := XbpActiveXControl():new( oForm:drawingArea )
   oControl:CLSID := "{CA8A9780-280D-11CF-A24D-444553540000}"

   // Create ActiveX control. Use BEGIN/END
   // SEQUENCE to handle eventual errors, eg.
   // due to a missing component.
   bOldError := ErrorBlock( {|e| Break(e)} )

   BEGIN SEQUENCE
      oControl:create(,, {10,60},{610,370} )
   RECOVER USING oError
      ErrorBlock( bOldError )
      MsgBox( "Error creating ActiveX control. Please make sure" + CRLF +;
              "Acrobat Reader is installed on your computer.",           ;
              "Acrobat Reader Sample" )
      QUIT
   END SEQUENCE

   ErrorBlock( bOldError )

   (...)
```

---

### Using COM/ActiveX constants and types
COM/ActiveX components often define certain values to be used as 
property values or method parameters. These values are defined
in the COM/ActiveX component's type library and are similar to
#define values in Xbase++. A utility program is included to
generate Xbase++-include files which contain define values for 
the contants defined by a certain COM/ActiveX component.

**Generating an include file for a COM/ActiveX component**

The Xbase++ utility *TLB2CH.EXE* can be used to create Xbase++ 
header files with the contants defined by COM/ActiveX components. Once the utility 
has been run, each COM/ActiveX constant is represented by a #define 
value that can be used in application code.

Although constants in Xbase++ are to be defined in upper case only,
with the usage of TLB2CH.EXE an exception is introduced to this 
convention. Since the constants are taken as defined by the COM/ActiveX
component developer, therefore, the #define values generated by 
TLB2CH.EXE will appear in mixed or lower case. This is done for
compatibility with code written for other development systems.

**Using colors**

Some ActiveX controls allow to specify colors as property values
or method parameters. The color values used with ActiveX differ 
from the colors used in Xbase++. The function
*AutomationTranslateColor()*
must be used to convert Xbase++ color values to COM/ActiveX
colors and vice versa.

**Note:** The class *XbpActiveXControl()* automatically
converts the color values used with the methods 
*:setColorFG()*,
*:setColorBG()* and *:setPresParam()*.
Consequently, the function *AutomationTranslateColor()* does not 
have to be used to specify the foreground or background color
of an ActiveX control!

**Using images**

If images, such as bitmaps, are used by a COM/ActiveX component,
these images are often handled in an image format different from
that used in Xbase++. Instead of maintaining 
image data via data buffers or handles, COM/ActiveX components often 
use a dedicated COM component named IPicture for that purpose. The 
methods XbpBitmap:getIPicture() and XbpBitmap::setIPicture()
are provided for manipulating IPicture COM components
in an Xbase++ application. Similar methods exist within the 
*XbpIcon()* class.

**Using fonts**

COM/ActiveX components often use a dedicated COM component named 
IFont for the purpose if maintaining fonts. The 
methods *:getIFont()* and
*:setIFont()* are provided for 
manipulating IFont COM components in an Xbase++ application.

**Note:** The class *XbpActiveXControl()* automatically
handles fonts through the methods
*:setFont()* and *:setFontCompoundName()* Consequently, 
using *:getIFont()* and *:setIFont()* is rarely
required when working with ActiveX controls!

---

### ActiveX - Terms and definitions
**ActiveX (also OCX)**

A component technology that builds on the Component Object Model (COM).
ActiveX enables software components to interact with one another, 
irrespective of the development system the components are implemented
with. The term "ActiveX" is often used interchangeably with "OCX" and
"ActiveX control". However, in these cases, specific components that use
ActiveX are being referred to.

**Automation**

The process of programmatically controlling another application via 
COM. Using Automation, an Xbase++ program can use MS Office
applications to create and manipulate office documents, 
for example. Automating an application usually involves running an 
instance of the application in memory, and then calling upon the 
application's object model to perform various tasks in the application. 
The controlling program utilizes the application's object model through 
one or more COM/ActiveX component.

**Class Identifier (CLSID)**

Unique identifier of a COM/ActiveX class or component. A CLSID is
a character string of following form:

```
"{000209FF-0000-0000-C000-000000000046}"
```
This CLSID identifies the Microsoft Word application, for example.
CLSIDs can be used to specify the COM/ActiveX class of an component
to be created via functions such as *CreateObject()*.
Also see *ProgID*

**Component**

A modular software routine that can be combined with other
components to form an overall program. In the context of
COM/ActiveX, the term refers to a software module compiled
and linked to be shared through the mechanisms described by COM. 
Such a component is usually distributed as an .OCX file.

**Component Object Model (COM)**

The Component Object Model defines the underlying mechanims used
to implement and utilize COM/ActiveX components. An implementation
of the COM specification is built into the Windows operating 
system.

**Dispatch ID (DISPID)**

A numeric value that identifies a property or method of a COM/ActiveX
component. DISPIDs are used with the method AutomationObject:Invoke(),
for example.

**In-process component**

A COM/ActiveX component that is executed in the same process as the
application that uses it. ActiveX controls are usually created
as in-process components.

**License**

User- or installation-specific information required to create a
COM/ActiveX component. The license is supplied by the COM/ActiveX 
component's vendor. See the function AutomationRequestLicenseKey()
for further information.

**Out-of-process component**

COM/ActiveX component that is executed within a separate process.
Automation usually involves utilizing one or more out-of-process
components.

**Programmatic identifier (ProgID)**

A character string that identifies a COM/ActiveX class or component.
ProgIDs are listed in the Registry under the key HKEY_CLASSES_ROOT and
have the form:

```
ApplicationName.ObjectName.Version
```
ProgIDs provide a human-readable interface to the CLSIDs used within
the operating system. If a COM/ActiveX class needs to be specified
to a function or method in Xbase++, the application may either specify
a CLSID or a ProgID. For version independence and better readability,
it is recommended to use ProgIDs instead of CLSIDs.

**Property**

Instance variable of a COM/ActiveX component, equivalent to 
a member variable (IVar) of an Xbase++ object.

**Reference counter**

Internal mechanism of COM to manage the life cycle of a COM/ActiveX 
component. An component's reference counter is used to track if the 
component is being used or not. The Xbase++ runtime system takes care of
managing the life cycle of the COM/ActiveX components created.

**Type library**

A part of a COM/ActiveX component that holds information about the
properties and methods defined. The type library also contains the 
definition of the types used with a COM/ActiveX component.

---

## Information for Clipper Programmers
This chapter provides information for programmers planning to port
existing Clipper applications to Xbase++. Although Xbase++ is based
on the Clipper language, certain differences exist due to compiler
technology and differences between DOS and a 32bit operating system.

Differences in the preprocessor and compiler

Differences between Clipper '87 and Xbase++

Differences between Clipper 5.x and Xbase++

New functions in Xbase++ (unknown in Clipper)

Differences between Class(y) and Xbase++

Using the mouse

---

### Differences in the preprocessor and compiler
The results of the Xbase++ and Clipper preprocessors and compilers
differ in some very special situations. The following code examples show
some situations where the Clipper preprocessor or compiler deviates from
the Xbase++ preprocessor or compiler.

**Command options**

Using reserved function names as options in user-defined commands can
lead to problems with the preprocessor in Xbase++. For example:

```
   #command @ <row>, <col> MYCOMMAND <expr> [MIN <min>] [MAX <max>] ;
         => MyFunction( <row>, <col>, <expr>, <min>, <max>)
```
This command is translated correctly unless the function Min() or Max()
is used for the optional parameters <min> and <max>. The following would
not be permitted in Xbase++:

```
   @ 10,20 MYCOMMAND "DoSomething" MIN Min(10,x)
```
In this case, the keyword used as part of the option of the command is
identical to the keyword for the optional parameters. This is not
permitted in Xbase++.

**Numeric constants**

Numeric constants can be programmed in Xbase++ using decimal, hexadecimal
or scientific notation. Clipper understands only decimal notation.
The following constants are valid in Xbase++:

```
     3.1415926     // decimal
     0xFF          // hexadecimal
     10.1E-10      // scientific
```
**PARAMETERS statement**

With the PARAMETERS statement, the Xbase++ compiler is more strict than
Clipper. The statement is used to declare formal parameters for functions
or procedures as variables of the PRIVATE storage class (Clipper '87).
Since PARAMETERS is an executable statement, it may only be used **after**
lexical variable declarations like LOCAL or STATIC. For example:

```
    // Permitted                // Not permitted
    PROCEDURE MyProc            PROCEDURE MyProc
       LOCAL cString               PARAMETERS p1, p2
       PARAMETERS p1, p2           LOCAL cString

       <Code>                      <Code>
    RETURN                      RETURN
```
**Note:** In Xbase++, formal parameters should not be declared using
PARAMETERS. Instead, a comma-separated list of parameters should be
written within parentheses when declaring procedures, functions or
methods:

```
    PROCEDURE MyProc( p1, p2 )
       LOCAL cString

       <Code>
    RETURN
```
**Alias operator**

In Xbase++, only one variable identifier or the macro operator may be
specified after the alias operator for dynamic memory variables M-> or
MEMVAR-> and field variables FIELD->. An expression, with or without
parentheses, cannot be used in these cases.

```
   MEMVAR->(&cField)           // is supported in Clipper,
   FIELD->(&cField)            // but not in Xbase++
```
Correct in Xbase++:

```
   MEMVAR->&(cField)
   FIELD->&(cField)
```
**Macro operator &**

When the macro operator is used within code blocks, Xbase++ always
employs what is called "late evaluation". This can lead to different
results in special cases. For example:

```
   LOCAL  oTBrowse, oTBColumn, i
   PRIVATE cFieldName

   USE Customer NEW
   oTBrowse:= TBrowseNew()

   FOR i:=1 TO FCount()
      cFieldName := FieldName(i)
      oTBColumn  := TBColumnNew( cFieldName, {|| &cFieldName } )
      oTbrowse:addColumn( oTBColumn )
   NEXT
```
The intention of this program code is to create a TBrowse object that
displays columns for all fields in a database. The field name is
assigned to a PRIVATE variable that is macro-expanded within the code
block. In Clipper, "early evaluation" occurs and the code block
references the field whose name is contained in the PRIVATE variable
*cFieldName* when the code block is created. In Xbase++, the macro
expression is only evaluated when the code block is evaluated. Because
of this, all columns in the TBrowse object display the contents of the
last field, since its name is contained in the variable *cFieldName*
after the FOR...NEXT loop terminates. The following would be the correct
code to use in this situation under Xbase++:

```
      oTBColumn  := TBColumnNew( cFieldName, &("{||"+cFieldName+"}") )
```
In this case, "early evaluation" is forced because the code block is
first created as a character string and then macro-expanded. The code
block then contains a reference to the actual field variable and not to
the PRIVATE variable *cFieldName*.

The creation of file names with consecutive numbers as extension can be
solved in Clipper in the following way:

```
   PRIVATE nNumber := "1"

   RESTORE FROM SaveFile.&nNumber
```
This macro expression is not valid in Xbase++. It must be recoded, for
example by first assigning the file name to a variable and then using the
variable as command parameter:

```
   PRIVATE nNumber   := "1"
   PRIVATE cFileName := "SaveFile.&nNumber"

   RESTORE FROM &cFileName
```
If a syntax error is reported when a Clipper program is compiled in
Xbase++, the Xbase++ preprocessor output should be checked to see if it
has generated the correct code. The output of the preprocessor can be
written to a PPO file using the compiler option /p.

```
   USE &(dictionary->cFilename)
```
The line above can be used in Clipper to open a file (cFilename) whose
name is stored in a database (dictionary). The Xbase++ preprocessor
converts &(...) to a character string. The correct code for Xbase++ is:

```
   USE (dictionary->cFilename)
```
**Array operator [ ]**

The array operator is called index operator in Xbase++ and is not restricted 
to values of data type Array, but can also be used for character strings, numerics
or Objects. In this case, the operator retrieves a single character of a string at 
a specific position, the bit value from a numeric or the exported member variable
of the object. Using the index operator for Strings increases performance dramatically.

```
   LOCAL cName := "Xbase++"

   cChar := SubStr( cName, 3, 1 )   // Clipper style

   cChar := cName[3]                // Xbase++ style
```
**Substring operator $**

The substring operator is not restricted to values of data type Character, but
can also be used to check if a value is stored in an array. If the
right operand is a value of data type Array, the operator searches the
value of the left operand in the array and returns .T. (true) if the
value is found, otherwise it returns .F. (false). This is valid code in
Xbase++, but not in Clipper:

```
   ? 2     $ {2,4,6}                // result: .T.
   ? 4     $ {{1,2},{4,6}}          // result: .T.

   ? {1,6} $ {1,2,4,6}              // result: .T.
```
**Reference operator @**

Clipper allows the following:

```
   x := IIf( y, @param, z )
```
When this code is compiled and executed under Clipper, x contains a
reference to param if y equals .T. (true). This is not the case in
Xbase++.

On the other hand, with Xbase++, any variable can be passed by reference
to functions, procedures or methods. This includes array elements,
member variables and field variables. The following function calls are
allowed with Xbase++ but not with Clipper:

```
    MyFunc( @Customer->Name )
    MyFunc( @oTBrowse:colorSpec )
    MyFunc( @aArray[3,12,5] )
```
**#define __XPP__**

The Xbase++ compiler defines the constant __XPP__. This allows the maintenance
of different source code within a single PRG file when it is to be compiled
by Clipper and Xbase++.

```
    #ifdef __XPP__
       <Xbase++ Code>
    #else
       <Clipper Code>
    #endif
```
**#pragma**

The Xbase++ compiler knows pragmas which do not exist in Clipper.
A pragma is a directive that toggles compile switches at compile time.
This allows a particular compile switch for a single
line in a PRG file to be set or unset.

---

### Differences between Clipper '87 and Xbase++
**Optimization of logical expressions:** When compiling Clipper '87
programs Xbase++ uses the same short-cut optimization for logical
expressions like Clipper 5.x:

```
    IF <ExprA> .AND. <ExprB>
       // <ExprB> is not executed if <ExprA> == .F.
    ENDIF

    IF <ExprA> .OR. <ExprB>
       // <ExprB> is not executed if <ExprA> == .T.
    ENDIF
```
Use the compiler switch /z to disable short-cut optimization when
compiling Clipper '87 programs with Xbase++. As an alternative the
short-cut optimization can be activated|deactivated for a single line of
code using *#pragma Shortcut(OFF|ON)*.

**Alias names:** With Clipper '87, alias names consisting only of
a single letter can be specified in the USE command. With Xbase++, this is
only permitted for letters above "M". For example, the following
lines cannot be used with Xbase++ since they raise a runtime error:

```
    USE Test1 ALIAS A
    USE Test2 ALIAS K
```
Instead, the correct program code for Xbase++ would:

```
    SELECT A
    USE Test1
    SELECT K
    USE Test2
```
In general, it is recommended to use alias names with more than one
letter.

---

### Differences between Clipper 5.x and Xbase++
The most important aspect when porting a Clipper program to Xbase++ is
given by the fact that the first routine of an Xbase++ application must
be called MAIN. Without a MAIN procedure, the linker cannot determine
the entry point in the program and the executable file cannot be loaded.

Program code located outside a FUNCTION or PROCEDURE declaration is
automatically associated with the MAIN procedure by the Xbase++
compiler. Because of this, there can be only one PRG file with program
code located outside FUNCTION or PROCEDURE declarations. Otherwise the
MAIN procedure appears to be declared multiple times and an executable
file is not created.

The second point to keep in mind is that Xbase++ programs always run in
multiple threads. The thread executing implemented program code has
the highest priority. It receives CPU access on preference by the
operating system. This is why permanently polling DO WHILE loops should
be avoided. For example:

```
   DO WHILE Inkey() <> 0
      <program code>
   ENDDO
```
Querying the keyboard in this way leads to permanent polling since there
is no wait state in the loop. This is allowed under DOS but contradicts
the architecture of a pre-emptive operating system. The above loop
must be coded with Xbase++ as follows:

```
   DO WHILE Inkey(0.1) <> 0
      <program code>
   ENDDO
```
Now, the loop has a wait state of 1/10th of a second. This is sufficient
to guarantee that all threads of a program will be executed. A Clipper program
should be searched for DO WHILE loops which do a permanent polling and
provide no wait state. Some functions accept a parameter to achieve a
wait state. Another possibility for this is the *Sleep()* function.

The following table gives an overview of the commands that can lead to
incompatibilities when a Clipper program is compiled using Xbase++.

| Differences in commands |  |
|---|---|
| Clipper | Xbase++ |
| CALL | Not available |
| COPY..TO..SDF | Xbase++ uses SDF as file extension for a structure extended SDF file |
| DIR | Not available |
| LABEL FORM | Not available |
| REPORT FORM | Not available |
| SET FORMAT | Not available |
| SET FUNCTION | Not available |
| SET TYPEAHEAD TO 0 | Not allowed (min 10, max unlimited) |
| KEYBOARD Chr(0) | Chr(0) is ignored |
| RESTORE FROM | Existing MEM files cannot be read |
| RUN | Starts a new command shell |
| FRM file | The FRM file format is not supported |
| LBL file | The LBL file format is not supported |
| MEM file | The MEM file format is not supported |

When using commands to import or export data the features of a
corresponding Xbase++ DatabaseEngine (DBE) must be taken into
consideration. DBEs are loaded implicitly when commands are used.
This applies to commands like COPY TO ... SDF or APPEND FROM ... SDF. The import
or export file, respectively, is maintained by a DatabaseEngine which is
loaded into memory if it is not found. In the case of the SDF format this is
the SDF Datebase Engine. It creates a structure-extended file with the
extension 'SDF'. For this reason, the following code is not allowed:

```
    USE Customer
    COPY TO Customer.sdf SDF
```
In this case, the Xbase++ SDFDBE implicitly creates the structure-extended
file 'Customer.sdf'. It has the same name as the target file.
As a result, a runtime error is raised. At this point, it is recommended to
all Clipper programmers to read the specifications of
the "Xbase++ DatabaseEngines"
in the Xbase++ documentation. The
Xbase++ DBEs differ in many aspects from Clipper's RDDs.

Xbase++ differs from Clipper in that keyboard entries are registered in
the event queue. The command SET TYPEAHEAD TO 0 in Xbase++ causes all
events in the event queue to be deleted. The number of events in the
event queue cannot be set to 0, since this would lead to a
system halt. The minimum number of events that can be stored in the
event queue is ten.

The KEYBOARD command is translated to a keyboard event that is added to
the event queue. The character Chr(0) is an invalid event and is ignored.
This can lead to problems in Clipper programs which use Chr(0) for
setting the return code of the Lastkey() function to a defined value.
If this is the case, another character must be used for this purpose,
e.g. Chr(255). An alternative is also given by the preprocessor:

```
    #xtranslate KEYBOARD( Chr(0) )   =>  KEYBOARD Chr(255)
    #xtranslate KEYBOARD Chr(0)      =>  KEYBOARD Chr(255)
    #xtranslate Lastkey() == 0       =>  Lastkey() == 255
    #xtranslate Lastkey() = 0        =>  Lastkey() == 255
```
The MEM file format is not supported by Xbase++. This means existing MEM
files cannot be read. In Xbase++, XPF files replace MEM files. Objects, arrays
and code blocks can be stored using this file format as well as
character, date, numeric and logical data types. This opens a
completely new dimension for communicating between workstations on a
network. Using the XPF file format, code blocks can be exchanged between
two workstations.

| Differences in functions |  |
|---|---|
| Clipper | Xbase++ |
| AEval() | Fifth parameter determines whether array elements are passed by reference to the code block |
| CurDir() | Returns or changes the current directory |
| Not available | CurDrive() returns or changes the current drive |
| File() | Includes second parameter "D", "H", "S" |
| FkLabel() | Not available |
| FkMax() | Not available |
| NoSnow() | Not available |
| ReadKey() | Not available |
| SetBlink() | Only available in full screen mode (VIO mode) |
| SetColor() | Intensity attribute is supported for background color |
| Word() | Not available |

In Xbase++, the function AEval() accepts a fifth parameter that is a
logical value. This specifies whether array elements are passed by
reference or by value to the code block. The following line creates an
array and fills the 10 elements with their corresponding indexes:

```
   aArray := AEval( Array(10), {|x,i| x:=i },,, .T.)
```
The functions CurDir() and File() have expanded functionality in Xbase++
(compared to Clipper). The additional function CurDrive() is also
included in Xbase++. The current directory and drive can be changed
using CurDir() and CurDrive() without using the command RUN. Since RUN
operates differently under Xbase++ by starting another command shell,
the Clipper technique will not change the directory in the
application under Xbase++. The function File() accepts a file
type as a second parameter. An example of the enhanced file function is
shown in the following code that checks for the existence of a
directory:

```
   cDir := Space(64)
   @ 10, 10 GET cDir
   READ

   IF ! File( Trim(cDir), "D")
      Alert( "Invalid directory")
   ELSE
      CurDir( cDir )
   ENDIF
```
The GetDoSetKey() function programmed in GETSYS.PRG calls
GetPostValidate() prior to evaluating a SetKey() code block.
By this, Xbase++ guarantees that no invalid data is written to
database fields.

**Reserved keywords**

Xbase++ has more reserved keywords than Clipper. Using an Xbase++
reserved keyword as an identifier for variables, functions etc.,
causes the Xbase++ compiler to assert an error. 
A list of all reserved keywords is found in
the online help in the section "Language elements of Xbase++".

| Differences in instance variables and methods of the class Get() |  |
|---|---|
| Clipper | Xbase++ |
| oGet:assign | oGet:_assign() |
| oGet:end | oGet:_end() |
| oGet:badDate | oGet:badDate() |
| oGet:minus | oGet:minus() |
| oGet:picture | When not indicated, default picture |
| oGet:subScript | Always NIL |
| Not available | oGet:posInBuffer() |

| Differences in instance variables and methods of the class TBrowse() |  |
|---|---|
| Clipper | Xbase++ |
| oTbrowse:end() | oTBrowse:_end() |
| oTBrowse:rowPos:=<n> | Does not synchronize with the data source but only moves the TBrowse cursor |
| oTBrowse:nTop:=<n> | :configure() must be subsequently executed |
| oTBrowse:nLeft:=<n> | :configure() must be subsequently executed |
| oTBrowse:nBottom:=<n> | :configure() must be subsequently executed |
| oTBrowse:nRight:=<n> | :configure() must be subsequently executed |
| Not available | oTBrowse:firstScrCol() |
| Not available | oTBrowse:viewArea() |

| Parameters for navigation code blocks of the class TBrowse() |  |
|---|---|
| Clipper | Xbase++ |
|  | EVAL( oTBrowse:skipBlock, nSkip, oTBrowse ) |
|  | EVAL( oTBrowse:goTopBlock, oTBrowse ) |
|  | EVAL( oTBrowse:goBottomBlock, oTBrowse ) |

A leading underscore is added to the names of the *:assign()* and
*:end()* methods of the Get and TBrowse classes in Xbase++. This is
done because the previous identifiers are reserved keywords. No changes
need to be made in Clipper programs, since the Xbase++ preprocessor
makes this change.

Clipper requires the instance variable *oGet:subScript* to obtain
correct references to array elements used as variables in the @...GET
command. Xbase++ uses the reference operator @ instead, since single 
array elements can be passed by reference. For this reason,
*oGet:subScript* is obsolete and always contains NIL. To achieve
in Xbase++ the same behavior as in Clipper, an appropriate value
must be assigned to *oGet:subScript*. For example:

```
   LOCAL aArray := {.t., .f.}
   CLS
   SET CURSOR ON
   @ 10, 10 GET aArray[1] PICTURE "Y" SEND subScript := {1}
   @ 11, 10 GET aArray[2] PICTURE "Y" SEND subScript := {2}
   READ
```
There is an essential difference between the TBrowse class in Xbase++
and Clipper. Assignments to the instance variable *:rowPos* do not
automatically synchronize the record pointer in the data source. If the
TBrowse cursor is repositioned by changing *:rowPos*, the record
pointer of the data source must be explicitly moved. Also, the TBrowse
object is passed as a parameter to the code blocks *:skipBlock*,
*:goTopBlock* and *:goBottomBlock*.

In addition, methods have been added to the Get class and the TBrowse
class which are required for supporting mouse control.

**Functions and commands**

| Xbase++ Replacement functions |  |
|---|---|
| Clipper | Xbase++ |
| DbSetDriver() | DbeSetDefault() |
| RddList() | DbeList() |
| RddSetDefault() | DbeSetDefault() |

| Different behavior of commands |  |  |
|---|---|---|
| Command | Clipper | Xbase++ |
| SET EXCLUSIVE | Default value is ON | Default value is OFF |
| SET EXACT | Is not considered with SEEK / DbSeek() | Is considered with SEEK / DbSeek() |
| CREATE INDEX | Sorting order of characters depends on NTX???.OBJ modules that must be linked | Sorting order of characters depends on SET COLLATION and SET LEXICAL |
| COMMIT at end of program | Is implicitly executed | Is not implicitly executed |

| Different behavior of the function DbCreateExtStruct() |  |  |
|---|---|---|
| Column | Clipper | Xbase++ |
| See also the function DbCreateExtStruct() |  |  |
| FIELD_LEN | The field length is 3 | The field length is 5 |
| FIELD_DEC | Used when field length > 999 | Not Used |

**RDD versus DBE**

The database function DbSetDriver() and all the Rdd...() functions of
Clipper are not available in Xbase++. This is because Xbase++ does not
support the proprietary concept of a monolithic RDD (Replaceable
Database Driver). Instead of the RDD approach, the concept of database
engines is used in Xbase++ and offers much more flexibility in data and
file management. Because of this difference, Xbase++ offers the Dbe...()
functions instead of the Rdd...() functions in Clipper.

**SET EXCLUSIVE**

SET EXCLUSIVE is set OFF by default in Xbase++. This means that by
default, databases are opened in SHARED mode for multi-user (network)
operation in Xbase++. If a Clipper application not designed for
multi-user access is recompiled under Xbase++, the command SET EXCLUSIVE
ON needs to be inserted in the startup routine before any databases are
opened.

**SET EXACT**

When SEEK and DbSeek() are used to search for character values in a
database, Xbase++ uses the toggle SET EXACT to determine whether blank
spaces at the end of character strings should be ignored in comparing
character values.

**CREATE INDEX**

Xbase++ supports collation tables. A collation table assigns weighing
factors to single characters. This allows the sorting order of characters
to be user-defined. A collation table is used for string comparison
as well as for index creation. The collation table is extremely important
when creating index files to be accessed from both Xbase++ and
Clipper. In this case, Xbase++ must use the same collation table as
Clipper. In Clipper, the sorting order of characters is defined at link
time by a nation module, and cannot be changed at runtime.

Clipper includes various NTX???.OBJ files that must be linked to the EXE
in order to define the country-specific sorting of characters. To
achieve the same sorting order with Xbase++, the corresponding collation
table must be activated using the SET COLLATION TO command. The following
table lists all language specific differences between Clipper and
Xbase++.

| Language-specific sorting of characters |  |  |
|---|---|---|
| Language | Clipper module | Xbase++ command |
| American | not available | SET COLLATION TO AMERICAN |
| British | not available | SET COLLATION TO BRITISH |
| Danish | NTXDAN.OBJ | SET COLLATION TO DANISH |
| Dutch | NTXDUT.OBJ | SET COLLATION TO DUTCH |
| Finnish | NTXFIN.OBJ | SET COLLATION TO FINNISH |
| French | NTXFRE.OBJ | SET COLLATION TO FRENCH |
| German | NTXGER.OBJ | SET COLLATION TO GERMAN |
| Greek 437 | NTXGR437.OBJ | SET COLLATION TO GREEK437 |
| Greek 851 | NTXGR851.OBJ | SET COLLATION TO GREEK851 |
| Icelandic 850 | NTXIC850.OBJ | SET COLLATION TO ICELANDIC850 |
| Icelandic 861 | NTXIC861.OBJ | SET COLLATION TO ICELANDIC861 |
| Italian | NTXITA.OBJ | SET COLLATION TO ITALIAN |
| Norwegian | NTXNOR.OBJ | SET COLLATION TO NORWEGIAN |
| Portuguese | NTXPOR.OBJ | SET COLLATION TO PORTUGUESE |
| Spanish | NTXSPA.OBJ | SET COLLATION TO SPANISH |
| Swedish | NTXSWE.OBJ | SET COLLATION TO SWEDISH |
| System | not available | SET COLLATION TO SYSTEM |
| ASCII |  | SET COLLATION TO ASCII |

The default for SET COLLATION TO is defined in DBESYS.PRG. It depends on
the country specific version of Xbase++. If index files are to be accessed
from Xbase++ as well as from Clipper, you must include the following
lines in your code:

```
    #ifdef __XPP__
       SET COLLATION TO <your country>
    #endif
```
Accessing index files from Xbase++ and Clipper at the same time requires
both using the same sorting order for characters. When a Clipper
program uses a different sorting order than an Xbase++ program, index
files will get corrupted sooner or later.

**CREATE FROM**

The format of a structure-extended DBF file is different in Xbase++. The
length of the field FIELD_LEN is 5, not 3 as in Clipper. This allows the
maximum possible field length to be entered directly. It is no longer
necessary to use the decimal place field to enter field lengths longer
than 999 characters.

**Memo Files**

The maximum number of characters that can be stored in a memo field is
not limited to 64 KB under Xbase++. If memo fields are accessed in a
multi-user environment from Clipper and Xbase++, the 64 KB limitation must
be implemented in Xbase++.

**COMMIT at program's end**

When a Clipper program ends, it commits all pending record updates to 
databases still open (the COMMIT command is implicitly executed). This is
not the case with Xbase++. Instead, Clipper's behaviour is programmed
in the file APPEXIT.PRG which contains the implicit EXIT PROCEDURE AppExit(). 
This procedure is called when a program terminates and can be changed
to meet a programmer's needs.

**RETURN and QUIT**

An optional numeric parameter can be specified for QUIT. It is passed
to the ErrorLevel() function before an application terminates. The same
can be achieved if the function Main() returns a numeric value with the
RETURN statement.

| Constants for Set() function |  |  |
|---|---|---|
| Constant | Clipper | Xbase++ |
| _SET_DEBUG | Supported | Not supported |
| _SET_SCROLLBREAK | Supported | Not supported |
| _SET_CHARSET | Not available | Available |
| _SET_COLLATION | Not available | Available |
| _SET_LEXICAL | Not available | Available |
| _SET_TIME | Not available | Available |

| Other differences |  |  |
|---|---|---|
| Topic | Clipper | Xbase++ |
| PROCDDURE Main |  | Must be the first procedure of the application |
| APPSYS.PRG | Not available | Has implicit INIT procedure |
| DBESYS.PRG | Not available | Has implicit INIT procedure |
| ERRORSYS.PRG | Has implicit INIT procedure | Has implicit INIT procedure |
| RDDSYS.PRG | Has implicit INIT procedure | Not available |
| APPEXIT.PRG | Has implicit EXIT procedure | Not available |
| PICTURE function @E |  | Numbers are displayed in the country specific format of the operating system |
| Transform(1.23,"@N") |  | Decimal point and thousands separator are configurable |
| Time() |  | Separators between HH:MM:SS are configurable |
| SetLocale() | Not available | Configures country specific settings |

The configuration settings of the operating system are used to determine
the default separators
used in formatting numeric and date values as well as the return value
of the function Time(). Thus, the PICTURE formatting with @E is
obsolete and is ignored by Xbase++. However, numerous country specific
settings can be configured with the function SetLocale().

---

### New functions in Xbase++ (unknown in Clipper)
This section lists all functions, commands and statements which are
new in Xbase++ compared to Clipper.

| New functions in Xbase++ |  |
|---|---|
| Name | Description |
| AppDesktop() | Returns the desktop window |
| AppEvent() | Reads events from the event queue |
| AppKeyState() | Determines the state of special keys |
| AppName() | Returns the name of the EXE |
| AppType() | Determines the application type |
| Bin2f() | Converts a binary string to a FLOAT number |
| Bin2u() | Converts a binary string to an unsigned LONG integer |
| Bin2Var() | Converts a binary string to any data type |
| Char2Var() | Converts a character string to another data type |
| ClassCreate() | Creates a class dynamically at runtime |
| ClassDestroy() | Releases a dynamic class object |
| ClassObject() | Returns the class object of any class |
| ConfirmBox() | Displays GUI dialog box for user confimation |
| ConvToAnsiCP() | Converts a string to ANSI |
| ConvToOemCP() | Converts a string to OEM |
| CurDrive() | Returns current drive letter |
| DispOutAt() | Screen output without cursor position change |
| DllCall() | Calls a function contained in a DLL |
| DllExecuteCall() | Calls a DLL function using a call template |
| DllInfo() | Returns information about one or more DLLs |
| DllLoad() | Loads a DLL dynamically at runtime |
| DllPrepareCall() | Prepares a call template for a DLL function |
| DllUnLoad() | Unloads a DLL |
| EnableClipRect() | Enables clipping for virtual text mode screen |
| F2bin() | Converts a FLOAT number to binary |
| GetEnableEvents() | Enables the mouse for GETs |
| GetEventReader() | GETs use AppEvent() instead of Inkey() |
| GetHandleEvent() | Default event handler for GETs |
| GetKillActive() | Takes focus from active GET |
| GetList() | Returns current GetList array |
| GetListPos() | Returns position of current GET in GetList |
| GetToMousePos() | Moves the cursor to the mouse within GETs |
| IsFieldVar() | Checks if field exists |
| IsFunction() | Checks if function exists |
| IsMemberVar() | Checks if object has a specific member variable |
| IsMemvar() | Checks if memory variable exists |
| IsMethod() | Checks if object has a specific method |
| LastAppEvent() | Returns last event |
| LChar2Var() | Converts a locale string to another data type |
| MsgBox() | Displays GUI message box |
| NextAppEvent() | Returns next event |
| NumButtons() | Number of mouse buttons |
| PostAppEvent() | Posts an event to the event queue |
| PValue() | Retrieves value of n-th parameter |
| RunRexx() | Runs a REXX command file |
| RunShell() | Opens a new command shell |
| SetAppEvent() | Associates an event with a code block |
| SetAppFocus() | Sets focus to a window or GUI control |
| SetAppWindow() | Returns the application window |
| SetClipRect() | Defines the clipping area for text mode |
| Setenv() | Defines an environment variable |
| SetLexRule() | Defines lexical comparison rules for characters |
| SetLocale() | Function for localization |
| SetMouse() | Enables mouse events in text mode |
| SetTimerEvent() | Starts a timer thread |
| Sleep() | Halts the current thread for specified time |
| SymbolInfo() | Returns information about function symbols |
| TBApplyKey() | Default Inkey() handler for TBrowse |
| TBHandleEvent() | Default AppEvent() handler for TBrowse |
| TBtoMousePos() | Moves the TBrowse cursor to the mouse pointer |
| ThreadID() | Returns ID of current thread |
| ThreadObject() | Returns current Thread object |
| ThreadWait() | Waits for one thread to terminate |
| ThreadWaitAll() | Waits for multiple threads to terminate |
| U2bin() | Converts a LONG integer to binary |
| Var2Bin() | Converts any data type to binary |
| Var2Char() | Converts any data type to a character string |
| Var2LChar() | Converts any data type to a locale string |

| New Database related functions |  |
|---|---|
| Name | Description |
| DbCargo() | Attaches an arbitrary value to a used work area |
| DbClientList() | Returns all registered clients of a work area |
| DbContinue() | Functional equivalent of CONTINUE |
| DbCopyExtStruct() | Functional equivalent of COPY STRUCTURE EXTENDED |
| DbCopyStruct() | Functional equivalent of COPY STRUCTURE |
| DbCreateExtStruct() | Functional equivalent of CREATE STRUCTURE EXTENDED |
| DbCreateFrom() | Functional equivalent of CREATE FROM |
| DbDeregisterClient() | Removes a registered client from a work area |
| DbeBuild() | Builds a compound DatabaseEngine |
| DbeInfo() | Returns information about a DatabaseEngine |
| DbeList() | Returns the names of loaded DatabaseEngines |
| DbeLoad() | Loads a DatabaseEngine |
| DbeSetDefault() | Selects the default DatabaseEngine |
| DbeUnload() | Releases a DatabaseEngine from memory |
| DbExport() | Functional equivalent of COPY TO |
| DbGoPosition() | Moves the record pointer using a percent value |
| DbImport() | Functional equivalent of APPEND FROM |
| DbInfo() | Returns information about a work area |
| DbJob() | Associates a work area with a code block |
| DbJoin() | Functional equivalent of JOIN |
| DbList() | Functional equivalent of LIST |
| DbLocate() | Functional equivalent of LOCATE |
| DbPack() | Functional equivalent of PACK |
| DbPosition() | Returns the record pointer position as percent value |
| DbRegisterClient() | Registers a client in a work area |
| DbRelease() | Releases a work area from current work space |
| DbRequest() | Transfers a work area into current work space |
| DbResetNotifications() | Enables notifications from work areas to clients |
| DbRList() | Returns a list of relations |
| DbROrdName() | Returns the index name of a relation |
| DbSkipper() | Default DBF skipper function for TBrowse |
| DbSort() | Functional equivalent of SORT |
| DbSuspendNotifications() | Disables notifications from work areas to clients |
| DbTotal() | Functional equivalent of TOTAL |
| DbUpdate() | Functional equivalent of UPDATE |
| DbZap() | Functional equivalent of ZAP |
| FieldInfo() | Returns field information |
| OrdIsDescend() | Checks if index is descending |
| OrdIsUnique() | Checks if index is unique |
| WorkSpaceEval() | Evaluates a code block in all used work areas |
| WorkSpaceList() | Returns alias names of all used work areas |

| New Directives, Statements and Commands |  |
|---|---|
| Name | Description |
| #pragma | Toggles compiler switches at compile time |
| ACCESS \| ASSIGN | Declares access/assign methods |
| APPBROWSE | Application part (GUI browser) |
| APPDISPLAY | Displays application parts |
| APPEDIT | Application part (Edit window) |
| APPFIELD | Declares a field for an application part |
| CLASS | Declares a class |
| CLASS METHOD | Declares a class method |
| CLASS VAR | Declares a class variable |
| DEFERRED | Declares method as deferred |
| DLLFUNCTION | Creates a function which calls a DLL function |
| FINAL | Declares method as final |
| INLINE | Declares inline method |
| METHOD | Declares method |
| SET CHARSET | Selects ANSI or OEM character set |
| SET COLLATION | Sets country specific collation table |
| SET LEXICAL | Enables lexical comparison rules for strings |
| SET TIME | Sets display format for the system time |
| SYNC | Declares method as synchronized |
| VAR | Declares an instance variable |

| Xbase++ Class functions |  |
|---|---|
| Name | Description |
| DacPagedDataStore() | Provides cached database access |
| DacSession() | Establishes connections to database servers |
| DataRef() | Class for referencing data |
| Error() | Error class |
| Get() | Get class |
| TBrowse() | TBrowse class |
| TbColumn() | TBColumn class |
| Thread() | Thread class |
| Signal() | Signal class |
| VCrt() | Virtual screen class for text mode |
| Xbp3State() | Three state button class |
| XbpBitmap() | Bitmap class |
| XbpBrowse() | GUI browser class |
| XbpCheckBox() | Checkbox class |
| XbpClipBoard() | Clipboard class |
| XbpColumn() | Column class for GUI Browser |
| XbpComboBox() | Combobox class |
| XbpCrt() | Hybrid window class |
| XbpDialog() | GUI window class |
| XbpFileDev() | File device class |
| XbpFileDialog() | File selection dialog |
| XbpFont() | Font class |
| XbpFontDialog() | Font selection dialog |
| XbpHelp() | Class for online help window |
| XbpHelpLabel() | Class for context sensitive help |
| XbpIWindow() | Implicit window |
| XbpListBox() | Listbox class |
| XbpMenu() | Menu class |
| XbpMenuBar() | Menubar class |
| XbpMetaFile() | Metafile class |
| XbpMLE() | Multi line edit class |
| XbpPartHandler() | Parent class for XbaseParts |
| XbpPresSpace() | Presentation space |
| XbpPrinter() | Printer class |
| XbpPrintDialog() | Printer dialog class |
| XbpPushButton() | Pushbutton class |
| XbpQuickBrowse() | GUI browser class |
| XbpRadioButton() | Radiobutton class |
| XbpScrollBar() | Scrollbar class |
| XbpSetting() | Abstract class for switches |
| XbpSLE() | Single line edit class |
| XbpSpinButton() | Spinbutton class |
| XbpStatic() | Static GUI control class |
| XbpSysWindow() | Abstract class for system dialogs |
| XbpTabPage() | Tabpage class |
| XbpTreeView() | Tree view class |
| XbpTreeViewItem() | Items in tree view |
| XbpWindow() | Abstract window class |

| Functions of the GraphicsEngine |  |
|---|---|
| Name | Description |
| GraArc() | Draws an arc, circle or ellipsis |
| GraBitBlt() | Copies a bitmap |
| GraBox() | Draws a rectangle |
| GraError() | Returns last error code |
| GraGetRGBIntensity() | Determines RGB color intensities |
| GraIsRGBColor() | Checks if a color value is a RGB color |
| GraLine() | Draws a line |
| GraMakeRGBColor() | Creates a RGB color value |
| GraMarker() | Draws a marker |
| GraPathBegin() | Opens a graphic path |
| GraPathClip() | Uses graphic path for clipping |
| GraPathEnd() | Closes a graphic path |
| GraPathFill() | Fills a graphic path |
| GraPathOutline() | Outlines a graphic path |
| GraPos() | Sets the pen position |
| GraQueryTextBox() | Calculates coordinates for strings |
| GraRotate() | Rotates graphic output |
| GraScale() | Scales graphic output |
| GraSegClose() | Closes a graphic segment |
| GraSegDestroy() | Releases a graphic segment |
| GraSegDraw() | Draws a graphic segment |
| GraSegDrawMode() | Sets the draw mode for graphic segments |
| GraSegFind() | Finds graphic segments |
| GraSegOpen() | Opens a graphic segment |
| GraSegPickResolution() | Sets sensitivity for finding graphic segments |
| GraSegPriority() | Sets the priority for graphic segments |
| GraSetAttrArea() | Sets attributes for drawing areas |
| GraSetAttrLine() | Sets attributes for drawing lines |
| GraSetAttrMarker() | Sets attributes for drawing markers |
| GraSetAttrString() | Sets attributes for drawing strings |
| GraSetColor() | Sets the color for all graphic functions |
| GraSetFont() | Sets the font for drawing strings |
| GraSpline() | Draws a curve |
| GraStringAt() | Draws a string |
| GraTranslate() | Shifts graphic output |

---

### Differences between Class(y) and Xbase++
Class(y) is the leading third-party product for object-oriented
programming under Clipper. The Xbase++ syntax for the object model is
similar to Class(y), but does not copy the syntax because the object
model and the implementations are different. The most important
difference is that the Xbase++ compiler takes care of class
declarations instead of the Clipper preprocessor, as used by Class(y).
Because of how the preprocessor is used by Class(y), only one class can
be declared in each PRG file. Xbase++ allows any number of classes to be
declared in a single file. Class(y) translates each METHOD to a STATIC
FUNCTION and the CREATE CLASS declaration to a FUNCTION. Xbase++ handles
things differently. The compiler creates a class function from the CLASS
declaration and creates references to method implementations, not STATIC
FUNCTIONs. In Xbase++, a method differs from a static function because
the variable *self* implicitly references the object executing the
method. The variable *self* cannot be declared or changed within
methods. Assigning a value to *self* or passing *self* to a
function using the reference operator generates an Xbase++ compiler
error.

An important instance variable in Class(y) is *::super*. This
instance variable does not exist in Xbase++ since it is not appropriate
for clearly identifying superclass objects in multiple inheritance
scenarios. Xbase++ accesses the member variables and methods of each
superclass using the name of the superclass. Example:

```
   CLASS DataDialog FROM XbpDialog
      EXPORTED:
      METHOD init
      <...>
   ENDCLASS

   METHOD DataDialog:init( parameters )
      ::xbpDialog:init( parameters )
      <...>
   RETURN self
```
The *:init()* method of the superclass must be called by this
explicit "cast" in Xbase++. Any visible method in any superclass can be
explicitly called by specifying the class name in the call to the
method.

Another important difference between Class(y) and Xbase++ is the fact
that class methods and class variables are only accessible through the
class object under Class(y). Under Xbase++, each instance of a class has
access to class methods and class variables. Calling a class method can
occur via any object (instance) of a class in Xbase++. Class variables
are also accessible through instances. Xbase++ does not require a
MESSAGE...TO CLASS to be declared in the class to delegate class variable
and method calls to the class object.

Since the Xbase++ syntax for declaring classes and methods is so similar
to the Class(y) syntax, porting Class(y) code to Xbase++ is relatively
easy with help from the preprocessor. As an example, the preprocessor
directives included below translate Class(y) code to Xbase++:

```
/*  Class(y)                                Xbase++  */
#ifdef __XPP__

   #command CREATE CLASS <x> [FROM <y>]  => CLASS <x> [FROM <y>]
   #command MESSAGE <x> METHOD <y>       => METHOD <x> IS <y>
   #command CLASS MESSAGE <x> METHOD <y> => CLASS METHOD <x> IS <y>
                                            // Name of the superclass
   #xtrans :super                        => :<superClassName>

#else
   #include "Class(y).ch"
#endif
```
If Class(y) code is to be ported to Xbase++, the preprocessor can be
used to accommodate differences in syntax. The #ifdef directive allows
the same code to be compiled using either Clipper/Class(y) or Xbase++.
The PRG file containing the Class(y) class declaration just needs to be
compiled using preprocessor directives that translate the existing code
into valid Xbase++ code.

---

### Using the mouse
The first step in porting existing Clipper programs to a
32bit operating system is
integrating the mouse for program navigation. In Xbase++, all dialog
functions and commands can be controlled using the mouse. This includes
@...SAY...GET, MENU TO, Alert(), TBrowse(), and Memoedit(). To provide
mouse support, the function SetMouse(.T.) needs to be inserted into the
start routine of the program. If this is included, the function
AppEvent() is used to retrieve events instead of the function Inkey(),
which reads only keyboard input. Both functions return a numeric value
corresponding to either the key code of a pressed key (Inkey()) or the
identity of the last event that occurred (AppEvent()). With Clipper,
Inkey() is the function generally used to retrieve keyboard input. This
function only exists in Xbase++ for compatibility. Xbase++ replaces
Inkey() with the function AppEvent() in order to read events from the
event queue.

The return values of AppEvent() and Inkey() may be different when the
same key is pressed because the DOS Inkey() code is not compatible with
the AppEvent() code. For this reason, the transition to mouse
support using SetMouse(.T.) also requires that calls to SetKey() be
replaced by calls to the function SetAppEvent(). Code blocks that are
associated to keys using SetKey() must be associated to the same key
using SetAppEvent(). The #define constant used to identify keys is also
different. For example:

```
      SetKey( K_F10, {|| DoSomething() } )          // Clipper

      SetAppEvent( xbeK_F10, {|| DoSomething() } )  // Xbase++
```
The first line contains Clipper code. This call associates the function
key F10 to a code block. This code also works correctly in Xbase++ as
long as the mouse is not activated. After SetMouse(.T.) is called to
activate the mouse, the code block {|| DoSomething() } will not be
executed when the F10 key is pressed. To guarantee execution of the
appropriate code block after the F10 key is pressed, the code block
must be associated to the xbeK_F10 event code rather than the K_F10 key
code using SetAppEvent().

---

## Deployment of Xbase++ applications
Executable programs created with Xbase++ may be installed on other
computer systems according to the license agreement you have with Alaska
Software. Installation requires the EXE file plus Xbase++ runtime
files to be deployed on the installation site.

The Xbase++ runtime libraries are contained in the folder *xpp<xx>\runtime*.
<xx> is a placeholder for the major release number of the installed
product.

```
Example: xpp20\runtime
```
It is not an option to install the Xbase++ runtime files at a shared location 
such as system32 or something similar. Instead it is considered a good practice to
have the runtime deployed in the same folder at which your applications binaries (exe or dll)
reside.

For simplicity, an Xbase++ application should be deployed with all the 
runtime files contained in the *xpp<xx>\runtime* folder.

**Note:** The operating system loader only loads modules which are actually 
being used by the Xbase++ process. In other words, deploying DLLs which are not
required by a specific application does not increase the memory footprint of the 
application process! Instead, the respective DLLs only consume harddisk space on 
the client machine. For this reason, attempting to reduce the set of runtime DLLs 
which are shipped with the application is counterproductive.

**Note:** The Xbase++ license agreement accompanying the product states
which files of the Xbase++ development package are royalty free for
redistribution. Please comply with the license agreement.