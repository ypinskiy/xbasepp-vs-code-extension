# xbt20

---

## Introduction
Alaska Software has developed XbToolsIII as a supplementary
set of DLLs to be used in conjunction with the database development
system Alaska Xbase++. The original intent for the development of
XbToolsIII is to provide as much compatibility as possible to
CA-Clipper programmers who use CA-Tools III for development
under DOS and want to continue to use an extensive functional library
for database programming with Xbase++.

XbToolsIII follows the idea of compatibility in
a straightforward manner. It includes extensively used functions from
CA-Tools III, for example string manipulation, mathematical functions or
the famous tokenizer. Even the text mode window system and functions for
Novell NetWare are reimplemented in XbToolsIII. However, not all
functions of CA-Tools III could be made available in XbToolsIII. This is
due to differences between the operating systems. Peek and Poke functions,
for instance, or direct manipulation of the video memory is possible
under DOS but is simply not allowed under 32-bit operating systems.
Thus, in Alaska
XbToolsIII all functions of CA-Tools III have been left out which
contradict mechanisms of modern 32-bit operating systems.

On the other hand XbToolsIII includes functions supporting features
which are handled differently or not available under DOS. Examples are
functions for spooler management or serial communication. In most cases
a programmer will not notice such differences since most of these functions
can be used in the very same way as their DOS complement. Differences show
up in a function's parameter profile where in some cases parameters are
ignored or an additional parameter is supported.

Compared to CA-Tools III very few functions are new in the first release
of XbToolsIII. This is reflected in the
grouping of functions in the documentation which is the same in both
products. Any programmer already familiar with CA-Tools III will feel
comfortable with XbToolsIII immediately and will find the same functions
in the same function group of the documentation.

The major difference in XbToolsIII is that the
functions have been divided into different DLLs for simplified usage and
to reduce workload. One contains all functions
for Novell NetWare, the second contains NetBIOS related functions and the rest
all none netware functions. How to install and use these XbToolsIII
DLLs is subject of the following chapters.

---

### Installation and usage
Since Xbase++ 2.0 XbToolsIII is part of the Xbase++ installation.
No separate installation package is delivered anymore.

---

#### How to compile, link and debug (Windows)
A program that uses functions from XbToolsIII is basically compiled,
linked and debugged just as any other program written with Xbase++
(refer to the Xbase++ documentation for a
comprehensive description of the general Compile, Link and Debug cycle).
Differences arise from the fact that XbToolsIII is not comprised of
default libraries for the Xbase++ compiler. Hence the import libraries
must be specified for the linker ALINK.EXE in order to resolve symbolic
references to the XbToolsIII DLLs.

**Import libraries**

Four import libraries are available: XBTNETW.LIB (Novell NetWare functions),
XBTNETB.LIB (NetBIOS functions) and XBTBASE1.LIB and XBTBASE2.LIB 
(none network functions).

When using NetWare functions from XBTNETW.LIB you must have installed the
Novell Netware Intranetware Client 32 which is not part of the MS Windows
IPX/SPX support. XbToolsIII NetWare functions do not work without this
Novell Intranetware Client.

If a program does not use NetWare or NetBIOS functions XBTNETW.LIB and
XBTNETB.LIB need not be specified for the linker. The
following table shows the function groups which are part of the
import libraries:

| Function groups in XbToolsIII (Windows) |  |
|---|---|
| Import Lib | Group |
| XBTBASE1.LIB + | Window Functions |
| XBTBASE2.LIB | Extended Text Mode |
|  | Serial Port |
|  | String Functions |
|  | Numbers and Bits |
|  | Video Functions |
|  | Disks and Drives |
|  | Printer Functions |
|  | Date and Time Functions |
|  | Database Functions |
|  | Settings and Status |
|  | System Info Functions |
|  | Miscellaneous Functions |
|  | Mathematical Functions |
|  | Get System |
| XBTNETW.LIB | Low level Bindery |
|  | User and Group Administration |
|  | Connection Services |
|  | Capture Processes |
|  | Drive Administration |
|  | Server Administration |
|  | Print Queue |
|  | Print Job Configuration |
|  | Print Server |
|  | Semaphores |
|  | Novell TTS |
|  | Miscellaneous Network Functions |
|  | Printer and Forms |
| XBTNETB.LIB | Point to Point Communication |

**Linking under Windows**

Depending on which function is used, up to four import libraries must be
specified for the linker.

```
   Alink /PM:VIO Program1 XBTBASE1.LIB XBTBASE2.LIB
   Alink /PM:VIO Program2 XBTNETW.LIB
   Alink /PM:VIO Program3 XBTBASE1.LIB XBTBASE2.LIB XBTNETB.LIB XBTNETW.LIB
```
**Using #pragma library()**

The Xbase++ compiler introduced the #pragma directive in version 1.1. This
directive can be used to specifiy necessary import libraries already in
a PRG source file. For example:

```
// File: TEST.PRG
   #pragma library( "XBTBASE1.LIB" )
   #pragma library( "XBTBASE2.LIB" )

   PROCEDURE Main
      WInit()
      nWin := WOpen( 10, 10, 20, 40, .T., "W+/B" )
      WSelect( nWin )
      ? "Hello World"
      WAIT
   RETURN
```
This file can be compiled and linked by entering on the command line:

```
   xpp test /link
```
In this case, the linker is invoked by the compiler and the two pragmas at
the beginning of the file instruct the linker to search two import libraries
for resolving external references.

**Using the ProjectBuilder**

The most convenient way of compiling and linking XbToolsIII libraries is
by using the Xbase++ ProjectBuilder. A project file is created as described
in the Xbase++ documentation and the import libraries are added to the
AUTODEPEND section of the project file following the list of PRG files.
An example for a PROJECT.XPJ file is this:

```
   [PROJECT]
       COMPILE       = xpp
       COMPILE_FLAGS = /q
       DEBUG         = yes
       GUI           = no
       LINKER        = alink
       LINK_FLAGS    =
       RC_COMPILE    = arc
       RC_FLAGS      = /v
       ROOT

   [ROOT]
       TEST.EXE

   [TEST.EXE]
   // $START-AUTODEPEND
       COLLAT.CH
       GET.CH
       MEMVAR.CH
       PROMPT.CH
       SET.CH
       STD.CH
       TEST.OBJ
   // $STOP-AUTODEPEND
       TEST.PRG
       XBTBASE1.LIB   // <-- import libraries added
       XBTBASE2.LIB
```
**Detecting unsupported functions**

There are three include files in the ..\INCLUDE directory which
exist for debugging purposes only. The files _CHKBASE.CH, _CHKNETW.CH
and _CHKNETB.CH are useful for compiling CA-Clipper code that
calls functions of the CA-Tools III library. If these files are included,
all functions will be detected which are not supported in XbToolsIII.

**Restricted functions**

There is a set of about hundred functions in XBTBASE1.DLL and XBTBASE2.DLL
which cannot
be used in XbpDialog windows. These are functions performing screen
output or managing the keyboard. They can be executed either in full
screen sessions or hybrid mode using an XbpCrt window. The following
tables list functions restricted to text mode programs and/or XbpCrt
windows:

| Functions restricted to XbpCrt windows and/or full screen |  |  |  |
|---|---|---|---|
| Mainly screen output functions |  |  |  |
| Cga40() | KbdType() | SetLines() | WfLastRow() |
| Cga80() | KeyRead() | SetPage() | WFormat() |
| CharWin() | KeySend() | SetRC() | WfRow() |
| ClearEol() | MaxPage() | SetScrMode() | WGetClearB() |
| ClearSlow() | NumCol() | SetScrStr() | WInit() |
| ClearWin() | NumColors() | SetTab() | WLastCol() |
| ClWin() | PageCopy() | Standard() | WLastRow() |
| ColorRepl() | RestCursor() | StrScreen() | WMode() |
| ColorWin() | SaveCursor() | UnSelected() | WMouseSelect() |
| Ega43() | SayDown() | UntextWin() | WMove() |
| FileScreen() | SayMoveIn() | Vga28() | WNum() |
| GetCursor() | SayScreen() | Vga50() | WOpen() |
| GetKxlat() | SaySpread() | VideoInit() | WRestScreen() |
| GetKxtab() | ScanKey() | VideoSetup() | WRow() |
| GetMode() | ScreenAttr() | VideoType() | WSaveScreen() |
| GetPage() | ScreenFile() | WaClose() | WSay() |
| GetScrMode() | ScreenMark() | WBoard() | WSelect() |
| GetScrStr() | ScreenMix() | WBox() | WSetClearB() |
| GetTab() | ScreenSize() | WCenter() | WSetColor() |
| GetWBoard() | ScreenStr() | WClose() | WSetCursor() |
| InvertAttr() | SetBoxGrow() | WCol() | WSetMove() |
| InvertWin() | SetCursor() | WColor() | WSetShadow() |
| IsHercules() | SetKxlat() | WfCol() | WSetTitle() |
| KbdStat() | SetKxtab() | WfLastCol() | WStep() |

Most of these functions do not work in a XbpDialog window. Any function
performing screen output will raise a runtime error when the current
window is a XbpDialog window. Functions dealing with keyboard input
are not guaranteed to work as expected. Thus, we strongly recommend 
to use PostAppEvent() and related functions from Xbase++ when you
intend to manipulate keyboard events in a XbpDialog window.

---

#### Deployment of Windows applications
When you have developed an application using XbToolsIII and it is ready
to be installed at your customer's site, you must install the following
DLLs together with your EXE.

1.

Install the runtime DLLs shipped with Xbase++ together with the
DatabaseEngines required by the application in a directory which is part
of PATH.

2.

If you use neither 'Novell NetWare' functions nor NetBIOS functions:

Install XBTBASE1.DLL and XBTBASE2.DLL in a directory which is part
of PATH.

3.

If you use NetBIOS functions (Point to Point Communication):

Install XBTNETB.DLL in a directory which is part of PATH.

**Note:** XBTNETB.DLL uses functions of NETAPI32.DLL which
is installed by the NetBIOS services of Windows NT and Windows 95.

4.

If you use Novell NetWare functions:

Install XBTNETW.DLL in a directory which is part of PATH.

**Note:** XBTNETW.DLL uses the Novell Netware 32Bit Client API which
is not a part of the MS Windows IPX/SPX support. To work properly 
you have to install the Novell IntranetWare Client 32.

---

### Basics chapter
This chapter gives an overview about each function group and
contains basic information about usage of functions
of various function groups. It also provides some knowledge about the
underlying mechanisms inherent to the operating system which may be
required for a
thorough understanding of the XbToolsIII functions. Differences
between XbToolsIII and CA-Tools III are outlined as well.

---

#### Window function group
The text mode window system is comprised of the W...() function group
the most important of which is the WInit() function. When you intend to
use the text mode window system make sure to call WInit() once at
startup of your program. Note that this is different to CA-Tools III.
If you want to share the same code basis between DOS and OS/2 or Windows,
respectively, you
should enclose the WInit() call in a conditional compile structure:

```
    PROCEDURE Main
       #ifdef __XPP__
          WInit()
       #endif

       <your code>

```
The Xbase++ compiler implicitly defines the constant __XPP__ so this
is the way to go if the same program code is to be compiled either with
Xbase++ / XbToolsIII or with CA-Clipper / CA-Tools III.

In XbToolsIII the text mode window system is based on a VCrt Object.
This object is a special output device for the VIO operating mode and
manages a virtual screen (refer to the VCrt Class in the Xbase++
documentation). It follows a generic approach for windowing and is used
in the reimplementation of the W..() functions known from CA-Tools III.
However, VCrt objects are hidden from the programmer in that all
text mode windows are accessed and identified by a numeric window handle
(window ID). Thus, the basic programming pattern for using windows is
given by the functions WOpen(), WSelect() and WClose():

```
    nWin1 := WOpen( 6, 6, 15, 20, .T., "N/BG", 0 )
    @ 0, 0 SAY "Hello World"

    nWin2 := WOpen( 10, 15, 22, 35, .T., "R/W", 2 )
    @ 0, 0 SAY "Hi folks"

    WSelect( nWin1 )
    @ 0, 0 SAY "First window selected again"

    WClose( nWin1 )
    WClose( nWin2 )
```
The return value of WOpen() must be assigned to a variable in order to
select a window and have consecutive screen output restricted to that
window. When a window is selected all screen related functions use
this particular window. This applies to functions like Row(), Col(),
MaxRow() as well as SetCursor(), SetColor() or SaveScreen(). The screen
coordinates start at the upper left corner of the window not at the
upper left corner of the screen. The exception is when the root window
is selected using WSelect(0). The numeric window ID 0 is reserved for
the root window which represents the physical screen. If the root window
is selected, all screen functions work like described in the Xbase++
documentation.

With respect to screen output there is a particular difference in
the XbToolsIII window system compared to CA-Tools III. No screen output
is possible at coordinates outside a window. This affects the display
of a title in a framed window (a frame is drawn with WBox()). With
CA-Tools III you could display a window title at the row coordinate -1.
This is not possible with XbToolsIII. Here, the function WSetTitle()
must be used for this particular purpose.

A major enhancement in XbToolsIII is that windows are "mouse aware".
Function WMouseSelect(.T.|.F.) was added to determine whether or not
windows can be detected and selected with a left mouse click. So you can
program both, modal and modeless windows. Once mouse selection is
activated (-> WMouseSelect(.T.)) function AppEvent() returns the event
code xbeXT_WSelect plus the window IDs of the new and the current window
in its first and second message parameters. The default behavior is that
the clicked window gets selected. However, you can specify a codeblock
with SetAppEvent( xbeXT_WSelect ) that implements a different behavior
(refer to the NONMODAL.PRG sample program).

| Default event handling in windows |  |
|---|---|
| Event | Action |
| Left button down | Selects the clicked window |
|  | Clicking a window frame starts mouse move mode |
| Left button up | Terminates mouse move mode |
| Alt+F7 | Starts keyboard move mode |
| Cursor keys | Window is moved with the Up, Left, Down and Right keys |
|  | if keyboard move mode is enabled |
| Esc | Aborts keyboard move mode, window position |
|  | remains unchanged |
| Return | Terminates keyboard move mode, window position changes |

Windows can be moved either with the mouse by clicking on the window
frame or with the keyboard using the cursor keys. To enter the window
move mode for the keyboard CA-Tools III uses the Scroll-lock key.
This is not the case in XbToolsIII. Here, the key
combination Alt+F7 is used to start moving windows around with the
cursor keys.

| Window Functions |  |
|---|---|
| Function | Description |
| GetWBoard() | Retrieves the current WBoard() setting in an array. |
| WaClose() | Closes all windows. |
| WBoard() | Determines the area on the screen (text mode) that can be used for windows. |
| WBox() | Draws a frame around the active window |
| WCenter() | Makes a window entirely visible on the screen or centers it. |
| WClose() | Closes the active window and selects the next window to be active. |
| WCol() | Returns the left column position of the active window. |
| WColor() | Sets or retrieves the color setting for the current window. |
| WfCol() | Returns the left column position of the formatted area in a window. |
| WfLastCol() | Returns the right column position of the formatted area in a window. |
| WfLastRow() | Returns the bottom row position of the formatted area in a window. |
| WFormat() | Defines the output area inside the active window. |
| WfRow() | Returns the top row position of the formatted area in a window. |
| WGetClearB() | Retrieves the default character attribute for clearing windows. |
| WInit() | Initializes the text mode window system |
| WLastCol() | Returns the right column position of the active window. |
| WLastRow() | Returns the bottom row position of the active window. |
| WMode() | Determines on which side windows may be moved outside the screen. |
| WMouseSelect() | Sets or retrieves whether a window can be selected with a left mouse click. |
| WMove() | Sets new coordinates for the upper left corner of the active window. |
| WNum() | Returns the largest window id (the window in front). |
| WOpen() | Opens a new window. |
| WRestScreen() | Restscreen() for a specified window. |
| WRow() | Returns the top row position of the active window. |
| WSaveScreen() | SaveScreen() for a specified window. |
| WSay() | Displays a string at specified row/column coordinates in a window. |
| WSelect() | Selects an open window as the active one. |
| WSetClearB() | Sets a new clear attribute for windows. |
| WSetColor() | Sets or retrieves the color setting for the active window and the system. |
| WSetCursor() | Sets or retrieves the cursor shape of the active window. |
| WSetMove() | Toggles whether a window may be moved interactively. |
| WSetShadow() | Defines the shadow color for windows opened after WSetShadow() |
| WSetTitle() | Displays a title in the box surrounding a window. |
| WStep() | Sets the increments for horizontal and vertical window movement. |

---

#### Extended Text Mode functions group
All functions of this group cannot be used in XbpDialog windows. If you
use extended text mode functions and want your application
to run in GUI mode, your application window must be an
XbpCrt window.

Several CA-Tools III functions directly access the hardware via
interrupts or BIOS and are not supported in XbToolsIII. This applies to
keyboard input and print output which is managed by device drivers under
32-bit operating systems. Different video modes, like EGA 43 lines or VGA 50 lines, are
emulated using a VCrt object. The same is true for video pages used for
fast screen output under DOS. When your program calls functions like
GetPage() oder SetPage() it actually switches between VCrt objects, not
between video pages of your graphics adapter. So there is no considerable
gain in performance over normal screen output when using screen pages.

| Extended Text Mode |  |
|---|---|
| Function | Description |
| Cga40() | Switches the screen to 40 character CGA mode (color or monochrome). |
| Cga80() | Switches the screen to 80 character CGA mode (color or monochrome) |
| DSetType() | Retrieves the size of the Xbase++ event queue (SET TYPEAHEAD). |
| Ega43() | Switches the screen to 43 line EGA mode. |
| GetBoxGrow() | Retrieves the delay interval used for opening boxes. |
| GetCursor() | Retrieves the shape of the cursor. |
| GetKxlat() | Retrieves a current key translation. |
| GetKxtab() | Retrieves the entire keyboard translation table. |
| GetLines() | Retrieves the number of lines after which the LIST command will wait. |
| GetMode() | Retrieves the current screen mode as a function name. |
| GetPage() | Retrieves the number of the current screen page. |
| GetPxlat() | Retrieves the entire printer translation table. |
| GetScrMode() | Retrieves the current video mode. |
| GetTab() | Retrieves the current tab settings for screen output. |
| InkeyTrap() | Inkey() equivalent which evaluates SetKey() code blocks. |
| InputMode() | Determines active or last input mode. |
| KeyRead() | Retrieves the key codes that have been read from the event queue already. |
| KeySend() | Writes keycodes into the event queue. |
| MaxCol() | Returns MaxCol() of the current or the root window. |
| MaxPage() | Retrieves the maximum number of screen pages. |
| MaxRow() | Returns MaxRow() of the current or the root window. |
| Monochrome() | Switches the screen to monochrome mode. |
| PageCopy() | Copies a screen page into another one. |
| PrintError() | Retrieves error code for the last printout. |
| SetBell() | Sets frequency and duration for default warning tone - Chr(7) |
| SetBoxGrow() | Sets delay interval for WBox(). |
| SetCursor() | Retrieves or sets the cursor shape |
| SetKxlat() | Redefines or disables single keys. |
| SetKxtab() | Installs a keyboard translation table that was saved with GetKxtab(). |
| SetLines() | Sets the number of output lines after which the LIST command will wait. |
| SetPage() | Selects a screen page. |
| SetPxlat() | Defines a character translation for printer output. |
| SetScrMode() | Sets a new video mode. |
| SetTab() | Sets the tab width for screen output. |
| Vga28() | Switches the screen to 28 line VGA mode. |
| Vga50() | Switches the screen to 50 line VGA mode. |

---

#### Serial Port group
A serial port (COM port) is the only means for bidirectional exchange
of data between two workstations. Functions in the Serial Port group
allow access to COM ports for serial communication or manipulation of
devices connected to a COM port. The most important functions used to
establish a serial communication are Com_Open() (opens a COM port),
Com_Init() (sets transmission parameters), Com_Read() (reads data
from the input buffer), Com_Send() (writes data to the output buffer)
and Com_Close() (closes a COM port). These functions cover the basic
requirements for a program to send and receive data via a COM port. 
A subset of functions is provided for the specific requirements of
data exchange via modem. This includes detection of signals like
Data Carrier Detect (DCD) or Ready To Send (RTS) as well as functions
to ensure correct transmission of data like building a block for the
X-Modem protocol or calculating a Cyclic Redundancy Checksum (CRC).

Programmers coming from DOS must be aware of the fact that modern
operating systems handle COM ports differently than DOS. Therefore the
behavior of the XbToolsIII functions may slightly differ from the
behavior of their DOS (CA-Tools III) complements. CA-Tools III functions
directly manipulate the hardware while XbToolsIII functions communicate
with a device driver. This makes the XbToolsIII functions dependent on
the capabilities of the device driver installed. The information about
the most important signals like RTS, CTS, DSR, DTR, DCD and RI is correct
no matter what driver is installed. However, existing DOS applications
that rely on the contents of hardware registers like LSR, MSR or MCR might
have a problem if they are ported to a 32-bit operating system because the
return values of
functions Com_SMode(), Com_LSR(), Com_MSR() and Com_MCR() can differ.
Also, all CA-Tools III functions which directly access the hardware are
obsolete under 32-bit operating systems and are not supported in XbToolsIII.

It is important to initialize the COM ports with the same communication
parameters like baud rate, data bits, stop bits etc. and the baud rate
not set too high. It is a good practice to use a communication protocol
for data exchange, like the X-Modem protocol, so the receiving workstation
can detect when transmission starts, when it ends, how many data is
transmitted and it should acknowledge reception of data to the sending
workstation. This is especially important when your program uses a
separate thread to monitor a COM port for incoming data in the
background. On the receiving workstation you have no control
about the time when data arrives and you will not know whether data is
waiting unless you read the receive buffer with Com_Read().
All characters read are deleted from the receive buffer.
It is not possible to read the same data twice so you should always assign
the return value of Com_Read() to a variable for further processing.

**Windows note:** it is possible under Windows to detect incoming data
without retrieving them from the receive buffer. Function Com_Event() is
used for this purpose which is not available under OS/2.

**OS/2 note:** If you encounter problems under OS/2 when establishing a serial
communication between two workstations make sure to have the device
drivers properly installed (we can recommend Ray Gwinn's SIO/VSIO drivers for OS/2).

When your application program expects to receive data from another
workstation or from a device connected to a COM port you probably want
to have a thread running to wait for incoming data while your application
performs some other tasks. This is by far the most comfortable way to
receive data which you don't know when they will arrive. The background
thread looks every other second whether data arrived and 'sleeps' in
between. Once it receives data it continues to call Com_Read() until
the sender signals End of Transmission. The only problems to solve
in this scenario is how to get the received data into the main thread
and how to stop the background thread if this is required. The following
code fragment shows a solution:

```
    #define S_ACK   Chr(6)             // Acknowledge
    #define S_EOT   Chr(4)             // End of transmission

    PROCEDURE Main                     // Main thread
       LOCAL aInput, aQueue, oThread, i, imax

       PUBLIC lStopThread := .F.       // Global trigger for thread

       aQueue  := {}                   // Array to store received data
       oThread := Thread():new()
       oThread:setPriority( PRIORITY_ABOVENORMAL )
       oThread:start( "ReceiveData", aQueue )

       DO WHILE <condition>            // Execute foreground tasks
          <code for main application thread>

          IF ! Empty( aQueue )         // Thread received data
             lStopThread := .T.        // Tell thread to stop
             oThread:synchronize( 0 )  // Wait until thread stops
             aInput := aQueue          // Assign array reference
             aQueue := {}              // Create new array reference
             lStopThread := .F.        // Continue to receive data
             oThread:start( "ReceiveData", aQueue )

             imax := Len( aInput )     // Process received data
             FOR i:=1 TO imax          // main thread
                <do something with aInput[i]>
             NEXT
          ENDIF
       ENDDO
    RETURN

    PROCEDURE ReceiveData( aQueue )    // Procedure runs parallel
       LOCAL cData, cBuffer := ""      // to the main thread

       DO WHILE .NOT. lStopThread      // PUBLIC variable triggers loop
          cData := Com_Read( 2, 1 )    // Read one byte from COM port 2
          IF cData == S_ACK            // Transmission starts
             DO WHILE ! (cData := Com_Read( 2, 1 )) == S_EOT
                cBuffer += cData       // Read until End of Transmission
             ENDDO
             AAdd( aQueue, cBuffer )   // Add to array of main thread
             cBuffer := ""             // Clear buffer
          ELSE
             Sleep( 50 )               // No transmission, sleep 1/2 second
          ENDIF
       ENDDO

    RETURN
```
This code is a rough outline to demonstrate the basic program logic of a
background thread used to
monitor a COM port for incoming data. A PUBLIC variable, which is
visible in both threads, is used to trigger the execution of the
thread that runs the procedure ReceiveData(). A LOCAL array *aQueue*
is passed via the Thread:start() method to this procedure. It runs parallel
to the main thread and the array is used like a queue to collect incoming
data. Once the main thread has time to process received data it stops
the background thread by setting the PUBLIC variable to .T. and waits
until the background thread finishes. The array *aQueue* is then
assigned to another LOCAL variable of the main thread. After *aQueue* is
initialized again with an empty array the background thread continues to
receive data while the main thread processes received data.

One prerequisite for this program to work is a transfer protocol that
signals at least the start and the end of transmission. Refer to the
..\SAMPLES\COMLINK sample programs for a more sophisticated
transfer protocol.

| Serial Port Functions |  |
|---|---|
| Function | Description |
| *) only under Windows available |  |
| Com_Break() | Sets a BREAK state on the send line for a specified period of time. |
| Com_Close() | Closes the receive queue of a COM port. |
| Com_Count() | Returns the number of bytes in the receive queue. |
| Com_CRC() | Performs a Cyclic Redundancy Check for strings. |
| Com_CTS() | Returns Clear To Send status. |
| Com_DCD() | Returns Data Carrier Detect state. |
| Com_DSR() | Returns Data Set Ready state. |
| Com_DTR() | Sets or retrieves the Data Terminal Ready state. |
| Com_ErrChr() | Defines character for error replacement. |
| Com_Event() *) | Waits for an event or a character to arrive at a COM port |
| Com_Flush() | Flush receive queue of a COM port. |
| Com_Hard() | Toggles automatic hardware handshake. |
| Com_Init() | Initializes a COM port |
| Com_LSR() | Reads the Line Status Register. |
| Com_MCR() | Sets or retrieves the Modem Control Register. |
| Com_MSR() | Reads the Modem Status Register. |
| Com_Num() | Available number of RS-232 devices. |
| Com_Open() | Opens a COM port. |
| Com_Read() | Reads characters from the specified COM port. |
| Com_ReadMode() | Controls the Read Timeout processing characteristics of the device driver. |
| Com_Ring() | Retrieves modem Ring Indicator. |
| Com_RTS() | Sets or retrieves Request To Send status. |
| Com_SCount() | Retrieves the number of bytes stored in the transmit buffer. |
| Com_Send() | Writes data to the specified COM port |
| Com_SendMode() | Controls Write Timeout characteristics of the physical device driver. |
| Com_SFlush() | Flushes the transmit queue of a specific COM port. |
| Com_SMode() | Retrieves current state of sending (transmit status). |
| Com_Soft() | Toggles automatic software handshake (XON/XOFF). |
| Com_Soft_R() | Checks whether an XOFF signal was received. |
| Com_Soft_S() | Checks whether transmitter is about to send an XON signal. |
| XMoBlock() | Builds a block for the XModem protocol. |
| XMoCheck() | Checks whether the received block is a valid XModem block. |
| ZeroInsert() | Encodes a string according to CCITT specifications. |
| ZeroRemove() | Decodes a CCITT encoded string. |

---

#### String Functions group
The String Functions group contains an extensive number of functions
for various and complex string operations. This includes formatting of
strings for screen output, search and replace operations as well as
string conversion routines. Most of the functions work with strings on
the base of characters just like the Xbase++ functions At() or Stuff().

A special subset of functions treat strings on binary basis and allow
logical operations to be performed with strings, like CharAND() or CharXOR(). 
For example, assume two variables cChrA := "A" and cChrZ := "Z". Then logical
operations with both variables would result this:

```
                   cChrA   = A  Decimal =  65   Binary = 01000001
                   cChrZ   = Z  Decimal =  90   Binary = 01011010

   CharAND( cChrA, cChrZ ) = @  Decimal =  64   Binary = 01000000
   CharOR ( cChrA, cChrZ ) = [  Decimal =  91   Binary = 01011011
```
It is obvious that logical operations are actually performed on the bits
set in the numeric ASCII code of a character.

Searching strings and string comparison using wild card characters
is possible with Like(), CSetAtLike() and the At...() functions. Together
with the SET LEXICAL ON|OFF switch of Xbase++ you have enhanced flexibility
for "not exact but close to" search routines with strings.

For the analysis of strings an incremental tokenizer is available that is
especially useful for large strings. A string is first passed to TokenInit()
and then tokenized using the TokenNext() function. Nested calls to the
tokenizer are possible using SaveToken() and RestToken() to save and
restore the tokenizer environment. (Refer to the ..\SAMPLES\TOKEN
directory for comprehensive examples of the tokenizer).

| String Functions |  |
|---|---|
| Function | Description |
| AddASCII() | Adds a numeric value to the ASCII code of a specified character in a string. |
| AfterAtNum() | Substring right to the last occurrance of a search string found in a string. |
| ASCIISum() | Sums the ASCII codes of all characters in a string. |
| AscPos() | Determines the ASCII code of a specified character in a string. |
| AtAdjust() | Justifies a substring within a string. |
| AtNum() | Determines the position of a substring within a string (multiple occurrances) |
| AtRepl() | Searches a substring within a string and replaces it with another substring |
| AtToken() | Determines the position of the n-th token in a string. |
| BeforAtNum() | Substring left to the last occurrance of a search string found in a string. |
| Center() | Centers a string. |
| CharAdd() | Adds the ASCII codes of corresponding characters in two strings. |
| CharAND() | Binary ANDs the ASCII codes of corresponding characters in two strings. |
| CharEven() | Retrieves all characters at even positions in a string. |
| CharList() | Removes duplicate characters from a string. |
| CharMirr() | Reverses the order of characters in a string. |
| CharMix() | Mixes characters of two strings. |
| CharNoList() | Creates a string containing missing characters. |
| CharNOT() | Binary complements the ASCII codes of all characters in a string. |
| CharOdd() | Retrieves all characters at odd positions in a string. |
| CharOne() | Removes the specified duplicate characters from a string. |
| CharOnly() | Removes all but the specified characters from a string |
| CharOR() | Binary ORs the ASCII codes of corresponding characters in two strings. |
| CharPack() | Packs a string. |
| CharRela() | Determines whether two substrings in two strings have the same position. |
| CharRelRep() | Replaces characters if 2 substrings are found in 2 strings at the same position. |
| CharRem() | Removes specified characters from a string. |
| CharRepl() | Defines characters to replace specified characters in a string. |
| CharSort() | Sorts characters or substrings within a string. |
| CharSpread() | Formats a string for block paragraphs. |
| CharSwap() | Exchanges adjacent characters in a string. |
| CharUnpack() | Unpacks a string which was packed with CharPack(). |
| CharXOR() | Binary XORs the ASCII codes of corresponding characters in two strings. |
| CheckSum() | Calculates a checksum for strings. |
| CountLeft() | Counts a specified character at the beginning of a string. |
| CountRight() | Counts a specified character at the end of a string. |
| Crypt() | Encrypts/Decrypts a string. |
| CSetAtMuPa() | Sets Multiple Pass mode for At???() functions. |
| CSetRef() | Sets or retrieves the Pass by Reference setting for string functions. |
| Expand() | Inserts a character between adjacent characters in a string. |
| JustLeft() | Moves characters from the beginning to the end of a string. |
| JustRight() | Moves characters from the end to the beginning of a string. |
| Like() | Compares strings allowing *? wild cards. |
| LtoC() | Changes a logical value to a character. |
| MaxLine() | Determines the longest line in a (formatted) string. |
| NumAt() | Counts a substring in a string. |
| NumLine() | Determines the number of lines needed to output a string. |
| NumToken() | Counts tokens in a string. |
| PadLeft() | Fills a string on the left side. |
| PadRight() | Fills a string on the right side. |
| PosAlpha() | Retrieves the position of the first letter in a string. |
| PosChar() | Replaces a single character at a specified position in a string. |
| PosDel() | Removes characters at a specified position in a string. |
| PosDiff() | Determines the first position where two strings are different. |
| PosEqual() | Determines the first position where two strings are equal. |
| PosIns() | Inserts a single character at a specified position in a string. |
| PosLower() | Retrieves the position of the first lower case letter in a string. |
| PosRange() | Retrieves the position of the first character out of a range found in a string. |
| PosRepl() | Replaces characters in a string at a specified position. |
| PosUpper() | Retrieves the position of the first upper case letter in a string. |
| RangeRem() | Deletes all characters in a string out of a range of specified characters. |
| RangeRepl() | Replaces a range of characters with a specified character. |
| RemAll() | Removes a specified character from the left and the right side of a string. |
| RemLeft() | Removes a specified character from the left side of a string. |
| RemRight() | Removes a specified character from the right side of a string. |
| ReplAll() | Replaces specified characters at the left and the right side of a string. |
| ReplLeft() | Replaces specified characters at the left side of a string. |
| ReplRight() | Replaces specified characters at the right side of a string. |
| RestToken() | Restores the environment of the incremental tokenizer. |
| SaveToken() | Saves the environment of the tokenizer. |
| SetAtLike() | Sets the search mode for At???() functions |
| StrDiff() | Calculates the similarity of two strings (Levenshtein distance) |
| StrSwap() | Exchanges characters between two strings. |
| TabExpand() | Replaces a tab with a specified number of another character. |
| TabPack() | Replaces multiple occurrances of a character with a tab (= Chr(9)). |
| Token() | Retrieves the n-th token from a string. |
| TokenAt() | Retrieves the position of the token found with TokenNext(). |
| TokenEnd() | Checks whether tokens still can be found with TokenNext(). |
| TokenInit() | Prepares a string for the incremental tokenizer. |
| TokenLower() | Changes the first character of tokens to lower case. |
| TokenNext() | Retrieves the next token from a string. |
| TokenSep() | Retrieves the delimiter of a token. |
| TokenUpper() | Changes the first character of tokens to upper case. |
| ValPos() | Retrieves the numeric value of a character at a specified position in a string. |
| WordOne() | Removes multiple words (2 byte sequences) in a string. |
| WordOnly() | Removes all words (2 byte sequence) from a string not defined in a word list. |
| WordRepl() | Replaces words (2 byte sequences) in a string with a specified word. |
| WordSwap() | Swaps adjacent words (2 byte sequences) in a string. |
| WordToChar() | Replaces words (2 byte sequence) with characters (1 byte) |

---

#### Numbers and Bits group
Most of the functions of the Numbers and Bits group are useful for
numeric conversions or allow bitwise operations
on binary strings. It is possible to directly manipulate single bits of
a binary string or to convert bits set in an integer to a string
containing a series of "1" and "0".

Special purpose functions are included in this group which solve some
common programming problems, like creating random numbers or maintaining
counters.

| Numbers and Bits |  |
|---|---|
| Function | Description |
| BitToC() | Converts bits set in an integer to characters. |
| Celsius() | Converts degrees Fahrenheit to Celsius. |
| ClearBit() | Sets one or more bits of a number to 0. |
| CtoBit() | Converts a string to an integer |
| CtoF() | Converts an 8 byte string to a floating point number |
| CtoN() | Converts a string to an integer of the specified base. |
| Exponent() | Calculates the exponent of a floating point number (base 2). |
| Fahrenheit() | Converts degrees Celsius to Fahrenheit. |
| FtoC() | Converts a floating point number to an 8 byte string. |
| Infinity() | Returns the largest possible number (2**1023) |
| IntNeg() | Converts an unsigned integer to a signed integer. |
| IntPos() | Converts a signed integer to an unsigned integer. |
| IsBit() | Checks whether a bit is set at a specified position. |
| LtoN() | Converts a logic to a numeric value. |
| Mantissa() | Calculates the mantissa of a floating point number (base 2). |
| NtoC() | Converts an integer to a string of digits for a specified base. |
| NumAND() | Bitwise AND for a list of 16 bit integers. |
| NumCount() | Increments or sets the start value of the internal counter. |
| NumHigh() | Retrieves the high byte of a 16 bit integer. |
| NumLow() | Retrieves the low byte of a 16 bit integer. |
| NumMirr() | Mirrors 8 or 16 bits of a 16 bit integer. |
| NumNOT() | Bitwise NOT of a 16 bit integer. |
| NumOR() | Bitwise OR for a list of 16 bit integers. |
| NumRoL() | Left rotation of a 16 bit integer. |
| NumXOR() | Bitwise XOR of two 16 bit integers. |
| Rand() | Calculates random numbers between 0 and 1. |
| Random() | Calculates random numbers as 16 bit integers. |
| SetBit() | Sets one or more bits of an integer to 1. |

---

#### Video Functions group
All tasks of the Video Functions group are related to video modes and
text mode screen output as known under DOS. Therefore they are all
restricted to full screen sessions or XbtCrt windows and cannot be used
in a XbpDialog window. The subset of functions dealing with
fonts is even more restricted to applications running in full screen
sessions. These functions manipulate hardware fonts which is not possible
when a program runs in a XbpCrt window.

The display of a single character on the screen requires two bytes, the
character itself and a color attribute. Usually a string containing
color attributes is created with the SaveScreen() function. Characters
visible on screen are found at odd positions in a screen string 
and color attributes at even positions. Thus, the two string functions
CharOdd() and CharEven() are useful to extract text and color
information from a screen string. The function ScreenMix() can then
be used to mix text and color attributes and "assemble" a screen string
ready for display using RestScreen().

Direct manipulation of color attributes is possible as well as
manipulation of displayed characters. This allows you, for instance, to
color mark words in MemoEdit() or to change characters on the screen
without changing the colors. This kind of screen output neither
changes the cursor position nor does it affect the SetColor() setting.

| Video Functions |  |
|---|---|
| Function | Description |
| CharPix() | Determines the number of pixel rows used to display characters. |
| CharWin() | Replaces characters on the screen. |
| ClearEol() | Clears a row on the screen beginning at a specified position. |
| ClearSlow() | Clears the screen with delay (imploding effect). |
| ClearWin() | Clears (part of) the screen. |
| ClEol() | Clears a row on the screen in black beginning at a specified position. |
| ClWin() | Clears (part of) the screen in black. |
| ColorRepl() | Replaces color attributes. |
| ColorToN() | Converts a color string to a numeric color attribute. |
| ColorWin() | Replaces a color attribute in a specified area on the screen. |
| Enhanced() | Selects the enhanced color (2nd color) of SetColor(). |
| FileScreen() | Reads the contents of a screen from a file. |
| FontLoad() | Loads EGA or VGA fonts from a file. |
| FontReset() | Discards all loaded fonts and resets the font to system default. |
| FontRotate() | Mirrors or rotates characters of a font. |
| GetClearA() | Retrieves the default color attribute for clearing the screen. |
| GetClearB() | Retrieves the default character attribute for clearing the screen. |
| GetFont() | Copies the current font into a string. |
| GetScrStr() | Retrieves the screen string for hidden screen output. |
| InvertAttr() | Inverts the foreground and the background color of a color attribute. |
| InvertWin() | Inverts the foreground and the background color on the screen. |
| IsCga() | Checks whether a CGA graphics card can be emulated. |
| IsEGA() | Checks whether an EGA graphics card can be emulated. |
| IsHercules() | Checks whether a Hercules graphics card can be emulated. |
| IsMCGA() | Checks whether a MCGA graphics card can be emulated. |
| IsMono() | Checks whether a Monochrome graphics card can be emulated. |
| IsPGA() | Checks whether a PGA graphics card exists be emulated. |
| IsVGA() | Checks whether a VGA graphics card is installed. |
| MaxFont() | Determines the maximum number of font areas. |
| NtoColor() | Converts a numeric color attribute to a string. |
| NumCol() | Retrieves the maximum number of useable screen columns |
| NumColors() | Determines the number of available colors |
| RestCursor() | Restores position and shape of the screen cursor. |
| SaveCursor() | Saves the current cursor position and shape. |
| SayDown() | Outputs a string vertically downwards. |
| SayMoveIn() | Outputs a string on the screen using a "move in" effect. |
| SayScreen() | Displays a string on screen without changing existing color attributes. |
| SaySpread() | Outputs a string on the screen using a "spread" effect. |
| ScreenAttr() | Determines the color attribute at a specified position on the screen. |
| ScreenFile() | Writes the current contents of the screen to a file. |
| ScreenMark() | Searches strings on the screen and marks them with a color attribute. |
| ScreenMix() | Mixes a string of characters with a string of color attributes |
| ScreenSize() | Retrieves the size of the available screen |
| ScreenStr() | Retrieves the screen contents beginning at a specified position. |
| SetClearA() | Sets the default color attribute for clearing the screen. |
| SetClearB() | Sets the default character attribute for clearing the screen. |
| SetFont() | Activates a font that was saved to a string. |
| SetRC() | Sets the current cursor position and updates Row() and Col(). |
| SetScrStr() | Toggles hidden screen output. |
| Standard() | Selects the standard color (1st color) of SetColor(). |
| StrScreen() | Displays a screen string at the specified position. |
| UnSelected() | Selects the unselected color (5th color) of SetColor(). |
| UntextWin() | Replaces all characters on the screen except a range of characters. |
| VideoInit() | Resets the video mode. |
| VideoSetup() | Queries the video mode at program startup. |
| VideoType() | Retrieves information about video adapters. |

---

#### Disks and Drives group
Functions for Disks and Drives are useful when you need to get
information about available drives (hard disk or floppy drives),
directories and files. You can easily determine whether a floppy
drive is ready for write access or if there is enough storage
space left. Functions in this group handle runtime errors created by
the operating system when a drive is not ready or if a directory
does not exist.

The comfortable FileSeek() function allows you to process a group of files
matching a given file mask and/or file attributes. The initial call
to FileSeek() creates an internal buffer with information of all files
matching the search conditions and returns the first file name found.
Consecutive calls to the function return the next file name until the
last one is reached. The functions SaveFSeek() and RestFSeek() are
used for nested calls to save and restore the FileSeek() environment.
This allows you to recurse through subdirectories and process an entire
directory tree.

A special FileCopy() function is available to perform a fragmented
copying of files to several disks. If a file is too large to fit on
a single disk FileCopy() can be used in backup mode. It stops copying
when the disk is full. The user can then be asked to change the disk and
the program can continue copying by calling the FileCCont() function.

| Disks and Drives |  |
|---|---|
| Function | Description |
| DeleteFile() | Deletes a file and handles OS errors. |
| DirChange() | Changes the current directory. |
| DirMake() | Creates a subdirectory. |
| DirName() | Retrieves the current directory on the specified drive. |
| DirRemove() | Deletes a directory. |
| DiskChange() | Changes the current drive. |
| DiskCheck() | Calculates a checksum for disks. |
| DiskFree() | Determines the free storage capacity of a specified drive in bytes. |
| DiskName() | Determines the current drive. |
| DiskReady() | Checks whether a drive is ready. |
| DiskReadyW() | Checks whether a drive can be written to. |
| DiskTotal() | Determines the total storage capacity of a disk in bytes. |
| DiskType() | Determines the type of a disk or diskette. |
| DriveType() | Determines the type of a drive. |
| FileAppend() | Concatenates two files. |
| FileAttr() | Determines file attributes of one or more files. |
| FileCClose() | Closes the file opened in backup mode with FileCopy(). |
| FileCCont() | Continues file copying in backup mode of FileCopy(). |
| FileCDaTi() | Toggles between file date/time and system date/time for FileCopy(). |
| FileCheck() | Calculates a checksum for a file. |
| FileCOpen() | Checks whether the file opened in backup mode with FileCopy() is still open. |
| FileCopy() | Copies files normally or in backup mode. |
| FileDate() | Retrieves the date of a file. |
| FileDelete() | Deletes one or more files specified by a file mask and file attributes. |
| FileMove() | Moves a file to another directory. |
| FileSeek() | Seeks files specified by a file mask and file attribute |
| FileSize() | Determines the size of a file. |
| FileStr() | Reads a string from a file starting at a specified position. |
| FileTime() | Retrieves the time of a file. |
| FileValid() | Checks whether a string contains a valid filename |
| FloppyType() | Determines the type of a floppy drive. |
| GetShare() | Retrieves the sharing mode set with SetShare(). |
| NumDiskF() | Retrieves the number of floppy drives. |
| NumDiskH() | Retrieves the number of harddisk drives. |
| NumDiskL() | Retrieves the number of logical drives. |
| RenameFile() | Renames a file and handles errors. |
| RestFseek() | Restores a FileSeek() environment. |
| SaveFseek() | Saves the current FileSeek() environment to a string. |
| SetFattr() | Sets file attributes. |
| SetFcreate() | Sets the default file attribute(s) for creating files. |
| SetFDaTi() | Sets date and time of a file. |
| SetShare() | Sets the default sharing mode for files. |
| StrFile() | Writes a string to a file starting at a specified position. |
| TempFile() | Creates a temporary file with a unique filename. |
| TrueName() | Completes a path specification to include the root directory. |
| VolSerial() | Retrieves the serial number of a disk(ette). |
| Volume() | Sets the volume label of a disk(ette) |

---

#### Printer Functions group
Functions in this group are used for spooler management and sending
data to a printer. Before calling a printer function be sure to have
a printer object properly installed and configured on your desktop
(refer to your user manual for printer configuration). 
Without a correct configured printer object the XbToolsIII printer
functions are not guaranteed to perform their tasks correctly.

Unlike DOS, a modern operating system utilizes a spooler by default for
sending data to a printer. This has the advantage that an application
does not need to wait until a print job is finished. Once a print job
is created by an application the spooler takes responsibility for the
printout and the application program can continue with other tasks.
Although this is comfortable for a programmer it can lead to confusion
when testing the readiness of a printer with the PrintReady() function.
When a spooler is active this function returns .T. (true) even if the
physical printer is not ready. The spooler then signals its
readiness to receive data for a printer from the application program.
In this case it is the spooler's resposibility to check the
readiness of the physical printer and it prompts an error message if
the printer is not ready. This again is extremely advantageous for
programmers because they do not need to implement code for standard
printer errors.

With its PRINT utility program DOS supports only one spool queue and
so do the CA-Tools III printer functions. Since 32-bit operating
systems can handle more
queues at a time all XbToolsIII printer functions have an additional
parameter to specify the printer used to print. Unlike the CA-Tools III
function SpoolEntry() the XbTools implementation does not stop the spooler
and function SpoolActiv() does not resume a paused print job. To control
the spooler a new function SpoolControl() exists. It allows you to:

- delete a print job from the queue

- pause the print device

- continue a paused print job

- restart a print job

Functions SpoolAdd() and SpoolControl() give you maximum flexibility
for directing print jobs to a particular printer and let you take
full advantage of the comfortable spool device. Although Print..()
functions exist in XbToolsIII to send data to a printer they write
them to a spooler if one is active. So the function call
PrintSend(MemoRead(<fileName>)) actually behaves like a
SpoolAdd(<fileName>) except that SpoolAdd() sets the correct print
job title.

| Printer Functions |  |
|---|---|
| Function | Description |
| NumPrinter() | Retrieves the number of parallel ports (printer ports). |
| PrintFile() | Prints an ASCII file and optionally deletes high-bit (MSB). |
| PrintInit() | Initializes a printer. |
| PrintReady() | Checks whether a printer connected to the specified port is ready. |
| PrintScr() | Prints the contents of the screen. |
| PrintSend() | Sends a string or a single character to the printer. |
| PrintStat() | Determines the status of a parallel port. |
| SpoolActiv() | Checks whether a spooler is active for a specified port. |
| SpoolAdd() | Adds the contents of a file to the spooler queue. |
| SpoolControl() | Controls a spooler. |
| SpoolCount() | Determines the number of print jobs. |
| SpoolDel() | Deletes a specified print job from the queue. |
| SpoolEntry() | Retrieves a document name (filename) of a specified job in the print queue |
| SpoolFlush() | Deletes all print jobs from the queue. |

---

#### Date and Time Functions group
Functions of the Date and Time group deal with seconds, days, months,
quarters and years. You can determine the first or last day of a
given quarter of a year or calculate a day's number from its date.
All these functions are useful in solving common accounting problems
or for analysis of time based statistics.

| Date and Time Functions |  |
|---|---|
| Function | Description |
| AddMonth() | Adds a number of months to a date value. |
| BoM() | Determines the date of the first day in a month. |
| BoQ() | Determines the date for the begin of a quarter. |
| BoY() | Determines the date for the begin of a year. |
| CtoDoW() | Converts a week day to its corresponding number. |
| CtoMonth() | Converts a month name to its corresponding number. |
| DMY() | Creates a date string in the format "dd. Month yy" |
| DoY() | Calculates the number of a day in a year. |
| EoM() | Determines the date of the last day in a month. |
| EoQ() | Determines the date of the last day in a quarter. |
| EoY() | Determines the date for the end of a year. |
| IsLeap() | Checks whether a year is a leap year. |
| LastDayoM() | Determines the number of days in a month. |
| MDY() | Creates a date string in the format "Month dd, yy" |
| NtoCDoW() | Converts a numeric week day to a string (1 = Sunday) |
| NtoCMonth() | Converts a numeric month to a string (1 = January). |
| Quarter() | Determines the quarter a date belongs to. |
| SecToTime() | Converts seconds to a time string. |
| SetDate() | Sets the system date. |
| SetTime() | Sets the system time. |
| ShowTime() | Displays the system time continuously at the specified position on screen. |
| StoD() | StoD() is part of the Xbase++ runtime DLL. |
| TimeToSec() | Converts a time string to the number of seconds elapsed since midnight. |
| TimeValid() | Validates a time string. |
| WaitPeriod() | Allows time controlled loops. |
| Week() | Calculates the calendar week from a date. |
| WoM() | Calculates the week number in a month. |

---

#### Database Functions group
Functions in this group merely exist for compatibility reasons, so
existing CA-Clipper code can be compiled without a problem. The
database and field information returned by these functions can be
easily retrieved with the DbInfo() and FieldInfo() functions of
Xbase++.

| Database Functions |  |
|---|---|
| Function | Description |
| DbfDskSize() | Determines the size of a DBF file on disk that is opened in a workarea. |
| DbfSize() | Determines the size of a DBF file in memory that is opened in a workarea. |
| FieldDeci() | Determines the number of decimal places of a database field. |
| FieldNum() | Determines the ordinal position of a field in a database. |
| FieldSize() | Determines the length of a database field. |
| FieldType() | Determines the type of a database field. |
| IsDbt() | Determines whether a memo field exists in a database file. |

---

#### Settings and Status group
Most of the Settings and Status functions are functional equivalents of
SET commands used to define system settings. This allows settings to be
queried or set from within a codeblock and is an alternative to the
Set() function in conjunction with a #define constant from SET.CH.

| Settings and Status |  |
|---|---|
| Function | Description |
| Cset????() | Sets or retrieves any ON \| OFF setting |
| CsetAll() | Sets or retrieves all ON \| OFF settings. |
| CsetDate() | Determines the current date format. |
| CsetDeci() | Retrieves the current setting of SET DECIMALS TO. |
| CsetDefa() | Retrieves the current setting of SET DEFAULT TO. |
| CsetKey() | Retrieves the current setting of SET KEY TO. |
| CsetLDel() | Retrieves the left delimiter of SET DELIMITERS TO |
| CsetMarg() | Retrieves the current setting of SET MARGIN TO. |
| CsetPath() | Retrieves the current setting of SET PATH TO. |
| CsetRDel() | Retrieves the right delimiter of SET DELIMITERS TO. |
| CsetRdOnly() | Sets or retrieves the current setting of the READONLY option for USE |
| CsetSafety() | Sets or retrieves the safety switch used for XbToolsIII file operations. |
| IsDebug() | Checks whether an application is controlled by the Xbase++ debugger. |
| NumFKey() | Retrieves the number of function keys. |

---

#### System Info Functions group
Useful information about a program's system environment is retrieved by
functions of this group. You can query the command line parameters
at any time in your application, get the full qualified file name of
the EXE, or determine the entire system variables set in the CONFIG.SYS
file (Note that LIBPATH is not an environment setting).

The functions NumFiles(), FilesFree() and FilesMax() used to
determine file handle limitations within DOS CA-Tools III exist for
compatibility reasons. The maximum number of files that can be open at
a time is limited by the operating system. Return values of FilesFree() and
FilesMax() may vary when the requirements for file handles are adjusted
by Xbase++.

| System Info Functions |  |
|---|---|
| Function | Description |
| DosParam() | Retrieves the command line parameters passed to an application. |
| EnvParam() | Retrieves all environment definitions. |
| ExeName() | Retrieves the filename of the Xbase++ application. |
| FilesFree() | Determines how many files still can be opened. |
| FilesMax() | Determines the maximum number of files that can be open at a time. |
| GetCountry() | Retrieves the country code set in CONFIG.SYS |
| IsAnsi() | Checks whether an ANSI driver is installed. |
| IsAT() | Checks whether the program runs on an AT computer. |
| IsMath() | Checks whether a math co-processor is available |
| MemSize() | Determines conventional or extended memory. |
| NumFiles() | Determines the max. number of files opened at a time by different processes. |
| OsVer() | Retrieves the version number of the operating system |
| PcType() | Determines the computer type. |
| SsetVerify() | Sets or retrieves the OS/2 VERIFY setting. |

---

#### Miscellaneous Functions group
In this group functions with a quite specific purpose are listed.
With KbdStat(), for instance, you can determine whether or not a Ctrl,
Alt, or Shift key is pressed at the moment, or you can retrieve the 
keyboard scan code for the last key pressed. However, the latter is
not recommended to be used. Instead, only the Xbase++ function
AppEvent() should be used to retrieve keyboard events from the event
queue.

| Miscellaneous Functions |  |
|---|---|
| Function | Description |
| AlloFree() | Determines free memory. |
| Blank() | Creates an empty value for data types A,C,D,L,M,N |
| Complement() | Creates the complement for values of data type C, D, L, M, N |
| DataType() | Determines the data type of a value or an expression as a numeric value. |
| GetTic() | Retrieves the number of timer ticks. |
| KbdStat() | Determines the state of special keys like Shift, Ctrl or Alt |
| KbdType() | Determines the keyboard type. |
| MilliSec() | Defines a delay in units of 1/1000 of a second. |
| Nul() | Converts any value or expression to a null string (""). |
| ScanKey() | Waits for a key press and returns the keyboard scan code. |
| SetTic() | Defines whether to start or to stop monitoring timer ticks. |
| Sound() | Creates one or more tones of specified frequency and duration. |
| ToolVer() | Retrieves the version number of XbToolsIII |
| XtoC() | Converts values of datatype C, D, L, M, N to a string. |

---

#### Mathematical Functions group
The Mathematical Functions group consists mainly of financial functions
(to calculate future and present values or interest rates for loans) and
trigonometric functions. Both types of functions require iterations
to compute a result. Especially the trigonometric functions
imply an increasing amount of calculations the more precise the result
should be. For this reason the precision for trigonometric functions
can be adjusted to a given task in order to gain maximum computing speed.

| Mathematical Functions |  |
|---|---|
| Function | Description |
| Acos() | Calculates the arc cosine. |
| Asin() | Calculates the arc sine. |
| Atan() | Calculates the arc tangent. |
| Atn2() | Calculates the radiant of an angle from sine and cosine. |
| Ceiling() | Rounds a number to the next larger integer. |
| Cos() | Calculates the cosine for an angle. |
| Cot() | Calculates the cotangent. |
| DtoR() | Converts an angle from degrees to radiant. |
| Fact() | Calculates the factorial of a number. |
| Floor() | Rounds a number to the next smaller integer. |
| Fv() | Calculates a Future Value. |
| GetPrec() | Retrieves computing precision for trigonometric functions. |
| Log10() | Calculates the base 10 logarithm. |
| Payment() | Calculates a periodical payment for loans. |
| Periods() | Calculates the number of payments for a loan at fixed interest rate and payments |
| Pi() | Returns Pi at maximum precision. |
| Pv() | Calculates the Present value of a loan at fixed interest rate. |
| Rate() | Calculates the interest rate for a loan. |
| RtoD() | Converts angles from radiant to degrees. |
| SetPrec() | Defines computing precision for trigonometric functions. |
| Sign() | Determines the sign of a number as a numeric value. |
| Sin() | Calculates the sine. |
| Tan() | Calculates the tangent. |

---

#### Get System group
This group contains some utility functions for Get entry fields useful
especially when a programmer prefers the @...GET command for programming
Get entry screens.

| Get System |  |
|---|---|
| Function | Description |
| CountGets() | Determines the number of Gets in the current Getlist array. |
| CurrentGet() | Determines the position of the current Get in the Getlist array. |
| GetFldCol() | Retrieves the screen column position of a Get. |
| GetFldRow() | Retrieves the screen row position of a Get. |
| GetFldVar() | Retrieves the name of a Get variable. |
| GetInput() | Simple Get input routine for strings. |
| GetSecret() | Simplified hidden Get input routine for strings. |
| RestGets() | Restores a previously saved Getlist array. |
| RestSetkey() | Restores SetKey()s and associated code blocks. |
| SaveGets() | Saves current Getlist array for nested gets. |
| SaveSetkey() | Saves SetKey()s and associated code blocks. |

---

#### Low level Bindery functions group
The bindery is a small database resident on each Novell NetWare file
server. It contains vital information about users, groups, queues
other servers etc. and is composed of what is called Bindery Objects.
A bindery object (object for short) is identified by its name and type,
it has properties associated with it and each property can have either
a single value (property item) or multiple values (property set). Values
of properties could be strings, like the PASSWORD property, or again could
be objects. For instance, the GROUPS_I'M_IN property set is a list of
objects of the GROUP type a user belongs to (don't confuse the term
object with what is known from object oriented programming. Even you
are an object in the bindery when you log in to a NetWare file server).
As a conclusion, the bindery contains all information to maintain and
run a network.

Low level Bindery Functions provide access to the bindery and allow to
retrieve or change almost any information stored in the bindery. However,
an appropriate security is necessary for most of the functions to work.
If a function call fails make sure to have the required security set.

**Note:** The function NnetBinClose() allows to close the bindery. Use
this function with extreme care. The bindery is vital for NetWare and
should be closed only for backup purposes.

| Low level Bindery |  |
|---|---|
| Function | Description |
| NnetAddSet() | Adds a bindery object to a property set. |
| NnetBinAcc() | Determines the user access level to the bindery. |
| NnetBinCl() | Closes the bindery. |
| NnetBinOp() | Opens the bindery after it has been closed with NnetBinCl(). |
| NnetCrtObj() | Creates a new bindery object. |
| NnetCrtPrp() | Creates a new property to be associated with a bindery object. |
| NnetDelObj() | Deletes a bindery object and all associated properties. |
| NnetDelPrp() | Deletes a property from a bindery object. |
| NnetDelSet() | Deletes a bindery object from a property set. |
| NnetInSet() | Checks whether a bindery object is a member of a property set. |
| NnetNumMem() | Determines the number of members in a property set. |
| NnetObjId() | Retrieves the numeric ID of a bindery object from object name and type. |
| NnetObjNam() | Retrieves the name of a bindery object from its ID. |
| NnetObjSec() | Changes the security of a bindery object. |
| NnetObjTyp() | Retrieves the type of a bindery object from its ID. |
| NnetPrpSec() | Changes the security of a property. |
| NnetRdItm() | Reads a 128-byte value segment from a property item. |
| NnetRdSet() | Reads a property set. |
| NnetRenObj() | Changes the name of a bindery object. |
| NnetScnBin() | Scans the bindery for objects. |
| NnetScnPrp() | Scans a particular bindery object for associated properties. |
| NnetWritItm() | Changes a value segment of a property item. |

---

#### User and Group Administration group
Some of the most common tasks in network maintenance is user and group
administration. This could be achieved with the low level bindery
functions but is more comfortably programmed with functions of
this group. Just call NnetCrtUsr() or NnetCrtGrp() to create a new
user or a new user group, or call NnetLgUser() to know who is currently
logged in to the file server. So, functions of this group are convenient
for the daily work in network administration.

| User and Group Administration |  |
|---|---|
| Function | Description |
| NnetAccDis() | Retrieves or changes the Disabled status of a user account. |
| NnetAddGrp() | Adds one or more users to an existing user group. |
| NnetAExpD() | Retrieves or changes the expiry date of a user account. |
| NnetCoPriv() | Checks whether a user has server console privileges. |
| NnetCPass() | Changes the password of a bindery object. |
| NnetCrtGrp() | Creates a new user group. |
| NnetCrtUsr() | Creates a new user. |
| NnetGroups() | Retrieves names of existing user groups. |
| NnetGrpMem() | Checks whether a user is member of a particular user group. |
| NnetInGrps() | Determines all user groups a user is member of. |
| NnetLgUser() | Determines all users currently logged in to the server. |
| NnetMaxCon() | Retrieves or changes the maximum number of connections for one user. |
| NnetOCNums() | Retrieves the workstation numbers of open connections for one user. |
| NnetPExpD() | Retrieves or changes the expiry date of a user password. |
| NnetPExpI() | Retrieves or changes the expiry interval of a user password in days. |
| NnetPwGrce() | Retrieves or changes the number of grace logins. |
| NnetPwLen() | Retrieves or changes the minimum length for passwords. |
| NnetRemGrp() | Removes one or more users from a user group. |
| NnetSprvsr() | Checks whether a user has supervisory rights. |
| NnetUserId() | Determines the user ID from user name. |
| NnetUsers() | Retrieves user names which are defined on a file server. |
| NnetUsInGr() | Determines all users of a particular user group. |
| NnetVPass() | Verifys a password for a bindery object. |

---

#### Connection Services group
The Connection Services group contains functions which are required
for connecting/disconnecting a client workstation to/from a file server.
A connection is created as a 'real login' using NnetLogin() or as a
logical connection with NnetAttach(). Once a connection is established
various functions can be used to retrieve information about the
connection and the available file servers in the network.

| Connection Services |  |
|---|---|
| Function | Description |
| NnetAdr() | Determines the internet address of a user. |
| NnetAttach() | Creates a logical connection between work station and file server. |
| NnetCCnSrv() | Counts the number of connected file servers. |
| NnetClrCon() | Releases an existing connection number. |
| NnetCVsSrv() | Determines the number of visible file servers in a network. |
| NnetDisLog() | Disables a file server for log in. |
| NnetEnLog() | Enables the file server for log in after calling NnetDisLog(). |
| NnetFSLst() | Retrieves names of visible file servers. |
| NnetInUse() | Determines the number of connected workstations. |
| NnetLogged() | Checks whether a workstation is connected to the file server with LOGIN. |
| NnetLogin() | Logs a user in to a file server. |
| NnetLogout() | Logs a user out of a file server. |
| NnetName() | Determines a user name from an internet address. |
| NnetSetSrv() | Defines a server as the preferred one. |
| NnetSlist() | Determines all connected (attached) file servers. |
| NnetSname() | Returns the name of the default file server. |
| NnetStaId() | Determines the ID of a workstation (ID of the network board) |
| NnetStaNum() | Determines the workstation number on the preferred file server. |
| NnetWhoAmI() | Determines the LOGIN name of a workstation. |

---

#### Capture Processes group
Capture processes are used for network printing when several client
workstations share the same printer(s) connected to a file server.
After a capture process is initiated with NnetCapBeg(), the output device
is defined at the client workstation, for example with SET PRINTER TO LPT1.
The capturing intercepts all data sent to the local printer port and
redirects it to the file server where it is stored in a capture file.
A call to NnetCapEnd() terminates the capturing and the capture file is
sent to the network printer via the NetWare queue management system.
Note that a particular print queue can be specified using the NnetSetQ()
function if capturing should be processed in a print queue other than
the default one (see Print Queue functions).

| Capture Processes |  |
|---|---|
| Function | Description |
| NnetBanner() | Retrieves or changes the current banner name. |
| NnetCapAct() | Checks whether capture mode is active for a particular LPT port. |
| NnetCapBeg() | Begins capturing for a particular LPT port. |
| NnetCapCan() | Cancels capturing and aborts the current print job. |
| NnetCapEnd() | Ends capturing for a particular LPT port. |
| NnetCapFlu() | Closes the current print job and flushes it to the printer. |
| NnetCapSsf() | Sets specific capture flags for a particular LPT port. |

---

#### Drive Administration group
Functions of the Drive Administration group allow to map paths to
logical drives both permanently and temporarily. Path mappings can
be set or released so an Xbase++ application can define its own
network environment.

| Drive Administration Functions |  |
|---|---|
| Function | Description |
| NnetMap() | Sets or releases drive mappings. |
| NnetMapInf() | Retrieves the path a drive is being mapped to. |
| NnetMapMod() | Determines the mapping mode for a drive. |
| NnetNxtFre() | Determines the next unused drive letter. |

---

#### Server Administration group
Maintenance of directories and files which reside on a file server volume
is possible with Server Administration functions. You can create or
remove directories on a server volume, copy files between volumes or
get information about entire subdirectories. If a user has supervisory
rights it is also possible to define Trustee rights on directory or
file level.

| Server Administration Functions |  |
|---|---|
| Function | Description |
| NnetCopy() | Copies files within file server volumes. |
| NnetDirFre() | Determines the number of free directory entries on a server volume. |
| NnetDirMax() | Determines the maximum number of directory entries on a server volume. |
| NnetDirs() | Retrieves subdirectory information. |
| NnetDskUse() | Determines the storage space used on a server volume by a particular user. |
| NnetExtAtt() | Retrieves or sets Novell specific extended file attributes. |
| NnetFiles() | Retrieves file information of a particular directory. |
| NnetMaxRgh() | Retrieves or changes maximum (2.x) or inherited (3.x) rights for a user. |
| NnetMkdir() | Creates a directory on a server volume. |
| NnetPurge() | Removes files marked for deletion from a server volume. |
| NnetRenDir() | Renames a subdirectory on a server volume. |
| NnetRghMsk() | Returns a rights mask depending on the NetWare version. |
| NnetRights() | Retrieves access rights to a directory on a server volume. |
| NnetRmDir() | Removes a directory from a server volume. |
| NnetSalLst() | Determines all files marked for deletion which can be recovered (3.x) |
| NnetSalvag() | Recovers files marked for deletion. |
| NnetTrsLst() | Retrieves Trustee directories and files. |
| NnetTrust() | Defines or voids Trustee rights. |
| NnetUsrFre() | Determines the storage space available for a particular user. |
| NnetVolFre() | Determines the free storage space on a server volume. |
| NnetVolMax() | Determines the maximum storage space on a server volume. |
| NnetVolNam() | Determines the name of a server volume. |
| NnetVolNum() | Determines the largest available server volume number. |

---

#### Print Queue group
Print Queue functions allow access to the Novell print queue management
system which gives maximum control for shared printing in a network.
A print queue itself is a bindery object which has properties holding
information about the queue operators, queue users, queue servers as
well as print jobs in the queue. Each of these properties can be created
or specified, modified or deleted using Print Queue functions.

A print queue is first created with the NnetCrtQ() function, then queue
operators, users and print server must be specified with NnetAddQOp(),
NnetAddQUs() and NnetAddQSv().
A queue operator is a user with special rights, like changing the status
of a queue and prioritize or reorder jobs, whereas only queue users may
place jobs in the print queue. The function NnetSetQ() then defines the
new print queue as the one to process capture files (see Capture
Processes). Once a capture file is placed in a print queue numerous
functions can be used to retrieve (or change) job related information.

| Print Queue Functions |  |
|---|---|
| Function | Description |
| NnetAddQOp() | Defines one or more users as operators for a particular print queue. |
| NnetAddQSv() | Defines one or more print servers to service a particular print queue. |
| NnetAddQUs() | Defines one or more users as new queue users of a particular print queue. |
| NnetCapJob() | Retrieves the job number of the last opened capture process. |
| NnetCrtQ() | Creates a new print queue. |
| NnetDelQ() | Deletes a print queue. |
| NnetJBan() | Retrieves or sets whether or not a banner page gets printed. |
| NnetJBFile() | Retrieves or sets the file name that gets printed on the banner page. |
| NnetJBName() | Retrieves or sets the job owner name that gets printed on the banner page. |
| NnetJCnt() | Returns the number of jobs waiting in a particular print queue. |
| NnetJCopy() | Retrieves or sets the number of copies for a particular print job. |
| NnetJCpl() | Retrieves or sets the number of characters per line for a print job. |
| NnetJDel() | Deletes a print job from a particular print queue. |
| NnetJDesc() | Retrieves or sets the job description that gets printed on the banner page. |
| NnetJEDate() | Retrieves the entry date of a print job. |
| NnetJETime() | Retrieves the entry time of a print job. |
| NnetJFile() | Retrieves the name of a job file. |
| NnetJFlags() | Retrieves or sets job control flags. |
| NnetJForm() | Retrieves or sets a form name for a print job. |
| NnetJList() | Retrieves a string with binary numbers of jobs waiting in the queue. |
| NnetJLpp() | Retrieves the number of lines per page for a print job. |
| NnetJOwner() | Retrieves the login name of a print job owner. |
| NnetJPoint() | Determines whether to process a job when capturing aborts. |
| NnetJPos() | Retrieves or changes the position of a job in a queue. |
| NnetJSDate() | Retrieves or sets the start date for a job. |
| NnetJSize() | Retrieves the size of a job file in bytes. |
| NnetJSrv() | Retrieves or sets the current print server. |
| NnetJSTime() | Retrieves or sets the start time for a job. |
| NnetJSupFF() | Retrieves or sets whether or not a form feed occurs at the end of a job. |
| NnetJTabs() | Retrieves or sets the tab width for a print job. |
| NnetJTxt() | Determines whether a job is printed as text or binary information. |
| NnetJWork() | Checks whether a print job is currently being printed. |
| NnetNQSrvs() | Determines the number of print servers which service a print queue. |
| NnetQDir() | Retrieves the directory of a print queue on a server volume. |
| NnetQOps() | Retrieves the names of queue operators |
| NnetQSrvs() | Determines the names of print servers which service a print queue. |
| NnetQStat() | Retrieves or changes the queue status. |
| NnetQUsers() | Determines names of queue users. |
| NnetRemQOp() | Removes one or more queue operators. |
| NnetRemQSv() | Removes one ore more print queue servers. |
| NnetRemQUs() | Removes one or more print queue users. |
| NnetSetQ() | Defines the print queue for capture mode. |

---

#### Print Job Configuration group
With its utility program PRINTCON.EXE Novell NetWare allows to configure
standard print jobs. Configuration data is stored in the PRINTCON.DAT
database file and is retrieved when selecting a default print job
configuration to be used for capture processes.

The PRINTCON.DAT file can be accessed using functions of the
Print Job Configuration group. This means, print job configuration
records can be added, edited or deleted from the file, and can be
selected as the default job configuration.

| Print Job Configuration Functions |  |
|---|---|
| Function | Description |
| NnetPjAdd() | Creates a new print job configuration record in PRINTCON.DAT |
| NnetPjBan() | Configures whether or not a banner page gets printed. |
| NnetPjBNam() | Configures the file name that gets printed on the banner page. |
| NnetPjCap() | Configures the Auto End Capture mode. |
| NnetPjCapF() | Begins capturing using capture flags from a job configuration record. |
| NnetPjCnt() | Determines the number of print job configuration records in PRINTCON.DAT |
| NnetPjCopy() | Configures the number of copies for a print job record. |
| NnetPjCrt() | Creates an empty print job configuration file (= PRINTCON.DAT) |
| NnetPjDef() | Retrieves or sets the default job configuration record. |
| NnetPjDel() | Deletes a job configuration record from PRINTCON.DAT |
| NnetPjDev() | Configures the device name for a print job record. |
| NnetPjForm() | Configures the form name for a print job configuration record. |
| NnetPjFSrv() | Configures the file server name for a print job record. |
| NnetPjList() | Retrieves the names of print job configuration records for a user. |
| NnetPjLpt() | Configures the local LPT port for a print job configuration record. |
| NnetPjMode() | Configures the device mode for a print job configuration record. |
| NnetPjNoty() | Configures the notification mode for a print job configuration record. |
| NnetPjPSrv() | Configures the print server name for a print job record. |
| NnetPjQ() | Configures the print queue name for a print job record. |
| NnetPjSupf() | Configures whether or not a form feed is issued at the end of a job. |
| NnetPjTabs() | Configures the tab width for a print job configuration record. |
| NnetPjTxt() | Configures text or binary mode for a print job record. |
| NnetPjUsr() | Configures the job owner name that gets printed on the banner page. |
| NnetPjWait() | Configures the time out for a print job configuration record. |

---

#### Print Server group
A print job sent from a client workstation is stored temporarily in a
print queue on the file server before it actually gets printed. It is
then the print server's responsibility to take print jobs out of a print
queue and send them on to a physical printer when this is ready to print.
Functions of the Print Server group are used to access a print server
and to retrieve information about it. This includes information about
the current job being printed as well as status information about a
printer serviced by the print server. Also, bindery objects can be
defined (normally users) to receive notification messages from the
print server when a job is done or if the printer is out of paper.

| Print Server Functions |  |
|---|---|
| Function | Description |
| NnetPsAcc() | Determines access rights to a print server. |
| NnetPsAddQ() | Assigns a printer serviced by a print server to a queue. |
| NnetPsAJob() | Tells a print server to abort the currently printed job. |
| NnetPsAno() | Assigns a bindery object to a print server for notifications. |
| NnetPsArp() | Determines available remote printers. |
| NnetPsCanD() | Cancels Print Server Down request. |
| NnetPsChgQ() | Changes priority of a print queue . |
| NnetPsCno() | Changes notification intervals for a print server. |
| NnetPsDelQ() | Removes a printer serviced by a print server from a queue. |
| NnetPsDno() | Deletes a bindery object from a print server notify list. |
| NnetPsDown() | Issues Print Server Down request. |
| NnetPsErr() | Determines the error code of the last print server operation. |
| NnetPsFF() | Sends a Form Feed to a printer serviced by a print server. |
| NnetPsJByt() | Determines the number of bytes already printed for the current job. |
| NnetPsJDsc() | Retrieves the description of the current job. |
| NnetPsJFrm() | Retrieves the form number of the current job. |
| NnetPsJFs() | Retrieves the file server's name of the current job. |
| NnetPsJNo() | Retrieves the unique job number of the current job. |
| NnetPsJPco() | Retrieves the number of printed copies of the current job. |
| NnetPsJQ() | Retrieves the name of the print queue of the current job. |
| NnetPsJSiz() | Retrieves the size of the current job in bytes. |
| NnetPsJTco() | Retrieves the number of total copies for the current job. |
| NnetPsJTxt() | Checks whether the current job contains text or binary information. |
| NnetPsLIn() | Logs a print server in to a file server. |
| NnetPsLOut() | Logs out a print server from a file server. |
| NnetPsMToF() | Marks the Top of Form on a printer serviced by a print server. |
| NnetPsNMod() | Retrieves the number of print queue service modes. |
| NnetPsNotL() | Retrieves information about notify objects assigned to a print server. |
| NnetPsnPrn() | Retrieves the number of printers serviced by a print server. |
| NnetPsPFrm() | Retrieves or sets a form for a printer serviced by a print server. |
| NnetPsPJob() | Checks whether a printer currently is printing a job. |
| NnetPsPMod() | Retrieves or changes the print queue service mode for a printer. |
| NnetPsPNam() | Retrieves the name of a printer from its number. |
| NnetPsProb() | Identifies problems with a printer serviced by a print server. |
| NnetPsPSQ() | Retrieves a list of printers servicing a queue. |
| NnetPsPSta() | Retrieves status information about a printer serviced by a print server. |
| NnetPsQL() | Retrieves information about queues serviced by a printer. |
| NnetPsRRP() | Requests remote printer. |
| NnetPsSRM() | Sets the remote printer mode. |
| NnetPsSrvL() | Retrieves a list of file servers a print server is logged in to. |
| NnetPsStat() | Retrieves status of a print server. |
| NnetPStart() | Starts a printer after it has been stopped using NnetPStop(). |
| NnetPStop() | Stops a printer serviced by a print server. |
| NnetPsType() | Determines the type of a print server. |
| NnetPsVer() | Determines the version of a print server. |

---

#### Semaphores group
A semaphore can be viewed as a numeric variable visible to all client
stations connected to a file server. An application running on a
client workstation can open, examine, wait for (=decrement), 
signal (=increment) and close a semaphore. Thus, semaphores are useful
when applications simultaneously access resources located on a
file server and the application must be able to detect whether or not
the same resource is used by another client workstation. This allows,
for instance, to limit the number of users running an application at the
same time to a fixed amount.

As with files opened with FOpen(), a semaphore is opened passing a
name to the NnetSemOpn() function which returns a numeric handle to the
semaphore. When the application wants to access a semaphore protected
resource, it calls NnetSemWai(), does the desired operations with that
resource and calls NnetSemSgn() to signal to other client stations that
the resource is no longer in use. When the semaphore is no longer
required it is closed by calling NnetSemClo().

| Semaphores |  |
|---|---|
| Function | Description |
| NnetSemClo() | Closes a semaphore. |
| NnetSemOpC() | Retrieves the number of workstations which have opened a semaphore. |
| NnetSemOpn() | Opens a semaphore and initializes it. |
| NnetSemSgn() | Signals a semaphore (Increments a semaphore value). |
| NnetSemVal() | Retrieves the current semaphore value. |
| NnetSemWai() | Waits for a semaphore to become available (decrements semaphore value) |

---

#### Novell TTS group
There are seven functions available in XbToolsIII that let you take
advantage of NetWare's Transaction Tracking System (TTS). With its TTS,
NetWare guarantees a set of data writes to be entirely written to a
database or to be voided once a transaction fails to complete,
thus leaving a database in its pre-transactional state. All files that
are to be monitored by the TTS must be marked as transactional. Use
the FILER.EXE utility or function NnetExtAtt() to set the EXA_TTS
extended file attribute for all files participating in TTS. This
includes database (DBF), memo (DBT) and index (NTX) files.

**Note**

When you intend to use the TTS we strongly recommend you to disable
NetWare's implicit transactions, otherwise your application might
loose control over the start and the end of transactions. Type
SETTTS 255 255 on the command line of a logged in client workstation
to disable implicit transactions.
Also, you must design your application to fit into NetWare's TTS. This
means, your application must be aware of the fact that a physical
lock is set by NetWare on a changed database record.

As a general rule, NetWare's TTS locks a record physically and Xbase++
locks a record logically. Do not confuse logical and physical locks when
using TTS functions. For shared access to a database you must lock
a record logically (function Rlock() or DbRlock()) before Xbase++ allows
you to change a record. When the database participates in NetWare's TTS
(function NnetTTSBeg()) a changed record becomes
unreadable to other workstations until the transaction is complete
(function NnetTTSEnd()). The reason for this is that NetWare sets a
physical lock on a changed record. Any access to a
record that is part of a transaction and is physically locked results in
a runtime error in your Xbase++ application on all workstations other than
the one that initiates the transaction. As a consequence, even when you
read a database field you must protect your application against runtime
errors using a BEGIN SEQUENCE... RECOVER... END structure or you should
use semaphores before you start a transaction (refer to the TRANSACT.PRG
sample program found in ..\SAMPLES\NETWARE)

| Novell TTS Functions |  |
|---|---|
| Function | Description |
| NnetDisTTS() | Disables the Transaction Tracking System (TTS) |
| NnetEnTTS() | Enables the Transaction Tracking System (TTS) |
| NnetIsTTS() | Checks whether the Transaction Tracking System is available and/or active. |
| NnetTTSAb() | Aborts the current transaction. |
| NnetTTSBeg() | Begins a transaction. |
| NnetTTSEnd() | Ends a transaction. |
| NnetTTSSta() | Determines the status of a transaction when it is finished. |

---

#### Miscellaneous Network Functions group
This group contains a variety of functions to retrieve information about
the file server and its environment. The two functions HexToStr() and
StrToHex() are no network functions but used for converting strings
from binary to hexadecimal format. This is useful, for instance, to
decode the internet address of a workstation as returned by the
function NnetAdr().

| Miscellaneous Network Functions |  |
|---|---|
| Function | Description |
| HexToStr() | Converts a string coding a hex number to a string in binary format. |
| NnetDown() | Shuts the file server down. |
| NnetError() | Returns the Novell error code of the last function executed. |
| NnetInfo() | Retrieves information about the current network software. |
| NnetSDate() | Retrieves the system date of the file server. |
| NnetSerNo() | Retrieves the NetWare serial number. |
| NnetSftLvl() | Retrieves the System Fault Tolerance level of the default file server. |
| NnetSTime() | Retrieves the system time of the file server. |
| NnetVer() | Retrieves the NetWare version number for a mapped drive. |
| NnetWork() | Checks whether a Novell network is active. |
| StrToHex() | Converts a binary string to a string of hex numbers. |

---

#### Point to Point Communication group
Functions in this group are used to establish direct communication between
client workstations in a network using NetBIOS datagram or session services.
Datagrams provide a simple transmission service with powerful broadcast
capabilities. They can be sent to a named entity like a single workstation,
a group of stations or to all users in a network. However, they are not
reliable since they are not acknowleged or tracked through an
identification number. They may or may not be received. For a secure
point to point communication NetBIOS sessions can be used where exchanged
data is acknowledged and tracked.

Before using NetBIOS datagram or session services function NbReset() must
be called in order to allocate rescources for a process's exclusive use
from the NetBIOS environment. Then logical names for workstations and
groups must be added to the local name table using NbAddName() or
NbAddGroup(). Note that the local name table is visible to all workstations
in a network which use NetBIOS services. Function NbAddName() is used
to define a unique logical name for a workstation. If this name exists
already in a network it will not be added to the local name table.
However, multiple workstations may add the same group name to the name
table using NbAddGroup().

NetBIOS communication is based on handles (like file handles). Use
function NbDOpen() to obtain a communication handle for datagram services,
or functions NbSCall() and NbSListCon() to get handles for session
services. While NbSCall() attempts to open a session with a specified
workstation the function NbSListCon() allows to accept remote session
requests (it listens for a connection), either from a named partner or
from any station in the network.

Once a connection is established you can use Ppc..() functions, like
PpcRead() and PpcWrite(), to exchange data via the communication handle.
Outgoing data is copied to the send buffer and incoming data is stored
in the receive buffer. Both buffers are limited to 64kByte in size so
data can get lost if either buffer is full. Functions PpcRecCnt()/PpcSndCnt()
and PpcRecFree()/PpcSndFree() are used to determine how many bytes are
stored in the buffers and how many free space is left respectively.

**Important**

When your program calls NetBIOS functions in conjunction with multiple
threads (Xbase++ Thread objects) you can use a communication handle
obtained with NbdOpen(), NbSCall() or NbSListCon() only in the thread that
has executed either of these functions. As a consequence, a particular
communication handle can be used only by one thread. However, you may
establish multiple connections from multiple threads between the
same workstations.

| Point to Point Communication |  |
|---|---|
| Function | Description |
| NbAddGroup() | Adds a NetBIOS group name to the local name table. |
| NbAddName() | Adds the NetBIOS name of the workstation to the local name table. |
| NbDelName() | Deletes a NetBIOS name from the local name table. |
| NbDOpen() | Opens NetBIOS send and receive buffers for datagram services. |
| NbError() | Retrieves the error code of the last NetBIOS call. |
| NbName() | Reads NetBIOS names from a workstation's name table. |
| NbNameCnt() | Determines the number of NetBIOS names in the name table. |
| NbNameNum() | Retrieves the number of a NetBIOS name. |
| NbNameStat() | Determines the status of a NetBIOS name. |
| NbReset() | Resets the NetBIOS adapter. |
| NbSCall() | Opens the NetBIOS session buffers. |
| NbSConTarg() | Determines the connected target station during a NetBIOS session. |
| NbSListCon() | Opens NetBIOS session buffers and listens for remote connection requests. |
| PpcBufTyp() | Determines a communication buffer's type. |
| PpcCancel() | Closes a communication handle and deletes associated buffers. |
| PpcConAct() | Checks whether a NetBIOS session is active. |
| PpcRead() | Reads data from a communication receive buffer. |
| PpcRecCnt() | Retrieves the number of bytes waiting in the receive buffer. |
| PpcRecDisc() | Determines the number of discarded data packages. |
| PpcRecErr() | Retrieves the last receive error code. |
| PpcRecFail() | Determines the number of received data packages with errors. |
| PpcRecFlsh() | Flushes the receive buffer. |
| PpcRecFree() | Determines the number of unused bytes in the receive buffer. |
| PpcRecSize() | Determines the size of the receive buffer. |
| PpcRecTot() | Determines the total received data packages. |
| PpcSndCnt() | Determines the number of bytes waiting in the send buffer. |
| PpcSndErr() | Retrieves the last send error code. |
| PpcSndFail() | Determines the number of sent data packages with errors. |
| PpcSndFlsh() | Flushes the send buffer. |
| PpcSndFree() | Determines the number of unused bytes in the send buffer. |
| PpcSndSize() | Determines the size of the send buffer. |
| PpcSndTot() | Determines the total sent data packages. |
| PpcWrite() | Writes data to the send buffer. |

---

#### Printer and Forms group
The Printer and Forms functions access the NetWare database which is
normally administered with the utility PRINTDEF.EXE. It contains 
configuration data about printers and forms. Thus an Xbase++
application can take advantage of standard configurations for
network printers.

| Printer and Forms |  |
|---|---|
| Function | Description |
| NnetPDev() | Retrieves the names of defined print devices. |
| NnetPFlen() | Retrieves the page length of a defined form (Lines Per Page) |
| NnetPFnum() | Determines the number of a defined form from its name. |
| NnetPForms() | Retrieves the names of defined forms. |
| NnetPFunCo() | Retrieves escape sequences of a device function for a defined device. |
| NnetPFuncs() | Retrieves names of device functions for a defined device. |
| NnetPFwdth() | Retrieves the page width of a defined form (Characters Per Line) |
| NnetPModes() | Retrieves names of print mode definitions for a defined device. |
| NnetPModFu() | Retrieves the names of device functions contained in a mode definition. |

---

## Basic Functions
This section describes functions contained in XBTBASE1.DLL and XBTBASE2.DLL

---

### Window Functions
The following table lists all window functions that are new in XbToolsIII
compared to CA-Tools III.

| New Window Functions |  |
|---|---|
| Function | Description |
| GetWBoard() | Retrieves the current WBoard() setting in an array. |
| WColor() | Sets or retrieves the color setting for the current window. |
| WGetClearB() | Retrieves the default character attribute for clearing windows. |
| WInit() | Initializes the text mode window system |
| WMouseSelect() | Sets or retrieves whether a window can be selected with a left mouse click. |
| WRestScreen() | Restscreen() for a specified window. |
| WSaveScreen() | SaveScreen() for a specified window. |
| WSay() | Displays a string at specified row/column coordinates in a window. |
| WSetClearB() | Sets a new clear attribute for windows. |
| WSetColor() | Sets or retrieves the color setting for the active window and the system. |
| WSetCursor() | Sets or retrieves the cursor shape of the active window. |
| WSetTitle() | Displays a title in the frame surrounding a window. |

---

## GetWBoard()
Retrieves the current WBoard() setting in an array.

```
GetWBoard() --> aWBoard
```

#### Return
The function returns a four element array. Each element corresponds to
the numeric parameter passed to function WBoard().

#### See also
WBoard()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WaClose()
Closes all windows.

```
WaClose() --> nErrorCode
```

#### Return
Returns 0 if all windows could be closed, -1 otherwise.

#### See also
WClose()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WBoard()
Determines the area inside a window that can be used for screen output
(text mode).

```
WBoard( [<nTop>]   , ;  // Default: 0
        [<nLeft>]  , ;  // Default: 0
        [<nBottom>], ;  // Default: MaxRow()
        [<nRight>]   ;  // Default: MaxCol()
      ) --> nErrorCode
```

#### Return
Returns 0 if the useable screen area could be defined, -1 otherwise.

#### Description
If no parameter is passed to WBoard() the area useable for screen output
inside the current window is reset to the entire window. If no window is
open or after calling WSelect(0) the area is reset to the entire screen.

#### See also
WClose()
 

WMode()
 

WSetMove()
 

WaClose()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WBox()
Draws a frame around the active window

```
WBox( [<cBoxChars|nBoxType>] ;  // Type: CN   Default: 0
    ) --> nWindowID
```

#### Return
If the window is too small to draw a frame around it -1 is returned.

#### Description
The available box types are displayed in the image together with their
numeric code. Note that
some graphic ASCII characters are only displayed in full screen mode when
the correct codepage is selected.

#### See also
SetBoxGrow()
 

SetClearB()
 

WOpen()
 

WSelect()
 

WFormat()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WCenter()
Makes a window entirely visible on the screen or centers it.

```
WCenter( [<lCenter>] ;  // Default: .F.
       ) --> nWindowID
```

#### Description
WCenter() moves a hidden or partially hidden window back to the screen
to become entirely visible. If the window is to be centered, .T. must
be passed to the function.

#### See also
WBoard()
 

WOpen()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WClose()
Closes the active window and selects the next window to be active.

```
WClose() --> nNextActiveWindowID
```

#### See also
WOpen()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WCol()
Returns the left column position of the active window.

```
WCol( [<lAssumeWCenter>] ;  // Default: .F.
    ) --> nLeftColumn
```

#### Return
WCol() returns the left column position of the active window. If .T.
is passed the result is the screen column of a centered window.

#### See also
WMode()
 

WOpen()
 

WRow()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WColor()
Sets or retrieves the color setting for the current window.

```
WColor( [<cNewColor>] ;
      ) --> cOldColor
```

#### Return
Returns a color string that was current in the active window before
the function was called.

#### See also
WSetColor()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WfCol()
Returns the left column position of the formatted area in a window.

```
WfCol( [<lRelative>] ;  // Default: .F.
     ) --> nLeftColumn
```

#### Return
WfCol() returns the left screen column position of the formatted area
inside the active window. If .T. is passed the result is the distance
between the left window position and the left position of the
formatted area.

#### See also
WBox()
 

WCol()
 

WfLastCol()
 

WfLastRow()
 

WfRow()
 

WFormat()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WfLastCol()
Returns the right column position of the formatted area in a window.

```
WfLastCol( [<lRelative>] ;  // Default: .F.
         ) --> nRightColumn
```

#### Return
WfLastCol() returns the right screen column position of the formatted
area inside the active window. If .T. is passed the result is the
distance between the right window position and the right position of
the formatted area.

#### See also
WBox()
 

WLastCol()
 

WfCol()
 

WfLastRow()
 

WfRow()
 

WFormat()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WfLastRow()
Returns the bottom row position of the formatted area in a window.

```
WfLastRow( [<lRelative>] ;  // Default: .F.
         ) --> nBottomRow
```

#### Return
WfLastRow() returns the bottom screen row position of the formatted
area inside the active window. If .T. is passed the result is the
distance between the bottom window position and the bottom position of
the formatted area.

#### See also
WBox()
 

WLastRow()
 

WfCol()
 

WfLastCol()
 

WfRow()
 

WFormat()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WFormat()
Defines the output area inside the active window.

```
WFormat( [<nTopMargin>]   , ;  // Default: 0
         [<nLeftMargin>]  , ;  // Default: 0
         [<nBottomMargin>], ;  // Default: 0
         [<nRightMargin>]   ;  // Default: 0
       ) --> nWindowID
```

#### Return
Wformat() returns the id of the active window.

#### See also
WBox()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WfRow()
Returns the top row position of the formatted area in a window.

```
WfRow( [<lRelative>] ;  // Default: .F.
     ) --> nTopRow
```

#### Return
WfRow() returns the top screen row position of the formatted area
inside the active window. If .T. is passed the result is the distance
between the top window position and the top position of the formatted
area.

#### See also
WRow()
 

WfCol()
 

WfLastCol()
 

WfLastRow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WGetClearB()
Retrieves the default character attribute for clearing windows.

```
WGetClearB() --> nClearCharacter
```

#### Return
Returns the default character attribute for clearing windows as a
numeric value.

#### See also
GetClearB()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WInit()
Initializes the text mode window system

```
WInit() --> NIL
```

#### Description
The Function WInit() must be called prior to any other window
function of the W..() group. Without a call to WInit() all other
window functions will result in a runtime error.

#### See also
WOpen()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WLastCol()
Returns the right column position of the active window.

```
WLastCol( [<lAssumeWCenter>] ;  // Default: .F.
        ) --> nRightColumn
```

#### Return
WLastCol() returns the right column position of the active window.
If .T. is passed the result is the screen column of a centered window.

#### See also
WCol()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WLastRow()
Returns the bottom row position of the active window.

```
WLastRow( [<lAssumeWCenter>] ;  // Default: .F.
        ) --> nBottomRow
```

#### Return
WLastRow() returns the bottom row position of the active window.
If .T. is passed the result is the screen row of a centered window.

#### See also
WRow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WMode()
Determines on which side windows may be moved outside the screen.

```
WMode( <lTop>   , ;
       <lLeft>  , ;
       <lBottom>, ;
       <lRight>   ;
     ) --> nErrorCode
```

#### Return
WMode() returns -1 in case of an error, 0 otherwise.

#### See also
WBoard()
 

WMove()
 

WSetMove()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WMouseSelect()
Sets or retrieves whether a window can be selected with a left mouse click.

```
WMouseSelect( [<lNewSetting>] ;
            ) --> lOldSetting
```

#### Return
The function returns the setting that was current before calling
WMouseSelect() as a logical value.

#### Description
When WMouseSelect(.T.) is called windows can be selected with a left
mouse click. This is accomplished by a codeblock executed after
Appevent() returns the event code xbeXT_WSelect. This codeblock
can be user defined using SetAppEvent(). It receives the window ID
of the clicked window and of the current window in its first and
second parameter. The default codeblock is defined as follows:

```
    SetAppEvent( xbeXT_WSelect, {|mp1,mp2,obj| WSelect( mp1 ) } )
```
Since mp1 receives the ID of the clicked window it is automatically
selected.

#### See also
WBoard()
 

WMove()
 

WSelect()

#### File info

**Include file**

xbtwin.ch

**Dynamic library**

xbtbase2.dll

---

## WMove()
Sets new coordinates for the upper left corner of the active window.

```
WMove( <nTop> , ;
       <nLeft>  ;
     ) --> nWindowID
```

#### Return
WMove() returns the ID of the active window.

#### See also
WBoard()
 

WMode()
 

WOpen()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WNum()
Returns the largest window ID of all opened windows.

```
WNum() --> nMaxWindowID
```

#### See also
WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WOpen()
Opens a new window.

```
WOpen( <nTop>          , ;
       <nLeft>         , ;
       <nBottom>       , ;
       <nRight>        , ;
       [<lClearScreen>], ;  // Default: .F.
       [<cColor>]      , ;  // Default: SetColor()
       [<nCursor>]       ;  // Default: SetCursor()
     ) --> nWindowID
```

#### Description
If the optional parameter <lClearScreen> is set .T. (true) the screen
area for the window is cleared before the window is opened.

With <cColor> and <nCursor> an individual cursor shape and window
color can be specified for the new window.

**NOTE**

Before WOpen() may be called the function WInit() must be called in
order to initialize the text mode window system. Otherwise a runtime
error is created.

#### See also
WBoard()
 

WClose()
 

WInit()
 

WMouseSelect()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WRestScreen()
Restscreen() for a specified window.

```
WRestScreen( [<nWindowID>], ;  // Default: WSelect()
             <nTop>       , ;
             <nLeft>      , ;
             <nBottom>    , ;
             <nRight>     , ;
             <cScreen>      ;
           ) --> NIL
```

#### Description
The function works like RestScreen() except that WRestScreen() is
restricted to the window specified with <nWindowID>. Note that the
origin 0,0 indicates the first upper left position where screen output
may occur. This excludes a frame defined with WBox().

#### See also
WSaveScreen()
 

WSay()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WRow()
Returns the top row position of the active window.

```
WRow( [<lAssumeWCenter>] ;  // Default: .F.
    ) --> nTopRow
```

#### Return
WRow() returns the top row position of the active window. If .T. is
passed the result is the screen row of a centered window.

#### See also
WCol()
 

WLastCol()
 

WLastRow()
 

WMode()
 

WOpen()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSaveScreen()
SaveScreen() for a specified window.

```
WSaveScreen( [<nWindowID>], ;  // Default: WSelect()
             <nTopRow>    , ;
             <nLeftCol>   , ;
             <nBottomRow> , ;
             <nRightCol>    ;
           ) --> cScreen
```

#### Return
The function returns a string that contains the saved information of
the specified area inside a window.

#### Description
The function works like SaveScreen() except that WSaveScreen() is
restricted to the window specified with <nWindowID>. Note that the
origin 0,0 indicates the first upper left position where screen output
may occur. This excludes a frame defined with WBox().

#### See also
WRestScreen()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSay()
Displays a string at specified row/column coordinates in a window.

```
WSay( [<nWindowID>], ;  // Default: WSelect()
      <nRow>       , ;
      <nCol>       , ;
      <cString>    , ;
      [<cColor>]     ;  // Default: WColor()
    ) --> NIL
```

#### Description
The function works like the @ SAY command except that WSay() is
restricted to the window specified with <nWindowID>. Note that the
origin 0,0 indicates the first upper left position where screen output
may occur. This excludes a frame defined with WBox().

#### See also
WBox()
 

WSetTitle()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSelect()
Selects an open window as the active one.

```
WSelect( [<nWindowID>] ;
       ) --> nActiveWindowID
```

#### Description
**NOTE**

Before any window may be opened and selected the function WInit() must
be called once in order to initialize the text mode window system.

Note that WSelect(0) selects the "root" window which is used to manage
the entire screen.

#### See also
WInit()
 

WOpen()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetClearB()
Sets a new clear attribute for windows.

```
WSetClearB( <nNewClearAttr|cNewClearAttr> ;  // Type: NC   Default: 32
          ) --> nOldClearAttribute
```

#### Return
The function returns the previous clear attribute for windows as a
numeric value.

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetColor()
Sets or retrieves the color setting for the active window.

```
WSetColor( [<cNewColor>] ;  // Default: WColor()
         ) --> cOldColor
```

#### Return
The function returns the color setting of the active window that was
current before calling WSetColor().

#### See also
WColor()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetCursor()
Sets or retrieves the cursor shape of the active window.

```
WSetCursor( [<nNewCursorShape>] ;
          ) --> nOldCursorShape
```

#### Return
Returns the cursor shape of the active window that was current before
WSetCursor() was called.

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetMove()
Toggles whether a window may be moved interactively.

```
WSetMove( [<lNewMoveMode>] ;  // Default: .T.
        ) --> lOldMoveMode
```

#### See also
WBoard()
 

WMode()
 

WMove()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetShadow()
Defines the shadow color for windows opened after WSetShadow()

```
WSetShadow( [<cNewShadowClr|nNewShadowClr>] ;  // Type: CN
          ) --> nOldShadowColor
```

#### Return
WSetShadow() returns the shadow color attribute as a numeric value.

#### Description
If -1 is passed windows are displayed without a shadow.

#### See also
NtoColor()

#### File info

**Dynamic library**

xbtbase2.dll

---

## WSetTitle()
Displays a title in the box surrounding a window.

```
WSetTitle( [<nPos>]  , ;  // Default: 1
           <nCol>    , ;
           <cTitle>  , ;
           [<cColor>]  ;  // Default: WColor()
         ) --> NIL
```

#### Description
<nPos> = 0 means <cTitle> is displayed at the top of the window.

<nPos> = 1 means <cTitle> is displayed at the bottom of the window.

#### File info

**Dynamic library**

xbtbase2.dll

---

## WStep()
Sets the increments for horizontal and vertical window movement.

```
WStep( <nVerticalSteps>  , ;
       <nHorizontalSteps>  ;
     ) --> nErrorCode
```

#### Return
WStep() returns 0 if the operation was successful, -1 otherwise.

#### See also
WSetMove()
 

WaClose()

#### File info

**Dynamic library**

xbtbase2.dll

---

### Extended Text Mode
In the Extended Text Mode group a list of functions exists that are not
supported in XbToolsIII or are modified compared to their CA-Tools
complements.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| DSetKBios() | GetCursor() |
| DSetNoline() | InputMode() |
| DSetQFile() | KeyRead() |
| DSetWindow() | KeySend() |
| FirstCol() | PageCopy() |
| FirstRow() | SetCursor() |
| GetPbios() |  |
| SetMaxCol() |  |
| SetMaxRow() |  |
| SetPbios() |  |
| SetQname() |  |
| TrapAnyKey() |  |
| TrapInput() |  |
| TrapShift() |  |

---

## Cga40()
Switches the screen to 40 character CGA mode (color or monochrome).

```
Cga40( [<lMonochromeMode>] ; // Default: .F.
     ) --> lSuccess
```

#### Description
Note: The parameter <lMonochromeMode> is not supported under Windows.

#### See also
Cga80()
 

Ega43()
 

GetMode()
 

Monochrome()
 

Vga50()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Cga80()
Switches the screen to 80 character CGA mode (color or monochrome)

```
Cga80( [<lMonochromeMode>] ; // Default: .F.
     ) --> lSuccess
```

#### Description
Note: The parameter <lMonochromeMode> is not supported under Windows.

#### See also
Cga40()
 

Ega43()
 

GetMode()
 

Monochrome()
 

Vga50()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DSetType()
Retrieves the size of the Xbase++ event queue (SET TYPEAHEAD).

```
DSetType() --> nEventQueueSize
```

#### See also
KeyRead()
 

KeySend()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Ega43()
Switches the screen to 43 line EGA mode.

```
Ega43() --> lSuccess
```

#### See also
Cga40()
 

Cga80()
 

GetMode()
 

Monochrome()
 

SetScrMode()
 

Vga50()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetBoxGrow()
Retrieves the delay interval used for opening boxes.

```
GetBoxGrow() --> nDelay
```

#### Return
Returns the delay interval used for opening boxes with WBox() as a
numeric value (1/100 seconds).

#### See also
SetBoxGrow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetCursor()
Retrieves the shape of the cursor.

```
GetCursor() --> nCursorShape
```

#### Description
NOTE: This function exists for compatibility reasons only. A
parameter which is available in CA-Tools III is ignored.

#### See also
NumHigh()
 

NumLow()
 

SetCursor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetKxlat()
Retrieves a current key translation.

```
GetKxlat( <cKeyValue> ;
        ) --> nKeyValue
```

#### Return
Return values:

-1

key is disabled.

0

no key translation specified.

nKeyValue

code to which a key is translated.

#### See also
GetKxtab()
 

SetKxlat()
 

SetKxtab()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase1.dll

---

## GetKxtab()
Retrieves the entire keyboard translation table.

```
GetKxtab() --> cKeyTable
```

#### Return
Returns a string which contains the entire keyboard translation table.

#### See also
GetKxlat()
 

SetKxlat()
 

SetKxtab()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetLines()
Retrieves the number of lines after which the LIST command will wait.

```
GetLines() --> nLinesToWait
```

#### See also
SetLines()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetMode()
Retrieves the current screen mode as a function name.

```
GetMode() --> cScreenFunction
```

#### Return
Returns a string containing the current screen mode as a function
call.

#### Description
The function GetMode() allows to save the current screen mode and
reset it with the macro operator.

#### See also
Cga40()
 

Cga80()
 

Ega43()
 

Monochrome()
 

Vga50()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetPage()
Retrieves the number of the current screen page.

```
GetPage( [<lHiddenPage>] ;  // Default: .F.
       ) --> nPageNumber
```

#### Return
Returns the number of the current visible or hidden screen page.
Numbering starts with 0.

#### See also
SetPage()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetPxlat()
Retrieves the entire printer translation table.

```
GetPxlat() --> cPrinterTranslationTable
```

#### Return
Returns a string which contains the entire printer translation table.

#### See also
SetPxlat()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetScrMode()
Retrieves the current video mode.

```
GetScrMode() --> nModeID
```

#### Return
Returns the current video mode as a numeric value.

#### See also
GetMode()
 

SetScrMode()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetTab()
Retrieves the current tab settings for screen output.

```
GetTab() --> cTabString
```

#### Return
Returns a string which contains the current tab settings for screen
output.

#### See also
SetTab()

#### File info

**Dynamic library**

xbtbase1.dll

---

## InkeyTrap()
Inkey() equivalent which evaluates SetKey() code blocks.

```
InkeyTrap( <nWaitSeconds> ;  // Type: N
         ) --> nInkeyCode
```

#### Return
Returns the Inkey() code of the last key pressed or 0 if no key was
pressed during a period of <nWaitSeconds> time.

#### Description
When the pressed key is associated with a code block this block is
evaluated.

#### See also
SaveSetkey()

#### File info

**Dynamic library**

xbtbase2.dll

---

## InputMode()
Determines active or last input mode.

```
InputMode( [<lActiveMode>] ;  // Default: .F.
         ) --> nInputMode
```

#### Return
Return values correspond to #define constants found in XBTDRV.CH

| Return values of InputMode() |  |
|---|---|
| Constant | Description |
| IMODE_NO | No input active |
| IMODE_WAIT | WAIT |
| IMODE_INPUT | ACCEPT, INPUT |
| IMODE_READ | READ, READ SAVE |
| IMODE_MEMOEDIT | MemoEdit() |
| IMODE_MENU | MENU TO |
| IMODE_INKEY | InkeyTrap() |
| IMODE_ACHOICE | Achoice() |

#### File info

**Include file**

xbtdrv.ch

**Dynamic library**

xbtbase2.dll

---

## KeyRead()
Retrieves the key codes that have been read from the event queue
already.

```
KeyRead() --> cKeyCodes
```

#### Return
Returns a string of max. 32k that contains key codes which have been
read from the event queue already.

#### Description
This function exists for compatibility reasons only. A key code is
build from its ASCII code and the keyboard scan code. This
can lead to problems especially when programming in GUI mode and/or
using different keyboards. It is strongly recommended not to use
KeyRead().

NOTE: The KeyRead() buffer is only cleared when KeySend() is called.
In contrast to CA-Tools the command SET TYPEAHEAD TO does not clear
this buffer.

#### See also
DSetType()
 

KeySend()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase1.dll

---

## KeySend()
Writes keycodes into the event queue.

```
KeySend( <cKeyValues> , ;
         [<lAdditive>]  ;  // Default: .F.
       ) --> lPassed
```

#### Return
Returns .T. if the keycode could be written to the event queue
otherwise .F.

#### Description
This function exists for compatibility reasons only. A key code is
build from its ASCII code and the keyboard scan code. This
can lead to problems especially when programming in GUI mode and/or
using different keyboards. It is strongly recommended not to use
KeySend() but PostAppEvent().

When <lAdditive> is set .F. (default) the event queue will be emptied
prior to writing <cKeyValues>.

#### See also
DSetType()
 

KeyRead()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase2.dll

---

## MaxCol()
Returns MaxCol() of the current or the root window.

```
MaxCol( [<lRootWindow>] , ;  // Default: .F.
      ) --> nMaxCol
```

#### Return
If .T. is passed the number of columns of the entire screen (root window)
is returned. Otherwise the function returns the number of screen columns
of the current window.

#### See also
MaxRow()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## MaxPage()
Retrieves the maximum number of screen pages.

```
MaxPage() --> nMaxPage - 1
```

#### Return
Returns 7 which is the maximum number of screen pages minus one.

#### See also
GetPage()
 

PageCopy()
 

SetPage()

#### File info

**Dynamic library**

xbtbase2.dll

---

## MaxRow()
Returns MaxRow() of the current or the root window.

```
MaxRow( [<lRootWindow>] , ;  // Default: .F.
      ) --> nMaxRow
```

#### Return
If .T. is passed the number of rows of the entire screen (root window)
is returned. Otherwise the function returns the number of screen rows
of the current window.

#### See also
MaxCol()
 

WSelect()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Monochrome()
Switches the screen to monochrome mode.

```
Monochrome() --> lSuccess
```

#### Return
Returns .T. when the monochrome mode could be set successfully
otherwise .F.

#### See also
Cga40()
 

Cga80()
 

Ega43()
 

GetMode()
 

Vga50()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PageCopy()
Copies a screen page into another one.

```
PageCopy( <nSourcePage>, ;
          <nTargetPage>  ;
        ) --> lSuccess
```

#### Return
Returns .T. if the contents of page <nSourcePage> could be
successfully copied into the page <nTargetPage> otherwise .F.

#### Description
NOTE: PageCopy() is not to be used when windows are opened using
WOpen().

#### See also
GetPage()
 

MaxPage()
 

SetPage()

#### File info

**Dynamic library**

xbtbase2.dll

---

## PrintError()
Retrieves error code for the last printout.

```
PrintError() --> nErrorCode
```

#### Return

| Possible return values of PrintError() |  |
|---|---|
| Value | Description |
| 0 | No error |
| 5 | Access denied |
| 6 | Invalid handle |
| 127 | User terminated with Ctrl+Break |

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetBell()
Sets frequency and duration for default warning tone - Chr(7)

```
SetBell( [<nFrequency>], ;  // Default: 880
         [<nDuration>]   ;  // Default: 30
       ) --> cNullString
```

#### Return
This function always returns a null string ("").

#### Description
Parameter <nDuration> must be given in 1/100ths of a second.

#### See also
Sound()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetBoxGrow()
Sets delay interval for WBox().

```
SetBoxGrow( <nDelay> ;
          ) --> cNullString
```

#### Description
Parameter <nDelay> is to be specified in 1/100ths of a second.

#### See also
GetBoxGrow()
 

WBox()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SetCursor()
Retrieves or sets the cursor shape

```
SetCursor( [<nCursorType|nUpperLine>], ;
           [<nLowerLine>]              ;
         ) --> nCursor
```

#### Return
Returns the shape of the screen cursor that was current before the
function was called as a numeric value.

#### Description
When SetCursor() is called with no or one argument it gives the same
result as described in the Xbase++ documentation.

When 2 parameters are passed <nUpperLine> and <nLowerLine> determine
the upper and lower edge of the cursor's pixel raster. The maximum
height is determined by the font height.

#### See also
CharPix()
 

GetCursor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetKxlat()
Redefines or disables single keys.

```
SetKxlat( [<cOldKeyValue>], ;
          [<cNewKeyValue>]  ;
        ) --> lSuccess
```

#### Return
Returns .T. if the translation for a key could be defined/reset
otherwise .F.

#### Description
NOTE: This function exists for compatibility reasons only. It uses
ASCII codes and keyboard scan codes to identify a key. The scan codes
can lead to serious problems, so it is strongly recommended
not to use SetKxlat().

Use #define constants from XBTSCAN.CH for the parameters since they
include both, the ASCII code and the keyboard scan code.

When no parameters are specified all previous key translations are
reset. To disable a key pass Chr(255)+Chr(255) or -1 for parameter
<cNewKeyValue>.

#### See also
GetKxlat()
 

GetKxtab()
 

SetKxtab()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase1.dll

---

## SetKxtab()
Installs a keyboard translation table that was saved with GetKxtab().

```
SetKxtab( <cKeyTable> ;
        ) --> lInstalled
```

#### Return
Returns .T. if a keyboard translation table saved with GetKxtab()
could be installed successfully otherwise .F.

#### Description
This function exists for compatibility reasons only. A key code is
build from its ASCII code and the keyboard scan code, using SetKxlat().
This can lead to problems especially when programming in GUI
mode and/or using different keyboards. It is strongly recommended not
to use SetKxTab().

#### See also
GetKxlat()
 

GetKxtab()
 

SetKxlat()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase1.dll

---

## SetLines()
Sets the number of output lines after which the LIST command will
wait.

```
SetLines( <nLinesToWait> ;
        ) --> cNullString
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## SetPage()
Selects a screen page.

```
SetPage( <nPageNumber>, ;
         [<lHidden>]    ;
       ) --> lSuccess
```

#### Return
Returns .T. if the specified screen page is active otherwise .F.

#### Description
Numbering of screen pages starts with 0. Screen pages 0-7 are available.

NOTE: Screen pages can be selected for hidden screen output when
<lHidden> is set .T.

#### See also
GetPage()
 

MaxPage()
 

PageCopy()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SetPxlat()
Defines a character translation for printer output.

```
SetPxlat( [<nASCIICode|cCharacter>], ;  // Type: NC
          [<cCharsToPrint>]          ;  // Type:  C
        ) --> lSuccess
```

#### Return
Returns .T. if the translation rule for a character could be defined
otherwise .F.

#### See also
GetPxlat()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetScrMode()
Sets a new video mode.

```
SetScrMode( <nModeID> ;
          ) --> lSuccess
```

#### Return
Returns .T. if the new video mode could be set otherwise .F.

#### Description
The following values can be passed for <nModeID>. However, not all
modes are supported by all graphic adapters.

| Modes for SetScrMode() |  |
|---|---|
| Value | Screen mode |
| *) Not supported under Windows |  |
| 0 *) | CGA 40 columns, monochrome |
| 1 | CGA 40 columns, color |
| 2 *) | CGA 80 columns, monochrom |
| 3 | CGA 80 columns, color |
| 7 *) | Monochrome |
| 299 | EGA 43 rows |
| 284 | VGA 28 rows |
| 306 | VGA 50 rows |

#### See also
GetMode()
 

GetScrMode()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SetTab()
Sets the tab width for screen output.

```
SetTab( [<cTabString|nTabWidth>] ;  // Type: CN
      ) --> lSuccess
```

#### Description
If no argument is passed any previous tab definition is discarded.

When passing a string to SetTab() it may contain a maximum of 32
characters. Each two bytes define the tab position and a fill
character. E.g.:

```
            SetTab( Chr(10) + "-" + Chr(25) + "#" )
```

#### See also
GetTab()
 

TabExpand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Vga28()
Switches the screen to 28 line VGA mode.

```
Vga28() --> lSuccess
```

#### See also
Cga80()
 

Ega43()
 

GetMode()
 

SetScrMode()
 

Vga50()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Vga50()
Switches the screen to 50 line VGA mode.

```
Vga50() --> lSuccess
```

#### See also
Cga40()
 

Cga80()
 

Ega43()
 

GetMode()
 

Monochrome()
 

SetScrMode()

#### File info

**Dynamic library**

xbtbase2.dll

---

### Serial Port
Under a modern operating system serial communication is performed via
a physical device driver (PDD). Thus, all functions of CA-Tools III
which directly access the hardware for serial communication became
obsolete and are not supported. Two functions are added to XbToolsIII
to manipulate the timeout processing of the PDD.

| Unsupported and new functions |  |
|---|---|
| Unsupported | New function |
| Note: Com_Event() is not supported under OS/2 |  |
| Com_DosCon() |  |
| Com_GetIO() |  |
| Com_GetIRQ() |  |
| Com_Key() |  |
| Com_Remote() |  |
| Com_SetIO() |  |
| Com_SetIRQ() |  |
| Com_SKey() |  |

---

## Com_Break()
Sets a BREAK state on the send line for a specified period of time.

```
Com_Break( <nComPortNum>    , ;
           [<nMilliSeconds>]  ;  // Default: 100
         ) --> lSuccess
```

#### Return
Returns .T. (true) if a BREAK signal could be send, otherwise .F.
(false).

#### Description
Sends a break for a period of <nMilliSeconds> to the specified COM
port.

#### See also

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Close()
Closes the receive queue of a COM port.

```
Com_Close( <nComPortNum>, ;
           <nComFlush>    ;  // Default: 0
         ) --> lClosed
```

#### Return
Returns .T. if the specified COM port could be closed successfully or
.F. in case of an error.

#### Description
<nComPortNum>

COM ports 1 to 4 can be specified.

<nComFlush> not specified

Com_Close() flushes the receive queue of a COM port and closes the
port.

<nComFlush> == COM_CLOSE_NOFLUSH

COM port will not be flushed before it is closed. This is useful when
accessing the same COM port from multiple threads.

#### See also
Com_DTR()
 

Com_Init()
 

Com_Open()
 

Com_RTS()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_Count()
Returns the number of bytes in the receive queue.

```
Com_Count( <nComPortNum> ;
         ) --> nBytesToBeReceived
```

#### Return
Returns the number of bytes waiting in the receive queue of a COM port
or -1 in case of an error.

#### See also
Com_Open()
 

Com_Read()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_CRC()
Performs a Cyclic Redundancy Check for strings.

```
Com_CRC( <cString>    , ;
         [<nStart>]   , ;  // Default: 0
         [<nPolynome>]  ;  // Default: 69665
       ) --> nCRCvalue
```

#### Return
Returns a 16-bit CRC as a numeric value in the range between 0 and
65536.

#### Description
Com_CRC() calculates a Cyclic Redundancy Check for a string. The
parameter <nStart> can be used to set the start value for the
calculation. <nPolynome> can be used to specify the polynome used for
the CRC calculation.

| Polynomes for CRC |  |  |
|---|---|---|
| Constant | Parameter | Polynome |
| Parity | 3 | 2^1 + 1 |
| LCR_8 | 257 | 2^8 + 1 |
| CRC_12 | 5011 | 2^12 + 2^11 + 2^3 + 2^2 + 2^1 + 1 |
| CRC_16_X25 | 69665 | 2^16 + 2^12 + 2^5 + 1 |
| CRC_16 | 98309 | 2^16 + 2^15 + 2^2 + 1 |

#### See also
XMoBlock()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_CTS()
Returns Clear To Send status.

```
Com_CTS( <nComPortNum> ;
       ) --> lCTS_Is_Active
```

#### Return
Returns status of the signal Clear To Send.

.T.

-> CTS active.

.F.

-> CTS not active, or an error occurred.

#### See also
Com_Hard()
 

Com_MSR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_DCD()
Returns Data Carrier Detect state.

```
Com_DCD( <nComPortNum> ;
       ) --> lDCD_Is_Active
```

#### Return
Returns status of the signal Data Carrier Detect.

.T.

-> DCD active

.F.

-> DCD not active, or an error occurred

#### See also
Com_MSR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_DSR()
Returns Data Set Ready state.

```
Com_DSR( <nComPortNum> ;
       ) --> lDSR_Is_Active
```

#### Return
Returns status of the signal Data Set Ready.

.T.

-> DSR active

.F.

-> DSR not active, or an error occurred

#### See also
Com_MSR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_DTR()
Sets or retrieves the Data Terminal Ready state.

```
Com_DTR( <nComPortNum>   , ;
         [<lNewDTRState>]  ;
       ) --> lOld_DTR_State
```

#### Return
Com_DTR() returns the DTR state that was current before the function
was called.

#### See also
Com_Close()
 

Com_MCR()
 

Com_Open()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_ErrChr()
Defines character for error replacement.

```
Com_ErrChr( <nComPortNum>            , ;  // Type:  N
            [<nErrorChar|cErrorChar>]  ;  // Type: NC   Default: ""
          ) --> lSuccess
```

#### Return
Returns .T. if error replacement can be enabled/disabled or .F.
otherwise.

#### Description
If <xErrorChar> is passed either as NUMERIC or CHARACTER Com_ErrChr()
enables error replacement processing for the given COM port and sets
the error replacement character accordingly to <xErrorChar>. If
<xErrorChar> is omitted error replacement processing for the given COM
port is disabled.

#### See also
Com_Read()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Event()
Waits for an event or a character to arrive at a COM port

```
Com_Event( <nComPortNum> ;  // Type: N
         ) --> nCode
```

#### Return
The function returns a numeric code that is identified by #define
constants from XBTCOM.CH, or 0 in case of a failure.

| Possible return values of Com_Event() |  |
|---|---|
| Value | Description |
| COM_EVENT_CHAR | A character arrived at the COM port |
| COM_EVENT_CTSDSR | CTS or DSR state changed |
| COM_EVENT_ERROR | Line-status error occurred (overrun, parity or break) |
| COM_EVENT_RING | Ring-indicator is detected (used to wait for an incoming call) |

#### Description
The behaviour of Com_Event() differs from it's CA-Clipper pendant in that
it waits until something arrived at a COM port.

#### See also
Com_Read()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Flush()
Flush receive queue of a COM port.

```
Com_Flush( <nComPortNum> ;
         ) --> lFlushed
```

#### Return
Returns .T. if queue could be flushed or .F. otherwise.

#### Description
Flushes (deletes) receive queue of specified COM port.

#### See also
Com_Count()
 

Com_Read()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Hard()
Toggles automatic hardware handshake.

```
Com_Hard( <nComPortNum>    , ;
          [<lNewHandShake>], ;
          [<lDTR_DSR>]       ;
        ) --> lOldHandshake
```

#### Return
Com_Hard() returns the handshake state that was current before the
function was called.

#### Description
Enables or disables automatic hardware handshaking for a specified COM
port. If <lNewHandShake> is set .T. handshaking will be enabled, and
disabled when .F. is passed.

If <lDTR_DSR> = .T. DTR/DSR will be used for handshaking otherwise
RTS/CTS will be used.

#### See also
Com_Read()
 

Com_Send()
 

Com_Soft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Init()
Initializes a COM port

```
Com_Init( <nComPortNum> , ;
          [<nBaudrate>] , ;  // Default: 300
          [<cParity>]   , ;  // Default: "N"
          [<nBitLength>], ;  // Default: 8
          [<nStopBits>]   ;  // Default: 1
        ) --> lInitialized
```

#### Return
Com_Init() returns .T. if the specified COM port is initialized
otherwise .F.

#### Parameters

**<nBaudrate>
**

The baudrate can be set to any speed the PDD accepts.

**<cParity>
**

The parity is a character representing the parity mode:

"N"one

"E"ven

"O"dd

"S"pace

"M"ark

**<nBitLength>
**

The length can be set to 7 or 8 bits.

**<nStopBits>
**

The number of stop bits can be set to 1 or 2 bits.

#### Description
Initializes a specified COM port.

#### See also
Com_Close()
 

Com_Open()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_LSR()
Reads the Line Status Register.

```
Com_LSR( <nComPortNum> ;
       ) --> nLSR
```

#### Return
Com_LSR() returns the contents of the Line Status Register as a
numeric value. The function IsBit() must be used to detect which bits
are set.

#### Description
#define constants to be used for IsBit() are found in XBTCOM.CH

| Bits set in Com_LSR() return value |  |  |
|---|---|---|
| Bit | Constant | Description |
| No bit set | LSR_ERROR | something went wrong or LSR = 0 |
| Bit 1 set | LSR_DATA_READY | there is data in the transmit buffer |
| Bit 2 set | LSR_OVERRUN_ERR | buffer overflow or overflow in UART |
| Bit 3 set | LSR_PARITY_ERR | UART detected a parity error |
| Bit 4 set | LSR_FRAMING_ERR | UART detected a framing error |
| Bit 5 set | LSR_BREAK | set if BREAK has been detected |
| All other bits will be set to 0: |  |  |
|  | LSR_TRANS_HOLD_EMPTY | not supported |
|  | LSR_TRANS_EMPTY | not supported |

#### See also
Com_MCR()
 

Com_MSR()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_MCR()
Sets or retrieves the Modem Control Register.

```
Com_MCR( <nComPortNum>, ;
         [<nMCR>]       ;
       ) --> nMCR
```

#### Return
Com_MCR() returns the contents of the Modem Control Register as a
numeric value. The function IsBit() must be used to detect which bits
are set.

Com_MCR() returns always 0 since Windows does not support the contents
of the Modem Control Register to be read or changed.

#### Description
If parameter <nMCR> is specified the Modem Control Register will be
set accordingly, otherwise the current contents of the MCR will be
returned.

#define constants to be used for IsBit() are found in XBTCOM.CH

| Bits set in return value: |  |  |
|---|---|---|
| Bit | Constant | Description |
| No bit set | MCR_ERROR | Something went wrong |
| Bit 1 set | MCR_DTR | Data Terminal Ready is currently on |
| Bit 2 set | MCR_RTS | Request To Send is currently on |

The value of all other bits depends on the features of the device
driver.

#### See also
Com_DTR()
 

Com_RTS()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_MSR()
Reads the Modem Status Register.

```
Com_MSR( <nComPortNum> ;
       ) --> nMSR
```

#### Return
Com_MSR() returns the contents of the Modem Status Register as a
numeric value. The function IsBit() must be used to detect which bits
are set.

Com_MSR() returns always 0 since Windows does not support the contents
of the Modem Status Register to be read or changed.

#### Description
#define constants to be used for IsBit() are found in XBTCOM.CH

| Bits set in the return value: |  |  |
|---|---|---|
| Bit | Constant | Description |
| No bit set | MSR_ERROR | Something went wrong |
| Bit 1 set | MSR_DELTA_CTS | CTS changed |
| Bit 2 set | MSR_DELTA_DSR | DSR changed |
| Bit 3 set | MSR_TERI | RI changed |
| Bit 4 set | MSR_DELTA_DCD | DCD changed |
| Bit 5 set | MSR_CTS | CTS is active |
| Bit 6 set | MSR_DSR | DSR is active |
| Bit 7 set | MSR_RI | RI detected |
| Bit 8 set | MSR_DCD | DCD is active |

#### See also
Com_CTS()
 

Com_DCD()
 

Com_DSR()
 

Com_Ring()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_Num()
Available number of RS-232 devices.

```
Com_Num() --> nMaxCom
```

#### Return
Returns the number of available RS-232 devices or 0 if an
error occured, or no RS-232 is available.

#### See also
Com_Open()
 

Com_SetIO()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Open()
Opens a COM port.

```
Com_Open( <nComPortNum> , ;
          <ignored>     , ;
          <ignored>     , ;
          <ignored>     , ;
          [<nOpenMode>]   ;  // Default: 0
        ) --> lIsOpen
```

#### Return
Com_Open() returns .T. if the specified COM port was opened
successfully or .F. otherwise.

#### Description
Opens specified COM port.

NOTE:

Parameters 2, 3 and 4 which are used in CA-Tools, are ignored.

<nOpenMode> not specified

This opens and initializes the specified COM port.
Extended Hardware Buffering will not be enabled. Read Timeout
processing will be set to NO_WAIT_READ_TIMEOUT and Write Timeout
processing will be set to WRITE_TIMEOUT with a timeout value of 100.

<nOpenMode> == COM_OPEN_FASTUART

With this it is specified that a FIFO-buffering UART like a 16550A is
installed. The COM port is opened and initialized. Extended Hardware
Buffering will be enabled, Receive Trigger Level will be set to 8 chars
and the Transmit Buffer Load Count will be set to 16 chars.

<nOpenMode> == COM_OPEN_NOINIT

This mode is used to get the handle of an already opened COM port without
initializing it again (Most useful when a COM port is accessed from
multiple threads).

#### See also
Com_Close()
 

Com_Count()
 

Com_Read()
 

Com_Send()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_Read()
Reads characters from the specified COM port.

```
Com_Read( <nComPortNum>   , ;
          [<nBytesToRead>], ;
          <ignored>         ;
        ) --> cString
```

#### Return
Returns a string of bytes from receive buffer. If there are no bytes
or in case of an error a null string ("") will be returned.

#### Description
The parameter <nBytesToRead> specifies how many bytes should be read
from the COM port. If <nBytesToRead> is not specified, all bytes
currently in the receive buffer will be returned.

For timeout considerations see Com_ReadMode().

NOTE: The CA-Tools function allows a third parameter that specifies
whether or not the bytes are to be deleted from the receive buffer.
This feature cannot be provided and the third parameter is
ignored.

#### See also
Com_Count()
 

Com_ReadMode()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_ReadMode()
Controls the Read Timeout processing characteristics of the device
driver.

```
Com_ReadMode( <nComPortNum>, ;
              <nMode>      , ;
              [<nTimeout>]   ;  // Default: 100
            ) --> lSuccess
```

#### Return
Returns .T. if mode can be set successfully or .F. otherwise.

#### Description
Com_ReadMode() controls the Read Timeout processing characteristics of
the physical device driver (PDD).

Three modes can be specified with <nMode> using #define constants from
XBTCOM.CH:

- NO_WAIT_READ_TIMEOUT

Read requests will return immediately with any available data.

<nTimeOut> will be ignored.

- READ_TIMEOUT

Read request is completed after the timeout interval specified
with <nTimeout> elapses if no more data has been received for
the request. If any data is received by the PDD from the
hardware, it waits the specified period of time for more data to arrive.

<nTimeOut> - timeout value in .01 second units (0 = .01 seconds!)

- WAIT_READ_TIMEOUT

If any data is available the read request returns immediately
with that data. If no data is available read requests are
processed like in Normal Read Timeout mode
(nMode == READ_TIMEOUT).

<nTimeOut> - timeout value in .01 second units (0 = .01 seconds!)

Default mode set when calling Com_Open() the first time for a COM
port: NO_WAIT_READ_TIMEOUT

#### See also
Com_Open()
 

Com_Read()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_Ring()
Retrieves modem Ring Indicator.

```
Com_Ring( <nComPortNum> ;
        ) --> lRing_Is_Active
```

#### Return
Returns status of modem Ring Indicator.

.T.

-> RI active

.F.

-> RI not active, or an error occured

#### See also
Com_MSR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_RTS()
Sets or retrieves Request To Send status.

```
Com_RTS( <nComPortNum>   , ;
         [<lNewRTSState>]  ;
       ) --> lNewRTS
```

#### Return
Com_RTS() returns the Request To Send state that was current before
the function was called.

#### See also
Com_Close()
 

Com_MCR()
 

Com_Open()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_SCount()
Retrieves the number of bytes stored in the transmit buffer.

```
Com_SCount( <nComPortNum> ;
          ) --> nBytesToSend
```

#### Return
Returns the number of bytes in the transmit buffer of the physical
device driver for the specified COM Port or -1 if an error occured.

#### See also
Com_Open()
 

Com_SFlush()
 

Com_Send()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Send()
Writes data to the specified COM port

```
Com_Send( <nComPortNum>       , ;  // Type:  N
          <cString|nASCIICode>  ;  // Type: CN
        ) --> nBytesNotSent
```

#### Return

| Return values of Com_Send() |  |
|---|---|
| Value | Description |
| -1 | An error occured |
| 0 | All of the data could be send |
| <n> | A numeric value that specifies the number of bytes that could not be send |

#### Description
Tries to send the string <cString> or the byte specified by the
numeric parameter <nASCIICode> to the given COM port.

For timeout considerations see function Com_SendMode().

#### See also
Com_Hard()
 

Com_Init()
 

Com_Open()
 

Com_SendMode()
 

Com_Soft()
 

Com_Soft_R()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_SendMode()
Controls Write Timeout characteristics of the physical device driver.

```
Com_SendMode( <nComPortNum>, ;
              <nMode>      , ;
              [<nTimeout>]   ;  // Default: 100
            ) -->
```

#### Return
Returns .T. if mode can be set successfully or .F. otherwise.

#### Description
Com_SendMode() controls the Write Timeout processing characteristics
of the physical device driver.

Two modes can be specified with <nMode> using #define constants from
XBTCOMP.CH:

- WRITE_TIMEOUT

A write request will not return later than the period of time
specified by <nTimeout> elapses, even if not all of the data
could be send.

<nTimeOut> - timeout value in .01 second units (0 = .01 seconds!)

- INFINITE_WRITE_TIMEOUT

A write request is not completed until all of the data has been
sent. <nTimeOut> will be ignored.

Default mode set when calling Com_Open() the first time for a COM
port: WRITE_TIMEOUT with a timout value of 100.

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_SFlush()
Flushes the transmit queue of a specific COM port.

```
Com_SFlush( <nComPortNum> ;
          ) --> lFlushed
```

#### Return
Returns .T. if transmit queue could be flushed (deleted) or .F.
otherwise.

#### See also
Com_SCount()
 

Com_SMode()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_SMode()
Retrieves current state of sending (transmit status).

```
Com_SMode( <nComPortNum> ;
         ) --> nSendMode
```

#### Return

| Return values of Com_SMode() (see XBTCOM.CH): |  |
|---|---|
| Constant | Description |
| SMODE_ERROR | An error occured |
| SMODE_EMPTY | Transmit buffer is empty |
| SMODE_SOFT | Transmitter is waiting for an XON |
| SMODE_HARD | Transmitter is waiting for CTS (DSR or DCD) |

#### See also
Com_Hard()
 

Com_Remote()
 

Com_SFlush()
 

Com_Soft()

#### File info

**Include file**

xbtcom.ch

**Dynamic library**

xbtbase1.dll

---

## Com_Soft()
Toggles automatic software handshake (XON/XOFF).

```
Com_Soft( <nComPortNum>    , ;
          [<lNewHandShake>], ;
          [<cXONChar>]     , ;  // Default: Chr(17)
          [<cXOFFChar>]      ;  // Default: Chr(19)
        ) --> lOldHandshake
```

#### Return
Com_Soft() returns the software handshake state that was current
before the function was called.

#### Description
Enables or disables automatic software handshaking for a specified COM
port. If <lNewHandShake> is set .T. handshaking will be enabled, and
disabled when .F. is passed.

If <cXONChar> or <cXOFFChar> is given as parameter this character will
be used as XON / XOFF - character.

#### See also
Com_Hard()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Soft_R()
Checks whether an XOFF signal was received.

```
Com_Soft_R( <nComPortNum>        , ;
            [<lStartTransmitter>]  ;
          ) --> lXOFFflag
```

#### Return
Returns .T. if the transmitter has received an XOFF and is waiting to
receive XON, otherwise .F.

#### Description
Allows to start transmitter although physical device driver for the
specified COM port is waiting for an XON character. If
<lStartTransmitter> = .F. transmitter will not be started.

#### See also
Com_Send()
 

Com_Soft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Com_Soft_S()
Checks whether transmitter is about to send an XON signal.

```
Com_Soft_S( <nComPortNum> ;
          ) --> lXOFFflag
```

#### Return
Returns .T. if transmitter is waiting to send XON or .F. otherwise.

#### Description
Test if physical device driver for specified COM port is waiting to
send an XON character (resp. has received a XOFF character).

#### See also
Com_Read()
 

Com_Soft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## XMoBlock()
Builds a block for the XModem protocol.

```
XMoBlock( <cString>     , ;
          <nBlocknumber>, ;
          [<lCRC>]      , ;  // Default: .F.
          [<nMode>]       ;  // Default: 1
        ) --> cXModemBlock
```

#### Return
Returns an XModem block if the block could be built or a null string
("") in case of an error.

#### Description
Parameters:

-

<cString> the string to be put in the block. If the string
contains less than 128 (1024) bytes it will be padded with
CHR(0) bytes. If it contains more than 128 (1024) bytes it
will be truncated to the appropriate length.

-

<nBlocknumber> the number of the block

-

<lCRC> if .T. 16-bit CRC will be used otherwise a 8-bit checksum
 will be used

-

<nMode> specifies the block length

1 -> 128-byte blocks

2 -> 1024-byte blocks

128-byte-blocks

----------------

Each block of the transfer in checksum mode looks like:

```
    <SOH><blk #><255-blk #><--128 data bytes--><cksum>

    in which:
    <SOH>         = 01 hex
    <blk #>       = binary number, starts at 01 increments by 1, and
                    wraps 0FFH to 00H (not to 01)
    <255-blk #>   = blk # after going thru 8080 "CMA" instr, i.e.
                    each bit complemented in the 8-bit block number.
                    Formally, this is the "ones complement".
    <cksum>       = the sum of the data bytes only.  Toss any carry.
```
Each block of the transfer in CRC mode looks like:

```
    <SOH><blk #><255-blk #><--128 data bytes--><CRC hi><CRC lo>

    in which:
    <SOH>        = 01 hex
    <blk #>      = binary number, starts at 01 increments by 1, and
                   wraps 0FFH to 00H (not to 01)
    <255-blk #>  = ones complement of blk #.
    <CRC hi>     = byte containing the 8 high order coefficients
                   of the CRC.
    <CRC lo>     = byte containing the 8 low order coefficients
                   of the CRC.
```
1024-byte-blocks

-----------------

Each block of the transfer in checksum mode looks like:

```
    <STX><blk #><255-blk #><--1024 data bytes--><cksum>

    <STX>         = 02 hex
    <blk #>       = binary number, starts at 01 increments by 1, and
                    wraps 0FFH to 00H (not to 01)
    <255-blk #>   = blk # after going thru 8080 "CMA" instruction, i.e.
                    each bit complemented in the 8-bit block number.
                    Formally, this is the "ones complement".
    <cksum>       = the sum of the data bytes only.  Toss any carry.
```
Each block of the transfer in CRC mode looks like:

```
    <STX><blk #><255-blk #><--1024 data bytes--><CRC hi><CRC lo>

    in which:
    <STX>        = 02 hex
    <blk #>      = binary number, starts at 01 increments by 1, and
                   wraps 0FFH to 00H (not to 01)
    <255-blk #>  = ones complement of blk #.
    <CRC hi>     = byte containing the 8 high order coefficients
                   of the CRC.
    <CRC lo>     = byte containing the 8 low order coefficients
                   of the CRC.
```

#### See also
Com_CRC()
 

XMoCheck()

#### File info

**Dynamic library**

xbtbase1.dll

---

## XMoCheck()
Checks whether the received block is a valid XModem block.

```
XMoCheck( <cBlock>, ;
          [<lCRC>]  ;  // Default: .F.
        ) --> nBlockNumber
```

#### Return
Returns block number (range 0 - 255) if block is valid or -1
otherwise.

#### Description
When <lCRC> is set .T. a CRC check is used otherwise a checksum is
calculated.

#### See also
XMoBlock()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ZeroInsert()
Encodes a string according to CCITT specifications.

```
ZeroInsert( <cBlock> ;
          ) --> cEncodedString
```

#### Return
Returns an encoded string or a null ("") string in case of an error.

#### Description
ZeroInsert() encodes the string <cBlock> according to CCITT
specifications. After each 5 byte a Chr(0) is inserted in the string.
Use ZeroRemove() to decode the string.

#### See also
Com_CRC()
 

ZeroRemove()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ZeroRemove()
Decodes a CCITT encoded string.

```
ZeroRemove( <cBlock> ;
          ) --> cDecodedString
```

#### Return
Returns a decoded string or a null string in case of an error.

#### Description
The function ZeroRemove() removes all Chr(0) that were inserted to a
string by ZeroInsert().

#### See also
ZeroInsert()

#### File info

**Dynamic library**

xbtbase1.dll

---

### String Functions
This section lists the string functions of XbToolsIII. All are
compatible to CA-Tools III.

---

## AddASCII()
Adds a numeric value to the ASCII code of a specified character in a
string.

```
AddASCII( <cString>    , ;
          <nValue>     , ;
          [<nPosition>]  ;  // Default: Len(cString)
        ) --> cString
```

#### Return
Function AddASCII() returns the modified string.

#### Description
The string <cString> is modified by adding <nValue> to the ASCII code
of the character at position <nPosition>. If <nPosition> is omitted
the last character of <cString> is changed.

#### See also
CharAdd()

#### File info

**Dynamic library**

xbtbase1.dll

---

## AfterAtNum()
Substring right to the last occurrance of a search string found in a
string.

```
AfterAtNum( <cSearchString>         , ;
            <cString>               , ;
            [<nCount>]              , ;
            [<nIgnoreCharsFromLeft>]  ;  // Default: 0
          ) --> cResultString
```

#### Return
AfterAtNum() returns the substring found right to the last occurrance
of a search string within a string.

#### Description
<cSearchString> is the string to be searched in <cString>.
<nCount> defines how many times <cSearchString> is to be found before
the function returns. It defaults to the last occurrance of
<cSearchString> in <cString>. The number of <nIgnoreCharsFromLeft>
characters at the beginning of <cString> are ignored in the search.

#### See also
AtNum()
 

AtRepl()
 

BeforAtNum()
 

NumAt()
 

CSetAtMuPa()
 

SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ASCIISum()
Sums the ASCII codes of all characters in a string.

```
ASCIISum( <cString> ;
        ) --> nASCIISum
```

#### Return
The function ASCIISum() returns the sum of the ASCII codes of all
characters in a string.

#### See also
CheckSum()

#### File info

**Dynamic library**

xbtbase1.dll

---

## AscPos()
Determines the ASCII code of a specified character in a string.

```
AscPos( <cString>    , ;
        [<nPosition>]  ;  // Default: Len(cString)
      ) --> nASCIICode
```

#### Return
The function AscPos() returns the ASCII code of a character at the
specified position in a string.

#### File info

**Dynamic library**

xbtbase1.dll

---

## AtAdjust()
Justifies a substring within a string.

```
AtAdjust( <cSearchString>          , ;  // Type:  C
          <cString>                , ;  // Type:  C
          <nPosition>              , ;  // Type:  N
          [<nCount>]               , ;  // Type:  N
          [<nIgnoreCharsFromLeft>] , ;  // Type:  N   Default: 0
          [<nCharacter|cCharacter>]  ;  // Type: NC   Default: 32
        ) --> cJustifiedString
```

#### Return
AtAdjust() returns the justified string.

#### Description
The function AtAdjust() modifies a string so that the right part of
<cString> which remains after the <nCount>th occurrance of
<cSearchString> starts at the position <nPosition>. (<nCount> defaults
to the last occurrance of <cSearchString>).

To move the substring the character <nCharacter|cCharacter> is
inserted into <cString>.

#### See also
CSetAtMuPa()
 

SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## AtNum()
Determines the position of a substring within a string (multiple
occurrances)

```
AtNum( <cSearchString>         , ;
       <cString>               , ;
       [<nCount>]              , ;
       [<nIgnoreCharsFromLeft>]  ;  // Default: 0
     ) --> nPosition
```

#### Return
Function AtNum() returns the position of <cSearchString> within
<cString>.

#### Description
The parameter <nCount> defaults to the last occurrance of
<cSearchString> within <cString>. If <nCount> is not specified
function AtNum() returns the same result as RAt().

#### See also
AfterAtNum()
 

AtRepl()
 

BeforAtNum()
 

NumAt()
 

CSetAtMuPa()
 

SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## AtRepl()
Searches a substring within a string and replaces it with another
substring

```
AtRepl( <cSearchString>    , ;
        <cString>          , ;
        <cReplaceString>   , ;
        [<nCount>]         , ;
        [<lReplaceOneOnly>]  ;  // Default: .F.
      ) --> cResultString
```

#### Return
Function AtRepl() returns the modified string.

#### Description
<nCount> defaults to the last occurrance of <cSearchString> within
<cString>. <cSearchString> will be replaced with <cReplaceString> for
<nCount> times unless <lReplaceOneOnly> ist set .T.. In this case,
only the <nCount>th occurrance of <cSearchString> will be replaced.

#### See also
SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## AtToken()
Determines the position of the n-th token in a string.

```
AtToken( <cString>      , ;
         [<cDelimiter>] , ;
         [<nWhichToken>]  ;
       ) --> nPosition
```

#### Return
Function AtToken() returns the position of a token within a string as
a numeric value.

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string containing the following characters:

```
    CHR() - 0, 9, 10, 13, 26, 32, 138, 141
    plus  - ,.;:!?/\<>()#&%+-*
```
All parts of a string which are separated by a character contained in
<cDelimiter> are recognized as token.

The parameter <nWhichToken> defaults to the last token in <cString>.

#### See also
NumToken()
 

Token()
 

TokenLower()
 

TokenUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## BeforAtNum()
Substring left to the last occurrance of a search string found in a
string.

```
BeforAtNum( <cSearchString>         , ;
            <cString>               , ;
            [<nCount>]              , ;
            [<nIgnoreCharsFromLeft>]  ;  // Default: 0
          ) --> cResultString
```

#### Return
BeforeAtNum() returns the substring found left to the last occurrance
of a search string within a string.

#### Description
<cSearchString> is the string to be searched in <cString>.
<nCount> defines how many times <cSearchString> is to be found before
the function returns. It defaults to the last occurrance of
<cSearchString> in <cString>. The number of <nIgnoreCharsFromLeft>
characters at the beginning of <cString> are ignored in the search.

#### See also
AtNum()
 

AfterAtNum()
 

AtRepl()
 

NumAt()
 

CSetAtMuPa()
 

SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Center()
Centers a string.

```
Center( <cString>            , ;
        [<nLength>]          , ;  // Default: MaxCol()+1
        [<cFillCharacter>]   , ;  // Default: Chr(32)
        [<lFillLeftAndRight>]  ;  // Default: .F.
      ) --> cCenteredString
```

#### Return
Returns a string filled with <cFillCharacter> to be displayed
centered.

#### Description
Center() fills a string with <cFillCharacter> so it is centered within
a space of <nLength> characters. By default the string is only filled
to the left. If <nLength> is not specified the string will be centered
between the current cursor position and MaxCol()+1.

#### See also
PadLeft()
 

PadRight()

#### File info

**Dynamic library**

xbtbase2.dll

---

## CharAdd()
Adds the ASCII codes of corresponding characters in two strings.

```
CharAdd( <cString1>, ;
         <cString2>  ;
       ) --> cResultString
```

#### Return
Returns a string whose characters are the result of adding the ASCII
code of each character of the passed two strings.

#### Description
Len( cString1 ) == Len( cString2 )

Each ASCII code of characters in <cString2> will be added to the
ASCII code of the corresponding character in <cString1>.

Len( cString1 ) < Len( cString2 )

The function returns when the last character of <cString1> is
reached.

Len( cString1 ) > Len( cString2 )

Once the end of <cString2> is reached the function starts
with the first character of <cString2> again until the last
character of <cString1> is processed.

#### See also
AddASCII()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharAND()
Binary ANDs the ASCII codes of corresponding characters in two
strings.

```
CharAND( <cString1>, ;
         <cString2>  ;
       ) --> cResultString
```

#### Return
Returns a string whose characters are the result of ANDing the ASCII
code of each character of the passed two strings.

#### Description
Len( cString1 ) == Len( cString2 )

Each ASCII code of characters in <cString2> will be ANDed with
the ASCII code of the corresponding character in <cString1>.

Len( cString1 ) < Len( cString2 )

The function returns when the last character of <cString1> is
reached.

Len( cString1 ) > Len( cString2 )

Once the end of <cString2> is reached the function starts
with the first character of <cString2> again until the last
character of <cString1> is processed.

#### See also
CharNOT()
 

CharOR()
 

CharXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharEven()
Retrieves all characters at even positions in a string.

```
CharEven( <cString> ;
        ) --> cResultString
```

#### Return
Returns a string which contains all characters at even positions in
the original string <cString>.

#### See also
CharMix()
 

CharOdd()
 

ScreenMix()
 

ScreenStr()
 

StrScreen()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharList()
Removes duplicate characters from a string.

```
CharList( <cString> ;
        ) --> cResultString
```

#### Return
Returns a string which is the result of removing all duplicate
characters from the original string <cString>.

#### See also
CharOne()
 

CharSort()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharMirr()
Reverses the order of characters in a string.

```
CharMirr( <cString>                , ;
          [<lIgnoreTrailingSpaces>]  ;  // Default: .F.
        ) --> cString
```

#### Return
Returns a string with the same characters as the original string but
in reversed order.

#### See also
CharList()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharMix()
Mixes characters of two strings.

```
CharMix( <cString1>, ;
         <cString2>  ;
       ) --> cResultString
```

#### Return
Returns a string whose characters are the result of mixing the
characters of the passed two strings.

#### Description
Len( cString1 ) == Len( cString2 )

Each character in <cString2> will be concatenated to the
corresponding character in <cString1>.

Len( cString1 ) < Len( cString2 )

The function returns when the last character of <cString1> is
reached.

Len( cString1 ) > Len( cString2 )

Once the end of <cString2> is reached the function starts
with the first character of <cString2> again until the last
character of <cString1> is processed.

#### See also
CharEven()
 

CharOdd()
 

Expand()
 

ScreenMix()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharNoList()
Creates a string containing missing characters.

```
CharNoList( [<cString>] ;  // Default: ""
          ) --> cNotInString
```

#### Return
Returns a string which contains all characters missing in the original
string <cString>.

#### See also
CharList()
 

CharOne()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharNOT()
Binary complements the ASCII codes of all characters in a string.

```
CharNOT( <cString> ;
       ) --> cResultString
```

#### Return
Returns a string whose characters are the result of NOTing the ASCII
code of each character of the passed string (the binary complement).

#### See also
CharAND()
 

CharOR()
 

CharXOR()
 

Complement()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharOdd()
Retrieves all characters at odd positions in a string.

```
CharOdd( <cString> ;
       ) --> cResultString
```

#### Return
Returns a string which contains all characters at odd positions in the
original string <cString>.

#### See also
CharEven()
 

CharMix()
 

ScreenMix()
 

ScreenStr()
 

StrScreen()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharOne()
Removes the specified duplicate characters from a string.

```
CharOne( [<cDeleteChars>], ;  // Default: ""
         <cString>         ;
       ) --> cResultString
```

#### Return
Returns a string which is the result of removing all duplicate
characters specified in <cDeleteChars> from the original string
<cString>.

#### See also
CharList()
 

CharOnly()
 

CharRem()
 

WordOne()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharOnly()
Removes all but the specified characters from a string

```
CharOnly( <cCharsToRemain>, ;
          <cString>         ;
        ) --> cResultString
```

#### Return
Returns a string which is the result of removing all characters from
the original string except those specified in <cCharsToRemain>.

#### See also
CharOne()
 

CharRem()
 

WordOnly()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharOR()
Binary ORs the ASCII codes of corresponding characters in two
strings.

```
CharOR( <cString1>, ;
        <cString2>  ;
      ) --> cResultString
```

#### Return
Returns a string whose characters are the result of ORing the ASCII
code of each character of the passed two strings.

#### Description
Len( cString1 ) == Len( cString2 )

Each ASCII code of characters in <cString2> will be ORed with
the ASCII code of the corresponding character in <cString1>.

Len( cString1 ) < Len( cString2 )

The function returns when the last character of <cString1> is
reached.

Len( cString1 ) > Len( cString2 )

Once the end of <cString2> is reached the function starts
with the first character of <cString2> again until the last
character of <cString1> is processed.

#### See also
CharAND()
 

CharNOT()
 

CharXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharPack()
Packs a string.

```
CharPack( <cString>  , ;
          [<nMethod>]  ;  // Default: 0
        ) --> cPackedString
```

#### Return
Returns a compressed string.

#### Description
Values for <nMethod> determine the compression algorithm:

0 - modified run length encoding

1 - bit oriented algorithm

#### See also
CharUnpack()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharRela()
Determines whether two substrings in two strings have the same
position.

```
CharRela( <cSearchString1>, ;
          <cString1>      , ;
          <cSearchString2>, ;
          <cString2>        ;
        ) --> nPosition
```

#### Return
If <cSearchString2> is found in <cString2> at the same position as
<cSearchString1> is found in <cString1> the function returns this
position as a numeric value. If no match is found 0 is returned.

#### See also
CharRelRep()
 

CharSort()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharRelRep()
Replaces characters if 2 substrings are found in 2 strings at the same
position.

```
CharRelRep( <cSearchString1>, ;
            <cString1>      , ;
            <cSearchString2>, ;
            <cString2>      , ;
            <cReplaceString>  ;
          ) --> cResultString
```

#### Return
If <cSearchString2> is found in <cString2> at the same position as
<cSearchString1> is found in <cString1>, the function replaces
<cSearchString2> with <cReplaceString> at this position in <cString2>.
The result string is returned when no more matches are found.
If no match is found at all <cString2> is returned unchanged.

#### See also
CharRela()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharRem()
Removes specified characters from a string.

```
CharRem( <cDeleteChars>, ;
         <cString>       ;
       ) --> cResultString
```

#### Return
Returns a string which is the result of removing all characters
specified in <cDeleteChars> from the original string <cString>.

#### See also
CharOne()
 

CharOnly()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharRepl()
Defines characters to replace specified characters in a string.

```
CharRepl( <cSearchChars>   , ;
          <cString>        , ;
          <cReplaceChars>  , ;
          [<lSingleSearch>]  ;  // Default: .F.
        ) --> cResultString
```

#### Return
Returns a string where all characters contained in <cSearchChars> are
replaced with the corresponding character defined with
<cReplaceChars>. If no character of <cSearchChar> is found in
<cString> the string remains unchanged.

#### Description
Parameter <lSingleSearch> defaults to .F. which means that each
character of <cSearchChars> is searched in <cString>. If the character
is found it is replaced with the corresponding character of
<cReplaceChars>. If <cSearchChars> has more characters than
<cReplaceChars> the last character of <cReplaceChars> is used as the
corresponding character.

When <lSingleSearch> is set .T. each character of <cString> is
searched in <cSearchChars>. This prevents from multiple replacements
of characters in <cString>.

#### See also
PosRepl()
 

RangeRepl()
 

WordRepl()
 

WordToChar()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharSort()
Sorts characters or substrings within a string.

```
CharSort( <cString>               , ;
          [<nSubstrLen>]          , ;  // Default: 1
          [<nCompareLen>]         , ;  // Default: 1
          [<nIgnoreCharsFromLeft>], ;  // Default: 0
          [<nSubstringOffset>]    , ;  // Default: 0
          [<nSortLen>]            , ;  // Default: Len(cString)
          [<lDescending>]           ;  // Default: .F.
        ) --> cResultString
```

#### Return
Returns the processed string or a null string ("") in case of an
error.

#### Parameters

**<nSubstrLen>
**

Numeric value defines the length of one substring to be sorted.

**<nCompareLen>
**

Numeric value defines the number of the first characters of a
substring to be considered for the sort.

**<nIgnoreCharsFromLeft>
**

Number of characters at the beginning of <cString> to be ignored for the sort.

**<nSubstringOffset>
**

Number of characters to be ignored at the beginning of
the substring.

**<nSortLen>
**

Number of characters of <cString> to be sorted
( Defaults to Len(cString) )

**<lDescending>
**

Descending sort if set .T.

#### Description
Sorts characters or substrings within a string.

#### See also
CharRela()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharSpread()
Formats a string for block paragraphs.

```
CharSpread( <cString>                , ;  // Type:  C
            <nLength>                , ;  // Type:  N
            [<cCharacter|nASCIICode>]  ;  // Type: CN  Default: Chr(32)
          ) --> cResultString
```

#### Return
Returns a string where the character specified with
<cCharacter|nASCIICode> is inserted between words to expand the string
to the length <nLength>. If the fill character is not contained in
<cString> the string remains unchanged.

#### See also
Center()
 

CharOne()
 

Expand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharSwap()
Exchanges adjacent characters in a string.

```
CharSwap( <cString> ;
        ) --> cResultString
```

#### Return
Returns a string which is the result of changing the characters at odd
positions with characters at even positions.

#### See also
CharSort()
 

WordSwap()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharUnpack()
Unpacks a string which was packed with CharPack().

```
CharUnpack( <cPackedString> ;
          ) --> cUnpackedString
```

#### See also
CharPack()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharXOR()
Binary XORs the ASCII codes of corresponding characters in two
strings.

```
CharXOR( <cString1>, ;
         <cString2>  ;
       ) --> cResultString
```

#### Return
Returns a string whose characters are the result of XORing the ASCII
code of each character of the passed two strings.

#### Description
Len( cString1 ) == Len( cString2 )

Each ASCII code of characters in <cString2> will be XORed with
the ASCII code of the corresponding character in <cString1>.

Len( cString1 ) < Len( cString2 )

The function returns when the last character of <cString1> is
reached.

Len( cString1 ) > Len( cString2 )

Once the end of <cString2> is reached the function starts
with the first character of <cString2> again until the last
character of <cString1> is processed.

#### See also
CharAND()
 

CharNOT()
 

CharOR()
 

Crypt()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CheckSum()
Calculates a checksum for strings.

```
CheckSum( <cString> ;
        ) --> nCheckSum
```

#### Return
Returns a checksum for a string as a numeric value.

#### Description
NOTE: different strings may have the same checksum. This function can
not be used to identify a string.

#### See also
ASCIISum()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CountLeft()
Counts a specified character at the beginning of a string.

```
CountLeft( <cString>                , ;  // Type:  C
           [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
         ) --> nCount
```

#### Return
Returns the number of times the character <cCharacter|nASCIICode> is
found consecutively at the beginning of string <cString>.

#### See also
CountRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CountRight()
Counts a specified character at the end of a string.

```
CountRight( <cString>                , ;  // Type:  C
            [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
          ) --> nCount
```

#### Return
Returns the number of times the character <cCharacter|nASCIICode> is
found consecutively at the end of string <cString>.

#### See also
CountLeft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Crypt()
Encrypts/Decrypts a string.

```
Crypt( <cString>          , ;
       <cPassWord>        , ;
     [<lEnhancedSecurity>]  ; // default: .F.
     ) --> cResultString
```

#### Description
The function Crypt() encrypts or decrypts a string using the same
password. By default, the encryption is compatible with the
CA Tools functionality. If <lEnhancedSecurity> is set to .T., the
Alaska Software encryption method will be used.

#### See also
CharXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CSetAtMuPa()
Sets Multiple Pass mode for At???() functions.

```
CSetAtMuPa( [<lNewSetting>] ;  // Default: NIL
          ) --> lOldSetting
```

#### Return
Returns the Multiple Pass setting for At???() functions that was
current before the function was called.

#### See also
AfterAtNum()
 

AtNum()
 

AtRepl()
 

BeforAtNum()
 

NumAt()
 

WordRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CSetRef()
Sets or retrieves the Pass by Reference setting for string functions.

```
CSetRef( [<lNewSetting>] ;
       ) --> lOldSetting
```

#### Return
Returns the Pass by Reference setting for string functions that was
current before CSetRef() was called.

#### Description
NOTE: This function exists for compatibility reasons only. It has no
effect on the performance of the string functions.

#### File info

**Dynamic library**

xbtbase1.dll

---

## Expand()
Inserts characters between adjacent characters in a string.

```
Expand( <cString>                , ;  // Type:  C
        [<nCount>]               , ;  // Type:  N   Default: 1
        [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
      ) --> cResultString
```

#### Parameters

**<nCount>
**

Numeric value specifies how many <cCharacter|nASCIICode>
characters are inserted between adjacent characters of
<cString>.

#### Description
Inserts characters between adjacent characters in a string.

#### See also
CharSpread()
 

PadLeft()
 

PadRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## JustLeft()
Moves characters from the beginning to the end of a string.

```
JustLeft( <cString>                , ;  // Type:  C
          [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
        ) --> cResultString
```

#### Return
Returns a string where leading characters specified with
<cCharacter|nASCIICode> have been moved to the end of the string.

#### See also
JustRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## JustRight()
Moves characters from the end to the beginning of a string.

```
JustRight( <cString>                , ;  // Type:  C
           [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
         ) --> cResultString
```

#### Return
Returns a string where trailing characters specified with
<cCharacter|nASCIICode> have been moved to the beginning of the
original string.

#### See also
JustLeft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Like()
Compares strings allowing *? wild cards.

```
Like( <cWildCardString>, ;
      <cCompareString>   ;
    ) --> lEqual
```

#### Description
Function Like() compares two strings and allows "wild cards" (* or ?)
to be used as placeholders for characters in the first parameter
<cWildCardString>.

#### See also
SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## LtoC()
Changes a logical value to a character.

```
LtoC( [<lValue>] ;  // Default: .F.
    ) --> cCharacter
```

#### Return
Returns character "T" for .T. (true) and character "F" for .F.
(false).

#### See also
LtoN()

#### File info

**Dynamic library**

xbtbase2.dll

---

## MaxLine()
Determines the longest line in a (formatted) string.

```
MaxLine( <cString> ;
       ) --> nLineLength
```

#### Return
Returns the length of the longest line in a (formatted) string as a
numeric value.

#### Description
Any character but Chr(13) and Chr(10) is counted. If a tab (Char(9))
is contained in a string it should be converted to spaces before
MaxLine() is called. This can be accomplished with TabExpand().

#### See also
NumLine()
 

TabExpand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumAt()
Counts a substring in a string.

```
NumAt( <cSearchString>         , ;
       <cString>               , ;
       [<nIgnoreCharsFromLeft>]  ;  // Default: 0
     ) --> nCount
```

#### Return
Returns the number of times <cSearchString> was found in
<cString>.

#### See also
AtNum()
 

CSetAtMuPa()
 

SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumLine()
Determines the number of lines needed to output a string.

```
NumLine( <cString>      , ;
         [<nLineLength>]  ;  // Default: 80
       ) --> nLineCount
```

#### Return
Returns the number of lines needed to output a string.

#### See also
MaxLine()
 

TabExpand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumToken()
Counts tokens in a string.

```
NumToken( <cString>     , ;
          [<cDelimiter>], ;
          [<nSkipStep>]   ;  // Default: 0
        ) --> nCount
```

#### Return
Returns the number of tokens found in a string.

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string containing the following characters:

```
 CHR() - 0, 9, 10, 13, 26, 32, 138, 141
 plus  - ,.;:!?/\<>()#&%+-*
```
All parts of a string which are separated by a character contained in
<cDelimiter> are recognized as token.

The parameter <nSkipStep> defaults to 0. If it is specified it
determines the number of characters a token will be counted even if
the token is empty.

#### See also
AtToken()
 

Token()
 

TokenLower()
 

TokenUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PadLeft()
Fills a string on the left side.

```
PadLeft( <cString>                , ;  // Type:  C
         <nLength>                , ;  // Type:  N
         [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
       ) --> cPaddedString
```

#### Return
Returns a string of the length <nLength> filled to the left with the
specified character. When <nLength> is less than Len(<cString>) the
string is truncated on the left side.

#### See also
PadRight()

#### File info

**Dynamic library**

xbtbase2.dll

---

## PadRight()
Fills a string on the right side.

```
PadRight( <cString>                , ;  // Type:  C
          <nLength>                , ;  // Type:  N
          [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
        ) --> cString
```

#### Return
Returns a string of the length <nLength> filled to the right with the
specified character. When <nLength> is less than Len(<cString>) the
string is truncated on the right side.

#### See also
PadLeft()

#### File info

**Dynamic library**

xbtbase2.dll

---

## PosAlpha()
Retrieves the position of the first letter in a string.

```
PosAlpha( <cString>               , ;
          [<lNoLetter>]           , ;  // Default: .F.
          [<nIgnoreCharsFromLeft>]  ;  // Default: 0
        ) --> nPosition
```

#### Return
Returns the position of the first letter in a string.

#### Description
A letter is defined a character that would be changed by the function
Upper() and Lower() respectively. If <lNoLetter> is set .T. (true) the
function returns the position of the first character which is not a
letter.

#### See also
PosLower()
 

PosRange()
 

PosUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosChar()
Replaces a single character at a specified position in a string.

```
PosChar( <cString>              , ;  // Type:  C
         <cCharacter|nASCIICode>, ;  // Type: CN
         [<nPosition>]            ;  // Type:  N   Default: Len(<cString>)
       ) --> cResultString
```

#### Return
Returns the modified string.

#### See also
CharRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosDel()
Removes characters at a specified position in a string.

```
PosDel( <cString>    , ;
        [<nStartPos>], ;  // Default: Len( <cString> )
        <nDeleteLen>   ;
      ) --> cResultString
```

#### Return
Returns the modified string.

#### See also
AtRepl()
 

PosIns()
 

PosRange()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosDiff()
Determines the first position where two strings are different.

```
PosDiff( <cString1>              , ;
         <cString2>              , ;
         [<nIgnoreCharsFromLeft>]  ;  // Default: 0
       ) --> nPosition
```

#### Return
Returns the position of the first character which is different in both
strings or 0 if the strings are identical.

#### See also
PosEqual()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosEqual()
Determines the first position where two strings are equal.

```
PosEqual( <cString1>              , ;
          <cString2>              , ;
          [<nCompareChars>]       , ;
          [<nIgnoreCharsFromLeft>]  ;  // Default: 0
        ) --> nPosition
```

#### Return
Returns the position of the first character where both strings are
equal up to the number of <nCompareChars> or 0 if no match is found.

#### Description
The parameter <nCompareChars> defaults to the following expression:

```
   Min( Len(cString1), Len(cString2) )
```

#### See also
PosDiff()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosIns()
Inserts a character string into a string at a specified position.

```
PosIns( <cString>      , ;
        <cInsertString>, ;
        [<nPosition>]    ;  // Default: Len(<cString>)+1
      ) --> cResultString
```

#### Return
Returns the modified string.

#### See also
PosDel()
 

PosRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosLower()
Retrieves the position of the first lower case letter in a string.

```
PosLower( <cString>               , ;
          [<lNoLetter>]           , ;  // Default: .F.
          [<nIgnoreCharsFromLeft>]  ;  // Default: 0
        ) --> nPosition
```

#### Return
Returns the position of the first lower case letter in a string as a
numeric value.

#### Description
A lower case letter is defined a character that would be changed by the
function Upper(). If <lNoLetter> is set .T. (true) the
function returns the position of the first character which is not
changed by function Upper().

#### See also
PosAlpha()
 

PosRange()
 

PosUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosRange()
Retrieves the position of the first character out of a range found in
a string.

```
PosRange( <cRangeStartCharacter>  , ;
          <cRangeEndCharacter>    , ;
          <cString>               , ;
          [<lNotInRange>]         , ;  // Default: .F.
          [<nIgnoreCharsFromLeft>]  ;  // Default: 0
        ) --> nPosition
```

#### Return
Returns the position of the first character from a range of
characters found in a string.

#### Description
If parameter <lNotInRange> is set .T. (true) the function searches the
first character in <cString> which is outside the specified range of
characters.

#### See also
PosAlpha()
 

PosLower()
 

PosUpper()
 

RangeRem()
 

RangeRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosRepl()
Replaces characters in a string at a specified position.

```
PosRepl( <cString>    , ;
         <cReplace>   , ;
         [<nStartPos>]  ;
       ) --> cResultString
```

#### Return
Returns the modified string.

#### Description
If the parameter <nStartPos> is not specified the function replaces
Len( <cReplace> ) characters at the end of <cString>.

#### See also
PosDel()
 

PosIns()
 

PosRange()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PosUpper()
Retrieves the position of the first upper case letter in a string.

```
PosUpper( <cString>               , ;
          [<lNoLetter>]           , ;  // Default: .F.
          [<nIgnoreCharsFromLeft>]  ;  // Default: 0
        ) --> nPosition
```

#### Return
Returns the position of the first upper case letter in a string as a
numeric value.

#### Description
An upper case letter is defined a character that would be changed by the
function Lower(). If <lNoLetter> is set .T. (true) the
function returns the position of the first character which is not
changed by function Lower().

#### See also
PosAlpha()
 

PosLower()
 

PosRange()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RangeRem()
Deletes all characters in a string out of a range of specified characters.

```
RangeRem( <cRangeStartChar>, ;
          <cRangeEndChar>  , ;
          <cString>          ;
        ) --> cResultString
```

#### Return
Returns a string with all characters removed which are in the
specified range of characters.

#### See also
PosRange()
 

RangeRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RangeRepl()
Replaces a range of characters with a specified character.

```
RangeRepl( <cRangeStartChar>  , ;
           <cRangeEndChar>    , ;
           <cString>          , ;
           <cReplaceCharacter>  ;
         ) --> cResultString
```

#### Return
Returns a string with all characters replaced which are in the
specified range of characters.

#### See also
CharRepl()
 

PosRepl()
 

PosRange()
 

RangeRem()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RemAll()
Removes a specified character from the left and the right side of a
string.

```
RemAll( <cString>                , ;  // Type:  C
        [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
      ) --> cResultString
```

#### Return
Returns a string where the specified characters are removed from the
left and the right side of <cString>. If no character is specified the
result is identical to AllTrim().

#### See also
RangeRem()
 

RemLeft()
 

RemRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RemLeft()
Removes a specified character from the left side of a string.

```
RemLeft( <cString>                , ;  // Type:  C
         [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
       ) --> cResultString
```

#### Return
Returns a string where the specified characters are removed from the
left side of <cString>. If no character is specified the result is
identical to LTrim().

#### See also
RangeRem()
 

RemAll()
 

RemRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RemRight()
Removes a specified character from the right side of a string.

```
RemRight( <cString>                , ;  // Type:  C
          [<cCharacter|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
        ) --> cResultString
```

#### Return
Returns a string where the specified characters are removed from the
right side of <cString>. If no character is specified the result is
identical to RTrim().

#### See also
RangeRem()
 

RemAll()
 

RemLeft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ReplAll()
Replaces specified characters at the left and the right side of a
string.

```
ReplAll( <cString>                  , ;  // Type:  C
         <cReplaceChar|nReplaceChar>, ;  // Type: CN
         [<cSearchChar|nSearchChar>]  ;  // Type: CN   Default: Chr(32)
       ) --> cResultString
```

#### Return
Returns a string where all leading and trailing characters specified
with <cSearchChar> are replaced with <cReplaceChar>.

#### See also
ReplLeft()
 

ReplRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ReplLeft()
Replaces specified characters at the left side of a string.

```
ReplLeft( <cString>                  , ;  // Type:  C
          <cReplaceChar|nReplaceChar>, ;  // Type: CN
          [<cSearchChar|nSearchChar>]  ;  // Type: CN   Default: Chr(32)
        ) --> cResultString
```

#### Return
Returns a string where all leading characters specified with
<cSearchChar> are replaced with <cReplaceChar>.

#### See also
ReplAll()
 

ReplRight()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ReplRight()
Replaces specified characters at the right side of a string.

```
ReplRight( <cString>                  , ;  // Type:  C
           <cReplaceChar|nReplaceChar>, ;  // Type: CN
           [<cSearchChar|nSearchChar>]  ;  // Type: CN   Default: Chr(32)
         ) --> cResultString
```

#### Return
Returns a string where all trailing characters specified with
<cSearchChar> are replaced with <cReplaceChar>.

#### See also
ReplAll()
 

ReplLeft()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RestToken()
Restores the environment of the incremental tokenizer.

```
RestToken( <cTokenEnvironment> ;
         ) --> cNullString
```

#### Description
The parameter <cTokenEnvironment> is a string that is created by the
function SaveToken().

Note that it is not possible to restore a token environment from a
file!

#### See also
SaveToken()
 

TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SaveToken()
Saves the environment of the tokenizer.

```
SaveToken() --> cTokenEnvironment
```

#### Return
Returns a string containing the current environment of the tokenizer.

#### Description
The function is used for nested calls to TokenInit(). To restore the
environment after a nested call is complete the return value must be
passed to RestToken().

#### See also
RestToken()
 

TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetAtLike()
Sets the search mode for At???() functions

```
SetAtLike( [<nNewMode>] , ;  // Default: 0
           [<cWildCard>]  ;  // Default: "?"
         ) --> nOldMode
```

#### Return
Returns the SetAtAlike() mode that was current before the function was
called.

#### Parameters

**<nNewMode>
**

0 - Exact match, "wild card" character is ignored

1 - "wild card" character is used

**<cWildCard>
**

Single character to be used as "wild card" for character
comparisons in the parameter <cSearchString> of the
At???() functions.

Note that the asterisk "*" is not allowed.

#### See also
AfterAtNum()
 

AtAdjust()
 

AtNum()
 

AtRepl()
 

BeforAtNum()
 

NumAt()

#### File info

**Dynamic library**

xbtbase1.dll

---

## StrDiff()
Calculates the similarity of two strings (Levenshtein distance)

```
StrDiff( <cString1>        , ;
         <cString2>        , ;
         [<nReplaceWeight>], ;  // Default: 3
         [<nDeleteWeight>] , ;  // Default: 6
         [<nInsertWeight>]   ;  // Default: 1
       ) --> nSimilarity
```

#### Return
Returns a numeric value which indicates the similarity of two strings.
The lesser the value is the more similar are the strings.

#### Description
The underlying algorithm of StrDiff() weighs the operations REPLACE,
DELETE and INSERT which are needed to make two strings equal. By
default the operation DELETE is the "most expensive" one and has the
highest weighing factor. The function checks which operations are
needed to make the two passed strings equal and adds the factors for
the required operations. The sum of the weighing factors for the
required operations is returned.

#### See also
SetAtLike()

#### File info

**Dynamic library**

xbtbase1.dll

---

## StrSwap()
Exchanges characters between two strings.

```
StrSwap( <cString1>, ;
         <cString2>  ;
       ) --> ""
```

#### Description
At least one parameter must be passed by reference. The function
replaces characters of <cString1> with those of <cString2> and vice
versa up to the length of the shorter string.

#### File info

**Dynamic library**

xbtbase1.dll

---

## TabExpand()
Replaces a tab with a specified number of another character.

```
TabExpand( <cString>               , ;  // Type:  C
           [<nTabWidth>]           , ;  // Type:  N   Default: 8
           [<cFillChar|nASCIICode>]  ;  // Type: CN   Default: Chr(32)
         ) --> cResultString
```

#### Return
Returns a string with all tabs (Chr(9)) being changed to the result of
Replicate( <cFillChar|nASCIICode>, <nTabWidth> ).

#### See also
TabPack()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TabPack()
Replaces multiple occurrances of a character with a tab (= Chr(9)).

```
TabPack( <cString>               , ;  // Type:  C
         [<nTabWidth>]           , ;  // Type:  N  Default: 8
         [<cFillChar|nASCIICode>]  ;  // Type: CN  Default: Chr(32)
       ) --> cResultString
```

#### See also
TabExpand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Token()
Retrieves the n-th token from a string.

```
Token( <cString>      , ;
       [<cDelimiter>] , ;
       [<nWhichToken>], ;
       [<nSkipStep>]    ;  // Default: 0
     ) --> cToken
```

#### Return
Returns the <nWhichToken>th token from a string.

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string with the following characters:

```
   CHR() -  0, 9, 10, 13, 26, 32, 138, 141
   plus  -  ,.;:!?/\<>()#&%+-*
```
All parts of a string which are separated by a character of
<cDelimiter> are recognized as token.

The parameter <nWhichToken> defaults to the last token in <cString>.

<nSkipStep> defines after how many characters Token() returns
even if a token is empty.

#### See also
AtToken()
 

NumToken()
 

TokenInit()
 

TokenLower()
 

TokenSep()
 

TokenUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenAt()
Retrieves the position of the token found with TokenNext().

```
TokenAt( <lNextDelimiter> ;  // Default: .F.
       ) --> nPosition
```

#### Return
<lNextDelimiter> == .F.

Returns the position of the token found with TokenNext()

<lNextDelimiter> == .T.

Returns the position of the delimiter following the token
found with TokenNext()

#### See also
TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenEnd()
Checks whether tokens still can be found with TokenNext().

```
TokenEnd() --> lTokenEnd
```

#### Return
Returns .T. as long as TokenNext() will return a token, otherwise .F.

#### See also
TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenInit()
Prepares a string for the incremental tokenizer.

```
TokenInit( [<@cString>]  , ;
           [<cDelimiter>], ;
           [<nSkipStep>]   ;  // Default: 0
         ) --> lSuccess
```

#### Return
Returns .T. if the string could be initialized for the tokenizer
otherwise .F.

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string with the following characters:

```
   CHR() - 0, 9, 10, 13, 26, 32, 138, 141
   plus  - ,.;:!?/\<>()#&%+-*
```
All parts of a string which are separated by a character of
<cDelimiter> are recognized as token. If two delimiters are adjacent
to each other the token is empty (a null string).

<nSkipStep> defines after how many characters TokenNext() returns
even if a token is empty.

NOTES:

The parameter <cString> must be passed by reference. It is prepared
for the tokenizer by exchanging all possible delimiting characters
with the first character of <cDelimiter>. This enhances performance
considerably. If <cString> is needed after tokenizing is complete a
copy of it should be passed to TokenInit(). The function alters
<cString>.

Calling TokenInit() without a parameter resets the tokenizer to the
beginning of <cString>.

#### See also
RestToken()
 

SaveToken()
 

TokenEnd()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenLower()
Changes the first character of tokens to lower case.

```
TokenLower( <cString>     , ;
            [<cDelimiter>], ;
            [<nCount>]      ;
          ) --> cResultString
```

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string with the following characters:

```
   CHR() - 0, 9, 10, 13, 26, 32, 138, 141
   plus  - ,.;:!?/\<>()#&%+-*
```
The parameter <nCount> defaults to the total number of tokens in
<cString> (the first character of all tokens will be changed to lower
case).

#### See also
AtToken()
 

NumToken()
 

Token()
 

TokenUpper()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenNext()
Retrieves the next token from a string.

```
TokenNext( @<cTokenInitString> ;
         ) --> cToken
```

#### Return
Returns the next token from a string that was prepared for the
incremantal tokenizer with TokenInit().

#### Description
For maximum performance the parameter <cTokenInitString> should be passed
by reference to the function.

#### See also
RestToken()
 

SaveToken()
 

TokenAt()
 

TokenInit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenSep()
Retrieves the delimiter of a token.

```
TokenSep( [<lRightDelimiter>] ;  // Default: .F.
        ) --> cDelimiter
```

#### Return
Returns the delimiting character of a token which was retrieved using
the function Token(). By default the left delimiter is returned. If
<lRightDelimiter> is set .T. the function returns the delimiting
character to the right of the token.

#### Description
Note that TokenSep() can not be used with the incremental tokenizer
(-> TokenInit() and TokenNext()). In this case the function TokenAt()
must be used to determine the position of the delimiting characters:

```
  Position of left  delimiter:  TokenAt() - 1
  Position of right delimiter:  TokenAt(.T.)
```

#### See also
Token()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TokenUpper()
Changes the first character of tokens to upper case.

```
TokenUpper( <cString>     , ;
            [<cDelimiter>], ;
            [<nCount>]      ;
          ) --> cResultString
```

#### Description
<cDelimiter> is a string containing token delimiters. It defaults to a
string with the following characters:

```
   CHR() -  0, 9, 10, 13, 26, 32, 138, 141
   plus  -  ,.;:!?/\<>()#&%+-*
```
The parameter <nCount> defaults to the total number of tokens in
<cString> (the first character of all tokens will be changed to upper
case).

#### See also
AtToken()
 

NumToken()
 

Token()
 

TokenLower()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ValPos()
Retrieves the numeric value of a character at a specified position in
a string.

```
ValPos( <cString>    , ;
        [<nPosition>]  ;
      ) --> nDigit
```

#### Return
Returns the numeric value of the character (digit) found at the position
<nPosition> in <cString>. If the character is not a
digit or <nPosition> is larger than Len(<cString>) the function
returns 0.

#### See also
AscPos()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WordOne()
Removes multiple words (2 byte sequences) in a string.

```
WordOne( [<cWord>], ;
         <cString>  ;
       ) --> cResultString
```

#### Return
Returns a string with all consecutive occurrances of one word (2 byte
sequence) are reduced to one word.

#### Description
If <cWord> is not specified all words (2 byte sequence) which are
found multiply in consecutive order are reduced to one word.

#### See also
CharOne()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WordOnly()
Removes all words (2 byte sequence) from a string not defined in a
word list.

```
WordOnly( <cWordString>, ;
          <cString>      ;
        ) --> cResultString
```

#### Return
Returns a string where all words (2 byte sequence) are removed which
do not exist in <cWordString>.

#### See also
CharOnly()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WordRepl()
Replaces words (2 byte sequences) in a string with a specified word.

```
WordRepl( <cSearchWords>   , ;
          <cString>        , ;
          <cReplaceWords>  , ;
          [<lSkipTwoBytes>]  ;  // Default: .F.
        ) --> cResultString
```

#### Return
Returns a string where the words defined with <cSearchWords> are
replaced with the corresponding word specified with <cReplaceWords>.

#### Description
When the parameter <lSkipTwoBytes> is set .T. the function skips
wordwise (two bytes) through <cString>. By default it skips character
by character through <cString>.

#### See also
CSetAtMuPa()
 

CharRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WordSwap()
Swaps adjacent words (2 byte sequences) in a string.

```
WordSwap( <cString>     , ;
          [<lSwapBytes>]  ;  // Default: .F.
        ) --> cResultString
```

#### Return
Returns a string where all adjacent words (2 byte sequences) have been
swapped: "ABcdEFgh" -> "cdABghEF"

If <lSwapBytes> is set .T. the bytes of a word are swapped, too:
"ABcdEFgh" -> "dcBAhgFE"

#### See also
CharSort()
 

CharSwap()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WordToChar()
Replaces words (2 byte sequence) with characters (1 byte)

```
WordToChar( <cWordList>     , ;
            <cString>       , ;
            <cCharacterList>  ;
          ) --> cResultString
```

#### Return
Returns a string where all words (2 byte sequence) defined with
<cWordList> are replaced with the corresponding character specified
with <cCharacterList>.

#### See also
CSetAtMuPa()
 

CharRepl()
 

WordRepl()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Numbers and Bits
This section lists the numeric and bit oriented functions of XbToolsIII.
All are compatible to CA-Tools III.

---

## BitToC()
Converts bits set in an integer to characters.

```
BitToC( <nInteger>      , ;
        [<cBitPattern>] , ;
        [<lBlankSpaces>]  ;  // Default: .F.
      ) --> cResultString
```

#### Return
Returns a string containing all characters from <cBitPattern> which
are found at the same position of a bit set in <nInteger>. When
<lBlankSpaces> is set .T. all charcters found at a position of a bit
not set are converted to blank spaces.

#### Description
<nInteger> must be in the range of 0 to 65535.

<cBitPattern> may contain a maximum of 16 characters.

#### See also
CtoBit()
 

CtoN()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Celsius()
Converts degrees Fahrenheit to Celsius.

```
Celsius( <nFahrenheit> ;
       ) --> nCelsius
```

#### See also
Fahrenheit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ClearBit()
Sets one or more bits of a number to 0.

```
ClearBit( <nNumber|cHex>  , ;  // Type: NC
          [<nBitPos1>]    , ;  // Type:  N
          [<...nBitPos32>]  ;  // Type:  N
        ) --> nNewValue
```

#### Return
Returns a number with the bits at the specified positions set to 0.

#### Description
<nNumber> is a 32 bit integer which may be specified alternatively as
a string coded as a hexadecimal number.

#### See also
IsBit()
 

NumAND()
 

NumNOT()
 

NumOR()
 

NumXOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CtoBit()
Converts a string to an integer

```
CtoBit( <cString>    , ;
        <cBitPattern>  ;
      ) --> nInteger
```

#### Description
The function searches each character of <cString> in <cBitPattern>. If
a character is found the bit at the corresponding position of the
return value is set to 1.

#### See also
BitToC()
 

NtoC()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CtoF()
Converts an 8 byte string to a floating point number

The function is **deprecated.** Use the function
Bin2F()
instead.

```
CtoF( <cFloatNumber> ;
    ) --> nFloatNumber
```

#### See also
FtoC()
 

XtoC()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CtoN()
Converts a string to an integer of the specified base.

```
CtoN( <cDigits>           , ;
      [<nBase>]           , ;  // Default: 10
      [<lNegativeNumbers>]  ;  // Default: .F.
    ) --> nInteger
```

#### Description
<cDigits> is the string to be converted. It may contain all characters
which are allowed for the specified base. For example, if <nBase> is
16 the characters "0123456789ABCDEF" are allowed. The range for
<nBase> is 2 to 32. When <lNegativeNumbers> is set .T. the function
considers a minus sign.

#### See also
NtoC()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Exponent()
Calculates the exponent of a floating point number (base 2).

```
Exponent( <nFloatNumber> ;
        ) --> nExponent
```

#### See also
Mantissa()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Fahrenheit()
Converts degrees Celsius to Fahrenheit.

```
Fahrenheit( <nCelsius> ;
          ) --> nFahrenheit
```

#### See also
Celsius()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FtoC()
Converts a floating point number to an 8 byte string.

The function is **deprecated.** Use the function
instead.

```
FtoC( <nFloatNumber> ;
    ) --> cFloatNumber
```

#### See also
CtoF()
 

XtoC()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Infinity()
Returns the largest possible number (2**1023)

```
Infinity() --> nLargestNumber
```

#### See also
Exponent()
 

Mantissa()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IntNeg()
Converts an unsigned integer to a signed integer.

```
IntNeg( <nUnsigned|cHexUnsigned>, ;  // Type: NC
        [<l32BitInteger>]         ;  // Type:  L   Default: .F.
      ) --> nSignedInteger
```

#### Return
Returns a signed integer or 0 in case of an error.

#### Description
<nUnsigned> is a 16 or 32 bit integer which may be specified
alternatively as a string coded as a hexadecimal number.

#### See also
IntPos()
 

NumAND()
 

NumOR()
 

NumXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IntPos()
Converts a signed integer to an unsigned integer.

```
IntPos( <nSigned|cHexSigned>, ;  // Type: NC
        [<l32BitInteger>]     ;  // Type:  L   Default: .F.
      ) --> nUnsigned
```

#### Return
Returns an unsigned integer.

#### Description
<nSigned> is a 16 or 32 bit integer which may be specified
alternatively as a string coded as a hexadecimal number.

#### See also
IntNeg()
 

NumAND()
 

NumOR()
 

NumXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsBit()
Checks whether a bit is set at a specified position.

```
IsBit( <nInteger|cHex>, ;  // Type: NC
       [<nBitPos>]      ;  // Type:  N   Default: 1
     ) --> lBitIsSet
```

#### Description
<nInteger> is 32 bit integer which may be specified alternatively as a
string coded as a hexadecimal number.

<nBitPos> defaults to the lowest ordered bit and may be in the range
of 1 to 32.

#### See also
NumAND()
 

NumNOT()
 

NumOR()
 

NumXOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## LtoN()
Converts a logic to a numeric value.

```
LtoN( [<lValue>] ;  // Default: .F.
    ) --> nLogicValue
```

#### Return
Returns 1 for .T. and 0 for .F.

#### See also
CtoN()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Mantissa()
Calculates the mantissa of a floating point number (base 2).

```
Mantissa( <nFloatNumber> ;
        ) --> nMantissa
```

#### See also
Exponent()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NtoC()
Converts an integer to a string of digits for a specified base.

```
NtoC( <nUnsigned|cHex>  , ;  // Type: NC
      [<nBase>]         , ;  // Type:  N   Default: 10
      [<nLength>]       , ;  // Type:  N
      [<cFillCharacter>]  ;  // Type:  C   Default: Chr(32)
    ) --> cString
```

#### Return
Returns a string containing the digit representation of the integer
for the specified base. In case of an error the string contains only
asterisks.

#### Description
<nUnsigned> is a 32 bit integer which may be specified alternatively
as a string coded as a hexadecimal number.

<nLength> defaults to the necessary number of characters.

#### See also
CtoN()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumAND()
Bitwise AND for a list of 16 bit integers.

```
NumAND( <nInteger1|cHex1>     , ;  // Type: NC
        <nInteger2|cHex2>     , ;  // Type: NC
        [<...nIntegerN|cHexN>]  ;  // Type: NC
      ) --> nANDed_Integer
```

#### Return
Returns an integer as the result of bitwise ANDing the parameters.

#### Description
<nInteger1> ... <nIntegerN> are 16 bit integers which may be specified
alternatively as strings coded as hexadecimal numbers.

#### See also
IsBit()
 

NumNOT()
 

NumOR()
 

NumXOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumCount()
Increments or sets the start value of the internal counter.

```
NumCount( [<nIncrement|nStartValue>], ;  // Default: 0
          [<lStartValue>]             ;  // Default: .F.
        ) --> nCounter
```

#### Return
Returns the internal counter as a numeric value.

#### Description
The function maintains an internal numeric counter.

If the function is called without a parameter it returns the counter
without incrementing it.

When <lStartValue> is set .T. the internal counter is set to the first
parameter, otherwise the counter is incremented by the first
paramenter.

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumHigh()
Retrieves the high byte of a 16 bit integer.

```
NumHigh( <nInteger|cHex> ;  // Type: NC
       ) --> nHighByte
```

#### Return
Returns the high byte of a 16 bit integer as a numeric value.

#### Description
<nInteger> is a 16 bit integer which may be specified alternatively as
a string coded as a hexadecimal number.

#### See also
NumLow()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumLow()
Retrieves the low byte of a 16 bit integer.

```
NumLow( <nInteger|cHex> ;  // Type: NC
      ) --> nLowByte
```

#### Return
Returns the low byte of a 16 bit integer as a numeric value.

#### Description
<nInteger> is a 16 bit integer which may be specified alternatively as
a string coded as a hexadecimal number.

#### See also
NumHigh()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumMirr()
Mirrors 8 or 16 bits of a 16 bit integer.

```
NumMirr( [<nInteger|cHex>] , ;  // Type: NC
         [<lEightBitsOnly>]  ;  // Type:  L   Default: .F.
       ) --> nInteger
```

#### Return
Returns an integer with the bits of the low byte set in reversed order.

#### Description
<nInteger> is a 16 bit integer which may be specified alternatively as
a string coded as a hexadecimal number.

#### See also
NumAND()
 

NumHigh()
 

NumLow()
 

NumNOT()
 

NumOR()
 

NumRoL()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumNOT()
Bitwise NOT of a 16 bit integer.

```
NumNOT( <nInteger|cHex> ;  // Type: NC
      ) --> nNOTed_Integer
```

#### Return
Returns an integer as the result of bitwise NOTing the parameter.

#### Description
<nInteger> is 16 bit integer which may be specified alternatively as a
string coded as a hexadecimal number.

#### See also
IsBit()
 

NumAND()
 

NumOR()
 

NumXOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumOR()
Bitwise OR for a list of 16 bit integers.

```
NumOR( <nInteger1|cHex1>     , ;  // Type: NC
       <nInteger2|cHex2>     , ;  // Type: NC
       [<...nIntegerN|cHexN>]  ;  // Type:
     ) --> nORed_Integer
```

#### Return
Returns an integer as the result of bitwise ORing the parameters.

#### Description
<nInteger1> ... <nIntegerN> are 16 bit integers which may be specified
alternatively as strings coded as hexadecimal numbers.

#### See also
IsBit()
 

NumAND()
 

NumNOT()
 

NumXOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumRoL()
Left rotation of a 16 bit integer.

```
NumRoL( <nInteger1|cHex1>  , ;  // Type: NC
        [<nInteger2|cHex2>], ;  // Type: NC
        [<lEightBitsOnly>]   ;  // Type:  L   Default: .F.
      ) --> nLeftRotatedInteger
```

#### Description
<nInteger1> is a 16 bit integer which may be specified alternatively
as a string coded as a hexadecimal number. This integer is left
rotated.

<nInteger2> specifies how many rotations are to be performed.

It must be in the range of 1 to 15 (lEightBitsOnly == .F.) or

1 to 7 (lEightBitsOnly == .T.).

#### See also
NtoC()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumXOR()
Bitwise XOR of two 16 bit integers.

```
NumXOR( <nInteger1|cHex1>, ;  // Type: NC
        <nInteger2|cHex2>  ;  // Type: NC
      ) --> nXORed_Integer
```

#### Return
Returns an integer as the result of bitwise XORing the parameters.

#### Description
<nInteger1> and <nInteger2> are 16 bit integers which may be specified
alternatively as strings coded as hexadecimal numbers.

#### See also
IsBit()
 

NumAND()
 

NumNOT()
 

NumOR()
 

SetBit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Rand()
Calculates random numbers between 0 and 1.

```
Rand( [<nStartValue>] ;  // Default: 1
    ) --> nRandomNumber
```

#### Return
Returns a random number in the range between 0 and 1.

#### Description
When the function is called repeatedly without a parameter it produces
the same series of random numbers for the same initial <nStartValue>.

When <nStartValue> is 0 or less for repeated calls the system time
will be used to calculate different random numbers.

#### See also
Random()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Random()
Calculates random numbers as 16 bit integers.

```
Random( [<lSignedInteger>] ;  // Default: .F.
      ) --> nRandomInteger
```

#### Return
Returns a 16 bit random number in the range of 0 to 65535. If
<lSignedInteger> is set .T. the range is -32768 to +32767.

#### See also
Rand()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetBit()
Sets one or more bits of an integer to 1.

```
SetBit( <nInteger|cHex> , ;  // Type: NC
        <nBitPos1>      , ;  // Type:  N
        [<...nBitPos32>]  ;  // Type:  N
      ) --> nNewValue
```

#### Return
Returns an integer with the bits set at the specified position(s).

#### Description
<nInteger> is a 16 or 32 bit integer which may be specified
alternatively as a string coded as a hexadecimal number.

#### See also
IsBit()
 

NumAND()
 

NumNOT()
 

NumOR()
 

NumXOR()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Video Functions
Few video functions of CA-Tools III which directly access the hardware
under DOS are not supported in XbToolsIII. Note that font functions
can only be used in full text mode sessions.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| EgaPalette() | FontLoad() |
| FontSelect() | NumCol() |
| GetVgaPal() | VideoSetup() |
| MoniSwitch() |  |
| VgaPalette() |  |

---

## CharPix()
Determines the number of pixel rows used to display characters.

```
CharPix() --> nPixelRows
```

#### Description
This function is not supported under Windows.

#### See also
FontLoad()
 

SetCursor()
 

SetFont()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CharWin()
Replaces characters on the screen.

```
CharWin( [<nTop>]             , ;  // Type:  N   Default: 0
         [<nLeft>]            , ;  // Type:  N   Default: 0
         [<nBottom>]          , ;  // Type:  N   Default: MaxRow()
         [<nRight>]           , ;  // Type:  N   Default: MaxCol()
         [<cNewChar|nNewChar>], ;  // Type: CN   Default: GetClearB()
         [<cOldChar|nOldChar>]  ;  // Type: CN
       ) --> cNullString
```

#### Description
The function replaces Chars in the specified area on the screen.
When no coordinates are given the entire screen will be processed.

With <cOldChar> a single Char may be specified which will be
replaced by <cNewChar>. Both parameters can be given as a
Char or its numeric ASCII code. If <cOldChar> is omitted all
Chars on the screen will be replaced.

#### See also
ColorWin()
 

SetClearB()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ClearEol()
Clears a row on the screen beginning at a specified position.

```
ClearEol( [<nRow>]                 , ;  // Type:  N  Default: Row()
          [<nColumn>]              , ;  // Type:  N  Default: Col()
          [<cColorAttr|nColorAttr>], ;  // Type: CN  Default: GetClearA()
          [<cClearChar|nClearChar>]  ;  // Type: CN  Default: GetClearB()
        ) --> cNullString
```

#### See also
ClEol()
 

SetClearA()
 

SetClearB()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ClearSlow()
Clears the screen with delay (imploding effect).

```
ClearSlow( <nMilliSecondsDelay>     , ; // Type:  N
           [<nTop>]                 , ; // Type:  N  Default: 0
           [<nLeft>]                , ; // Type:  N  Default: 0
           [<nBottom>]              , ; // Type:  N  Default: MaxRow()
           [<nRight>]               , ; // Type:  N  Default: MaxCol()
           [<cClearChar|nClearChar>]  ; // Type: CN  Default: GetClearB()
         ) --> cNullString
```

#### See also
SetClearB()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ClearWin()
Clears (part of) the screen.

```
ClearWin( [<nTop>]                 , ; // Type:  N  Default: 0
          [<nLeft>]                , ; // Type:  N  Default: 0
          [<nBottom>]              , ; // Type:  N  Default: MaxRow()
          [<nRight>]               , ; // Type:  N  Default: MaxCol()
          [<cColorAttr|nColorAttr>], ; // Type: CN  Default: GetClearA()
          [<cClearChar|nClearChar>]  ; // Type: CN  Default: GetClearB()
        ) --> cNullString
```

#### Description
Note: The cursor position remains unchanged when calling ClearWin().

#### See also
ClWin()
 

SetClearA()
 

SetClearB()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ClEol()
Clears a row on the screen in black beginning at a specified position.

```
ClEol( [<nRow>]   , ;  // Default: Row()
       [<nColumn>]  ;  // Default: Col()
     ) --> cNullString
```

#### Description
Note: The cursor position remains unchanged when calling ClEol().

#### See also
ClWin()
 

ClearEol()
 

ClearWin()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ClWin()
Clears (part of) the screen in black.

```
ClWin( [<nTop>]   , ;  // Default: Row()
       [<nLeft>]  , ;  // Default: Col()
       [<nBottom>], ;  // Default: MaxRow()
       [<nRight>]   ;  // Default: MaxCol()
     ) --> cNullString
```

#### Description
Note: The cursor position remains unchanged when calling ClWin().

#### See also
ClEol()
 

ClearEol()
 

ClearWin()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ColorRepl()
Replaces color attributes.

```
ColorRepl( [<cNewAttr|nNewAttr>], ;  // Type: CN   Default: GetClearA()
           [<cOldAttr|nOldAttr>]  ;  // Type: CN
         ) --> cNullString
```

#### Description
The parameters may be specified as color strings (like "W/N") or as
numeric color attributes (see ColorToN()). If <cOldAttr> is
omitted all color attributes on the entire screen are replaced.

#### See also
ColorToN()
 

ColorWin()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ColorToN()
Converts a color string to a numeric color attribute.

```
ColorToN( <cAttribute> ;
        ) --> nAttribute
```

#### See also
NtoColor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ColorWin()
Replaces a color attribute in a specified area on the screen.

```
ColorWin( [<nTop>]             , ;  // Type:  N   Default: 0
          [<nLeft>]            , ;  // Type:  N   Default: 0
          [<nBottom>]          , ;  // Type:  N   Default: MaxRow()
          [<nRight>]           , ;  // Type:  N   Default: MaxCol()
          [<cNewAttr|nNewAttr>], ;  // Type: CN   Default: GetClearA()
          [<cOldAttr|nOldAttr>]  ;  // Type: CN
        ) --> cNullString
```

#### Description
The parameters for the color attributes may be specified as color
strings (like "W/N") or as numeric color attributes (see ColorToN()).
If <cOldAttr> is omitted all color attributes in the specified
screen area are replaced.

Note: The cursor position remains unchanged when calling ColorWin().

#### See also
ColorRepl()
 

ColorToN()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Enhanced()
Selects the enhanced color (2nd color) of SetColor().

```
Enhanced() --> cNullString
```

#### See also
Standard()
 

UnSelected()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileScreen()
Reads the contents of a screen from a file.

```
FileScreen( <cFileName>, ;
            [<nOffSet>]  ;  // Default: 0
          ) --> nBytesRead
```

#### Return
Returns the number of bytes read (usually 4000 for a 80 by 25 screen)

#### Description
If multiple screens are saved to a file using ScreenFile() an offset
of (nScreenNumber-1) * 4000 bytes must be specified for <nOffSet> to
read consecutive screens from the file.

#### See also
ScreenFile()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FontLoad()
Loads EGA or VGA fonts from a file.

```
FontLoad( <cFileName>                       , ; // Type:  C
          [<nFontArea>]                     , ; // Type:  N  Default: 1
          [<nCharOffSet|lChangePixelHeight>], ; // Type: NL  Default: 0
          [<nNumberOfChars>]                  ; // Type:  N  Default: 256
        ) --> nErrorCode
```

#### Return

| Possible return values of FontLoad() |  |
|---|---|
| Value | Description |
| 0 | Font is loaded |
| -1 | Invalid font area specified |
| -2 | Not possible in this video mode |
| -3 | File not found |

#### Description
<nFontArea>

Currently only font area 1 is supported.

<nCharOffSet>

If the 3rd parameter is numeric it specifies the number of
characters of the loaded font to be ignored.

If this parameter is .T. the video mode is adjusted to the
pixel height of the loaded font if necessary.

<nNumberOfChars>

Specifies the number of characters beginning at <nCharOffSet>+1
to be used. If the 3rd parameter is not numeric the 4th parameter
is ignored.

This function is not supported under Windows.

#### See also
CharPix()
 

FontReset()
 

GetFont()
 

SetFont()
 

SetScrMode()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FontReset()
Discards all loaded fonts and resets the font to system default.

```
FontReset() --> lReset
```

#### Description
This function is not supported under Windows.

#### See also
FontLoad()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FontRotate()
Mirrors or rotates characters of a font.

```
FontRotate( <cFontString>   , ;
            <nDirection>    , ;
            [<nPixelHeight>], ;  // Default: CharPix()
            [<nStart>]        ;  // Default: 0
          ) --> cNewFontString
```

#### Return
Returns the modified font as a string.

#### Description
<cFontString>

This parameter is the return value of GetFont()

<nDirection> =

1 --> Rotates characters 90° counter clockwise

2 --> Mirrors characters vertically

3 --> Mirrors characters horizontally

<nPixelHeight>

Is only relevant for <nDirection> == 1 or 3

<nStart>

Is only relevant for <nDirection> == 1

This function is not supported under Windows.

#### See also
GetFont()
 

SetFont()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetClearA()
Retrieves the default color attribute for clearing the screen.

```
GetClearA() --> nClearAttribute
```

#### Return
Returns the default color attribute for clearing the screen as a
numeric value.

#### See also
SetClearA()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetClearB()
Retrieves the default character attribute for clearing the screen.

```
GetClearB() --> nClearCharacter
```

#### Return
Returns the default character attribute for clearing the screen as a
numeric value.

#### See also
SetClearB()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetFont()
Copies the current font into a string.

```
GetFont( [<nFont>] ;  // Default: 1
       ) --> cFontString
```

#### Description
Note that only one font area is supported in XbToolsIII.

This function is not supported under Windows.

#### See also
FontLoad()
 

SetFont()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetScrStr()
Retrieves the screen string for hidden screen output.

```
GetScrStr() --> cHiddenScreen
```

#### Return
Returns the screen string for hidden screen output. Note that this
requires a previous call to SetScrStr(.T.). Once SetScrStr(.F.) is
called a null string is returned.

#### Description
The expression RestScreen(0, 0, MaxRow(), MaxCol(), cHiddenScreen)
displays the hidden output on the physical screen.

#### See also
MaxCol()
 

MaxRow()
 

SetScrStr()

#### File info

**Dynamic library**

xbtbase1.dll

---

## InvertAttr()
Inverts the foreground and the background color of a color attribute.

```
InvertAttr( <cColorAttr|nColorAttr> ;  // Type: CN
          ) --> nInvertedAttribute
```

#### Description
The parameter may be specified as color string (like "W/N") or as
numeric color attribute.

#### See also
NtoColor()
 

ScreenAttr()

#### File info

**Dynamic library**

xbtbase1.dll

---

## InvertWin()
Inverts the foreground and the background color on the screen.

```
InvertWin( [<nTop>]   , ;  // Default: 0
           [<nLeft>]  , ;  // Default: 0
           [<nBottom>], ;  // Default: MaxRow()
           [<nRight>]   ;  // Default: MaxCol()
         ) --> cNullString
```

#### See also
InvertAttr()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsCga()
Checks whether a CGA graphics card can be emulated.

```
IsCga() --> lCGA_Exists
```

#### Description
The function checks whether the CGA graphics mode can be
emulated. Note that IsCGA() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsEGA()
Checks whether an EGA graphics card can be emulated.

```
IsEGA() --> lEGA_Exists
```

#### Description
The function checks whether the EGA graphics mode can be
emulated. Note that IsEGA() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsHercules()
Checks whether a Hercules graphics card can be emulated.

```
IsHercules() --> lHercules_Exists
```

#### Description
The function checks whether the Hercules graphics mode can
be emulated. Note that IsHercules() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsMCGA()
Checks whether a MCGA graphics card can be emulated.

```
IsMCGA() --> lMCGA_Exists
```

#### Description
By default the function checks whether the MCGA graphics mode can be
emulated. Note that IsMCGA() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsMono()
Checks whether a Monochrome graphics card can be emulated.

```
IsMono() --> lMonochrome_Exists
```

#### Description
The function checks whether a monochrome graphics mode can
be emulated. Note that IsMono() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

Monochrome()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsPGA()
Checks whether a PGA graphics card can be emulated.

```
IsPGA() --> lPGA_Exists
```

#### Description
The function checks whether the PGA graphics mode can be
emulated. Note that IsPGA() ignores any parameter passed which is
different from its CA-Tools III complement.

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsVGA()
Checks whether a VGA graphics card is installed.

```
IsVGA() --> lVGA_IsInstalled
```

#### See also
GetMode()
 

VideoType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## MaxFont()
Determines the maximum number of font areas.

```
MaxFont() --> 1
```

#### Return
Since only one font area is supported in XbToolsIII the function
always returns 1.

#### Description
This function is not supported under Windows.

#### See also
FontLoad()
 

SetFont()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NtoColor()
Converts a numeric color attribute to a string.

```
NtoColor( <nColorAttribute> , ;
          [<lColorsAsChars>]  ;  // Default: .F.
        ) --> cAttribute
```

#### Return
By default the function returns a string with the foreground and
background colors coded as digits (eg: "0/7"). If the second parameter
is set .T. the function uses letters for colors (eg: "N/W")

#### See also
ColorToN()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumCol()
Retrieves the maximum number of useable screen columns

```
NumCol() --> nMaxCol
```

#### See also
Cga40()
 

MaxCol()
 

MaxRow()
 

SetMaxCol()

#### File info

**Dynamic library**

xbtbase2.dll

---

## NumColors()
Determines the number of available colors

```
NumColors() --> nColorCount
```

#### Return
Function NumColors() returns a numeric value that specifies the
maximum number of available colors for the current video mode.

| Return values of NumColors() |  |
|---|---|
| Value | Colors |
| *) under Windows, the return value is always 4 |  |
| 0 | Monochrome |
| 1 | 2 colors |
| 2 | 4 colors |
| 4 *) | 16 colors |
| 8 | 256 colors |

#### See also
IsMono()
 

IsVGA()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RestCursor()
Restores position and shape of the screen cursor.

```
RestCursor( <nSavedCursor> ;
          ) --> cNullString
```

#### Description
Parameter <nSavedCursor> is a return value of the function
SaveCursor().

#### See also
SaveCursor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SaveCursor()
Saves the current cursor position and shape.

```
SaveCursor() --> nSavedCursor
```

#### Return
Returns a numeric value that is to be passed to RestCursor() in order
to restore the current cursor settings.

#### See also
RestCursor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SayDown()
Outputs a string vertically downwards.

```
SayDown( <cString>             , ;
         [<nMilliSecondsDelay>], ;  // Default: 4
         [<nRow>]              , ;  // Default: Row()
         [<nColumn>]             ;  // Default: Col()
       ) --> cNullString
```

#### Description
The function displays a string vertically downwards and allows a
delayed output of each character. The cursor position (Row() and
Col()) remains unchanged.

#### See also
SayMoveIn()
 

SaySpread()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SayMoveIn()
Outputs a string on the screen using a "move in" effect.

```
SayMoveIn( <cString>             , ;
           [<nMilliSecondsDelay>], ;  // Default: 4
           [<nRow>]              , ;  // Default: Row()
           [<nColumn>]           , ;  // Default: Col()
           [<lFromRight>]          ;  // Default: .F.
         ) --> cNullString
```

#### See also
SaveCursor()
 

SayDown()
 

SaySpread()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SayScreen()
Displays a string on screen without changing existing color attributes.

```
SayScreen( <cString>  , ;
           [<nRow>]   , ;  // Default: Row()
           [<nColumn>]  ;  // Default: Col()
         ) --> cNullString
```

#### Description
Note: The cursor position remains unchanged when calling SayScreen().

#### File info

**Dynamic library**

xbtbase1.dll

---

## SaySpread()
Outputs a string on the screen using a "spread" effect.

```
SaySpread( <cString>             , ;
           [<nMilliSecondsDelay>], ;  // Default: 4
           [<nRow>]              , ;  // Default: Row()
           [<nColumn>]             ;  // Default: Col()
         ) --> cNullString
```

#### See also
SayDown()
 

SayMoveIn()

#### File info

**Dynamic library**

xbtbase2.dll

---

## ScreenAttr()
Determines the color attribute at a specified position on the screen.

```
ScreenAttr( [<nRow>]   , ;  // Default: Row()
            [<nColumn>]  ;  // Default: Col()
          ) --> nColorAttribute
```

#### See also
InvertAttr()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ScreenFile()
Writes the current contents of the screen to a file.

```
ScreenFile( <cFileName>      , ;
            [<lAppendToFile>], ;  // Default: .F.
            [<nWriteOffSet>] , ;  // Default: FileSize
            [<lTruncateFile>]  ;  // Default: .F.
          ) --> nBytesWritten
```

#### Description
If <lAppendToFile> is set .T. the SaveScreen() string is written to
the file beginning at the position <nWriteOffSet>.

When the file pointer is not at the end of file after writing and
<lTruncateFile> is set .T. the file size is reduced to the current
file pointer position.

#### File info

**Dynamic library**

xbtbase2.dll

---

## ScreenMark()
Searches strings on the screen and marks them with a color attribute.

```
ScreenMark( <cSearchString>        , ;  // Type:  C
            <cColorAttr|nColorAttr>, ;  // Type: CN
            <lCaseSensitive>       , ;  // Type:  L
            [<lAllStringsFound>]   , ;  // Type:  L   Default: .F.
            [<cPreDelimiter>]      , ;  // Type:  C   Default: ""
            [<cPostDelimiter>]       ;  // Type:  C   Default: ""
          ) --> lFound
```

#### Description
If <lAllStringsFound> is set .T. all occurrances of <cSearchString>
visible on the screen are marked with the specified color attribute.

The parameters <cPreDelimiter> and <cPostDelimiter> are lists of
characters that may serve as delimiters for words. For example, if the
word "BASE" is to be marked only as a complete word and not as a
substring like in "XBASE++" a blank space can be specified as pre- and
post delimiter (more precisely: the return value of GetClearB() is to be
used since this character clears a screen).

Note: The cursor position remains unchanged when calling ScreenMark().

#### File info

**Dynamic library**

xbtbase2.dll

---

## ScreenMix()
Mixes a string of characters with a string of color attributes

```
ScreenMix( <cString>         , ;
           <cAttributeString>, ;
           [<nRow>]          , ;  // Default: Row()
           [<nColumn>]         ;  // Default: Col()
         ) --> cNullString
```

#### Description
The function mixes the characters of two strings so that the
characters of <cAttributeString> are found at odd positions in the
result string. The result string is displayed at the specified
position using RestScreen().

Note: The cursor position remains unchanged when calling ScreenMix().

#### See also
ColorToN()
 

SayScreen()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ScreenSize()
Retrieves the size of the available screen

```
ScreenSize( [<lPhysicalScreen>] ;  // Default: .F.
          ) --> nScreenSize
```

#### Return
By default the function returns the size of the current window as the
number of characters that can be displayed. When .T. is passed to the
function it returns the size of the physical screen.

#### See also
MaxRow()
 

NumCol()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ScreenStr()
Retrieves the screen contents beginning at a specified position.

```
ScreenStr( [<nRow>]       , ;  // Default: Row()
           [<nColumn>]    , ;  // Default: Col()
           [<nCharacters>]  ;
         ) --> cScreenString
```

#### Return
The function returns a SaveScreen() string containing the number of
<nCharacters> characters visible on screen. If <nCharacters> is not
specified the string contains all characters from the specified
position to the position MaxRow(), MaxCol().

#### See also
CharEven()
 

CharOdd()
 

StrScreen()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SetClearA()
Sets the default color attribute for clearing the screen.

```
SetClearA( [<cClearAttr|nClearAttr>] ;  // Type: CN   Default: "W/N"
         ) --> cNullString
```

#### Description
The default color attribute may be specified either as a color string
(like "N/W") or as a numeric color value.

#### See also
GetClearA()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetClearB()
Sets the default character attribute for clearing the screen.

```
SetClearB( [<cClearAttr|nClearAttr>] ;  // Type: CN   Default: Chr(255)
         ) --> cNullString
```

#### Description
The default character for clearing the screen may be specified either
as a character (like " ") or as numeric ASCII code.

#### See also
GetClearB()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetFont()
Activates a font that was saved to a string.

```
SetFont( <cFontString>                     , ;
         [<nFontArea>]                     , ;  // Default: 1
         [<nCharOffSet|lChangePixelHeight>], ;  // Default: 0
         [<nNumberOfChars>]                  ;  // Default: 256
       ) --> nErrorCode
```

#### Return

| Possible return values of SetFont() |  |
|---|---|
| Value | Description |
| 0 | Font is active |
| -1 | Invalid font area specified |
| -2 | Not possible in this video mode |
| -3 | Invalid font string |

#### Description
<nFontArea>

Currently only font area 1 is supported.

<nCharOffSet>

If the 3rd parameter is numeric it specifies the number of
characters of the font to be ignored.

If this parameter is .T. the video mode is adjusted to the
pixel height of the font if necessary.

<nNumberOfChars>

Specifies the number of characters beginning at <nCharOffSet>+1
to be used. If the 3rd parameter is not numeric the 4th parameter
is ignored.

This function is not supported under Windows.

#### See also
CharPix()
 

FontLoad()
 

FontReset()
 

GetFont()
 

SetScrMode()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetRC()
Sets the current cursor position and updates Row() and Col().

```
SetRC( [<nRow>]   , ;
       [<nColumn>]  ;
     ) --> cNullString
```

#### Description
The parameters <nRow> and <nColumn> default to the BIOS cursor
position which can be different from Row() and Col().

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetScrStr()
Toggles hidden screen output.

```
SetScrStr( <lHiddenOutput> ;
         ) --> lHiddenOutput
```

#### Return
Returns .T. if hidden screen output is active otherwise .F.

#### Description
Hidden screen output occurs in a separate screen buffer which is
retrieved using GetScrStr() and displayed with RestScreen().

#### See also
DSetWindow()
 

GetScrStr()
 

MaxCol()
 

MaxRow()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Standard()
Selects the standard color (1st color) of SetColor().

```
Standard() --> cNullString
```

#### See also
Enhanced()
 

UnSelected()

#### File info

**Dynamic library**

xbtbase1.dll

---

## StrScreen()
Displays a screen string at the specified position.

```
StrScreen( <cScreenString>, ;
           [<nRow>]       , ;  // Default: Row()
           [<nColumn>]      ;  // Default: Col()
         ) --> cNullString
```

#### Description
A "screen string" contains characters to be displayed and their color
attributes. The color attributes are found at odd positions in the
string.

Note: The cursor position remains unchanged when calling StrScreen().

#### See also
ScreenStr()

#### File info

**Dynamic library**

xbtbase1.dll

---

## UnSelected()
Selects the unselected color (5th color) of SetColor().

```
UnSelected() --> cNullString
```

#### See also
Enhanced()
 

Standard()

#### File info

**Dynamic library**

xbtbase1.dll

---

## UntextWin()
Replaces all characters on the screen except a range of characters.

```
UntextWin( <nTop>                     , ; // Type:  N
           <nLeft>                    , ; // Type:  N
           <nBottom>                  , ; // Type:  N
           <nRight>                   , ; // Type:  N
           <cReplace|nReplace>        , ; // Type: CN
           [<cExceptFrom|nExceptFrom>], ; // Type: CN Default: Chr(176)
           [<cExceptTo|nExceptTo>]      ; // Type: CN Default: Chr(223)
         ) --> cNullString
```

#### Description
The function UntextWin() replaces all characters visible in the
specified area on screen with the character <cReplace>.

Characters found in the specified range <cExceptFrom> to
<cExceptTo> are not replaced. This range defaults to all "graphic"
characters which are used to draw boxes.

#### See also
ClWin()
 

ClearWin()

#### File info

**Dynamic library**

xbtbase1.dll

---

## VideoInit()
Resets the video mode.

```
VideoInit() --> NIL
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## VideoSetup()
Queries the video mode at program startup.

```
VideoSetup() --> nVideoMode
```

#### Return
This function exists for compatibility reasons only and returns
always 0.

#### See also
IsEGA()
 

IsHercules()

#### File info

**Dynamic library**

xbtbase2.dll

---

## VideoType()
Retrieves information about video adapters.

```
VideoType() --> nVideoType
```

#### Return
The function exists for compatibility reasons only and returns
always 127.

This corresponds to the #define constant VCARD_VGA used in CA-Tools.
32-bit operating systems require a VGA card.

#### File info

**Dynamic library**

xbtbase2.dll

---

### Disks and Drives
The following table lists all functions of the Disks and Drives group
which do exist in CA-Tools III but not in XbToolsIII. Few functions
are changed.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| DiskFormat() | DiskCheck() |
| DiskSpeed() | DiskReady() |
| DiskStat() | DiskReadyW() |
|  | FileAttr() |
|  | FileSeek() |
|  | FileStr() |
|  | NumDiskL() |

---

## DeleteFile()
Deletes a file and handles OS errors.

```
DeleteFile( <cFileName> ;
          ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of DeleteFile() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | File was deleted successfully |
| ER_FILE_NOT_FOUND | File not found |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |

#### Description
The parameter <cFileName> must contain a complete filename without
"wild cards".

#### See also
FileDelete()
 

RenameFile()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## DirChange()
Changes the current directory.

```
DirChange( <cDirectory> ;
         ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of DirChange() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | Directory was changed successfully |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |

#### See also
DirMake()
 

DirName()
 

DirRemove()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## DirMake()
Creates a subdirectory.

```
DirMake( <cDirectory> ;
       ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of DirMake() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | Directory was created successfully |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |

#### See also
DirChange()
 

DirName()
 

DirRemove()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## DirName()
Retrieves the current directory on the specified drive.

```
DirName( [<cDrive>] ;  // Default: CurDrive()
       ) --> cDirectory
```

#### Description
Parameter <cDrive> is a character used to specify a drive. It is given
without a colon.

#### See also
DirChange()
 

DirMake()
 

DirRemove()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DirRemove()
Deletes a directory.

```
DirRemove( <cDirectory> ;
         ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of DirRemove() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | Directory was deleted successfully |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |
| ER_REMOVE_PATH | Directory can not be deleted |

#### See also
DirChange()
 

DirMake()
 

DirName()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## DiskChange()
Changes the current drive.

```
DiskChange( <cDrive> ;
          ) --> lChanged
```

#### Description
Parameter <cDrive> is a character used to specify a drive. It is given
without a colon.

#### See also
DirChange()
 

DiskName()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DiskCheck()
Calculates a checksum for disks.

```
DiskCheck( <cDrive> ;
         ) --> nCheckSum
```

#### Return
Returns a checksum for the specified drive as a positive integer. If
the specified drive does not exist -1 is returned. When a defective
sector is detected its number is returned as a negative value.

#### Description
NOTE: A second parameter as in CA-Tools is not supported.

This function is not supported under Windows.

#### See also
ErrorCode()
 

FileCheck()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DiskFree()
Determines the free storage capacity of a specified drive in bytes.

```
DiskFree( [<cDrive>] ;  // Default: CurDrive()
        ) --> nFreeDiskSpace
```

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

#### See also
DiskTotal()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DiskName()
Determines the current drive.

```
DiskName() --> cDriveLetter
```

#### See also
DirName()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DiskReady()
Checks whether a drive is ready.

```
DiskReady( [<cDrive>] ;  // Default: CurDrive()
         ) --> lDriveIsReady
```

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

NOTE: A second parameter as in CA-Tools is ignored and the function
suppresses an OS error message.

#### See also
DiskReadyW()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DiskReadyW()
Checks whether a drive can be written to.

```
DiskReadyW( [<cDrive>] ;  // Default: CurDrive()
          ) --> lWriteable
```

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

NOTE: A second parameter as in CA-Tools is ignored and the function
suppresses an OS error message.

#### See also
DiskReady()
 

NetDisk()
 

NnetRights()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DiskTotal()
Determines the total storage capacity of a disk in bytes.

```
DiskTotal( [<cDrive>] ;  // Default: CurDrive()
         ) --> nTotalStorageCapacity
```

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

#### See also
DiskFree()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DiskType()
Determines the type of a disk or diskette.

```
DiskType( [<cDrive>] ;  // Default: CurDrive()
        ) --> nDiskType
```

#### Return
Possible return values correspond to #define constants found in
XBTDISK.CH

| Return values of DiskType() |  |
|---|---|
| Constant | Description |
| DT_NO_DISK | No disk available |
| DT_DS_SEC_8 | Double sided, 8 sectors |
| DT_SS_SEC_8 | Single sided, 8 sectors |
| DT_DS_SEC_9 | Double sided, 9 sectors |
| DT_SS_SEC_9 | Single sided, 9 sectors |
| DT_DS_SEC_15 | Double sided, 15 sectors (HD-Diskette) |
| DT_35_SEC_9 | Double sided, 3,5", 9 sectors (= 5,25 HD) |
| DT_35_SEC_18 | Double sided, 3,5", 18 sectors |
| DT_HARDDISK | Harddisk |
| DT_CDROM | CD-ROM drive |

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

#### See also
DiskName()
 

DriveType()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## DriveType()
Determines the type of a drive.

```
DriveType( [<cDrive>] ;  // Default: CurDrive()
         ) --> nDriveType
```

#### Return
Possible return values correspond to #define constants found in
XBTDISK.CH

| Return values of DriveType() |  |
|---|---|
| Constant | Description |
| RAMDISK | RAM disk or no drive available |
| FLOPPY_ND | Floppy (Change of diskettes not detectable) |
| FLOPPY | Floppy (Change of diskettes detectable) |
| HARDDISK | Harddisk |
| CDROM | CD-ROM |

#### Description
<cDrive> defaults to the current drive. It can be specified as a drive
letter without a colon.

#### See also
DiskName()
 

DiskType()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## FileAppend()
Concatenates two files.

```
FileAppend( <cSourceFile>, ;
            <cTargetFile>  ;
          ) --> nBytesAdded
```

#### Return
Returns the number of bytes added to <cTargetFile>. This corresponds
to the file size of <cSourceFile>. If an error occurs 0 is returned.

#### Description
This function is intended to rebuild a complete file from file
fragments which are copied to several diskettes.

If <cTargeFile> does not exist it is created otherwise it is opened.
The contents of <cSourceFile> are written to the end of <cTargetFile>.
If an error occurs during this process the entire file <cTargetFile>
will be deleted.

#### See also
CsetSafety()
 

FileCopy()
 

FileSeek()
 

SetShare()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileAttr()
Determines file attributes of one or more files.

```
FileAttr( [<cFileName>] ;
        ) --> nFileAttributes
```

#### Return
Returns the sum of file attributes set. File attributes are numeric
values corresponding to #define constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_DIRECTORY

FA_ARCHIVE

#### Description
<cFileName>

The parameter defaults to the name of the last file found
with FileSeek().

NOTE

The attribute FA_VOLUME found in CA-Tools is not supported.
The volume label can be retrieved using the Xbase++ function
Directory().

#### See also
FileDate()
 

FileSeek()
 

FileSize()
 

FileTime()
 

SetFattr()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## FileCClose()
Closes the file opened in backup mode with FileCopy().

```
FileCClose() --> lClosed
```

#### See also
FileCCont()
 

FileCOpen()
 

FileCopy()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileCCont()
Continues file copying in backup mode of FileCopy().

```
FileCCont( <cFileName> ;
         ) --> nBytesCopied
```

#### Return
Returns the number of bytes copied.

#### See also
CsetSafety()
 

FileCClose()
 

FileCDaTi()
 

FileCOpen()
 

FileCopy()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileCDaTi()
Toggles between file date/time and system date/time for FileCopy().

```
FileCDaTi( [<lNewMode>] ;  // Default: .T.
         ) --> lOldMode
```

#### Return
Returns the date/time setting that was current before the function was
called.

#### Description
The function is relevant for FileCopy() only.

FileCDaTi( .T. )

The target file receives the date and time of the source file.

FileCDaTi( .F. )

The target file receives the system date and time.

#### See also
FileCopy()
 

SetFDaTi()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileCheck()
Calculates a checksum for a file.

```
FileCheck( <cFileName> ;
         ) --> nCheckSum
```

#### Return
Returns a checksum for the specified file or -1 in case of an error.

#### See also
DiskCheck()
 

SetShare()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileCOpen()
Checks whether the file opened in backup mode with FileCopy() is still
open.

```
FileCOpen() --> lFileIsOpen
```

#### See also
FileCClose()
 

FileCCont()
 

FileCopy()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileCopy()
Copies files normally or in backup mode.

```
FileCopy( <cSourceFile>  , ;
          <cTargetFile>  , ;
          [<lBackupMode>]  ;  // Default: .F.
        ) --> nBytesCopied
```

#### Return
Returns the number of bytes copied from <cSourceFile> to
<cTargetFile>.

#### Description
<cTargetFile>

If this file does not exist it will be created. The setting
FileCDaTi() determines which date/time the new file will have.

If <cTargetFile> does exist, it depends on the setting
CsetSafety() whether or not the file will be overwritten.

<lBackupMode>

If this parameter is set .T. <cSourceFile> is opened in
backup mode. This is used for copying a large file to diskettes
when the file does not fit on a single diskette. FileCopy() copies
the maximum possible number of bytes to the diskette. The function
FileCOpen() is used to check whether <cSourceFile> is still open.
If this is the case the user can be asked to insert a new diskette.

#### See also
CsetSafety()
 

FileAppend()
 

FileCClose()
 

FileCCont()
 

FileCDaTi()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FileDate()
Retrieves the date of a file.

```
FileDate( [<cFileName>]      , ;
          [<nFileAttributes>]  ;  // Default:  FA_NORMAL
        ) --> dFileDate
```

#### Return
Returns the date of the specified file or an empty date in case of an
error.

#### Description
<cFileName>

The parameter defaults to the name of the last file found
with FileSeek().

<nFileAttributes>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_DIRECTORY

FA_ARCHIVE

Multiple attributes are specified by adding the corresponding
constants.

#### See also
Fact()
 

FileAttr()
 

FileSeek()
 

FileTime()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## FileDelete()
Deletes one or more files specified by a file mask and file
attributes.

```
FileDelete( <cFileMask>        , ;
            [<nFileAttributes>]  ;  // Default: 32
          ) --> lDeleted
```

#### Return
Returns .T. if at least one file was deleted.

#### Description
<cFileMask>

This is a string specifying the file(s) to delete. It may contain
"wild cards" (eg: "C:\DATA\*.NTX" )

<nFileAttributes>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_ARCHIVE

Multiple attributes are specified by adding the corresponding
constants.

NOTE

To delete a directory the funtion DirRemove() must be used.

#### See also
DeleteFile()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FileMove()
Moves a file to another directory.

```
FileMove( <cSourceFile>, ;
          <cTargetFile>  ;
        ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of FileMove() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | File was moved successfully |
| ER_FILE_NOT_FOUND | File not found |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |
| ER_DIFFERENT_DEVICE | Target file is not on the same drive |

#### Description
The function moves <cSourceFile> to a file specified with
<cTargetFile>. The target file must be on the same drive as the source
file.

#### See also
FileCopy()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase2.dll

---

## FileSeek()
Seeks files specified by a file mask and file attribute

```
FileSeek( [<cFileMask>]      , ;
          [<nFileAttributes>], ;  // Default:  FA_NORMAL
          [<lExact>]           ;  // Default: .F.
        ) --> cFileName
```

#### Return
Returns a filename matching the specified parameters or a null string
("") if no file is found.

#### Description
<cFileMask>

This is a string specifying the file(s) to seek. It may contain
a fully qualified filename or "wild cards" (eg: "C:\DATA\*.NTX" ).
The parameter must be specified with the first call. Any
subsequent calls to FileSeek() without passing parameters return
the next filename which matches the initial parameters.

<nFileAttributes>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_DIRECTORY

FA_ARCHIVE

Multiple attributes are specified by adding the corresponding
constants.

<lExact>

To get exact matches when searching for files with the attributes
Normal, Achive, and Read Only this parameter must be set .T.

#### See also
FileAttr()
 

FileDate()
 

FileSize()
 

FileTime()
 

RestFseek()
 

SaveFseek()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## FileSize()
Determines the size of a file.

```
FileSize( [<cFileName>]      , ;  // Default: FileSeek()
          [<cFileAttributes>]  ;  // Default: FA_NORMAL
        ) --> nFileSize
```

#### Return
Returns the size of the specified file or -1 in case of an error.

#### Description
<cFileName>

The parameter defaults to the name of the last file found
with FileSeek().

<nFileAttributes>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_ARCHIVE

Multiple attributes are specified by adding the corresponding
constants.

#### See also
FileAttr()
 

FileDate()
 

FileSeek()
 

FileTime()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## FileStr()
Reads a string from a file starting at a specified position.

```
FileStr( <cFileName>     , ;
         [<nBytesToRead>], ;
         [<nStartOffSet>], ;  // Default: 0
         [<lCtrl_Z>]       ;  // Default: .F.
       ) --> cString
```

#### Return
Returns a string read from <cFileName> or a null string if an error
occured.

#### Description
<cFileName>

A string with the name of the file to be read.

<nBytesToRead>

This parameter defaults to the file size, meaning all bytes should
be read. This differs from the CA-Tools function where a 64kB
limit exists. Although no limit exists for Xbase++ it is
recommended not to read more than 500 kB at a time.

<nStartOffSet>

This specifies the number of bytes to be skipped before reading
from the file.

<lCtrl_Z>

If this parameter is set .T. reading the file is terminated once
Chr(26) (Ctrl+Z) is detected. This is useful for reading Chr(26)
terminated DBT memo fields.

#### See also
SetShare()
 

StrFile()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FileTime()
Retrieves the time of a file.

```
FileTime( [<cFileName>]      , ;  // Default: FileSeek()
          [<nFileAttributes>]  ;  // Default: FA_NORMAL
        ) --> nFileTime
```

#### Return
Returns the time of the specified file or a null string ("") in case
of an error.

#### Description
<cFileName>

The parameter defaults to the name of the last file found
with FileSeek().

<nFileAttributes>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_ARCHIVE

Multiple attributes are specified by adding the corresponding
constants.

#### See also
FileAttr()
 

FileDate()
 

FileSeek()
 

FileSize()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## FileValid()
Checks whether a string contains a valid filename

```
FileValid( <cFileName> ;
         ) --> lValid
```

#### Return
Returns .T. if <cFileName> contains a valid filename otherwise .F.

#### Description
**NOTE**

For compatibility reasons the function tests only FAT filenames
and not HPFS filenames.

#### See also
Token()
 

TrueName()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FloppyType()
Determines the type of a floppy drive.

```
FloppyType( [<cDrive>] ;  // Default: CurDrive()
          ) --> nFloppyType
```

#### Return
Returns a numeric value which corresponds to a #define constant found
in XBTDISK.CH

| Return values of FloppyType() |  |
|---|---|
| Constant | Description |
| FLOPPY_NONE | Drive is not a floppy drive |
| FLOPPY_360k | 360 KB floppy |
| FLOPPY_760k | 760 KB floppy |
| FLOPPY_1200k | 1.2 MB floppy |
| FLOPPY_1440k | 1.44 MB floppy |
| FLOPPY_2880k | 2.88 MB floppy |

#### See also
DiskType()
 

DriveType()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## GetShare()
Retrieves the sharing mode set with SetShare().

```
GetShare() --> nShareMode
```

#### See also
SetShare()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumDiskF()
Retrieves the number of floppy drives.

```
NumDiskF() --> nFloppyDriveCount
```

#### See also
NumDiskH()
 

NumDiskL()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumDiskH()
Retrieves the number of harddisk drives.

```
NumDiskH() --> nHardDiskCount
```

#### See also
NumDiskF()
 

NumDiskL()

#### File info

**Dynamic library**

xbtbase2.dll

---

## NumDiskL()
Retrieves the number of logical drives.

```
NumDiskL() --> nLogicalDrives
```

#### Return
This function exists for compatibility reasons. It returns always 26.

#### See also
NumDiskF()
 

NumDiskH()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RenameFile()
Renames a file and handles errors.

```
RenameFile( <cOldFilename>, ;
            <cNewFilename>  ;
          ) --> nErrorCode
```

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of RenameFile() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | File was renamed successfully |
| ER_FILE_NOT_FOUND | File not found |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |
| ER_DIFFERENT_DEVICE | New file is not on same drive |

#### Description
Note that files cannot be moved from one drive to another using RenameFile().

#### See also
DeleteFile()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase2.dll

---

## RestFseek()
Restores a FileSeek() environment.

```
RestFseek( <cFileSeekEnvironment> ;
         ) --> cNullString
```

#### Description
The parameter <cFileSeekEnvironment> is a return value of the function
SaveFseek().

#### See also
FileSeek()
 

SaveFseek()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SaveFseek()
Saves the current FileSeek() environment to a string.

```
SaveFseek() --> cFileSeekEnvironment
```

#### Return
Returns a string containing the current FileSeek() environment.

#### Description
With SaveFseek() and RestFseek() nested calls to FileSeek() are
possible which is needed when recursing through subdirectories.

#### See also
RestFseek()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetFattr()
Sets file attributes.

```
SetFattr( <cFileName>        , ;
          [<nFileAttributes>]  ;  // Default: FA_ARCHIVE
        ) --> nErrorCode
```

#### Parameters

**<cFileName>
**

This is a string containing the name of the file.

**<nFileAttributes>
**

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_DIRECTORY

FA_ARCHIVE

To set multiple attributes the constants must be added.

#### Return
Possible return values correspond to #define constants found in
XBTSYS.CH

| Return values of SetFattr() |  |
|---|---|
| Constant | Description |
| NO_DISK_ERR | File attribute was set successfully |
| ER_FILE_NOT_FOUND | File not found |
| ER_PATH_NOT_FOUND | Invalid path was specified |
| ER_ACCESS_DENIED | Access denied |

#### Description
Sets file attributes.

#### See also
BitToC()
 

CtoBit()
 

FileAttr()
 

FileSeek()

#### File info

**Include file**

xbtdisk.ch
xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## SetFcreate()
Sets the default file attribute(s) for creating files.

```
SetFcreate( [<nNewFileAttribute>] ;  // Default: FA_ARCHIVE
          ) --> nOldFileAttribute
```

#### Return
Returns the default file attribute which was current before the
function was called.

#### Description
The default file attribute(s) are only recognized by XbToolsIII
functions, not by Xbase++ functions.

<nNewFileAttribute>

File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_ARCHIVE Default

To set multiple attributes the constants must be added.

#### See also
FileAppend()
 

FileCCont()
 

FileCopy()
 

ScreenFile()
 

StrFile()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## SetFDaTi()
Sets date and time of a file.

```
SetFDaTi( <cFileName>  , ;
          [<dFileDate>], ;
          [<cFileTime>]  ;
        ) --> lSuccess
```

#### Parameters

**<cFileName>
**

This is a string containing the name of the file.

**<dFileDate>
**

This is the date value to be set. It defaults to system date.

**<cFileTime>
**

This is a Time() string that defines the new file time.
It defaults to system time.

#### Description
Sets date and time of a file.

#### See also
FileDate()
 

FileSeek()
 

FileTime()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetShare()
Sets the default sharing mode for files.

```
SetShare( <nShareMode> ;
        ) --> lSuccess
```

#### Return
Returns .T. if the new file sharing mode could be set, otherwise .F.

#### Description
The default sharing mode for files is recognized only by XbToolsIII
functions which perform the file operations open/read/write/close. It
is not recognized by Xbase++ file functions.

| Constants for <nShareMode> from XBTDISK.CH |  |
|---|---|
| Constant | Description |
| SHARE_COMPAT | The OS or net work defines the sharing mode |
| SHARE_EXCLUSIVE | Files are exclusively opened |
| SHARE_DENYWRITE | No write access for other processes |
| SHARE_DENYREAD | No read access for other processes |
| SHARE_DENYNONE | File is opened in full sharing mode |

#### See also
GetShare()

#### File info

**Include file**

xbtdisk.ch

**Dynamic library**

xbtbase1.dll

---

## StrFile()
Writes a string to a file starting at a specified position.

```
StrFile( <cString>        , ;
         <cFileName>      , ;
         [<lOverWrite>]   , ;  // Default: .F.
         [<nStartOffSet>] , ;  // Default: End of file
         [<lTruncateFile>]  ;  // Default: .F.
       ) --> nBytesWritten
```

#### Return
Returns the number of bytes written to the file as a numeric value.

#### Description
<cString>

A string to be written to <cFileName>

<cFileName>

A string with the name of the file to be written to.

<lOverWrite>

By default the file <cFilename> is created when calling FileStr().
To write the string to an existing file <lOverWrite> must be
set .T.

<nStartOffSet>

This specifies the number of bytes to be skipped before writing
to the file. It defaults to the last byte, meaning the string is
written to the end of the file by default.

<lTruncateFile>

If this parameter is set .T. the file is truncated to the current
position of the file pointer when the write operation is complete.

#### See also
CsetSafety()
 

FileStr()
 

SetShare()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TempFile()
Creates a temporary file with a unique filename.

```
TempFile( [<cDirectory>]     , ;  // Default: CurDir()
          [<cExtension>]     , ;  // Default: ""
          [<nFileAttributes>]  ;  // Default: SetFCreate()
        ) --> cFileName
```

#### Return
Returns the name of the created temporary file. It is a unique file
name.

#### Description
The function generates a unique filename and creates this file.

<cDirectory>

This is a string specifying the directory where the temporary file
should be created. It defaults to the current directory.

<cExtension>

This is a string that specifies the extension for the temporary
file.

<nFileAttributes>

The parameter defaults to SetFCreate().
File attributes are numeric values corresponding to #define
constants found in XBTDISK.CH

FA_NORMAL

FA_READONLY

FA_HIDDEN

FA_SYSTEM

FA_ARCHIVE Default

To set multiple attributes the constants must be added.

#### See also
SetFattr()

#### File info

**Dynamic library**

xbtbase2.dll

---

## TrueName()
Completes a path specification to include the root directory.

```
TrueName( <cPathSpec> ;
        ) --> cRootPath
```

#### Return
Returns a string containing a full path name beginning from the root
directory, or a null string if an error occured.

#### Description
<cPathSpec>

A string with a valid path specification
(like "." or "..\..\")

#### See also
AfterAtNum()
 

Token()

#### File info

**Dynamic library**

xbtbase2.dll

---

## VolSerial()
Retrieves the serial number of a disk(ette).

```
VolSerial( [<cDrive>] ;  // Default: CurDrive()
         ) --> nVolumeSerial
```

#### Return
Returns the serial number of a disk as a numeric value in decimal
format or -1 if an error occured.

Note: The serial number as shown by the command shell DIR command is in 
hexadecimal format.

#### See also
OsVer()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Volume()
Sets the volume label of a disk(ette)

```
Volume( <cDiskVolumeName> ;
      ) --> lSuccess
```

#### Return
Returns .T. if the volume label could be set, otherwise .F.

#### Description
<cDiskVolumeName>

This is a string starting with the drive letter followed by a
colon. After the colon the volume label is specified

(eg: Volume( "A:Disk01" ) )

#### See also
FileSeek()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Printer Functions
There is one new function in the Printer Functions group which
controls a spooler.

| New and unsupported functions |  |
|---|---|
| New function | Unsupported |
| SpoolControl() | PrintScrX() |
|  | ToF() |

---

## NumPrinter()
Retrieves the number of parallel ports (printer ports).

```
NumPrinter() --> nPrinterCount
```

#### Return
The return value indicates the number of available parallel ports.

The return value indicates the actual number of connected printers.

#### See also
PrintInit()
 

PrintReady()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PrintFile()
Prints an ASCII file and optionally deletes high-bit (MSB).

```
PrintFile( <cFileName>        , ;
           [<lIgnoreHighByte>]  ;  // Default: .F.
         ) --> lSuccess
```

#### Return
Returns .T. if the file could be printed, otherwise .F.

#### Description
<cFileName>

This is a string containing the name of the ASCII file
to be printed

<lIgnoreHighByte>

If this parameter is set .T. the high byte of "next line" is
ignored. This is useful for "soft" carriage returns which are
inserted to a text using MemoEdit().

"hard" carriage return = Chr(13)

"soft" carriage return = Chr(141)

#### See also
PrintReady()
 

SetPxlat()
 

SetShare()

#### File info

**Dynamic library**

xbtbase2.dll

---

## PrintInit()
Initializes a printer.

```
PrintInit( [<nLPTport>], ;  // Default: 1
           [<lResetRC>]  ;  // Default: .F.
         ) --> nPrinterState
```

#### Return
Returns the status of a printer as a numeric value. The bits set in
the return value can be queried by IsBit(). #define constants for the
bits are found in XBTPRINT.CH

| Bits set in PrintInit() return value |  |  |
|---|---|---|
| Bit | Constant | Description |
| Bit 1 set | PST_TIME_OUT | Timeout error |
| Bit 2 set |  | unused |
| Bit 3 set |  | unused |
| Bit 4 set | PST_TRANSFER | I/O error |
| Bit 5 set | PST_ONLINE | Printer online |
| Bit 6 set | PST_PAPER | Printer out of paper |
| Bit 7 set | PST_ACKNOWLEDGE | Acknowledge from printer |
| Bit 8 set | PST_NOT_BUSY | Printer not busy |

#### Description
The function initializes the printer connected to <nLPTport>.
This defaults to 1.

If <lResetRC> is set .T. SetPRC(0,0) is called to reset the internal
counters for PRow() and PCol().

Win32 allows to install printers that are not connected
to physical devices (printers). The Win32-API returns a
status that is useful only if a print job really has been
send to a physical printer. Use PrintInit() just to ensure that the printer is
available. If the printer is available you can send jobs to the printer.
If Windows cannot print it prompts the user for interaction to correct the error.
Since this is the behaviour of any standard Windows application we
unfortunately have to be incompatible to the Clipper Tools function.

#### See also
PrintStat()
 

ToF()

#### File info

**Include file**

xbtprint.ch

**Dynamic library**

xbtbase1.dll

---

## PrintReady()
Checks whether a printer connected to the specified port is ready.

```
PrintReady( [<nLPTport>] ;  // Default: 1
          ) --> lPrinterIsReady
```

#### Return
Returns .T. if the specified printer is ready and .F. otherwise.

#### Description
<nLPTport>

Under OS/2, this is a number between 1 and 9 specifying the LPT port.
Under Windows, a number between 1 and NumPrinter() can be used to check
the readyness of a printer. The default is 1.

#### See also
NumPrinter()
 

PrintInit()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PrintScr()
Prints the contents of the screen.

```
PrintScr() --> cNullString
```

#### See also

#### File info

**Dynamic library**

xbtbase2.dll

---

## PrintSend()
Sends a string or a single character to the printer.

```
PrintSend( <cString|nASCIICode>, ;  // Type: CN
           [<nLPTport>]          ;  // Type:  N   Default: 1
         ) --> nCharNotSend
```

#### Return
Returns the number of bytes that could not be sent.

#### Description
<cString|nASCIICode>

The first parameter is a string to be sent to the printer.
If a single character is sent it may be specified as its
numeric ASCII code.

<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
PrintFile()
 

ToF()

#### File info

**Dynamic library**

xbtbase1.dll

---

## PrintStat()
Determines the status of a parallel port.

```
PrintStat( [<nLPTport>] ;  // Default: 1
         ) --> nPrinterState
```

#### Return
Returns the status of a printer as a numeric value. The bits set in
the return value can be queried using IsBit(). #define constants for
the bits are found in XBTPRINT.CH

| Bits set in PrintInit() return value |  |  |
|---|---|---|
| Bits | Constant | Description |
| Bit 1 set | PST_TIME_OUT | Timeout error |
| Bit 2 set |  | unused |
| Bit 3 set |  | unused |
| Bit 4 set | PST_TRANSFER | I/O error |
| Bit 5 set | PST_ONLINE | Printer online |
| Bit 6 set | PST_PAPER | Printer out of paper |
| Bit 7 set | PST_ACKNOWLEDGE | Acknowledge from printer |
| Bit 8 set | PST_NOT_BUSY | Printer not busy |

#### Description
<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
PrintInit()
 

PrintReady()

#### File info

**Include file**

xbtprint.ch

**Dynamic library**

xbtbase1.dll

---

## SpoolActiv()
Checks whether a spooler is active for a specified port.

```
SpoolActiv( [<nLPTport>] ;  // Default: 1
          ) --> lSpoolIsActive
```

#### Return
Returns .T. if spooling is enabled for the specified port,
otherwise .F.

#### Description
<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolAdd()
Adds the contents of a file to the spooler queue.

```
SpoolAdd( <cFileName> , ;
          [<nLPTport>]  ;  // Default: 1
        ) --> lIsSpooled
```

#### Return
Returns .T. if a file could be spooled, otherwise .F.

#### Description
<cFileName>

This is a string specifying the file to be spooled (printed).

<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolActiv()
 

SpoolControl()
 

SpoolDel()
 

SpoolEntry()
 

SpoolFlush()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolControl()
Controls a spooler.

```
SpoolControl( <nAction>   , ;
              [<nLPTport>]  ;
            ) --> lSuccess
```

#### Return
Returns .T. if the operation can be performed for the given port,
otherwise .F.

#### Description
<nAction>

A numeric value specifies the requested action. #define constants
are used for this parameter and are found in XBTPRINT.CH

| Constants for <nAction> |  |
|---|---|
| Constant | Description |
| SPL_DELETE_CURJOB | Delete current print job |
| SPL_PAUSE | Pause printing |
| SPL_CONTINUE | Continue paused print job |
| SPL_RESTART | Restart print job |

<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolActiv()
 

SpoolAdd()
 

SpoolCount()

#### File info

**Include file**

xbtprint.ch

**Dynamic library**

xbtbase1.dll

---

## SpoolCount()
Determines the number of print jobs.

```
SpoolCount( [<nLPTport>] ;  // Default: 1
          ) --> nPrintJobCount
```

#### Return
Returns the number of print jobs waiting in the print queue as a
numeric value.

#### Description
<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolDel()
 

SpoolEntry()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolDel()
Deletes a specified print job from the queue.

```
SpoolDel( <cFileName> , ;
          [<nLPTport>]  ;  // Default: 1
        ) --> lDeleted
```

#### Return
Returns .T. if the print job could be deleted, otherwise .F.

#### Description
<cFileName>

This is a string specifying the file (document name) to delete
from the print queue.

<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolActiv()
 

SpoolAdd()
 

SpoolCount()
 

SpoolEntry()
 

SpoolFlush()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolEntry()
Retrieves a document name (filename) of a specified job in the print
queue

```
SpoolEntry( [<nJobPosition>], ;  // Default: 1
            [<nLPTport>]      ;  // Default: 1
          ) --> cFileName
```

#### Return
Returns a string with the document name or a null string ("") if the
print queue is empty.

#### Description
<nEntry>

Integer specifying the position of the job in the print queue.
It defaults to 1 which is the job that is currently printed.

<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolCount()
 

SpoolDel()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolFlush()
Deletes all print jobs from the queue.

```
SpoolFlush( [<nLPTport>] ;  // Default: 1
          ) --> lAllDeleted
```

#### Return
Returns .T. if all print jobs could be deleted from the queue,
otherwise .F.

#### Description
<nLPTport>

This is a number between 1 and 9 specifying the LPT port (OS/2), or
the printer number in the range beween 1 and NumPrinter() (Windows).
It defaults to 1 (LPT1).

#### See also
SpoolCount()
 

SpoolEntry()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SpoolName()
Returns the name of a printer.

```
SpoolName( [<nLPTport>] ;  // Default: 1
         ) --> cPrinterName
```

#### Return
The function returns a character string containing the name of
a printer or spooler, respectively.

#### Description
<nLPTport>

This is a number in the range beween 1 and NumPrinter().
It defaults to 1.

#### See also
SpoolCount()
 

SpoolEntry()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Date and Time Functions
This section contains date and time related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## AddMonth()
Adds a number of months to a date value.

```
AddMonth( [<dDate>], ;  // Default: Date()
          <nMonths>  ;
        ) --> dNewDate
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## BoM()
Determines the date of the first day in a month.

```
BoM( [<dDate>] ;  // Default: Date()
   ) --> dBeginOfMonth
```

#### See also
BoQ()
 

EoM()
 

BoY()
 

WoM()
 

Week()

#### File info

**Dynamic library**

xbtbase1.dll

---

## BoQ()
Determines the date for the beginning of a quarter.

```
BoQ( [<dDate>] ;  // Default: Date()
   ) --> dBeginOfQuarter
```

#### Return
Returns the first day of the quarter that includes <dDate>.

#### See also
BoM()
 

BoY()
 

EoM()
 

EoQ()
 

EoY()
 

WoM()
 

Week()

#### File info

**Dynamic library**

xbtbase1.dll

---

## BoY()
Determines the date for the beginning of a year.

```
BoY( [<dDate>] ;  // Default: Date()
   ) --> dBeginOfYear
```

#### Return
Returns the 1st of January of the year specified with <dDate>.

#### See also
BoM()
 

BoQ()
 

EoM()
 

EoQ()
 

EoY()
 

WoM()
 

Week()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CtoDoW()
Converts a week day to its corresponding number.

```
CtoDoW( <cDayOfWeek> ;
      ) --> nDayOfWeek
```

#### Return
Returns the week day number (Sunday = 1, Monday = 2 etc.) or 0 if an
invalid week day was specified.

#### Description
This function is language specific.

<cDayOfWeek>

A string containing the week day's name. It can be abbreviated and
case is ignored.

#### See also
NtoCDoW()

#### File info

**Dynamic library**

xbtbase1.dll

---

## CtoMonth()
Converts a month name to its corresponding number.

```
CtoMonth( <cMonthName> ;
        ) --> nMonth
```

#### Return
Returns a numeric value between 1 and 12 or 0 if an invalid month name
was specified.

#### Description
This function is language specific.

<cMonthName>

A string containing the name of a month. It can be abbreviated
and case is ignored.

#### See also
NtoCMonth()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DMY()
Creates a date string in the format "dd. Month yy"

```
DMY( [<dDate>]          , ;  // Default: Date()
     [<lInsertFullStop>]  ;  // Default: .F.
   ) --> cDate
```

#### See also
MDY()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DoY()
Calculates the number of a day in a year.

```
DoY( [<dDate>] ;  // Default: Date()
   ) --> nDayOfYear
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## EoM()
Determines the date of the last day in a month.

```
EoM( [<dDate>] ;  // Default: Date()
   ) --> dEndOfMonth
```

#### See also
BoM()
 

BoQ()
 

BoY()
 

EoQ()
 

EoY()
 

LastDayoM()

#### File info

**Dynamic library**

xbtbase1.dll

---

## EoQ()
Determines the date of the last day in a quarter.

```
EoQ( [<dDate>] ;  // Default: Date()
   ) --> dEndOfQuarter
```

#### Return
Returns the last day of the quarter that includes <dDate>.

#### See also
BoM()
 

BoQ()
 

BoY()
 

EoM()
 

EoY()

#### File info

**Dynamic library**

xbtbase1.dll

---

## EoY()
Determines the date for the end of a year.

```
EoY( [<dDate>] ;  // Default: Date()
   ) --> dEndOfYear
```

#### Return
Returns the 31st of December of the year specified with <dDate>.

#### See also
BoM()
 

BoQ()
 

BoY()
 

EoM()
 

EoQ()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsLeap()
Checks whether a year is a leap year.

```
IsLeap( [<dDate>] ;  // Default: Date()
      ) --> lIsLeapYear
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## LastDayoM()
Determines the number of days in a month.

```
LastDayoM( [<dDate|nMonth>] ;  // Type: DN   Default: Date()
         ) --> nNumberOfDaysInMonth
```

#### Description
<dDate|nMonth>

The month can be specified either as a date value or as a
numeric month (1 to 12).

#### See also
EoM()

#### File info

**Dynamic library**

xbtbase1.dll

---

## MDY()
Creates a date string in the format "Month dd, yy"

```
MDY( [<dDate>] ;  // Default: Date()
   ) --> cDate
```

#### See also
DMY()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NtoCDoW()
Converts a numeric week day to a string (1 = Sunday)

```
NtoCDoW( <nDayOfWeek> ;
       ) --> cDayOfWeek
```

#### Description
This function is language specific.

#### See also
CtoDoW()

#### File info

**Dynamic library**

xbtbase1.dll

---

## NtoCMonth()
Converts a numeric month to a string (1 = January).

```
NtoCMonth( <nMonth> ;
         ) --> cMonthName
```

#### Description
This function is language specific.

#### See also
CtoMonth()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Quarter()
Determines the quarter a date belongs to.

```
Quarter( [<dDate>] ;  // Default: Date()
       ) --> nQuarter
```

#### Return
Returns a numeric value between 1 and 4 which indicates the quarter
<dDate> belongs to.

#### File info

**Dynamic library**

xbtbase1.dll

---

## SecToTime()
Converts seconds to a time string.

```
SecToTime( <nSeconds>     , ;
           [<lHundredths>]  ;  // Default: .F.
         ) --> cTime
```

#### Return
Returns a time string. If <lHundredths> is set .T. the string includes
1/100 seconds.

#### Description
The function converts the number of seconds elapsed since midnight to
a time string.

#### See also
TimeToSec()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetDate()
Sets the system date.

```
SetDate( <dDate> ;  // Default: Date()
       ) --> lSuccess
```

#### See also
SetTime()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetTime()
Sets the system time.

```
SetTime( <cTime> ;
       ) --> lSuccess
```

#### Description
<cTime>

This is a time string in the format "hh:mm:ss"

#### See also
SetDate()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ShowTime()
Displays the system time continuously at the specified position on
screen.

```
ShowTime( [<nRow>]       , ;  // Default: Row()
          [<nColumn>]    , ;  // Default: Col()
          [<lNoSeconds>] , ;  // Default: .F.
          [<cColorAttr>] , ;  // Default: GetClearA()
          [<l12h_Format>], ;  // Default: .F.
          [<lAM_PM>]       ;  // Default: .F.
        ) --> cNullString
```

#### Description
The function must be called at least with one parameter to start the
time display at the specified position. The display is stopped by
calling ShowTime() again with no parameter.

<lNoSeconds>

If set .T. the display of seconds is suppressed.

<cColorAttr>

A color string that defines the color for time display.

<l12h_Format>

If set .T. the time will be displayed not in military format
but in AM/PM format.

<lAM_PM>

If set .T. a lower case "a" or "p" will be displayed after the
time to indicate AM or PM.

#### File info

**Dynamic library**

xbtbase2.dll

---

## StoD()
StoD() is part of the Xbase++ runtime DLL.

```
StoD() --> dDate
```

#### File info

**Dynamic library**

xpprt1.dll

---

## TimeToSec()
Converts a time string to the number of seconds elapsed since midnight.

```
TimeToSec( [<cTime>] ;  // Default: Time()
         ) --> nSeconds
```

#### See also
SecToTime()

#### File info

**Dynamic library**

xbtbase1.dll

---

## TimeValid()
Validates a time string.

```
TimeValid( <cTime> ;
         ) --> lValidTimeString
```

#### Description
A time string is recognized as valid if it contains pairs of digits
separated by a colon. The following formats are valid:

HH

HH:MM

HH:MM:SS

HH:MM:SS:ss

#### File info

**Dynamic library**

xbtbase1.dll

---

## WaitPeriod()
Allows time controlled loops.

```
WaitPeriod( [<nWaitPeriod>] ;
          ) --> lPeriodNotPassed
```

#### Return
Returns .T. as long as the period of <nWaitPeriod> * 1/100 seconds has
not passed since the initial call to the function.

#### Description
The function allows a loop to run a specified period of time.

With the initial call the wait period must be specified in 1/100
seconds. After initialization of the internal timer the function must
be called without an argument and can be used in a conditional
expression:

```
    WaitPeriod(100)
    DO WHILE WaitPeriod()
       // code to run for 1 second
    ENDDO
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## Week()
Calculates the calendar week from a date.

```
Week( [<dDate>], [<lSundayIsFirstDayOfWeek>] ) --> nWeekOfYear
```

#### Description
This function returns the calendar week of a given date. It
works according to DIN1355, but the first day of the week
can be either Monday or Sunday. This depends on SET DATE TO:
If the day-month-order of the date format was
set to month-day, the Sunday is used as the first day of
the week, Monday otherwise.

<dDate>

The default value for this optional parameter is the
current date.

<lSundayIsFirstDayOfWeek>

Overrides the default setting inherited by SET DATE TO:
If .T. is passed, the Sunday is used as the first day of
the week, Monday if .F..

#### See also
WoM()

#### File info

**Dynamic library**

xbtbase1.dll

---

## WoM()
Calculates the week number in a month.

```
WoM( [<dDate>] ;   // Default: Date()
   ) --> nWeekOfMonth
```

#### See also
Week()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Database Functions
This section contains database related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## DbfDskSize()
Determines the size of a DBF file on disk that is opened in a workarea.

```
DbfDskSize() --> nDbfFileSize
```

#### See also
DbfSize()

#### File info

**Dynamic library**

xbtbase2.dll

---

## DbfSize()
Determines the size of a DBF file in memory that is opened in a workarea.

```
DbfSize() --> nFileSize
```

#### See also
DbfDskSize()
 

DiskFree()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FieldDeci()
Determines the number of decimal places of a database field.

```
FieldDeci( <nFieldPos> ;
         ) --> nDecimalPlaces
```

#### See also
FieldSize()
 

FieldType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FieldNum()
Determines the ordinal position of a field in a database.

```
FieldNum( <cFieldName> ;
        ) --> nFieldPos
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## FieldSize()
Determines the length of a database field.

```
FieldSize( <nFieldPos> ;
         ) --> nFieldLength
```

#### See also
FieldDeci()
 

FieldType()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FieldType()
Determines the type of a database field.

```
FieldType( <nFieldPos> ;
         ) --> cFieldType
```

#### See also
FieldDeci()
 

FieldSize()

#### File info

**Dynamic library**

xbtbase2.dll

---

## IsDbt()
Determines whether a memo field exists in a database file.

```
IsDbt() --> lMemoExists
```

#### File info

**Dynamic library**

xbtbase2.dll

---

### Settings and Status
The following table lists all functions of the Settings and Status group
which do exist in CA-Tools III but not in XbToolsIII. Few functions
are changed.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| CsetCarr() | CsetAll() |
| CsetClip() | CsetKey() |
| CsetFunc() | CsetRdOnly() |
| CsetSnow() | NumFKey() |
| KsetCaps() |  |
| KsetIns() |  |
| KsetNum() |  |
| KsetScroll() |  |
| LastkFunc() |  |
| LastkLine() |  |
| LastkProc() |  |
| SetLastkey() |  |

---

## Cset????()
Sets or retrieves any ON | OFF setting

```
Cset????( [<lNewSetting>] ;
        ) --> lOldSetting
```

#### Description
The function name Cset????() stands for a group of 19 functions which
set or retrieve the corresponding SET ... ON | OFF setting. ???? are
four letters which identify each function:

| Functions for SET commands |  |
|---|---|
| Function | SET command |
| CsetAlte() | SET ALTERNATE |
| CsetBell() | SET BELL |
| CsetCent() | SET CENTURY |
| CsetConf() | SET CONFIRM |
| CsetCons() | SET CONSOLE |
| CsetCurs() | SET CURSOR |
| CsetDele() | SET DELETED |
| CsetDeli() | SET DELIMITERS |
| CsetDevi() | SET DEVICE |
| CsetEsca() | SET ESCAPE |
| CsetExac() | SET EXACT |
| CsetExcl() | SET EXCLUSIVE |
| CsetFixe() | SET FIXED |
| CsetInte() | SET INTENSITY |
| CsetPrin() | SET PRINT |
| CsetScor() | SET SCOREBOARD |
| CsetSoft() | SET SOFTSEEK |
| CsetUniq() | SET UNIQUE |
| CsetWrap() | SET WRAP |

Note that CsetCarr() is not supported which exists in CA-Tools III.

#### See also
CsetAll()

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetAll()
Sets or retrieves all ON | OFF settings.

```
CsetAll( [<cNewSettingsList>] ;
       ) --> cOldSettingsList
```

#### Return
Returns a 21 byte long string where all ON settings are represented by
"1" and all OFF settings are "0".

#### Description
The order for the settings and the position of the corresponding byte
in <cNewSettingsList> is as follows:

| Position of settings |  |  |
|---|---|---|
| Position | Tools function | Xbase++ setting |
| 1 | CsetAlte() | SET ALTERNATE |
| 2 | CsetBell() | SET BELL |
| 3 | always "0" |  |
| 4 | CsetCent() | SET CENTURY |
| 5 | CsetConf() | SET CONFIRM |
| 6 | CsetCons() | SET CONSOLE |
| 7 | CsetCurs() | SET CURSOR |
| 8 | CsetDele() | SET DELETED |
| 9 | CsetDeli() | SET DELIMITERS |
| 10 | CsetDevi() | SET DEVICE |
| 11 | CsetEsca() | SET ESCAPE |
| 12 | CsetExac() | SET EXACT |
| 13 | CsetExcl() | SET EXCLUSIVE |
| 14 | CsetFixe() | SET FIXED |
| 15 | ReadInsert() | INSERT-Mode |
| 16 | CsetInte() | SET INTENSITY |
| 17 | CsetPrin() | SET PRINT |
| 18 | CsetScor() | SET SCOREBOARD |
| 19 | CsetSoft() | SET SOFTSEEK |
| 20 | CsetUniq() | SET UNIQUE |
| 21 | CsetWrap() | SET WRAP |

Note that byte 3 which is used in CA-Tools for SET CARRY is not
supported.

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetDate()
Retrieves the current date format.

```
CsetDate() --> nDateFormat
```

#### Return

| Return values of CsetDate() |  |
|---|---|
| Value | Date format |
| 0 | Other |
| 1 | US |
| 2 | ANSI |
| 3 | British |
| 4 | French |
| 5 | German |
| 6 | Italian |

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetDeci()
Retrieves the current setting of SET DECIMALS TO.

```
CsetDeci() --> nDecimalPlaces
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetDefa()
Retrieves the current setting of SET DEFAULT TO.

```
CsetDefa() --> cDefaultPath
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetKey()
Retrieves the current setting of SET KEY TO.

```
CsetKey( <nKeyValue> ;
       ) --> cProcedureName
```

#### Description
This function requires XBT.CH to be included!

#### See also
CsetAll()

#### File info

**Include file**

xbt.ch

**Dynamic library**

xbtbase2.dll

---

## CsetLDel()
Retrieves the left delimiter of SET DELIMITERS TO

```
CsetLDel() --> cLeftDelimiter
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetMarg()
Retrieves the current setting of SET MARGIN TO.

```
CsetMarg() --> nLeftMargin
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetPath()
Retrieves the current setting of SET PATH TO.

```
CsetPath() --> cPath
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetRDel()
Retrieves the right delimiter of SET DELIMITERS TO.

```
CsetRDel() --> cRightDelimiter
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## CsetRdOnly()
Sets or retrieves the current setting of the READONLY option for USE

```
CsetRdOnly( [<lNewReadOnlyMode>] ;
          ) --> lOldReadOnlyMode
```

#### Description
This function requires XBT.CH to be included!

#### File info

**Include file**

xbt.ch

**Dynamic library**

xbtbase2.dll

---

## CsetSafety()
Sets or retrieves the safety switch used for XbToolsIII file
operations.

```
CsetSafety( [<lNewSetting>] ;
          ) --> lOldSetting
```

#### See also
FileAppend()
 

FileCopy()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsDebug()
Checks whether an application is controlled by the Xbase++ debugger.

```
IsDebug() --> lDebugger
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## NumFKey()
Retrieves the number of function keys.

```
NumFKey() --> nFunctionKeyCount
```

#### Return
This function exists for compatibility reasons only. It always returns
48.

#### File info

**Dynamic library**

xbtbase1.dll

---

### System Info Functions
The following table lists all functions of the System Info group
which do exist in CA-Tools III but not in XbToolsIII. Few functions
are changed.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| BiosDate() | IsAnsi() |
| BootCold() | IsAT() |
| BootWarm() | MemSize() |
| CpuType() | NumFiles() |
| ErrorAct() |  |
| ErrorBase() |  |
| ErrorCode() |  |
| ErrorOrg() |  |
| NumBuffers() |  |
| SsetBreak() |  |

---

## DosParam()
Retrieves the command line parameters passed to an application.

```
DosParam() --> cCommandLineParams
```

#### Return
Returns a string which contains the command line parameters passed
to a Xbase++ program.

#### See also
Token()

#### File info

**Dynamic library**

xbtbase1.dll

---

## EnvParam()
Retrieves all environment definitions.

```
EnvParam() --> cEnvironment
```

#### Return
Returns a string containing the entire environment definitions
for a Xbase++ application.

#### See also
TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ExeName()
Retrieves the filename of the Xbase++ application.

```
ExeName() --> cProgamName
```

#### Return
Returns a string containing the full qualified filename of the EXE.

#### See also
Token()

#### File info

**Dynamic library**

xbtbase2.dll

---

## FilesFree()
Determines how many files still can be opened.

```
FilesFree() --> nFreeFileHandles
```

#### Return
Returns a numeric value that corresponds to the number of file handles
still available. This number of files can be opened in addition to
already opened files. However, when using file open functions of the
Xbase++ runtime library the upper limit of file handles is dynamically
adjusted to meet the required number of file handles.

#### See also
FilesMax()

#### File info

**Dynamic library**

xbtbase1.dll

---

## FilesMax()
Determines the maximum number of files that can be open at a time.

```
FilesMax() --> nMaxFileHandles
```

#### Return
Returns a numeric value that corresponds to the maximum number of
open file handles. When using file open functions of the Xbase++
runtime library this value is dynamically adjusted to meet the
required number of file handles.

#### See also
FilesFree()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetCountry()
Retrieves the country code set in CONFIG.SYS

```
GetCountry() --> nCountryCode
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsAnsi()
Checks whether an ANSI driver is installed.

```
IsAnsi() --> lIsDriverInstalled
```

#### Return
This function exists for compatibility reasons only. It always returns
.F.

#### See also
DSetWindow()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsAT()
Checks whether the program runs on an AT computer.

```
IsAT() --> lIsAT
```

#### Return
This function exists for compatibility reasons only. It always returns
.T.

#### See also
SetDate()
 

SetTime()

#### File info

**Dynamic library**

xbtbase1.dll

---

## IsMath()
Checks whether a math co-processor is available

```
IsMath() --> lIsCoprocessor
```

#### Return
Returns .T. if a co-processor is available, otherwise .F.

#### See also
CpuType()

#### File info

**Dynamic library**

xbtbase1.dll

---

## MemSize()
Determines conventional or extended memory.

```
MemSize( [<lExtendedMemory>] ;  // Default: .F.
       ) --> nMemorySize
```

#### Return
This function exists for compatibility reasons only.
Return values are:

<lExtendedMemory> = .F. --> 1024

<lExtendedMemory> = .T. --> Total memory - 1024

#### File info

**Dynamic library**

xbtbase1.dll

---

## NumFiles()
Determines the max. number of files opened at a time by different
processes.

```
NumFiles() --> nMaxOpenFiles
```

#### Return
This function exists for compatibility reasons only. It always returns
32768 which is the limit imposed by the operating system.

#### See also
FilesFree()
 

FilesMax()
 

NumBuffers()

#### File info

**Dynamic library**

xbtbase2.dll

---

## OsVer()
Retrieves the version number of the operating system

```
OsVer() --> cOSVersion
```

#### Return
Returns a string with the OS version number.

#### File info

**Dynamic library**

xbtbase1.dll

---

## PcType()
Determines the computer type.

```
PcType() --> nPC_Type
```

#### Return
Return values correspond to #define constants found in XBTSYS.CH

| Return values of PcType() |  |
|---|---|
| Constant | Description |
| PC_NORMAL | Normal PC |
| PC_XT | PC-XT (with harddisk) |
| PC_JUNIOR | PC-Junior |
| PC_MODEL30 | Model 30 |
| PC_XT_2 | XT/2 |
| PC_LAPTOP | Laptop |
| PC_AT | AT \| XT-286 \| Model 50 \| Model 80 |
| PC_MODEL80 | Model 80 |
| PC_COMPAQP | Compaq Portable |
| PC_COMPAQPP | Compaq Portable plus |

#### See also
CpuType()
 

Speed()

#### File info

**Include file**

xbtsys.ch

**Dynamic library**

xbtbase1.dll

---

## SsetVerify()
Sets or retrieves the OS/2 VERIFY setting.

```
SsetVerify( [<lNewSetting>] ;
          ) --> lOldSetting
```

#### Return
Returns the VERIFY setting that was current before the function was
called.

#### See also
EnvParam()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Miscellaneous Functions
The following table lists all functions of the Miscellaneous Functions group
which do exist in CA-Tools III but not in XbToolsIII. Few functions
are changed.

| Unsupported and modified functions |  |
|---|---|
| Unsupported | Changed |
| KbdDisable() | AlloFree() |
| KbdEmulate() | DataType() |
| KbdSpeed() | ScanKey() |
| KeySec() | SetTic() |
| KeyTime() |  |
| ShowKey() |  |
| Speed() |  |
| StackFree() |  |

---

## AlloFree()
Determines free memory.

```
AlloFree() --> nFreeMemory
```

#### Return
This functions exists for compatibility reasons only. The return value
is identical to Memory(0).

#### See also
StackFree()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Blank()
Creates an empty value for data types A,C,D,L,M,N

```
Blank( <xValue>   , ;  // Type: ABCDLNM
       [<lSpaces>]  ;  // Type:       L   Default: .F.
     ) --> xEmptyValue
```

#### Return
Returns an empty value with the same data type like the first
parameter.

#### Description
<lSpaces>

This parameter is only relevant for data types C and M.
If set .T. the function returns a string of blank spaces with
the same length like the first parameter. By default it returns
a null string ("") for these data types.

#### File info

**Dynamic library**

xbtbase2.dll

---

## Complement()
Creates the complement for values of data type C, D, L, M, N

```
Complement( <xValue> ;  // Type: CDLNMN
          ) --> xComplement
```

#### Description
Note that Complement( Complement( <xValue> ) ) results in <xValue>.

#### File info

**Dynamic library**

xbtbase2.dll

---

## DataType()
Determines the data type of a value or an expression as a numeric
value.

```
DataType( <xValue> ;  // Type: Any
        ) --> nDatatype
```

#### Return
Returns a numeric value that corresponds to a #define constant found
in XBTMISC.CH

| Return values of DataType() |  |
|---|---|
| Constant | Description |
| TYPE_UNDEF | Undefined (NIL) |
| TYPE_STR | String |
| TYPE_NUM | Numeric |
| TYPE_LOG | Logic |
| TYPE_DATE | Date |
| TYPE_MEMO | Memo |
| TYPE_ARRAY | Array |
| TYPE_OBJECT | Object |
| TYPE_BLOCK | Code block |

#### File info

**Include file**

xbtmisc.ch

**Dynamic library**

xbtbase1.dll

---

## GetTic()
Retrieves the number of timer ticks.

```
GetTic() --> nNumberOfTicks
```

#### Return
Returns the number of timer ticks as a numeric value.

#### See also
SetTic()

#### File info

**Dynamic library**

xbtbase1.dll

---

## KbdStat()
Determines the state of special keys like Shift, Ctrl or Alt

```
KbdStat() --> nKeyState
```

#### Return
The function returns always 0 under Windows 95.

The insert key is not supported under Windows NT. Scroll-Lock, Caps-Lock
and Num-Lock are only detected when the corresponding keyboard mode is
enabled.

The function returns a numeric value that indicates which special key is
pressed at a time. #define constants to identify a key are found in
XBTKBD.CH. If multiple keys are pressed at the same time the return value
is a sum of these constants:

| Return values of KbdStat() |  |
|---|---|
| Constant | Description |
| KST_RIGHTSHIFT | Right Shift key pressed |
| KST_LEFTSHIFT | Left Shift key pressed |
| KST_CTRL | Either Ctrl key pressed |
| KST_ALT | Either Alt key pressed |
| KST_SCROLLOCK | Scroll lock active |
| KST_NUMLOCK | Num lock active |
| KST_CAPSLOCK | Caps lock active |
| KST_INSERT | Insert mode active |
| KST_LEFTCTRL | Left Ctrl key pressed |
| KST_LEFTALT | Left Alt key pressed |
| KST_RIGHTCTRL | Right Ctrl key pressed |
| KST_RIGHTALT | Right Alt key pressed |
| KST_SCROLL | Scroll lock pressed |
| KST_NUM | Num lock pressed |
| KST_CAPS | Caps lock pressed |
| KST_SYSRQ | SysRequest pressed |

#### See also
KbdType()

#### File info

**Include file**

xbtkbd.ch

**Dynamic library**

xbtbase1.dll

---

## KbdType()
Determines the keyboard type.

```
KbdType() --> nKeyboardType
```

#### Return
Returns the keyboard type as a numeric value. #define constants for it
are found in XBTMISC.CH

#### See also
KbdStat()

#### File info

**Include file**

xbtmisc.ch

**Dynamic library**

xbtbase1.dll

---

## MilliSec()
Defines a delay in units of 1/1000 of a second.

```
MilliSec( <nMilliSecondsDelay> ;
        ) --> cNullString
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## Nul()
Converts any value or expression to a null string ("").

```
Nul( [<xValue>] ;  // Type: Any
   ) --> cNullString
```

#### File info

**Dynamic library**

xbtbase2.dll

---

## ScanKey()
Waits for a key press and returns the keyboard scan code.

```
ScanKey() --> nScanCode
```

#### Description
A parameter like in CA-Tools is ignored.

#### See also
NumHigh()

#### File info

**Include file**

xbtscan.ch

**Dynamic library**

xbtbase2.dll

---

## SetTic()
Defines whether to start or to stop monitoring timer ticks.

```
SetTic( <lStartStop> ;
      ) --> lStartStop
```

#### Return
Returns the current setting.

#### Description
<lStartStop>

.T. - Defines the start value for GetTic()

.F. - The return value of GetTic() remains unchanged.

Note that <lStartStop> is not an optional parameter as in CA-Tools.

#### See also
GetTic()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Sound()
Creates one or more tones of specified frequency and duration.

```
Sound( <nFrequency|cToneSeries>, ;  // Type: NC
       [<nDuration|lTimer>]    , ;  // Type: NL
       [<lTimer>]                ;  // Type:  L   Default: .F.
     ) --> cNullString
```

#### Description
Sound() can be called in either of two ways:

A:

Sound( <nFrequency>, [<nDuration>], [<lTimer>] )

This creates a single tone of <nFrequency> Hertz. <nDuration> is
the length of the tone signal in 1/100 seconds (<lTimer>==.F.) or
in 1/18.2 seconds (<lTimer>==.T.)

B:

Sound( <cToneSeries>, [<lTimer>] )

Here <cToneSeries> is a string which encodes a series of tones in
binary format. Both <nFrequency> and <nDuration> are defined as
two byte values as returned by I2bin(). So each four bytes in the
string define one tone of the specified frequency and duration.
<lTimer> defines the unit for <nDuration> as under A.

#### See also
MilliSec()

#### File info

**Dynamic library**

xbtbase1.dll

---

## ToolVer()
Retrieves the version number of XbToolsIII

```
ToolVer() --> cVersionNumber
```

#### Return
Returns a string in the format "n.nn.nnn".

#### File info

**Dynamic library**

xbtbase1.dll

---

## XtoC()
Converts values of datatype C, D, L, M, N to a string.

```
XtoC( <xValue> ;  // Type: CDLMN
    ) --> cValue
```

#### Return
Returns the coverted value as a string.

Note: Date values are converted to a string in ANSI format (YYYYMMDD)

#### See also
CtoF()

#### File info

**Dynamic library**

xbtbase2.dll

---

### Mathematical Functions
This section contains mathematical functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## Acos()
Calculates the arc cosine.

```
Acos( <nCosine> ;
    ) --> nArcCosine
```

#### See also
Asin()
 

Atan()
 

Atn2()
 

DtoR()
 

RtoD()
 

SetPrec()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Asin()
Calculates the arc sine.

```
Asin( <nSine> ;
    ) --> nArcSine
```

#### See also
Acos()
 

Atan()
 

Atn2()
 

DtoR()
 

RtoD()
 

SetPrec()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Atan()
Calculates the arc tangent.

```
Atan( <nTangent> ;
    ) --> nArcTangent
```

#### See also
Acos()
 

Asin()
 

Atn2()
 

DtoR()
 

RtoD()
 

SetPrec()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Atn2()
Calculates the radiant of an angle from sine and cosine.

```
Atn2( <nSine>  , ;
      <nCosine>  ;
    ) --> nRadiant
```

#### See also
Acos()
 

Asin()
 

Atan()
 

DtoR()
 

RtoD()
 

SetPrec()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Ceiling()
Rounds a number to the next larger integer.

```
Ceiling( <nNumber> ;
       ) --> nInteger
```

#### See also
Floor()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Cos()
Calculates the cosine for an angle.

```
Cos( <nRadiant> ;
   ) --> nCosine
```

#### See also
Cot()
 

DtoR()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Cot()
Calculates the cotangent.

```
Cot( <nRadiant> ;
   ) --> nCotangent
```

#### See also
Cos()
 

DtoR()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## DtoR()
Converts an angle from degrees to radiant.

```
DtoR( <nDegree> ;
    ) --> nRadiant
```

#### See also
RtoD()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Fact()
Calculates the factorial of a number.

```
Fact( <nNumber> ;
    ) --> nFactorial
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## Floor()
Rounds a number to the next smaller integer.

```
Floor( <nNumber> ;
     ) --> nInteger
```

#### See also
Ceiling()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Fv()
Calculates a Future Value.

```
Fv( <nPayment>         , ;
    <nInterestRate>    , ;
    <nNumberOfPayments>  ;
  ) --> nFutureValue
```

#### Return
Returns the future value of <nNumberOfPayments> * <nPayment> with an
interest rate of <nInterestRate> percent (1 = 100% percent).

#### See also
Payment()
 

Periods()
 

Pv()
 

Rate()

#### File info

**Dynamic library**

xbtbase1.dll

---

## GetPrec()
Retrieves computing precision for trigonometric functions.

```
GetPrec() --> nDecimalPlaces
```

#### See also
SetPrec()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Log10()
Calculates the base 10 logarithm.

```
Log10( <nNumber> ;
     ) --> nLog10
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## Payment()
Calculates a periodical payment for loans.

```
Payment( <nLoanedCapital>   , ;
         <nInterestRate>    , ;
         <nNumberOfPayments>  ;
       ) --> nPayment
```

#### Return
Returns a numeric value.
It is equal to the value of a constant payment, necessary to pay back
a loan at a specified interest rate (1 = 100% interest)

#### See also
Fv()
 

Periods()
 

Pv()
 

Rate()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Periods()
Calculates the number of payments for a loan at fixed interest rate
and payments.

```
Periods( <nLoanedCapital>, ;
         <nPayment>      , ;
         <nInterestRate>   ;
       ) --> nNumberOfPayments
```

#### Return
Returns a numeric value.
This is equal to the number of payments to pay back a loan at fixed
payments and interest rate (1 = 100% percent)

#### See also
Fv()
 

Payment()
 

Pv()
 

Rate()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Pi()
Returns Pi at maximum precision.

```
Pi() --> nPi
```

#### File info

**Dynamic library**

xbtbase1.dll

---

## Pv()
Calculates the Present value of a loan at fixed interest rate.

```
Pv( <nPayment>         , ;
    <nInterestRate>    , ;
    <nNumberOfPayments>  ;
  ) --> nPresentValue
```

#### See also
Fv()
 

Payment()
 

Periods()
 

Rate()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Rate()
Calculates the interest rate for a loan.

```
Rate( <nLoanedCapital>   , ;
      <nPayment>         , ;
      <nNumberOfPayments>  ;
    ) --> nInterestRate
```

#### See also
Fv()
 

Payment()
 

Periods()
 

Pv()

#### File info

**Dynamic library**

xbtbase1.dll

---

## RtoD()
Converts angles from radiant to degrees.

```
RtoD( <nRadiant> ;
    ) --> nDegree
```

#### See also
DtoR()

#### File info

**Dynamic library**

xbtbase1.dll

---

## SetPrec()
Defines computing precision for trigonometric functions.

```
SetPrec( <nDecimalPlaces> ;
       ) --> cNullString
```

#### See also
Acos()
 

Asin()
 

Atan()
 

Atn2()
 

Cos()
 

Cot()
 

GetPrec()
 

Sin()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Sign()
Determines the sign of a number as a numeric value.

```
Sign( <nNumber> ;
    ) --> nSign
```

#### Return
Return values are:

-1

for negative numbers

0

for 0

+1

for positive numbers

#### File info

**Dynamic library**

xbtbase1.dll

---

## Sin()
Calculates the sine.

```
Sin( <nRadiant> ;
   ) --> nSine
```

#### See also
Cos()
 

Cot()
 

DtoR()
 

Tan()

#### File info

**Dynamic library**

xbtbase1.dll

---

## Tan()
Calculates the tangent.

```
Tan( <nRadiant> ;
   ) --> nTangent
```

#### See also
Cos()
 

Cot()
 

DtoR()
 

Sin()

#### File info

**Dynamic library**

xbtbase1.dll

---

### Get System
This section contains Get field related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## CountGets()
Determines the number of Gets in the current Getlist array.

```
CountGets() --> nGetListLen
```

#### Return
Returns the equivalent of Len( GetList() ).

#### See also
CurrentGet()

#### File info

**Dynamic library**

xbtbase2.dll

---

## CurrentGet()
Determines the position of the current Get in the Getlist array.

```
CurrentGet() --> nCurrentGetPos
```

#### See also
CountGets()
 

GetFldCol()
 

GetFldRow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetFldCol()
Retrieves the screen column position of a Get.

```
GetFldCol( [<nGetPos>] ;  // Default: GetListPos()
         ) --> nGetColumn
```

#### See also
CountGets()
 

CurrentGet()
 

GetFldRow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetFldRow()
Retrieves the screen row position of a Get.

```
GetFldRow( [<nGetPos>] ;  // Default: GetListPos()
         ) --> nGetRow
```

#### See also
CountGets()
 

CurrentGet()
 

GetFldCol()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetFldVar()
Retrieves the name of a Get variable.

```
GetFldVar( [<nGetPos>] ;  // Default: GetListPos()
         ) --> cGetVarName
```

#### See also
CountGets()
 

CurrentGet()
 

GetFldRow()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetInput()
Simple Get input routine for strings.

```
GetInput( <cDefault>    , ;
          [<nRow>]      , ;  // Default: Row()
          [<nColumn>]   , ;  // Default: Col()
          [<lReDisplay>], ;  // Default: .F.
          [<cSay>]        ;  // Default: ""
        ) --> cInputString
```

#### See also
GetSecret()

#### File info

**Dynamic library**

xbtbase2.dll

---

## GetSecret()
Simplified hidden Get input routine for strings.

```
GetSecret( <cDefault>    , ;
           [<nRow>]      , ;  // Default: Row()
           [<nColumn>]   , ;  // Default: Col()
           [<lRedisplay>], ;  // Default: .F.
           [<cSay>]        ;  // Default: ""
         ) --> cInput
```

#### See also
GetInput()

#### File info

**Dynamic library**

xbtbase2.dll

---

## RestGets()
Restores a previously saved Getlist array.

```
RestGets( <aSavedGets> ;
        ) --> lRestored
```

#### See also
SaveGets()

#### File info

**Dynamic library**

xbtbase2.dll

---

## RestSetkey()
Restores SetKey()s and associated code blocks.

```
RestSetkey( <aSavedSetKey> ;
          ) --> lRestored
```

#### See also
SaveSetkey()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SaveGets()
Saves current Getlist array for nested gets.

```
SaveGets() --> aSavedGetList
```

#### See also
RestGets()

#### File info

**Dynamic library**

xbtbase2.dll

---

## SaveSetkey()
Saves SetKey()s and associated code blocks.

```
SaveSetkey() --> aSavedSetKeys
```

#### See also
RestSetkey()
 

SaveGets()

#### File info

**Dynamic library**

xbtbase2.dll

---

## Network Functions
This section describes functions contained in XBTNET.DLL

---

### Low level Bindery
All Low level Bindery functions of CA-Tools III are supported in 
XbToolsIII except NnetNumObj().

---

## NnetAddSet()
Adds a bindery object to a property set.

```
NnetAddSet( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default:  OBJ_USER
            <cPropertyName>           , ;
            <cMemberName>             , ;
            <nMemberType>             , ;  // Default:  OBJ_USER
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### See also
NnetAddGrp()
 

NnetCrtPrp()
 

NnetDelSet()
 

NnetWritItm()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetBinAcc()
Determines the user's access level to the bindery.

```
NnetBinAcc( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> nAccessRights
```

#### Return

| Return values of NnetBinAcc() |  |
|---|---|
| Value | Description |
| 0 | User is not logged in |
| 1 | User is logged in to the file server |
| 2 | User is logged in to the file server using a pass word |
| 3 | User has supervisory rights |

#### See also
NnetCrtObj()
 

NnetCrtPrp()
 

NnetDelObj()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetBinCl()
Closes the bindery.

```
NnetBinCl( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Description
In order to close the bindery successfully the user must be a
supervisor or must have supervisory rights. Closing the bindery is
usually only required for backup purposes. After closing the
bindery NnetBinOp() must be called for most other network functions
to work again.

#### See also
NnetBinAcc()
 

NnetBinOp()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetBinOp()
Opens the bindery after it has been closed with NnetBinCl().

```
NnetBinOp( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> lSuccess
```

#### See also
NnetBinAcc()
 

NnetBinCl()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetCrtObj()
Creates a new bindery object.

```
NnetCrtObj( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            [<nDynamic>]              , ;  // Default: 0
            [<nSecurity>]             , ;  // Default: 49
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if a new object is created, otherwise .F.. See NnetError()
if the creation fails.

#### Description
<cObjectName>

An uppercase string of max. 48 characters = the object's name.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<nDynamic>

0 -> Static object (default)

1 -> Dynamic object

<nSecurity>

Eight bit value. The four high order bits define write privileges,
the low order bits define read access rights to the bindery object.
Each 4 bits in both nibbles have the following meaning:

| Bits for high and low nibble of <nSecurity> |  |  |
|---|---|---|
| Bits set | Hex | Description |
| 0000 | 0 | Access for any user, even if not logged in |
| 0001 | 1 | Access for all users logged in to the file server |
| 0010 | 2 | Access for users logged in using a password |
| 0011 | 3 | Access for users with supervisory rights |
| 0100 | 4 | Access for the network operating system only |

The default is 49 decimal (00110001 binary) giving write access to
supervisors and read access to any user logged in to the file server.

#### See also
NnetCrtPrp()
 

NnetDelObj()
 

NnetError()
 

NnetObjSec()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetCrtPrp()
Creates a new property to be associated with a bindery object.

```
NnetCrtPrp( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            <cPropertyName>           , ;
            [<nPropertyFlag>]         , ;  // Default: 0
            [<nPropertySecurity>]     , ;  // Default: 49
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if a new property could be created and associated with an
existing bindary object, otherwise .F.. See NnetError() if the creation
fails.

#### Description
<cObjectName>

An uppercase string of max. 48 characters = the object's name a property
is to be created for.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<cPropertyName>

An uppercase string of max. 15 characters = the property's name.

<nPropertyFlag>

0 -> Static property item (= constant PRP_ITEM, default)

1 -> Dynamic property item

2 -> Static property set (= constant PRP_SET)

3 -> Dynamic property set

<nPropertySecurity>

Eight bit value. The four high order bits define write privileges,
the low order bits define read access rights to the property.
Each 4 bits in both nibbles have the following meaning:

| Bits for high and low nibble of <nPropertySecurity> |  |  |
|---|---|---|
| Bits set | Hex | Description |
| 0000 | 0 | Access for any user, even if not logged in |
| 0001 | 1 | Access for all users logged in to the file server |
| 0010 | 2 | Access for users logged in using a password |
| 0011 | 3 | Access for users with supervisory rights |
| 0100 | 4 | Access for the network operating system only |

The default is 49 decimal (00110001 binary) giving write access to
supervisors and read access to any user logged in to the file server.

#### See also
NnetCrtObj()
 

NnetDelPrp()
 

NnetError()
 

NnetPrpSec()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetDelObj()
Deletes a bindery object and all associated properties.

```
NnetDelObj( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if an object is successfully deleted from the bindery or
.F. in case of a failure (refer to NnetError() when deletion fails).

#### Description
The user must have write access to the bindery object and its properties.

#### See also
NnetCrtObj()
 

NnetDelPrp()
 

NnetError()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetDelPrp()
Deletes a property from a bindery object.

```
NnetDelPrp( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            <cPropertyName>           , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if a property is successfully deleted from the specified
bindery object or .F. in case of a failure (refer to NnetError() when
deletion fails).

#### Description
The user must have write access to the property.

#### See also
NnetCrtPrp()
 

NnetDelObj()
 

NnetError()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDelSet()
Deletes a bindery object from a property set.

```
NnetDelSet( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            <cPropertyName>           , ;
            <cMemberName>             , ;
            <nMemberType>             , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if a bindery object is successfully deleted from the specified
property set or .F. in case of a failure (refer to NnetError() when
deletion fails).

#### Description
The user must have write access to the property set and the object.

<cObjectName>

An uppercase string of max. 48 characters = the object's name that has
the property set <cPropertyName>.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_. It specifies the
type of the bindery object <cObjectName>.

<cPropertyName>

An uppercase string of max. 15 characters = the property set's name that
contains the bindery object <cMemberName>.

<nMemberType>

#define constant from XBTNETW.CH. It specifies the type of the bindery
object <cMemberName>.

#### See also
NnetAddSet()
 

NnetCrtPrp()
 

NnetRemGrp()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetInSet()
Checks whether a bindery object is a member of a property set.

```
NnetInSet( <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           <cPropertyName>           , ;
           <cMemberName>             , ;
           <nMemberType>             , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lIsMember
```

#### Return
Returns .T. if the bindary object <cMemberName> is a member of the
property set <cPropertyName> which is associated with the bindery object
<cObjectName>.

#### See also
NnetAddSet()
 

NnetGrpMem()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetNumMem()
Determines the number of members in a property set.

```
NnetNumMem( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            <cPropertyName>           , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nMemberCount
```

#### See also

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetObjId()
Retrieves the numeric ID of a bindery object from object name and type.

```
NnetObjId( <cObjectName>             , ;
           <nObjectType>             , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nObjectID
```

#### Return
Returns the unique ID of a bindery object as numeric value or -1 in
case of an error.

#### See also
NnetObjNam()
 

NnetObjTyp()
 

NnetObjSec()
 

NnetUserId()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetObjNam()
Retrieves the name of a bindery object from its ID.

```
NnetObjNam( <nObjectID>               , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cObjectName
```

#### Return
Returns the name of a bindery object as a string or
a null string in case of an error.

#### Description
<nObjectID> is a numeric value assigned to the bindery object by the
file server when the object is created.

#### See also
NnetObjId()
 

NnetObjTyp()
 

NnetRdSet()
 

NnetUserID()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetObjSec()
Changes the security of a bindery object.

```
NnetObjSec( <cObjectName>             , ;
            <nObjectType>             , ;  // Default: OBJ_USER
            <nSecurity>               , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the object's security is set successfully otherwise .F.

#### Description
The user must have write access to the object to change its security.

<cObjectName>

An uppercase string of max. 48 characters = the object's name.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<nSecurity>

Eight bit value. The four high order bits define write privileges,
the low order bits define read access rights to the bindery object.
Each 4 bits in both nibbles have the following meaning:

| Bits for high and low nibble of <nSecurity> |  |  |
|---|---|---|
| Bits set | Hex | Description |
| 0000 | 0 | Access for any user, even if not logged in |
| 0001 | 1 | Access for all users logged in to the file server |
| 0010 | 2 | Access for users logged in using a password |
| 0011 | 3 | Access for users with supervisory rights |
| 0100 | 4 | Access for the network operating system only |

#### See also
NnetCrtObj()
 

NnetPrpSec()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetObjTyp()
Retrieves the type of a bindery object from its ID.

```
NnetObjTyp( <nObjectID>               , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nObjectType
```

#### Return
Returns the type of a bindery object as a numeric value or
0 in case of an error. #define constants found in XBTNETW.CH can be
used to identify the object's type (constants OBJ_*).

#### Description
<nObjectID> is a numeric value assigned to the bindery object by the
file server when the object is created.

#### See also
NnetObjId()
 

NnetObjNam()
 

NnetRdSet()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPrpSec()
Changes the security of a property.

```
NnetPrpSec( <cObjectName>             , ;
            <nObjectType>             , ;
            <cPropertyName>           , ;
            <nPropertySecurity>       , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the property's security is set successfully otherwise .F.

#### Description
The user must have write access to the object to change its property's
security.

<cObjectName>

An uppercase string of max. 48 characters = the name of the bindery
object which has the property <cPropertyName>.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<cPropertyName>

An uppercase string of max. 15 characters = the property's name whose
security is to be changed.

<nPropertySecurity>

Eight bit value. The four high order bits define write privileges,
the low order bits define read access rights to the property.
Each 4 bits in both nibbles have the following meaning:

| Bits for high and low nibble of <nPropertySecurity> |  |  |
|---|---|---|
| Bits set | Hex | Description |
| 0000 | 0 | Access for any user, even if not logged in |
| 0001 | 1 | Access for all users logged in to the file server |
| 0010 | 2 | Access for users logged in using a password |
| 0011 | 3 | Access for users with supervisory rights |
| 0100 | 4 | Access for the network operating system only |

#### See also
NnetCrtPrp()
 

NnetObjSec()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetRdItm()
Reads a 128-byte value segment from a property item.

```
NnetRdItm( <cObjectName>             , ;
           <nObjectType>             , ;
           <cPropertyName>           , ;
           [<nValueSegment>]         , ;  // Default:  1
           [<lBinaryValue>]          , ;  // Default: .F.
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cPropertyValue
```

#### Return
<lBinaryValue> = .F. (Default)

A string up to the first Chr(0) of the specified value segment is returned.

<lBinaryValue> = .T.

The entire value segment is returned as a 128-byte string.

In case of an error NnetRdItm() returns a null string ("").

#### Description
The user must have read access to the property. The accessed property
must be a property item. Use function NnetRdSet() to read values from
property sets.

<cObjectName>

An uppercase string of max. 48 characters = the name of the bindery
object which has the property <cPropertyName>.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<cPropertyName>

An uppercase string of max. 15 characters = the property's name.

#### See also
NnetCrtPrp()
 

NnetRdSet()
 

NnetWritItm()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRdSet()
Reads a property set.

```
NnetRdSet( <cObjectName>             , ;
           <nObjectType>             , ;
           <cPropertyName>           , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> aObjectIDs
```

#### Return
Returns a one dimensional array containing the numeric IDs of all
bindery objects referenced in the property set. Use functions like
NnetObjNam() or NnetObjTyp() to retrieve more information about the
objects referenced in the property set.

#### Description
The user must have read access to the property.

<cObjectName>

An uppercase string of max. 48 characters = the name of the bindery
object which has the property <cPropertyName>.

<nObjectType>

#define constant from XBTNETW.CH beginning with OBJ_ is used to specify
the object's type.

<cPropertyName>

An uppercase string of max. 15 characters = the property set's name.

#### See also
NnetAddSet()
 

NnetDelSet()
 

NnetObjNam()
 

NnetObjTyp()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetRenObj()
Changes the name of a bindery object.

```
NnetRenObj( <cOldObjectName>          , ;
            <nObjectType>             , ;
            <cNewObjectName>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the name of the bindery object is changed from
<cOldObjectName> to <cNewObjectName>.

#### Description
A user must have supervisory rights in order to change names of
bindery objects.

#### See also
NnetCrtObj()
 

NnetDelObj()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetScnBin()
Scans the bindery for objects.

```
NnetScnBin( <cScanObjectName>        , ;
            <@nObjectType>           , ;
            <@nObjectID>             , ;
           [<@nObjectFlag>]          , ;
           [<@nObjectSecurity>]      , ;
           [<@lObjectHasProperty>]   , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cObjectNameFound
```

#### Return
Returns the name of the found object or a null string when no
object is found.

#### Description
The function is used to search the bindery for objects whose names
match the search condition <cScanObjectName>. This is a string
which may contain wildcard characters like "*" or "?". Multiple
objects with matching names are found using subsequent calls to
NnetScnBin().

<nObjectType>

This parameter specifies the type of the object to search for.
Use OBJ_WILD to search for any type or another constant from XBTNETW.CH to
specify a particular type. If <nObjectType> is passed by reference it
contains the type of the object actually found when the function returns.

<nObjectID>

This parameter specifies the first object ID where to start the search
from. It is of interest for subsequent calls to NnetScnBin() only and must
be passed by reference in order to find multiple objects matching the
search string. Pass -1 for the first call. When the function returns
<nObjectID> contains the ID of the found object.

<@nObjectFlag>

This parameter is of interest only when NnetScnBin() has returned.
If passed by reference <nObjectFlag> indicates whether the found object
is a static (0) or dynamic object (1).

<@nObjectSecurity>

This parameter is of interest only when NnetScnBin() has returned.
If passed by reference <nObjectSecurity> contains the security of
the found object (refer to NnetObjSec() for security).

<@lObjectHasProperties>

This parameter is of interest only when NnetScnBin() has returned.
If passed by reference the value .T. signals the existence of
properties for the found object.

#### See also
NnetCrtObj()
 

NnetObjSec()
 

NnetScnPrp()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetScnPrp()
Scans a particular bindery object for associated properties.

```
NnetScnPrp( <cObjectName>            , ;
            <nObjectType>            , ;
            <cScanPropertyName>      , ;
            <@nSequence>             , ;
           [<@nPropertyFlag>]        , ;
           [<@nPropertySecurity>]    , ;
           [<@lPropertyHasValue>]    , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cPropertyNameFound
```

#### Return
Returns the name of the found property or a null string when no
property is found.

#### Description
The function is used to search a particular bindery object for
properties whose names match the search condition <cScanPropertyName>.
This is a string which may contain wildcard characters like "*" or "?".
Multiple properties with matching names are found using subsequent calls
to NnetScnPrp().

<nObjectName>

The name of the bindery object to be scanned.

<nObjectType>

The type of the bindery object to be scanned. #define constants
from XBTNETW.CH are used for this parameter.

<@nSequence>

This parameter specifies the sequence number where to start the search
from. It is of interest for subsequent calls to NnetScnPrp() only and
must be passed by reference in order to find multiple properties matching
the search string. Pass -1 for the first call. When the function returns
<nSequence> contains the sequential number of the found property.

<@nPropertyFlag>

This parameter is of interest only when NnetScnPrp() has returned.
If passed by reference <nPropertyFlag> indicates the type of the found
property:

0 -> Static property item

1 -> Dynamic property item

2 -> Static property set

4 -> Dynamic property set

<@nPropertySecurity>

This parameter is of interest only when NnetScnPrp() has returned.
If passed by reference <nPropertySecurity> contains the security of
the found property (refer to NnetPrpSec() for security).

<@lPropertyHasValue>

This parameter is of interest only when NnetScnPrp() has returned.
If passed by reference the value .T. signals that the found property
has a value.

#### See also
NnetCrtObj()
 

NnetCrtPrp()
 

NnetPrpSec()
 

NnetScnBin()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetWritItm()
Changes a value segment of a property item.

```
NnetWritItm( <cObjectName>             , ;
             [<nObjectType>]           , ;  // Default: OBJ_USER
             <cPropertyName>           , ;
             <cPropertyValue>          , ;
             [<nSegment>]              , ;  // Default:  1
             [<lEraseNextSegments>]    , ;  // Default: .F.
             [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
           ) --> lSuccess
```

#### Return
Returns .T. if a value segment is successfully changed or
.F. in case of a failure (refer to NnetError() when the operation fails).

#### Description
The function is used to write values to properties of type item, not of
type set. The user must have write access to the property <cPropertyName>
which is associated with the bindery object <cObjectName>.

<cPropertyValue>

This is a string of max. 128 bytes which gets written to the value
segment specified with <nSegment>.

<nSegment>

An integer that contains the sequential number of the value segment to be
changed.

<lEraseNextSegments>

If .T. is passed for this parameter, the value segment with the
sequential number <nSegment> becomes the last segment of the
property and all subsequent segments are deleted.

#### See also
NnetAddSet()
 

NnetCrtObj()
 

NnetError()
 

NnetCrtPrp()
 

NnetRdItm()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

### User and Group Administration
This section contains user and group related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## NnetAccDis()
Retrieves or changes the Disabled status of a user account.

```
NnetAccDis( <cUserName>               , ;
            [<lDisableAccount>]       , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lAccountIsDisabled
```

#### Return
Returns .T. if the account of user <cUserName> is currently disabled
otherwise .F.

#### Description
To change the Disabled status of a user account <lDisableAccount> must
be passed as a logical value. In this case a successful operation is
indicated when the return value equals <lDisableAccount>.

#### See also
NnetAExpD()
 

NnetUsers()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetAddGrp()
Adds one or more users to an existing user group.

```
NnetAddGrp( <cUserGroupName>          , ;
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nAddedUsers
```

#### Return
Returns the number of users which have been added to the group
<cUserGroupName> or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be added, or as an array containing multiple
user names.

#### See also
NnetCrtGrp()
 

NnetRemGrp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetAExpD()
Retrieves or changes the expiry date of a user account.

```
NnetAExpD( <cUserName>               , ;
           [<dExpiryDate>]           , ;  // Default: NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> dExpiration
```

#### Return
Returns the expiry date for the account of user <cUserName>.

#### Description
Supervisory rights are required to change the expiry date of a user
account. <dExpiryDate> must be passed as a date value. A successful
operation is indicated when the return value equals <dExpiryDate>.

Passing an empty date (= CtoD("")) voids a previous expiry date.

#### See also
NnetAccDis()
 

NnetPExpD()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCoPriv()
Checks whether a user has server console privileges.

```
NnetCoPriv() --> lUserHasConsolePrivileges
```

#### Description
Remote access to the file server console requires special privileges.
Whether or not a user has these privileges is checked with NnetCoPriv().
Note that supervisory rights include this already.

#### See also
NnetPurge()
 

NnetSetSrv()
 

NnetSprvsr()
 

NnetUsrFre()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCPass()
Changes the password of a bindery object.

```
NnetCPass( <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           <cOldPassWord>            , ;
           <nNewPassWord>            , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the password is successfully changed or
.F. in case of a failure (refer to NnetError() when the operation fails).

#### Description
The object must have a PASSWORD property before calling NnetCPass() (refer
to NnetCrtPrp() if this property is missing).

Read/write access to the bindery object is required for a user to
change the password. Normally <cOldPassword> must be given. However,
if no password was defined or if a user has supervisory rights, a null
string can be passed for <cOldPassword>.

#### See also
NnetCrtPrp()
 

NnetVPass()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCrtGrp()
Creates a new user group.

```
NnetCrtGrp( <cNewUserGroupName>       , ;
            [<cFullGroupName>]        , ;  // Default: ""
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the new user group is successfully created or
.F. in case of a failure.

#### Description
A new user group is created as a bindery object of type OBJ_GROUP with
an empty property set named "GROUP_MEMBERS". If <cFullGroupName> is
passed this string is stored in the "IDENTIFICATION" property item
of the new bindery object.

#### See also
NnetCrtObj()
 

NnetCrtPrp()
 

NnetAddGrp()
 

NnetDelObj()
 

NnetTrust()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCrtUsr()
Creates a new user.

```
NnetCrtUsr( <cUserName>               , ;
            [<cPassWord>]             , ;  // Default: ""
            [<cFullUserName>]         , ;  // Default: ""
            [<lSupervisor>]           , ;  // Default: .F.
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the new user is successfully created or
.F. in case of a failure.

#### Description
A new user is created as a bindery object of type OBJ_USER with
the following properties: "LOGIN_CONTROL", "PASSWORD",
"GROUPS_I'M_IN" and "SECURITY_EQUALS". If <cFullUserName> is
passed this string is stored in the "IDENTIFICATION" property item
of the new bindery object. When <lSupervisor> is set .T. the new
user gains supervisory rights.

#### See also
NnetAddGrp()
 

NnetCPass()
 

NnetDelObj()
 

NnetTrust()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetGroups()
Retrieves names of existing user groups.

```
NnetGroups( [<cFileServer|nConnectID>], ;  // Type: CN
            [<cSearchGroupName>]        ;  // Default: "*"
          ) --> aUserGroupNames
```

#### Return
Returns a one dimensional array containing strings with names of user
groups which match the search string. An empty array is returned in case
of an error.

#### Description
The function is used to search the bindery for existing user groups
whose names match the search condition <cSearchGroupName>. This is a
string which may contain wildcard characters like "*" or "?". It
defaults to "*" which means that the names of all user groups are
returned in an array.

#### See also
NnetLgUser()
 

NnetUsers()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetGrpMem()
Checks whether a user is member of a particular user group.

```
NnetGrpMem( <cUserName>               , ;
            <cUserGroupName>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lIsMember
```

#### Return
Returns .T. if the user <cUserName> is a member of the user group
<cUserGroupName>, otherwise .F.

#### See also
NnetGroups()
 

NnetInGrps()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetInGrps()
Determines all user groups a user is member of.

```
NnetInGrps( <cUserName>               , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aUserGroupNames
```

#### Return
Returns a one dimensional array with the names of all user groups
the user <cUserName> is member of.

#### See also
NnetGroups()
 

NnetGrpMem()
 

NnetUsInGr()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetLgUser()
Determines all users currently logged in to the server.

```
NnetLgUser( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> aUserNames
```

#### See also
NnetUsers()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetMaxCon()
Retrieves or changes the maximum number of connections for one user.

```
NnetMaxCon( <cUserName>               , ;
            [<nMaxConnections>]       , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nMaxConnections
```

#### Return
Returns a numeric value that specifies the maximum number of workstations
a user can be logged in to the file server at the same time.

#### Description
Supervisory rights are required to change <nMaxConnections> for the user
<cUserName>. If the second parameter is given the return value must equal
<nMaxConnections> to indicate a successful operation. The value 0 for
<nMacConnections> voids any limitation set for <cUserName>.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetOCNums()
Retrieves the workstation numbers of open connections for one user.

```
NnetOCNums( [<cUserName>] ;   // Default: Current user
          ) --> cWorkstationNumbers
```

#### Return
Returns a string where each character represents the number of a
workstation currently used by a particular user.

#### Description
Console privileges are required to query the information for a user other
than the logged in user.

#### See also
NnetCoPriv()
 

NnetSetSrv()
 

NnetSprvsr()
 

NnetStaNum()
 

NnetWhoAmI()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPExpD()
Retrieves or changes the expiry date of a user password.

```
NnetPExpD( <cUserName>               , ;
           [<dExpiryDate>]           , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> dExpiration
```

#### Return
Returns the expiry date for the password of user <cUserName>.

#### Description
Supervisory rights are required to change the expiry date of a user
password. <dExpiryDate> must be passed as a date value. A successful
operation is indicated when the return value equals <dExpiryDate>.

Passing an empty date (= CtoD("")) voids a previous expiry date.

#### See also
NnetAExpD()
 

NnetPExpI()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPExpI()
Retrieves or changes the expiry interval of a user password in days.

```
NnetPExpI( <cUserName>               , ;
           [<nDaysInterval>]         , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nDaysInterval
```

#### Return
Returns the number of days after which the password of user <cUserName>
expires.

#### Description
Supervisory rights are required to change the expiry interval of a user
password. <nDaysInterval> must be passed as a numeric value. A successful
operation is indicated when the return value equals <nDaysInterval>.

Passing 0 voids a previous expiry interval.

#### See also
NnetPExpD()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPwGrce()
Retrieves or changes the number of grace logins.

```
NnetPwGrce( <cUserName>               , ;
            [<nLimit>]                , ;
            [<lMaxGraceLogins>]       , ;  // Default: .F.
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nGraceLogins
```

#### Return
Returns the number of remaining grace logins (<lMaxGraceLogins> == .F.) or
the total number of grace logins (<lMaxGraceLogins> == .T.).

#### Description
Supervisory rights are required to change the number of grace logins for a
user. This determines how many times a user can try to log in to the file
server after his/her password is expired. <nLimit> must be passed as a
numeric value to change grace logins. A successful operation is indicated
when the return value equals <nLimit>.

#### See also
NnetPExpD()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPwLen()
Retrieves or changes the minimum length for passwords.

```
NnetPwLen( <cUserName>               , ;
           [<nMinCharacters>]        , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nPasswordLength
```

#### Return
Returns the minimum number of characters required for a password.

#### Description
Supervisory rights are required to change the minimum number of
characters for a user password. <nMinCharacters> must be passed as a
numeric value. A successful operation is indicated when the return value
equals <nMinCharacters>.

Passing 0 voids a previous limit for the password.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRemGrp()
Removes one or more users from a user group.

```
NnetRemGrp( <cUserGroupName>          , ;
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nRemovedUsers
```

#### Return
Returns the number of users which have been removed from the group
<cUserGroupName> or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be removed, or as an array containing multiple
user names.

#### See also
NnetAddGrp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSprvsr()
Checks whether a user has supervisory rights.

```
NnetSprvsr() --> lUserHasSupervisoryRights
```

#### See also
NnetCoPriv()
 

NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetUserId()
Determines the user ID from user name.

```
NnetUserId( [<cUserName>] ;   // Default: Current user
          ) --> cUserID
```

#### See also
NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetUsers()
Retrieves user names which are defined on a file server.

```
NnetUsers( [<cFileServer|nConnectID>], ;  // Default: NnetSname()
           [<cSearchUserName>]         ;  // Default: "*"
         ) --> aUserNames
```

#### Return
Returns a one dimensional array containing strings with names of users
which match the search string. An empty array is returned in case of an
error.

#### Description
The function is used to search the bindery for users whose names match
the search condition <cSearchUserName>. This is a string which may
contain wildcard characters like "*" or "?". It defaults to "*" which
means that the names of all users defined for a file server are
returned in an array.

#### See also
NnetGroups()
 

NnetLgUser()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetUsInGr()
Determines all users of a particular user group.

```
NnetUsInGr( <cUserGroupName>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aUserNames
```

#### Return
Returns a one dimensional array containing strings with names of users
which are members of the group <cUserGroupName>. An empty array is
returned in case of an error.

#### See also
NnetGroups()
 

NnetGrpMem()
 

NnetInGrps()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVPass()
Verifys a password for a bindery object.

```
NnetVPass( <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           <cPassword>               , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lVerified
```

#### Return
Returns .T. if the string <cPassword> is identical with the password
defined for the bindery object <cObjectName>.

#### See also
NnetCPass()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

### Connection Services
This section contains connection related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## NnetAdr()
Determines the internet address of a user.

```
NnetAdr( [<cUserName>]             , ;  // Default: Current user
         [<nConnectionNumber>]     , ;  // Default: 1
         [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
       ) --> cInternetAddress
```

#### Return
Returns a 20 character string which contains the internet address
of <cUserName> in hexadecimal notation. Each two characters of the string
represent one byte of the internet address. The first 8 characters
(=4 bytes) are the network address and the remaining 12 characters
(=6 bytes) contain the net node address which is the physical address
of the workstation's network board.

#### See also
NnetStaId()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetAttach()
Creates a logical connection between work station and file server.

```
NnetAttach( <cFileServer> ;
          ) --> nConnectionID
```

#### Return
Returns a numeric value between 1 and 8 which is the maximum possible
number of logical connections. In case of an error 0 is returned.

#### See also
NnetLogin()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCCnSrv()
Counts the number of connected file servers.

```
NnetCCnSrv( [<lLoggedIn>] ;  // Default: .F.
          ) --> nServerCount
```

#### Return
Returns the number of logical connections to file servers (<lLoggedIn>=.F.)
or the number of file servers the user is currently logged in to
(<lLoggedIn>=.T.).

#### See also
NnetAttach()
 

NnetLogin()
 

NnetCVsSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetClrCon()
Releases an existing connection number.

```
NnetClrCon( <nConnectionNumber>       , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the specified connection number could be released, otherwise
.F.

#### Description
With each logical connection a connection number is created by the file
server. This number is stored after log out and will be reused for a
workstation when logging in again. However, the connection number may
change when all existing connection numbers are in use. In this case
a new connection number is created and assigned to the workstation.
NnetClrCon() allows to release connection numbers but should be
called with caution in order not to release an active connection.

#### See also
NnetStaNum()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCVsSrv()
Determines the number of visible file servers in a network.

```
NnetCVsSrv( [<cSearchServerName>] ;  // Default: "*"
          ) --> nServerCount
```

#### Return
Returns the number of visible file servers whose names match the
search string <cSearchServerName>.

#### Description
<cSearchServerName> is a string which may contain wildcard characters
like "*" or "?". It defaults to "*" which means that the function
counts all visible file servers.

#### See also
NnetCCnSrv()
 

NnetFSLst()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDisLog()
Disables a file server for log in.

```
NnetDisLog( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> lIsDisabled
```

#### Return
Returns .T. if the file server could be disabled for log in, otherwise
.F.

#### Description
Console privileges are required to call this function.

#### See also
NnetCoPriv()
 

NnetEnLog()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetEnLog()
Enables the file server for log in after calling NnetDisLog().

```
NnetEnLog( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> lIsEnabled
```

#### Return
Returns .T. if the file server could be enabled for log in, otherwise
.F.

#### Description
Console privileges are required to call this function.

#### See also
NnetCoPriv()
 

NnetDisLog()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetFSLst()
Retrieves names of visible file servers.

```
NnetFSLst( [<cSearchServerName>] ;  // Default: "*"
         ) --> aServerList
```

#### Return
Returns a one dimensional array containing strings with names of visible
file servers which match the search string. An empty array is returned in
case of an error.

#### Description
The function is used to search for file server names that match
the search condition <cSearchServerName>. This is a string which may
contain wildcard characters like "*" or "?". It defaults to "*" which
means that the names of all available file servers are returned in an array.

#### See also
NnetAttach()
 

NnetCVsSrv()
 

NnetLogin()
 

NnetSlist()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetInUse()
Determines the number of connected workstations.

```
NnetInUse() --> nWorkStations
```

#### Return
Returns the number of workstations currently connected to the default
file server.

#### See also
NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetLogged()
Checks whether a workstation is connected to the file server with LOGIN.

```
NnetLogged() --> lLoggedIn
```

#### Return
Returns .T. if the workstation is logged in to the file server using
the LOGIN procedure.

#### See also
NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetLogin()
Logs a user in to a file server.

```
NnetLogin( <cUserName>               , ;
           <cPassword>               , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nConnectID
```

#### Return
Returns a numeric value between 1 and 8 which is the connection ID for
the file server. In case of an error 0 is returned.

#### Description
The third parameter <nConnectID> can be passed as a numeric only when
a logical connection has been created using NnetAttach(). When a user
is already logged in to the file server NnetLogin() causes a log out
first.

#### See also
NnetAttach()
 

NnetFSLst()
 

NnetLogout()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetLogout()
Logs a user out of a file server.

```
NnetLogout( <cFileServer|nConnectID|lAll>, ;  // Type: CNL
            [<lKeepLogicalConnection>]     ;  // Default: .F.
          ) --> lIsLoggedOut
```

#### Return
Returns .T. if the user was logged out successfully, otherwise
.F.

#### Description
The first parameter may be specified either as string (file server name),
as numeric (connection ID to the file server) or as .T. (true). The
latter causes the workstation to be logged out from all file servers.

When .T. is specified for the second parameter logical connections remain
active. A logical connection to the preferred file server remains active
in any case.

#### See also
NnetLogin()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetName()
Determines a user name from an internet address.

```
NnetName( <cInternetAddress>        , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> cUserName
```

#### Return
Returns the name of the user who is logged in on the workstation with
the internet address <cInternetAddress>.

#### See also
NnetAdr()
 

NnetStaId()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSetSrv()
Defines a server as the default one.

```
NnetSetSrv( <cFileServerName> ;
          ) --> lLoggedIn
```

#### See also
NnetSname()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSlist()
Determines all connected (attached) file servers.

```
NnetSlist() --> cFileServerList
```

#### Return
Returns a string with the names of all file servers which are
attached to the workstation. The server names are delimited with CR/LF
in the string.

#### See also
NnetSetSrv()
 

TokenInit()
 

TokenNext()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSname()
Returns the name of the preferred file server.

```
NnetSname() --> cDefaultFileServerName
```

#### See also
NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetStaId()
Determines the ID of a workstation (ID of the network board)

```
NnetStaId() --> cStationID
```

#### Return
Returns 12 character string which contains the ID of the workstation's
network board.

#### See also
NnetAdr()
 

NnetStaNum()
 

NnetUserId()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetStaNum()
Determines the workstation number on the preferred file server.

```
NnetStaNum() --> nStationNumber
```

#### See also
NnetAdr()
 

NnetSetSrv()
 

NnetUserId()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetWhoAmI()
Determines the LOGIN name of a workstation.

```
NnetWhoAmI() --> cWorkstationName
```

#### Return
Returns a string of max. 48 characters length that was used as log in
name for the workstation.

#### See also
NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Capture Processes
This section contains capture related functions. All of them
are compatible to their DOS CA-Tools III complements.
Note that OS/2 supports LPT ports 1-9, which is different from 1-3 under
DOS.

---

## NnetBanner()
Retrieves or changes the current banner name.

```
NnetBanner( [<cBannerName>] ;
          ) --> cBannerName
```

#### Return
Returns a string with the actual banner name. If <cBannerName> is
specified a successful operation is indicated when the return value equals
the passed string.

#### See also
NnetPjBan()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapAct()
Checks whether capture mode is active for a particular LPT port.

```
NnetCapAct( <nLPT_Port> ;
          ) --> lCaptureIsActive
```

#### Description
Note that OS/2 supports LPT ports 1-9, which is different from 1-3 in
DOS CA-Tools.

#### See also
NnetCapBeg()
 

NnetCapCan()
 

NnetCapEnd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapBeg()
Begins capturing for a particular LPT port.

```
NnetCapBeg( <nLPT_Port> ;
          ) --> lCaptureIsActive
```

#### Return
Returns .T. if capture mode is enabled for the specified LPT port.

#### Description
Note that OS/2 supports LPT ports 1-9, which is different from 1-3 in
DOS CA-Tools.

#### See also
NnetCapAct()
 

NnetCapCan()
 

NnetCapEnd()
 

NnetCapSsf()
 

NnetSetQ()
 

NnetCapFlu()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapCan()
Cancels capturing and aborts the current print job.

```
NnetCapCan( <nLPT_Port> ;
          ) --> lAbort
```

#### Description
NOTE
OS/2 supports LPT ports 1 - 9, which is different from 1 - 3 in
CA-Tools

#### See also
NnetCapBeg()
 

NnetCapEnd()
 

NnetCapSsf()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapEnd()
Ends capturing for a particular LPT port.

```
NnetCapEnd( <nLPT_Port> ;
          ) --> lCaptureIsTerminated
```

#### Description
This function ends capturing, closes open print jobs and sends them
to the network printer.

Note that OS/2 supports LPT ports 1-9, which is different from 1-3 in
DOS CA-Tools.

#### See also
NnetCapBeg()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapFlu()
Closes the current print job and flushes it to the printer.

```
NnetCapFlu( <nLPT_Port> ;
          ) --> lJobIsFlushed
```

#### Description
The function flushes the current print job to the network printer.
Capturing remains active so that a new print job can be started
without calling NnetCapBeg() again.

Note that OS/2 supports LPT ports 1-9, which is different from 1-3 in
DOS CA-Tools.

#### See also
NnetCapAct()
 

NnetCapBeg()
 

NnetCapCan()
 

NnetCapEnd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapSsf()
Sets specific capture flags for a particular LPT port.

```
NnetCapSsf( <nLPT_Port>          , ;
            [<lEjectAtEndOfJob>] , ; // Default: .F.
            [<lPrintBannerPage>] , ; // Default: .F.
            <ignored>            , ;
            <ignored>            , ;
            [<nTabWidth>]        , ; // Default: 0
            [<nCopies>]          , ; // Default: 1
            [<nFormNumber>]        ; // Default: 0
          ) --> lChanged
```

#### Return
Returns .T. if the capture flags are sucessfully set, otherwise .F.

#### Description
Setting specific capture flags requires capturing being active.
You must call NnetCapBeg() first before a call to NnetCapSsf() will
return successfully.

<nTabWidth>

A value between 1 and 18 can be specified to define the tab width.

<nCopies>

This parameter specifies the number of copies and may be in the range
of 1 to 255.

<nFormNumber>

This parameter selects the form to be used for printing (0-255).

Changes against DOS CA-Tools

OS/2 supports LPT ports 1-9

The 4th and 5th parameters are ignored since they are not applicable
for OS/2. They were used in CA-Tools to specify timeout and server
printer. Under OS/2 both settings are defined in the printer object's
notebook.

#### See also
NnetCapBeg()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Drive Administration
OS/2 supports neither the mapping of local drives nor the mapping
of search drives. Also, all drives are mapped as Root. This is
reflected by functions NnetMap() and NnetMapInf(). The three functions
NnetDelFak(), NnetFakDep() and NnetSearch() are included to avoid
unresolved externals. They do not perform any task.

---

## NnetDelFak()
NnetDelFak() exists for compatibility reasons only.

```
NnetDelFak() --> NIL
```

#### Description
This function exists for compatibility reasons only in order to
avoid unresolved externals at link time. It is not supported under OS/2
because all drive mappings in the OS/2 environment are created as Root.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetFakDep()
NnetFakDep() exists for compatibility reasons only.

```
NnetFakDep()  -->  -1
```

#### Description
This function is not supported under OS/2 because all drive
mappings in the OS/2 environment are created as Root. This function is
only here to avoid unresolved externals at link time.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetMap()
Sets or releases drive mappings.

```
NnetMap( [<cDrive>] , ;  // Default: CurDrive()
         [<cMapPath>] )  // Default: NIL
       ) --> lSuccess
```

#### Description
<cDrive>

This is a single uppercase character (without colon!) specifying the
drive that is to be mapped. It defaults to the current drive letter.

<cMapPath>

A string which defines the directory where to map the drive to. If
omitted any mapping for <cDrive> is released.

NOTE: OS/2 supports neither the mapping of local drives nor the mapping
of search drives. Also, all drives are mapped as Root. For this reason
parameters 3 to 5 are ignored which do exist in CA-Tools III.

#### See also
NnetMapInf()
 

NnetNxtFre()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetMapInf()
Retrieves the path a drive is being mapped to.

```
NnetMapInf( [<cDrive>] ;  // Default: CurDrive()
          ) --> cPath
```

#### Return
Returns a string containing the path a drive is being mapped to.

#### Description
OS/2 does not support search drives therefore a second parameter
is ignored which does exist in CA-Tools. For <cDrive> only uppercase
letters from A to Z are allowed.

#### See also
NnetMap()
 

NnetMapMod()
 

NnetSearch()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetMapMod()
Determines the mapping mode for a drive.

```
NnetMapMod( [<cDrive>] ;  // Default: CurDrive()
          ) --> nMapMode
```

#### Return

| Return values of NnetMapMod() |  |
|---|---|
| Value | Description |
| 0 | Unknown drive |
| 1 | Network drive |
| 128 | Local drive |

#### See also
NnetMap()
 

NnetMapInf()
 

NnetSearch()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetNxtFre()
Determines the next unused drive letter.

```
NnetNxtFre( [<lDescendingSearch>] ;  // Default: .F.
          ) --> cNextFreeDriveLetter
```

#### Return
Returns the next unused drive letter or a null string if all drive
letters are used. By default the function searches from A to Z.
When .T. is passed to the function a descending search from Z to A
is performed.

#### Description
NOTE: OS/2 does not support mapping of local drives.
Unlike CA-Tools III this function skips local drives when searching.

#### See also
NnetMap()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSearch()
NnetSearch() exists for compatibility reasons only.

```
NnetSearch() --> 0
```

#### Description
OS/2 does not support search drives. This function is
only here to avoid unresolved externals at link time.

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Server Administration
This section contains functions for Server Administration. All of them
are compatible to their DOS CA-Tools III complements.

---

## NnetCopy()
Copies files within file server volumes.

```
NnetCopy( <cSourceFile>   , ;
          <cTargetFile>   , ;
          [<nBytesToCopy>]  ;  // Default: Size of source file
        ) --> nCopiedBytes
```

#### Return
Returns the number of bytes copied from source to target file or
-1 in case of an error.

#### Description
Both, source and target file must be on volumes of the same file server.
The function does not copy files between file servers or to drives
other than server volumes.

#### See also
FileCopy()
 

NnetError()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDirFre()
Determines the number of free directory entries on a server volume.

```
NnetDirFre( <nServerVolume> ;
          ) --> nFreeDirectoryEntries
```

#### Description
A call to NnetDirFree() requires console privileges.

#### See also
NnetDirMax()
 

NnetSetSrv()
 

NnetVolFre()
 

NnetVolMax()
 

NnetVolNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDirMax()
Determines the maximum number of directory entries on a server volume.

```
NnetDirMax( <nServerVolume> ;
          ) --> nMaxDirectoryEntries
```

#### Description
A call to NnetDirMax() requires console privileges.

#### See also
NnetDirFre()
 

NnetSetSrv()
 

NnetVolFre()
 

NnetVolMax()
 

NnetVolNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDirs()
Retrieves subdirectory information.

```
NnetDirs( <cPath>                  , ;
          [<nAttribute|cAttribute>], ;  // Type: NC   Default: 16
          [<lIsNetware3x>]           ;  // Default: .F.
        ) --> aDirectory
```

#### Return
Returns a two dimensional array with information about subdirectories
of <cPath> or an empty array in case of an error. The number of elements
in each subarray depends on the third parameter. #define constants
from XBTNETW.CH are used to access the subarray elements:

| Structure of the NnetDirs() Subarray |  |  |
|---|---|---|
| Element | Constant | Description |
| *) <lIsNetware3x> = .T.' |  |  |
| 1 | ND_NAME | Name of directory |
| 2 | ND_CREADATE | Creation date |
| 3 | ND_CREATIME | Creation time |
| 4 | ND_RIGHTS | Access rights |
| 5 | ND_OWNER | Name of owner |
| 6 *) | ND_UPDDATE | Date of last change |
| 7 *) | ND_UPDTIME | Time of last change |
| 8 *) | ND_ARCDATE | Date of last archive |
| 9 *) | ND_ARCTIME | Time of last archive |
| 10 *) | ND_ARCHIVER | Name of archiver |

#### Description
<cPath>

A string which contains the path whose subdirectories are to be
searched. It may contain wildcard characters like "*" or "?" but no
file specification.

<nAttribute|cAttribute>

By default this parameter is ignored. If <lIsNetware3x> is set .T.
attributes for subdirectories can be specified either as character or as
numeric value. Only those subdirectories are listed in the returned array
which match the specified attribute.

| Values for <nAttribute\|cAttribute> |  |  |
|---|---|---|
| Numeric | Character | Description |
| *) Default value |  |  |
| 1 | "R" | Read only |
| 2 | "H" | Hidden directories |
| 4 | "S" | System directories |
| 16 *) | "D" | Subdirectory |
| 32 | "A" | Archived |

To specify multiple attributes add the numeric values or concatenate
the characters.

#### See also
NnetFiles()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDskUse()
Determines the storage space used on a server volume by a particular user.

```
NnetDskUse( [<cUserName>]             , ;  // Default: Current user
            [<nVolume|cVolume>]       , ;  // Type: NC Default: 0
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nKiloBytesUsed
```

#### Return
Returns a numeric value which indicates the storage space used on a
server volume by a user in kilobytes.

#### Description
<nVolume|cVolume> my be specified either as numeric volume number
(starting with 0) or as character string containing the volume name.

NOTE: this function is not supported by NetWare 2.X

#### See also
NnetUsrFre()
 

NnetVolNam()
 

NnetVolNum()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetExtAtt()
Retrieves or sets Novell specific extended file attributes.

```
NnetExtAtt( <cFileName>   , ;
            [<nAttribute>]  ;  // Default: NIL
          ) --> nFileAttributes
```

#### Return
Returns the current Novell extended file attributes as a numeric
value (see table below).

#### Description
Note that extended file attributes as defined by Novell have nothing in
common with OS/2 extended file attributes. The following table lists
Novell attributes as well as #define constants from XBTNETW.CH:

| Novell specific extended file attributes: |  |
|---|---|
| Constant | Description |
| EXA_TTS | Transaction attribute |
| EXA_INDEX | Index attribute |
| EXA_READAU | Read audit attribute |
| EXA_WRITEAU | Write audit attribute |

To set multiple extended attributes add the respective values and
pass the sum for <nAttribute>.

#### See also
NnetTTSBeg()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetFiles()
Retrieves file information of a particular directory.

```
NnetFiles( <cDirectory>             , ;
           [<nAttribute|cAttribute>], ;  // Type: NC    Default: 0
           [<lIsNetware3x>]           ;  // Default: .F.
         ) --> aFiles
```

#### Return
Returns a two dimensional array with information about files located in
<cDirectory> or an empty array if no files are found. The number of
elements in each subarray depends on the third parameter. #define constants
from XBTNETW.CH are used to access the subarray elements:

| Structure of the NnetFiles() Subarray |  |  |
|---|---|---|
| Element | Constant | Description |
| *) <lIsNetware3x> = .T. |  |  |
| 1 | NF_NAME | File name |
| 2 | NF_SIZE | File size |
| 3 | NF_UPDDATE | Date of last change |
| 4 | NF_UPDTIME | Time of last change |
| 5 | NF_CREADATE | Creation date |
| 6 | NF_ATTR | File attributes |
| 7 | NF_EXTATTR | Novell specific extended attributes |
| 8 | NF_OWNER | Name of owner |
| 9 *) | NF_ARCDATE | Date of last archive |
| 10 *) | NF_ARCTIME | Time of last archive |
| 11 *) | NF_ARCHIVER | Name of archiver |

#### Description
<cDirectory>

A string which contains the directory whose files are to be listed.
It may contain a search mask including wildcard characters like "*" or "?"
for the file specification.

<nAttribute|cAttribute>

By default this parameter is ignored. If <lIsNetware3x> is set .T.
file attributes can be specified either as character or as
numeric value. Only those files are listed in the returned array
which match the specified attribute.

| Values for <nAttribute\|cAttribute> |  |  |
|---|---|---|
| Numeric | Character | Description |
| 1 | "R" | Read only |
| 2 | "H" | Hidden directories |
| 4 | "S" | System directories |
| 32 | "A" | Archived |

To specify multiple attributes add the numeric values or concatenate
the characters.

#### See also
NnetDirs()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetMaxRgh()
Retrieves or changes maximum (2.x) or inherited (3.x) rights for a user.

```
NnetMaxRgh( [<cPath|cFile>]    , ;  // Default: Curdir()
            [<nRights|cRights>]  ;  // Type: NC  Default: NIL
          ) --> nRights
```

#### Return
Returns the maximum rights (NetWare 2.x) or the inherited rights
(NetWare >3.x) for a user as a numeric value. Use function IsBit()
to detect which rights are granted (see tables below).

#### Description
<cPath|cFile>

This parameter is a string which contains a path or a file name depending
on the NetWare version. For NetWare 2.x only a path can be specified
whereas NetWare >3.x allows to manage rights for single files.

<nRights|cRights>

A numeric value where the rights are coded by bits set or a string which
contains characters of the following tables:

| Maximum rights of NetWare 2.x |  |  |
|---|---|---|
| Bit set | Character | Granted rights |
| 1 | "R" ead | Read access |
| 2 | "W" rite | Write acces |
| 3 | "O" pen | Open file |
| 4 | "C" reate | Create file |
| 5 | "D" elete | Delete file |
| 6 | "P" arental | Create subdirectory |
| 7 | "S" earch | Search files in directory |
| 8 | "M" odify | Modify files and/or attributes |

| Inherited rights of NetWare >3.x |  |  |
|---|---|---|
| Bit set | Character | Granted rights |
| 1 | "R" ead | Read access |
| 2 | "W" rite | Write acces |
| 3 |  | Reserved |
| 4 | "C" reate | Create file |
| 5 | "E" rase | Erase file |
| 6 | "A" ccess | Trustee rights may be changed |
| 7 | "F" ile scan | Search files in directory |
| 8 | "M" odify | Modify files and/or attributes |
| 9 | "S" upervisor | All rights/may change rights |

To change multiple rights pass a string with concatenated characters of
the above table(s).

#### See also
NnetMkdir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetMkdir()
Creates a directory on a server volume.

```
NnetMkdir( <cDirectory>     , ;
           <cRights|nRights>  ;  // Type: CN
         ) --> lSuccess
```

#### Return
Returns .T. if the subdirectory could be created.

#### Description
The function allows to create directories on a server volume and define
rights for them. Refer to function NnetRights() for <cRights|nRights>.

#### See also
NnetMaxRgh()
 

NnetRenDir()
 

NnetRights()
 

NnetRmDir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPurge()
Removes files marked for deletion from a server volume.

```
NnetPurge( <cServer|cFile>     , ;
           [<lAllMarkedFiles>]   ;  // Default: .F.
         ) --> lSuccess
```

#### Return
Returns .T. in case of a successful operation.

#### Description
The function removes files from a server volume which have been marked for
deletion. Files which are removed cannot be recovered with NnetSalvag().

NetWare 2.x

Under 2.x the first parameter specifies the name of the server to remove
files from. If <lAllMarkedFiles> is set .T. all files on all server volumes
marked for deletion are removed. If it is omitted or .F. only the files of
the current user are removed.

NetWare >3.x

Under NetWare >3.x the first parameter is a string containing the name of
the file to remove. A full qualified file name (including path) can be given.

#### See also
NnetSalvag()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRenDir()
Renames a subdirectory on a server volume.

```
NnetRenDir( <cOldPath>          , ;
            <cNewDirectoryName>   ;
          ) --> lSuccess
```

#### Return
Returns .T. when a subdurectory could be renamed.

#### Description
<cOldPath>

A string containing the current name of the subdirectory to be renamed
including full path (full qualified name).

<cNewDirectoryName>

A string containing the new name of the subdirectory without the
path specification (excluding its parent directories).

#### See also
NnetMkdir()
 

NnetRmDir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRghMsk()
Returns a rights mask depending on the NetWare version.

```
NnetRghMsk( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> cRightsMask
```

#### Return
Possible return values of NnetRghMsk()

NetWare 2.x -> "MSPDCOWR" (maximum rights)

NetWare 3.x -> "SMFAEC WR" (inherited rights)

Each character in the return string abbreviates a specific right
(refer to function NnetRights()).

#### See also
BitToC()
 

NnetRights()
 

NnetMaxRgh()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRights()
Retrieves access rights to a directory on a server volume.

```
NnetRights( <cDirectory> ;
          ) --> nRights
```

#### Return
Returns the maximum rights (NetWare 2.x) or the inherited rights
(NetWare >3.x) for a user as a numeric value. Use function IsBit()
to detect which rights are granted:

| Maximum rights of NetWare 2.x |  |  |
|---|---|---|
| Bit set | Character | Granted rights |
| 1 | "R" ead | Read access |
| 2 | "W" rite | Write acces |
| 3 | "O" pen | Open file |
| 4 | "C" reate | Create file |
| 5 | "D" elete | Delete file |
| 6 | "P" arental | Create subdirectory |
| 7 | "S" earch | Search files in directory |
| 8 | "M" odify | Modify files and/or attributes |

| Inherited rights of NetWare >3.x |  |  |
|---|---|---|
| Bit set | Character | Granted rights |
| 1 | "R" ead | Read access |
| 2 | "W" rite | Write acces |
| 3 |  | Reserved |
| 4 | "C" reate | Create file |
| 5 | "E" rase | Erase file |
| 6 | "A" ccess | Trustee rights may be changed |
| 7 | "F" ile scan | Search files in directory |
| 8 | "M" odify | Modify files and/or attributes |
| 9 | "S" upervisor | All rights/may change rights |

NOTE - Characters in the second column of the above tables are used
to code rights in form of a string (refer to NnetMaxRgh() or NnetRghMsk()).

#### See also
NetDisk()
 

NnetMaxRgh()
 

NnetRghMsk()
 

NnetVer()
 

NnetWork()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRmDir()
Removes a directory from a server volume.

```
NnetRmDir( <cDirectory> ;
         ) --> lSuccess
```

#### See also
NnetMkdir()
 

NnetRenDir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSalLst()
Determines all files marked for deletion which can be recovered (3.x)

```
NnetSalLst( [<cDirectory>] ;   // Default: CurDir()
          ) --> aRecoverableFiles
```

#### Return
Returns a two dimensional array with information about all deleted files
which can be recovered using NnetSalvag(). #define constants found in
XBTNETW.CH are used to access the subarray elements:

| Structure of the NnetSalLst() Subarray |  |  |
|---|---|---|
| Element | Constant | Description |
| 1 | SAL_NAME | File name |
| 2 | SAL_SIZE | File size |
| 3 | SAL_DATE | Date of deletion |
| 4 | SAL_TIME | Time of deletion |
| 5 | SAL_DELETOR | User who deleted the file |

#### Description
This function is only available under NetWare >3.x

#### See also
NnetSalvag()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSalvag()
Recovers files marked for deletion.

```
NnetSalvag( <cVolume|cOldFile> , ;
            [<cNewFile>]         ;   // Default: <cOldFile>
          ) --> cRecoveredFile
```

#### Return
Returns the name of the recovered file as a string or a null string
in case of an error.

#### Description
NetWare 2.x

Only <cVolume> can be specified under NetWare 2.x since this version
allows to recover files only for an entire volume. NnetSalVag()
recovers the first file found that was marked for deletion. To recover
all deleted files call NnetSalVag() until a null string is returned.

NetWare >3.x

Under NetWare 3.x a particular file <cOldFile> can be recovered and
optionally renamed to <cNewFile>. To recover all deleted files under
3.x collect the file names using NnetSalLst() and traverse the array.

#### See also
NnetPurge()
 

NnetSalLst()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetTrsLst()
Retrieves Trustee directories and files.

```
NnetTrsLst( <cObjectName>             , ;
            [<nObjectType>]           , ;  // Default: OBJ_USER
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aTrusteeDir
```

#### Return
Returns a two dimensional array with two columns. The first column
contains strings with names of Trustee directories/files and the
second one contains the corresponding rights as numeric value.

#### See also
NnetCrtObj()
 

NnetRghMsk()
 

NnetRights()
 

NnetTrust()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetTrust()
Defines or voids Trustee rights.

```
NnetTrust( <cObjectName>           , ;
           [<nObjectType>]         , ;  // Default:  OBJ_USER
           <cDirectory|cFilename>  , ;
           [<cRights|nRights>]       ;  // Type: CN  Default: NIL
         ) --> lSuccess
```

#### Description
Under NetWare 2.x Trustee rights can be defined only for directories
whereas 3.x allows the definition of Trustee rights on file basis.

To define rights <cRights|nRights> must be specified (refer to
NnetMaxRgh())

To void Trustee rights call the function without a value for
<cRights|nRights>. Note: This requires supervisory rights.

#### See also
NnetMaxRgh()
 

NnetRights()
 

NnetTrsLst()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetUsrFre()
Determines the storage space available for a particular user.

```
NnetUsrFre( [<cUserName>] ;  // Default: Current user
          ) --> nKiloBytesFree
```

#### Return
Returns a numeric value which indicates the free storage space for a
particular user on the default server in kilobytes.

#### See also
NnetCoPriv()
 

NnetSetSrv()
 

NnetSprvsr()
 

NnetVolFre()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVolFre()
Determines the free storage space on a server volume.

```
NnetVolFre( <nVolumeNumber> ;
          ) --> nBytesAvailable
```

#### See also
NnetDirFre()
 

NnetSetSrv()
 

NnetVolMax()
 

NnetVolNam()
 

NnetVolNum()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVolMax()
Determines the maximum storage space on a server volume.

```
NnetVolMax( <nVolumeNumber> ;
          ) --> nMaxBytes
```

#### See also
NnetDirFre()
 

NnetSetSrv()
 

NnetVolFre()
 

NnetVolNam()
 

NnetVolNum()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVolNam()
Determines the name of a server volume.

```
NnetVolNam( <nVolumeNumber> ;
          ) --> cVolumeName
```

#### See also
NnetDirFre()
 

NnetSetSrv()
 

NnetVolFre()
 

NnetVolMax()
 

NnetVolNum()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVolNum()
Determines the largest available server volume number.

```
NnetVolNum() --> nMaxVolumeNumber
```

#### See also
NnetDirFre()
 

NnetSetSrv()
 

NnetVolFre()
 

NnetVolMax()
 

NnetVolNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Print Queue
This section contains Print Queue related functions. All of them
are compatible to their DOS CA-Tools III complements. Note that all
functions manipulating print jobs in a queue require a user to be
defined as queue operator. This applies also to users with
supervisory rights.

---

## NnetAddQOp()
Defines one or more users as operators for a particular print queue.

```
NnetAddQOp( <cPrintQueueName>         , ;
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nAddedQueueOperators
```

#### Return
Returns the number of users which have been defined as new operators
for the print queue <cPrintQueueName> or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be defined as queue operator, or as an array
containing multiple user names.

#### See also
NnetAddQUs()
 

NnetAddQSv()
 

NnetRemQOp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetAddQSv()
Defines one or more print servers to service a particular print queue.

```
NnetAddQSv( <cPrintQueueName>            , ;
            <cPrintServer|aPrintServers> , ;  // Type: CA
            [<cFileServer|nConnectID>]     ;  // Default: NnetSname()
          ) --> nAddedPrintServers
```

#### Return
Returns the number of print servers which have been defined as new
print servers for the print queue <cPrintQueueName> or 0 in case of an
error.

#### Description
The second parameter can be specified either as a string containing the
name of a single print server, or as an array containing multiple 
print server names.

#### See also
NnetAddQOp()
 

NnetAddQUs()
 

NnetRemQSv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetAddQUs()
Defines one or more users as new queue users of a particular print queue.

```
NnetAddQUs( <cPrintQueueName>         , ;
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nAddedQueueUsers
```

#### Return
Returns the number of users which have been defined as new user of
the print queue <cPrintQueueName> or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be defined as queue user, or as an array
containing multiple user names.

#### See also
NnetAddQOp()
 

NnetAddQSv()
 

NnetRemQUs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCapJob()
Retrieves the job number of the last opened capture process.

```
NnetCapJob( [<nLPT_Port>] ;    // Default: 1
          ) --> nPrintJobNumber
```

#### Return
Returns the print job number of the capture process last opened on
<nLPT_Port> as a numeric value, or 0 in case of an error.

#### Description
Note that the return value is not a sequential number but a unique
value to identify print jobs.

OS/2 supports LPT ports 1-9, which is different from 1-3 in
DOS CA-Tools.

#### See also
NnetJDesc()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetCrtQ()
Creates a new print queue.

```
NnetCrtQ( <cPrintQueueName>         , ;
          [<cPrintQueuePath>]       , ;  // Default: "SYS:SYSTEM"
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lSuccess
```

#### Return
Returns .T. if a new print queue is successfully created or
.F. in case of a failure (refer to NnetError() when creation fails).

#### Description
Supervisory rights are required to create a new print queue.

#### See also
NnetAddQUs()
 

NnetDelQ()
 

NnetError()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetDelQ()
Deletes a print queue.

```
NnetDelQ( <cPrintQueueName>         , ;  // Type:  C
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lSuccess
```

#### Return
Returns .T. if a print queue is successfully deleted or
.F. in case of a failure (refer to NnetError() when deletion fails).

#### Description
Supervisory rights are required to delete a print queue.

#### See also
NnetCrtQ()
 

NnetError()
 

NnetJDel()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJBan()
Retrieves or sets whether or not a banner page gets printed.

```
NnetJBan( <cPrintQueueName>         , ;
          <nPrintJobNumber>         , ;
          [<lPrintBannerPage>]      , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lBannerPageGetsPrinted
```

#### Return
Returns .T. if a banner page gets printed for the print job with the
job number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJBFile()
 

NnetJList()
 

NnetPjBan()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJBFile()
Retrieves or sets the file name that gets printed on the banner page.

```
NnetJBFile( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cBannerFilename>]       , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cFilenameToPrint
```

#### Return
Returns the file name that gets printed on the banner page of the
print job with the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJBan()
 

NnetJBName()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJBName()
Retrieves or sets the job owner name that gets printed on the banner page.

```
NnetJBName( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cJobOwnerName>]         , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cOwnerNameToPrint
```

#### Return
Returns the name of the job owner that gets printed on the banner page of
the print job with the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJBan()
 

NnetJBFile()
 

NnetJList()
 

NnetPjBNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJCnt()
Returns the number of jobs waiting in a particular print queue.

```
NnetJCnt( <cPrintQueueName>         , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> nPrintJobCount
```

#### See also
NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJCopy()
Retrieves or sets the number of copies for a particular print job.

```
NnetJCopy( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           [<nCopies>]               , ;  // Default:  NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nCopiesToPrint
```

#### Return
Returns the number of copies that will be printed for the print job with
the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetPsAJob()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJCpl()
Retrieves or sets the number of characters per line for a print job.

```
NnetJCpl( <cPrintQueueName>         , ;  //
          <nPrintJobNumber>         , ;  //
          [<nCharsPerLine>]         , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> nCharsPerLine
```

#### Return
Returns the number of characters per line that will be printed for the
print job with the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJLpp()
 

NnetJTxt()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJDel()
Deletes a print job from a particular print queue.

```
NnetJDel( <cPrintQueueName>         , ;  // Type:  C
          <nPrintJobNumber>         , ;  // Type:  N
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lSuccess
```

#### Return
Returns .T. if a print job is successfully deleted from a queue or
.F. in case of a failure (refer to NnetError() when deletion fails).

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetError()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJDesc()
Retrieves or sets the job description that gets printed on the banner page.

```
NnetJDesc( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           [<cJobDescription>]       , ;  // Default: NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cDescription
```

#### Return
Returns a string with the job description that gets printed on the banner
page of the print job with the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJBName()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJEDate()
Retrieves the entry date of a print job.

```
NnetJEDate( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> dJobEntryDate
```

#### Return
Returns the date a print job has entered a print queue.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJETime()
 

NnetJList()
 

NnetJSDate()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJETime()
Retrieves the entry time of a print job.

```
NnetJETime( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cJobEntryTime
```

#### Return
Returns a string with the time a print job has entered a print queue.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJSTime()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJFile()
Retrieves the name of a job file.

```
NnetJFile( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cJobFilename
```

#### Return
Returns a string with the name of the job file that was created by
the queue management system.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJSize()
 

NnetQDir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJFlags()
Retrieves or sets job control flags.

```
NnetJFlags( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<nControlFlags>]         , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nJobControlFlags
```

#### Return
Returns the job control flags as a numeric value. Use function
IsBit() to detect which flags are set (see table below).

#### Description
To change one or more job control flags, add the numeric values from
the following table and use the sum for <nControlFlags>.

| Job control flags |  |  |
|---|---|---|
| Bit set | Value | Description |
| 4 | 8 | Service Auto-Start flag When this bit is set, the job will be serviced if a job server connection is broken even if the client has not started the job. |
| 5 | 16 | Service Restart flag When this bit is set, the job remains in the queue if the server aborts the job. Otherwise the job is removed from the queue when the server aborts the job. |
| 6 | 32 | Entry Open flag When set, this bit indicates that the job is not closed yet and not ready to be processed. |
| 7 | 64 | User Hold flag When this bit is set, the job advances in the queue but will not be processed until the bit is cleared either by the job owner or by a queue operator. |
| 8 | 128 | Operator Hold flag y a queue operator. |

#### See also
IsBit()
 

NnetCapJob()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJForm()
Retrieves or sets a form name for a print job.

```
NnetJForm( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           [<cPrintFormName>]        , ;  // Default: NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cFormName
```

#### Return
Returns a string with the form name to be used by the print job with
the number <nPrintJobNumber>.

#### Description
<cPrintFormName> is limited to 15 characters.

Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJList()
Retrieves a string with binary numbers of jobs waiting in the queue.

```
NnetJList( <cPrintQueueName>         , ;  // Type:  C
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cPrintJobNumbers
```

#### Return
Returns a string with the job numbers of the queue <cPrintQueueName>
coded in binary format. Each 2 characters of the string define one
job number. Use function Bin2I() to decode the string.

#### Description
Job numbers are unique numbers created by the queue management system.
They are used to identify a particular job.

#### See also
NnetCapJob()
 

NnetJCnt()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJLpp()
Retrieves the number of lines per page for a print job.

```
NnetJLpp( <cPrintQueueName>         , ;
          <nPrintJobNumber>         , ;
          [<nLinesPerPage>]         , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> nLinesPerPage
```

#### Return
Returns the number of lines per page that will be printed for the
print job with the number <nPrintJobNumber>.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetJCpl()
 

NnetJTxt()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJOwner()
Retrieves the login name of a print job owner.

```
NnetJOwner( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cUserName
```

#### Return
Returns a string with the user name of the job owner.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJPoint()
Determines whether or not to process a job when capturing aborts.

```
NnetJPoint( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<lPrintOnAbort>]         , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lPrintOnAbort
```

#### Return
Returns .T. if a job gets printed even if capturing aborts. When .F. is
returned a job will be removed from the queue on capture abort.

#### See also
NnetJFlags()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJPos()
Retrieves or changes the position of a job in a queue.

```
NnetJPos( <cPrintQueueName>         , ;
          <nPrintJobNumber>         , ;
          [<nPositionInQueue>]      , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> nPositionInQueue
```

#### Return
Returns the ordinal position of a job in a queue as numeric value or
-1 in case of an error.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJSDate()
Retrieves or sets the start date for a job.

```
NnetJSDate( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<dStartDate>]            , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> dStartDate
```

#### Return
Returns a date that will be used as starting day for the processing of
the print job with the number <nPrintJobNumber>. If no start date is
set or in case of an error an empty date is returned.

#### Description
When specifying a start date for a job it normally is also necessary to
specify a start time with NnetJSTime().

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJEDate()
 

NnetJList()
 

NnetJSTime()
 

NnetSTime()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJSize()
Retrieves the size of a job file in bytes.

```
NnetJSize( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nJobFileSize
```

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetJFile()
 

NnetJList()
 

NnetQDir()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJSrv()
Retrieves or sets the current print server.

```
NnetJSrv( <cPrintQueueName>         , ;
          <nPrintJobNumber>         , ;
          [<cPrintServerName>]      , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> cPrintServerName
```

#### Return
Returns a string containing the name of the print server that will
process the job with the number <nPrintJobNumber> or a null string
in case of an error.

If <cPrintServerName> is passed to NnetJSrv() and the job <nPrintJobNumber>
is already in process the name of the current print server is returned.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJWork()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJSTime()
Retrieves or sets the start time for a job.

```
NNETJSTIME( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<cStartTime>]            , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cStartTime
```

#### Return
Returns a time string that will be used as starting time for the
processing of the print job with the number <nPrintJobNumber>. If no
start time is set or in case of an error an empty time string is returned.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJETime()
 

NnetJList()
 

NnetJSDate()
 

NnetSTime()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJSupFF()
Retrieves or sets whether or not a form feed occurs at the end of a job.

```
NnetJSupFF( <cPrintQueueName>         , ;
            <nPrintJobNumber>         , ;
            [<lSuppressFormFeed>]     , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuppressFormFeed
```

#### Return
Returns .T. if an automatic form feed (EJECT) is suppressed when a
print job is finished.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJBan()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJTabs()
Retrieves or sets the tab width for a print job.

```
NnetJTabs( <cPrintQueueName>         , ;
           <nPrintJobNumber>         , ;
           <nTabWidth>               , ;  // Default: NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nTabWidth
```

#### Return
Returns the number of spaces a tab (Chr(9)) is expanded to when
printing text jobs. A value of 0 indicates no tab expansion and -1 is
returned in case of an error.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJTxt()
 

NnetJList()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJTxt()
Determines whether a job is printed as text or binary information.

```
NnetJTxt( <cPrintQueueName>         , ;
          <nPrintJobNumber>         , ;
          [<lIsTextFile>]           , ;  // Default: NIL
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lIsTextFile
```

#### Return
Returns .T. if a job file is printed as text or .F. when it is a
binary job.

#### Description
Note that <nPrintJobNumber> is not a sequential number of print jobs
but a unique value used to identify a job. It can be retrieved using
NnetCapJob() or NnetJList().

#### See also
NnetCapJob()
 

NnetJList()
 

NnetJTabs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetJWork()
Checks whether a print job is currently being printed.

```
NnetJWork( <cPrintQueueName>         , ;  // Type:  C
           <nPrintJobNumber>         , ;  // Type:  N
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lIsPrinting
```

#### Return
Returns .T. when a job is currently being processed by a print server,
otherwise .F.

#### See also
NnetJSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetNQSrvs()
Determines the number of print servers which service a print queue.

```
NnetNQSrvs( <cPrintQueueName>         , ;
            [<lAllServers>]           , ;  // Default: .F.
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrintServerCount
```

#### Return
Return values of NnetNQSrvs()

<lAllServers> = .F. (default)

The number of print servers currently attached to service the queue
<cPrintQueueName>.

<lAllServers> = .T.

The number of print servers assigned to the queue <cPrintQueueName>.

#### See also
NnetPSAddQ()
 

NnetQSrvs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetQDir()
Retrieves the directory of a print queue on a server volume.

```
NnetQDir( <cPrintQueueName>         , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> cQueueDirectory
```

#### Return
Returns a string with the directory the queue is located in or a
null string in case of an error.

#### See also
NnetJFile()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetQOps()
Retrieves the names of queue operators

```
NnetQOps( <cPrintQueueName>         , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> aQueueOperatorNames
```

#### Return
Returns a one dimensional array. Each element contains a string with
the name of the user who is assigned a queue operator for <cPrintQueueName>.

#### See also
NnetQUsers()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetQSrvs()
Determines the names of print servers which service a print queue.

```
NnetQSrvs( <cPrintQueueName>         , ;
           [<lAllServers>]           , ;  // Default: .F.
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> aPrintServer
```

#### Return
Returns a one dimensional array. Each element contains a string with
the name of a print server.

<lAllServers> = .F. (default)

The names of print servers currently attached to service the queue
<cPrintQueueName>.

<lAllServers> = .T.

The names of print servers assigned to the queue <cPrintQueueName>.

#### See also
NnetNQSrvs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetQStat()
Retrieves or changes the queue status.

```
NnetQStat( <cPrintQueueName>         , ;
           [<nStatus>]               , ;  // Default: NIL
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nStatus
```

#### Return
Returns the queue status as a numeric value or -1 in case of an error.
Use function IsBit() to identify different states (see table below).

#### Description
To change one or more queue status flags, add the numeric values from
the following table and use the sum for <nStatus>.

| Bits set for queue status |  |  |
|---|---|---|
| Bit set | Value | Description |
| 2 | 2 | Currently no jobs can be added to the queue |
| 3 | 4 | Currently no print servers can be attached |
| 5 | 16 | Currently no jobs are processed in the queue |

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetQUsers()
Determines names of queue users.

```
NnetQUsers( <cPrintQueueName>         , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aQueueUserNames
```

#### Return
Returns a one dimensional array containing strings with names of queue
users.

#### See also
NnetQOps()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRemQOp()
Removes one or more queue operators.

```
NnetRemQOp( <cPrintQueueName>         , ;
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nRemovedQueueOperators
```

#### Return
Returns the number of users which have been removed from the
print queue's operators list or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be removed as queue operator, or as an array
containing multiple user names.

#### See also
NnetRemQUs()
 

NnetAddQOp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRemQSv()
Removes one ore more print queue servers.

```
NnetRemQSv( <cPrintQueueName>            , ;
            <cPrintServer|aPrintServers> , ;  // Type: CA
            [<cFileServer|nConnectID>]     ;  // Default: NnetSname()
          ) --> nRemovedPrintServers
```

#### Return
Returns the number of print servers which have been removed as
print servers for the print queue <cPrintQueueName> or 0 in case of an
error.

#### Description
The second parameter can be specified either as a string containing the
name of a single print server, or as an array containing multiple 
print server names.

#### See also
NnetAddQSv()
 

NnetRemQOp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetRemQUs()
Removes one or more print queue users.

```
NnetRemQUs( <cPrintQueueName>         , ;  // Type:  C
            <cUserName|aUserNames>    , ;  // Type: CA
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nRemovedQueueUsers
```

#### Return
Returns the number of users which have been removed as user of
the print queue <cPrintQueueName> or 0 in case of an error.

#### Description
The second parameter can be specified either as a string containing the
name of a single user to be removed as queue user, or as an array
containing multiple user names.

#### See also
NnetAddQOp()
 

NnetRemQOp()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSetQ()
Defines the print queue for capture mode.

```
NnetSetQ( <nLPT_Port>      , ;
          <cPrintQueueName>  ;
        ) --> lSuccess
```

#### Return
Returns .T. if the queue <cPrintQueueName> could be defined for capture
mode.

#### See also
NnetCapSsf()
 

NnetSetSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Print Job Configuration
This section contains functions related to Print Job Configuartion.
They access the PRINTCON.DAT file. All of them are compatible to
their DOS CA-Tools III complements.

---

## NnetPjAdd()
Creates a new print job configuration record in PRINTCON.DAT

```
NnetPjAdd( <cJobRecordName>          , ;
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the print job configuration record could be created.

#### Description
<JobRecordName> is a string that uniquely identifies the configuration
record. If the job record already exists it is overwritten. The job
record is initialized with default values which can be changed with
other NnetPj..() functions.

#### See also
NnetPjCrt()
 

NnetPjDef()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjBan()
Configures whether or not a banner page gets printed.

```
NnetPjBan( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<lPrintBannerPage>]      , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lBannerPageGetsPrinted
```

#### Return
Returns .T. if a banner page gets printed for print jobs configured
by the record <cJobRecordName>.

#### See also
NnetJBan()
 

NnetPjBNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjBNam()
Configures the file name that gets printed on the banner page.

```
NnetPjBNam( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cBannerFilename>]       , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cFilenameToPrint
```

#### Return
Returns the name of the file that gets printed on the banner page
for print jobs configured by the record <cJobRecordName>.

#### See also
NnetJBFile()
 

NnetPjBan()
 

NnetPjUsr()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjCap()
Configures the Auto End Capture mode.

```
NnetPjCap( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<lAutoEndCapture>]       , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lCaptureMode
```

#### Return
Returns .T. if Auto End Capture mode is enabled for print jobs configured
by the record <cJobRecordName>.

#### See also
NnetCapAct()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjCapF()
Begins capturing using capture flags from a job configuration record.

```
NnetPjCapF( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. when capturing is started with the flags configured in the
job record <cJobRecordName>.

#### Description
After a successful call to NnetPjCapF() the capture process is active.
NnetCapBeg() can be omitted then.

#### See also
NnetCapBeg()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjCnt()
Determines the number of print job configuration records in PRINTCON.DAT

```
NnetPjCnt( [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nJobRecordCount
```

#### See also
NnetPjAdd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjCopy()
Configures the number of copies for a print job record.

```
NnetPjCopy( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<nCopies>]               , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nCopiesToPrint
```

#### Return
Returns the number of copies that will be printed for print jobs
configured by the record <cJobRecordName>.

#### See also
NnetJCopy()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjCrt()
Creates an empty print job configuration file (= PRINTCON.DAT)

```
NnetPjCrt( [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Description
The empty job configuration file will be created in the SYS:MAIL
directory of the user <cUserName>. Job configurations may then be added
using NnetPjAdd().

Note that an already existing PRINTCON.DAT file will be overwritten
without warning.

#### See also
NnetPjAdd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjDef()
Retrieves or sets the default job configuration record.

```
NnetPjDef( [<cDefaultJobRecord>]     , ;  // Type:  C
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cDefaultJobRecord
```

#### Return
Returns a string with the name of the default job configuration record
for the user <cUserName>.

#### See also
NnetPjAdd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjDel()
Deletes a job configuration record from PRINTCON.DAT

```
NnetPjDel( <cJobRecordName>          , ;  // Default: NnetPjDef()
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the job configuration record <cJobRecordName> is deleted
sucessfully.

#### See also
NnetPjAdd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjDev()
Configures the device name for a print job record.

```
NnetPjDev( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<cDevice>]               , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cDevice
```

#### Return
Returns a string with the name of the device that will be used for
print jobs configured by the record <cJobRecordName>.

#### See also
NnetPjForm()
 

NnetPjMode()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjForm()
Configures the form name for a print job configuration record.

```
NnetPjForm( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cFormName>]             , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cFormName
```

#### Return
Returns a string with the form name to be used for print jobs
configured by the record <cJobRecordName>.

#### See also
NnetJForm()
 

NnetPjDev()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjFSrv()
Configures the file server name for a print job record.

```
NnetPjFSrv( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cServerName>]           , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cServerName
```

#### Return
Returns a string with the name of the file server that will be used for
print jobs configured by the record <cJobRecordName>.

#### See also
NnetPjDev()
 

NnetPjPSrv()
 

NnetPjQ()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjList()
Retrieves the names of print job configuration records for a user.

```
NnetPjList( [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aJobRecordNames
```

#### Return
Returns a one dimensional array. Each element contains a string with
the name of a job configuration record.

#### See also
NnetPjDef()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjLpt()
Configures the local LPT port for a print job configuration record.

```
NnetPjLpt( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<nLPT_Port>]             , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nLPT_Port
```

#### Return
Returns a numeric value between 1 and 9 that indicates the local LPT
port used for print jobs configured by the record <cJobRecordName>.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjMode()
Configures the device mode for a print job configuration record.

```
NnetPjMode( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cDeviceMode>]           , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cDeviceMode
```

#### Return
Returns a string with the device mode that will be used for
print jobs configured by the record <cJobRecordName>.

#### See also
NnetPjDev()
 

NnetPjFSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjNoty()
Configures the notification mode for a print job configuration record.

```
NnetPjNoty( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<lNotifyWhenDone>]       , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lNotifyWhenDone
```

#### Return
Returns .T. when a notification message is to be sent after a print
job is finished.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjPSrv()
Configures the print server name for a print job record.

```
NnetPjPSrv( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<cPrintServer>]          , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cPrintServer
```

#### Return
Returns a string with the name of the print server that will be used for
print jobs configured by the record <cJobRecordName>.

#### See also
NnetCapJob()
 

NnetJSrv()
 

NnetPjDev()
 

NnetPjFSrv()
 

NnetPjQ()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjQ()
Configures the print queue name for a print job record.

```
NnetPjQ( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
         [<cPrintQueueName>]       , ;  // Default: NIL
         [<cUserName>]             , ;  // Default: Current user
         [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
       ) --> cPrintQueueName
```

#### Return
Returns a string with the name of the print queue that will be used for
print jobs configured by the record <cJobRecordName>.

#### See also
NnetPjFSrv()
 

NnetPjPSrv()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjSupf()
Configures whether or not a form feed is issued at the end of a job.

```
NnetPjSupf( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<lSuppressFormFeed>]     , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuppressFormFeed
```

#### Return
Returns .T. if an automatic form feed (EJECT) is suppressed when a
print job is finished.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjTabs()
Configures the tab width for a print job configuration record.

```
NnetPjTabs( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<nTabWidth>]             , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nTabWith
```

#### Return
Returns the number of spaces a tab (Chr(9)) is expanded to when
printing text jobs configured by the record <cJobRecordName>.
A value of 0 indicates no tab expansion and -1 is returned in case of
an error.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjTxt()
Configures text or binary mode for a print job record.

```
NnetPjTxt( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<lIsTextFile>]           , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lIsTextFile
```

#### Return
Returns .T. if a job file is printed as text or .F. when it is a
binary job.

#### See also
NnetPjTabs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjUsr()
Configures the job owner name that gets printed on the banner page.

```
NnetPjUsr( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
           [<cJobOwnerName>]         , ;  // Default: NIL
           [<cUserName>]             , ;  // Default: Current user
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cOwnerNameToPrint
```

#### Return
Returns the name of the job owner that gets printed on the banner page of
a print job configured by the record <cJobRecordName>.

#### See also
NnetJBName()
 

NnetPjBan()
 

NnetPjBNam()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPjWait()
Configures the time out for a print job configuration record.

```
NnetPjWait( [<cJobRecordName>]        , ;  // Default: NnetPjDef()
            [<nTimeout>]              , ;  // Default: NIL
            [<cUserName>]             , ;  // Default: Current user
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nTimeout
```

#### Return
Returns a numeric value that indicates the timeout in seconds for
a print job configured by the record <cJobRecordName>. When this
time elapses without any data being printed the job automatically
gets closed. A value of 0 stand for 'no timeout' and -1 indicates an
error.

#### See also
NnetPjCap()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Print Server
This section contains Print Server related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## NnetPsAcc()
Determines access rights to a print server.

```
NnetPsAcc( <cPrintServer>            , ;  // Type:  C
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nAccessRights
```

#### Return
Returns a numeric value that indicates access rights:

| Return values of NnetPsAcc() |  |
|---|---|
| Value | Description |
| -1 | Error occured |
| 0 | Limited access |
| 1 | User access |
| 2 | Operator access |

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsAddQ()
Assigns a printer serviced by a print server to a queue.

```
NnetPsAddQ( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            <cPrintQueueName>         , ;
            [<nPriority>]             , ;  // Default: 1
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the printer with number <nPrinterNumber> could be
assigned to the print queue <cPrintQueueName>.

#### Description
<nPrinterNumber> is a numeric value between 0 and 15 which indicates the
printer connected to the print server (Up to 16 printers can be serviced
by one print server).

For <nPriority> a value between 1-10 is valid, with 1 being the highest
priority.

#### See also
NnetAddQSv()
 

NnetPsAcc()
 

NnetPsDelQ()
 

NnetQSrvs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsAJob()
Tells a print server to abort the currently printed job.

```
NnetPsAJob( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<nAbortMode>]            , ;  // Default: PSJ_RET2Q
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the job is aborted which currently gets printed on the
printer <nPrinterNumber>.

#### Description
Two #define constants from XBTNWPS.CH are used to specify <nAbortMode>:

PSJ_RET2Q

The current job is returned to the queue (default). Note that the
Service Restart flag must be set (refer to NnetJFlags()).

PSJ_THROWAWAY

The current job is aborted and discarded.

#### See also
NnetJFlags()
 

NnetPStop()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsAno()
Assigns a bindery object to a print server for notifications.

```
NnetPsAno( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           [<nFirstNotification>]    , ;  // Default: 30
           [<nNextNotification>]     , ;  // Default: 60
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the object <cObjectName> could be assigned to the
print server <cPrintServerName>.

#### Description
The function assigns a bindery object (normally of type OBJ_USER) to a
print server. Whenever an error condition occurs during printing on
the printer <nPrinterNumber> (e.g. printer out of paper) the print
server sends a notification message to the assigned object. Since
the object normally is a user <cObjectName> is the name of that user.

The first notify message is sent after <nFirstNotification> seconds and
subsequent messages are sent after <nNextNotification> seconds until
the error condition is resolved.

#### See also
NnetPsCno()
 

NnetPsDno()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsArp()
Determines available remote printers.

```
NnetPsArp( <cPrintServerName>        , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> aRemotePrinters
```

#### Return
Returns a two dimensional array with information about remote printers
serviced by the print server <cPrintServerName>. #define constants are
found in XBTNWPS.CH to access the subarrays:

| Structure of the NnetPsArp() Subarray |  |  |  |
|---|---|---|---|
| Element | Constant | Datatype | Description |
| 1 | ARP_NAME | C | Name of remote printer |
| 2 | ARP_NUM | N | Remote printer number |
| 3 | ARP_TYPE | N | Type of remote printer |

Possible values for the array element ARP_TYPE are listed in the following
table:

| Values for the ARP_TYPE element |  |
|---|---|
| Constant | Description |
| PSP_REMLPT1 | Remote printer connected to LPT1 |
| PSP_REMLPT2 | Remote printer connected to LPT2 |
| PSP_REMLPT3 | Remote printer connected to LPT3 |
| PSP_REMCOM1 | Remote printer connected to COM1 |
| PSP_REMCOM2 | Remote printer connected to COM2 |
| PSP_REMCOM3 | Remote printer connected to COM3 |
| PSP_REMCOM4 | Remote printer connected to COM4 |

#### See also
NnetPsRRP()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsCanD()
Cancels Print Server Down request.

```
NnetPsCanD( <cPrintServerName>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### See also
NnetPsDown()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsChgQ()
Changes priority of a print queue .

```
NnetPsChgQ( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            <cPrintQueueName>         , ;
            [<nPriority>]             , ;  // Default: 1
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the priority for the print queue <cPrintQueueName> is
changed.

#### Description
When a print server services multiple queues on one printer each
queue can be assigned a priority between 1 (highest) and 10 (lowest).

#### See also
NnetPsAddQ()
 

NnetPsDelQ()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsCno()
Changes notification intervals for a print server.

```
NnetPsCno( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           [<nFirstNotification>]    , ;  // Default: 30
           [<nNextNotification>]     , ;  // Default: 60
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the settings for the notification intervals are changed.

#### Description
Whenever an error condition occurs during printing on the printer
<nPrinterNumber> (e.g. printer out of paper) the print server sends a
notification message to the assigned bindery object <cObjectName>.
The first notify message is sent after <nFirstNotification> seconds and 
subsequent messages are sent after <nNextNotification> seconds until
the error condition is resolved.

#### See also
NnetPsAno()
 

NnetPsDno()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsDelQ()
Removes a printer serviced by a print server from a queue.

```
NnetPsDelQ( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            <cPrintQueueName>         , ;
            [<lAbortCurrentJob>]      , ;  // Default: .F.
            [<nAbortMode>]            , ;  // Default: PSJ_RET2Q
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the printer with number <nPrinterNumber> could be
removed from the print queue <cPrintQueueName>.

#### Description
If <lAbortCurrentJob> is set .T. the printer is immediately removed
from the queue even if the current job is not finished. In this case
<nAbortMode> determines whether to return the current job to the queue
(= PSJ_RET2Q) or to discard the job (= PSJ_THROWAWAY).

#### See also
NnetPsAJob()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsDno()
Deletes a bindery object from a print server's notify list.

```
NnetPsDno( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           <cObjectName>             , ;
           [<nObjectType>]           , ;  // Default: OBJ_USER
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the bindery object <cObjectName> is removed from the
notify list of print server <cPrintServerName>.

#### See also
NnetPsAno()
 

NnetPsCno()

#### File info

**Include file**

XBTNETW.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsDown()
Issues Print Server Down request.

```
NnetPsDown( <cPrintServerName>        , ;
            [<lAbortCurrentJobs>]     , ;  // Default: .F.
            [<nAbortMode>]            , ;  // Default: PSJ_RET2Q
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the Print Server Down request is sent successfully.

#### Description
If <lAbortCurrentJobs> is omitted or set .F. the down request can be
cancelled with NnetPsCanD() as long as there are jobs currently being
printed.

If <lAbortCurrentJobs> is set .T. the print server is immediately shut down
even if current jobs are not finished. In this case <nAbortMode> determines
whether to return the current jobs to the queue (= PSJ_RET2Q) or to
discard the jobs (= PSJ_THROWAWAY).

#### See also
NnetPsCanD()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsErr()
Determines the error code of the last print server operation.

```
NnetPsErr() --> nErrorCode
```

#### Return
The following table lists print server error codes.

| Possible return values of NnetPsErr() |  |
|---|---|
| Value | Description |
| 0 | No error |
| 64 | SPX connection not available |
| 65 | SPX connection not initialized |
| 66 | No such print server |
| 67 | Unable to get server address |
| 68 | Unable to connect to server |
| 69 | No available IPX sockets |
| 70 | Already attached to a print server |
| 71 | IPX connection not initialized |
| 237 | Connection terminated |
| 257 | Too many file servers |
| 258 | Unknown file server |
| 259 | Bindery is locked |
| 260 | Server time out |
| 261 | No response |
| 262 | Print server already attached |
| 263 | Unable to attach print server |
| 264 | No account balance |
| 265 | No credit left |
| 266 | Intruder detection lock |
| 267 | Too many connections |
| 268 | Account disabled |
| 269 | Unauthorized time |
| 270 | Unauthorized station |
| 271 | No more grace left |
| 272 | Login is disabled |
| 273 | Illegal account name |
| 274 | Password has expired |
| 275 | Access denied |
| 276 | Unable to login |
| 277 | Printer is already installed |
| 278 | Unable to open configuration file |
| 279 | Unable to read configuration file |
| 280 | Unknown printer type |
| 281 | Maximum of forms exceded |
| 282 | No such print job |
| 283 | Unknown printer error |
| 284 | Communications error |
| 285 | Mode is not supported |
| 512 | No such queue |
| 513 | Not authorized for queue |
| 514 | Queue halted |
| 515 | Unable to attach to queue |
| 516 | Too many queue servers |
| 768 | Invalid request |
| 769 | Not enough memory |
| 770 | No such printer |
| 771 | Invalid parameter |
| 772 | Printer is busy |
| 773 | Unable to detach primary server |
| 774 | Print server going down |
| 775 | Not connected |
| 776 | Already in use |
| 777 | No job active |
| 778 | Not attached to server |
| 779 | Already in list |
| 780 | Print server is down |
| 781 | Not in list |
| 782 | No rights |
| 783 | Command is not supported |
| 784 | Password unavailable |
| 785 | Illegal notify object |
| 1024 | Unable to verify identity |
| 1025 | Not a remote printer |
| 1026 | Unauthorized printer |

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsFF()
Sends a Form Feed to a printer serviced by a print server.

```
NnetPsFF( <cPrintServerName>        , ;
          <nPrinterNumber>          , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lSuccess
```

#### Return
Returns .T. if a Form Feed is sent to the printer <nPrinterNumber>.

#### See also
NnetPsMToF()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJByt()
Determines the number of bytes already printed for the current job.

```
NnetPsJByt( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nBytesPrinted
```

#### See also
NnetPsJPco()
 

NnetPsJSiz()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJDsc()
Retrieves the description of the current job.

```
NnetPsJDsc( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cJobDescription
```

#### See also
NnetJDesc()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJFrm()
Retrieves the form number of the current job.

```
NnetPsJFrm( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nFormNumber
```

#### See also
NnetPForms()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJFs()
Retrieves the file server's name of the current job.

```
NnetPsJFs( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cFileServer
```

#### See also
NnetPsJQ()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJNo()
Retrieves the unique job number of the current job.

```
NnetPsJNo( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nJobNumber
```

#### See also
NnetJList()
 

NnetPsJQ()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJPco()
Retrieves the number of printed copies of the current job.

```
NnetPsJPco( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrintedCopies
```

#### See also
NnetPsJTco()
 

NnetPsJByt()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJQ()
Retrieves the name of the print queue of the current job.

```
NnetPsJQ( <cPrintServerName>        , ;
          <nPrinterNumber>          , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> cPrintQueueName
```

#### See also
NnetPsJFs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJSiz()
Retrieves the size of the current job in bytes.

```
NnetPsJSiz( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nJobSize
```

#### See also
NnetPsJByt()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJTco()
Retrieves the number of total copies for the current job.

```
NnetPsJTco( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nTotalCopies
```

#### See also
NnetPsJPco()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsJTxt()
Checks whether the current job contains text or binary information.

```
NnetPsJTxt( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lIsTextJob
```

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsLIn()
Logs a print server in to a file server.

```
NnetPsLIn( <cPrintServerName>        , ;
           <cPassword>               , ;
           <cLoginServerName>        , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the print server <cPrintServerName> was logged in to
the file server <cLoginServerName>.

#### Description
Note that <cFileServer> denotes the file server the workstation processing
function NnetPsLIn() is logged in to.

To log the print server <cPrintServerName> in to the file server
<cLoginServerName> a password may be required. If no password is 
necessary a null string must be specified for <cPassword>.

#### See also
NnetPsLOut()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsLOut()
Logs out a print server from a file server.

```
NnetPsLOut( <cPrintServerName>         , ;
            <cLogoutServerName>        , ;
            [<lAbortCurrentJobs>]      , ;  // Default: .F.
            [<nAbortMode>]             , ;  // Default: PSJ_RET2Q
            [<cFileServer|nConnectID>]   ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the print server <cPrintServerName> was logged out from
the file server <cLogoutServerName>.

#### Description
Note that <cFileServer> denotes the file server the workstation processing
function NnetPsLOut() is logged in to.

If <lAbortCurrentJobs> is omitted or set .F. the print server finishes
all jobs currently being printed before it logs out from the file
server <cLogoutServerName>.

If <lAbortCurrentJobs> is set .T. the print server <cPrintServerName> is
immediately logged out from <cLogoutServerName> even if current jobs are
not finished. In this case <nAbortMode> determines whether to return the
current jobs to the queue (= PSJ_RET2Q) or to discard the jobs
(= PSJ_THROWAWAY).

#### See also
NnetPsLIn()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsMToF()
Marks the Top of Form on a printer serviced by a print server.

```
NnetPsMToF( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            <cCharacter|nAsciiCode>   , ;  // Type: CN
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the beginning of a page (Top of Form) is marked.

#### Description
If the printer <nPrinterNumber> currently is idle NnetMToF() fills
a line with a single character specified with <cCharacter|nAsciiCode>
to mark the beginning of a new page.

#### See also
NnetPsFF()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsNMod()
Retrieves the number of print queue service modes.

```
NnetPsNMod( <cPrintServerName>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nQueueServiceModeCount
```

#### Return
Returns a numeric value which indicates the number of available queue
service mode or -1 in case of an error.

| Standard queue service modes |
|---|
| Description |
| Forms are changed as needed |
| Change of forms is minimized within a queue |
| Forms are never changed |
| Change of forms is minimized across queues |

#### See also
NnetPsPMod()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsNotL()
Retrieves information about notify objects assigned to a print server.

```
NnetPsNotL( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aNotifyList
```

#### Return
Returns a two dimensional array with information about notify objects
assigned to the print server <cPrintServerName>. #define constants
from XBTNWPS.CH are used to access the subarray elements:

| Structure of the NnetPsNotL() Subarray |  |  |
|---|---|---|
| Element | Constant | Description |
| 1 | NL_SERVER | Name of file server |
| 2 | NL_NAME | Notifiy object name |
| 3 | NL_TYPE | Notifiy object type |
| 4 | NL_FIRST | Seconds delay until first notification |
| 5 | NL_NEXT | Seconds delay for subsequent notifications |

#### See also
NnetPsAno()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsnPrn()
Retrieves the number of printers serviced by a print server.

```
NnetPsnPrn( <cPrintServerName>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrinterCount
```

#### Return
Returns a numeric value which indicates the number of printers
(including remote printers) serviced by the print server
<cPrintServerName> or -1 in case of an error.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPFrm()
Retrieves or sets a form for a printer serviced by a print server.

```
NnetPsPFrm( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<nFormNumber>]           , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nFormNumber
```

#### Return
Returns a numeric value which indicates the form number currently set
for the printer <nPrinterNumber> or -1 in case of an error.

#### See also
NnetPsJFrm()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPJob()
Checks whether a printer currently is printing a job.

```
NnetPsPJob( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lJobIsPrinting
```

#### See also
NnetPsErr()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPMod()
Retrieves or changes the print queue service mode for a printer.

```
NnetPsPMod( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            <nQueueServiceMode>       , ;  // Default: NIL
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nQueueServiceMode
```

#### Return
Returns a numeric value which indicates the queue service mode or
-1 in case of an error. #define constants found in XBTNWPS.CH are
used to identify a service mode:

| Standard queue service modes |  |
|---|---|
| Constant | Description |
| QSM_NEED | Forms are changed as needed |
| QSM_MINQ | Change of forms is minimized within a queue |
| QSM_NEVER | Forms are never changed |
| QSM_MINACROSS | Change of forms is minimized across queues |

#### See also
NnetPsNMod()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPNam()
Retrieves the name of a printer from its number.

```
NnetPsPNam( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cPrinterName
```

#### Return
Returns a string used as the name of the printer with number
<nPrinterNumber> or a null string in case of an error.

#### See also
NnetPsnPrn()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsProb()
Identifies problems with a printer serviced by a print server.

```
NnetPsProb( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nProblemCode
```

#### Return
Returns a numeric value which indicates common problems which may
occur on a printer while serviced by a print server. #define
constants found in XBTNWPS.CH are used to identify a problem:

| Return values of NnetPsProb() |  |
|---|---|
| Constant | Description |
| -1 | Calling error |
| PPROB_NONE | No problem detected |
| PPROB_OFFLINE | Printer is off line |
| PPROB_NOPAPER | Printer has no paper |

#### See also
NnetPsPSta()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPSQ()
Retrieves a list of printers servicing a queue.

```
NnetPsPSQ( <cPrintServerName>         , ;
           <cPrintQueueName>          , ;
           [<cFileServer1>]           , ;  // Default: NnetSname()
           [<cFileServer2|nConnectID>]  ;  // Default: NnetSname()
         ) --> cPrinterNumberList
```

#### Return
Returns a string in which each character's Ascii code indicates the
number of a printer attached to <cPrintServerName> servicing the queue
<cPrintQueueName>.

#### Description
Note that <cFileServer2> denotes the file server the workstation processing
function NnetPsPSQ() is logged in to.

<cFileServer1> is the file server the print server <cPrintServerName>
is logged in to.

#### See also
NnetPsPNam()
 

NnetPsQL()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsPSta()
Retrieves status information about a printer serviced by a print server.

```
NnetPsPSta( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrinterStatus
```

#### Return
Returns a numeric value which indicates the current status of the
printer <nPrinterNumber> or -1 in case of an error. #define constants
found in XBTNWPS.CH are used to identify the printer status:

| Return values of NnetPsPSta() |  |
|---|---|
| Constant | Description |
| PST_WAIT_JOB | Printer waits for a job |
| PST_WAIT_FORM | Printer waits for a form |
| PST_PRINT | Printer is printing a job |
| PST_PAUSED | Printer has paused |
| PST_STOPPED | Printer is stopped |
| PST_MARK | Printer marks top of page |
| PST_GO_DOWN | Printer is ready to shut down |
| PST_NOT_CON | Remote printer is not connected |
| PST_PRIVATE | Remote printer is in private mode |

#### See also
NnetPsProb()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsQL()
Retrieves information about queues serviced by a printer.

```
NnetPsQL( <cPrintServerName>        , ;
          <nPrinterNumber>          , ;
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> aPrintQueueList
```

#### Return
Returns a two dimensional array with information about queues
serviced by the printer <nPrinterNumber>. #define constants are
found in XBTNWPS.CH to access the subarrays:

| Structure of the NnetPsQL() Subarray |  |  |  |
|---|---|---|---|
| Element | Constant | Datatype | Description |
| 1 | QL_SERVER | C | Name of file server |
| 2 | QL_NAME | C | Print queue name |
| 3 | QL_PRIOR | N | Priority of print queue |

#### See also
NnetPsPSQ()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsRRP()
Requests remote printer.

```
NnetPsRRP( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> aRemotePrinterData
```

#### Return
Returns a one dimensional array containing configuration data of the
requested remote printer <nPrinterNumber> or an empty array in case
of an error. #define constants are found in XBTNWPS.CH to access the
array elements:

| Structure of the NnetPsRRP() Array |  |  |
|---|---|---|
| Constant | Datatype | Description |
| RRP_TYPE | N | Type of remote printer |
| RRP_INT | L | Use interrupts |
| RRP_IRQ | N | IRQ number for printer |
| RRP_BUF | N | Number of 512 byte blocks in buffer |
| RRP_XON | L | Use XON (.T.) or XOFF (.F.) |
| RRP_BAUD | N | Baud rate |
| RRP_DATA | N | Number of data bits |
| RRP_STOP | N | Number of stop bits |
| RRP_PARITY | N | Parity type |
| RRP_SOCKET | N | Socket number for remote printer |

The elements RRP_XON, RRP_BAUD, RRP_DATA, RRP_STOP and RRP_PARITY are
relevant only if the remote printer is connected to a serial port
(if it is of type PSP_REMCOM1...4. Refer to NnetPsArp()).

RRP_BAUD

0 -> 300 baud

1 -> 600 baud

2 -> 1200 baud

3 -> 2400 baud

4 -> 4800 baud

5 -> 9600 baud

RRP_STOP

0 -> no stop bit

1 -> 1.5 stop bits

2 -> 1 stop bit

RRP_PARITY

0 -> no parity

1 -> even parity

2 -> odd parity

#### See also
NnetPsArp()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsSRM()
Sets the remote printer mode.

```
NnetPsSRM( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           <lPrivateMode>            , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the remote printer mode is set for the printer
<nPrinterNumber>.

#### Description
If <lPrivateMode> is set .F. the remote printer is set to Shared mode
otherwise it is set to Private mode.

#### See also
NnetPsRRP()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsSrvL()
Retrieves a list of file servers a print server is logged in to.

```
NnetPsSrvL( <cPrintServerName>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aServerNames
```

#### Return
Returns a one dimensional array. Each element contains a string with
the name of a file server the print server <cPrintServerName> is
logged in to. An empty array is returned in case of an error.

#### See also
NnetPsLIn()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsStat()
Retrieves status of a print server.

```
NnetPsStat( <cPrintServerName>        , ;  // Type:  C
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrintServerStatus
```

#### Return
Returns a numeric value which indicates the status of the print server
<cPrintServerName> or -1 in case of an error. #define constants found
in XBTNWPS.CH are used to identify a print server's status:

| Return values of NnetPStat() |  |
|---|---|
| Constant | Description |
| PSTAT_RUNNING | Print server is running |
| PSTAT_GO_DOWN | Print server has received Server Down request |
| PSTAT_DOWN | Print server is down |

#### See also
NnetPsDown()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPStart()
Starts a printer after it has been stopped using NnetPStop().

```
NnetPStart( <cPrintServerName>        , ;
            <nPrinterNumber>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the printer <nPrinterNumber> is started.

#### See also
NnetPStop()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPStop()
Stops a printer serviced by a print server.

```
NnetPStop( <cPrintServerName>        , ;
           <nPrinterNumber>          , ;
           [<nJobMode>]              , ;  // Default: PSJ_HOLD
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the printer <nPrinterNumber> is stopped by the print
server <cPrintServerName>.

#### Description
With <nJobMode> it is specified what to do with a currently printed
job. The possibilities are coded using #define constants from XBTSP.CH

PSJ_HOLD

The current job is halted until the printer is restarted (default).

PSJ_RET2Q

The current job is returned to the queue. Note that the
Service Restart flag must be set (refer to NnetJFlags()).

PSJ_THROWAWAY

The current job is aborted and discarded.

#### See also
NnetPStart()

#### File info

**Include file**

XBTNWPS.CH

**Dynamic library**

XBTNETW.DLL

---

## NnetPsType()
Determines the type of a print server.

```
NnetPsType( <cPrintServerName>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nPrintServerType
```

#### Return
Returns a numeric value which indicates the type of the print server
<cPrintServerName> or -1 in case of an error. #define constants found
in XBTNWPS.CH are used to identify a print server's type:

| Return values of NnetPsType() |  |
|---|---|
| Constant | Description |
| PSTYP_DOS | Dedicated DOS print server |
| PSTYP_NLM | Print server is a NetWare loadable module |
| PSTYP_FSVAP | Value Added Process on a file server |
| PSTYP_BRGVAP | Value Added Process on a bridge |

#### See also
NnetPsVer()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPsVer()
Determines the version of a print server.

```
NnetPsVer( <cPrintServerName>        , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> cPrintServerVersion
```

#### See also
NnetPsType()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Semaphores
This section contains Semaphore related functions. All of them
are compatible to their DOS CA-Tools III complements.

---

## NnetSemClo()
Closes a semaphore.

```
NnetSemClo( <nSemaphoreHandle>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. when the semaphore <nSemaphoreHandle> is closed.

#### See also
NnetSemOpn()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSemOpC()
Retrieves the number of workstations which have opened a semaphore.

```
NnetSemOpC( <nSemaphoreHandle>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nWorkstationCount
```

#### Return
Returns the number of workstations which have opened the semaphore
<nSemaphoreHandle> as a numeric value or -1 in case of an error.

#### See also
NnetSemVal()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSemOpn()
Opens a semaphore and initializes it.

```
NnetSemOpn( <cSemaphoreName>          , ;
            [<nSemaphoreValue>]       , ;  // Default: 1
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nSemaphoreHandle
```

#### Return
Returns a numeric value which is used as the semaphore's handle. In
case of an error 0 is returned.

#### Description
The value <nSemaphoreValue> must be a positive value up to 127. It is
only assigned to the semaphore if <cSemaphoreName> does not exist on the
file server (if it is opened the first time). The value indicates the
maximum number of workstations which can have the semaphore open at the
same time.

NnetSemVal() is used to retrieve the current value of a semaphore.

#### See also
NnetSemClo()
 

NnetSemVal()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSemSgn()
Signals a semaphore (Increments a semaphore's value).

```
NnetSemSgn( <nSemaphoreHandle>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccess
```

#### Return
Returns .T. if the semaphore <nSemaphoreHandle> is signaled.

#### Description
NnetSemSig() is usually called when a user is finished with the resource
locked by the semaphore <nSemaphoreHandle>. This in turn increase its
semaphore value. Signaling a semaphore allows the next workstation in
the semaphore queue to access the semaphore.

#### See also
NnetSemVal()
 

NnetSemWai()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSemVal()
Retrieves the current semaphore value.

```
NnetSemVal( <nSemaphoreHandle>        , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nSemaphoreValue
```

#### Return
Returns the value of semaphore <nSemaphoreHandle> or -1 in case of an
error.

#### Description
As long as NnetSemVal() returns a positive value it indicates the
number of available openings for the semaphore <nSemaphoreHandle>.
Once the return value goes negative it represents the number of
workstations waiting in the semaphore queue for semaphores to
become available.

NOTE: This function returns -1 on an error condition. This is a
functionality fault in the CA-Tools library because -1 is a valid value
for a semaphore. However, for compatibility reasons we do the same.

#### See also
NnetSemOpC()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSemWai()
Waits for a semaphore to become available (decrements semaphore value)

```
NnetSemWai( <nSemaphoreHandle>        , ;
            [<nTimeout>]              , ;  // Default: 9
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSemaphoreIsAvailable
```

#### Return
Returns .T. when the semaphore <nSemaphoreHandle> is available for the
workstation.

#### Description
The function decrements the semaphore value. As long as the value is
positive the semaphore is available and .T. is returned. If the value
goes negative the function waits <nTimeOut> * 1/18th seconds for
another workstation to signal the semaphore (increment its value).
If the semaphore value is still negative after the timeout interval
the function returns .F. and the semaphore is not available.

When NnetSemWai() returns .T. function NnetSemSgn() must be called
in order to increment the semaphore value again.

#### See also
NnetSemSgn()
 

NnetSemVal()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Novell TTS
This section contains functions for the Novell Transaction Tracking System.
All of them are compatible to their DOS CA-Tools III complements.

---

## NnetDisTTS()
Disables the Transaction Tracking System (TTS)

```
NnetDisTTS( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> lTTS_IsDisabled
```

#### Return
Returns .T. if the TTS is disabled successfully on the specified
file server.

#### See also
NnetEnTTS()
 

NnetIsTTS()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetEnTTS()
Enables the Transaction Tracking System (TTS)

```
NnetEnTTS( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> lSuccess
```

#### Return
Returns .T. if the TTS is enabled successfully on the specified
file server.

#### See also
NnetDisTTS()
 

NnetIsTTS()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetIsTTS()
Checks whether the Transaction Tracking System is available and/or active.

```
NnetIsTTS( [<lIsActive>]             , ;  // Default: .F.
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> lIsAvailable
```

#### Return
Returns .T. if the TTS is active (<lIsActive> = .T.) or available
(<lIsActive> = .F.).

#### See also
NnetDisTTS()
 

NnetTTSBeg()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetTTSAb()
Aborts the current transaction.

```
NnetTTSAb( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> lTransactionIsAborted
```

#### See also
NnetTTSBeg()
 

NnetTTSEnd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetTTSBeg()
Begins a transaction.

```
NnetTTSBeg( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> lTransactionIsStarted
```

#### See also
NnetTTSAb()
 

NnetTTSEnd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetTTSEnd()
Ends a transaction.

```
NnetTTSEnd( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> nTransactionNumber
```

#### Return
Returns a numeric value which serves as transaction reference number.
This number can be passed to NnetTTSSta() to query the transaction's
status.

#### See also
NnetTTSAb()
 

NnetTTSBeg()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetTTSSta()
Determines the status of a transaction when it is finished.

```
NnetTTSSta( <nTransactionNumber>      , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> lSuccessfullyWritten
```

#### Return
Returns .T. when the transaction <nTransactionNumber> is successfully
written to the file server. The transaction number is returned by
NnetTTSEnd().

#### See also
NnetTTSEnd()

#### File info

**Dynamic library**

XBTNETW.DLL

---

### Miscellaneous Network Functions
This section contains miscellaneous Network functions.
All but NnetSpStat() are compatible to their DOS CA-Tools III complements.

---

## HexToStr()
Converts a string coding a hex number to a string in binary format.

```
HexToStr( <cHexNumber> ;
        ) --> cByteString
```

#### Return
Returns a string with <cHexNumber> converted to bytes.

#### Description
Each two characters of <cHexString> are converted to one byte in the
result string. Only characters "0" - "9" and "A" - "F" are allowed
in <cHexString>.

#### See also
NnetAdr()
 

StrToHex()

#### File info

**Static library**

XBTBASE1.LIB

**Dynamic library**

XBTBASE1.DLL

---

## NnetDown()
Shuts the file server down.

```
NnetDown( [<lLogoutAllStations>]    , ;  // Default: .F.
          [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
        ) --> lShutDown
```

#### Return
Returns .T. if the shut down process could be initiated for the file
server.

#### Description
Console privileges are required to call NnetDown(). If the first
parameter is omitted or .F. a shut down is only initiated if no other
workstation is logged in to the file server.

If <lLogoutAllStations> is set .T. the file server shuts down
regardless of how many workstations are still logged in.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetError()
Returns the Novell error code of the last function executed.

```
NnetError() --> nErrorCode
```

#### Return
The following table lists common error codes created by NetWare. Note
that error codes <128 are created by the operationg system. The error
code 0 usually indicates 'no error'.

| Common NetWare error codes |  |
|---|---|
| Value | Description |
| 128 | File in use error |
| 129 | No more file handles |
| 131 | IO error network disk |
| 132 | No Create privileges |
| 133 | No Create/Delete privileges |
| 136 | Invalid file handle |
| 137 | No Search privileges |
| 138 | No Delete privileges |
| 139 | No Rename privileges |
| 140 | No Modify privileges |
| 147 | No Read privileges |
| 148 | No Write privileges or Read Only |
| 150 | Server out of memory |
| 151 | No disk space for spool file |
| 152 | Volume does not exist |
| 153 | Directory full |
| 154 | Renaming across volumes |
| 156 | Invalid path - No more trustees |
| 158 | Invalid filename |
| 161 | Directory IO error |
| 198 | No console operator |
| 208 | Queue error |
| 209 | No queue |
| 210 | No queue server |
| 211 | No queue rights |
| 212 | Queue full |
| 213 | No queue job |
| 214 | No job rights |
| 222 | Password has expired, no grace |
| 223 | Password has expired |
| 231 | No more users |
| 232 | Not a property item |
| 233 | Member already exists |
| 234 | No such member |
| 235 | Not a property set |
| 236 | No such property segment |
| 237 | Property already exists |
| 238 | Object already exists |
| 239 | Invalid name |
| 240 | Wild card not allowed |
| 241 | Invalid bindery security |
| 242 | No object Read privilege |
| 243 | No object Rename privilege |
| 244 | No object Delete privilege |
| 245 | No object Create privilege |
| 246 | No property Delete privilege \| Not same local drive |
| 247 | No property Create privilege \| Target drive not local |
| 248 | No property Write privilege \| Already attached to server |
| 249 | No property Read privilege \| No free connection slots |
| 251 | No such property \| Invalid parameters |
| 252 | Unknown file server \| No such object |
| 253 | Bad station number \| Unknown request |
| 254 | Bindery/Directory locked \| Timeout failure |
| 255 | Bad printer/hardware error \| Bindery error |

Note that all error codes > 250 are used for a variety of error
conditions.

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetInfo()
Retrieves information about the current network software.

```
NnetInfo() --> cNetWareInformation
```

#### See also
NnetSetSrv()
 

NnetVer()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSDate()
Retrieves the system date of the file server.

```
NnetSDate( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> dFileServerDate
```

#### See also
NnetSTime()
 

NnetSetSrv()
 

SetDate()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSerNo()
Retrieves the NetWare serial number.

```
NnetSerNo( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
         ) --> cSerialNumber
```

#### See also
NnetVer()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSftLvl()
Retrieves the System Fault Tolerance level of the preferred file server.

```
NnetSftLvl() --> nSFTLevel
```

#### See also
NnetSetSrv()
 

NnetVer()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetSTime()
Retrieves the system time of the file server.

```
NnetSTime() --> cFileServerTime
```

#### See also
NnetSDate()
 

NnetSetSrv()
 

SetTime()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetVer()
Retrieves the NetWare version number for a mapped drive.

```
NnetVer( [<cMappedDrive>] ;
       ) --> cNetwareVersion
```

#### See also
NnetSetSrv()
 

NnetSftLvl()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetWork()
Checks whether a Novell network is active.

```
NnetWork() --> lNovellNetworkIsActive
```

#### See also
NnetInfo()
 

NnetSftLvl()
 

NnetVer()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## StrToHex()
Converts a binary string to a string of hex numbers.

```
StrToHex( <cByteString> ;
        ) --> cHexNumber
```

#### Return
Returns a string of double length of <cByteString>. Each character's
Ascii code of <cByteString> is converted to two characters in the result
string which represents the corresponding hexadecimal number.

#### See also
HexToStr()

#### File info

**Static library**

XBTBASE1.LIB

**Dynamic library**

XBTBASE1.DLL

---

### Point to Point Communication
In the Point to Point Communication group only NetBIOS functions are
available in XbToolsIII. The IPX and SPX protocols are not supported.
A maximum of 20 connections is possible at a time.

---

## IsNetBios()
Checks whether NetBIOS support is available.

```
IsNetBios() --> lNetBiosIsInstalled
```

#### Return
Returns .T. if netbios support is available.

#### Description
This function is for compatibility only. 
The function returns always .T.

#### See also
NbDOpen()
 

NbSCall()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbAddGroup()
Adds a NetBIOS group name to the local name table.

```
NbAddGroup( <cGroupName> ;
          ) --> nGroupNumber
```

#### Return
Returns a numeric value >0 if the group name could be added to the
local name table or 0 in case of an error.

#### Description
<cGroupName> is a case sensitive string of max. 15 characters.
Note that the local name table is limited to 254 entries.

#### See also
NbAddName()
 

NbDelName()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbAddName()
Adds the NetBIOS name of the workstation to the local name table.

```
NbAddName( <cWorkstationName> ;
         ) --> nNameNumber
```

#### Return
Returns a numeric value >0 if the station name could be added to the
local name table or 0 in case of an error.

#### Description
<cWorkstationName> is a case sensitive string of max. 15 characters.
Note that the local name table is limited to 254 entries.

#### See also
NbAddGroup()
 

NbDelName()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbDelName()
Deletes a NetBIOS name from the local name table.

```
NbDelName( <cName> ;
         ) --> lSuccess
```

#### Return
Returns .T. if the name <cName> is removed from the local name table.

#### See also
NbAddGroup()
 

NbAddName()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbDOpen()
Opens NetBIOS send and receive buffers for datagram services.

```
NbDOpen( <cLocalName>          , ;
         [<nReceiveBufferSize>], ;  // Default: NIL
         [<nSendBufferSize>]   , ;  // Default: NIL
         [<cRemoteName>]       , ;  // Default: NIL
         [<nPackageSize>]        ;  // Default: 512
       ) --> nCommunicationHandle
```

#### Return
Returns a numeric value >0 which is to be used as communication handle
for other Nb..() and Ppc..() functions or 0 in case of an error.

#### Description
<cLocalName>

A string of max. 15 characters. It serves as the local workstation's
NetBIOS name for communication with other workstations in the network. If
<cLocalName> does not exist in the local name table it is added
automatically (see NbAddName()).

<nReceiveBufferSize>

If this parameter is omitted no receive buffer will be installed on
the local workstation. In this case it is only possible to send
datagrams. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<nSendBufferSize>

If this parameter is omitted no send buffer will be installed on
the local workstation. In this case it is only possible to receive
datagrams. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<cRemoteName>

If this parameter is omitted the local workstation will only be able
to send/receive broadcast datagrams. Otherwise a communication is
possible to all remote workstations which have entered <cRemoteName>
to their local name table.

<nPackageSize>

This parameter defines the size of data packages to send/receive.
It defaults to 512 bytes which is the maximum size.

#### See also
PpcCancel()
 

PpcRead()
 

PpcWrite()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbError()
Retrieves the error code of the last NetBIOS call.

```
NbError( [<nConnectionHandle>] ;  // Default: NIL
       ) --> nErrorCode
```

#### Return
If a valid connection handle is passed to NbError() the function returns
the last NetBIOS error that occured with that handle, otherwise the last
global NetBIOS error code is returned.

The following table lists possible return values of NbError().

| NetBIOS Error codes |  |
|---|---|
| Value | Description |
| 0 | No error |
| 1 | Illegal buffer length |
| 3 | Invalid command |
| 5 | Command time out |
| 6 | Message incomplete |
| 7 | Data not received |
| 8 | Illegal local session number |
| 9 | No resource available |
| 10 | Session closed |
| 11 | Command cancelled |
| 13 | Duplicate name |
| 14 | Name table full |
| 15 | Name still has sessions |
| 17 | Session table full |
| 18 | Session open error |
| 19 | Illegal name number |
| 20 | Remote name not found |
| 21 | Local name not found |
| 22 | Remote name in use |
| 23 | Name deleted |
| 24 | Session ended abnormally |
| 25 | Name conflict |
| 33 | Interface busy |
| 34 | Too many commands |
| 35 | Invalid adapter |
| 36 | Command already completed |
| 38 | Command invalid to cancel |
| 48 | Name defined by others |
| 52 | Environment not defined |
| 53 | No OS resources |
| 54 | Maximum applications exceeded |
| 55 | No Service Advertising Protocol available |
| 56 | Inadequate resources |
| 57 | Invalid NCB address |
| 58 | Invalid reset |
| 60 | Segment lock unsuccessful |
| >78 | Network and adapter errors |

#### See also
PpcRecErr()
 

PpcSndErr()

#### File info

**Include file**

XBTNETB.CH

**Dynamic library**

XBTNETB.DLL

---

## NbName()
Reads NetBIOS names from a workstation's name table.

```
NbName( <nPosition>         , ;
        [<cWorkStationName>]  ;  // Default: local workstation
      ) --> cName
```

#### Return
Returns a string which is the <nPosition>th entry in the NetBIOS
name table. The string is filled with blank spaces up to a length
of 15 characters. Note that the name table is limited to 254 entries.
If an error occurs a null string is returned.

#### Description
Passing a string for <cWorkStationName> allows to retrieve name table
entries from remote workstations.

#### See also
NbAddGroup()
 

NbAddName()
 

NbDelName()
 

NbNameCnt()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbNameCnt()
Determines the number of NetBIOS names in the name table.

```
NbNameCnt( [<cWorkStationName>] ;   // Default: local workstation
         ) --> nNameTableEntries
```

#### Description
Passing a string for <cWorkStationName> allows to retrieve the number
of name table entries from remote workstations.

#### See also
NbName()
 

NbNameStat()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbNameNum()
Retrieves the number of a NetBIOS name.

```
NbNameNum( <cName> ;
         ) --> nNetBIOSNumber
```

#### See also
NbAddGroup()
 

NbAddName()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbNameStat()
Determines the status of a NetBIOS name.

```
NbNameStat( <nPosition>         , ;
            [<cWorkStationName>]  ;  // Default: local workstation
          ) --> nStatus
```

#### Return
Returns a numeric value that indicates the status of the NetBIOS name
at position <nPosition> of the name table or -1 in case of an error.
Function IsBit() can be used to analyze the return value.

#### Description
The following table shows the meaning of bits 1 to 3 set in the return
value of NbNameStat()

| Coding of Bits 1-3 |  |  |
|---|---|---|
| Value | Bits | Description |
| 0 | 000 | Name is not registered yet |
| 4 | 100 | Name is registered |
| 5 | 101 | Name is deleted but sessions still exist |
| 6 | 110 | Duplicate name |
| 7 | 111 | Duplicate name about to be deleted |

#### See also
NbName()
 

NbNameCnt()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbReset()
Resets the NetBIOS adapter.

```
NbReset( [<nMaxSessions>]  , ;  // Default: 0
         [<nMaxNCBs>]      , ;  // Default: 0
         [<nNewNameRequest>] ;  // Default: 6
       ) --> lSuccess
```

#### Description
Function NbReset() deletes the local name table of the active process,
closes all open NetBIOS sessions and sets new maximum values for the
number of sessions, network control blocks (NCB) and requests new entries
in the local name table for the application's exclusive use.

If 0 is passed for <nMaxSessions> or <nMaxNCBs> internal NetBIOS default
settings will become active.

Parameter <nNewNameRequest> specifies how many entries to add to the local
name table. The size of the local name table is limited by NetBIOS to 254
entries in total. The available size of the local name table can be
configured in the [NETBIOS] section of the \IBMCOM\PROTOCOL.INI file 
with 'names='. If you request more name table entries than are available
NbReset() requests the remaining ones and returns .F. (false). In this
case function NbError() indicates that the local name table is full.

#### See also
PpcCancel()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbSCall()
Opens the NetBIOS session buffers.

```
NbSCall( <cLocalName>           , ;
         [<nReceiveBufferSize>] , ;  // Default: <nPackageSize>
         [<nSendBufferSize>]    , ;  // Default: <nPackageSize>
         <cRemoteName>          , ;
         [<nPackageSize>]       , ;  // Default: 512
         [<nReceiveTimeout>]    , ;  // Default: 0
         [<nSendTimeout>]         ;  // Default: 0
       ) --> nCommunicationHandle
```

#### Return
Returns a communication handle as a numeric value or 0 in case of an error.

#### Description
<cLocalName>

A string of max. 15 characters. It serves as the local workstation's
NetBIOS name for communication with other workstations in the network. If
<cLocalName> does not exist in the local name table it is added
automatically (see NbAddName()).

<nReceiveBufferSize>

If this parameter is omitted no receive buffer will be installed on
the local workstation. In this case it is only possible to send
data. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<nSendBufferSize>

If this parameter is omitted no send buffer will be installed on
the local workstation. In this case it is only possible to receive
data. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<cRemoteName>

A string specifying the NetBIOS name of the remote workstation.

<nPackageSize>

This parameter defines the size of data packages to send/receive.
It defaults to 512 bytes which is the maximum size.

<nReceiveTimeout>

Integer which sets the receive timeout interval in 1/2 second units.

<nSendTimeout>

Integer which sets the send timeout interval in 1/2 second units.

#### See also
NbSListCon()
 

PpcCancel()
 

PpcRead()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbSConTarg()
Determines the connected target station during a NetBIOS session.

```
NbSConTarg( <nCommunicationHandle> ;
          ) --> cNetBIOS_Name
```

#### Return
Returns the name of the target (remote) workstation for a given
communication handle or a nullstring in case of an error.

#### See also
NbSListCon()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## NbSListCon()
Opens NetBIOS session buffers and listens for remote connection requests.

```
NbSListCon( <cLocalName>           , ;
            [<nReceiveBufferSize>] , ;  // Default: 0
            [<nSendBufferSize>]    , ;  // Default: 0
            [<cRemoteName>]        , ;  // Default: "*"
            [<nPackageSize>]       , ;  // Default: 512
            [<nReceiveTimeout>]    , ;  // Default: 0
            [<nSendTimeout>]         ;  // Default: 0
          ) --> nCommunicationHandle
```

#### Return
Returns a communication handle as a numeric value or 0 in case of an error.

#### Description

<cLocalName>

A string of max. 15 characters. It serves as the local workstation's
NetBIOS name for communication with other workstations in the network. If
<cLocalName> does not exist in the local name table it is added
automatically (see NbAddName()).

<nReceiveBufferSize>

If this parameter is omitted no receive buffer will be installed on
the local workstation. In this case it is only possible to send
data. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<nSendBufferSize>

If this parameter is omitted no send buffer will be installed on
the local workstation. In this case it is only possible to receive
data. Otherwise it is a numeric value which must fall
between <nPackageSize> and 64 kb.

<cRemoteName>

A string specifying the NetBIOS name of the remote workstation which
starts a NetBIOS session. If not specified the
local workstation answers connection requests from any remote workstation.

<nPackageSize>

This parameter defines the size of data packages to send/receive.
It defaults to 512 bytes which is the maximum size.

<nReceiveTimeout>

Integer which sets the receive timeout interval in 1/2 second units.

<nSendTimeout>

Integer which sets the send timeout interval in 1/2 second units.

#### See also
NbSCall()
 

PpcCancel()
 

PpcRead()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcBufTyp()
Determines a communication buffer's type.

```
PpcBufTyp( <nCommunicationHandle> ;
         ) --> nBufferType
```

#### Return
Returns a numeric value which corresponds to #define constants found in
XBTNETB.CH

| Return values of PpcBufTyp() |  |
|---|---|
| Constant | Description |
| PPC_NBD | NetBIOS datagram buffer |
| PPC_NBS | NetBIOS session buffer |

#### File info

**Include file**

XBTNETB.CH

**Dynamic library**

XBTNETB.DLL

---

## PpcCancel()
Closes a communication handle and deletes associated buffers.

```
PpcCancel( <nCommunicationHandle> ;
         ) --> lSuccess
```

#### Return
Returns .T. if the communication handle is closed.

#### See also
CloseSock()
 

NbDelName()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcConAct()
Checks whether a NetBIOS session is active.

```
PpcConAct( <nCommunicationHandle> ;
         ) --> lIsActive
```

#### See also
NbSListCon()
 

SpxListCon()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRead()
Reads data from a communication receive buffer.

```
PpcRead( <nCommunicationHandle> , ;
         [<nBytes>]             , ;  // Default: all bytes
         [<lLeaveInBuffer>]       ;  // Default: .F.
       ) --> cReceivedData
```

#### Return
Returns received data in a string and deletes <nBytes> bytes from the
receive buffer unless <lLeaveInBuffer> ist set .T.

#### See also
PpcRecCnt()
 

PpcWrite()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecCnt()
Retrieves the number of bytes waiting in the receive buffer.

```
PpcRecCnt( <nCommunicationHandle> ;
         ) --> nBytes
```

#### See also
PpcSndCnt()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecDisc()
Determines the number of discarded data packages.

```
PpcRecDisc( <nCommunicationHandle> ;
          ) --> nDiscardedPackages
```

#### Return
Returns the number of data packages that have been discarded because
of the receive buffer being full or -1 in case of an error.

#### See also
PpcRecFail()
 

PpcRecTot()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecErr()
Retrieves the last receive error code.

```
PpcRecErr( <nCommunicationHandle> ;
         ) --> nErrorCode
```

#### Return
Returns a numeric value greater than 0 if an error occured during
reception of data.

#### See also
IpxError()
 

NbError()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecFail()
Determines the number of received data packages with errors.

```
PpcRecFail( <nCommunicationHandle> ;
          ) --> nFailedPackages
```

#### Return
Returns a numeric value that indicates the number of data packages
which failed to be received without errors.

#### See also
PpcRecDisc()
 

PpcRecTot()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecFlsh()
Flushes the receive buffer.

```
PpcRecFlsh( <nCommunicationHandle> ;
          ) --> lSuccess
```

#### Return
Returns .T. when all characters in the receive buffer are deleted
sucessfully.

#### See also
PpcSndFlsh()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecFree()
Determines the number of unused bytes in the receive buffer.

```
PpcRecFree( <nCommunicationHandle> ;
          ) --> nBytesFree
```

#### Return
Returns a numeric that indicates the number of bytes which still can be
written to the receive buffer before it is full.

#### See also
PpcSndFree()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecSize()
Determines the size of the receive buffer.

```
PpcRecSize( <nCommunicationHandle> ;
          ) --> nBufferSizeInBytes
```

#### See also
PpcSndSize()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcRecTot()
Determines the total received data packages.

```
PpcRecTot( <nCommunicationHandle> ;
         ) --> nTotalReceivedPackages
```

#### See also
PpcRecDisc()
 

PpcRecFail()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndCnt()
Determines the number of bytes waiting in the send buffer.

```
PpcSndCnt( <nCommunicationHandle> ;
         ) --> nBytesToSend
```

#### See also
PpcRecCnt()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndErr()
Retrieves the last send error code.

```
PpcSndErr( <nCommunicationHandle> ;
         ) --> nErrorCode
```

#### Return
Returns a numeric value greater than 0 if an error occured during
sending of data.

#### See also
IpxError()
 

NbError()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndFail()
Determines the number of sent data packages with errors.

```
PpcSndFail( <nCommunicationHandle> ;
          ) --> nFailedPackages
```

#### Return
Returns a numeric value that indicates the number of data packages
which failed to be sent without errors.

#### See also
PpcSndTot()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndFlsh()
Flushes the send buffer.

```
PpcSndFlsh( <nCommunicationHandle> ;
          ) --> lSuccess
```

#### Return
Returns .T. when all characters in the send buffer are deleted
sucessfully.

#### See also
PpcRecFlsh()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndFree()
Determines the number of unused bytes in the send buffer.

```
PpcSndFree( <nCommunicationHandle> ;
          ) --> nBytesFree
```

#### Return
Returns a numeric that indicates the number of bytes which still can be
written to the send buffer before it is full.

#### See also
PpcRecFree()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndSize()
Determines the size of the send buffer.

```
PpcSndSize( <nCommunicationHandle> ;
          ) --> nBufferSizeInBytes
```

#### See also
PpcRecSize()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcSndTot()
Determines the total sent data packages.

```
PpcSndTot( <nCommunicationHandle> ;
         ) --> nTotalSentPackages
```

#### See also
PpcSndFail()

#### File info

**Dynamic library**

XBTNETB.DLL

---

## PpcWrite()
Writes data to the send buffer.

```
PpcWrite( <nCommunicationHandle> , ;
          <cDataToSend>            ;
        ) --> nBytesNotWritten
```

#### Return
Returns the number of bytes that are not written to the send buffer
(either the send buffer is full or the connection is not active).

#### See also
PpcRead()
 

PpcSndCnt()

#### File info

**Dynamic library**

XBTNETB.DLL

---

### Printer and Forms
This section contains functions for Printers and Forms.
All of them are compatible to their DOS CA-Tools III complements.

---

## NnetPDev()
Retrieves the names of defined print devices.

```
NnetPDev( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
        ) --> aDeviceNames
```

#### Return
Returns a one dimensional array. Each array element contains a string
with the name of a defined print device.

#### Description
**Note:** This function is only supported in NetWare version 3.x, not 4.x.

#### See also
NnetPForms()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPFlen()
Retrieves the page length of a defined form (Lines Per Page)

```
NnetPFlen( <cFormName>               , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nLinesPerPage
```

#### Return
Returns a numeric value which indicates the number of lines per page
for the defined form <cFormName>, or -1 in case of an error.

#### See also
NnetPFwdth()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPFnum()
Determines the number of a defined form from its name.

```
NnetPFnum( <cFormName>               , ;
           [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
         ) --> nFormNumber
```

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPForms()
Retrieves the names of defined forms.

```
NnetPForms( [<cFileServer|nConnectID>] ;  // Default: NnetSname()
          ) --> aFormNames
```

#### Return
Returns a one dimensional array. Each array element contains a string
with the name of a defined form.

#### See also
NnetPDev()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPFunCo()
Retrieves escape sequences of a device function for a defined device.

```
NnetPFunCo( <cDeviceName>             , ;
            <cDeviceFunctionName>     , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> cEscapeSequence
```

#### Return
Returns a string with control characters (Escape sequence) which is
associated with the device function <cDeviceFunctionName> for the device
<cDeviceName>.

#### See also
NnetPFuncs()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPFuncs()
Retrieves names of device functions for a defined device.

```
NnetPFuncs( <cDeviceName>             , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aFunctionNames
```

#### Return
Returns a one dimensional array. Each array element contains a string
with the name of a device function for the device <cDeviceName>.

#### See also
NnetPFunCo()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPFwdth()
Retrieves the page width of a defined form (Characters Per Line)

```
NnetPFwdth( <cFormName>               , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> nCharactersPerLine
```

#### Return
Returns a numeric value which indicates the number of characters per line
for the defined form <cFormName>, or -1 in case of an error.

#### See also
NnetPFlen()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPModes()
Retrieves names of print mode definitions for a defined device.

```
NnetPModes( <cDeviceName>             , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aPrintModeNames
```

#### Return
Returns a one dimensional array. Each array element contains a string
with the name of a print mode definition for the device <cDeviceName>.

#### See also
NnetPModFu()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## NnetPModFu()
Retrieves the names of device functions contained in a mode definition.

```
NnetPModFu( <cDeviceName>             , ;
            <cPrintModeName>          , ;
            [<cFileServer|nConnectID>]  ;  // Default: NnetSname()
          ) --> aDeviceFunctionNames
```

#### Return
Returns a one dimensional array. Each array element contains a string
with the name of a device function which is part of the print mode
definition <cPrintModeName> for the device <cDeviceName>.

#### See also
NnetPModes()

#### File info

**Dynamic library**

XBTNETW.DLL

---

## Unsupported Functions
This section lists all functions that exist in CA-Tools III but are
not supported in XbToolsIII. The major reasons for a function not
being supported is that it either is obsolete or it performs
tasks which are prohibited in modern 32-bit operating systems.
Direct hardware access is not allowed, for example, thus the entire
Peek and Poke Functions group from CA-Tools III is not supported.

---

## BiosDate()
Function BiosDate() is not supported.

---

## BootCold()
Function BootCold() is not supported.

---

## BootWarm()
Function BootWarm() is not supported.

---

## CloseSock()
Function CloseSock() is not supported.

---

## Com_DosCon()
Function Com_DosCon() is not supported.

---

## Com_GetIO()
Function Com_GetIO() is not supported.

---

## Com_GetIRQ()
Function Com_GetIRQ() is not supported.

---

## Com_Key()
Function Com_Key() is not supported.

---

## Com_Remote()
Function Com_Remote() is not supported

---

## Com_SetIO()
Function Com_SetIO() is not supported.

---

## Com_SetIRQ()
Function Com_SetIRQ() is not supported.

---

## Com_SKey()
Function Com_SKey() is not supported.

---

## CpuType()
Function CpuType() is not supported.

---

## CsetClip()
Function CsetClip() is not supported.

---

## CsetFunc()
Function CsetFunc() is not supported.

---

## CsetSnow()
Function CsetSnow() is not supported.

---

## DiskFormat()
Function DiskFormat() is not supported.

---

## DiskSpeed()
Function DiskSpeed() is not supported.

---

## DiskStat()
Function DiskStat() is not supported.

---

## DSetKBios()
Function DSetKBios() is not supported.

---

## DSetNoline()
Function DSetNoline() is not supported.

---

## DSetQFile()
Function DSetQFile() is not supported.

---

## DSetWindow()
Function DSetWindow() is not supported.

---

## EgaPalette()
Function EgaPalette() is not supported.

---

## ErrorAct()
Function ErrorAct() is not supported.

---

## ErrorBase()
Function ErrorBase() is not supported.

---

## ErrorCode()
Function ErrorCode() is not supported.

---

## ErrorOrg()
Function ErrorOrg() is not supported.

---

## FirstCol()
Function FirstCol() is not supported.

---

## FirstRow()
Function FirstRow() is not supported.

---

## FontSelect()
Function FontSelect() is not supported.

---

## GetPbios()
Function GetPbios() is not supported.

---

## GetVgaPal()
Function GetVgaPal() is not supported.

---

## InByte()
Function InByte() is not supported.

---

## InWord()
Function InWord() is not supported.

---

## IpxError()
Function IpxError() is not supported.

---

## IpxOpen()
Function IpxOpen() is not supported.

---

## IsIpx()
Function IsIpx() is not supported.

---

## IsSpx()
Function IsSpx() is not supported.

---

## KbdDisable()
Function KbdDisable() is not supported.

---

## KbdEmulate()
Function KbdEmulate() is not supported.

---

## KbdSpeed()
Function KbdSpeed() is not supported.

---

## KeySec()
Function KeySec() is not supported.

---

## KeyTime()
Function KeyTime() is not supported.

---

## KsetCaps()
Function KsetCaps() is not supported.

---

## KsetIns()
Function KsetIns() is not supported.

---

## KsetNum()
Function KsetNum() is not supported.

---

## KsetScroll()
Function KsetScroll() is not supported.

---

## LastkFunc()
Function LastkFunc() is not supported.

---

## LastkLine()
Function LastkLine() is not supported.

---

## LastkProc()
Function LastkProc() is not supported.

---

## MoniSwitch()
Function MoniSwitch() is not supported.

---

## NetCancel()
Function NetCancel() is not supported.

---

## NetDisk()
Function NetDisk() is not supported.

---

## NetLocName()
Function NetLocName() is not supported.

---

## NetPrinter()
Function NetPrinter() is not supported.

---

## NetRedir()
Function NetRedir() is not supported.

---

## NetRmtName()
Function NetRmtName() is not supported.

---

## Network()
Function Network() is not supported.

---

## NnetBrdCst()
Function NnetBrdCst() is not supported.

---

## NnetGetMsg()
Function NnetGetMsg() is not supported.

---

## NnetMsgClo()
Function NnetMsgClo() is not supported.

---

## NnetMsgClr()
Function NnetMsgClr() is not supported.

---

## NnetMsgCnt()
Function NnetMsgCnt() is not supported.

---

## NnetMsgKey()
Function NnetMsgKey() is not supported.

---

## NnetMsgOpn()
Function NnetMsgOpn() is not supported.

---

## NnetMsgRd()
Function NnetMsgRd() is not supported.

---

## NnetMsgSiz()
Function NnetMsgSiz() is not supported.

---

## NnetNumObj()
Function NnetNumObj() is not supported.

---

## NnetSndAll()
Function NnetSndAll() is not supported.

---

## NnetSndCon()
Function NnetSndCon() is not supported.

---

## NnetSndGrp()
Function NnetSndGrp() is not supported.

---

## NnetSndLog()
Function NnetSndLog() is not supported.

---

## NnetSndUsr()
Function NnetSndUsr() is not supported.

---

## NnetSpStat()
Function NnetSpStat() is not supported.

---

## NumBuffers()
Function NumBuffers() is not supported.

---

## OpenSock()
Function OpenSock() is not supported.

---

## OutByte()
Function OutByte() is not supported.

---

## OutWord()
Function OutWord() is not supported.

---

## PeekByte()
Function PeekByte() is not supported.

---

## PeekStr()
Function PeekStr() is not supported.

---

## PeekWord()
Function PeekWord() is not supported.

---

## PokeByte()
Function PokeByte() is not supported.

---

## PokeWord()
Function PokeWord() is not supported.

---

## PpcEvent()
Function PpcEvent() is not supported.

---

## PpcKey()
Function PpcKey() is not supported.

---

## PrintScrX()
Function PrintScrX() is not supported.

---

## SetLastkey()
Function SetLastkey() is not supported

---

## SetMaxCol()
Function SetMaxCol() is not supported.

---

## SetMaxRow()
Function SetMaxRow() is not supported.

---

## SetPbios()
Function SetPbios() is not supported.

---

## SetQname()
Function SetQname() is not supported.

---

## ShowKey()
Function ShowKey() is not supported.

---

## Speed()
Function Speed() is not supported.

---

## SpxConTarg()
Function SpxConTarg() is not supported.

---

## SpxEstbCon()
Function SpxEstbCon() is not supported.

---

## SpxListCon()
Function SpxListCon() is not supported.

---

## SsetBreak()
Function SsetBreak() is not supported.

---

## StackFree()
Function StackFree() is not supported.

---

## ToF()
Function ToF() is not supported.

---

## TrapAnyKey()
Function TrapAnyKey() is not supported.

---

## TrapInput()
Function TrapInput() is not supported.

---

## TrapShift()
Function TrapShift() is not supported.

---

## VgaPalette()
Function VgaPalette() is not supported.