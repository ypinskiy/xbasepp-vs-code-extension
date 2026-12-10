# workbench20

---

## Overview
The Xbase++ Workbench (XWB) is an Integrated Development Environment (IDE) for the
Xbase++ programming language of Alaska Software. The Xbase++ Workbench integrates all
tools necessary for application development and makes them transparently
accessible through a graphical user interface. The Workbench is easy to use and
can be customized to a great extent.

The Xbase++ Workbench uses a project definition file which holds all information required
for creating an entire project as its backbone. Experienced Xbase++ developers are familiar with 
project files (XPJ files) and source code files (PRG files). The Xbase++ Workbench uses the
very same files and automates the build process so that the various tools
for project creation are invoked automatically. This relieves the developer
from working on the command line. The creation of an entire application
is controlled from a central place, the Xbase++ Workbench.

***The Xbase++ Workbench***

Getting Started

---

### Getting Started
This section takes you on a quick tour around the Xbase++ Workbench.
You are guided step-by-step through an entire build process and
become familiar with the various components of the XWB IDE.

To invoke the Xbase++ Workbench, select from the Start menu
* Programs -> Alaska Software -> Xbase++ Workbench* or
enter on the command line:

```
   XWB <Enter>
```
When you are working on the command line and the current directory contains
a project file, you can alternatively specify the project file. This loads
the project into the Xbase++ Workbench on startup:

```
   XWB project.xpj <Enter>
```
Back

Continue the tour

---

### Open an existing project
For demonstration reasons we use a project from the Xbase++ example
applications: LOGIN. To open this project, select *Help -> Desktop Samples*
from the Xbase++ Workbench menu. With the explorer navigate to the folder
*migrate\login* and double click the project file *project.xpj*.

The Project Manager displays the contents of this project file in a tree
view:

***LOGIN project***

The LOGIN project consists of three targets: LOGIN_G.EXE, LOGIN_H.EXE and
LOGIN_T.EXE. The current target is marked with bold letters. It is 
LOGIN_G.EXE in this example.

**Important:** the Project Manager is the sole authority over project
files and changes their contents automatically. If your existing project
files contain comments, make a safety copy first before opening an existing
project file. Comments are not maintained by the Project Manager.

Back

Continue the tour

---

### Using the Project Manager
The Project Manager supervises all files belonging to a project. It lets
you add or remove source code files to/from your project and maintains
dependencies between source and target files. Its most versatile feature,
however, is that it lets you navigate through all files in no time.

Just double click a PRG file name in the Project Manager. This instructs
the Source Code Editor to open the file. As a result, there is no need
to load source code files via the *File -> Open* menu, followed by
a file selection dialog, into the Source Code Editor.

***Expanded node***

When you expand the node of a PRG file in the tree view, the Project Manager
lists the names of functions, procedures or methods implemented in that file.
Double clicking the name of a procedure, for example, instructs the
Source Code Editor to position the cursor exactly at the place where
the procedure is implemented.

Back

Continue the tour

---

### Adding and removing files
Files can be removed from the project by selecting the corresponding
file name in the Project Manager, opening the context menu with a right click
and choosing *Remove* from the menu. This deletes the
file name from the project definition file (XPJ file). **It does not
delete the file itself**. It is important to understand that the Project
Manager does not erase files from disk when the file is removed from the
project!

Just try it out: Highlight the file LOGIN_G.PRG, for example, open the
context menu and select *Remove*. The file is no longer part of the target LOGIN_G.EXE.
Now right-click the target LOGIN_G.EXE and select from the context menu
*Add existing file*. This opens a file selection dialog where you choose
LOGIN_G.PRG. The file is still there and is added back to the target.

This exercise has demonstrated not only that the Project Manager does not
touch source code files. It also shows that different context menus exist
in the Xbase++ Workbench.

Back

Continue the tour

---

### Defining project settings
Before we build the target LOGIN_G.EXE, we are going to change the project
settings. They are normally defined when a new project is created, but since
this Getting Started tour uses an existing project, you become familiar
with the Project Settings dialog by changing options.

The settings dialog is opened via *Project -> Settings* or by right-clicking
the project file name PROJECT.XPJ and selecting *Settings* from the context
menu. It lists the project and its targets, and displays tab pages for
*Target*, *Pbuild*, *Compiler* and *Linker*. These are
used to select the settings for building the targets.

Settings have project wide scope when the project file is highlighted in
the list, i.e. they are used for all targets. They can be defined
individually for each target when the "Target Type" is set to
*Target defined*.

Make sure that the PROJECT.XPJ file is highlighted in the list and select
the Compiler tab. Then check "warn dynamic scoped variables" in
the *Warning/Errors* panel.

***Setting a compiler switch***

This setting invokes the compiler with the /wl switch, i.e. the
compiler issues warnings when undeclared variables are used somewhere
in the code. Close the settings dialog by clicking the Ok button.

Back

Continue the tour

---

### Building the target
The build process is invoked via the *Build* menu which offers three
possibilities for building the project.

1.

Building the current target, which is LOGIN_G.EXE in this Getting Started
tour.

2.

Building the project. This builds all targets.

3.

Rebuild All files of the project.

Before you start the build process, select the *Messages* tab in the
Messages Window, open its context menu with a right-click and make sure that
the option *Show All Messages* is selected.

Now choose the option *Rebuild All* from the *Build* menu and watch
the Messages window. It displays messages, warnings and errors that occur
during the build process. They are issued by the various tools like PBuild,
Compiler and Linker.

When the targets are completely built, you can inspect warnings and error
messages in the Result Window. To correct the source code, you only need
to double click a warning or error message and change to the Source Code
Editor.

Double clicking a warning or error message in the Messages window
instructs the Source Code Editor to open the corresponding file and
to position the cursor on the line in the source code which has caused
the warning or error message. I.e. you can work through all warnings and
errors and find the offending lines in your source code with a double
click.

Back

Continue the tour

---

### Debugging the target
A debugging session is started via the *Run* menu of the Xbase++ Workbench. Take
a look at this menu to see the various options available in this menu. We
are going to use the *Single Step* option in this Getting Started tour
which means that you step through the source code by pressing the F8 key.

Before you press F8, you should open two dockable windows that display
debug information: "Variables" and "Object Inspector". The former is
opened via the menu options *View -> Debug Windows -> Variables* while
the latter is opened via *View -> Object Inspector*.

All windows displaying debug information are dockable, i.e. you can drag
them onto the desktop or drop them into a docking region of the Xbase++ Workbench.
Docking regions exist on each side of the Source Code Window.

Make sure that both, "Variables" and "Object Inspector", are visible when
you press F8. Continue to press F8 and watch the changes in both windows
while the Source Code Window displays the program line that is being
executed in the debugger.

While stepping through the code with F8, try out the context menu of
"Variables" by right-clicking this window. The menu allows for selecting
the variables to display by scope. I.e. you can include or exclude LOCAL,
STATIC, PRIVATE, PUBLIC or FIELD variables in the "Variables" window.

These exercises make you familiar with the debugging windows, all of which
are opened via the *View* menu. The debugging session ends when you
close the LOGIN_G window or when you select *Run -> Reset Program*
in the Xbase++ Workbench.

You can repeat this exercise with another target, LOGIN_T.EXE, for example.
To accomplish this, you activate the new target by opening the context menu
on LOGIN_T.EXE in the Project Manager and select *Activate*. When you
start a new debug session, the debugger displays the source code contained
in LOGIN_T.PRG, because LOGIN_T.EXE is selected as the active target.

Back

---

## Window Layouts
The windows and tabs of the Xbase++ Workbench are automatically adapted to specific 
development tasks. This is facilitated by a feature called "window layouts" which comes with 
a pre-defined set of best-practice window and tab arrangements for your specific development 
needs. The developer can freely adjust the current window layout preset, which is then saved
automatically at the project-level. By explicitly saving the layout in the menu of the Xbase++ 
Workbench, the layout becomes the new preset for all future projects.

The pre-defined Xbase++ Workbench window layouts are outlined in the following table.

| Pre-defined window layouts in the Workbench |  |
|---|---|
| Window Layout | Description |
| Standard | Window configuration for designing and coding. Source code, project management and coding features are easily accessible. |
| Interactive | Layout for working interactively with the Workbench, for example, for performing database queries. |
| Debug | Window configuration for debugging and inspecting code. This layout provides access to the coding and project management features, as well as to the current application state in the debugger. |
| Presentation | Layout optimized for presenting and viewing source code. |

Any changes made to the current window layout are 
persisted automatically in a user-specific window layout created
alongside the project file (.xpj). This means that your current
window layout is automatically restored the next time your
project is loaded into the Workbench, but does not affect other
projects unless the
Save As Default Window Layout
 command is used.

Window layouts for coding and debugging

**The Standard window layout**

The Standard window layout is optimized for designing and writing source code.
This layout provides quick access to the coding, project management and 
interactive features of the Xbase++ Workbench.

***The Standard window layout***

The following table lists the components which are a part of the Standard window layout.

| Components of the Standard window layout |  |
|---|---|
| Component | Description |
| Code Explorer | Lists entities defined in the source code, such as procedures and classes. |
| Command Output | Displays the output of the commands executed in the Command Window and in other parts of the Workbench. |
| Command Window | An interactive window for entering arbitrary commands and expressions. |
| Edit Window | Contains the source files opened in the source code editor. Each file is opened in a separate tab. |
| Messages | Displays general output and logging information. For example, the steps performed during startup. |
| Project Manager | Displays the files belonging to the current project as well as its logical structure. Provides access to functionality for project management. |
| Runtime Error Callstack | Lists information about the last runtime error that occured while executing the application. |
| Search Results | Lists the results provided by a search operation. |

**The Debug window layout**

The Debug window layout is designed for examining an application within
the Xbase++ debugger. This layout provides quick access to the coding
and debugging features of the Xbase++ Workbench.

***The Debug window layout***

The following table lists the components which are a part of the Debug window layout.

| Components in the Debug window layout |  |
|---|---|
| Component | Description |
| Note: Also contains all components defined in the Standard layout! |  |
| Breakpoints | Lists the breakpoints set within the application, along with their properties. |
| Callstack | Displays information about the procedures and methods that were executed in order to arrive at the application context currently displayed in the debugger. |
| Module View | Displays information about the binaries loaded into the application process. |
| Object Inspector | Lists the members of arrays and objects inspected in the current context of the application. |
| Threads | Displays information about the threads created by the application process. |
| Variables | Lists the variables in the current application context. |
| Watch | Contains arbitrary expressions along with their results. These expressions are executed whenever the debugger stops at an application breakpoint. |

Switching between window layouts
**Automatic window layout activation**

The Workbench automatically switches between a set of pre-defined
window layouts depending on the current operating mode. The layouts
which are switched between are listed in the table below.

| Window layout | Active when |
|---|---|
| Interactive | There currently is no project open. |
| Standard | A project is opened and loaded into the Workbench. |
| Debug | A debugging session is begun by executing a debugger command. |

**Manual window layout activation**

The current window layout to be used can be selected by chosing 
the corresponding menu item under 
Activate Window Layout
in the *View* menu of the Workbench.

---

## The Source Code Editor
The Xbase++ Workbench is equipped with a modern Source Code Editor that features
syntax highlighting, code completion and an intelligent help system. 
A powerful *Search & Replace* functionality is built into the Editor
along with the possibility to customize code templates.
Shortcut keys for common functionality are configurable so that developers
can adapt the Source Code Editor according to personal preferences.

**Note:** The Source Code Editor uses the ANSI character set for editing.

Next

---

### Built-in features
The easiest way to get aquainted with the Source Code Editor is to explore
its features while writing source code. For this, you should close all
files and create a new TEST.PRG file that can be used for trying out the
Source Code Editor features.

1.

Select *File -> Close All*

2.

Select *File -> New* and click the *Source* tab in the *New Items*
dialog.

3.

Double Click *Xbase++ Program File*

4.

Select *File -> Save As* and enter TEST.PRG in the save file dialog.

Completing these instructions leaves you with a new, empty source code
file in the editor. The following code snippet is used to demonstrate
how the Source Code Editor supports a developer in writing source code:

```
01:  PROCEDURE Main()
02:     LOCAL cFirstName, cLastName
03:
04:     DbUseArea( .T., "FOXCDX", "Customer.dbf", "Cust", .T. )
05:
06:     IF .NOT. Used()
07:       QUIT
08:     ENDIF
09:
10:     cFirstName := Cust->FIRSTNAME
11:     cLastName  := Cust->LASTNAME
12:
13:     ? Trim( cFirstName ), Trim( cLastName )
14:
15:  RETURN
```
The first thing to write is the PROCEDURE declaration along with the
corresponding RETURN statement. You can type this all by yourself, or
let the Source Code Editor know what you want to type and let it
complete the code for you. Just type the four letters *proc* and press
**Ctrl+J**. This instructs the Source Code Editor to present a list of
matching code templates where you choose the desired template from.
In case of *proc*, there is only one code template pre-defined:

***ItelliCode template***

When you press Enter, the Source Code Editor completes the PROCEDURE
declaration, adds the RETURN statement and places the cursor in front
of an opening and closing bracket. This is the place where the symbolic
name of the procedure must be written, i.e. you have to type *Main*
at this place.

***Completed template***

Note that the Source Code Editor has completed the template in upper case
letters, although the initial *proc* is written in lower case letters.
Whether or not to display keywords in upper case letters depends on a
configuration switch of the editor (*Tools-> Editor options-> IntelliCode-> Keywords in uppercase*).

The declaration of variables follows next to the procedure declaration.
This is something you have to type all by yourself, i.e. the LOCAL declaration
in line #2 of the code snippet plus the symbolic names of the variables 
must be typed by you.

The next line contains a function call to open a database: *DbUseArea()*. 
This function is known by the Source Code Editor as are all other Xbase++
functions. Therefore, you don't need to type the entire function name. When
you type the first three letters and press *Ctrl+Space*, 
a list of function names is presented that begin with these three letters.
Then you only need to select the desired function and press Enter.

***"DbU" function names***

The Source Code Editor completes the function name in your code with the
selected name. It also supports you in writing the correct function call by
presenting the function prototype when you type the opening bracket. The
opening bracket indicates that the symbolic name of the function is complete
and ready to be looked up. If the function name is found, the function
prototype is displayed.

***IntelliHelp tool-tip***

The IntelliHelp tool-tip remains visible until the closing bracket is typed.
Alternatively, the Esc key closes the tool-tip. While you are typing the
values for the function parameters, the name of the parameter whose value
must be specified is highlighted.

If the meaning of a parameter is not clear, or if you don't know a default,
you have to look-up the function description in the online help. This is
easily accomplished by positioning the cursor in the function name and
pressing the F1 key. When the cursor is located within a symbolic name or text,
this text is searched for in the index of the online help. If the text is
found in the index, the corresponding help topic is automatically displayed.
When it is not found, a default help page is presented.

Line #6 of the code snippet contains an IF statement, for which two templates
exist. Just type *if* press **Ctrl+J** and select the statement without
the ELSE clause.

***Two IF templates***

The complete shortcuts for the two IF statements are *ifn* and *ife*.
When you type a complete shortcut, the template is inserted into your code
by pressing **Ctrl+J** without the template list being presented. Once
you become familiar with the template mechanism you will notice how
convenient it is to type *ife Ctrl+J* for a complete IF..ELSE..ENDIF
structure.

The next line of the code snippet assigns the value of a database field
to a LOCAL variable. The symbolic name *cFirstName* is known to the
editor so that you do not need to type it. Press **Ctrl+Space** to see
a list of symbolic names you can choose from.

***Code completion***

When you type *cF* in the editor and press Ctrl+Space, the Source Code
Editor highlights the item in the list that matches best with the text
at the cursor. Pressing Enter in the list replaces the text at the cursor
with the selected item. This way, the code you have started to write is
completed with a symbol known by the editor. The code completion feature
allows you to use long and meaningful variable names and relieves you
from typing long names more than once.

Another form of code completion is very convenient for implementing
CLASS code. Just delete the code snippet completely from TEST.PRG and
write a simple CLASS declaration. An example is given below.

***Valid CLASS declaration***

This is a very simple CLASS declaration containing two METHOD declarations.
The methods are to be implemented after the ENDLCASS statement. Since the
Source Code Editor knows the METHOD declarations, you can have it write the
METHOD implementation templates for you:

***METHOD bodies completed***

Just place the cursor between CLASS and ENDCLASS and press **Ctrl+Shift+C**.
The Editor completes your code with the METHOD bodies required for the
implementation of all methods. This ensures that all declared methods 
become implemented.

Note that **Ctrl+Shift+C** can also be used to make sure that all implemented
methods are declared. Just add a method to the Test class, e.g:

```
   METHOD Test:hide

   RETURN
```
When you press **Ctrl+Shift+C**, the Source Code Editor adds the
METHOD declaration to the CLASS declaration.

Back

Next

---

### Embedded documentation
The Source Code Editor supports you in documenting your own source code.
You can specify text to be displayed as IntelliHelp tool-tip when you
include XML tags within your source code. To explain how this works, have
a look at a user-defined function that is included in the Xbase++ samples:
*CenterPos()*. This function calculates the position of a window that
must be displayed centered on the desktop.

```
01:   FUNCTION CenterPos( aSize, aRefSize )
02:   RETURN { Int( (aRefSize[1] - aSize[1]) / 2 ) ;
03:          , Int( (aRefSize[2] - aSize[2]) / 2 ) }
```
The function consists of three lines of code only and accepts two parameters.
It returns a two element array that contains the x and y coordinates for the
window position. To document this function within your code and make the
embedded documentation available for the IntelliHelp system, you have to
follow two rules:

1.

All source code lines containing embedded documentation must begin with
three slashes ///.

2.

Three XML tags are supported: *<summary>*, *<returns>* as topic tags 
plus *<para>* as a formatting tag.

An example how the XML tags can be used to document user defined functions
is given below.

```
01:   /// <summary>
03:   ///    Calculates a centered window position on screen from
04:   ///    size and reference size
05:   ///    </para>
07:   ///    Example:
08:   ///    </para>
10:   ///    aRefsize := AppDesktop():currentSize()
11:   ///    </para>
13:   ///    aSize    := { 640, 400 }
14:   ///    </para>
16:   ///    aPos     := CenterPos( aSize, aRefSize )
18:   /// </summary>
19:   /// <returns>
20:   ///  aPos  { nX, nY }
21:   /// </returns>
22:   ///
23:   FUNCTION CenterPos( aSize, aRefSize )
24:   RETURN { Int( (aRefSize[1] - aSize[1]) / 2 ) ;
25:          , Int( (aRefSize[2] - aSize[2]) / 2 ) }
```
The embedded documentation for *CenterPos()* includes a short
description, a usage example and the function's return value. This
information is extracted by the Source Code Editor and displayed
as an IntelliHelp tool-tip when *CenterPos()* is written in the
source code:

The possibility to embed documentation in source code helps a developer
in re-using own functions since there is no need to look-up parameter
profiles. This is especially advantageous when a project consists of
a large number of PRG files.

Back

Next

---

### Useful hints for editing
Many shortcut keys are displayed in the pull-down menus and the context
menu of the Source Code Editor. Most of them are configurable via the
*Tools-> Customize* dialog. This section outlines some common tasks
during editing and explains how to achieve the task using the keyboard
rather than the mouse. Some of the tasks rely on a configuration switch
of the editor that is available via the *Tools-> Editor Options*
dialog.

**Changing between windows of the Source Code Editor**

It is common that multiple source code files are loaded into the Source
Code Editor, each of which occupies its own tabbed editor window. You can
change the current editor window by clicking the tab or use the following
keys:

**Ctrl+Tab**

Brings the next editor window to front.

**Ctrl+Shift+Tab**

Brings the previous editor window to front.

**Ctrl+F11**

Displays the *File List* dialog from where you can select the file you
want to have in front. This option is also available via *View-> File List*.

**Marking text**

Like most other editors, the Xbase++ Workbench Source Code Editor uses the combination of
**Shift plus navigation keys**, like Cursor Up or Page Down, for text
marking.

**Column marking**

When **Alt+Shift** is pressed, navigation keys are used for column marking
instead of row marking. Note that the configuration switch *Tools-> Editor
Options-> Editor Tab-> Cursor beyond EOL* should be selected for
proper column marking.

**Tab Stops**

The **Tab** key is often used for indentation, although some developers
prefer spaces instead of tabs. The Source Code Editor is equipped for
both groups of developers and lets you configure how to interprete the
Tab key. This is configured via *Tools-> Editor Options-> Editor*.
The setting *Use tab character* specifies whether to use tab or spaces.
The *Tab stops* entry field contains a comma separated list of column
numbers for pre-define tab stop positions.

**Auto indentation**

When the configuration switch *Tools-> Editor
Options-> Editor Tab-> Auto indent mode* is set, the **Enter key** positions
the cursor not at the beginning of the next line, but in that column where
the first character of the current line is located.

**Block indentation**

You can indent entire blocks of source code at pre-defined Tab Stop positions
when you mark multiple lines and press the **Tab** key. **Shift+Tab**
outdents multiple marked lines.

**Dragging source code**

You can drag & drop entire blocks of source code with the mouse. To accomplish
this, mark the code you want to move, press the left button on the marked
text and move the mouse pointer to the desired position in your file. Then
release the left button. You can disable this feature by setting the 
configuration switch *Tools-> Editor
Options-> Editor Tab-> Disable dragging*.

**End of Line character**

When you prefer to see the End of Line in the editor, you can enable its
display via the configuration setting *Tools-> Editor
Options-> Display Tab-> Draw Special Symbols*.

**Class navigation**

When your file contains source code for a class, you can jump between
METHOD declaration and METHOD implementation by pressing **Ctrl+Shift+Down**.

Back

Next

---

### Common shortcut keys
This help topic is a brief summary of common default shortcut keys. User
defined shortcuts are available via the Customize
dialog.

**Navigation**

**Alt+0**

Sets focus to the frontmost tab in the Messages window.

**Alt+1**

Sets focus to the Project Manager.

**Alt+2**

Sets focus to the Code Explorer.

**Alt+3**

Sets focus to the Source Code Window.

**Ctrl+Tab**

Sets focus to the next tabbed window.

**Ctrl+F11**

Opens the **File List**. The file selected in this window is displayed
in the Source Code window.

**Ctrl+F12**

Opens the **Window List**. The window selected from the list receives focus.

**Shift+Ctrl+Tab**

Sets focus to the previous tabbed window.

**Shift+Ctrl+Up**

Used for CLASS code only. This key combination changes the cursor position
in the editor between METHOD declaration and implementation.

**File handling**

**Ctrl+Alt+S**

Opens the **Save As...** file dialog.

**Ctrl+Enter**

Opens the file at the cursor. When the cursor is located in the name of
an #include file, for example, this file is loaded into the editor with
Ctrl+Enter.

**Ctrl+F4**

Closes current file in editor window.

**Ctrl+N**

Creates a new file.

**Ctrl+O**

Opens the **Open...** file dialog.

**Ctrl+S**

Saves the current file.

**Shift+Ctrl+F4**

Closes all files.

**Shift+Ctrl+O**

Opens the **Open Project...** file dialog.

**Shift+Ctrl+S**

Saves all files.

**IntelliCode and IntelliHelp**

**F1**

Searches for the term found at the cursor in the Xbase++ online help. When
the term cannot be found, a default help page is shown.

**Ctrl+J**

Displays the list of IntelliCode templates.

**Ctrl+Space**

Dislays a list of symbols for code completion. The list varies depending on
what is found to the left of the cursor.

**Shift+Ctrl+Space**

Displays the IntelliHelp tooltip when the cursor is located to the right of
an opening brace.

**Shift+Ctrl+C**

Completes CLASS code. When the METHOD declaration is finished, the code
for METHOD implementation is automatically generated.

**Shift+Alt+Cursor keys**

Activates column marking.

**Building and Debugging**

**F5**

Toggles a breakpoint.

**F7**

Runs the program and interrupts it in the line where the cursor is located.

**F8**

Executes the current line in the debugger (Single Step).

**F9**

Runs the program to the next breakpoint in the debugger.

**Ctrl+F7**

Opens the Expression Inspector.

**Ctrl+F9**

Builds the active target.

**Alt+F9**

Builds the entire project.

Back

---

## The Debugger
The Xbase++ Workbench Debugger is an extremely powerful and flexible tool
to track down runtime errors. It shares the Source Code Window with
the Source Code Editor so that it may not be obvious at first sight whether
a program is currently being edited or debugged. The close integration of
Editor, Debugger and Project Manager allows for changing source code
during a debug session.

---

### Debugger overview
The Xbase++ Workbench Debugger uses a variety of dockable windows for
presenting debug information at runtime of an application. The debugger
is active when an application is invoked via the *Run* Menu.

***Run Menu***

The name of the active target is displayed in the *Run* menu (LOGIN_G.EXE).
The debugger invokes this target when one of the shortcut keys for debugging
is pressed. Note that the active target is defined by the
Project Manager when a project consists
of multiple targets.

**Debug <Target>**

Executes the target and halts program execution at the first breakpoint.

**Parameters**

Opens the Parameters window for the
definition of command line parameters to pass to the application.

**Execute <Target>**

Executes the program without interrupting it at defined breakpoints.

**Attach to Process...**

Opens a window for selecting a running process. This allows to 
attach the debugger to a program which is already running.

**Detach from Debugger**

Detaches the program from the debugger. This menu item is selectable only
if a program is currently running in the debugger.

**Pause Program**

Halts a running program and re-activates the debugger. This option is
only enabled when the debugger turned control to the debuggee.

**Single Step**

Executes a single line in the source code.

**Step Over**

Executes a function, method or procedure call without debugging the
called routine.

**Goto Cursor**

Executes the program and interrupts it in the line where the cursor is
located.

**Step Out**

Completes a function, method or procedure call and halts the program in
the calling routine.

**Reset Program**

Terminates the debugged program.

**Show Execution Point**

Displays the line in the source code that is currently executed in the
Source Code Window.

**Set Breakpoint**

Sets a breakpoint in the source code where the debugger should halt program
execution.

As soon as the debugger has control over the debugged program, debug information
becomes available in the windows opened via the *View* menu and its *View-> Debug Windows*
submenu. Windows relevant for the debugger are:

Object Inspector

Displays the contents of complex data types like Objects amd Arrays.

Variables window

Displays variables currently visible in an application by scope.

Breakpoints window

Displays all breakpoints currently set.

Callstack window

Displays functions, methods and procedures currently being executed.

Threads window

Displays debug information for threads.

Watch View

Displays variables and expressions added to the Watch list.

Module View

Displays debug information for all modules currently loaded by the application.

Expression Inspector

Displays the result of expressions.

Each window presents a particular type of debug information that may be
relevant for identifying a runtime error or checking if an application
works as expected.

The very common question *What is the value of a variable?* can be
answered by the debugger without opening an additional debug window. 
The only thing to do is to point with the mouse to the name of the variable
that is of interest:

***Debugger tool-tip***

This screen shot illustrates the following situation: The debugger is about
to execute line #99, i.e. the highlighted line is the next line that is
executed in Single Step mode (F8). The value of the variable *aSize* is
displayed in a tool-tip since the mouse pointer (caret) is located in 
line #95.

Another common question *What is the result of an expression?* can be
answered in a similar easy way: just mark the expression in the source
code and press **Ctrl+F7**. This shortcut opens the
Expression Inspector which
displays the result of the marked expression.

---

### Expression Inspector
The Expression Inspector is used to evaluate expressions during a debug
session and display their result. It is opened with the shortcut **Ctrl+F7**
or via the *Evaluate Expression* option in the context menu of the Source Code
Window. The Expression Inspector consists of an editable drop-down list
that collects all entered expressions and a result area.

The expression displayed in this screen shot is *oLogo:type* which results
in the contents of an instance variable, and the result is 5.

**Evaluate**

All expressions entered into the editable drop-down list can be re-evaluated
by selecting them from the list and clicking the Evaluate button

**Add to Watch View**

Transfers an expression to the Watch list

**Cancel**

Closes the Expression Inspector. It is also closed with the *Esc* key.

---

### Breakpoint Options
A breakpoint is set with the shortcut **F5** or by double clicking a line
number in the gutter of the Source Code Window. Breakpoints define lines in
the source code where the debugger should halt program execution or collect
debug information.

Breakpoint options instruct the debugger what to do when it executes
a line of the source code where a breakpoint is set. The Breakpoint Options
window is opened via the context menu of the
Breakpoints window
(*View-> Debug Windows-> Breakpoints*).

All options available in this window can be set individually for all
breakpoints defined during a debug session.

**File**

Informational: the file where a breakpoint is set.

**Line**

Informational: the line number where a breakpoint is set.

**Condition**


A logical expression can be entered that must result True (.T.) in the
context of the breakpoint. The debugger ignores the breakpoint if the
condition results False (.F.). The default condition is the value True (.T.).
Any other logical expression turns a breakpoint into a **Trace point**.

For example, the debugger may interrupt the program when the condition
*Trim(CUSTOMER->LASTNAME) == "Miller"* is true. That means, the debugger
can interrupt program execution when an individual variable or the result
of an expression has a particular value.

**From**

Defines the start point from where on the debugger should monitor the
breakpoint. When 10 is entered, for example, the line in the source code
must be executed 10 times before the debugger starts monitoring the
breakpoint.

**To**

Defines the end point from where on the debugger ignores the
breakpoint. When 100 is entered, for example, the defined breakpoint
is ignored after the line in the source code is executed 100 times.
The default is -1 which means that the breakpoint is monitored each time
the corresponding line in the source code is executed
(monitor breakpoint until *infinity*).

**Every**

Defines how many times a breakpoint must be executed until it is
monitored **again** by the debugger

**Halt Execution**

*ON:* The debugger interrupts program execution when a breakpoint
is reached.

*OFF:* The debugger does not interrupt program execution when a
breakpoint is passed.

**Log Breakpoint**

*ON:* The debugger logs messages when a breakpoint is passed during
program execution.

*OFF:* The debugger does not log messages during program execution.

**Message**

This entry field defines the message that is created by the debugger when
a breakpoint is passed. The message consists of textual information and/or
expression information. Expression information is the result of an
expression evaluated in the debugged program. The expression is evaluated
in the context of the breakpoint.

When the debugger message should include the result of an expression taken
from the debugged program, the expression must be embedded in % signs.
For example:

```
   BREAKPOINT AT: %ProcName()% LINE: %ProcLine()%
```

```
   BREAKPOINT AT: %ProcName()% LINE: %ProcLine()%
```
This debugger message consists of the textual information *BREAKPOINT AT:*
and *LINE:*. The expression information for the debugger message is taken
from the function calls *ProcName()* and *ProcLine()*, both are embedded
in % characters.

When the % character must appear as textual information, two %% signs must
be entered into the entry field.

**Log to Messages**

The breakpoint message is displayed in the Messages window.

**Log to File**

The breakpoint message is added to the defined log-file.

---

## File Menu

---

### New
*File-> New (Ctrl+N)*

The *New Items* dialog creates a new project, a new target or adds
new source code files to an existing project.

**To create a new project**

1.

Select the Radiobutton *Create new Project* and specify the directory
where the new project is going to be located.

2.

Edit the name of the target.

3.

Double click one of the predefined targets.

When the directory for the project does not exist, it is created
automatically.

**To add a new target**

1.

Select the Radiobutton *Add to Project*.

2.

Double click one of the predefined targets.

**To add a new source file**

1.

Select the *Source* tab of the *New items dialog*

2.

Enter the name of the new file

3.

Double click one of the predefined source file types.

---

## Search Menu

---

### Find
*Search-> Find (Ctrl+F)*

**To search for text in the current file**

The *Find Text* dialog specifies the search string and search conditions
for the current file in the Source Code Editor. Found text is highlighted
in the editor. Press **F3** to repeat the search.

**Text to find**

Enter the search string or select a string from a previous search
from the drop down list. Note that the search string can be a Regular
Expression.

**Options**


Specifies if the search is case sensitive, if only whole words are to be
matched or if the search string is a Regular Expression.

**Direction**

The search direction is either forward or backward. When the origin is
set to *Entire Scope*, a forward search starts at the beginning of the
scope while a backward search starts at the end of the scope.

**Scope**

Specifies if the entire file is searched (*Global*) or if the search
is restricted to the selected text.

**Origin**

The start position for the search is either the current cursor position
or the entire scope.

**Find in files**

This tab is included in the *Find Text* dialog for convenience. 
A description how to extend a search across multiple files is found
here.

---

### Find in Files
*Search-> Find in files (Shift+Ctrl+F)*

**To search for text in multiple files**

The *Find In Files* tab specifies the search string and search conditions
for multiple files. The search result is directed to the *Find Results*
tab of the message window. Double clicking a line in the *Find Results*
tab loads the corresponding file into the Source Code Editor and positions
the cursor at the found text.

**Text to find**

Enter the search string or select a string from a previous search
from the drop down list. Note that the search string can be a Regular
Expression.

**Options**

Specifies if the search is case sensitive, if only whole words are to be
matched or if the search string is a Regular Expression.

**Where**

Specifies where to look for files to be searched. You can search all files
currently open in the Source Code Editor, the files belonging to the current
project or files located in a particular directory.

**Search Directory Options**

A search directory and/or file mask must be entered that identifies the
file extension and location when the option *Search in directories*
is selected. When no search directory is specified, the current project
directory is searched. You can select a search directory via the *Browse*
button.

---

### Replace
*Search-> Replace (Ctrl+R)*

**To replace text in the current file**

The *Replace Text* dialog specifies a search and a replace string 
plus the search conditions for the current file in the Source Code Editor.
Found text is highlighted in the editor. Press **F3** to repeat the
search and replace operation.

**Text to find**

Enter the search string or select a string from a previous search
from the drop down list. Note that the search string can be a Regular
Expression.

**Replace with**

Enter the replace string or select a string from a previous replace operation
from the drop down list.

**Options**

Specifies if the search is case sensitive, if only whole words are to be
matched or if the search string is a Regular Expression. Select *Prompt on
replace* when you want to confirm each Replace operation.

**Direction**

The search direction is either forward or backward. When the origin is
set to *Entire Scope*, a forward search starts at the beginning of the
scope while a backward search starts at the end of the scope.

**Scope**

Specifies if the entire file is searched (*Global*) or if the search
is restricted to the selected text.

**Origin**

The start position for the search is either the current cursor position
or the entire scope.

**Replace in files**

This tab is included in the *Replace Text* dialog for convenience. 
A description how to extend search & replace operations across multiple
files is found here.

---

### Replace in Files
*Search-> Replace in Files (Shift+Ctrl+R)*

**To replace text in multiple files**

The *Replace in Files* tab specifies a search and a replace string 
plus the search conditions for multiple files. The result of the
Search and Replace operation is directed to the *Find Results*
tab of the message window. Double clicking a line in the *Find Results*
tab loads the corresponding file into the Source Code Editor and positions
the cursor at the replaced text.

**Text to find**

Enter the search string or select a string from a previous search
from the drop down list. Note that the search string can be a Regular
Expression.

**Replace with**

Enter the replace string or select a string from a previous replace operation
from the drop down list.

**Options**

Specifies if the search is case sensitive, if only whole words are to be
matched or if the search string is a Regular Expression. Select *Prompt on
replace* when you want to confirm each Replace operation.

**Where**

Specifies where to look for files to be searched. You can search all files
currently open in the Source Code Editor, the files belonging to the current
project or files located in a particular directory.

**Search Directory Options**

A search directory and/or file mask must be entered that identifies the
file extension and location when the option *Search in directories*
is selected. When no search directory is specified, the current project
directory is searched. You can select a search directory via the *Browse*
button.

---

### Go to line number
*Search-> Go to line number (Ctrl+G)*

Enter a line number in this dialog and press **Enter** to position the
cursor at this line.

---

## View Menu

---

### Project Manager
*View-> Project Manager (Alt+1)*

---

### Code Explorer
*View-> Code Explorer (Alt+2)*

---

### Command Output
*View-> Command Output (Alt+4)*

The Command Output window receives the results from commands and expressions 
entered in the Command Window.

---

### Object Inspector
*View-> Object Inspector (Alt+5)*

The Object Inspector displays the names and contents of the instance
variables of objects and the elements of arrays. Contents of instance variables
or array elements can be edited in the right column of the list.

The drop down list at the top contains names of variables that are currently
visible for the Object Inspector. Select a variable name from the list to
inspect its value. If the variable is not of data type Object or Array, the Object
Inspector displays its storage class and data type.

Variables that are not of data type Object or Array cannot be edited in the Object
Inspector. Use the *View-> Debug Windows-> Variables* window for editing these
variables.

---

### Edit Window
*View-> Edit Window (Alt+3)*

***Context Menu of Source Code Window***

---

### Messages
This window collects the messages issued upon startup of the Xbase++ Workbench
and during a build process. All compiler warnings and errors can be
clicked with the mouse. This positions the cursor at the line in the
source code that caused the message.

***Messages Window***

---

### Search Results
The result of a Search (and Replace) operation is listed in this window. 
Searches are initiated via the *Search* menu.

***Search Results Window***

---

### Runtime Error Callstack
When a program ends unexpectedly with a runtime error, the Xbase++ Workbench
searches for the file XPPERROR.LOG and extracts from it the callstack
information that existed at the time when the error occured.

---

### Command Window
The command window accepts user input that
is executed in the context of the Xbase++ Workbench or in the context
of the debugged program. Any valid Xbase++ expression or statement can be
entered. It is executed when the *Enter* key is pressed. When the
first character entered is a period (.), the expression is
executed by the debugged program.

***Command Window***

---

### File List
*View-> File List (Ctrl+F11)*

This dialog lists the names of all files currently visible in the
Source Code Window. Select a file name and click OK to set focus
to the selected file or use *Ctrl+Tab* or *Shift+Ctrl+Tab*
to change focus between the tabs in the Source Code Window.

---

### Window List
*View-> Window List (Ctrl+F12)*

This dialog lists the titles of all windows currently open in the
Xbase++ Workbench. Select a window title and click OK to set focus
to the selected window.

---

### Activate Window Layout
The list of the installed window layouts is displayed in a sub-menu
which is opened by this menu item. The items in this list can be used
to activate different window layouts than the one that is currently
active. Once a layout is activated, it remains active until the
Workbench switches into an operation mode which activates a different
layout (for example, by beginning a debugging session), or until 
another layout is activated.

See Window Layouts
for more information on window layouts.

---

### Save As Default Window Layout
Saves the current window arrangement as the default for the window
layout that is currently activated. If the Standard layout is active, 
for example, the current window layout 
is saved as default and used again the next time the Workbench is used for
coding. Changes saved in this manner are written to global 
layout files and affect the whole workstation.

In order to define the defaults for another window layout, use the
Activate Window Layout
in the *View* menu. For more information on window layouts, see
Window Layouts.

---

### Reset Window Layouts
This command resets all window layouts back to their installation defaults. 
Any changes that were made to the window arrangement in any of the window
layouts are overwritten.

**Note:** If a user-specific window layout is active for the current
project, the user-specific window layout is deleted and the 
installation defaults are activated instead.

See Window Layouts
for more information on window layouts.

---

### Debug Windows

---

#### Variables
*View-> Debug Windows-> Variables (Shift+Alt+1)*

***Expanded Variables View***

The Variables view displays debug information for all variables that are
currently visible in the debugged application. Variables can be included
or excluded from the list by scope. The default is set in the
Tools-> Debugger Options-> Variables Tab.
The scope can be changed via the context menu item *List Variables*.

---

#### Breakpoints
*View-> Debug Windows-> Breakpoints (Shift+Alt+2)*

The Breakpoints view displays all breakpoints set in the in the application
when the debugger is active. Breakpoint information includes line number
and source code file, the activation status and condition of a breakpoint
and how often the line in the source code is already executed where the
breakpoint is defined.

**Context Menu Options**

**Show Source**

Loads the source code file into the Editor and positions the cursor in
the line where the breakpoint is set.

**Remove Breakpoint**

Deletes this breakpoint.

**Switch Active/Inactive**

Toggles the activation status of a breakpoint. When a breakpoint is
inactive, it remains defined but is no longer monitored by the
debugger.

**Options...**

Opens the Breakpoint Options window
where the **condition for a breakpoint** can be defined, how often a breakpoint
should be monitored by the debugger or where to log breakpoint information.

**Reset All Breakpoints**

Removes all breakpoints.

**Close**

Closes the Breakpoint view. The view is also closed with the *Esc* key.

**Refresh**

Updates the Breakpoints view with the current context of the application.

---

#### Callstack
*View-> Debug Windows-> Callstack (Shift+Alt+3)*

The Callstack view displays all functions, procedures and methods that are
currently invoked in the debugged application. Select **Show Context**
from the context menu to see from where in the source code a function,
procedure or method is currently called.

---

#### Threads
*View-> Debug Windows-> Threads (Shift+Alt+4)*

The Threads view displays debug information for all threads created in
an application. Options in the context menu allow for disabling/enabling
thread execution (**Enabled** option) and whether or not the debugger
should monitor a particular
thread (**Debug** option).

---

#### Watch View
*View-> Debug Windows-> Watch View (Shift+Alt+5)*

The Watch View window displays values of variables and results of
expressions during a debug session. Variables are added to the Watch view
via the context menu of the Variables window, while expressions are
added via the Expression Inspector.
The shortcut for the Expression Inspector is **Ctrl+F7**. It can also be
opened via the context menu of the Source Code Window or the
Variables window.

---

#### Module View
*View-> Debug Windows-> Module View (Shift+Alt+6)*

The Module View displays debug information for source code elements available
at runtime. The information may be the same as displayed by the
Project Manager or
Code Explorer and may appear redundant. 
However, when a DLL including debug information is loaded at runtime with the
*DllLoad()* function, the Module View displays debug information of the
dynamically loaded DLL. This way, breakpoints can be set in the source code
of a DLL that is not part of the current target.

---

## Project Menu

---

### Settings
*Project-> Settings (Shift+Ctrl+F11)*

---

#### Target
*Project-> Settings-> Target tab (Shift+Ctrl+F11)*

---

#### ProjectBuilder
*Project-> Settings-> ProjectBuilder tab (Shift+Ctrl+F11)*

---

#### Compiler
*Project-> Settings-> Compiler tab (Shift+Ctrl+F11)*

---

#### Linker
*Project-> Settings-> Linker tab (Shift+Ctrl+F11)*

---

## Run Menu

---

### Parameters
*Run-> Parameters*

Command line **Parameters** for the target can be entered into
this dialog. They are passed to the target when it is executed or
debugged from the *Run* menu.

When the target is a DLL, the **Host Application** using the DLL must
be specified. This is the EXE that is launched from the *Run menu* instead
of the target DLL.

When the target is a web site project, the **Index Page** of the website
must be specified. This page is loaded into the web browser when the 
project is executed from the *Run menu*. The index page usually contains 
a menu or link list for navigating to the individual pages contained in 
the website.

---

### Execute Target
*Run-> Execute <Target Name>*

The *Execute <Target Name>* menu item executes the target which is currently 
selected in the Project Manager. For Windows targets, such as a Win32 executable
or a DLL, a new process is spawned and run. For Web targets such as a website,
an instance of the default web browser application is executed and 
loaded with a web page defined in the project.

**Note:** DLL and Web targets can only be executed if a host application is 
specified using *Run Parameters*.

---

### Attach to Process
*Run-> Attach to Process*

The debugger can be attached to an Xbase++ application which is already running.
To do this, the application must be selected from a list of running processes.
If the operation succeeds, the Xbase++ application will be loaded into the debugger
and will stop at the next instruction.

---

### Detach from Process
*Run-> Detach from Process*

An application which is being debugged can be detached from the debugger. 
Once the application is detached, it no longer executes under debugger control
and will continue to run even if the workbench is closed.

---

## Tools Menu

---

### Environment Options

---

#### Common
*Tools-> Environment Options-> Common*

The **Startup Options** instruct the Xbase++ Workbench what to do
first when being invoked. Select one of the radio buttons to specify
your preference.

---

#### Directories
*Tools-> Environment Options-> Directories*

This dialog specifies the paths and directories the Xbase++ Workbench
searches for different file types.

**Executable Path**

This path is searched for executable files and system DLLs.

**Library Path**

This path is searched for LIB and DLL files.

**Include Path**

This path is searched for #include files (CH files).

**Resource Path**

This path is searched for files referenced in resource files (ARC files).
Referenced files are usually image files, like bitmaps or icons.

**Default Project Path**

This is the default directory where new projects are created.

**Help Path**

This path is searched for online help files (CHM files).

**Tools Path**

This path is searched for tools invoked by the Xbase++ Workbench
(e.g. Compiler, Linker).

**Site Root Path**

This path specifies the root folder of your website. The site root
folder is typically selected during installation of the web server 
being used to host your website. This setting is required for executing 
<CXP/> pages and web projects.

**Site URL**

This input element specifies the root URL of your website. This
setting is required for executing <CXP/> pages and web projects.

---

#### Auto Recovery
*Tools-> Environment Options-> Auto Recovery*

The Xbase++ Workbench is prepared for system failures and can save
the current project periodically in a temporary directory. The time interval
for saving is specified in minutes. When the time interval is set to zero,
the project is not saved automatically.

If the Xbase++ Workbench is not shut down in a regular way, data remains
in the auto recovery folder. The Xbase++ Workbench searches this folder on startup
and prompts the user for recovering these data if files are found in the
recovery folder.

---

#### File Associations
*Tools-> Environment Options-> File Associations*

This dialog contains a list of the file types associated with the
Xbase++ Workbench. To establish an association for a certain file
type, place a check-mark before the corresponding entry in the
list of file types.

If a file type is associated with the Xbase++ Workbench, 
opening the file in Windows Explorer will load the file into the
Xbase++ Workbench.

---

### Editor Options

---

#### Editor
*Tools-> Editor Options-> Editor*

More than 20 options are available in this dialog that allow for individual
configuration of editing behavior of the Source Code Editor.

**Auto indent mode**

*ON:* the *Return* key indents a new line to the same extent as the
current line and positions the cursor accordingly.

*OFF:* the cursor is positioned in the first column of the new line.

**Use tab character**

*ON:* the Tab key inserts a Tab character into the source code.

*OFF:* the Tab key inserts blank spaces into the source code until a
new tab-stop position is reached.

**Backspace unindents**

*ON:* the Backspace key unindents the current selection.

*OFF:* the Backspace key deletes the character on the left of the cursor.

**Show line numbers**

*ON:* a line number is displayed for each line of the source code.

*OFF:* the source code is displayed without line numbers.

**Show line numbers on gutter**

*ON:* line numbers are displayed on the gutter of the Source Code Editor.

*OFF:* line numbers are displayed within the edit area of the Source Code Editor.
This is useful when the gutter display is switched off (see the Display tab).

**Group undo**

*ON:* an Undo operation includes all changes applied to the source code
since the last Return key-stroke.

*OFF:* an Undo operation is restricted to the last key pressed.

**Cursor beyond EOF**

*ON:* the cursor can be positioned beyond the End-of-File mark in the
Source Code Editor.

*OFF:* the End-of-File mark is the last row position for the cursor.

**Cursor beyond EOL**

*ON:* the cursor can be positioned beyond the End-of-Line mark in the
Source Code Editor.

*OFF:* the End-of-Line mark is the last column position for the cursor
within a single line.

**Selection beyond EOL**

*ON:* the selection can exceed the End-of-Line mark in the
Source Code Editor.

*OFF:* text cannot be selected (highlighted) beyond the End-of-Line
mark.

**Keep trailing blanks**

*ON:* source code lines can end with blank spaces.

*OFF:* blank spaces are removed from the end of single source code lines.

**Persistent blocks**

*ON:* when text is selected with the cursor keys (Shift + cursor), the
selection remains persistent until the cursor is positioned outside the
selection with the mouse.

*OFF:* the selection is unselected when a cursor key is pressed.

**Overwrite blocks**

*ON:* the entire text selection is overwritten with a single key stroke
or entirely replaced with a Paste operation.

*OFF:* the selection is unselected before changes are applied to the text.

**Double click line**

*ON:* a left double click marks the entire line of text.

*OFF:* a left double click marks a whole word in the text.

**Find text at cursor**

*ON:* the text at the cursor is automatically transferred as search string
into the *Search-> Find Text* dialog when *Ctrl+F* is pressed.

*OFF:* *Ctrl+F* opens the *Search-> Find Text* dialog without
specifying a new search string.

**Force cut and copy enabled**

*ON:* the menu items *Cut* and *Copy* are always enabled.

*OFF:* the menu items *Cut* and *Copy* are disabled when a
corresponding operation is currently not possible.

**Overwrite Cursor as block**

*ON:* the cursor is displayed as a block when the Editor is in 
overwrite mode.

*OFF:* the cursor is always displayed as a beam, regardless of
insert/overwrite mode.

**Disable dragging**

*ON:* selected text cannot be dragged with the mouse.

*OFF:* selected text can be dragged with the mouse.

**Ask before overwrite readonly file**

*ON:* the user must confirm to overwrite readonly files.

*OFF:* readonly files are overwritten without warning.

**Block indent**

when multple lines are marked in the editor, this numeric value specifies
how many columns the marked block is indented when the Tab key is pressed.

**Tab stops**

a single numeric value indicates the number of blank spaces to insert when
the Tab key is pressed. A comma separated list of numeric values indicates
multiple Tab-stop positions.

**Keymapping**

Key mappings of widely used editors can be selected for the Xbase++ Workbench
Source Code Editor.

---

#### Display
*Tools-> Editor Options-> Display*

This dialog configures options that influence the appearance of the edit
area of the Source Code Editor.

**Editor gutter**

The visibility and appearance of the gutter can be configured with these
options.

**Editor margin**

A line can be displayed that represents the right margin for printing.
Source code displayed to the right of this line most likely does not fit
in a single line when printed on paper.

**Use Read-Only Color**

*ON:* the editor uses the selected **Read Only Color** as background color
when the editor is in Read Only mode. This mode is set in the editor's
context menu.

*OFF:* no special color is used in Read Only mode.

**Draw Special Symbols**

*ON:* visible characters can be specified that represent invisible
and unprintable characters for display.

*OFF:* invisible and unprintable characters are not displayed.

---

#### Colors
*Tools-> Editor Options-> Color*

This tab configures options that influence the syntax highlighting
of the Source Code Editor. Note that syntax highlighting must be switched
ON in the IntelliCode tab for these options to become effective.

**Color SpeedSetting**

A couple of pre-defined color schemes for syntax highlighting is available
that change the colors of all elements in the source code.

**Element**

This list displays all types of source code elements for which an individual
foreground and background color can be defined.

**Foreground color**

Specifies the Foreground color for the selected source code element.

**Background color**

Specifies the Background color for the selected source code element.

**Use defaults for**

Instead of specifying foreground **and** background color for a source
code element, a default color can be used for the color that is not specified.

**Text attributes**

Three standard text attributes *Bold*, *Italic* and *Underline*
can be added to enhance the syntax highlighting for single source code
elements.

**Open**

Loads a user-defined color scheme from an RGB file.

**Save**

Saves a user-defined color scheme to an RGB file.

---

#### IntelliCode
*Tools-> Editor Options-> IntelliCode*

This tab maintains the predefined code templates that can be inserted
into the source code when *Ctrl+J* is pressed in the Source Code Editor.

**Templates**

The shortcut name and description of a template is listed in alphabetical
order. Both can be changed when the **Edit** button is clicked, while
the **Add** button adds a new template to the list. Shortcut name and
description are entered in a separate window.

**Code**

The source code associated with a template can be directly modified without
an additional window. Each template includes a degree sign ° which marks
the cursor position after the code template is inserted. This is especially
important when a code template consists of several lines of code. The ° sign
is the place where a programmer continues with writing source code.

**Use syntax highlight**

*ON:* the source code is color marked according to the settings of the
*Colors* tab.

*OFF:* the source code is not color marked.

**Keywords in uppercase**

*ON:* the Source Code Editor converts keywords automatically to upper case.

*OFF:* keywords remain unchanged.

**Highlight brackets**

*ON:* when a closing bracket is typed, the corresponding opening bracket
is highlighted. This is especially useful when expressions are coded that
require nested brackets.

*OFF:* opening brackets are not highlighted.

**Smart tab**

*ON:* the Tab key ignores numeric tab-stop positions. The next tab-stop
position is calculated from the words found in a previous line.

*OFF:* the Tab key uses numeric tab-stop positions.

**Show parameter info**

*ON:* displays the IntelliHelp tool-tip
when a function's opening bracket is typed.

*OFF:* the IntelliHelp tool-tip is not displayed

**Show embedded documentation**

*ON:* includes embedded documentation
in the IntelliHelp tool-tip.

*OFF:* ignores embedded documentation.

---

#### Font
*Tools-> Editor Options-> Font*

The font for the Source Code Editor is selected in this tab.

**Use mono**

This checkmark toggles what fonts are available with the font select
drop down lists. When enabled, only those fonts can be selected that
are mono spaced.

**Use Ansi / Use Oem**

Use the radio buttons and drop down lists to select the font that is used
with the Editor.

**Size**

The size of the used font can be selected with this drop down list.
Note that not all sizes are available with all fonts.

---

### Debugger Options

---

#### General Tab
*Tools-> Debugger Options-> General*

General configuration data for the debugger is maintained in this tab.

**Debug Program Startup**

*ON:* the debugger includes all INIT PROCEDURES at the start of a
debugging session.

*OFF:* the debugger executes all INIT PROCEDURES and starts the debug
session with the Main procedure.

**Stop on DLL load**

*ON:* the debugger stops program execution at the first executable line of an Xbase++ DLL loaded using DLLLoad().

*OFF:* program execution stops only if a breakpoint is set in the DLL.

**Rebuild Options**

This option instructs the debugger how to react when the target has no
debug information. The user can be **Ask**ed before the target is rebuilt,
the debugger can **Always Rebuild** automatically, or **Never Rebuild**.
In the last case, the debugger never causes the target to be rebuild
when no debugging information is compiled into the executable.

If **Never Rebuild** is selected, items in the Run menu such as *Step Into*
or *Step Over* are disabled when no debugging information is available.
In this case, the only action that can be performed is *Run -> Debug <Target>*
which loads the executable into the debugger and starts
the application. If a module (DLL) is loaded at runtime, the debugger will
halt the debuggee at the first line for which debugging information is
available in the loaded module. This allows to debug Web Application Adaptor
(WAA) packages, for example.

**Show Debugger Hints**

*ON:* when variables are pointed to with the mouse, the debugger displays
their value in a tooltip.

*OFF:* the debugger displays no tooltip.

**Mark Executable Line**

*ON:* executable lines of the source code are marked with green dots
in the editor gutter.

*OFF:* executable lines are not marked.

**Evaluate Expressions**

*ON:* displays the result of an expression that is pointed to with the
mouse in a tool-tip. **Caution**, be extremely careful with the mouse
pointer when setting this switch ON. For example, if the expression you
point to is *oXbp:destroy()*, the debugger calls the *:destroy()*
method and displays its return value. This can lead to a situation where
the debugged program enters an unstable state.

*OFF:* does not evaluate expressions that are pointed to with the mouse.

**Inspect ACCESS/ASSIGN**

*ON:* the debugger executes the ACCESS methods defined for member 
variables when inspecting objects. This causes all member variables 
to be displayed in Object Inspector, including computed ones.

*OFF:* only 'physical' member variables declared using VAR <VarName>
in the class declaration are displayed in Object Inspector.

**Keep thread focus**

*ON:* the debugger follows execution of the current thread when stepping
through code via the *Step Into* command. The debugger only 
switches to the context of another thread if a breakpoint is reached, or if
the current thread performs a lengthy operation.

*OFF:* the debugger switches to the context of whichever thread that 
happens to execute the next code.

---

#### Variables Tab
*Tools-> Debugger Options-> Variables*

This tab sets the default options for the debug window displaying variables
(*View-> Debug Windows-> Variables*) and how the Object Inspector
presents debug information.

**List**

These switches identify the variables by scope that are listed in the
Variables window by default. The Current Workarea switch includes FIELD
variables.

**Manipulation**

Variables of complex data type, like Array and Object, can be edited either
in the Variables window or in the Object Inspector. When in-place editing
is choosen for the Variables window, the Object Inspector displays
additional debug information.

**Misc**

The **Highlight Changes** option instructs the debugger to highlight
a variable in the Variables window when its value is changed in the
debugged program. The color used for highlighting can be selected.

---

### Project Manager Options

---

#### Session Information
*Tools-> Project Manager Options-> Session Information*

This tab sets options for project data that can persist over multiple
sessions. This kind of data is stored in the project file.

**Save/Restore Open Files**

*ON:* all files open in the Source Code Editor are automatically saved
when the project file is closed. The files are loaded back into the Source
Code Editor when the project file is re-opened.

*OFF:* there is no automatic save/restore operation.

**Save/Restore Breakpoint**

*ON:* all breakpoints currently set in the debugger are saved when the
debugging session ends. The breakpoints are restored when a new debugging
session is started.

*OFF:* breakpoints are not saved/restored between debugging sessions.

**Save/Restore Watched Expressions**

*ON:* all variables and expressions added to the *Watch View* window
are saved when the debugging session ends.

*OFF:* items in the *Watch View* window are not saved/restored between
debugging sessions.

---

#### Code Explorer Options
*Tools-> Project Manager Options-> Code Explorer*

The options tab for the Code Explorer configure the tree view
visualizing the source code of an individual target or the entire project.

**Explorer Options**

The **Highlight incomplete items** switch is relevant for CLASS code.
When a method is declared but not implemented, or vice versa, its name
is highlighted in the tree view when the switch is set ON.

When the **Can edit item** switch is set ON, the items in the tree view
can be edited via the Code Explorer's context menu. When an item is
renamed in the tree view, changes are applied to the source code as well.

**Showing code range**

Three options define the range of code to display in the tree view. It
may include source code from the current file, the current target or the
entire project.

**Explorer items view**

The amount of data displayed in a tree view item is selected with these
options. **Plain name** restricts the display to the symbolic name of
a source code element. **Extended info** includes information about the
scope of a source code element. The scope of a STATIC FUNCTION, for example
is restricted to a single PRG file. The **Declaration syntax** option
shows the entire declaration of a source code element.

**Explorer sorting**

The source code elements can be either displayed in alphabetical order
or in the order they are declared in the source code.

**Explorer catagories**

The list defines the structure of the tree view and how source code
elements are organized within the tree. For each item checked in the list,
a new folder, or node, is inserted into the tree. This way, the Code
Explorer can display a tree of varying depth.

**Schemes**

The options currently selected in the Code Explorer tab can be saved
as a named scheme and restored from it in a later session.

---

### Configure Tools

---

#### Tool options
*Tools-> Configure tools*

**Tools**

External tools can be integrated into the Xbase++ Workbench so that they
are invoked via the *Tools* menu. Click Add
to add a new tool.

---

#### Tool properties
*Tools-> Configure tools-> Add/Edit*

Data required to invoke external tools from within the Xbase++ Workbench is
entered in this dialog. The steps to integrate the DLLINFO utility, for example,
are explained below.

1.

Enter the name of the tool as **Title**. The title is displayed as menu
item in the *Tools* menu.

2.

Enter the name and location of the **Program** file (EXE) to invoke via the
Xbase++ Workbench, or select it via the open-folder button.

3.

Enter the name of the **Working dir**ectory or leave this empty. If empty,
the current directory becomes the working directory.

4.

Specify the command line **Parameters** for the external tool. The
DllInfo utility accepts the **-r** switch and requires the name of an
executable file. The latter is taken from the macro variable **&TGTNAME**
which is selected from the **Macros** list.

5.

The output of the DllInfo utility is displayed in the messages window of
the Xbase++ Workbench when **Redirect Output** is checked.

After completion of these steps, the DllInfo utility can be invoked via
the *Tools* menu. Information about DLLs required for the active
target is then displayed in the Xbase++ Workbench.

---

### Customize
*Tools-> Customize*

**Categories**

List of categories a group of commands belong to.

**Commands**

To assign a shortcut key to the selected command, click the *Current ShortCut*
entry field and press the desired key or key combination. Then click the
*Assign* button.

All commands having an icon displayed beneath their text can be dragged to
the toolbar of the Xbase++ Workbench.