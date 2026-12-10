# xpptools20

---

## The Xbase++ FormDesigner - XPPFD.EXE
The Xbase++ FormDesigner is a powerful tool designed to support the
programmer in the development of GUI applications (Graphical User Interface).
The FormDesigner is written entirely in Xbase++ which demonstrates 
the versatility of this development package. This chapter describes how
to utilize and work with the FormDesigner and how generated code can
be integrated into an application program.

Components of the FormDesigner

Working with the FormDesigner

Generating Code

---

### Components of the FormDesigner
The FormDesigner is started by double-clicking the corresponding icon
in the Xbase++ folder or by entering XPPFD on the command line. The main
window of the FormDesigner is initially displayed together with a blank
form. The new form is an XbpDialog window into which GUI controls, or
Xbase Parts, are inserted. The Xbase Parts are selected by clicking
corresponding icons in the main window of the FormDesigner.

***Main window of the FormDesigner***

The main window is divided into three sections: menu bar, tool bar,
part palette
and status line. All functions of the FormDesigner can be selected via
the menu bar. The major functions are integrated into the tool palette
and are accessible by clicking corresponding icons with the mouse. For
comfortable usage, the icons are contained in three tabbed pages.

The following is a list of the commands available through the tool bar
of the FormDesigner.

| Commands in the tool bar |  |
|---|---|
| Command | Description |
|  | Opens a form that was saved previously |
|  | Saves the current form as a binary file |
|  | Generates code for the current form |
|  | Switches on test mode |
|  | Switches off test and reactivates edit mode |

The form is a dialog window which is edited by the Xbase++ FormDesigner. 
GUI controls are inserted into this form and can be arranged or modified. 
If no pre-existing form has been loaded into the FormDesigner, the form 
is empty and does not contain any Xbase Parts.

***Form with a push button element***

The main window and the form are complemented by supplementary windows 
which are opened via the menu system and are not permanently visible. 
These supplemental windows are described in the following sections.

**Note:** the FormDesigner has a context-sensitive online help that is
activated by pressing the F1 key. To get detailed information about a
particular window, the window must have focus before F1 is pressed.

---

#### Property monitor
Clicking the menu items "Options->Property monitor" opens a window which isused 
to change proprties of Xbase Parts contained in the form. It uses a tree view for 
visualization of the parent-child hierarchy and is equipped with a browser which 
displays the properties of the current Xbase Part. If properties are changed in 
the browser, the corresponding Xbase Part is updated with new data.

***Property monitor***

---

#### Settings dialog
In this dialog, configuration settings are defined for the FormDesigner and 
the Form, respectively (Options->Settings). These settings are stored in the 
XPPFD.XFI file.

***Settings dialog***

**Code creation**

In this combo box, the default type of source code which is created when the 
{bmc gener1.bmp} icon is clicked, is selected. If Class Code is selected, a 
checkbox defines whether or not a PROCEDURE Main is to be included in the PRG 
file after the code for the class declaration. If Use inner form size is 
checked, the code generated sizes the form based on the inner dimensions. 
Otherwise, the form will have the same outer dimensions as on the development 
machine. Please note that the user's desktop settings may affect the space 
occupied by window borders, and the screen area available for placing form 
elements may therefore be different. We recommend to enable the Use inner 
form size option to ensure form elements will be displayed as designed.

**Status bar**

Two checkboxes define whether or not the class name of the Xbase Part below 
the mouse pointer and|or the position of the mouse in the Form is displayed 
in the status bar of the main window.

**Default size of new Form**

The initial size of a new Form can be set according to the screen resolution 
using the two spin buttons Height and Width.

**Settings for editing**

Settings in this group box configure the Form:

**Align to grid**

If this checkbox is selected (x), Xbase Parts can be moved in the Form only in 
steps defined by grid size.

**Grid visible**

This checkbox determines whether or not the grid is visible. If visible, the
entire Form is repainted when changes are applied.

**Grid**

The spin button defines the size of the grid.

The three checkboxes on the right side switch automatic scaling on or off. If 
the marking frame in the Form is resized, the marked Xbase Parts can be 
scaled accordingly in different ways:

**Scale children**

If this checkbox is selected, the size of children (contained Xbase Parts) of
an Xbase Part is adjusted proportionally.

**Scale**

If this checkbox is selected, the size of all marked Xbase Parts is changed 
proportionally to the change of the marking frame.

Scale space

If this checkbox is selected, the spacing (distance) between marked Xbase 
Parts is changed proportionally to the change of the marking frame.

**ActiveX**

**Query License Key**

If this checkbox is selected, the FormDesigner automatically integrates the 
license keys required for creating ActiveX controls. If a licensed ActiveX 
control is placed on the Form, its license key is included into the CLASS 
or FUNCTION code generated. See the function AutomationRequestLicenseKey() 
in the Xbase++ reference documentation for further information.

---

#### Variable names dialog
Defines the variables names used to identify the controls in the form
in generated code.

***Variable names dialog***

Each entry in the list box at the bottom of the dialog corresponds to the
name of an element in the form. Elements which have not had a name assigned
are referenced using default names such as "MLE1" or "TreeView2". These
default names are created based on the class name of the corresponding 
Xbase Part. In order to increase readability of the source code of the
form, it is recommended to assign meaningful names to all elements which 
are likely to be used in code. Whereas static elements such as group boxes
often are not manipulated once they are created, push buttons will need
to have a code block assigned which triggers the button's behaviour, for
example. In this example, the variable containing the push button should 
have a meaningful name assigned to make it easily identifyable in application 
code.

To do this, an entry in the bottom list box must first be marked. This
transfers the entry's name to the entry field above the list, and hence
makes it available for editing. Pressing the RETURN key in the entry
field assigns the changed name to the corresponding form element.

Clicking "Ok" updates the form with the changes made in the variable names 
dialog. The "Cancel" button closes the dialog without changing the 
form.

---

#### Tab order dialog
Changes the tab order of the controls in a form. The tab order defines
the order in which the user can cycle through the elements in the
form using the tab key.

***Tab order dialog***

The tab order is specified in the tab order dialog by means of two list 
boxes. The left list box represents the tab order of the Xbase Parts
contained in the element currently selected in the form. The tab order
can be rearranged by using the up and down buttons to move items up or 
down as needed. The item(s) to be changed first need to be marked in 
the list box before the up and down buttons become operational.

The right-hand list box can be used as a temporary cache. Xbase Parts 
which are moved to this list box can subsequently be reinserted into
the left-hand list box at a certain location in the tab order. Using 
the cache eases changing the tab order in forms which have a large 
number of child elements. To do this, the elements to be moved 
first need to be marked in the tab order list box. Afterwards, the 
selected elements can be transferred into the cache by clicking the
right arrow.

Clicking the "Ok" or the "Apply" button realizes the changes made in
the tab order dialog. "Cancel" closes the dialog without applying making
changes to the form. 


If a tab page
is marked when the tab order dialog is opened, the left-hand list box 
contains the child elements of the tab page.
The items in the list box 



identifiers for the Xbase Parts which 
are to remain in the form when the window is closed. The right list box 
displays identifiers for those Xbase Parts which are to be deleted from 
the form. The Delete key deletes marked items from the left list box 
which are then copied to the end of the right list box. The Insert key 
deletes the current item of the right list box and inserts it at the 
current position in the left list box. Alternately, copying items from 
one list box to the other can be done by clicking the pushbuttons 
">>" or "<<".

**Note:** The tab order is defined implicitly defined by the order in
which the controls are created. Consequently, changing the tab order
also changes the order in which the controls are created in generated 
code.



'Assistants' ' '
' - Fields ' 'Selects database files and fields'
' ' ' '
'Options' ' '
' - Settings' 'Defines default settings for a form and'
' ' 'the FormDesigner'
' ' ' '
' - Alignment palette' 'Contains icons for default alignment of'
' ' 'Xbase Parts within the marking rectangle'
' ' ' '
' - Resolution monitor' 'Displays the form in comparison with'
' ' 'different screen resolutions'
' ' ' '

---

#### Field assistant
Selects database fields and inserts controls suitable for editing
the field values into the form.

In the first step, the database file which contains the desired fields
must be specified. To do this, the folder with the databases must 
selected, either by typing in the path to the folder, or by selecting
the folder using the directory button. Once the folder is defined,
the field assistant lists all database files located in the folder
in the left-hand list. The desired database file must now be selected
in that list, which causes the assistant to display all the fields
defined in the file. The fields appear in the list box at the right.

***Field assistant dialog with a database opened***

In order to create form elements for one or more fields in the 
database selected, the desired field(s) must now be selected
in the right-hand list. To do this, the corresponding entries must 
be clicked with the mouse while holding down the Shift key.

Once the desired fields are specified, suitable form elements can
be inserted into the form. This can be done either by clicking
"Insert", or by clicking the "Ok" button which also closes the 
dialog after the last step is completed. "Cancel" exits
the dialog without making changes.

***Form with data-bound controls created by the assistant***

Inserting form elements is done by first dragging an insertion 
rectangle to the desired location in the form, and then clicking
the left mouse button or hitting the RETURN key. The insertion
rectangle is displayed automatically by the assistant if the
"Ok" or "Insert" button is clicked.

---

#### Alignment palette
Contains commands for aligning form elements.

***Alignment palette***

The following table lists the commands available in
the alignment palette. All commands operate on the current
selection, that is, they require form elements to be 
marked in the form.

| Commands in the Alignment Palette |  |
|---|---|
| Command | Description |
|  | Align elements at the left |
|  | Align elements at the top |
|  | Align elements at the right |
|  | Align elements at the bottom |
|  | Center elements horizontally |
|  | Center elements vertically |
|  | Make all elements the same width |
|  | Make all elements the same height |

---

#### Resolution monitor
Displays the form in comparison with different screen resolutions.

***Resolution monitor***

---

### Working with the FormDesigner
Working with the FormDesigner always involves following distinct
steps: selection of controls or database fields, arrangement in the form,
saving the form, and creation of program code. Each of these steps
in the design process are outlined in the following sections.

---

#### Designing your form
The easiest way for selection
of controls or Xbase Parts, respectively, is clicking a corresponding icon
in the tool palette of the FormDesigner. Then an insertion frame is
displayed in the form which is to be positioned with the mouse. A left
click marks the insert position and creates an Xbase Part in the form at
this point. If database fields are to be inserted, the field selection
window must be opened via the menu items "Assistants->Fields". Multiple
field names can be selected in this window. Depending on the data type of
a field, different Xbase Parts accessing a database field are created
in the form. They must be positioned with the insertion frame.

The FormDesigner has two modes to position the insertion frame:
pixel-oriented and grid-oriented. The positioning mode is selected in the
settings dialog ("Use grid") which is opened via the menu items
"Options->Settings". This dialog defines settings to configure the
FormDesigner. One setting, for instance, is the grid size used for
positioning. If the grid is activated, Xbase Parts can be moved in the
form only in steps defined by the grid. To position an Xbase Part exactly
at the mouse pointer tip, the grid must be deactivated.

While a form is designed, it is normally necessary to reposition inserted
Xbase Parts, to group them using static elements such as lines or frames,
or to make other changes. The form can be modified comfortably by
means of a marking frame that allows the entire appearance of
a form to be changed with just a few mouse clicks. The marking frame selects one or more
Xbase Parts for modification. Position and size of the marking frame define
position and size of the marked elements. If the frame is resized, different
options are available to define how the marked Xbase Parts are to be scaled.
These options are selected in the "Options->Settings" dialog. For instance,
the spacing between Xbase Parts can be scaled, or their size, or both.
Whether or not controls embedded in Xbase Parts (children) should be
scaled as well, is also configurable. A variety of standardized alignment
options can be selected in the "Alignment" window. All marked Xbase Parts
can be centered in the marking frame or given the same width by just clicking
the corresponding icon.

Parent-child relationships between Xbase Parts can be defined or modified
easily. Various options exist for this purpose in the context menu of the
form which is opened by a right mouse click.

| Options in the context menu |  |
|---|---|
| Option | Description |
| Group XBPs | Creates a Group box as the parent for all marked Xbase Parts |
| Ungroup XBPs | Removes the Group box and defines the form as the parent for Xbase Parts contained in the Group box |
| Assign parent | Defines an Xbase Parts as the parent for all marked elements |
| Release parent | Releases a parent-child relationship without deleting the parent |
| To back | Moves all marked Xbase Parts to the background |
| To front | Moves all marked Xbase Parts to the foreground |
| Repaint all | Redraws the entire form |

Xbase Parts are grouped using a Group box by default (an XbpStatic
element of the type XBPSTATIC_TYPE_GROUPBOX). It is used as parent for
marked Xbase Parts. After a group is defined in this way only the parent
can be marked, not the embedded Xbase Parts. To select or modify children
of an Xbase Part, it is necessary to release the parent-child relationship.

Clicking the menu items "Options->Property monitor" opens a window which is
used to change proprties of Xbase Parts contained in the form. It uses a
tree view for visualization of the parent-child hierarchy and is equipped
with a browser which displays the properties of the current Xbase Part.
If properties are changed in the browser the corresponding Xbase Part
is updated with new data.

---

#### Saving your work
When a form is completely designed, it can be saved or code
can be generated in both functional or object-oriented style. In general, it is
recommended to save a form in case it needs to be modified later on, or to
serve as template for other forms. The FormDesigner stores a form in
binary files which can be loaded at a later point in time.

Having the FormDesigner generate code for your form allows to recreate
the same form at runtime in your applications. The generated code
can be included in your projects, and it can be modified further using 
a standard text editor. More details about generating code with the
FormDesigner are given in the section
Generating code.

---

### Generating code
The FormDesigner is able to generate code for the forms it creates.
This allows to recreate those forms at runtime. Code can be generated
in either functional or object-oriented style. The type of source code 
which is generated by the FormDesigner is selected in the
menu system ("Form->FUNCTION Code" or "Form->CLASS Code"). As an alternative,
code of the default type is created by clicking an icon in the tool palette. 
The default source code type is selected in the Settings dialog.

---

#### FUNCTION Code
Generating FUNCTION code for a form allows to recreate the form at runtime
using code laid out in procedural fashion. Unlike CLASS code which creates
a class, the form and its elements is defined in code which is located in a 
single function.

**Note:** The option for generating FUNCTION code is intended primarily
for developers which are new to Xbase++, or which are unfamiliar with the
object-oriented programming paradigm used with the Xbase Part library. 
Studying FUNCTION code allows to you to familiarize yourself with creating 
and manipulating Xbase Parts using code that is simple and organized in
sequential fashion. In addition, FUNCTION code can be integrated in 
existing projects. However, no provisions are made to distinguish between
the user and the implementation-level of a form. **This causes the contents
to be overwritten each time FUNCTION code is generated into an existing
file.**

Before source code is generated by the FormDesigner, it is recommended
to check the order in which the Xbase Parts are created in the form. 
Otherwise, navigating between form elements using the tab key may
not activate the controls in the desired order. The order can be checked 
and/or modified in the Tab Order (menu items: Edit->Tab Order).

A sample form can be found in the ..\SAMPLES\BASICS\XPPFD directory which
was created by the FormDesigner. It is used as an example for further
explanations and is shown below:

***Example for a customer form***

The form contains two grouped XbpSLEs to edit database fields. Pushbuttons
are arranged below the Group box for database navigation and to
close the form. Both types of source code for this form, functional and
object-oriented, exist in the ..\SAMPLES\BASICS\XPPFD directory. It can
be compiled and executed. For the source code to function correctly, the
FormDesigner makes some simplifying assumptions that must be considered
when the code is integrated into an application program.

The functional source code starts with all necessary *#include* directives
and declares the Main procedure plus some LOCAL variables. Then all
databases that are accessed by a form are opened with the USE command.
The sample form uses only one database:

```
   #include "Gra.ch"
   #include "Xbp.ch"
   #include "Appevent.ch"

   PROCEDURE Main
      LOCAL nEvent, mp1, mp2
      LOCAL oDlg, oXbp, drawingArea, oXbp1, aEditControls := {}

      // Path is abbreviated only in the documentation
      USE ..\SAMPLES\BASICS\XPPFD\CUSTOMER.DBF NEW EXCLUSIVE

```
The LOCAL variable *aEditControls* is initialized with an empty array.
It is used to collect all Xbase Parts that access database fields. It
provides a comfortable way to access all Xbase Parts in a user-defined
function that edit data in the form.

Since the FormDesigner cannot make any assumptions about possible
record locking strategies in a multi-user scenario, the databases are
opened for exclusive access. Therefore, the program lines that open
databases with the USE command are most likely subject to change when
the source code is integrated into an application program.

After the databases are opened, the form is created as an instance of
the XbpDialog class and a reference to the drawing area is assigned to
a LOCAL variable.

```
      oDlg := XbpDialog():new( AppDesktop(), , ;
                               {148,98}, {334,182}, , .F.)
      oDlg:border := XBPDLG_SIZEBORDER
      oDlg:title := "New Form"
      oDlg:create()

      drawingArea := oDlg:drawingArea
      drawingArea:setFontCompoundName( "8.Helv.normal" )
```
These lines of code define parent, position and size of the form plus
border type, window title and font. This code
most probably needs to be modified except for position and size.
Especially the parent window should be checked if it is correct. The
FormDesigner assumes the desktop window will be used as parent and writes
the function *AppDesktop()* to retrieve it.

The LOCAL variable *drawingArea* references the drawing area of the
form. It is used as parent for subsequent Xbase Parts:

```
      oXbp1 := XbpStatic():new( drawingArea, , {12,48}, {300,96} )
      oXbp1:caption := "Customer"
      oXbp1:type := XBPSTATIC_TYPE_GROUPBOX
      oXbp1:create()
```
These four lines of code create the group box used to group the entry
fields in the form. Since it serves as parent for the XbpSLEs, the
XbpStatic object is assigned to a separate LOCAL variable *oXbp1*.
This variable is used in the source code to define the parent for
XbpSLE objects:

```
      oXbp := XbpStatic():new( oXbp1, , {12,48}, {72,24} )
      oXbp:caption := "Lastname:"
      oXbp:options := XBPSTATIC_TEXT_VCENTER+XBPSTATIC_TEXT_RIGHT
      oXbp:create()

      oXbp := XbpSLE():new( oXbp1, , {96,48}, {192,24} )
      oXbp:bufferLength := 20
      oXbp:tabStop := .T.
      oXbp:dataLink := {|x| IIf( PCount()==0, ;
                               Trim( CUSTOMER->LASTNAME ), ;
                                     CUSTOMER->LASTNAME := x ) }
      oXbp:create():setData()
      AAdd( aEditControls, oXbp )
```
When Xbase Parts access database fields but have no caption, an XbpStatic
object is always created to display text left to the entry field. The
text defaults to the field name and is displayed right-aligned in mixed
case.

For the program logic, the *:dataLink* code block is essential since
it performs read and write access to a single field. In functional style
source code, literals appear in the code block for alias and field name.
Therefore, the code must be adapted, for example, when a different
alias name is specified in the USE command.

The *:bufferLength* instance variable limits the number of characters
that can be entered into the edit buffer of an XbpSLE object. It equals
to the length of the corresponding database field, so an XbpSLE cannot
edit more characters than can be stored in a field. Since blank spaces
are valid characters for an XbpSLE, the *:dataLink* code block must
remove trailing spaces when it reads a database field. Otherwise the
edit buffer is already full after read access and no changes will be
possible when the XbpSLE is in insert mode. Characters can only be
overwritten in this case.

**Note:** in functional code, the LOCAL variable *oXbp* always receives
the reference to an Xbase Part which is not used as parent. In the example
above, it first references an XbpStatic object. After the *:create()*
method is executed, a new object reference is assigned to this variable
(oXbp := XbpSLE():new(...)). This does not overwrite or destroy the
XbpStatic object. When the *:create()* method is finished, 
the XbpStatic object is already added to the child list of the parent,
which is the Group box referenced in *oXbp1*. A reference to the
XbpStatic object could be retrieved with the expression
*oXbp1:childList()[1]*. After the XbpSLE object is created, it is added
to the *aEditControls* array. All Xbase Parts that access database
fields via the *:dataLink* code block are added to this array and can be
accessed in a program using this variable.

The source code generated for the creation of Xbase Parts can be quite
extensive and may look complex at the beginning. However, it consists
only of a simple pattern that is repeated:

```
   oXbp := Xbp...():new( <parent>, , <position>, <size> )
   oXbp:<configuration> := <value>
   oXbp:create()
```
This pattern corresponds to the "life cycle" of Xbase Parts. An instance
of a class is created with the *:new()* method. The instance (object)
gets assigned configuration values. According to the configuration,
system resources are requested from the operating system with the
*:create()* method. After *:create()*, the Xbase Part functions and
is referenced in the child list of its parent. Therefore, the LOCAL
variable *oXbp* can be reused.

The FormDesigner generates standardized source code and releases a
programmer from a lot of 'typing work'. Source code for the layout and the
creation of a form, or for accessing database fields (*:dataLink*), can
be standardized. The limit of the FormDesigner is reached, however, when
it comes to program flow or logic. This cannot be standardized and it
remains a programmer's task to adapt generated source code in order
to integrate it into an application program.

But in programming there are situations common to many applications.
Moving the record pointer is an example. For this, a set of predefined
pushbuttons can be selected in the FormDesigner and inserted in the
form. The following lines of code are an example for a pushbutton
that moves the record pointer to the next record:

```
      oXbp := XbpPushButton():new( drawingArea, , {12,12}, {72,24} )
      oXbp:caption := "Next"
      oXbp:create()
      oXbp:activate := {|| Gather( aEditControls ), ;
                           CUSTOMER->( DbSkip( 1) ), ;
                           Scatter( aEditControls ) }
```
In this case, the program is controlled by the *:activate* code block
which is evaluated when the pushbutton is clicked. The function Gather()
writes the current values from the form into the database. Then, the
record pointer is moved by the DbSkip() function, and finally values
from the new record are transferred to the form with the Scatter() function.
The new values are then visible on the screen.

The most important aspects of the FormDesigner can be summarized as
follows:

1.

The FormDesigner generates source code based on the visual representation
of a form.

2.

The order with which Xbase Parts are defined in a form must be adjusted to 
correspond with user interaction.

3.

Source code that controls program flow is created to a very limited extent.
There is only a set of pushbuttons which perform common tasks with their
*:activate* code block.

4.

The generated source code must be modified when integrating it into an
application program.

---

#### CLASS Code
The Xbase++ FormDesigner is able to create source code for a form in
object-oriented style. This includes the declaration of a class (whose
instances display the form) plus code for the *:init()* and *:create()*
methods. For the creation of object-oriented code, the same rules are
valid as for functional code (refer to the previous section).

Before source code is generated by the FormDesigner, it is recommended
to check the order in which the Xbase Parts are created in the form. 
Otherwise, navigating between form elements using the tab key may
not activate the controls in the desired order. The order can be checked 
and/or modified in the Tab Order (menu items: Edit->Tab Order). 
In addition, the names of the instance variables of the class should 
be defined. If they are not defined, the FormDesigner creates default 
names for instance variables, or it uses field names as symbols when 
an Xbase Part accesses a database field. For example, the entry fields
defined in the form will be referenced via instance variables 
named "SLE1", "SLE2" and so on in the resulting code. Therefore, 
the names of the instance variables should be edited to increase
code readability prior to generating the source code.
This is accomplished in the variable names dialog 
(menu item: Edit->Variable Names).

The object-oriented code takes advantage of inheritance. Two PRG files
are created, each of which contains the code for one class. The first
file contains the implementation level of the form while the second one
provides the utilization level. The code is split into two files and
one class (utilization level) is derived from the other one
(implementation level). For the example form, discussed in the previous
section, two files exist in the ..\SAMPLES\BASICS\XPPFD directory:
SAMPLE2.PRG and _SAMPLE2.PRG. Both contain code to create one class.

```
   Implementation level
   --------------------
      File name  : _SAMPLE2.PRG
      Declaration: CLASS _CustomerForm FROM XbpDialog

   Utilization level
   -----------------
      File name  : SAMPLE2.PRG
      Declaration: CLASS CustomerForm FROM _CustomerForm
```
For the creation of the sample code the file name SAMPLE2.PRG and class
name *CustomerForm* were used. The FormDesigner prefixes both names
with an underscore and uses the resulting identifiers for the source
code that builds the implementation level of a form. The implementation
level class has instance variables for each Xbase Part contained in the
form. In addition, instance variables for each accessed database plus
the instance variable *:editControls* are declared. The source code
of the sample form for the implementation level is given below:

```
   CLASS _CustomerForm FROM XbpDialog
      EXPORTED:
      VAR editControls

      * Contained control elements
      VAR GroupBox
      VAR Static1
      VAR Lastname
      VAR Static2
      VAR Firstname
      VAR ButtonNext
      VAR ButtonPrevious
      VAR ButtonOK

      * Work area / alias
      VAR CUSTOMER

      METHOD init
      METHOD create
   ENDCLASS
```
In addition to instance variables, the methods *:init()* and
*:create()* are declared. They initialize the form and request
system resources for it. The source code for these methods is created
by the FormDesigner. Both methods have the same parameter profile 
as other Xbase Parts. Default values for all parameters are defined
in the *:init()* method.

```
   METHOD _CustomerForm:init( oParent, oOwner, aPos, aSize, aPP, lVisible )

      DEFAULT oParent  TO AppDesktop(), ;
              aPos     TO {148,98}, ;
              aSize    TO {334,182}, ;
              lVisible TO .F. , ;
              aPP      TO {}

      AAdd ( aPP, { XBP_PP_COMPOUNDNAME, "8.Helv.normal" } )
      ::XbpDialog:init( oParent, oOwner, aPos, aSize, aPP, lVisible )
      ::XbpDialog:border := XBPDLG_SIZEBORDER
      ::XbpDialog:title := "New Form"
```
The default value for *oParent* (the parent window) is given by the
calling *AppDesktop()*, which returns the desktop window.
At this point, the same assumption is made as in functional
code. If the desktop window should not be used as parent window, the
parent must either be explicitly specified or the code of the
*:init()* method must be adjusted.

**Note:** If the form should be used
as application window, an instance of the class is to be created in
AppSys() and passed to SetAppWindow().

The major task of the *:init()* method is to initialize the super
class (XbpDialog) and all contained Xbase Parts. The code for the
initialization of Xbase Parts is very similar to functional code as
described in the previous section. The only difference is that object
references are assigned to instance variables instead of LOCAL variables.
The following lines of code show a comparison of functional and
object-oriented code which create the Group box in the sample form:

```
   Functional code

      oXbp1 := XbpStatic():new( drawingArea, , ;
                                {12,48}, {300,96} )
      oXbp1:caption := "Customer"
      oXbp1:type := XBPSTATIC_TYPE_GROUPBOX

   Object-oriented code

      ::GroupBox       := XbpStatic():new( ::drawingArea, , ;
                                           {12,48}, {300,96} )
      ::GroupBox:caption := "Customer"
      ::GroupBox:type := XBPSTATIC_TYPE_GROUPBOX
```
In functional style the LOCAL variables *oXbp1* and *drawingArea* 
are used, whereas the object-oriented code uses the instance variables
*::GroupBox* and *::drawingArea* to store references to Xbase Parts.
*::GroupBox* is declared in the *_CustomerForm* class and
*::drawingArea* is an instance variable of the super class
*XbpDialog*.

**Note:** *::GroupBox* is an abbreviation for
*self:GroupBox*, *::drawingArea* is the abbreviation for *self:drawingArea*.

The code that initializes Xbase Parts, which access database fields, is
also similar in functional and object-oriented style:

```
   Functional code

      oXbp := XbpSLE():new( oXbp1, , {96,48}, {192,24} )
      oXbp:bufferLength := 20
      oXbp:tabStop := .T.
      oXbp:dataLink := {|x| IIf( PCount()==0, ;
                               Trim( CUSTOMER->LASTNAME ), ;
                                     CUSTOMER->LASTNAME := x ) }
      oXbp:create():setData()
      AAdd( aEditControls, oXbp )

   Object-oriented code

      ::Lastname := XbpSLE():new( ::GroupBox, , {96,48}, {192,24} )
      ::Lastname:bufferLength := 20
      ::Lastname:tabStop := .T.
      ::Lastname:dataLink := {|x| IIf( PCount()==0, ;
                                  Trim( (::CUSTOMER)->LASTNAME ) , ;
                                        (::CUSTOMER)->LASTNAME := x ) }
      AAdd( ::editControls, ::Lastname )
```
In object-oriented code, the XbpSLE object is referenced in the
*::Lastname* instance variable. It has the same name, or symbol, as
the database field that is edited by the XbpSLE object. When an Xbase
Part accesses a field, the FormDesigner uses the field name as identifier
for the corresponding instance variable by default.

The code for the *:dataLink* code block is also different in
object-oriented code. Access to a field is programmed as
*(Alias)->Fieldname* and the work area is determined by the contents
of an instance variable. Functional code uses literal field names and
aliases like *Alias->Fieldname*.

The final difference between functional and object-oriented code is
the call to the *:create()* and *:setData()* methods. In
functional code, both methods are called in the very same line of the
program. In object-oriented code, these methods are called in two
different classes: the method *:create()* is called in the
*_CustomerDialog* class (Implementation level, _SAMPLE2.PRG) and
*:setData()* is executed in the *CustomerDialog* class
(Utilization level, SAMPLE2.PRG).

```
   File: _SAMPLE2.PRG (Implementation level)

      CLASS _CustomerForm FROM XbpDialog

      METHOD _CustomerForm:create( ... )
         ::XbpDialog:create( ... )
         <...>
         ::Lastname:create()
         <...>
      RETURN self

   File: SAMPLE2.PRG (Utilization level)

      CLASS CustomerForm FROM _CustomerForm

      METHOD CustomerForm:create( ... )

         * Execute method of the super class
         ::_CustomerForm:create( ... )

      // Path is abbreviated only in the documentation

         * Open databases and assign work area
         USE ..\SAMPLES\BASICS\XPPFD\CUSTOMER.DBF NEW EXCLUSIVE
         ::CUSTOMER := Select()

         * Transfer values to EditControls
         AEval ( ::EditControls, { | oXbp | oXbp:SetData() } )

         * Display the form
         ::show()

      RETURN self
```
The file _SAMPLE2.PRG contains the class declaration for the sample
form plus the code required to create all Xbase Parts contained in the
form. The file is the implementation level of the form. To utilize a form,
it is necessary to open databases and to transfer values from the
current record into the form. This is the task of a derived class. It
is programmed in the file SAMPLE2.PRG and provides the utilization
level of the form.

The source code for the utilization level may (and should) be modified
when it is integrated into an application program. For instance, the
file name of the database appears as literal name after the USE command
and includes drive and path. This line definitely must be changed to
reflect the situation in an application program. Whether or not
databases are opened in the *:create()* method, or are already open
when this method is called, must be decided by a programmer. The
FormDesigner cannot solve such questions. It only makes sure that the
generated code can be compiled in order to test the form in an isolated
executable file.

To test the object-oriented code of a form, it is necessary to declare
a Main procedure. This is optionally being done by the FormDesigner when
the corresponding switch is set in the Settings dialog (check box: Main
procedure for class code). In this case, the Main procedure is written to
the file that contains the utilization level of a form. In the example,
this is the file SAMPLE2.PRG. The Main procedure creates a form and
processes events within a DO WHILE loop:

```
   ******************************************************************
   * Main procedure to test a form
   ******************************************************************
   PROCEDURE Main
      LOCAL nEvent, oXbp, mp1, mp2

      CustomerForm():New():Create()

      DO WHILE nEvent != xbeP_Close
         nEvent := AppEvent ( @mp1, @mp2, @oXbp )
         oXbp:HandleEvent ( nEvent, mp1, mp2 )
         IF nEvent == xbeP_Quit
            QUIT   // AppQuit()
         ENDIF
      ENDDO

   RETURN

   * Include program code for the implementation-level class of the form
   #include "_SAMPLE2.PRG"

   // EOF
   //////
```
The main procedure, as generated by the FormDesigner, is only intended
to test a form. Prior to the event loop, the class is instantiated
without even assigning the object reference to a variable. The expression
*CustomerForm():New():Create()* creates the form as defined in the
class and stores the object reference in the child list of the application
window (-> SetAppWindow():childList()[1]).

To create an executable file for testing a form, two PRG files must be compiled
and linked (SAMPLE2.PRG and _SAMPLE2.PRG). This is accomplished by including
the file containing the implementation level (_SAMPLE2.PRG) in the file
with the utilization level (SAMPLE2.PRG). When the compiler compiles the
file SAMPLE2.PRG, the preprocessor already has processed the
*#include "_SAMPLE2.PRG"* directive and only one file needs to be
compiled. This file contains the declaration for both classes,
*CustomerForm* and *_CustomerForm*.

---

#### Using CLASS Code
To integrate the object-oriented code into an application program, it may
(and should) be modified. It is recommended to make changes only in the
file that contains the source code for the utilization level of a form.
Then it is possible to change the form at a later point in time and
have the FormDesigner generating new source code that reflects any
changes. If a form is changed after source code is generated, the Form
Designer generates only code for the implementation of a form. The
file that contains the utilization level, or application specific code,
remains unchanged.

An example of how object-oriented code can be changed is the file
SAMPLE3.PRG which is located in the ..\SAMPLES\BASICS\XPPFD directory. The
*CustomerForm* class from SAMPLE2.PRG is modified in such a way that the
form can be used in a multi-user environment. Three methods are added
to the class declaration and code for these methods is implemented.

```
   CLASS CustomerForm FROM _CustomerForm
      EXPORTED:
      METHOD init
      METHOD create

      * Application specific methods (they are user-defined)
      METHOD skip
      METHOD setData
      METHOD getData
   ENDCLASS
```
Before the record pointer is moved, all data changed in a form must be
written to the database. In a multi-user environment this requires the
record to be locked before it can be written to. This program logic
is realized as application-specific code in the new methods *:skip()*,
*:setData()* and *:getData()* and is the only difference between
the files SAMPLE2.PRG and SAMPLE3.PRG. The *:init()* method ensures that
the new methods are executed:

```
   METHOD CustomerForm:init( oParent, oOwner, aPos, aSize, aPP, lVisible )

      * Execute method of the super class
      ::_CustomerForm:init( oParent, oOwner, aPos, aSize, aPP, lVisible )

      * Change code blocks for pushbuttons
      ::ButtonOK:activate       := {|| ::getData(), ;
                                       PostAppEvent( xbeP_Close ) }
      ::ButtonPrevious:activate := {|| ::skip(-1) }
      ::ButtonNext:activate     := {|| ::skip( 1) }
   RETURN self
```
The pushbuttons contained in the form are referenced in instance variables
which are declared in the *_CustomerForm* class (_SAMPLE2.PRG). The
*:activate* code blocks are changed, so the new methods will be
executed when a user clicks a pushbutton. The implementation of the new
methods requires only a few lines of code:

```
   METHOD CustomerForm:skip( nSkip )
      IF ::getData()                      // Write record
         (::CUSTOMER)->(DbSkip( nSkip ))  // Change record pointer
         ::setData()                      // Read record
      ENDIF
   RETURN self

   METHOD CustomerForm:setData
      AEval( ::editControls, {|o| o:setData() } )
   RETURN self

   METHOD CustomerForm:getData
      LOCAL lOk := ( AScan( ::editControls, {|o| o:changed } ) == 0 )

      IF ! lOk                            // Data is changed
         lOk := (::CUSTOMER)->(DbRLock()) // Lock record
         IF lOk                           // Record is locked
            AEval( ::editControls, {|o| o:getData() } )
            (::CUSTOMER)->(DbUnlock())    // Unlock record
         ELSE
            MsgBox( "Record is currently locked" )
         ENDIF
      ENDIF
   RETURN lOk
```
The *:skip()* method navigates the record pointer in this example only
if changed data in the form is written to the database. This, in turn,
depends on a successful record lock which is set in the *:getData()*
method. If data is unchanged, no locking occurs and the record pointer
is always moved. When the record pointer is changed, the *:setData()*
method transfers data from the database into the form.

---

### Keyboard shortcuts
This section lists the keyboard shortcuts recognized by the 
FormDesigner application.

| General keyboard shortcuts |  |
|---|---|
| Key | Description |
| F1 | Opens the online help |

| Keyboard shortcuts for manipulating Xbase Parts |  |
|---|---|
| Key | Description |
| Return | If an insertion frame exists, Xbase Parts are created at the selected position |
| Escape | Unmarks all marked Xbase Parts |
| Ctrl+Ins | Copies marked Xbase Parts into the clipboard |
| Shift+Ins | Pastes Xbase Parts from the clipboard into the form |
| Del | Deletes marked Xbase Parts from the form |
| Shift+Del | Deletes marked Xbase Parts from the form and copies them into the clipboard of the FormDesigner |
| ALT+G | Groups marked Xbase Parts using a group box. The group box becomes the parent of marked Xbase Parts |
| ALT+Q | Opens the tab order dialog |
| ALT+T | Toggles test mode of the form |
| ALT+U | Ungroups Xbase Parts and deletes the group box or parent, respectively |
| Left Arrow | Moves marked Xbase Parts to the left |
| Right Arrow | Moves marked Xbase Parts to the right |
| Up Arrow | Moves marked Xbase Parts up |
| Down Arrow | Moves marked Xbase Parts down |
| Ctrl+Left Arrow | Reduces the size of marked Xbase Parts horizontally (xSize --) |
| Ctrl+Right Arrow | Enlarges the size of marked Xbase Parts horizontally (xSize ++) |
| Ctrl+Up Arrow | Enlarges the size of marked Xbase Parts vertically (ySize ++) |
| Ctrl+Down Arrow | Reduces the size of marked Xbase Parts vertically (ySize --) |

**Keys for the tab order dialog**

The 
tab order dialog is opened with 
"Edit->Tab Order" or with the shortcut 
key ALT+Q. The dialog processes the following keys in addition to usual 
keyboard input:

| Keyboard shortcuts in tab order dialog |  |
|---|---|
| Key | Description |
| Alt+U | Moves selected elements upwards |
| Alt+D | Moves selected elements downwards |
| Alt+R | Copies selected elements to the temporary cache |
| Alt+L | Inserts elements selected in the temporary cache into the tab order list, hence moving them from original position |
| Esc | Discards the changes made and closes the dialog |
| Return | Applies the changes made and closes the dialog |

**Keys for the variables names dialog**

The 
variable names dialog is opened with 
"Edit->Variable names". The dialog processes the following keys in addition to usual 
keyboard input:

| Keyboard shortcuts in variable names dialog |  |
|---|---|
| Key | Description |
| Return | Applies the changes in the name entry field to the corresponding element. Selects an element in the variable list and copies its name to the name entry field |
| Esc | Discards the changes made and closes the dialog |
| Return | Applies the changes made and closes the dialog. |

---

## The Xbase++ Compiler - XPP.EXE
The Xbase++ compiler can be started by entering XPP on the command line.
The general syntax of the call to the compiler is as follows:

```
   XPP [<Options>] <PRG-file>     //  or
   XPP <PRG-File> [<Options>]
```
<PRG-File> indicates the file name of the source code file to
compile. If the file name is specified without an extension, .PRG is
used as the file extension. <Options> set switches to control the
compile process. Compiler switches always start with a slash ("/") or
a hyphen ("-") and must be seperated by blanks (" ") from each other
(see below).

The program XPP.EXE contains two components: the preprocessor and the
actual compiler. XPP.EXE translates a source code file in ASCII format
to an OBJ file in binary format. The translation of the source code
occurs in two steps. First the preprocessor translates the program
code within the PRG file into modified code which the compiler
"understands". Then the compiler creates an OBJ file which the linker
is able to link into an executable program.

The result of the preprocessor can be output as a separate file with the
extension PPO (PPO stands for preprocessed output) using the compiler
switch /p. A PPO file is an ASCII file containing the code that the
compiler actually compiles. The preprocessor prepares program code for
the compiler and the compiler converts the prepared code into an OBJ
file.

Compiler switches

Constants defined by the compiler

---

### Compiler switches
The compilation of ASCII program code (either a PRG file or a PPO file)
into binary program code can be controlled in specific ways using
compiler switches. These switches must be specified along with the file
name of the source code file when XPP.EXE is called. The following
switches (<Options>) are valid for the compiler:

**/?**

Display information about all compiler switches. The /? switch only
provides information and cannot be combined with other switches.

**/a**

Automatic MEMVAR declaration

When this switch is used, all variables specified with PRIVATE, PUBLIC
or PARAMETERS are explicitly declared as MEMVAR.

**/b**


Insert debug information

When /b is used, debug information is written into the resulting OBJ
file. This includes row numbers, names of lexical variables, the source
code file name and other information.

If the /b switch is not included, the debugger cannot display
information about the program source code at runtime of the resulting
Xbase++ program. The debug information increases the size of both the
OBJ file and the executable EXE file. For this reason, the final version
of a program should be compiled and linked without /b.

**/coff**


Creates object files in Common Object File Format (COFF)

The Xbase++ compiler creates COFF object files if the switch /coff is
set. On Windows platforms, this switch is activated by default. To 
create OMF object files, the /omf switch must be used.

**/com**

Use compatibility mode

In the compatibility mode, all identifiers (names) for functions,
procedures, methods and variables are considered significant by the
compiler only up to a maximum of 10 characters. The /com switch
activates this mode. It should only be set when compiling Clipper
programs with function names that are actually longer than 10 characters
but abbreviated using only the first 10 characters. The side effect of
the /com switch is that all Xbase++ functions with identifiers more than
10 characters long can no longer be called.

**/d<id>[=<val>]**

#define <id>

The /d switch specifies the #define constant <id> to the compiler on the
command line. The #define constant is valid within the source code file.
Optionally, the constant can be assigned the value <val>.
If the value is to be a string literal (eg. #if LANG == "GER"), it must 
be enclosed in single or double quotation marks. Single quotation marks 
are recommended however, because command shell-specific escape rules must 
be considered for double quotation marks.

**/dll[:DYNAMIC]**


Create OBJ file for a DLL file

The /dll switch directs the compiler to include additional information
necessary for the creation of a DLL file in the OBJ file. All OBJ files
which are to be linked into a DLL file must be compiled using /dll. If
the linker will create an EXE file, the switch must not be used.

**Important:** If a DLL file is to be loaded and released during runtime
of an Xbase++ application using the functions DllLoad() and
DllUnload(), the additional keyword :DYNAMIC must be specified.

**/err:<count>**


Terminate compiling after <count> errors

By default, the compiler terminates the compile process as soon as it
registers 20 program errors. This value can be changed using the /err:
switch. <count> specifies the maximum error count before compiler
termination.

In some cases the number of 20 errors is reached very quickly. When the
compiler detects a syntax error it tries to find the next entry point
in the source code to continue the compile process with the remaining
code. If no entry point is found after an initial error the compiler
reports additional syntax errors even if the code is correct.

**/es**


Creates a operating system error code for warnings

When the switch /es is set the compiler creates an OS error code already
for warnings and not when a syntax error is detected.

**/ga**


Converts literal strings from ANSI to OEM

When the /ga switch is set, all literal character strings in the
PRG source code are converted from ANSI to OEM before the compiler creates
the OBJ file.

**/go**


Converts literal strings from OEM to ANSI

When the /go switch is set, all literal character strings in the
PRG source code are converted from OEM to ANSI before the compiler creates
the OBJ file.

**/i<path>**


Search directory for #include files

The /i switch specifies an additional search directory *<path>*
for the compiler to use when locating #include files. Normally, the
compiler only searches for these files in the current directory and
those directories specified by the INCLUDE environment variable.

**/l**

Insert no line numbers

If the /l switch is used, no line numbers are included in the OBJ file.
This decreases the size of the executable EXE file, but has the
disadvantage that it disables ability of the function ProcLine() to
return line numbers. If /l is used and a runtime error occurs, it will
not be possible to determine which line in the source code caused the
error.

**/link[:"options"]**


Creates an EXE from the object file

The /link switch causes the compiler to start the linker when the OBJ file
is successfully created. In this way it is possible to create an EXE file
from a single PRG file by invoking the compiler only. Options for the
linker can be specified with the /link switch as well. They must be
enclosed in double quotes and are then passed on to the linker.

**/m**

Ignore SET PROCEDURE TO (ProcRequest)

The /m switch prevents automatic insertion of additional source code
files (PRG files) which are specified using the command SET PROCEDURE
TO. Since SET PROCEDURE TO is purely a compatibility command, the /m
switch does not generally need to be used.

**/n**

No implicit start procedure (MAIN)

If program code is found in a source code file outside a FUNCTION,
PROCEDURE or METHOD declaration, this program code is implicitly
condensed in the procedure MAIN(). This default behavior can be
suppressed by the /n switch. The compiler then creates error messages if
it finds program code outside of a FUNCTION, PROCEDURE or METHOD
declaration.

**/nod**

No default library in OBJ file

If the /nod (no default library) switch is used, the name of the file
XPPRT1.LIB is not implicitly included in the OBJ file. The linker then
only uses the LIB files specified with the /r switch.

**/o<name>**

Rename OBJ file

Normally, the compiler creates an OBJ file which has the same file name
as the PRG file it is created from. The /o switch is used to rename the
resulting OBJ file to *<name>*. If a different path is used in *<name>*,
specifying the path name is sufficient. The name of the path must be
terminated using a backslash \. The OBJ file is then created in the
specified path with the same file name as the PRG file.

**/omf**


Creates object files in Object Module Format (OMF)

The Xbase++ compiler creates OMF object files if the switch /omf is
set. On the OS/2 platform, this switch is activated by default. To 
create COFF object files, the /coff switch must be used.

**/p**


Create preprocessor output (PPO file)

If the /p switch is included, the compiler creates a PPO file containing
the preprocessor output in addition to creating the OBJ file. The file
has the same name as the source code file, but has PPO instead of PRG as
the file extension. A PPO file can be used to determine whether user
defined commands are correctly translated by the preprocessor.

**/pptrace**

Trace preprocessor's work

The /pptrace commands the preprocessor to print information
about the applied translations (#[x]command/#[x]trans). This
can help to find errors in these directives during development.

**/profile**

This option will generate profiling information used by the Xbase++
profiler. You need the Xbase++ profiler installed to successfully link
and run the program.

**/q**

No screen display during the compiling (quiet)

The /q switch suppresses the display of line numbers during compilation.
This allows the compiler to work faster.

**/r<libname>**


Specify LIB file for linker

The /r switch is used to specify an additional library <libname> for the
linker to search in order to resolve external references when linking
the OBJ file. By default, the linker searches the file XPPRT1.LIB and
it does not need to be explicitly specified unless the /nod switch is
used.

**/s**


Only test syntax

If the /s switch is used, the compiler merely performs a syntax check of
the source code file and does not create an OBJ file.

**/u[<name>]**


Use user-defined STD.CH

The /u switch defines the #include file <name> as a replacement for the
file STD.CH which is included by default in all source code files during
compilation. A programmer who only uses commands to a very limited
extent can copy these commands from the file STD.CH to another file and
specify this file as the default using /u. This saves time when the
preprocessor reads the #include file. If <name> is not specified, no
default #include file is used.

**/v**

Treat undeclared variables as MEMVAR

By default the compiler treats undeclared variables which are not
preceded by alias names as field variables. The /v switch causes the
compiler to treat these undeclared variables as dynamic memory
variables. These variables then receive the alias name MEMVAR->.

**/w**


Display warnings

The /w switch causes the compiler to output warnings on the screen when
it detects undeclared variables which are not preceded by alias names.

**/wi**

Display warnings for non-initialized variables

The /wi switch produces warnings for all variables which are not
initialized and appear in expressions where the variables must have a
value.

**/wl**

Display warnings for non-lexical variables

The /wl switch produces warnings for all variables which are not
declared as LOCAL or STATIC or included in the formal parameter list of
functions, procedures and methods.

**/wn**

Display warnings for suspicious implicitly declared NILs

An implicitly declared NIL literal is created by the compiler if either
a literal array or a parameter list has an empty element, such as {1,}. 
Sometimes such a NIL-literal is unintentionally created and may cause 
undesired effects or runtime errors.

**/wn**

Display warnings for suspicious implicitly declared NILs

**/wu**

Display warnings for unused lexical variables

The /wu switch produces warnings for all lexical variables which are
declared and not used.

**/z**


Turn off logical short-cut optimization

The /z switch turns off the default "short-cut" optimization for the
logical operators .AND. and .OR.. Without optimization, all expressions
which are combined using logical operators are evaluated. With
optimization, combined expressions are evaluated only until the result
of the overall expression is clearly determined.

The compiler switches can be globally set by using the environment variable
XPPCMDLINE. This can be useful if you need to temporarily turn on a switch
or pass a define without changing the project file or the makefile.

```
   SET XPPCMDLINE=/w /wi /wu /b
```
This will turn on the options /w /wi /wu and /b for all subsequent calls
to Xpp.exe using this environment.

**Examples for the Xbase++ compiler**

The following example performs a syntax check for the file MAIN.PRG and
writes the preprocessor output into the file MAIN.PPO without displaying
line numbers.

```
   XPP MAIN /s /p /q
```
The next example creates the file TEST.OBJ including debug information.
The OBJ file is written to the path \XPP\OBJ\. No implicit MAIN()
procedure is created and warnings are displayed on the screen during
compilation:

```
   XPP TEST /b /n /w /o\XPP\OBJ\
```

---

### Constants defined by the compiler
By default, the Xbase++ compiler predefines some constants to identify
the compiler and to identify the operating system. This
allows program code specific for a compiler or an operating system to
be excluded from compilation, using the directives *#ifdef*,
*#ifndef*, *#else* and *#endif*. The *#define* constants are:

| Predefined #define constants |  |  |  |
|---|---|---|---|
| #define | Value | Meaning | Example |
| __XPP__ | <version as string> | Xbase++ compiler in use | "Xbase++ (R) 1.80.277" |
| XPPVER | <version as number> | check for compiler versions | 1800277 |
| __WIN32__ |  | Windows 32 bit version |  |
| __OS2__ |  | OS/2 version of Xbase++ |  |
| __XPP_PROFILE__ |  | compiling with /profile |  |

For example, if the same PRG file is to be compiled by Xbase++ and Clipper,
there may be situations where both compilers behave differently. Such
conflicts can be resolved as follows:

```
   #ifdef __XPP__
       <Xbase++ Code>
   #else
       <Clipper Code>
   #endif

   #ifdef XPPVER
   #if XPPVER > 01810000
       <requires Xbase++ higher than version 1.8 to compile>
   #endif
   #endif
```
In this way, program code for different compilers can be maintained in
the very same PRG file.

Additional constants defined by the compiler are available for debugging
and/or versioning purposes. They can be used in the following way:

```
   ? __FILE__, __LINE__, __DATE__, __TIME__
```
The compiler replaces these constants with the corresponding information,
i.e. the values for these constants change while the compiler processes
source code files.

__FILE__

A character string containing the name of the source code file.

__FILEPATH__

A character string containing the name and the complete
path of the source code file.

__LINE__

A numeric value indicating the source line number where this constant appears.

__DATE__

A character string containing the compilation date in the format
"YYYYMMDD", with YYYY being the year, DD is the day and MM is the month.
This format can be converted to a variable of type Date by Stod().

__TIME__

A character string containing the compilation time in the format HH:MM:SS.

---

## The Xbase++ Debugger - XPPDBG.EXE
This chapter describes the debugger provided with Xbase++. The debugger
is a powerful tool for program development and helps the programmer find
errors in applications running in the VIO, hybrid, or GUI mode. The
debugger itself runs in an XbpCrt window and is primarily written in
Xbase++.

Basics of the debugger

The menu system of the debugger

File menu

Run menu

Monitor menu

Commands menu

Options menu

Help menu

Options for the Debugger

Working with the debugger

Setting breakpoints

Inspecting errors

---

### Basics of the debugger
The Xbase++ debugger is started by entering XPPDBG on the 
command line and runs as an independent process. If the filename of an
Xbase++ application is specified as a command line argument, this
application is started as another process and debug information about
the Xbase++ application can be displayed. For debug information to be
available, all of the PRG files of the Xbase++ application must have
been compiled using the compiler option /b and the resulting OBJ files
linked using the linker option /DE. Otherwise no debug information is
available.

The debugger primarily displays debug information about the source code
of the application being executed and controlled by the debugger. Any
memory variable can be displayed and its contents edited at runtime
using the debugger. This is possible whether the variable is declared
LOCAL, STATIC, PRIVATE, or PUBLIC. The debugger can also display the
callstack, that lists all default user-defined functions, procedures,
and methods.

The debugger can interrupt the running application and control the
application via breakpoints or using single step mode (this means the
source code of the application is processed line by line). Breakpoints
automatically interrupt the application and reactivate the debugger.
This allows the application to be run step by step to limit and localize
the location of an error. The debugger also includes a command line
where valid Xbase++ expressions can be executed within the application.

Navigating within the debugger is done using the mouse or short-cut
keys. The most important short-cut keys are F8, F5 and the key
combination Ctrl+S. F8 executes the next source code line of the
application when in single step mode. The F5 key ends the single step
mode of the debugger and returns control back to the application until
the debugger is reactivated using Ctrl+S (stop application) or a
breakpoint is reached. Most other aspects of the debugger are menu
driven. The current activity of the debugger is shown by a colored area
within the menu bar. Red means the debugger is inactive and the
application is running. Green means the debugger is active and controls
the application.

If the line of the source code exceeds the width of the source code 
window, press the space bar to view the complete line.

**Important:** When the application is active, the application
can only be interrupted using the key combination Ctrl+S when program
code is being executed in the application. If the application is in a
wait state, it is not executing code. This happens during WAIT,
Inkey(0), and AppEvent(). As long as the application is waiting for
keyboard entry or an event, the debugger cannot intervene in the
application since no code is being executed in the application. In this
case, the window of the application must be brought into the foreground
and a key pressed if necessary so that the application ends the wait
state. Only then can the debugger regain control.

The Xbase++ Debugger displays the source code located in the
same directory where it has been compiled by default. If the source
code cannot be found, the debugger prompts for 
a search path where source code files can be found. The search path 
may contain more than one path separated by ';'. The popup 
dialog has three buttons.

| Source code search dialog |  |
|---|---|
| Button | Description |
| OK | Used to add the entered path to the current search path. This is the default action. |
| EXIT | Ignore entered data. |
| IGNORE THIS DIALOG | Disable the dialog completely. The dialog does not popup again if a file cannot be found. |

There are two other options to specify a source path: The commmand line
option /s:<path> or the environment variable XPPDBG_SRCPATH.

---

### The menu system of the debugger
The main menu of the debugger is always visible as the top line of the
debugger window. It contains the following menu items:

**File**

Activates the file menu. This allows navigation within the code window,
selects application source code files for display in the code window and
terminates the debugger.

**Run**

Activates the run menu. Run menu options control how the application is
run, restart the application and can select another Xbase++ application
to debug.

**Monitor**

Activates the monitor menu. This opens or closes the monitor window for
displaying memory variables and the callstack window for displaying the
active functions and procedures.

**Commands**

Activates the command menu. Command menu options control the command
window of the debugger and allow breakpoints to be set or deleted.

**Options**

Activates the options menu. This menu configures the debugger and allows
the current configuration to be saved.

**Help**

Displays a help window.

---

#### File menu
The file menu contains options that specify the source code file
displayed in the debugger's code window and what section of the source
code is visible.

**Open module**

This option opens a file dialog that lists all the PRG files containing
source code. A selection is made in the window using the Return key or
by double clicking the highlighted item. The selected PRG file is
displayed in the code window of the debugger and breakpoints can be set
in this file using the F9 key or Return.

The file names will be displayed with their complete path (full view). 
The TAB key
switches between that view and a file name view (short view). Pressing a
letter corresponding to the first letter of a file listed in this view
will cause the cursor jump to the next matching file name.

A selection window can also be opened containing a list of all
functions, procedures, and methods contained in the PRG file. This
selection window is opened by clicking the right mouse button or using
the key combination Ctrl+Return after a PRG file is selected.

**Goto Line**

This option opens an input window that allows specification of a line
number for the debugger to display in the code window.

**Goto Function**

This option displays the source code of any function or procedure in the
code window. If the source code for the function is not in the PRG file
that is currently displayed in the code window, the debugger opens the
appropriate PRG file.

If several functions with the same name exist (STATIC FUNCTIONs) the debugger 
displays a list of possible files where a function having the specified this name
is implemented. The same applies to the Callstack monitor.

To go to a method of a class, enter the classname followed by a colon and
the method name, like "MyXbpMLE:init". Additionally, the
line number to navigate to can be specified by appending the character
'#' and the line number, like "MAIN#567".

**Where**

This option displays the current program line being executed in the code
window. The appropriate PRG file is loaded if it is not already visible.
This option performs the same functions as "Open module" and "Goto ..."
to reposition the source code on the current line after the code window
is scrolled or another window is opened.

**Exit**

This option terminates the debugger.

---

#### Run menu
This menu contains options to control the Xbase++ application. This
includes selecting and restarting the application.

**Restart**

This option terminates and then restarts the current Xbase++
application. All set breakpoints and activated monitors will remain
visible after restart.

**Startup**

The option terminates the current application and opens a window where
an application file name can be entered. This allows a different Xbase++
applications to be debugged without terminating and restarting the
debugger.

**Step**

The short-cut key for this option is F8. Either selecting the menu option
or pressing F8 executes the next program line in the application source
code.

**Trace**

The short-cut key for this option is F10. Pressing F10 and selecting this
menu option both cause all functions and procedures called by the
current program line to be completely executed before the debugger
pauses program execution on the next line. This skips stepping through
the source code of the calling function or procedure.

**Go**

F5 is the short-cut key for this option. This returns control to the
application and turns the debugger off. The debugger can only regain
control by being reactivated with the key combination Ctrl+S or if a
breakpoint occurs. If Ctrl+S is pressed, the debugger window receives
input focus, meaning it must be in the foreground. If the debugger does
not display a "green light" after Ctrl+S, the application is in a wait
state condition and does not execute any code. In this case the
application must receive an event so that it leaves the wait state.
The easiest way to accomplish this is to click on the application
window with the mouse and if necessary press a key.

**Goto Cursor**

F7 is the short-cut key for this option. The debugger lets the program
code of the application run to the current line in the code window and
then interrupts program execution. This menu option and the F7 key set
the current line in the code window as a temporary breakpoint.

**Step Back**

The short-cut key for this option is F4. This option effectively uses
the line after the current procedure or function as a break point. When
pressed, the current procedure or function runs to completion. The
debugger interrupts the program as soon as the current function is
terminated. It then positions the code in the code window on the next
line of the source code file that called the function or procedure that
was active when F4 was pressed.

---

#### Monitor menu
This menu includes options to open windows for viewing memory variables
and/or the callstack. The information in the windows is automatically
updated while the application is running. When the monitor window is
active, a variable can be selected with a double click and then edited.
The corresponding PRG file is automatically loaded into the code window
when any one of the functions or procedures in the callstack window is
double clicked with the left mouse button.

**Local**


Turn the display of variables of the LOCAL storage class on or off.

**Static**

Turn the display of variables of the STATIC storage class on or off.

**Private**


Turn the display of variables of the PRIVATE storage class on or off.

**Public**

Turn the display of variables of the PUBLIC storage class on or off.

**Field**

Turn the display of variables of the FIELD storage class on or off.

**Self**

Turn the display of member of the current object on or off.
The debugger must be stopped in the context of a method of the object, 
that means, self must exist. The member variables are ordered
by inheritance level, and a consecutive number depicts 
the levels. The topmost base class will be displayed last.

**Callstack**

Turn the display of the callstack on or off.

An array displays the callstack's elements. The output is created 
according to function Var2Char(), without displaying the data types of 
each element. A code block is shown in its literal representation and 
objects are showing by class name.

---

#### Commands menu
The command window is opened or closed using options in this menu. This
window displays the result of all expressions entered on the command
line of the debugger. It also records the expression entered and their
result. The up arrow key can be used to retrieve a previously entered
expression which can be executed again by pressing Return. In addition
to managing the command window, the menu also manages breakpoints. A
breakpoint designates a line in the source code of the application where
the program is automatically interrupted. If a breakpoint is reached
while the application is running, the debugger is reactivated and
regains control.

**Toggle Breakpoint**

F9 is the short-cut key for this option. Alternatively, the Return key
can be pressed. This option defines the current line in the application
source code as a breakpoint or clears a previously defined breakpoint on
this line. Whether or not a line is defined as a breakpoint is indicated
at the beginning of the source code line in front of the line number.

If a breakpoint shall be toggled at a place of the source code where there
is no executable code, as on wrapped lines, for example, the debugger will look
within the next 3 lines for executable code and will jump there if possible.

**Delete All Breakpoints**

This option deletes all of the defined breakpoints in all source code
files.

**List Breakpoints**

This option lists all defined breakpoints in all source code files.

The Return key toggles the breakpoint. The TAB key will leave this
dialog and jump to the respective line in the source code.

**List Workareas**

This option lists all open workareas of the current thread. You can
switch to a workarea by hitting the return key.

**Note:** This changes the
current workarea of the debugged program.

**List Threads**

This option lists all threads of an application and allows for controlling
individual threads during a debugging session. Threads can be disabled,
which prevents them from executing code while other threads are running.
Also, debugging focus can be revoked from threads so that the debugger
ignores all break points in threads having no focus. Hence, these threads
are no longer monitored by the debugger but continue to run as long as
they are not disabled.

| Description of the columns |  |
|---|---|
| Column | Content/Meaning |
| Is Current thread | Marked with * if this is the current thread |
| Thread Id | User-level thread ID equal to ThreadId() |
| System Handle | Thread handle at operating system level |
| System Thread Id | Thread ID at operating system level |
| State | Either RUNNING or SUSPENDED |
| Can Run | Either ENABLED or DISABLED (state cannot be RUNNING) |
| Is Debugged | Either FOCUS (debugger monitors thread) or NOFOCUS (thread is not debugged) |

The system thread handle and ID are only of interest when
you are dealing with the operating system directly, like when
calling the API using DllCall().

**Open Command Window**

This option opens the command window. Expressions can then be entered on
the command line of the debugger. When the command window is already
opened, this menu option is replaced with "Close Command Window".

**Clear Command Window**

This option deletes all the lines previously recorded in the command
window.

---

#### Options menu
This menu allows several aspects of the debugger to be configured or the
current window configuration to be stored. Configuration data is saved
in a file with the extension .@@@ and the same file name as the EXE
file. If this file exists in the current directory, it is read by the
debugger and used for configuration.

**Debug Program Startup**

If this option is selected, the debugger also displays the program code
executed before the call to the Main procedure. This displays the
functions AppSys(), DbeSys() and any other INIT PROCEDURE.

**Check Time Stamps**

This option can be turned on or off. If it is activated, the debugger
compares the time stamp of the source code files of the application with
the time stamp on the executable files and gives a warning if the
executable files (DLL and EXE files) are older than one of the source
code files.

**Set Tab Width**

This option specifies the number of blank spaces that are used to
replace tab characters when displaying source code in the code window of
the debugger.

**Cmds Executed on Startup**

If this option is set, all commands entered into the command window
will be automatically executed on the next startup using the saved
Restart Info.

**Inspect ACCESS/ASSIGN**

By default, all member variables protected by ACCESS and/or ASSIGN methods
can be inspected in the variable monitor.
If Inspection of ACCESS/ASSIGN is disabled only those member
variables are displayed that are declared with the VAR statement.
This means that code is no longer executed to read or write the value
of a member variable that is protected by ACCESS and/or ASSIGN.
Furthermore, computed member variables are also not displayed in the
variable monitore.

When code is executed to read or write member variables this may cause
inadvertent changes in the state of the application being debugged.
For example, the record pointer may be inadvertently moved.

**Save Restart Info**

This option saves the current debugger configuration, all current
breakpoints and the commands entered into the command window. 
The file created has the same file name as the application
and the extension ".@@@". If XPPDBG **-n** <EXE-file> is specified on
the command line, the debugger ignores the saved information and
does not load the @@@ file.

---

#### Help menu
This menu contains options that display help information for the
debugger.

**Short Help**

This option opens a small help window that displays the short-cut keys
for controlling the debugger.

---

### Options for the Debugger
The general syntax for the call is:

```
   XppDbg [<option>] <exefile> [<parameters>]
```
**<exefile>**

The name of the Xbase++ executable. The extension .EXE is assumed.

**<parameters>**

Parameters for the program to be debugged can be passed right after the
name of the <exefile>. If a parameter includes spaces
the string has to be quoted according to the quoting rules of 
the used command shell.

**/?**

Display information about options of the debugger.

**/i**

The debugger's first stop is ErrorSys() instead of Main() or
the INIT procedures. This allows debugging of the functions ErrorSys(), 
AppSys() and DbeSys(). This command line option has the same effect as
the option "Debug Program Startup".

**/n**

The restart info is not used.

**/s:<source path>**

A source path can be added to lookup source files if the original
location (at compile time) is not available when debugging.

**/na**

ACCESS/ASSIGN variables are not inspected. See the
Options menu for more information.

**/mf**

Turn on the display of variables of the FIELD storage class.

**/ml**

Turn on the display of variables of the LOCAL storage class.

**/mp**

Turn on the display of variables of the PRIVATE storage class.

**/ms**

Turn on the display of member of the current object.

**/mt**

Turn on the display of variables of the STATIC storage class.

**/mu**

Turn on the display of variables of the PUBLIC storage class.

---

### Working with the debugger
The debugger's purpose is to help the programmer find and resolve
program errors. This section discusses the capabilities offered by the
debugger and offers advice on how to locate errors. Program errors
leading to program termination must be differentiated from those that
cannot be identified by the runtime system. Errors that cause program
termination are relatively easy to locate, since the default error
handling routine displays information about the type and location of
the error on the screen. The most important information for locating a
runtime error is the name of the routine and the source code line
number in the PRG file where the error occurred. If the reason for the
error is not obvious, a breakpoint can be set on this line in the
debugger and the conditions leading to the runtime error examined with
the debugger.

---

#### Setting breakpoints
The debugger is started by entering XPPDBG <EXE file> on the 
command line. It loads the executable file <EXE file> and stops the
Xbase++ application on the first executable program line. An implicit
breakpoint is set on this line. If a runtime error occurs, the debugger
identifies the name of the routine where the error occurred along with
the line number in the PRG file. To set a breakpoint at this line, the
option "Open Module" is selected in the file menu. This displays a
selection window containing the names of all the PRG files. After the
highlight is positioned on the name of the file where the routine
causing the error is found, clicking the right mouse button on the
highlighted file (or the key combination Ctrl+Return) will open a second
window listing all the routines contained in the PRG file. The routine
that generated the error can be selected from this list. Double clicking
with the left mouse button or pressing the Return key opens the
corresponding PRG file and positions the code window to the selected
routine.

Within the code window the highlight should be positioned on the program
line where the error occurred. A breakpoint is set by double clicking
the left mouse button on the highlighted line or by pressing F9 or the
Return key.

A debug session generally starts by setting breakpoints. Any number of
breakpoints can be set. The option "Save Restart Info" can be selected
in the options menu to save the breakpoints from one execution of the
application to the next. The line numbers of the breakpoints are then
saved in a file with the same file name as the application and the
extension ".@@@".

After breakpoints are set, the application is run by pressing the F5
key. The colored area in the menu bar of the debugger changes from
green to red. This indicates that the application, and not the
debugger, has input focus. The debugger interrupts the application and
regains control as soon as a breakpoint is reached. The colored
highlight then changes from red back to green.

---

#### Inspecting errors
As soon as the debugger has interrupted the application at a breakpoint,
the current status of the application can be more closely examined. The
monitor window is opened from the monitor menu to display the contents
of all visible variables. Variables are organized based on their storage
class (LOCAL, STATIC, PRIVATE and PUBLIC). If a variable has an
incorrect value, it can be changed using the debugger. To do this, the
monitor window is selected by clicking the left mouse button or using
the Tab key. Within the monitor window the highlight must be positioned
on the corresponding variable. An edit window is then opened by clicking
the left mouse button or pressing Return. The value of the variable can
be edited in this window. The edit window is closed by selecting OK.

Variables with the data type character, numeric, date or logical can be
displayed in an entry field where they can be edited. The display uses
Xbase++ syntax. 
When changing a value, pay careful attention to the syntax. For example,
delimiters must be present for a character string when a value of the
character data type is edited. If the variable is a code block, the
characters {|| and } must be included. The characters entered are
compiled using the macro operator and the result is assigned to the
variable.

If the variable to be edited is an array, the contents of the array
elements can be viewed using the View pushbutton. The maximum number of
elements displayed is 64. Elements in an array beyond this 64 element
limit can be examined by entering the numeric index for the first array
element to display in the entry field "Start".

The edit window displays only the essential information about an object,
such as the name of the class to which the object belongs. The contents
of the instance variables of an object are displayed by pressing the
View pushbutton. Only the instance variables declared in the class are
displayed. If the class is derived from other classes, the class names
of the superclasses are also displayed. Selecting a superclass displays
an edit window containing the instance variables for this class.

Only the instance variables of objects can be examined in the edit
window of the debugger. In many cases the return value of a method needs
to be checked. For example, the question might be "What is the class
name of the parent of this Xbase Part?" The parent can only be
determined using the method *:setParent()*: it does not appear in the
list of instance variables. Problems such as this are solved using the
command window of the debugger. To view the command window the option
"Open Command Window" is selected to open the command window. Below this
window the command line of the debugger is displayed and any expressions
can be entered. After pressing the Return key the expression is executed
and the result of the expression is displayed in the command window.

The parent of a particular Xbase Part can be determined on the command
line of the debugger in two ways. If the variable oXbp contains an Xbase
Part whose parent information is needed, either of the following two
expressions can be used on the command line of the debugger to determine
the parent class:

```
   oXbp:setParent():className()

   dummy := oXbp:setParent()
```
The first expression displays the class name of the parent in the
command window. The second expression creates a PRIVATE variable
referencing the parent. Selecting the option "Private" for the monitor
window displays variables of the PRIVATE storage class. The parent of
oXbp is displayed as the variable "dummy". This variable can be examined
with the debugger in the manner described earlier.

---

## The Xbase++ ProjectBuilder - PBUILD.EXE
The Xbase++ ProjectBuilder is a tool for managing entire software
projects. A project consists of at least one EXE file but can be comprised
of several EXE and/or DLL files as well. The description of a project is
contained in a project file. This is an ASCII file with the extension XPJ
(Xbase++ ProJect). It lists all necessary data for building a project.
For example, names of source files, information for compiler and linker
or which executable file must be created from which source files.

Creating a project file (XPJ file)

Using a project file

The structure of a project file

The definitions in a project file

Command line options for PBUILD.EXE

---

### Creating a project file (XPJ file)
The easiest way to create a project file is by using an ASCII file which
lists the names of all PRG sources which are part of a project. Such a file
can be created with the DIR command:

```
    DIR /b *.prg > project.txt

    PBUILD @project.txt
```
The output of the command DIR is directed into the file project.txt.
This file can easily be modified using a simple text editor to remove
names of PRG files which are located in the current directory but are
not part of the project, for example. The ProjectBuilder (pbuild.exe)
reads such a file and creates from it a template for a project file
with the extension .xpj (this stands for Xbase++ ProJect).

For small projects, the basic structure of a project file can also be
created quickly with an editor. The following example shows a project
file for the program customer.exe which needs only four PRG files:

```
01:  [PROJECT]
02:     DEBUG                 = yes       // Project-wide definitions
03:     TARGET_DIR            = .\run
04:     project.xpj                       // The root of the project
05:
06:  [project.xpj]                        // List all EXE and DLL
07:     customer.exe                      // files of the project here
08:
09:  [customer.exe]
10:     INTERMEDIATE_DEBUG    = .debug
11:     INTERMEDIATE_RELEASE  = .release
12:     GUI                   = no
13:     customer.prg                      // List all sources for each
14:     getcust.prg                       // EXE and/or DLL file separately
15:     print.prg
16:     viewcust.prg
```
The example shows the major characteristic of an XPJ file: it is
divided into different sections, each of which begins with a symbolic
name enclosed in square brackets. The first section must always be named
[PROJECT]. It is the entry point for the ProjectBuilder and lists
definitions valid for the entire project. In this example, a program
containing debug information is to be created (line 2). At the end of 
the definitions list (line 4), the name of the next section which is to 
be analyzed by the ProjectBuilder appears.
This section is the root of the project and is typically named project.xpj.
Only one such section can exist in an XPJ file. The section lists all 
executable files which are part of the project, or which must be distributed 
later to customers, respectively. This includes both EXE and DLL files. 
Each name of an executable file is used again as the name for another 
section which lists the names of the source files the executable file is 
created from.

As a result, the structure of an XPJ file represents the dependencies
which exist between source and target files of a project. For example,
the beforementioned file customer.exe is a target file which depends on
four PRG files, or sources, respectively. Whenever a source is changed, the target
must be updated. The ProjectBuilder analyzes the dependencies between
source and target using a project file and updates an entire project
to reflect the latest changes.

The example above shows only the basic structure of an XPJ file as it
can be easily created with an editor. However, many more dependencies
can exist between different files of the same project. These include,
for example, dependencies between CH->PRG, PRG->OBJ, OBJ->EXE or OBJ->DLL
and DEF->LIB files. The ProjectBuilder is able to detect all of these
numerous dependencies automatically once the basic structure of a
project file is created. For this, PBUILD.EXE is started with
the /g switch (g for generate):

```
   pbuild customer.xpj /g
```
The switch /g causes pbuild.exe to analyze all dependencies that exist
within a project. The ProjectBuilder then expands a (rudimentary) project
file and adds all missing information to the XPJ file. This frees
a programmer from quite a lot of typing, especially for large projects.
For instance, the ProjectBuilder expands the previous example XPJ file 
by 19 lines. As a result, the project file grows from 16 to 35 lines:

```
01:  [PROJECT]
02:     VERSION               = 2.2
03:     DEBUG                 = yes
04:     TARGET_DIR            = .\run
05:     project.xpj
06:
07:  [project.xpj]
08:     customer.exe
09:
10:  [customer.exe]
11:     COMPILE               = xpp       // Missing compiler and linker
12:     COMPILE_FLAGS         = /q        // information is added
13:     GUI                   = no
14:     LINKER                = alink
15:     LINK_FLAGS            =
16:     RC_COMPILE            = arc
17:     RC_FLAGS              =
18:     INTERMEDIATE_DEBUG    = .debug
19:     INTERMEDIATE_RELEASE  = .release
20:  // $START-AUTODEPEND                 // Automatically created
21:     collat.ch                         // dependencies
22:     get.ch
23:     memvar.ch
24:     prompt.ch
25:     set.ch
26:     std.ch
27:     customer.obj
28:     getcust.obj
29:     print.obj
30:     viewcust.obj
31:  // $STOP-AUTODEPEND
32:     customer.prg
33:     getcust.prg
34:     print.prg
35:     viewcust.prg
```
Changes appear in the [customer.exe] section, where all missing information for
compiling and linking is added. Furthermore, this section now contains a 
list of files for which the ProjectBuilder has detected dependencies. This 
automatically created list is enclosed by the markers
// $START-AUTODEPEND and // $STOP-AUTODEPEND in lines 20 and 31. Both
markers indicate an area in the project file which may be changed
automatically when pbuild.exe is called subsequently together with
the /g switch. Therefore, a project file should not be altered between
these markers as changes in this area can get lost.

---

### Using a project file
Once a project file (XPJ) is created, it can be built and maintained by 
invoking pbuild.exe on the command line. In the following, typical usage
scenarios involving XPJ files are outlined. For more details and a
thorough explanation of the ProjectBuilder options used in the examples,
please refer to the section 
Command line options for PBUILD.EXE.

> Note: By default, the ProjectBuilder searches for a project file named
> project.xpj in the current directory. Also, a default extension of .xpj is
> assumed in case no extension is specified.

Typical usage scenarios with project files
**Building the project**

This recompiles only modified source files and creates the corresponding
target(s).

```
   1) // Building the project
      pbuild               // (project.xpj)
      pbuild customer      // (customer.xpj)
      pbuild customer.xpj

   2) // Building a specific target
      pbuild /t:myapp.exe  // (project.xpj)
      pbuild customer.xpj /t:demo.dll
```
**Rebuild everything**

This recompiles all source files and builds the respective target(s),
regardless of whether changes have been made since the last build.

```
   1) // Rebuilding all targets in a project
      pbuild /a            // (project.xpj)
      pbuild customer /a   // (customer.xpj)

   2) // Rebuilding everything in target myapp.exe
      pbuild customer.xpj /t:myapp.exe /a
```
**Cleaning up**

This removes all intermediate files as well as the target
binaries. Sources and other files referenced in the project
file are not affected.

```
   1) // Cleaning up the whole project
      pbuild /c   // (project.xpj)

   1) // Cleaning up a single target
      pbuild customer.xpj /t:myapp.exe /c
```
**Rebulding dependencies**

When sources files are added or removed to a project file, the 
dependenciies of the corresponding target(s) may have to be
recomputed to ensure the ProjectBuilder correctly detects changes
in and recompiles these files when the project is next rebuilt.

```
   1) pbuild /g   // (project.xpj)
```

---

### The structure of a project file
The structure of a project file is divided into sections. The first section
[PROJECT] contains definitions which are valid for the whole project and refers
to the second section. The second section [project.xpj] refers to further sections
that maintain the definitions of the targets.

```
   [PROJECT]
       DEBUG = YES   // project-wide definition
       project.xpj   // reference to the second section

    [project.xpj]
       app.exe
       common.dll

    [app.exe]
       GUI = YES     // definition valid for the target app.exe
       main.prg      // the first source code file of the target
       main.arc      // the first resource file of the target
       ...           // other source files

    [common.dll]
       DEBUG = NO    // overwrite the global definition for the target common.dll
       ...           // the source files of the target common.dll
```
Sources for a target can be program source files (PRG) or resource
files (ARC) for example. The source files are compiled with the compiler (xpp.exe) or resource
compiler (arc.exe) and linked to the executable file.

When a target file is to be created as a dynamic library (DLL file), the
corresponding file name must have the the DLL extension. The ProjectBuilder
automatically creates all necessary files for creating a DLL. This includes
the export definition file (DEF file) and the import library (LIB file). The
latter must be linked to an EXE that uses functions contained in a DLL.

When setting up the project file it is sufficient to list the source files (PRG
files and resource files if necessary) in the Target sections. The project file
can then be extended with standard definitions by calling pbuild.exe 
with the command line parameter /g.

The ProjectBuilder supports definitions which are described in
the next chapter. A
definition has the syntax "DEFINITION_NAME = DEFINITION_VALUE".
On the right side of the name/value tuple, the macro operator can be used to insert
the value of a definition. The macro operator has the syntax "$(DEFINITION_NAME)".
Also supported is a set of macros which can be used instead of
the definition name in the form "$(MACRO_NAME)". These macros are expanded
as shown in the following table.

| Project Macros |  |
|---|---|
| Macro | Expansion |
| ASSETS_PATH | The full qualified path of the assets directory |
| DEBUG_PATH | The full qualified path of the directory for debug intermediates |
| RELEASE_PATH | The full qualified path of the directory for release intermediates |
| TARGET_PATH | The full qualified path of the directory where the binary is deployed |

**ASSETS_PATH:**

The *ASSETS_PATH* references the asset repository of your project. A project's
asset repository is typically located in the sub-folder ".assets" in the folder
containing your project file.

**DEBUG_PATH:**

The *DEBUG_PATH* is the full qualified directory where the intermediate files are
created for a debug build. The *DEBUG_PATH* depends on the definition INTERMEDIATE_DEBUG.

**RELEASE_PATH:**

The *RELEASE_PATH* is the full qualified directory where the intermediate files are
created for a non-debug build. The *RELEASE_PATH* depends on the definition INTERMEDIATE_RELEASE.

**TARGET_PATH:**

The *TARGET_PATH* is the full qualified directory where the binary is deployed and
depends on the definition TARGET_DIR.

---

### The definitions in a project file
All definitions supported in the project file are listed below. Definitions
in the [PROJECT] section are valid for all targets in the project.
Target sections may contain definitions that overwrite project wide
definitions.

**COFF_LINKER=**

This optional definition can be used to define the linker to be invoked
by the ProjectBuilder when OBJ_FORMAT= is set to COFF (Common Object File
Format). If COFF_LINKER= is not defined in this case, the ProjectBuilder
uses the linker defined with LINKER=.

**COMPILE=**

This indicates the name of the Xbase++ compiler. It is always XPP.

**COMPILE_FLAGS=**


All compiler switches to be set for compilation are defined here. Note
that the compiler switches /o and /b are not allowed to be used. Note
also that /i is a compatibility switch which should not be used for
integrating project-level .ch files. See **INCLUDE=** for further information.

**DEBUG=**

This definition can be set to YES (debug version) or NO (non debug version).
Executable files are created accordingly with or without debug information.
An executable file must be created with DEBUG=YES so that it can be
monitored with the debugger.

**DEPENDS_ON=** *)

This definition can be used to define a target name which this target depends on.
More than one **DEPENDS_ON=** definition can be present in a section if this target
depends on more then one other target in the project.
The ProjectBuilder resolves the
list of dependencies and automatically builds the targets in the required
order. If the values specified for **DEPENDS_ON=** lead to a cyclic 
dependency or if a dependency cannot be resolved, the ProjectBuilder terminates 
with an error.

**GUI=**


If a program is to run as text mode application, GUI=NO must be set.
Whenever a program performs graphic output, be it with Gra..() functions
or by using Xbase Parts, GUI=YES must be defined.

**INCLUDE=**

Add a search path to find .CH - files to the INCLUDE path inherited by the
process which calls PBUILD.EXE.

**Note:** **INCLUDE=** is an environmental switch intended for
integrating include files on the tool or framework-level.
Using **INCLUDE=** for adding additional search directories for .ch files 
which belong to your project is discouraged. Instead, .ch files should be 
referenced explicitly in the corresponding #include directive using 
target-relative addressing.

**INCLUDE_FROM=** *)

A single target from another project can be included into a project
with **INCLUDE_FROM**. This is done by adding a target section with an
**INCLUDE_FROM** definition to a project. The name of the target section must match
the name of a target in the project file which is referenced by **INCLUDE_FROM**.
By default, the ProjectBuilder uses the definitions specified for the target in 
the referenced project file for building the target. However, these
definitions can be superseded by adding definitions to the 
target section containing the **INCLUDE_FROM** definition.

The path to the other project can be specified either as a fully-qualified path, 
or as a path relative to the current project directory. The syntax
of **INCLUDE_FROM** is as follows:
INCLUDE_FROM = <path>\<projectfile>[:<targetname>]

The optional specifier <targetname> can be used to explicitly specify the target name
in the project referenced by **INCLUDE_FROM**. This allows the usage of different 
target names in the including and the referenced project.

Intermediate file as well as target file locations are defined by the including project.

**LIB=**

Add a search path to find .LIB and .OBJ files to the LIB path inherited by
the process which calls PBUILD.EXE.

**LINKER=**

This definition indicates the name of the linker that is used to
create EXE or DLL files from OBJ files. It is the linker that is
shipped with the operating system-specific Xbase++ version.

**LINK_FLAGS=**


All linker flags which are not covered by GUI= and DEBUG= are listed in
this definition. However, if the flags /PM and /DE are used here as well,
they override the corresponding definitions GUI= and DEBUG=.

**OBJ_DIR=**

Optionally, the directory for OBJ files can be defined. The compiler
creates OBJ files in this directory, and the linker searches it for these
files. Only one directory can be set for each target.

**Note:** The OBJ_DIR setting affects only the OBJ files listed in the
section of a project file that is delimited with // $START-AUTODEPEND
and // $STOP-AUTODEPEND. The ProjectBuilder completes these OBJ file names 
with the OBJ_DIR directory so that no path information may be specified 
for the files listed in the auto-dependency section. Additional OBJ files 
can be specified with a full qualified path outside the auto-dependency 
section.

**INTERMEDIATE_DEBUG=**

Specifies the location of the intermediate files such as OBJ and RES
files for debug builds. If this definition is specified, OBJ_DIR
is ignored.

**INTERMEDIATE_RELEASE=**

Specifies the location of the intermediate files such as OBJ and RES
files for non-debug/release builds. If this definition is specified, OBJ_DIR
is ignored.

**OBJ_FORMAT=**

Two values can be used for this definition to select the object file format:
COFF (Common Object File Format) or OMF (Object Module Format).
The ProjectBuilder then starts the
Xbase++ compiler XPP.EXE and invokes
AIMPLIB.EXE, if necessary,
using the corresponding switches /coff or /omf. In addition, the linker
specified with COFF_LINKER= or OMF_LINKER= is used in the build process.

**OMF_LINKER=**

This optional definition can be used to define the linker to be invoked
by the ProjectBuilder when OBJ_FORMAT= is set to OMF (Object Module
Format). If OMF_LINKER= is not defined in this case, the ProjectBuilder
uses the linker defined with LINKER=.

**POST_BUILD=** *)

This definition can be used to execute a command after the target is built.
The statement that follows the equal sign ("=") is then executed in a
command shell. More than one POST_BUILD definition can be present in a
section. In this case, the commands are executed sequentially, in the order
they were defined. If a command returns an error, execution of the 
ProjectBuilder is aborted. This behavior can be overridden by specifying a 
hyphen character ("-") as first character behind the equal sign ("=").

**POST_CLEAN=** *)

This definition can be used to execute a command after the target is cleaned.
The statement that follows the equal sign ("=") is then executed in a
command shell. More than one POST_CLEAN definition can be present in a
section. In this case, the commands are executed sequentially, in the order
in which they were defined. If a command returns an error, execution of
the ProjectBuilder is aborted. This behavior can be overridden by specifying 
a hyphen character ("-") as first character behind the equal sign ("=").

**PRE_BUILD=** *)

This definition can be used to execute a command before the target is built.
The statement that follows the equal sign ("=") is then executed in a
command shell. More than one PRE_BUILD definition can be present in a
section. In this case, the commands are executed sequentially, in the order
in which they were defined. If a command returns an error, execution of
the ProjectBuilder is aborted. This behaviour can be overridden by specifying 
a hyphen character ("-") as first character behind the equal sign ("=").

**PRE_CLEAN=** *)

This definition can be used to execute a command before the target is cleaned.
The statement that follows the equal sign ("=") is then executed in a
command shell. More than one PRE_CLEAN definition can be present in a
section. In this case, the commands are executed sequentially, in the order
in which they were defined. If a command returns an error, execution of
the ProjectBuilder is aborted. This behaviour can be overridden by specifying 
a hyphen character ("-") as first character behind the equal sign ("=").

**RC_COMPILE=**

This definition contains the name of the resource compiler as it is
shipped with Xbase++. Normally, additional resources are used for
GUI applications only.

There are additional notes at the end of this section for the OS/2 platform.

**RC_FLAGS=**


The flags for the resource compiler are set with this definition.

**RUNPARAMETERS=**


The parameters which are passed to your application when it is run or debugged in the
Xbase++ Workbench are set with this definition. The option has no effect when the project is 
built or cleaned. The value following the equal sign ("=") corresponds to the set of
options or parameters that you would specify when running your application from the
command line. It is normally specified using the
Run -> Parameters dialog in the 
Xbase++ Workbench.

**<SECTION>**

All entries in the [PROJECT] section defined without equal signs are used
as a reference to subsequent user-defined sections which are to be
analyzed by the ProjectBuilder. Normally, only one additional section
(the root section) is referenced. There must be at least one user-defined
section.

**TARGET_DIR=**

The TARGET_DIR definition in the [PROJECT] section specifies a single folder
where all targets of the project are deployed to.

By default, a binary target is created in the folder of the project file (XPJ) or
in a target specific sub-folder. To isolate dbf tables, configuration files or other
auxiliary data from the build/source directories and manage a dedicated deployment location,
TARGET_DIR shall be used.

Using TARGET_DIR in a target section defines the deployment location for that target only
and supersedes a potential definiton at the project level.

*) These definitions are target-specific. They cannot be used in the [PROJECT] section.

**Note:** If definitions are passed to PBUILD.EXE on the command line using
the /d switch, all existing definitions with the same name are ignored.

---

### Command line options for PBUILD.EXE
The ProjectBuilder is started from the command line by entering PBUILD.
If no project file is specified, the ProjectBuilder searches for the
file PROJECT.XPJ and creates the project described in that file.
The general syntax for the call is:

```
   PBUILD @<file>

   or

   PBUILD [<XPJ file>] [<options>]
```
**@<file>**

The character @ indicates a file which lists all sources which are part
of a project. *<file>* is an ASCII file that contains the name of
one source file in each line. It can be created very easily by entering
DIR /b *.PRG > PROJECT.LST on the command line, for example. From this
file, the ProjectBuilder creates a project file with the same file name
but a different file extension (XPJ). The name *<file>* is also used
for the executable file to be created.

**<XPJ file>**

When a project is not described in the file PROJECT.XPJ, the name of
the project file must be specified on the command line. The default
extension is XPJ.

**/? or /h**

Display information about options of PBUILD.EXE. The /? switch only
provides information and cannot be combined with other switches.

**/a**

The switch /a causes the ProjectBuilder to perform a complete compile
and link cycle for all sources of a project. This rebuilds an entire
project regardless of whether or not source files have been changed since
the last update of the project.

**/c**

The switch /c (clean) deletes all intermediate files found in the
AUTODEPEND section of the project file (OBJ, EXP, DEF, LIB, and RES files).
and the all target files (EXE and DLL files).

**/d<id>[=<val>]**

The definition *<id>* in a project file can be set to the value *<val>*
using the /d switch on the command line. For example, entering
PBUILD /dDEBUG=NO builds a project without debug information even if
DEBUG=YES is specified in the [PROJECT] section. The switch /d, therefore,
temporarily changes definitions without changing the project file.

**/g[:<name>]**


Specifying the switch /g causes the ProjectBuilder to analyze a project
for dependencies. It then generates a list of all files the target
file depends on. This option must be used to expand the basic structure
of a project file or when dependencies are changed. The basic structure
of an XPJ file covers only PRG files and targets (EXE or DLL). A complete
XPJ file, however, lists files with the extension CH, OBJ, ARC, DEF and
LIB (DEF and LIB files are used for creating DLL files).

Optionally, a new project file can be created by specifying *<name>*.
If the file name is omitted, an existing project file is overwritten.

**/k **

Temporary files are created in the course of a build process which are
deleted by default when the ProjectBuilder has finished. Using the
/k option (for *keep*) prevents the ProjectBuilder from deleting
the temporary files.

**/l **

When DLL files are part of a project, the ProjectBuilder automatically
creates corresponding DEF files (Export definition files) and LIB
files (import libraries). Normally this is not necessary when a PRG
file is changed but only when the number, sequence or identifiers of
exported functions change in the DLL.

For example, if a function in a
PRG file is changed by inserting a few lines of code, the PRG file
must be compiled and the DLL must be linked. However, the export
definitions and the import library do not need to be rebuild in this
case. Therefore, the /l switch suppresses automatic creation of DEF
and LIB files.

**/n**

With /n, the ProjectBuilder only displays all necessary steps to
update a project without performing the corresponding actions
(compiler and linker are not invoked).

**/q**

With /q, the ProjectBuilder suppresses all messages not telling
information about the success or failure of the build. The
/q switch will be forwarded to any tool that is executed by
the ProjectBuilder. As an example, the tool defined by
RC_COMPILE will be passed "/q" as an additional parameter.

**/t:<targetname>**

Normally, all defined targets of the project files are analyzed
and eventually rebuilt. The new option /t allows to specify only
one target to be processed. The name of the target must match
one of the target names defined inside of the project file without
the square brackets.

**/v**

The switch /v activates the verbose mode of the ProjectBuilder.

---

## The Alaska Linker - ALINK.EXE
The linker ALINK creates a single file containing executable 32
bit code from OBJ and LIB (libraries) files. OBJ files are the program
modules of an application created by the compiler and LIB files contain
collections of several OBJ files. The output file of the linker can be
either an EXE or a DLL file. All files to be linked by ALINK must comply
with the Common Object File Format (COFF).

**Note:** If an application is created by the ProjectBuilder PBUILD.EXE
it is not necessary to start the linker explicitly. The
ProjectBuilder invokes the linker automatically.

Calling the linker from the command line

Linker options

Environment variables for the linker

Creating DLL files

The utility program AIMPLIB.EXE

---

### Calling the linker from the command line
ALINK can be started from the command line and all files to be linked
must be specified on the command line. Alternatively a link script
which controls the link process can be used. The general syntax for
the call is:

```
   ALINK [<options>] <OBJ> [<LIB>] [<RES>] [/OUT:<EXE>]
```
or

```
   ALINK @<LinkScript1> [@<LinkScriptN>]
```
When ALINK is called, one or more OBJ files must be specified as input
files. The linker creates an EXE file as an executable program from the
OBJ files. By default, the name of the first OBJ file is used as the name
for the resulting EXE file. Input file names are separated by blank
spaces and may appear in any order on the command line. ALINK uses .OBJ
as default file extension. This means that OBJ files can be specified
without extension to the linker. ALINK uses extensions only for
searching files. It does not make any assumptions about file contents
from file extensions.

In addition to OBJ files, ALINK accepts LIB files and one RES file as input files.
LIB files are used for creating DLL files
(see Creating DLL files)
while a RES file contains binary resources, such as bitmaps or icons, which
must be available at runtime
(see The Alaska Resource Compiler - ARC.EXE).

Input files for the linker can also be listed in an ASCII file
*<LinkScript>* which must be specified with a preceeding @ sign on
the command line. The linker reads this file and links all files listed
therein to an executable output file.

Comments can be included in the *<LinkScript>* by using
the double slash for inline comments. To define a comment line,
an asterisk (*) must be placed at the beginning of the line.

---

### Linker options
The linker options pass information to ALINK specifying how an excutable
file is created. It uses keywords which are always preceded by a slash.
Linker options can be specified at any place on the command line, and
some of the key words can be abbreviated.

**/BASE:<n>**

With the option /BASE:<n>, the linker sets the specified base
address for loading the executable file. Default values are
0x400000 for EXE files and 0x10000000 for DLL files. If the operating
system is not able to load a file at the specified location, it
calculates a new base address and relocates the program. Information
about base addresses can be obtained by using the /MAP option. Base
addresses are then listed in a MAP file. The linker rounds the value
<n> to a multiple of 64kB.

**/DE[BUG]**

With option /DEBUG, the linker imports debug information, such
as symbol names and line numbers, into the EXE file. The EXE file can
still be executed outside of the debugger. Within the debugger, this
information is available only when the application has been linked with
the /DEBUG option.

Important: To receive debug information from the compiler, PRG files
must be compiled with the /b switch. A debug-enabled EXE file can be
created only by using the compiler option /b along with the linker
option /DEBUG.

**/DEFAULTLIB:<file>**

This option specifies an additional LIB file in which the linker is to
search for resolving external references. The linker first searches the
libraries specified on the command line, then the /DEFAULTLIB
libraries and finally those named in OBJ files.

**/DLL**

With this option, the linker creates a DLL file instead of an
EXE file. All OBJ files to be linked to a DLL must be compiled using the
/dll switch of the compiler.

**Note:** When using the option /DLL, not only OBJ files but also the
export definition file (EXP file) must be specified to the linker
(see Creating DLL files).

**/FORCE:MULTIPLE | UNRESOLVED**

The option /FORCE forces the linker to produce an executable file even if
it has detected unresolved external symbols and/or multple declarations of
the same sysmbol. The executable file is then not correct and only those
parts of the program that do not use the symbols in question may run
error free.

If the linker should tolerate both unresolved symbols and multiple
declarations of one symbol, the /FORCE switch must be used twice (Alink <file> /FORCE:MULTIPLE /FORCE:UNRESOLVED).

**Caution:** we strongly discourage you from using the /FORCE option.
If you use it, you must be aware that the output file may be incorrect. To
run an incorrect program can lead to a crash of the program and/or the
operating system.

**/MAP[:<file>]**

The /MAP option causes the linker to create a MAP file. This file contains
information about the executable file. Optionally, the MAP file name can
be specified with *<file>*. If it is omitted, the output file name
is used for the MAP file.

**/NOD[EFAULTLIB]**

This option prevents ALINK from searching default import libraries
which resolve external references, such as the file XPPRT1.LIB, for example.
When this option is used, the linker only
uses the LIB files specified on the command line.

**/NOL[OGO]**

This option suppresses the display of the program logo and version number.

**/NOSWAP**

By default binaries are fully loaded and copied to the local swap file (Windows VMM).
Using the option /NOSWAP binaries are not copied into the local swap file, instead 
reloads of binary data occur from the originating storage device. If the device is 
removeable and gets removed or the network is disconnect the application process 
may die silently.

**/OUT:<file>**

The name of the executable file can be defined with this option. By
default, the file name is created from the first OBJ file specified to
the linker.

**/PM[TYPE]:VIO|PM [<major>[.<minor>]]**

**/SUBSYSTEM:CONSOLE|WINDOWS [<major>[.<minor>]]**

The /SUBSYSTEM and /PMTYPE options have the same meaning for the linker.
They define the application type. The default is VIO or CONSOLE,
respectively, which indicates a text mode application. If PM or WINDOWS
is specified, the linker creates a GUI application.

Optionally, the minimum version number of the operating system required
for an Xbase++ application to be executed can be specified.
If *<major>* is set to 4 and *<minor>* to .1, for example,
an Xbase++ program could not be started on an operating system version
3.x but it would run on a 5.x version.

**/ST[ACK]:<max>[,<min>]**

This option sets the stack size of an Xbase++ application. *<max>* is
a numeric value indicating the maximum stack size in bytes 
(default is 1 MB), while *<min>* optionally defines the stack size
at program start. This means that the minimum stack size is *<min>* 
bytes and it can grow dynamically at runtime to a maximum size
of *<max>* bytes.

**/VERBOSE**

The option /VERBOSE causes the linker to display additional information
during the link process.

**/VERSION <major>[.<minor>]**

The linker puts this version information into the header of the EXE or DLL
file. *<major>* and *<minor>* may contain a value from 0 to 65535.

---

### Environment variables for the linker
ALINK.EXE looks for the environment variable "ALINK" and uses its
contents as default options. An example of a definition for the
environment variable is:

```
   SET ALINK=/DEBUG /PMTYPE:PM
```
This creates a debug-enabled GUI application by default. All options
specified on the command line are processed after the SET ALINK= options.
Therefore, command line options override those set with the environment
variable.

In addition, the linker uses SET LIB= as a search path for OBJ and LIB
files. ALINK searches for OBJ and LIB files
in the following order:

1.

The directory specified as part of a file name.

2.

The current directory.

3.

All directories defined in the environment variable SET LIB=.

If an OBJ or LIB file is not found, ALINK issues an error message and
terminates the link process.

---

### Creating DLL files
Dynamic linked libraries (DLL files) form the basis of the 
operating system and should generally be considered as part of an
application during program development under Xbase++. This chapter
discusses how to build DLL files and uses as an example the following
three procedures, each of which is assumed to be programmed in a
separate PRG file:

```
** File MAIN.PRG **                    // This file is used to
   PROCEDURE Main                      // create an EXE file.
      SayHello()                       // Procedures are contained
      SayHi()                          // in a DLL file.
   RETURN

** File SAYHELLO.PRG **                // These two files are used
   PROCEDURE SayHello                  // to create a DLL file.
      ? "Hello world"
   RETURN

** File SAYHI.PRG **
   PROCEDURE SayHi
      ? "Hi folks"
   RETURN
```
The Xbase++ ProjectBuilder provides the easiest way for creation of
a DLL file
since it can perform all necessary steps automatically. It is only
required to create a project file which contains separate sections for
EXE and DLL files. An appropriate project template for the ProjectBuilder
can look like this:

```
   // File: PROJECT.XPJ
   [PROJECT]
       ROOT

   [ROOT]
       MAIN.EXE
       MYFUNCS.DLL

   [MAIN.EXE]
       MAIN.PRG
       MYFUNCS.LIB

   [MYFUNCS.DLL]
       SAYHELLO.PRG
       SAYHI.PRG
```
The entire project consists of one EXE and one DLL file. The template
lists the coresponding PRG source files in two separate sections. The
section for the EXE file includes the import library MYFUNCS.LIB which
is necessary for using DLL functions. This
template must be expanded by calling PBUILD with the /g option and a
second call - without the /g option - finally creates both EXE and DLL with
its import library
file.

If a DLL file is to be created without the ProjectBuilder, using a
Make utility, for example, a total of five different steps must be
performed:

1.

Compile all PRG files required for the DLL file with the /dll compiler
switch.

2.

Create a file with the definitions for the modules in the DLL file (DEF
file). This file contains a list of all functions or procedures which are
exported from the DLL file and can be imported to an EXE file. This task is
accomplished by the utility progam XPPFILT.EXE.

3.

Create an import library (LIB) and an export file (EXP) from the DEF file.
This is done by the utility program AIMPLIB.EXE.

4.

Link OBJ files with the EXP file to a DLL.

5.

To be able to use the new DLL file with a newly created EXE file,
the import library (LIB) must be linked to the EXE file.

The following example describes these five steps. It uses the three PRG
files MAIN.PRG, SAYHELLO.PRG and SAYHI.PRG:

**Step 1: Compiling**

Files for an EXE file or a DLL file must be compiled differently:

```
   XPP main     /q /b

   XPP sayhello /q /b /dll
   XPP sayhi    /q /b /dll
```
Three OBJ files are created. The MAIN.OBJ file can only be linked
to an EXE file and the files SAYHELLO.OBJ and SAYHI.OBJ can only be
linked to a DLL file.

**Step 2: Create the DEF file**

To use a DLL file, all functions or procedures which can
be called from outside the DLL must be known (export definitions).
Definitions for exported functions or procedures
are listed in a DEF file which is created by the utility program
XPPFILT.EXE. It generates a DEF file from a list of OBJ files which are
to be linked to a DLL:

```
   xppfilt sayhello.obj sayhi.obj /f:myfuncs.def
```
XPPFILT.EXE creates the file MYFUNCS.DEF which contains all information
for creating the file MYFUNCS.DLL. The example DEF file looks as
follows:

```
01:   LIBRARY myfuncs INITINSTANCE TERMINSTANCE
02:   DATA MULTIPLE NONSHARED READWRITE LOADONCALL
03:   CODE LOADONCALL
04:
05:   EXPORTS
06:
07:   ;From object file: sayhello.obj
08:    SAYHELLO
09:
10:   ;From object file: sayhi.obj
11:    SAYHI
```
In the DEF file, comment lines start with semicolons. All other lines
contain statements for the linker. The statement LIBRARY declares the
file name of the DLL file and indicates whether the initialization routines
in the DLL file are executed only once during loading or each time a
process requires the DLL file. All DLL files created with Xbase++ must
execute their initialization routines for each process (each program)
and INITINSTANCE (line 1) must always be specified.

When multiple Xbase++ programs access the same DLL file, they can only
share the program code and not the variables declared in it. All data in
a DLL file must be given the attributes MULTIPLE NONSHARED READWRITE.
This is done using the statement DATA (line 2).

The option LOADONCALL specified in the statements DATA and CODE specify
that the DLL file is loaded into memory only when a module contained in
the DLL file is executed. The alternative is the option PRELOAD, which
specifies that loading takes place at the start of the EXE file
(lines 2 and 3).

On Win32 platforms, the options PRELOAD and LOADONCALL have no effect.
Instead, modules are always loaded on-demand (similar to LOADONCALL).

Following the EXPORTS statement (line 5) all identifiers (names) for exported
functions and procedures must be listed. Each identifier must appear
on a line by itself. Only the functions or procedures specified
following the EXPORTS statement can be called from an EXE file.

**Note:** If classes are declared in a DLL file, only the class names
must be listed, not the method names declared for a class. The class
name is also the name of the class function and this must be defined as
exported.

**Step 3: Create the import library**

The DEF file is used by the utility program AIMPLIB.EXE to create an
import library (LIB file) and an export file (EXP file):

```
   aimplib myfuncs.def
```
As a result, the files MYFUNCS.LIB and MYFUNCS.EXP are created. The
LIB file contains information about what can be imported by an EXE file
and the EXP file defines what is exported from a DLL file.

**Step 4: Create the DLL file**

When the EXP file exists, the DLL file can be created by the linker.
All OBJ files plus the EXP file must be specified:

```
   ALINK /DLL sayhello.obj sayhi.obj myfuncs.exp /OUT:myfuncs.dll
```
OBJ files must be linked using the /DLL option. The name of the
DLL file is defined using the /OUT option.

**Step 5: Create the EXE file**

The last step creates the executable EXE file. All import libraries
containing references to additional DLL files must be specified to the
linker:

```
   ALINK main.obj myfuncs.lib
```
This call to ALINK creates the executable file MAIN.EXE as text mode
application. It contains no code from the DLL file, but references the
dynamic library MYFUNCS.DLL. The code from this file is loaded when a
function contained in the DLL is called from MAIN.EXE.

---

### The utility program AIMPLIB.EXE
The program AIMPLIB.EXE creates import libraries and export files
from export definition files (DEF files). These files are required for the
creation of DLL files to be linked statically to an EXE
(see the previous section). AIMPLIB accepts the following command line
options:

**/? | /h**

Displays information about command line options.

**/coff**


Creates an import library in Common Object File Format (COFF). This is
the default option for Windows platforms.

**/omf**

Creates an import library in Object Module Format (OMF). This is
the default option for the OS/2 platform.

**/o:<file>**

Specifies the file name *<file>* for the import library.

**/q**

Suppresses screen output while the program is running (quiet mode).

---

## The Alaska Resource Compiler - ARC.EXE
In GUI applications, it is a common practice to use external resources for
displaying graphic information which cannot be included in PRG source
files, such as bitmap images, for example. One way of supplying external
resources to an application is by linking the resources to
the executable file. In this way, it is guaranteed that resources are
available for the program at runtime.

External resources must exist in a binary format for the linker when it
binds them to an executable file. The conversion to binary format is
the task of the resource compiler ARC.EXE which uses a description file
for external resources (ARC file) to create a binary resource file
(RES file).

Declaring resources - The ARC file

Using constants with ARC.EXE

Options for ARC.EXE

---

### Declaring resources - The ARC file
When an Xbase++ application requires resources such as Icons, Bitmaps,
localized strings and so on, they are declared in an ARC file. 
This is a plain text file which is compiled to a binary resource file 
(RES file) by the resource compiler ARC.EXE.

A resource will be uniquely identified by the resource type, the resource
identifier and the language identifier.

The resulting binary resource file (.RES) must be linked to the program,
either to the .EXE file or to a .DLL which used by the .EXE file.
The program can make use of the resources depending on the resource type.

| Resource Types |  |
|---|---|
| Keyword | Description |
| BITMAP | Image resource as Bitmap, see XbpBitmap() |
| CHARACTER | String resource, loaded by LoadResource(). The length is limited to 65535 characters per string. |
| FONT | Font resource |
| ICON | Icon resource, used by XbpDialog() or XbpTreeViewItem() |
| POINTER | Mouse pointer resource, see XbpWindow():setPointer() |
| USERDEF | User-defined type, loaded by LoadResource() |
| VERSION | Version information, loaded by LoadResource() |

**Important:** The BITMAP resource type references image resources of the Windows
Bitmap file format only. The USERDEF resource type must be used for defining JPEG or PNG
image resources. Also see XbpBitmap:setBuffer() .

**Statement**

A resource statement consists of the Resource-Type keyword as listed
above, an identifier to find the resource when the program runs, the 
equal sign and the value of the resource. The resource type can be omitted
if the next resources are of the same type.

```
   CHARACTER
      100 = "Nice feature!"
      101 = "Indeed."
   ICON
      1   = "stop.ico"
      7   = "go.ico"
```

```
   CHARACTER
      100 = "Nice feature!"
      101 = "Indeed."
   ICON
      1   = "stop.ico"
      7   = "go.ico"
```
**Identifiers**

A resource identifier can either be a numeric value in the range of 1 to
16384 - typically provided by #define constants - or a name. Using named
resources has two advantages: First, maintaining #define constants
is not required any more and second, more resources can be stored in the same file
for this resource type. Unless otherwise documented, the LoadResource() 
function must be used in conjunction with an XbpBitmap or XbpIcon object for loading
named image resources. It is recommended to always use upper-case letters for named resources even so
named resource identifiers are case-sensitive.

```
   USERDEF JPEG
      MYIMAGE = FILE "cool.jpeg"
```

```
   USERDEF JPEG
      MYIMAGE = FILE "cool.jpeg"
```
**Note:** The resource type CHARACTER cannot be used in conjunction with
named resource identfiers.

**Data**

The value part of the declaration can either be a string literal, or a **FILE**
statement. ICON, BITMAP and POINTER values are treated as file names by
default, there is no difference when using FILE on these resource types.
Other resource types such as CHARACTER interprete the FILE statement as a
file which data is to be loaded. The file will be read, if the resource type
is CHARACTER converted to Unicode, and stored as the resource data.

```
   CHARACTER 1 = FILE "hello.txt"
```

```
   CHARACTER 1 = FILE "hello.txt"
```
**FONT**

A FONT resource can be used to temporarily use a font or to create
a .FON file which can be installed permanently. Supported font file 
types: .FNT.

**LANGUAGE**

Use the **LANGUAGE** statement to set the language identifier for the following
resources. The statement has the form:

```
	LANGUAGE = <string-id>| <primary>, <secondary>
```

```
	LANGUAGE = <string-id>| <primary>, <secondary>
```
**Language Identifiers:**
The <string-id> is a string literal consisting of language codes according
to ISO 639-1, where the primary language can be followed by a sub-language
identifier, separated by a hyphen. If the <primary>, <secondary> notation
is used, the numeric equivalents of the current operating system must be
used.

```
	LANGUAGE = "es-ar"       // sets language Spanish, sub-language Argentinian
	LANGUAGE = 0x07, 0x04    // sets language to German, sub-language Luxembourg
	LANGUAGE = "de"          // equivalent for standard German
```

```
	LANGUAGE = "es-ar"       // sets language Spanish, sub-language Argentinian
	LANGUAGE = 0x07, 0x04    // sets language to German, sub-language Luxembourg
	LANGUAGE = "de"          // equivalent for standard German
```
The numeric values for <primary> and <secondary> defined for the operating system
are listed in the winnt.h header file. This file is included in the Windows SDK.

```
// Extract from winnt.h
#define LANG_GERMAN                 0x07
#define SUBLANG_GERMAN_LUXEMBOURG   0x04  // German (Luxembourg)
```

```
// Extract from winnt.h
#define LANG_GERMAN                 0x07
#define SUBLANG_GERMAN_LUXEMBOURG   0x04  // German (Luxembourg)
```
The default language identifier is "neutral", that means, the resources are
valid for any language.

**VERSION**

The VERSION resource syntax differs from other types because
an identifier must be a string literal.
There is only one VERSION resource allowed per file (EXE or DLL), and it must contain
all names in the *Mandatory VERSION resource identifiers* table shown below.
Specify an empty string for identifiers where the information either is not available
or does not apply.

| Mandatory VERSION resource identifiers |  |
|---|---|
| Name | Meaning |
| "CompanyName" | Name of the company which produces/sells the file |
| "FileDescription" | Short description / purpose |
| "ProductName" | Name of the product the file belongs to |
| "FileVersion" | Version of the file |
| "ProductVersion" | Version of the product |
| "LegalCopyright" | A copyright note |
| "InternalName" | Internal name of the file |
| "OriginalFilename" | The physical name of the file |
| "Comment" | An arbitrary comment related to the file |

The identifiers of VERSION resources are recognized by the operating system based
on their name. Other names can also be used in addition to the mandatory ones.

The file and product version numbers will also be stored in a binary
form. A dot can be used
to separate the parts of the version numbers, the number of characters
between the dots designate the highest possible number. It is important
which version numbering system is choosen to cover all upcoming
versions. Version numbers are important for the installation process.
The following table shows how string version numbers transformed 
into numerical values:

| Version number conversion |  |  |
|---|---|---|
| Version as string | Numerical value | Remark |
| " 7" | 7 (0x07) | not recommended |
| " 2.0" | 20 (0x14) | works for versions 0.1 to 9.9 |
| " 1.80.0272" | 1800272 (0x1B7850) | works for versions 0.0.0001 to 999.99.9999 |

**USERDEF**


The USERDEF - statement must be followed by a name, which forms the
user-defined type name. The resources listed for a user-defined resource
type can be loaded only by LoadResource() , and 
the application must know how to interpret the attached data.

**Note:**The type-name is case-sensitive, and it is recommended to always use upper-case
letters.

```
	USERDEF HTML
             TITLE = "<title>This is the page title</title>"
```

```
	USERDEF HTML
             TITLE = "<title>This is the page title</title>"
```
Samples for the declaration of resources:

```
   *
   * TEST.ARC
   *

   /* Declaration of different
      resource types
   */

   BITMAP     110 = "Logo.bmp"        // Bitmap
   ICON       120 = "Folder.ico"      // Icon
   POINTER    130 = "Arrow.ptr"       // Pointer
   CHARACTER  200 = "Question."       // String resource

   /* a version resource */
   VERSION
      "CompanyName"      = "Alaska Software"
      "FileDescription"  = "Xbase++ Development tool"
      "ProductName"      = "Alaska Xbase++"
      "FileVersion"      = " 2.00"
      "ProductVersion"   = " 2.00.2209"
      "LegalCopyright"   = "Copyright © Alaska Software 1997-2024"
      "InternalName"     = ""
      "OriginalFilename" = "Arc.exe"
      "Comment"          = ""

   /* localize some resources */
   LANGUAGE = "de"

   CHARACTER  200 = "Frage."

   * EOF
```
Comments can be included in the ARC file (as in a PRG file) by using
the characters /* and */ or a double slash for inline comments. In addition,
the asterisk indicates a comment line when it is the first character in
a line.

The OS/2 resource compiler RC.EXE requires resources to be declared in a
different way
. However, if ARC.EXE is invoked with the command line switch */rc*, it
translates an ARC file into a RC file that can be compiled by other
resource compilers, like RC.EXE on the OS/2 platform, for example. This
way, resource declarations can be made independently of the resource
compiler.

---

### Using constants with ARC.EXE
Instead of numeric IDs, #define constants can be used in an ARC file
just as in a PRG file. This has the obvious advantage that resources can
be identified in both ARC and PRG files using the same constants. To
accomplish this, the constants are defined in a CH file. The resource
compiler understands the directives
*#inlude*, *#define*, *#ifdef*, *#ifndef*, *#else*
and *#endif*, and treats them in the same way as the Xbase++ compiler.
Therefore, it is possible to declare resources in the following way:

```
   ** CH file: BITMAPID.CH               // Include file defines
                                         // constants for
   #define ID_BMP_LOGO          10       // XPP.EXE and ARC.EXE
   #define ID_BMP_BACKGROUND    11
   #define ID_BMP_NEXT          12
   #define ID_BMP_PREVIOUS      13

   ** EOF

   -----------------------------------------------------------------

   ** ARC file: TEST.ARC                 // Declaration of resources

   #include "BitmapID.ch"                // Include CH file

   BITMAP                                // Keyword introduces
      ID_BMP_LOGO       = "Logo.bmp"     // a block of resources
      ID_BMP_BACKGROUND = "Backgrd.bmp"  // of the same type
      ID_BMP_NEXT       = "Next.bmp"
      ID_BMP_PREVIOUS   = "Prev.bmp"

      #ifdef __OS2__                     // Conditional
         100 = "\bitmaps\os2\test.bmp"   // compiling due to
      #else                              // implicit constant
         100 = "\bitmaps\w32\test.bmp"
      #endif

   ** EOF
```
This example shows the code for a CH file which defines constants
for the numeric resource IDs. The constants are used in the ARC file
since ARC.EXE can resolve the #include directive.

Only bitmap resources are declared in the example. The keyword
BITMAP is written in a separate line and is followed by a block of
resource declarations of the same type. ARC supports this syntactical
form for declaring resources which results in better readability of
the ARC file. If a keyword is written on a line by itself, all following
lines declare the same resource type without repeating the keyword.

The last lines in the example demonstrate how operating system-specific
resources can be declared in one and the same ARC file. The directives
*#ifdef*, *#else* and *#endif* are used, thus allowing for a
conditional compilation. ARC.EXE uses the same implicit #define
constants as the Xbase++ compiler: __OS2__ and __WIN32__.

Additionally, the resource compiler predefines a constant to identify
the compiler. The *#define* is:

| Predefined #define constant |  |
|---|---|
| #define | Meaning |
| __ARC__ | Xbase++ resource compiler in use |

For example, if the same CH file is to be included from a PRG source file and
from an ARC resource file then resource compiler specific directives can be
hidden from the Xbase++ compiler as follows:

Header file "header.ch":

```
   // ARC and XPP common code
   #define ICON_APPLICATION  100
   #define ICON_MAN          100
   // ARC specific code
   #ifdef __ARC__
      ICON
         ICON_APPLICATION  =  "GROUP1.ICO"
         ICON_MAN          =  "MAN.ICO"
   #endif
```
In this way resource IDs and their associated source files can
be maintained in the very same header file even so they are compiled by the
Xbase++ compiler and the resource compiler.

---

### Options for ARC.EXE
The resource compiler is started on the command line using the following
syntax:

```
   ARC [<options>] <file1> [<fileN>]
```
ARC.EXE creates one RES file from all ARC files specified on the
command line. If the #include directive appears in an ARC file, the
resource compiler searches for the include files in the current directory
and in the directories listed in the INCLUDE environment variable. The
files containing the external resources - like bitmaps or icons - are
searched in the current directory and in the directories listed in the
XPPRESOURCE environment variable.

The resource compiler accepts the following command line options:

**/? | /h**

Displays information about ARC options.

**/d<id>[=<val>]**

The /d option specifies the #define constant *<id>* to the resource compiler
on the command line. The #define constant is valid within the ARC file.
Optionally, the constant can be assigned the value *<val>*.
If the value is to be a string literal (eg. #if LANG == "GER"), it must 
be enclosed in single or double quotation marks. Single quotation marks 
are recommended however, because command shell-specific escape rules must 
be considered for double quotation marks.

**/ga**


When the /ga option is used, all literal character strings in the
ARC file are treated as code points of the ANSI code page and when converting
to the internal format of the resource.

**/go**


When the /go option is used, all literal character strings in the
ARC file are treated as code points of the OEM code page and when converting
to the internal format of the resource.

**/i:<path>**

The /i option specifies the search directory *<path>*
for the resource compiler to use when locating #include files. Normally,
ARC.EXE only searches for these files in the directories specified
by the INCLUDE environment variable.

**/o:<name>**

Normally, the resource compiler creates a RES file which has the same
file name as the ARC file it is created from. The /o switch is used to
rename the resulting RES file to *<name>*.

**/q**

Suppresses screen output while compiling (quiet mode).

**/rc**

Translates an ARC file to an RC file that can be compiled by the OS/2
resource compiler RC.EXE.

**/v**

The switch /v activates the verbose mode of the resource compiler.

**/x:<path>**

The /x option specifies other search directories *<path>* for resource
files. The default search path is determined by the XPPRESOURCE environment
variable. Multiple directories are to be delimited by a semicolon.

---

## Version information - XPPLOAD.EXE
The utility program XPPLOAD.EXE can check for version information
of EXE and DLL files.

---

### Options for XPPLOAD.EXE
This utility program is started on the command line using the following syntax:

```
   XPPLOAD [<options>] [version] [[<path>]<file1>] [<file2>] [@<list-file>]
```
The following switches are available:

**/?**

Display help screen.

**/m**

Suppress output of the footer.

**/nologo**

Suppress output of the logo.

**/o[d|e|l|n|s|v]**

Display results ordererd by criteria:

| Order by |  |
|---|---|
| Option | Order by |
| *) default |  |
| /od | Date and time |
| /oe | Extension |
| /ol | Location |
| /on | Name *) |
| /os | Size |
| /ov | Version |

**/r:<dir>**

Use <dir> as root dir for Xbase++ installation for the following
version check.

```
    XppLoad /r:d:\xppw32
```

```
    XppLoad /r:d:\xppw32
```
will search for Xbase++ runtime and executable files starting in
D:\XPPW32 and subdirectories. Only one subdirectory level will 
be processed, e.g. D:\XPPW32\LIB, but not D:\XPPW32\LIB\MYLIBS.
The default value for the root dir is determined by running
Xpp.exe for the BIN directory and by loading XppNat.dll for the 
LIB directory. It is usually the first entry found in the PATH
environment variable pointing to an Xbase++ installation.

**/s[a|b|d|v]**

Set display style of output:

| Display style |  |
|---|---|
| Option | Style |
| *) default |  |
| /sa | display all information |
| /sb | brief: file name preceded by path |
| /sd | like directory entry *) |
| /sv | display all version information per entry |

**/t**

Display type of application: GUI (linked /PM:PM) or console
(linked /PM:VIO) or DOS (16-bit Dos application).

**/v:<ver>**

Display only files matching the version <ver>.

```
	XppLoad /v:1.7.267
```

```
	XppLoad /v:1.7.267
```
will show files belonging to the desired version only.

**version**

Start automatic mode.
Xppload will show the file names and the directory locations of 
Xbase++ - relevant executable files.

**<file>**

In command version mode, XPPLOAD accepts file names or list files.
The following file types are supported:

| File types |  |  |
|---|---|---|
| Extension | File type | Look in variable |
| .BAT | batch file | PATH |
| .CMD | batch file | PATH |
| .COM | executable | PATH |
| .DLL | executable | PATH |
| .EXE | executable | PATH |
| .LIB | import library | LIB |
| .EXP | export object | LIB |
| .CH | include file | INCLUDE |
| .H | include file | INCLUDE |
| .CUR | cursor | XPPRESOURCE |
| .BMP | bitmap | XPPRESOURCE |
| .ICO | icon | XPPRESOURCE |

```
   XPPLOAD version XppRt1.dll
```

```
   XPPLOAD version XppRt1.dll
```
will search for Xpprt1.dll, print the directory from where the DLL will
be used and the version.
If the directory is explicetly supplied, XPPLOAD will try to find
the file there and prints the version if found.

**@<list-file>**

A list of files is a text file which contains one file name
per line, and passed to XppLoad with a preceding @-sign:

```
   XPPLOAD version @dlllist.lst
```

```
   XPPLOAD version @dlllist.lst
```
**Xppload return codes**

If "Xppload" is executed from a batch file or makefile
its return codes can be checked:

| Return code | Required option | Meaning |
|---|---|---|
| 0 |  | ok |
| 1 |  | general error |
| 2 |  | commandline error |
| 3 |  | DLL version error |
| 4 |  | DLL not found |
| 5 | /t | file is 32bit GUI/PM |
| 6 | /t | file is 32bit CONSOLE/VIO |
| 7 | /t | file is 16bit (DOS) |

---

## ActiveX Header Generator - TLB2CH.EXE
Tlb2Ch.exe is a tool to create a header file useful when
using COM/ActiveX components with Xbase++.

Each COM/ActiveX component comes with a typelibrary which, among other
information, contain the names of constants and their values. After
generating a header file from an COM/ActiveX component, that file in turn
can be included in a PRG source file in.

---

### Creating a header file
A header file is created from a COM/ActiveX component by simply executing
Tlb2Ch.exe. The tool takes one or more ProgIDs as parameter and by default
the output is dumped to stdout:

```
    Tlb2Ch.exe "Word.Application" > word.ch
```
The output looks as follows:

```
01:   //////////////////////////////////////////////////////////////////////
02:   //
03:   // Automatically generated Header file.
04:   //
05:   // Program ID:     word.application
06:   //
07:   // Creation date:  24.12.2004
08:   //
09:   // Creation Tool:  Tlb2Ch.exe
10:   //                 Copyright (c) Alaska Software. All rights reserved.
11:   //
12:   //////////////////////////////////////////////////////////////////////
13:
14:   #ifndef WORD_APPLICATION_HAEDER_DAEMON
15:   #define WORD_APPLICATION_HAEDER_DAEMON
16:   //WdMailSystem
17:   #DEFINE wdNoMailSystem                                               0
18:   #DEFINE wdMAPI                                                       1
19:
20:                ...
21:
22:   //WdTCSCConverterDirection
23:   #DEFINE wdTCSCConverterDirectionSCTC                                 0
25:   #DEFINE wdTCSCConverterDirectionTCSC                                 1
26:   #DEFINE wdTCSCConverterDirectionAuto                                 2
27:   #endif //WORD_APPLICATION_HAEDER_DAEMON
```

---

### Using TLB2CH.EXE
**Syntax**

The general syntax for the call is:

```
Tlb2Ch.exe ProgID1 | /? [[ProgID2] ...] [/o:filename] [/t:typelib] [/l:license]
```

```
Tlb2Ch.exe ProgID1 | /? [[ProgID2] ...] [/o:filename] [/t:typelib] [/l:license]
```
**ProgID1**

The ProgID of each COM/ActiveX component is stored in the registry under the
key HKEY_CLASSES_ROOT. The syntax of the ProgID is:

```
  ApplicationName.ObjectName.Version
```

```
  ApplicationName.ObjectName.Version
```
where the last part (.Version) is optional.

**/?:**

Print usage information.

**ProgID2**

Further ProgIDs can be passed optionally. This is usefull when
the constants of more then one COM/ActiveX component shall
be defined in the same header file.
In this case Tlb2Ch.exe takes care that the same define-value touble is
not emitted to the output twice.

**/o:filename**

By default the output is dumped to stdout. If this option is used then
a output file file is created instead.

**/t:typelib**

*typelib* specifies the name of the Typelibrary used for creating
the header file. Loading a Typelibrary is required for Com/ActiveX
components that have no built in Typelibrary information. In this case an
additional Typelibrary file (*.TLB) must be passed from which the
required information can be extracted.

**licence:**

For COM/ActiveX components that require a license for creation, the license
key must be passed as last parameter.

---

## The Xbase++ Profiler

---

### What is a Profiler?
In its broadest sense, a profiler is a tool that helps you to understand and 
improve your application. The profiler traces the execution of your code
and records the program flow of an application program. 
This data can later be analyzed to understand which parts of the program 
are executed and how much time they have used.
The Profiler will help you to tune and understand your application in 
cases where the debugger cannot help you, especially in multi-threaded 
applications.

Internally, the compiler inserts call hooks for every function call and
return. These hooks, in turn, are calling functions of the profiler
responsible for generating the output. Note that the size of the generated
output file will increase proportional to the number of called
functions/methods and the total time the program runs. You should expect
a rather large output file if you run your program over a certain time.

---

### Features of the Xbase++ Profiler
The profiler can trace functions, class functions, methods, macro execution
and codeblock evaluation. Here is an overview:

| Code and tracability |  |  |
|---|---|---|
| Code | Trace | Notes |
| FUNCTION | yes |  |
| STATIC FUNCTION | yes |  |
| PROCEDURE | yes |  |
| STATIC PROCEDURE | yes |  |
| CLASS | yes | class function |
| STATIC CLASS | yes | class function |
| METHOD | yes |  |
| &() | yes | macro execution |
| Eval() | yes | code block execution |

The trace data output written by XppProf.DLL contains:

| Trace output |  |
|---|---|
| Name | Description |
| *) optional |  |
| Thread id | The identifier of the thread equal to ThreadId() |
| Time *) | Milliseconds elapsed since program start |
| Operation | Describes if the call has started or returned |
| Call | The name of the function |
| Line *) | The line number of the current operation |
| Parameters *) | The parameters passed to the function |

---

### Using the Xbase++ Profiler
The following steps are required to prepare an executable for the profiler
and to analyze profiling data:

**1. Prepare the EXE**

To insert profile hooks into your application, all PRG source files you
wish to analyze must be compiled using the */profile* option of the
Xbase++ compiler. This also instructs ALINK to link the XppProf.lib
automatically. If you are using PBUILD, simply add the /profile switch
to COMPILE_FLAGS=.

**2. Start the profiler**

Start the Xbase++ Profiler by entering on the command line:

```
   XppProf <YourProg.exe>
```

```
   XppProf <YourProg.exe>
```
The profiler's front end will be started and you are requested to
configure the trace.

**3. Configure profiling data**

The most critical part of a trace run is the amount of generated data.
By identifying the data required for analysis, you can reduce the amount
of data, thus saving space on your hard disk, and - more
important - you need less time for analyzing the data.

The following table lists the most important options of the
profiler. Refer to Profiler options for details.

| Configurable options |  |
|---|---|
| Option | Description |
| Built-in functions | All functions not compiled with /profile can be excluded from the trace. This applies to internal or 3rd party function calls. |
| Parameter list | The lists of passed parameters can be excluded. |
| Timeline | Omitting time information reduces output data by 8 byte per call. |
| Line numbers | Suppressing line numbers reduces output data by 8 byte per call. |
| Thread-Id | The ID of an Xbase++ thread to be entirely excluded from the trace. |
| Symbols | Names of functions or methods to be excluded from the trace. |
| Size for symbols | Limiting function/method names to a fixed number of characters may reduce the amount of generated data considerably. |
| Human readable output | The default output format is FOXDBE compliant. If this option is choosen, a DELDBE compatible output will be created that can be viewed with a text editor. |

Sometimes, however, it is desired to include all available information into
the trace because one must trace a hardly reproducible scenario or for other
reasons. In this case, you can limit the output by excluding whole
parts of the code. To accomplish this, insert the following into your code:

```
   #include "profiler.ch"
```

```
   #include "profiler.ch"
```
Imagine you are interested in tracing a particular part of your program only
and this cannot be achieved with configurable options. For this purpose, the
profiler provides the two functions:

```
   prfHold( <cInfo> )   => NIL

   prfResume( <cInfo> ) => NIL
```

```
   prfHold( <cInfo> )   => NIL

   prfResume( <cInfo> ) => NIL
```
Both functions accept as parameter a character string that is included in the
trace for informational purposes.

Insert a prfHold() as early as possible, and call prfResume() before the
code of interest is executed. Make sure to always pair the hold/resumes,
otherwise the produced output of the program is unbalanced in terms of
call levels and may become useless for later analysis.

```
   #include "profiler.ch"

   PROCEDURE Main

      prfHold( "FYI: Profiling stops" )
      DoSomething()

      prfResume( "FYI: Profiling starts" )
      MyCalculationTakesTooLong()

   RETURN
```

```
   #include "profiler.ch"

   PROCEDURE Main

      prfHold( "FYI: Profiling stops" )
      DoSomething()

      prfResume( "FYI: Profiling starts" )
      MyCalculationTakesTooLong()

   RETURN
```
**4. Start the trace run**

Click the Start button in the profiler. This will start your program and
profiling data is recorded until the program terminates.

**5. Analyze the data**

Start the Xbase++ Profiler Analyzing Tool by entering on the command line:

```
   XppPat <YourProg.prf>
```

```
   XppPat <YourProg.prf>
```
See How to analyze Profiling data
to learn what data is available.

---

### Xbase++ Profiler Options
This chapter describes the options available for configuring the Xbase++
profiler and how to reduce information for a trace run. Options are stored
in a PRI file when a trace run is started, or by clicking "Save and Quit".

*Tab page*

**Option**

*Program*

**Program Name**

The name of th EXE file to be analyzed. The Find button opens a file
selection dialog.

**Program Parameters**

Command line parameters to be passed to the EXE.

*Modes*

**Operation mode**

The collection of trace data can be switched off by selecting "trace off".
The default is "trace on".

**Built-in functions/methods**

Functions and methods not compiled with /profile can be excluded. This
applies to functions built into the Xbase++ runtime library or third party
libraries. They are ignored in the trace run when "Suppress" is selected. By
selecting "Include", all calls to built-in functions and methods are
recorded.

**Human readable output**

Trace data is stored in a PRF file. When this checkbox is checked, the PRF
file is created using a delimited ASCII format which can be viewed in a text
editor or used via the DELDBE. By unchecking the check box, a FOXDBE 
compatible file format is used.

**Size for symbols**

The maximum number of characters for recorded function or method names can
be choosen with this spin button. Limiting the length of symbolic names
can reduce required disk space to a great extent and improves performance
when trace data is analyzed.

**Parameter list**

All parameters passed to functions and methods are recorded along with
their values if this option is checked. This can lead to a huge amount
of trace data. The default is not to record parameters.

**Timeline**

The time elapsed since the trace is started can be recorded. The unit is
1/1000 seconds. Trace data is reduced by eight bytes per function/method
call when this option is not selected.

**Line numbers**

The number of the line in the source code where a function/method is
called can be included in the trace data by checking this option. Each
line number requires eight bytes. If you have compiled the PRG-file
with option /l (suppress linenumber embedding), the line number will be
0 if selected.

*Threads*

**Trace all threads**

By default, all threads of a multi-threaded program are included in a
trace run. To record only particular threads, this option must be
unselected.

**Threads to trace**

To monitor individual threads, the numeric ID of the thread(s) must be 
choosen and added to the thread list.

*Symbols*

**All symbols**

The symbols of all functions and methods are recorded by default. To
trace a limited number of functions, the "include" or "exclude" option
must be selected.

**Include/exclude**

A trace run can be started with a limited number of functions or methods.
The listed symbols are either included or excluded from the trace data.
To add individual methods to the list, the method name must be entered
including the class name (class:method).

---

### How to analyze profiling data
When a trace run is complete, raw trace data is stored in a PRF file and
can be analyzed using the Xbase++ Profiler Analyzing Tool (XPPPAT.EXE).
The name of the PRF file can be passed on the command line when XPPPAT.EXE
is started, or the PRF file is selected from the menu "File->New session".

1.

An analyzing session begins with a Session Info window where remarks can
be entered about the current version of the analyzed program. This is helpful
when different versions of a program are compared in the course of
program code optimization.

2.

Raw trace data can be viewed immediately using "Analyze->View raw trace data".

3.

Statistical data can be viewed via "Analyze->Call/time statistics". The
calculation of the statistic may take a considerable amount of time,
depending on the duration of the trace run and how much information is
collected. A progress bar indicates how much data is already processed.

4.

The execution flow of multi-threaded programs can be viewed using
"Analyze->Execution flow".

*Menu*

**Option**

*File*

**New session**

Displays a file dialog for opening a PRF file.

**Open session**

Re-opens a saved session.

**Save session**

Save the selected session data for later review.

**Close session**

Close the selected session along with associated browse windows.

**Exit**

This ends the Profiler Analyzing Tool.

*Menu*

**Option**

*Edit*

**Preferences**

Displays the preferences dialog.

| Preference dialog settings |  |  |
|---|---|---|
| Page | Item | Meaning |
| PrintOuts |  |  |
|  | Font | Select a font to be used when printing |
| Diagram |  |  |
|  | View raw trace | For a quicker access to diagrams, the creation of sorted columns can be configured. |
|  | Call statistic | " |
|  | Calculate | Decide if a new calculation has to be confirmed. |

The settings will be stored in a file named XPPPAT.PAI located in the
directory where XPPPAT.EXE resides. If you have any problems while restoring
previously saved preferences delete the file XPPPAT.PAI.

*Menu*

**Option**

*Analyze*

**View raw trace data**

Opens a browser window displaying raw trace data.

| Browser columns of raw data |  |
|---|---|
| Column heading | Description |
| TID | Thread-Id. 0 is used to mark entries made by the profiler itself. |
| OP | Type of operation: |
|  | I - enter function |
|  | O - exit function |
|  | B - begin of trace |
|  | X - exit of trace |
|  | H - trace on hold |
|  | R - trace resumed |
|  | E - error while tracing |
| MSG | The name of the function/method/macro or other messages |
| LINE | Line-number when available |
| PARAMS | Parameters of call |

**Call/Time statistics**

Opens a browser window displaying statistical data about function/method
calls and the time used for code execution.

| Browser columns of Call/Time statistics |  |
|---|---|
| Column heading | Description |
| FUNCTION / METHOD / MACRO | Name of the function/method/macro or other messages |
| CALLS | Number of calls made to this function |
| TIME CLEAR | Consumed time excluding the time consumed by sub routines |
| TIME GROSS | Total consumed time |
| TIME MAX | Longest call |
| TIME MIN | Shortest call |
| AVG TIME | Average consumed time (Time clear/calls) |
| PERCENT | Part of total consumed time clear |

**Execution flow**

Opens a browser window that displays data about the execution flow of a
program. This is mainly of interest if a program uses multiple threads.
Each thread is displayed in a separate browser column.

| Browser columns of Execution flow |  |
|---|---|
| Column heading | Description |
| TIME | Milliseconds elapsed since program start |
| TID | Function/method call in thread with this ID |

*Menu*

**Option**

*Context Menu*

**Copy**

On a result view, right-click with the mouse. A context
menu appears. "Copy" will copy the current view to the clipboard as text.

*Context Menu*

**Print**

"Print" lets you print the current view. You may want to select a font
before the first printout, see "Preferences".
The printer dialog has a "printer" button where you can optionally
select ie. a landscape formatted output instead of portrait.

*Context Menu*

**Save as**

The current view will be saved as a text report to a file.

---

### Advanced topics
The utility pogram XppPat.exe provides standard information about a trace
run that should be sufficient to answer most questions in analyzing profiler
data. If a particular question cannot be answered by XppPat.exe, it is
possible to program individual analyzing routines using data from the
trace run.

**Raw trace data**

The PRF file contains raw trace data that can be accessed using the
FOXDBE (default), or the DELDBE (if the option "human readable output"
was selected in the profiler). The following code pattern can be used
to examine raw data in a UDF:

```
   #include "dmlb.ch"
   #include "foxdbe.ch"

   PROCEDURE Main

     DbeLoad ( "FOXDBE" )
     DbeLoad ( "CDXDBE" )
     DbeBuild( "FOXCDX", "FOXDBE", "CDXDBE" )
     DbeSetDefault( "FOXCDX" )
     DbeInfo ( COMPONENT_DATA, FOXDBE_MEMOFILE_EXT, "PRV" )

     /* ... */

     USE Coffee.prf NEW SHARED VIA FOXCDX

     /* just a sample loop */
     DO WHILE !EOF()
        AEval( DbStruct(), {|a,i| QQout(FieldGet(FieldPos( a[i] ))) } )
        Qout("")
        SKIP
     ENDDO
     USE
   RETURN
```
**Filtered data**

Before trace data is saved while a program runs in profiling mode,
unneccessary data is filtered. The filtering mechanism, however, cannot
detect BEGIN SEQUENCE/BREAK situations. To obtain all unfiltered data,
edit the .PRI file with a simple Text-Editor like NOTEPAD and change the
line "OPERATIONMODE=1" to "OPERATIONMODE=4105".

This disables filtering of data and extended/double trace entries are
stored in the field 'OP':

| Unfiltered operations |  |
|---|---|
| Type of operation | Description |
| i | Trace entry before entering a function |
| I | Trace entry when function is entered |
| O | Trace entry when function is about to return |
| o | Trace entry when function has returned |

The unfiltered data must be interpreted differently from the filtered
output. For instance, 'I'/'O'will only appear if subroutines were
also compiled with /profile.

**Flushing the output file while tracing**

The normal operation mode writes all trace data into an output file,
which will be closed when the application terminates. 
For some reasons it might be necessary to view the trace data without
closing the application. Adding the value of 1024 to the OPERATIONMODE
entry in the .pri-file forces the profiler to flush out data every
OUTFLUSHEVERY= entries to disk.

**Packeting trace output file while tracing**

If not only the current data of the trace should be accessible during the
trace, but also the latest data to be transferred over any media,
the profiler offers the possibility to package the trace files. Add the
value of 1024 (flush) and 2048 to the OPERATIONMODE entry in the .pri-file.
The trace output will packeted in files, each contains OUTFLUSHEVERY
trace entries.

| Packeted files |  |
|---|---|
| Sample file name | Description |
| TEST.PRF | trace file header packet |
| TEST.PRF.000001 | First packet |
| TEST.PRF....... | other packets |

**Note:** Using the flush operation mode or the packet operation mode 
causes the program to run slower on arbitrary places. Concluding
speed results from such a trace output is quite speculative.
The trace file is most useful to watch execution flow.

How to transfer trace packets depends on the output format. Normally,
any packet can be removed after a copy operation. Since the binary
output format needs to update the header after each write, it is required
to keep the header packet, but to transfer both the current and the header
package to be able to rebuilt a usable trace file. If you don't have a 
need to rebuilt the trace file from the package immediately, you might
defer the transfer of the header package.

| Transfer options |  |  |
|---|---|---|
| file operation | human readable (DELDBE) | binary (FOXDBE) |
| copy | ok | ok |
| delete | ok | ok except the header packet |
| transfer and rebuilt | current package | current package + header package |
| transfer, rebuilt later | current package | current package, header package later |

The header file and the packets can be rebuilt using the copy-command:

```
	copy /b TEST.PRF + TEST.PRF.000001 + TEST.PRF.000002 TESTCOMPLETE.PRF
```

---

## Online Help
The online help system plays a central role for a user in obtaining
information about an application program or in searching for a particular
piece of information that answers a specific question. 
The corresponding online help files are created using a help compiler.
Under Windows, this is a program called the Microsoft HTML 
Help Workshop which manages HTML-based help systems and compiles HTML 
documents to a CHM online help file (CHM file = Compiled HtMl).

The connection between an application program and the help system is 
established by the two Xbase Parts *XbpHelp* and *XbpHelpLabel*.
An XbpHelp object manages the online help window while an XbpHelpLabel
object addresses a single page in the help system and can be used to
create context sensitive help. Detailed information about
 XbpHelp and XbpHelpLabel 
objects is found in the reference documentation of Xbase++.

Basics about Windows Help Workshops

Planning online help

---

### Basics about Windows Help Workshops
Creation of online help files is accomplished under Windows by what is
called a "Help Workshop". This is a program which manages all files
which are part of a help project. It creates an online help file from
source files. Different versions of the Workshop exist for creating RTF 
and HTML-based online help file. These version 
work very similar and differ mainly in the file format of the source
files and supplementary files used when creating an online help file.

**Note:** HTML-based help files are the de-facto standard on today's
Windows operating systems. The corresponding help compiler, the 
Microsoft HTML Help Workshop, can be download from the Microsoft website
(www.microsoft.com, see the Download Center). HLP files created with 
older versions of the Help Workshop are no longer supported on newer
versions of the Windows operating system.

| Differences between Windows help systems |  |  |
|---|---|---|
| Source code format | RTF | HTML |
| Workshop | HCW.EXE | HHW.EXE |
| File extension for compiled online help | .HLP | .CHM |
| File extension for help project file | .HPJ | .HHP |
| File extension for table of contents file | .CNT | .HHC |
| File extension for index | in HLP file | .HHK |
| File extension for full text search | .FTS | in CHM file |

Both Workshops HCW.EXE and HHW.EXE have comprehensive online help which
explains in detail the usage of the programs and how to create an online
help file. At this point, therefore, only some tips are given for
getting started with a Help Workshop along with some considerations about
planning a help system.

---

### Planning online help
Each online help begins with a help project file. It is created by a
Help Workshop and has the file extension HPJ (RTF-based help) or
HHP (HTML-based help). A project file contains all information required
to create an online help file. This includes names and location of the
source files to be compiled, the file name for the table of contents
(CNT or HHC file) plus the file name for the index, if applicable (HHK file).
The files for table of contents and index are usually created directly
after the project file.

The quality of an online help depends not only on the contents of the
presented text but is influenced to a high degree by how fast a user
can find a particular information. When planning an
online help the different possibilities of accessing the help system
should be taken into consideration. Windows help systems offer the
following four possibilities:

1.

Context-sensitive help

2.

Help index

3.

Table of contents

4.

Full text search

**Context sensitive help:** This is the fastest possibility with which a user can
retrieve the right information about any part of a program. However, it also
requires the most effort and careful planning since both program development
and documentation are closely linked to each other. Each Xbase Part for
which a separate help text is planned must get its own XbpHelpLabel object
which selects the corresponding help window. If the documentation and the
program code of an application is written by different persons, a close
cooperation between program developer and help author is required. Also,
context sensitive help must be available consistently throughout an
application program to be accepted by the user.

**Help index:** If a program has no context sensitive help, the help index
becomes the most important connection between help system and application program.
Users tend to access the help index first when searching for a particular
information. The planning of a meaningful and well-structured help index
should receive special attention. For example, it is a good idea to
prepare a list of keywords which should be included in the help index.
When the help texts are written, these keywords can be used in different
places describing a similar context. Also, window titles are good
candidates for inclusion in the help index since they refer directly
to the application program. A corresponding help text should then include
a description of the window contents plus information on how a user
can open the window. It is also good practice to include synonyms in
the help index so that information can be found using different keywords.

**Table of contents:** Each online help should be equipped with a
table of contents which shows the structure of the help system and its
topics. This gives a user the possibility to get a quick overview about
different aspects or the functionality of an application program.

**Full-text search:** Windows help systems offer a full-text search
possibility where a single word is searched for in the entire online help.
The full-text search feature must be selected in the HTML Help Workshop
when the help files are compiled. With the RTF-based help, however, it
can be installed by the user. Although full-text search is powerful,
its significance depends on how often the searched word exists in the
online help. All help pages which contain the word are listed. As a
consequence, users access the full text search mostly as the last
possibility for searching.