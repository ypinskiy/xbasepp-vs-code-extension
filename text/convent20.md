# convent20

---

## Organization of Reference Items
Each statement, directive, command, function, class, and operator is an 
item. Items are arranged in alphabetical order by name. If there are synonyms
(e.g., LastRec() and RecCount()), each item is replicated in full. Methods 
supported by different classes are also replicated in full, but have 
class-specific information added. Each item begins
on a page by itself so you can easily find the item you need.

Each entry is divided into the subsections listed below. If a subsection is 
inappropriate for a particular item, it is omitted.

**Item name and short description**

Each item is listed with the name of the item followed by a short description 
describing the purpose or action of the item.

**Syntax**

*Syntax* defines a prototypical usage of the specified item with 
metasymbols for user input. If the item is a function or method, it is 
specified followed by a return value metasymbol. See the 
Symbols and Conventions section below for
more information on metasymbols and other special symbols used in the syntax 
representations.

**Datatype**

Specifies the data type of an instance variable. Also specified is the default
value after the method *:init()* is executed. The default value is listed
as a literal value in parentheses following the data type. If a numeric 
constant is defined for the default value, the name of the constant is 
used instead of the numeric value. For values whose data type may vary with
application, "ANY" is used to specify the data type. For example, 
"Datatype: ANY (XBP_MRESULT_NONE)" denotes an instance variable which defaults
to the value of the constant "XBP_MRESULT_NONE". The value of the 
member variable may vary at runtime.

**Attribute**

*Attribute* specifies the visibility and access attributes of a member variable.
Valid attributes are EXPORTED, PROTECTED, HIDDEN and READONLY.

**Scope**

*Scope* specifies the scope of a command or function. For example, the
SET BELL command has process-wide scope, whereas SET DELETED only affects
the current work space of the active thread. Scopes are process-wide,
thread-local, and current work space.

**Super classes**

*Super classes* lists the classes the specified item is derived from.

**Parameters**

*Parameters* defines the meaning of each item parameter. Parameters are 
variables and/or keywords used at the invocation of an item. Parameters are
sometimes also referred to as actual parameters, arguments or operands. If 
the item is a command, a clause is treated as a parameter. Likewise, if the 
item is an operator, each operand is listed as a separate parameter.

**Return**

*Return* is a short description of the return value of a function or method. The
description includes the purpose of the return value and its data type.

**Description**

*Description* describes the basic operation and usage of the item.

**Note:** *Notes* describe operations that demand special note, including eccentric
or exceptional behavior. This section also describes synergistic or conflicting 
behaviors that relate to other items.

**Examples**

*Examples* are code fragments illustrating the usage of the item.
Examples generally serve three purposes: usage demonstration, validation of
operational rules and/or return values, and illumination of a programming
concept. Unless an item requires a lot of framework code in order to be 
usable, all code sections contain ready-to-use examples. The respective 
code fragment simply needs to be copied into a .PRG and compiled.

**File Info**

*File Info* is the list of files on which the current item depends. These 
files fall into the following categories:

- Libraries (DLLs)

- Source files

- Header files (.CH)

**See also**

*See also* is an alphabetical list of items or item groups related to the 
usage of the current item.

**Note:** The structure of items is designed to facilitate use based on the
level of expertise you may have with an item. If you are experienced, a
quick glance at the item name, short descriptor, and syntax sections 
should give enough information. If you are less experienced, read the more 
detailed information thoroughly.

---

## Symbols and Conventions
This document uses symbols and metasymbols to specify items in a general
way. Symbols identify special items and behaviors. For example, keywords
and metasymbols enclosed in square brackets are optional. The following is
a complete list of symbols used in syntax:

| Symbols |  |
|---|---|
| Symbol | Description |
| <> | Indicates an item you supply, such as a variable name or literal value. |
| () | Within syntax specification, indicates function argument list. At the end of syntax specification, describes multiple behaviors. |
| [] | Indicates optional item or list. |
| {} | Indicates a code block or a literal array. |
| \|\| | Indicates a code block argument list. |
| --> | Indicates a function return value. |
| ... | Repeated elements if followed by a symbol. Intervening code if followed by a keyword. |
| , | List item separator. |
| \| | Indicates two or more mutually exclusive options. |
| @ | Indicates that an argument must be passed by reference. |

---

## Variable Name Prefixes and Metasymbols
Metasymbols describe the general nature of basic syntax elements. A metasymbol 
is a data type designator followed by a logical descriptor. The data type 
designation is a prefix chosen from the table below.

Prefixes are always lowercase and logical descriptors are always capitalized.
Logical descriptors describe the meaning of the argument the metasymbol
represents. For example, *cString* represents any character string and 
*cCompanyName* is a string holding a company name. 
If an argument supports more than one data type a prefix symbol is specified 
for each datatype (WHEN blPreValid). If an argument is specified as 
a list of options separated by the '|' character then the parameter is polymorph.
Each list element corresponds to one of the data types supported, and is
specified with the respective prefix followed by the logical descriptor.
For example, DbSelectArea( <nWorkArea> | <cAlias> ) --> NIL.

**Note:** Argument types are specified using a general data type designator.
If a character string must be defined as a literal character expression in
parentheses, the corresponding metasymbol still is *cString*. However, the 
syntax which must be used to define the argument is specified in the 
description of the argument.

| Metasymbol Prefixes |  |
|---|---|
| Type Prefix | Description |
| a | Array |
| b | Code block |
| c | Character expression |
| co | Class object |
| d | Date expression |
| e | Interval |
| exp | Expression of any type |
| l | Logical expression |
| m | Memo field |
| n | Numeric expression |
| o | Object |
| t | Timestamp |
| u | Undetermined |
| x | Extended expression |

---

## Typography
The Xbase++ language reference uses capitalization and type styles to 
distinguish between language elements and discussion of them. The following
list defines the convention for each element:

| Typographic Conventions |  |
|---|---|
| Element Example | Description |
| Abs(<nNumber>) | Syntax specification |
| <nNumber> | Metasymbol in syntax specification and text |
| COPY TO | Keywords, defines and commands are all uppercase in syntax and text |
| ON \| off | Default options for SET commands are uppercase |
| #include | Preprocessor directives are all lowercase |
| Abs() | Built-in and user-defined functions are capitalized in syntax and text |
| XbpFont | Class names are always capitalized |
| print() | Method and instance variable names begin with a lowercase character |
| Class:selector() | Messages are always formatted with the class name followed by a colon (:) and the method name |
| xpp.exe | File names are lowercase, including extension |
| customer *) | Table and field names are always lowercase |

*) **Note:** Traditionally, Xbase languages use uppercase or mixed case names 
for tables and fields. This naming scheme can still be 
found in some of the code sections contained in this documentation. 
However, modern database management systems often are case-sensitive,
so upper or mixed case names should no longer be used!

**Changes**

Changed sections in the documentation are marked in red color.

---

## Examples
The following table lists examples for the conventions outlined above.

| Example | Convention/Description |
|---|---|
| DELETE TAG <cTagName,...> | Commands are uppercase in syntax specifications. User input items such as arguments are specified with a prefix indicating the data type supported for the argument. "..." denotes an arbitrary list of optional arguments. In this example, a list of tag names specified as character strings can be passed to the DELETE TAG command. |
| Deleted() --> lDeleted | "()" in a syntax specification denotes the argument list of a function or procedure, the metasymbol following "-->" the return value of a function. This example indicates that the Deleted() function does not recognize any arguments and returns a logical value. |
| SET BELL on \| OFF \| <lToggle> | The SET BELL command supports two pre-defined options ("on" and "off"). The option "off" is active by default. As an alternative to the pre-defined options, the desired setting can also be specified as a logical expression. The options are mutually exclusive which means that only one of the pre-defined options or a character expression can be used. |
| Inkey( [<nSeconds>] ) --> nInkeyCode | The Inkey() function can be called with an optional numeric parameter. The default value used in case the parameter is omitted is defined in the description of the parameter. Inkey() returns a numeric key code. |

---

## Feature Grades
This documentation uses a color scheme for classifying the current grade
of the various product features. A feature can be a command, function, 
method, class, operator or a chapter in the programming guide.

Each feature is classified regarding its overall grade which covers implementation, 
automated validation/verification as well as sample and documentation status.
The resulting feature grade is denoted by color codes which are applied to the 
header section of the page documenting the respective feature. The following 
sections show all available color codes.

***Feature States "Blue" and "Green"***

***Feature States "Orange" and "Red"***

The color codes outlined above have the following meanings:

**Blue:** The feature is usable without restrictions.

**Green:** The feature is safe to be used in production. However, the 
documentation may be incomplete or the sample code is missing.

**Orange:** The feature may be used in production and for developing new 
code. The interfaces are stable and future changes are not likely. However, some 
capabilities may be broken or do not behave as documented. The documentation is
incomplete but correct.

**Red:** Usage of the feature in production environments implies some risks. 
The feature is a work in progress and its interfaces or behavior may change in
future updates. The documentation may be incomplete or wrong.

This classification scheme allows developers to decide whether a certain 
feature is safe to be used in a given context. For example, a certain feature
may be perfectly usable for a certain use-case, even though its documentation
has not been finalized. Similarly, the risk of future behavioral changes may
be acceptable under specific circumstances.

**Note:** Getting started or problem resolution support is provided for 
all features of a released product irrespective of the grade associated with a 
specific feature.

---

## Rights of use for Features
In order to give developers an idea about the overall Xbase++ platform, the 
documentation contains information on all features, regardless of whether or not
the features are available in the product edition that is installed.

Some features may not be available in the installed product. Other features
may be included in the installed content, but usage may be prohibited under
the license terms of the current product.

The product level required to get access and redistribute a certain feature 
is shown in the header section of the page documenting the respective feature.

***Feature included in Foundation product***

***Feature included in Professional product***

The images shown are examples of what the documentation might look
like for a feature included in the Foundation and the Professional 
levels of Xbase++, respectively. The classification is determined 
by the words "Foundation" (upper image) and "Professional" (lower
image) in the heading section of the respective page.