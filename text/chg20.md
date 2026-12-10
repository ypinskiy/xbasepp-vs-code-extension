# chg20

---

## Xbase++

---

### New features (Xbase++)
**New: Multi-Touch support**

Get touch support for your existing Xbase++ application without any code
changes. For example, using touch gestures for panning through your data 
now is a standard feature of XbpBrowse and XbpQuickBrowse objects. 
Moreover, full-featured multi-touch applications with support for pan, 
rotate, zoom or tap gestures can be created using the new events supported 
by all existing Xbase Parts.

**New: Layout Management**

With just a few lines of code, existing forms/dialogs can become 
resizable. Thanks to the new LayoutManager class supported by all Xbase Parts. 
Automated resizing of even large and complex dialogs based on a set of 
anchor rules has just become very easy. Try it out: this feature is 
becoming ever more important with all the different form factors and 
screen sizes out there.

**New: Project Management**

Project management tools such as pbuild and the Xbase++ Workbench 
now have better support for large and complex team projects. Pbuild has 
been streamlined and optimized to support multi-directory and multi-target 
scenarios. In addition, the Xbase++ Workbench now stores all user-specific 
project information such as breakpoints, watchpoints or open files 
in a per-user project file. This significantly eases collaboration
in a project team.

**New: Xbase++ Workbench Debugger**

The Xbase++ Workbench debugger is more than 10 times faster compared to the 
old but still supported console debugger. We put a lot of effort into 
providing great performance for debugging larger Xbase++ applications.
Various features have been added. The debugger can now attach to 
an existing Xbase++ process, which makes analysis of running applications 
a snap. You can even detach from a process being debugged, and let it 
continue outside the control of the debugger. A great feature if it comes to 
debugging services. Finally, <CXP/>-based dynamic web pages and web 
applications can now be debugged like any other Windows application.

**New: PostgreSQL ISAM support**

Using the dbfupsize tool you can move your existing dbf/ntx/cdx-based application data
to the PostgreSQL server. Modernize your
existing dbf/ntx/cdx-based application just by adding a few lines of code
by making use of the PostgreSQL client/server system via the PostgreSQL DatabaseEngine.
This can dramatically increase performance and reliability
of your applications with almost no code changes. Full support for all
ISAM commands and functions is provided.

**New: Full Postgres SQL support**

With Universal SQL, you can transparently access the PostgreSQL server. Where PostgreSQL
proprietary features are required, Pass-Through SQL can be used to send
any type of SQL command to the server.

**New: Full Advantage Database SQL support**

With Universal SQL, you can transparently access the Advantage Database Server.
Where Advantage properitary features are required, Pass-Through SQL can be
used to send any type of SQL command to the server.

**New: DataObjects**

The Xbase++ OOP model was extended to support the concept of object prototyping. It is
now possible to dynamically add member variables to objects of the class DataObject or classes
derived from it. We put a lot of effort into the fact that there are no
performance penalities when using this feature. Dynamic members are as fast as
native members! DataObjects are the new universal container in Xbase++ 2.0 for
transporting all of your domain-specific data between the different layers of your application.

**New: WebSocketHandler, WebHandler and HttpEndpoint**

Create a websocket server with just a few lines of code and push real-time data to the
web or your mobile device. Create mobile applications for your POS or Warehouse solutions,
and connect them to your local workstation via the wireless lan. Connect your Xbase++
applications over the internet and exchange data in real-time like in a peer-to-peer
network.

**New: WebUI for Windows application**

Create views with HTML and CSS using the CXP View-Engine for your Windows
application. The same technology, CXP, can be used to create views for your
web or connected mobile application or your win32 rich client applications. Leverage
a single area of knowledge HTML+CSS to create an appealing UI for web and desktop
applications.

**New: Long field names for DBF tables with FOXDBE**

The FOXDBE DatabaseEngine now detects an existing DBC and loads the table-specific
meta information from the Visual FoxPro database containers. Long field
names are therefore supported.

**New: New data model for the Xbase++ 2.0 sample collection**

Although a number of samples are still missing, we decided to
include a more complex and more consistent data model for all the samples which are
new in Xbase++ 2.0. The
new data model is derived from Northwind and is provided as free dbf/cdx tables,
Visual FoxPro database container with dbf/cdx tables and indexes, Advantage Database
Dictionary with dbf/cdx tables and indexes, PostgreSQL database scripts and SQLite
databases.

**New: New database/table commands and various extensions**

The Visual FoxPro featureset has been carefully reviewed and where it made sense
in terms of increased productivity or better command handling, the
VFP features were added to the existing Xbase++ commands. Of course, new commands
have been added, too!

**New: Xbase++ Workbench is now included**

The Xbase++ Workbench, formerly known as Visual Xbase++ 2.0 IDE,
is a solid environment for source code
editing, debugging and project management. In addition to
many fixes, new features have been added such as CXP-support,
XML documentation, Intellihelp and code folding. Support for
SQL statements and HTML files is also provided.

**New: XbToolsIII functions register automatically**

When the XbToolsIII libraries are loaded then their functions are
automatically registered and thus can be called dynamically out-of-the-box.
Thereforem the header files _xbtnetw.ch, _xbtnetb.ch and _xbtbase.ch became
obsolete and are no longer part of the product.

---

### Changes in the documentation (Xbase++)
- Added new interface to function BinaryName()
- Additional search location for Include files
- Change: AutomationRequestLicenseKey() deprecated
- Change: AutomationTranslateColor() deprecated
- Change: behaviour of function RunShell()
- Change: behaviour of XbpBitmap:setBuffer()
- Change: CToF() deprecated
- Change: default value of XbpBrowse:cursorMode
- Change: default value of XbpBrowse:softTrack
- Change: DllCall() deprecated
- Change: DLLFUNCTION deprecated
- Change: EXTERN returns NIL for NULL pointers
- Change: FromBase64() deprecated
- Change: FromQP() deprecated
- Change: FToC() deprecated
- Change: FTPClient:connect() supports passive mode
- Change: FTPClient:delete() supports relative paths
- Change: FTPClient:get() supports relative paths
- Change: FTPClient:put() supports relative paths
- Change: function File()
- Change: LoadFromUrl() deprecated
- Change: method :execute() returns rows affected
- Change: method :executeStatement() returns rows affected
- Change: New dialog frame state 'kiosk'
- Change: new navigation keys recognized by XbpBrowse
- Change: Numeric values accepted for EXTERN STRING parameters
- Change: OS() supports Windows 8 and Windows 8.1
- Change: OS() version number formatting
- Change: return value of XbpBrowse:forceStable()
- Change: Selecting certificate for negotiating SSL connections
- Change: SetMouse(.T.) disables Quick Edit mode
- Change: SocketAccept() moved to xpprt1.dll
- Change: SocketBind() moved to xpprt1.dll
- Change: SocketCatMark() moved to xpprt1.dll
- Change: SocketClose() moved to xpprt1.dll
- Change: SocketConnect() moved to xpprt1.dll
- Change: SocketCount() moved to xpprt1.dll
- Change: SocketCreate() moved to xpprt1.dll
- Change: SocketFD_CLR() moved to xpprt1.dll
- Change: SocketFD_ISSET() moved to xpprt1.dll
- Change: SocketFD_SET() moved to xpprt1.dll
- Change: SocketFD_ZERO() moved to xpprt1.dll
- Change: SocketFDSetDelete() moved to xpprt1.dll
- Change: SocketFDSetNew() moved to xpprt1.dll
- Change: SocketGetHostByAddr() moved to xpprt1.dll
- Change: SocketGetHostByName() moved to xpprt1.dll
- Change: SocketGetHostName() moved to xpprt1.dll
- Change: SocketGetLastError() moved to xpprt1.dll
- Change: SocketGetMessage() moved to xpprt1.dll
- Change: SocketGetOption() moved to xpprt1.dll
- Change: SocketGetPeerName() moved to xpprt1.dll
- Change: SocketGetProtoByName() moved to xpprt1.dll
- Change: SocketGetProtoByNumber() moved to xpprt1.dll
- Change: SocketGetServByName() moved to xpprt1.dll
- Change: SocketGetServByPort() moved to xpprt1.dll
- Change: SocketGetSockName() moved to xpprt1.dll
- Change: SocketHtoN() moved to xpprt1.dll
- Change: SocketInetAddr() moved to xpprt1.dll
- Change: SocketInetNtoA() moved to xpprt1.dll
- Change: SocketListen() moved to xpprt1.dll
- Change: SocketNew() moved to xpprt1.dll
- Change: SocketNToH() moved to xpprt1.dll
- Change: SocketOpen() moved to xpprt1.dll
- Change: SocketPutMessage() moved to xpprt1.dll
- Change: SocketRecv() moved to xpprt1.dll
- Change: SocketRecvFrom() moved to xpprt1.dll
- Change: SocketRecvStr() moved to xpprt1.dll
- Change: SocketSelect() moved to xpprt1.dll
- Change: SocketSend() moved to xpprt1.dll
- Change: SocketSendTo() moved to xpprt1.dll
- Change: SocketSetBlockingMode() moved to xpprt1.dll
- Change: SocketSetOption() moved to xpprt1.dll
- Change: SocketShutdown() moved to xpprt1.dll
- Change: spool format-support in XbpPrinter
- Change: spool format-support in XbpPrinter
- Change: ToBase64() deprecated
- Change: ToQP() deprecated
- Change: UUDecode() deprecated
- Change: UUEncode() deprecated
- Change: XbpFontDialog:familyName is deprecated
- Change: XbpFontDialog:nominalPointSize is deprecated
- Changed return type of method HttpClient:wait()
- Changed: DELETE - SQL command syntax corrected
- Changed: INSERT - SQL command syntax corrected
- Changed: SELECT - SQL command syntax corrected
- Changed: SQL compound statement syntax corrected
- Changed: SQL FROM clause syntax corrected
- Changed: UPDATE - SQL command syntax correction
- Clarification
- Clarification for :getHeader() method usage
- Clarification in conventions section
- Clarification in DacSession:setDefault()
- Clarification in GetPointerPos()
- Clarification in XbpHTMLStyle:draw()
- Clarification in XbpHTMLStyle:new()
- Clarification in XbpHTMLWindow:HTML
- Clarification in XbpListBox:setColumnWidth()
- Clarification in XbpListBox:setTabStops()
- Clarification on function MemoTran
- Clarification on return value for method HttpClient:wait()
- Clarification: .IN. and $ operator
- Clarification: behavior on :getFile() failure.
- Clarification: command INDEX ON
- Clarification: comparison operators and strings
- Clarification: Concurrency in FTP client operations
- Clarification: DacSession connection samples
- Clarification: DB token added.
- Clarification: FOXDBE-specific defines for function FieldInfo()
- Clarification: function DbSkipper()
- Clarification: function DiskCheck()
- Clarification: function FieldWBlock()
- Clarification: function FWrite()
- Clarification: function GraBitBlt()
- Clarification: function Header()
- Clarification: function Inkey()
- Clarification: function IsUnicode()
- Clarification: function LastKey()
- Clarification: function Memory()
- Clarification: function MsgBox()
- Clarification: function OrdWildSeek()
- Clarification: function RecSize()
- Clarification: function SetKey()
- Clarification: function SocketOpen()
- Clarification: function Str2Unicode()
- Clarification: function Unicode2Str()
- Clarification: function VolSerial()
- Clarification: greater than operator with strings
- Clarification: greater than or equal operator with strings
- Clarification: image and icon resources on Windows
- Clarification: in Seconds()
- Clarification: less than operator with strings
- Clarification: less than or equal operator with strings
- Clarification: not equal operator with strings
- Clarification: numeric resource ids in XbpBitmap:load()
- Clarification: numeric resource ids in XbpBrowse:addColumn()
- Clarification: Online help systems
- Clarification: Online help systems
- Clarification: predefined constant set by arc.exe
- Clarification: runtime dlls for PreProcessor API
- Clarification: simple equality operator with strings
- Clarification: SMTPClient:new()
- Clarification: Thread:name
- Clarification: transparency in bitmap images
- Clarification: transparency in bitmap images
- Clarification: transparency in bitmap images
- Clarification: Usage of /o, /i and /b compiler flags
- Clarification: Usage of INCLUDE=
- Clarification: Usage with GDI printers
- Clarification: using type macros with _conType()
- Clarification: using type macros with _conTypeA()
- Clarification: using type macros with _paratype()
- Clarification: using type macros with _partype()
- Clarification: using XbpStatusBar in MDI applications
- Clarification: using XbpToolBar in MDI applications
- Clarification: WAA gateways
- Clarification: WAA installation
- Clarification: XbpBitmap:saveFile()
- Clarification: XbpBrowse:customDrawCell
- Clarification: XbpBrowse:forceStable
- Clarification: XbpBrowse:getColumn()
- Clarification: XbpBrowse:rowPos
- Clarification: XbpCellGroup:customDrawCell
- Clarification: XbpColumn:colorBlock
- Clarification: XbpCombobox:drawItem
- Clarification: XbpCombobox:ItemSelected
- Clarification: XbpCombobox:measureitem
- Clarification: XbpCrt:showModal()
- Clarification: XbpDialog:showModal()
- Clarification: XbpFileDialog:center
- Clarification: XbpFileDialog:open()
- Clarification: XbpFileDialog:saveAs()
- Clarification: XbpFont:Create()
- Clarification: XbpListbox:drawItem
- Clarification: XbpListbox:measureitem
- Clarification: XbpMultiCellGroup:drawItem()
- Clarification: XbpPrinter:devName
- Clarification: XbpPrinter:setCollationMode()
- Clarification: XbpPushbutton:drawItem
- Clarification: XbpQuickBrowse:customDrawCell
- Clarification: XbpQuickBrowse:rowPos
- Clarification: XbpQuickBrowse:setColType()
- Clarification: XbpStatic:draw
- Clarification: XbpTabPage:draw
- Correction on behavior of function Version()
- DllExecuteCall(): Clarification
- DllPrepareCall(): Enhancement
- New behavior: Large http responses are cached
- New behavior: Large http responses are cached.
- New Behaviour in XbpBrowse:Navigate code block
- New Behaviour in XbpBrowse:Pan code block
- New class PhysicalScreen()
- New class VirtualScreen()
- New function Bin2Mem()
- New function CurDirectory()
- New function Mem2Str()
- New image formats supported by :saveFile()
- New image formats supported by :setBuffer()
- New member variable HttpEndpoint:Address
- New member variable HttpEndpoint:lastError
- New member variable HttpEndpoint:Port
- new Method getMessageIdentifier()
- new Method getMessageSize()
- new Method getMessageString()
- new Method undeleteMessage()
- New Method: AutomationObject:setLBound()
- New optional parameter nTimeOut for method HttpClient:wait()
- New Options for FCreate()
- New Options for FOpen()
- New parameter added to XbpPushButton:setCaption()
- New parameter added to XbpStatic:setCaption()
- New parameter to XbpBitmap:saveFile()
- New parameter to XbpBitmap:saveFile()
- New PBuild definition TARGET_DIR=
- New PBuild definition TARGET_DIR=
- new setting _SET_HASH
- New: alink.exe /NOSWAP command line option
- New: basic chapter on CXP debugging
- New: Behavior MimeContent:getMessage()
- New: Behavior MimeMessage:setMessage()
- New: Call mode added
- New: Call mode added
- New: class DataObject
- New: class DllCallback
- New: class HttpClient
- New: class HttpEndpoint
- New: class HttpMessage
- New: class HttpMessagePart
- New: class HttpRequestMessage
- New: class HttpResponseMessage
- New: class LayoutManager
- New: class SqlStatement
- New: class WebHandler
- New: class WebSocketClient
- New: class WebSocketHandler
- New: class XbpDatePicker()
- New: class XbpHTMLElement
- New: class XbpHTMLStyle
- New: class XbpHTMLWindow
- New: class XbpMonthView()
- New: class XbpSplitBar()
- New: command BEGIN TRANSACTION
- New: command END TRANSACTION
- New: command FLUSH
- New: command ROLLBACK
- New: command SET HASH
- New: constant ADSDBE_DICTIONARY_DATA
- New: constants for XbpCrt:setPointer()
- New: constants for XbpWindow:setPointer()
- New: default parameter value to HttpEndpoint:new()
- New: default parameter value to XbpWebSocketClient:new()
- New: directories for web projects
- New: EXTERN command
- New: FtpClient:createDir()
- New: FtpClient:curDir()
- New: FtpClient:directory()
- New: FtpClient:getFile()
- New: FtpClient:putFile()
- New: FtpClient:removeDir()
- New: function Base642Bin()
- New: function Bin2Base64()
- New: function Bin2QP()
- New: function Bin2UUE()
- New: Function CertificateListStores()
- New: Function CertificateSelect()
- New: Function Char2UTF8()
- New: function DacSqlStatement()
- New: function GetLogicalProcessorCount()
- New: Function GetWindowRestorePlacement()
- New: Function IsCertificateAvailable()
- New: Function IsPenEnabled()
- New: Function IsTouchEnabled()
- New: Function Json2Var()
- New: Function JsonDecode()
- New: Function JsonEncode()
- New: Function MicroSeconds()
- New: Function MilliSeconds()
- New: function QP2Bin()
- New: function SetLoadFromUrlIdentification()
- New: function SetLogicalProcessor()
- New: function SocketGetHandle()
- New: function SocketNegotiateSSL()
- New: function Table()
- New: Function UTF82Char()
- New: function UUE2Bin()
- New: Function Var2Json()
- New: GATHER NAME writes data to a record
- New: HTTP status support for LoadFromUrl()
- New: IN and RECORD clauses for UNLOCK command
- New: IN and TAG clauses for SET ORDER TO command
- New: IN clause and LAST option for SEEK command
- New: IN clause for APPEND BLANK command
- New: IN clause for DELETE command
- New: IN clause for GO | GOTO command
- New: IN clause for PACK command
- New: IN clause for RECALL command
- New: IN clause for SET FILTER TO command
- New: IN clause for ZAP command
- New: index operator for objects
- New: large file support in FSeek()
- New: method :executeQuery()
- New: method oHttpMessagePart:getPart()
- New: method oHttpMessagePart:getPartCount()
- New: method XbpBitmap:getProperty()
- New: method XbpBitmap:setProperty()
- New: method XbpHTMLWindow:setHTML()
- New: MimeContent:isConverting()
- New: MimeContent:setCharset()
- New: MIMEMessage:createFromString()
- New: MIMEMessage:getDate()
- New: Mode for GraSegDraw()
- New: OF clause for DELETE TAG command
- New: Optional parameter to function Char2Hash
- New: options for SET INDEX command
- New: options for Workbench debugger
- New: options for Workbench debugger
- New: parameter cAddress to HttpEndpoint:new()
- New: parameter for method oHttpMessagePart:getParts()
- New: parameter to AppKeyState()
- New: parameter to Bin2Base64()
- New: parameter to Bin2QP()
- New: Parameter to Html3:getFile()
- New: parameter to RemoveDir()
- New: Parameter to WebSocketClient:connect()
- New: parameter to XbpBrowse:down()
- New: parameter to XbpBrowse:up()
- New: parameter to XmlNode:getNodes()
- New: parameters for executing web site projects
- New: parameters for function RunShell()
- New: PBuild definition DEPENDS_ON=
- New: PBuild definitions INTERMEDIATE_DEBUG= and INTERMEDIATE_RELEASE=
- New: POP3Client:isConnected()
- New: POP3Client:setProgressBlock()
- New: process attach-support in Workbench debugger
- New: process detach-support in Workbench debugger
- New: return value of XbpColumn:colorBlock
- New: SCATTER NAME reads data from a record
- New: SMTPClient SSL support
- New: SMTPClient:setAuthentication()
- New: SMTPClient:setConnectionSecurity()
- New: SMTPClient:setConnectionSecurity()
- New: SMTPClient:setProgressBlock()
- New: SQL SELECT Clause
- New: STATIC clause for EXTERN command
- New: STRUCTURE-support in DllPrepareCall()
- New: Structure-support in EXTERN
- New: structures in LOCAL variables
- New: support for executing web site projects
- New: support for managing file associations
- New: Thread:debug
- New: upsize tool reference
- New: upsizing configuration file reference
- New: upsizing documentation
- New: upsizing process overview
- New: upsizing programmatic reference
- New: upsizing use-case documentation
- New: WebsocketClient SSL support
- New: Window layouts in the Xbase++ Workbench
- New: XbpBrowse:goPhyPosBlock
- New: XbpBrowse:navigationMode
- New: XbpBrowse:panDown()
- New: XbpBrowse:panPageDown()
- New: XbpBrowse:panPageUp()
- New: XbpBrowse:panUp()
- New: XbpBrowse:rowPhyPos
- New: XbpBrowse:scroll
- New: XbpColumn:displayIndex
- New: XbpColumn:index
- New: XbpComboBox:visualStyle
- New: XbpCrt:gesture
- New: XbpCrt:hasMenuBar()
- New: XbpDialog:hasMenuBar()
- New: XbpFontDialog:codePage
- New: XbpFontDialog:defaultCodePage
- New: XbpFontDialog:defaultFamilyName
- New: XbpFontDialog:defaultItalic
- New: XbpFontDialog:defaultSize
- New: XbpFontDialog:defaultWeightClass
- New: XbpFontDialog:effects
- New: XbpListBox:visualStyle
- New: XbpPrinter:driverName
- New: XbpPrinter:setDefault()
- New: XbpPushButton:visualStyle
- New: XbpStatic:visualStyle
- New: XbpWindow:gesture
- New: XbpWindow:visualStyle
- PBuild extension
- PBuild extension
- PBuild extension
- PBuild extension
- SL1/Enhancement: XbpPushbutton:draw()
- SL1/Enhancement: XbpPushbutton:DrawMode
- SL1/Enhancement: XbpPushbutton:SetCaption()
- SL1/Enhancement: XbpStatic:SetCaption()
- Three marking modes for list boxes
- XbpCombobox - :getData(), :setData() behavior changed
- XbpListbox:getTabstops()

---

### Changelog per build

---

#### Build 2.00.2256 (closed workitems)

##### New features
Package a new new version of the ESC printer emulator asset
 (assets)
 (W24J91)

Package a new version of the command button asset.
 (assets)
 (W24J9T)

Package a new version of the image list box asset.
 (assets)
 (W24J9U)

Package a new version of the toggle button asset.
 (assets)
 (W24J9W)

Package a new version of the checked list box asset.
 (assets)
 (W24J9X)

##### Fixes/Changes
Ensure the colors in the Presentation Space are correctly reset by QRCode:draw()
 (assets)
 (W24J7A)
 
 (PDR7673)

Add support for PRow() and PCol() to the ESC printer emulator asset. The position of the print head is currently neither updated nor respected, eg. for QOUT. Also add support for SET MARGIN.

 (assets)
 (W24J7B)
 
 (PDR7674)

Ensure the update tool asget.exe properly logs errors from the http protocol layer.
 (asget.exe)
 (W24J7D)
 
 (PDR7675)

Correct the documentation on XbpHTMLStyle:draw(): the nState parameter takes one of the defined drawing states (XBP_DRAWSTATE_xxx) instead of a control state define
 (*.chm)
 (W24J7P)

Resolve issue when migrating an existing PostgreSQL ISAM emulating database to build# 2187 or higher, where some users may encounter dramatic performance decreases in order open and seek operations.
 (pgdbe.dll)
 (W24J94)
 
 (PDR7676)

Fix issue where performing DbGotop()/DbGoBottom() operations may lead to runtime errors after having moved forward and backward to/from build #2187. This issue applies only to non SmartOrder indexes.
 (pgdbe.dll)
 (W24J97)
 
 (PDR7680)

Fix the issue where diacritic characters embedded into single quoted literals in a for expression or index key expression leads to a runtime error when trying to create/open the order with the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W24J99)
 
 (PDR7677)

Ensure XbpHTMLWindow:childFromName() does perform a HTML/DOM lookup only in case of a search via string identifier.
 (xppwui.dll)
 (W24J9G)
 
 (PDR7457)

Ensure icon resources can be used as images in XbpCommandButton objects
 (assets)
 (W24J9H)
 
 (PDR7390)

Ensure icon resources can be used as images in XbpImageListBox objects
 (assets)
 (W24J9K)
 
 (PDR7686)

Add a note to the chapter "Declaring resources" that all identifiers of a version resource are mandatory.
 (chm)
 (W24J9L)
 
 (PDR5364)

Ensure icon resources can be used as images in XbpToggleButton objects
 (assets)
 (W24J9P)
 
 (PDR7687)

Ensure icon resources can be used as images in XbpCheckedListBox objects
 (assets)
 (W24J9R)
 
 (PDR7688)

Increase the default size of the EVM message queue with respect to modern application scenarios.
 (xpprt1.dll)
 (W24JU2)

Investigate into and resolve the issues where a index key value change does not change the logical order of the same workarea.
 (pgdbe.dll)
 (W24KAA)
 
 (PDR7610)

Fix the issue where an attempt to navigate right after a order/index creation in ISAM emulation may fail with an IDSC. Closing the created order and opening it before performing the navigation works well.
 (pgdbe.dll)
 (W24KAB)
 
 (PDR7591)

Clarify in documentation that XbpHTMLWindow:dropZone has no effect. Instead, whether objects can be dragged into or out of the window is decided by the page and its drap/drop behavior, if any.
 (*.cmh)
 (W24J4S)



---

#### Build 2.00.2209 (closed workitems)

##### New features
Document the new method AutomationObject():setLBound().
 (chm)
 (W24J4B)

Implement the method AutomationObject():setLBound() to allow manipulation of the lower boundary when SafeArrays are to be passed for array or binary string parameters. This is required for .NET based COM interop components as some implementations do not automatically adapt to array bounds.


 (ascom10c.dll)
 (W24J4R)

##### Fixes/Changes
The function SocketGetMessage() returns .F. (false) when the message to be received exceeds the security limit of 32 MB. Extend this security limitation to 128 MB.
 (waa1gate.exe)
 (W24J33)
 
 (PDR7608)

Ensure the documentation of the compiler command line flag /dDefine[=value] mentions quoting for string literals.

 (xpppp.dlll)
 (W24J34)
 
 (PDR7599)

Investigate into the root cause why passing reference parameter to a COM/ActiveX component sometimes fails if the component is COM interop based.
 (ascom10c.dll)
 (W24J37)
 
 (PDR7667)

Correct sporadic runtime errors in conjunction with the PhysicalScreen class.
 (xppsys.dll)
 (W24J3J)
 
 (PDR7475)

Fix runtime error in XbpPrinter:create() if spooler service is not running. To detect if the printer is ready, check XbpPrinter:printerStatus().
 (xppui1.dll)
 (W24J3T)
 
 (PDR7292)

Prevent :rbClick and mbClick events from being triggered twice in an XbpHTMLWindow instances.
 (xppwui.dll)
 (W24J3X)
 
 (PDR7268)

Ensure method :getData() of an XbpComboBox object returns the correct value instead of a blank/whitespace when using a XbpHTMLStyle.
 (xppdui.dll)
 (W24J3Y)
 
 (PDR6624)

Investigate and resolve issue where high frequency DbAppend() operations with the PostgreSQL ISAM emulation may fail.
 (pgdbe.dll)
 (W24J4D)
 
 (PDR7664)

Identify and resolve root cause why empty DataObjects fail in :getNoIvar() with an IDSC.
 (xpprt1.dll)
 (W24J4F)
 
 (PDR7666)

Resolve issue where empty objects of the same JSON stream share the prototype. In fact, an empty object is always undefined and hence shall never be a clone of another empty object.

 (xpprt2.dll)
 (W24J4H)
 
 (PDR7666)

Clarify the error message "Object is not registered", raised when an invalid object is used with functions such as SetAppFocus(). Since valid objects are only those which are dervied from XbpPartHandler, the message is now "Object is not derived from XbpPartHandler".
 (xpprt1.dll)
 (W24J31)
 
 (PDR7341)



---

#### Build 2.00.2187 (closed workitems)

##### New features
Add documentation for the new RemoteFilter feature as well as overall filter behavior of the PostgreSQL ISAM emulation. The new chapters can be found under "Navigational Support (ISAM)".
 (pg20.chm)
 (W24J24)

Add documentation and upgrade notes related to the new SmartOrder feature of the PostgreSQL ISAM emulation. The new chapters can be found under "Navigational Support (ISAM)".
 (pg20.chm)
 (W24J27)

Add documentaton for the new PgRemoteFilter() class of the PostgreSQL ISAM emulation.
 (xpplang20.chm)
 (W24J29)

Design and implement a new ISAM order emulation approach which works w/o the dedicated order columns for synthetic/surrogate key values.
 (pgdbe.dll)
 (W24J2A)

Add documentation for the new DbInfo( PGDBO_ISAM_FILTERMODE ) and OrdInfo( PGORD_ISAM_KIND ) configuration options of the PostgreSQL DatabaseEngine.
 (pg20.chm)
 (W24J3A)

Rewrite and extend the "User accounts" and "Read-Only Users" section in the "Connection Management" chapter of the PostgreSQL DatabaseEngine to clarify best practices for user mgmt. for applications.
 (pg20.chm)
 (W24J3B)

Correct and extend the server installation intro of the PostgreSQL docs to reflect non Windows and docker based PostgresQL server sources.
 (pg20.chm)
 (W24J3F)

Enable the DbfUpsize tool to disable SmartOrders for a connection. This is required to support legacy ISAM emulation.
 (dbfupsize.dll)
 (W24J3H)

Design and impl. an ISAM order classification model to automatically select the proper order emulation for order create and upsize process.
 (pgdbe.dll)
 (W24J3K)

Implement automated local filter support for the PostgreSQL ISAM emulation. Even though it may affect performance, exisiting applications work right away. Concequently, code changes are only required for performance reasons by using PgRemoteFilter() then.
 (pgdbe.dll)
 (W24J3L)

Extend the implicit remote filter support of the PostgreSQL ISAM emulation with a explicit RemoteFilter approach which transparently supports PostgreSQL in ISAM filter expressions.


 (pgdbe.dll)
 (W24J21)

##### Fixes/Changes
Document the extended behavior of the function CertificateSelect() which now allows to invalidate / reset the selected certificate on the current thread.
 (xpprt1.dll)
 (W24J2X)



---

#### Build 2.00.2158 (closed workitems)

##### New features
Create an asset for the ESC Printer emulator from technical support. The asset will allow the usage of ESC codes with Windows/GDI printers via emulation.
 (assets)
 (W24J1D)

Migrate Xbase++ WebDoc from html to cxp to enable better functional extension of reference doc.
 (webdoc)
 (W24J2K)

Extend WebDoc to switch between Xbase++ major versions. This is required to launch the V3 doc.
 (webdoc)
 (W24J2L)

##### Fixes/Changes
Review CertificateSelect() documentation and ensure that the inheritance is explained.
 (chm)
 (W24J1C)

Identify root cause and fix issue: FtpClient:putFile() keeps source file locked
 (asinet10.dll)
 (W24J1J)
 
 (PDR7658)

Fix the unability of the Pop3Client and SmtpClient to connect to servers that require SSL negotiation.
 (xpprt1.dll)
 (W24JY9)
 
 (PDR7663)

Correct the table browser in the Workbench: tables with columns containing images may not be displayed correctly
 (xppworkbench.exe)
 (W24J1A)



---

#### Build 2.00.2139 (closed workitems)

##### New features
Add support for selecting the QR code version to the 2d barcode asset

 (assets)
 (W24JX4)

Package a new version of the 2d barcode asset

 (assets)
 (W24JX9)

Review usage of LastError state in the Pop3Client() class and document the method :getLastError().
 (asinet10.dll)
 (W24JXK)

Correct the display of numeric values in scientific notation in the Workbench debugger to ensure the full precision is used.
 (xppdapi.dll)
 (W24JYC)

Extend the Xbase++ WebDoc Emitter to use the new CXP instead of the old HTML templates, this is a pre condition for the transition to the V3/V2 switchable webdoc.
 (webdocemitter.exe)
 (W24JYD)

Package a new version of the xbpHTMLViewer2 asset
 (assets)
 (W24JYL)

##### Fixes/Changes
Fix issue where cxc-builder "eats" empty lines in CXP file which also was the root cause for incorrect
line numbers in some cxp runtime error dumps.
 (cxcbuilder.exe)
 (W24JYB)
 
 (PDR7661)

Ensure that SocketNegotiateSSL() can handle invalid TLS protocol connects and properly rejects the connection.
 (xpprt1.dll)
 (W24JYG)

Ensure WebHandler() can process incoming connection request even if they violate the TLS/SSL protocol without hampering the HttpEnpoint() ability to accept connections.
 (xpprt2.dll)
 (W24JYH)
 
 (PDR7659)

Add an intermediate solution to the XbpHTMLViewer2 asset where the WebView2 runtime is causing severe slow-downs on certain machines.
 (assets)
 (W24JYK)
 
 (PDR7662)

Correct the output rectangle used when drawing QR codes using the :draw() method
 (assets)
 (W24JX3)
 
 (PDR7660)



---

#### Build 2.00.2104 (closed workitems)

##### New features
Extend AdaptiveOptimizer of the PostgreSQL ISAM emulation to increase performance of filter based scans in case of logical and physical ordering.
 (pgdbe.dll)
 (W24JWS)

Ensure PostgreSQL ISAM emulation filter manager does skip some redundant filter requests to avoid requery processing.
 (pgdbe.dll)
 (W24JWU)

Extend the PostgreSQL ISAM emulation to handle RecNo() and Deleted() functions in filter expressions as they can not be rewritten using a stored procedure on the PostgreSQL DBMS.
 (pgdbe.dll)
 (W24JWW)

Ensure the Webhandler can handle high workload scenarios and does not reject connections.
 (xpprt2.dll)
 (W24JXG)

Extend the PostgreSQL ISAM emulation to optimize DbSetFilter()/DbGoTop() patterns to avoid repeated query execution.


 (pgdbe.dll)
 (W24JUU)

##### Fixes/Changes
Resolve runtime error with local SQL statements which use user-defined class instances for the input data set.

 (adac20c.dll)
 (W24JW2)
 
 (PDR7655)

Ensure XbpHTMLWindow instances display the assigned HTML correctly when the parent is created hidden
 (xppwui.dll)
 (W24JW3)
 
 (PDR7479)

Ensure the Memwatch utility does not run into an error when the path of the log file does not exist.
 (memwatch.dll)
 (W24JW7)
 
 (PDR7630)

Fix the incorrect decimal representation of numerics in local SQL (USQL) result sets in case the
INTO OBJECT clause is used.
 (asrdbc10.dll)
 (W24JW9)
 
 (PDR7395)

Fix the PBUILD issue that prevents the binary target to be properly deployed to the TARGET_DIR when the character string "PROJECT" is a portion of the full quallified path name.
 (pbuild.exe)
 (W24JWL)
 
 (PDR7654)

Identify and fix the root cause why Char2Hash() fails with a runtme error in EVM thread if no optional nBitLen parameter is passed.
 (xpprt1.dll)
 (W24JXC)
 
 (PDR7656)

Ensure that HttpEndpoint() and WebHandler() do not violate the keep-alive http protocol.

 (xpprt2.dll)
 (W24JXD)
 
 (PDR7657)

Ensure that WebHandler does not violate the http protocol in case of invalid classname or path request errors.
 (xpprt2.dll)
 (W24JXF)



---

#### Build 2.00.2087 (closed workitems)

##### New features
Document the :openDatabase()/:closeDatabase() methods of USQLStatement()
 (chm)
 (W24JTG)

Implement and document the new HttpClient() option setting to control the http-expect protocol status-100 timeout.
 (xpprt2.dll)
 (W24JUF)

Correct the documentation of SET TYPEAHEAD: the upper limit of 100 is obsolete
 (chm)
 (W24JUY)

Document the runtime errors raised by :createVirtualTableFromArray|Workarea() methods of the USQLStatement() class.

 (xpplang20.chm)
 (W24JWB)

##### Fixes/Changes
Ensure loading PGDBE in a CXP page does not cause an internal server error (500) in IIS
 (xppaum30.dll)
 (W24JT4)
 
 (PDR7649)

Correct issue with nested #if/ifdef in the source code parser of the Workbench
 (xppworkbench.exe)
 (W24JTC)
 
 (PDR7641)

Identify root cause and fix issue which breaks relative path usage with SSI include processing in CXP pages.
 (cxcbuilder.exe)
 (W24JTD)

Identify and fix root cause why CXP layouts and CXP pagelets are not found in case of rewritten HTTP requests (IIS urlRewrite, or Apache mod_rewrite)
 (cxpcore.dll)
 (W24JTF)

Ensure the HttpClient() properly supports the HTTP expect-header protocol.
 (xpprt2.dll)
 (W24JTL)
 
 (PDR7647)

Analyze and fix issue where eml files/data processed via MimeMessage:createFromString() are not parsed correctly when multiple email addresses are separated by commas.
 (asinet10.dll)
 (W24JTN)
 
 (PDR7646)

Ensure the class HttpEndpoint() drops an unsecured connection attempt at a secured port.
 (xpprt2.dll)
 (W24JTP)
 
 (PDR7640)

Resolve issue where custom headers in the HTTP protocol are not properly transported via HttpRequest() in WebHandlers.
 (cxpcore.dll)
 (W24JTW)
 
 (PDR7644)

Add unit-test to webhandler to properly test custom header transport
 (xpprt1.dll)
 (W24JTY)
 
 (PDR7644)

Ensure the webhandler does not interrupt sending data in secured connections when a chunk of data could not be completely transferred.
 (xpprt1.dll)
 (W24JUD)
 
 (PDR7648)

Analyze and fix the issue where index creation fails in PostgreSQL ISAM emulation in case the index is created and used w/o re-opening the area with its orders.
 (pgdbe.dll)
 (W24JUT)
 
 (PDR7651)

Investigate and resolve issue where Strings in local-sql (USQL) results may have fixed length 100

 (asrdbc10.dll)
 (W24JUW)
 
 (PDR7650)

Correct documentation for return value of :createVirtualTable|Array()
 (chm)
 (W24JUX)
 
 (PDR7638)

Ensure the function RunShell() accepts the value NIL in its optional parameter aStdHandles|lInherit.
 (xpprt1.dll)
 (W23JR2)
 
 (PDR7618)



---

#### Build 2.00.2018 (closed workitems)

##### New features
Document the extended second parameter of the xbeM_Wheel event which now specifies the number of lines and pixel offset to scroll.
 (*.chm)
 (W23JQJ)

Revise and extend the documentation of the USQLStatement() class
 (chm)
 (W23JRL)

Review and extend the documentation of the DacSqlStatement() function. Document the 
"global.memory" in-memory SQLite database session.
 (chm)
 (W23JRN)

Review the abstract SqlStatement() class documentation and reference the specialized derived classes such as USQLStatement() or PGSqlStatement().
 (chm)
 (W23JRP)

Extend the second parameter of the xbeM_Wheel event to include the number of lines and pixel offset to scroll.
 (xppui1.dll)
 (W23JL2)

##### Fixes/Changes
Correct the problem in the "self" monitor of the text-mode debugger which causes member variable names to be truncated
 (xppdbg.exe)
 (W23JP2)
 
 (PDR7623)

Change the error message displayed when accessing the update history in the Xbase++ Workbench to be more specific.

 (xppworkbench.exe)
 (W23JP7)

Add the executable of the sqlbrowse sample to the product package
 (samples)
 (W23JPL)

Fix the Thread() object member variable :name. It may contain an illegal null-character at the end.
 (xpprt1.dll)
 (W23JQW)
 
 (PDR7628)

Clarify in the documentation that call modes can combined using "+" when using the DllPrepareCall() function
 (chm)
 (W23JR4)

Fix issue where a record lock on ISAM table does not prevent FLock()
 (pgdbe.dll)
 (W23JRR)
 
 (PDR7624)

Analyse and fix issue where OrdDestroy() may not remove all ISAM meta data.
 (pgdbe.dll)
 (W23JRS)
 
 (PDR7615)

Ensure the Xbase++ runtime FPU settings/states are always restored for EXTERN commands.


 (xpprt1.dll)
 (W23JRT)
 
 (PDR7636)



---

#### Build 2.00.1976 (closed workitems)

##### New features
Clarify the documentation for the NAME attribute of the EXTERN command.
 (chm)
 (W23JPB)

Add a new connection mode to the PostgreSQL DatabaseEngine to disable ISAM emulation and this way avoid the requirement of the meta tables.
 (pgdbe.dll)
 (W23JPC)

Document the new NO-ISAM connection mode for the PostgreSQL DatabaseEngine.
 (chm)
 (W23JPD)

Document the new DbeInfo() settings to manage the PostgreSQL Client License.
 (chm)
 (W23JPF)

Update xppaum20.dll to xppaum30.dll to support client license validation.
 (msi)
 (W23JPJ)

##### Fixes/Changes
Identify root cause and resolve issue why sometimes a Flock() does not block a RLock() with the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W23JPG)
 
 (PDR7577)

Ensure the record locking agorithm of the ISAM emulation does not leave a table row locked even if the application crashes or is just killed by the task manager.
 (pgdbe.dll)
 (W23JPH)
 
 (PDR7491)

Ensure highlighting a word with a double-click does not cause delimiters such as ["] to be included in the selection.
 (xppworkbench.exe)
 (W23JPK)
 
 (PDR7607)

Correct pasting text in the source code editor of the Xbase++ Workbench; if text had been highlighted in column selection mode, this selection is not properly replaced by the pasted text.
 (xppworkbench.exe)
 (W23JKK)
 
 (PDR7606)



---

#### Build 2.00.1948 (closed workitems)

##### New features
Add empty project template to the Xbase++ Workbench
 (templates)
 (W23JJC)

Add a setting to the HttpClient to ignore invalid server certificates. For details see PDR 7593

 (xpprt2.dll)
 (W23JKX)

Document the HttpClient option "ignore-cert-error".
 (chm)
 (W23JLA)

Extend the methods FtpClient():putFile()|:getFile() with a progress block parameter to report I/O progress. See also PDR 7096
 (asinet10.dll)
 (W23JLC)

Document the new optional parameter bProgress with the methods FtpClient():putFile() and FtpClient():getFile().
 (chm)
 (W23JLK)

##### Fixes/Changes
Correct the issue preventing the debugger from running a unit test target (unit-test\runner.exe) after using the "File open..." dialog for opening a file in another directory.

 (xppworkbench.exe)
 (W23JD9)
 
 (PDR7585)

Change term "full precision" numeric representation in the Workbench debugger to "scientific notation" as this is the proper description when floats are dumped w/o respect of decimals.

 (xppdapi.dllxppworkbench.exe)
 (W23JDW)

Add proper headers to the MIME parts of a multipart e-mail to prevent from issues that various e-mail readers do not render the mail content as expected.
 (asinet10.dll)
 (W23JF2)
 
 (PDR7581)

Correct the issue causing project-specific layout files (eg. project.standard.layout.xx) to be written to incorrect directories after using the "File open..." dialog.

 (xppworkbench.exe)
 (W23JFA)
 
 (PDR7586)

Resolve/fix invalid recursion of XbpHTMLViewer2 :navigate() method.
 (assets)
 (W23JG1)
 
 (PDR7602)

Fix XbpHTMLViewer2 :new() / :create() behavior in case of lVisible=.F. and ensure a invisible XbasePART is created.

 (assets)
 (W23JH2)
 
 (PDR7604)

Correct the Alert() function so that clicking the mouse closes the dialog in a window opened via WOpen()

 (xpprt1.dll)
 (W23JH3)
 
 (PDR7601)

Package the new version 1.5 of the XbpHTMLViewer2 asset
 (assets)
 (W23JHK)

Fix the root cause that may make an application disappear when a HTTP request is processed with the HttpClient() class.
 (xpprt2.dll)
 (W23JHL)
 
 (PDR7596)

Analyze and fix the memory loss in DacSqlStatement() with parameterized SQL statements.
 (adac20b.dll)
 (W23JHW)
 
 (PDR7595)

Ensure that a XbpHTMLViewer2 instance is in a valid state if system resources cannot be allocated via :create() which may be the case due to WebView2 runtime issues.
 (assetsxppui1dll)
 (W23JJJ)
 
 (PDR7609)

Fix PDR 7611: fix keys may fail with many orders per table or multiple super large index keys.
 (pgdbe.dll)
 (W23JKD)
 
 (PDR7611)

Ensure GraBackground() correctly erases the background if the style image has transparent areas
 (xppui1.dll)
 (W23JKF)
 
 (PDR7557)

Ensure the Object Inspector correctly displays members whose names are not legal identifiers. This may occur with data objects created from a JSON stream using JSON2Var(), for example.
 (xppworkbench.exe)
 (W23JKG)
 
 (PDR7554)

Ensure empty files can be created using File -> New in the Xbase++ Workbench, even if no project is currently open.
 (xppworkbench.exe)
 (W23JKH)
 
 (PDR7614)

Fix issue where SQL pass through statements with parameters composed out of partial matching names are not properly resolved/bound.
 (dac)
 (W23JKN)
 
 (PDR7594)

Ensure the text-mode debugger correctly displays members whose names are not a legal identifier. This may occur with data objects created from a JSON stream using JSON2Var(), for example.
 (xppdbgk.dll)
 (W23JKP)
 
 (PDR7554)

Ensure the resource compiler prints a error message with the filename, when a file from a USERDEF section is missing.
 (arc.exe)
 (W23JKT)
 
 (PDR7553)

Make sure the SmptClient and Pop3Client log information according to the loglevel documentation.
 (asinet10.dll)
 (W23JKY)
 
 (PDR7508)

Ensure that Filter expressions are properly converted from OEM/ANSI in the context of positional navigations of the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W23JLF)
 
 (PDR7576)

Have a more specialized error message in case an empty array is used as a FROM data-set in a SELECT statement. This to help understand the root cause of the runtime error raised.
 (pgdbe.dll)
 (W23JLG)
 
 (PDR7592)

Ensure the password is obfuscated in the logfiles of SmtpClient and Pop3Client.
 (asinet10.dll)
 (W23JLJ)
 
 (PDR7617)

Add a warning to the upsizing process in case of reserved keyword usage for column names in a deferred rename operation. Ensure that operation succeeds anyway.
 (dbfupsize.dll)
 (W23JLL)
 
 (PDR7534)

Fix the incorrect behavior of the HTMLParagraphElement() class if a tagname is specified in the constructor. In this case no closing tag appears in the resulting html.
 (hrfclass.dll)
 (W23JLQ)
 
 (PDR7616)

Enable further use of SmtpClient() after delivery of one of several e-mails is acknowledged with an error by SmtpServer.
 (asinet10.dll)
 (W23JLR)
 
 (PDR7579)

Review PDR 7311 regarding the revised behavior of MimeMessage():attachFile(), which now adds a content disposition header for the MIME part of the attachment. As a consequence, this PDR shall be resolved implicitly.
 (asinet10.dll)
 (W23JLU)
 
 (PDR7311)

Ensure AesCrypt():enrypt() raises a runtime error when no initialization vector was set and the operation sub-mode is CRYPT_CUSTOM_LEADING or CRYPT_CUSTOM_TRAILING.
 (aesued10.dll)
 (W23JD4)



---

#### Build 2.00.1819 (closed workitems)

##### New features
Document the RUNPARAMETER= define in .xpj project files
 (*.chm)
 (W23JAW)

Extend the class AesCrypt() to allow specifying the initialization vector (IV) for encryption and extend the unittests with test vectors.
 (aesued10c.dll)
 (W23JCA)

Document the new AesCrypt() initialization vector (IV) related sub modes CRYPT_AUTO_? and CRYPT_CUSTOM_?

 (aesued10c.dll)
 (W23JCX)

Clarify the documentation on the .xpj file format: the project root section refers to a single project section, which in turn defines the targets in the project. A project can have multiple targets, but cannot contain multiple project sections.
 (*.chm)
 (W23H1T)

##### Fixes/Changes
Fix char to floating point value conversion used in Char2Var()/LChar2Var() which was the root cause for why floating point values seemed to have different decimals when processing JSON input with Json2Var().
 (xpprt1.dll)
 (W23JB9)
 
 (PDR7568)

Resolve the issue that prevents the CXP startup in a stand-alone scenario when the application is started in a folder with UNC path.
 (cxpcore.dll)
 (W23JCB)
 
 (PDR7510)

Investigate and fix the root cause that prevents the HttpClient from properly encoding "x-www-form-urlencoded" values in POST requests.
 (xpprt2.dll)
 (W23JCC)
 
 (PDR7538)

Ensure the WebHandler can properly process HTTP requests when the URL contains the character escaping "%25".
 (xpprt2.dll)
 (W23JCD)
 
 (PDR7552)

Correct the issue causing the Xbase++ Workbench debugger's host application defined for a DLL target to be modified when opening a source file
 (xppworkbench.exe)
 (W23JCG)
 
 (PDR7574)

Correct the quoting of font names in the CSS used by assets such as the XbpCommandbutton. Otherwise, font names containing spaces do not work correctly. This issue applies to the following assets: XbpCheckedListBox, XbpImageListBox, XbpPanelContainer, XbpToggleButton() as well as XbpHtmlStatic().
 (assets)
 (W23JCH)
 
 (PDR7570)

Correct the LayoutManager class to ensure the positioning of objects defined as direct childs of an XbpDialog object is computed correctly when the dialog is minimized and then restored.
 (xppdui.dll)
 (W23JCJ)
 
 (PDR7571)

Add a value representation for displaying float values with full precision to the Workbench debugger.
 (xppdapi.dll)
 (W23JCK)
 
 (PDR7566)

Fix the source code sample of the member variable XbpStatusBar():Caption so the code can be compiled without compiler error.
 (chm)
 (W23JCR)
 
 (PDR7578)

Correct the issue preventing assets referenced in a Workbench template from being installed correctly if there is no project open
 (xwbassets.dllxppworkbench.exe)
 (W23JCU)
 
 (PDR7569)

Resolve the limitation of maximum 20 parameters for ActiveX/Com method calls.
 (ascom10.dll)
 (W23JCW)
 
 (PDR7567)

Document that the function Len() returns the count of exported instance members for Objects.
 (chm)
 (W23JDL)
 
 (PDR7582)



---

#### Build 2.00.1778 (closed workitems)

##### New features
Implement method XbpHTMLViewer2 :executeScript() for executing JavaScript code in the active document

 (assets)
 (W23H9W)

Package a new version of the XbpHTMLViewer2 asset
 (assets)
 (W23H9X)

Design and add a DataObject schema cache to the JSON parser. The goal is to increase the performance (speed) when processing large datasets (>1MB).
 ()
 (W23JAS)

##### Fixes/Changes
Analyze and resolve json-parser ( Json2Var() ) performance issue with large datasets.
 (xpprt2.dll)
 (W23H17)
 
 (PDR7559)

Make sure examining the members of an Automation object or ActiveX control in the debugger does not kill the client application
 (ascom10.dll)
 (W23H9F)
 
 (PDR7565)

Ensure that run-parameters loaded from the project file are properly used in run/debug operations.
 (xppworkbench.exe)
 (W23H9Q)
 
 (PDR7465)

Ensure the project builder properly errors out when a source file can not be found.
 (pbuild.exe)
 (W23H9R)

The Xbase++ Workbench tests if a target needs to be rebuild before debugging. However, it must reject debugging when a target is outdated and files are missing. In addition dump the missing files to the message window.
 (pbuild.exe)
 (W23H9S)
 
 (PDR7348)

Ensure that XmlNode() and XmlSimpleParser() properly escape and unescape attribute values.
 (xpprt2.dll)
 (W23JAD)
 
 (PDR7481)

Fix the issue that prevents a proper startup of the Xbase++ Workbench when the workstation username contains an ampersand ("&") character.
 (xpprt2.dll)
 (W23JAF)
 
 (PDR7493)

Investigate and fix issue of PDR 7564, OrdListRebuild() fails with runtime error. 

 (pgdbe.dll)
 (W23JAP)
 
 (PDR7564)

Analyze and fix the root cause of the fatal error executing the method oPop3Client:getMessageString() when receiving a malformed multipart message.
 (asinet10.dll)
 (W22HYF)
 
 (PDR7540)



---

#### Build 2.00.1741 (closed workitems)

##### New features
Extend BinaryName( [lFullQualifiedFilename] ) with a second parameter nCallLevel as BinaryName( nCallLevel [,lFullQualifiedFilename]). This way BinaryName() can be used in frameworks to identify binary context of caller.
 (xpprt1.dll)
 (W23H1N)

Extend BinaryName() documentation to reflect interface extension, see W23H1N
 (chm)
 (W23H1Q)

Extend the method AesCrypt():prepareBuffer() with cPadChar as an optional parameter.
 (aesued10c.dll)
 (W23H27)

Write an ILX article about AES encryption/decryption and the usage of the various padding schemes.
 (ilx)
 (W23H29)

##### Fixes/Changes
Clarify the documentation of the CSS selectors and classes which are used when drawing HTML content using XbpHTMLStyle:draw()
 (xppwui.dll)
 (W22HY3)

Ensure XbpHTMLViewer2 instances can be created under user accounts that contain Umlauts or diacritical characters in their user names
 (assets)
 (W22HYG)
 
 (PDR7542)

Correct the formatting of the debugger tool tip in the Workbench so that values spanning multiple lines are displayed correctly
 (xppworkbench.exe)
 (W22HYH)
 
 (PDR7544)

Suppress processing of INCLUDE_FROM targets in "pbuild /g". The previous eplicitly applies to the creation of the autodepend sections as well as the default setting for the INCLUDE_FROM target.

 (pbuild.exe)
 (W22HYJ)
 
 (PDR7545)

Correct the hang-up in the Xbase++ Workbench, occuring when a .prg file is opened which includes a .ch file from the same folder, and which resides on another drive.
 (xppworkbench.exe)
 (W22HYL)
 
 (PDR7539)

Correct the description of the language identifiers in section "Declaring resources - The ARC file" of the documentation: LANGUAGE = 0x07, 0x04 specifies German, sub-language Luxembourg.
 (*.chm)
 (W22HYQ)
 
 (PDR7549)

Ensure no artifacts appear in the right and bottom edges of tab page objects using a visual style
 (xppui1dll)
 (W22HYR)
 
 (PDR7548)

Create and package a new version of the XbpHtmlViewer2 asset
 (assets)
 (W22HYS)
 
 (PDR7542)

Ensure the ProjectBuilder pbuild.exe properly handles the case when the full qualified path to the project includes diacritical characters such as umlauts.
 (pbuild.exe)
 (W22HYT)
 
 (PDR7550)

Ensure metafiles are played back correctly by XbpMetaFile:draw() if the system uses a desktop scale factor greater than 100%
 (xppui1.dll)
 (W23H12)
 
 (PDR7051)

Ensure the "Run Test-Group" item in the Project Manager's context menu executes the selected unit test with the correct parameters
 (xppworkbench.exe)
 (W23H13)

Resolve the issue that binaries are not copied to the target folder in case of targets located in a subfolder of the project.
 (pbuild.exe)
 (W23H1B)
 
 (PDR7555)

Correct the documentation of the array returned by XbpPrinter:paperSize(): the margins are returned in elements 3 to 6, not 2 to 6
 (*.chm)
 (W23H1C)

Ensure the "Save as..." dialog uses the correct default directory when saving an existing file
 (xppworkbench.exe)
 (W23H1H)
 
 (PDR7556)

Ensure that XbpHTMLViewer2:navigate("about:blank") navigates to an empty page.

 (assets)
 (W23H1U)
 
 (PDR7560)

Optimize the creation sequence of XbpHTMLViewer2 instance to reduce flicker
 (assets)
 (W23H1X)

Verify DacSession():executeStatement() behavior and ensure that there is no memory leak.
 (pgdbe.dll)
 (W23H22)
 
 (PDR7512)

Analyse and fix issue causing runtime errors when rebuilding index of an ISAM table via OrdListRebuild()
 (pgdbe.dll)
 (W23H23)
 
 (PDR7125)

Fix issue causing runtime error on reindexing ISAM emulated index
 (pgdbe.dll)
 (W23H24)
 
 (PDR7487)

Analyze and fix index repair issues in fix keys mode. Note that index repair now takes place at table open for all orders to ensure consistency and increase performance.
 (pgdbe.dll)
 (W23H2S)
 
 (PDR7513)

Fix index creation with additive option to ensure all key values of all orders get updated and not only
the newly created one.
 (pgdbe.dll)
 (W23H3H)
 
 (PDR7562)

Remove the reference to xbpbrowse.prg in the source header of the XbpSplitbar class' implementation
 (xppdui.dll)
 (W23HY9)

Ensure a suitable CSS selector/class is activated when using XbpHTMLStyle:draw() for drawing a UI element which has the input focus.
 (xppwui.dll)
 (W22HY2)
 
 (PDR7551)



---

#### Build 2.00.1689 (closed workitems)

##### Fixes/Changes
Correct the issue causing the application to crash when creating columns using XbpColumn:create() or XbpBrowse:addColumn(). Unfortunately, this was introduced with the OEM/ANSI fix for PDR 7541.
 (xppui1.dll)
 (W22HYN)
 
 (PDR7547)



---

#### Build 2.00.1678 (closed workitems)

##### New features
Update the OAuth2 asset version to 1.3, since we extended the samples for better usage.
 (assets)
 (W22HXY)

Analyze performance bottlenecks in the Xbase++ runtime leading to slow creation times of forms using Xbase Parts, and speed up general responsiveness of GUI applications
 (xpprt1.dllascom10c.dll)
 (W22HYB)

Reimplement the synchronization primitives and event dispatching algorithms of the event mananger (EVM) to increase performance using lock-free algorithms.
 (xpprt1.dllascom10c.dll)
 (W22HYC)

##### Fixes/Changes
To avoid exceptions ensure the Workbench menu items "Search->Find in Files" and
"Search->Replace in Files" are disabled while one of those operations is in progress.
 (xppworkbench.exe)
 (W22HX1)
 
 (PDR7535)

Ensure multipart/form-data casing is preserved when processing using CXP pages.
 (cxpcore10.dll)
 (W22HX3)
 
 (PDR7536)

Resolve the issue that prevents SocketNegotiateSSL() with certain SMTP servers 
to upgrade the TCP connection to an SSL connection.
 (xpprt1.dll)
 (W22HX4)
 
 (PDR7537)

Ensure the resource compiler arc.exe writes temporary data to the tmp folder with a unique filename.
 (pbuild.exe)
 (W22HXU)
 
 (PDR6548)

Ensure the width of an XbpColumn object is computed correctly if the heading contains Umlauts or other diacritical characters
 (xppui1.dll)
 (W22HYA)
 
 (PDR7541)

Ensure open files are updated correctly when changing the OEM font or the font size used in the Workbench editor
 (xppworkbench.exe)
 (W22HW2)
 
 (PDR7531)



---

#### Build 2.00.1654 (closed workitems)

##### New features
Add a funtion CurDirectory() to the Xbase++ runtime to ensure consistency of path and drive letter in a multithreaded environment. Also provide support for UNC names. Ensure that CurDir() is deprecated.

 (xpprt1.dll)
 (W22HTS)

Document the function CurDirectory(), deprecate CurDir() and CurDrive().
 (*.eng)
 (W22HXR)

##### Fixes/Changes
Change behavior of the method setCertificateFromFile() of the classes HttpClient() and HttpEndpoint() so that .F. is returned after file I/O errors and a runtime error is generated when the certificate is not correct.
 (rt2)
 (W22HU1)

Ensure no access violation occurs in the Workbench when a file is renamed or deleted that is currently open in the editor.
 (xppworkbench.exe)
 (W22HW1)
 
 (PDR7530)

Rename the HttpClient():setOption() parameter "tls-version" to "secure-protocol". Deprecate the parameter "tls-version".

 (xpprt2.dll)
 (W22HWS)

Streamline the documentation of HttpClient:setAuthorization() by adding a table that lists supported authorization schemes.
 (xpprt2.dll)
 (W22HWX)

Verify the OAuth2 asset implicit grant using the XbpHtmlViewer2 asset.

 (assets)
 (W22HXC)

Clarify the return value of Mem2Str() in the documentation. If the parameter cMem was passed by reference , data is transferred into cMem and the return value is NIL.
 (*.chm)
 (W22HXW)

Move the implementation of Mem2Str() and Bin2Mem() to xpprt1.dll to improve performance and make buffer management faster.
 (xpprt1.dll)
 (W21G2H)



---

#### Build 2.00.1643 (closed workitems)

##### New features
Package the new XbpHtmlViewer2 class as an asset.
 (assets)
 (W22HW7)

Specify and implement an interface in the MimeMessage class to control Delivery Status Notifications (DSN).
 (asinet10.dll)
 (W22HWF)

Design and implement a XbpHtmlViewer2 class based on the MS WebView2 component, intended to replace the XbpHTMLViewer with its underlying IE based WebBrowser ActiveX control.
 (assets)
 (W22HW4)

##### Fixes/Changes
Clarify the documentation on XbpDialog:setTitle()
 (*.chm)
 (W22HWK)

Correct the list of keys for editing in an XbpSLE object in the documentation: the up and down arrow keys do not transfer the input focus. The TAB key does. Also, the relationship between :autoTab and the TAB key is incorrect.
 (*.chm)
 (W22HWP)



---

#### Build 2.00.1640 (closed workitems)

##### New features
Document the new method MimeMessage:setDeliveryNotification()
 (asinet10.dll)
 (W22HWJ)

Clarify the documentation on XbpDialog:setTitle()

Intern: 
- die Beschreibung ist der Historie geschuldet unnoetig komplex. Macht keinen Sinn unter Windows
- :titleBarArea bleibt aber dokumentiert?
 (*.chm)
 (W22HWK)

Correct the list of keys for editing in an XbpSLE object in the documentation: the up and down arrow keys do not transfer the input focus. The TAB key does. Also, the relationship between :autoTab and the TAB key is incorrect.
 (*.chm)
 (W22HWP)

##### Fixes/Changes
Specify and implement an interface in the MimeMessage class to control Delivery Status Notifications (DSN).

AH : review documentation

Intern:
Method :setDeliveryNotification()
See also the PDR Fix section for details
 (asinet10.dll)
 (W22HWF)
 
 (PDR7526)



---

#### Build 2.00.1627 (closed workitems)

##### New features
Add the possibility to the Xbase++ Workbench debugger to keep the focus on the thread currently being debugged
 (xppworkbench.exexppdapi.dllxwbclass20.dll)
 (W22HUK)

Document new option value "tls-version" for oHttpClient:setOption().
 (xpprt2.dllxpprt1.dllxppsys.dllchm)
 (W22HUP)

Document the new switch in the properties of the Xbase++ Workbench debugger for keeping the focus on the thread currently being debugged

 (xppworkbench.exe)
 (W22HUR)

Extend the class HttpClient to allow setting of the desired TLS version.
 (xpprt2.dllxpprt1.dllxppsys.dll)
 (W22HNW)

##### Fixes/Changes
Identify and fix issue where a partial key value in scope ignores newly added record.


 (pgdbe.dll)
 (W22HT1)
 
 (PDR7462)

Ensure filters do not lead to runtime errors in case of literal OEM chars used.
 (pgdbe.dll)
 (W22HT2)
 
 (PDR7443)

Investigate in and fix wrong behavior with scope at EOF for ISAM emulated tables.
 (pgdbe.dll)
 (W22HTY)
 
 (PDR7469)

Clarify in the documentation of HttpClient:setAuthorization(): the method automatically sets the HTTP header with respect to the server's requirements.
 (*.chm)
 (W22HUN)

Ensure the method :setCertificateFromFile() properly loads a p12/pfx certificate.
 (xpprt1.dll)
 (W22HUS)
 
 (PDR7518)

Ensure oHttpClient:setCertificate() can access certificates with a colon (":") in the name.
 (xpprt1.dll)
 (W22HUT)
 
 (PDR7517)

Ensure the method oHttpClient:setCertificate() properly finds certificates with upper case characters in the subject's common name.
 (xpprt2.dll)
 (W22HUU)
 
 (PDR7519)

Remove the misleading hint regarding certificate selection in the documentation of HttpEndpoint():setCertificateFromFile() and HttpClient():setCertificateFromFile()
 (chm)
 (W22HUW)

Ensure scopes do not lead to runtime errors in case of literal OEM chars used.
 (pgdbe.dll)
 (W22HUY)
 
 (PDR7443)



---

#### Build 2.00.1610 (closed workitems)

##### Fixes/Changes
Fix the runtime error that occurs when the HttpEndpoint is processing invalid HTTP requests.

 (xpprt2.dll)
 (W22HS1)
 
 (PDR7502)

Correct the documentation on _conToAnsiCp(); the third parameter is the length of the Oem string.
 (*.chm)
 (W22HS7)

Fix issue with PostgreSQL ISAM emulation where seek for some diacritic OEM chars fails
 (pgdbe.dll)
 (W22HT3)
 
 (PDR7433)

Ensure projects with targets whose path contains "/" are loaded correctly
 (xppworkbench.exe)
 (W22HTC)
 
 (PDR7509)

Ensure no runtime error is generated when the WebHandler is processing an incomplete / wrong http request.
 (xpprt2.dll)
 (W22HTF)
 
 (PDR7506)

Ensure that CXP pages post a http status of 503 if helper dlls are not available. Log details in cxp log.
 (cxpcore.dll)
 (W22HTJ)
 
 (PDR6916)

Fix parser problem where a CXP page using Vue shorthand syntax doesn't compile.
 (cxc-builder)
 (W22HTQ)
 
 (PDR7505)

Fix issue where a CXP page with media query (@media) in CSS doesn't compile
 (cxc-builder)
 (W22HTR)
 
 (PDR7500)

Identify the root cause why appending ISAM emulated tables with ts_vector fields may sometimes lead to an SQL error after an SQL ALTER TABLE was applied.
 (pgdbe.dll)
 (W22HTX)
 
 (PDR7439)

Analyze and fix the loss of memory when oDacSqlStatement:query() is executed.
 (pgdbe.dll)
 (W22HUB)
 
 (PDR7489)

Fix a memory leak in high frequency SELECT/USE scenarios in the PostgreSQL DatabaseEngine for ISAM emulating and SQL tables.

 (pgdbe.dll)
 (W22HUD)

Analyze and fix abnormal application behavior when callbacks are triggered from system threads that are not created by the Xbase++ runtime. Applies to HttpClient(), for example.

 (xpprt1.dll)
 (W22HUF)
 
 (PDR7515)

Analyse and resolve issue where DbAppend fails with columns of type tsvector.

 (pgdbe.dll)
 (W22HRK)
 
 (PDR7229)

---

#### Build 2.00.1599 (closed workitems)

##### Fixes/Changes
Ensure the ProjectBuilder properly builds a specific target if the targets name starts with ".\".
 (pbuild.exe)
 (W22HR7)

Ensure a tool configured in the Workbench still executes correctly when the "redirect output to output window" option is selected.
 (xppworkbench.exe)
 (W22HR9)

Ensure asset-specifc include files are removed from the "Includes" node when an asset is removed from the target.

 (xppworkbench.exe)
 (W22HRD)

Ensure no implicit quoting is applied to the parameter string specified for a tool in the Workbench.
 (xppworkbench.exe)
 (W22HRL)

Ensure shortcuts such as the ones for navigating between declaration and implementation of a method still work after a debugging session is terminated.
 (xppworkbench.exe)
 (W22HRR)
 
 (PDR7478)

Ensure the debugger cursor is removed correctly when switching the context via the Callstack window

 (xppworkbench.exe)
 (W22HRS)
 
 (PDR7486)

Ensure the class name is shown for the methods of a source file in Project Manager
 (xppworkbench.exe)
 (W22HSA)
 
 (PDR7490)

Limit the maximum number of bytes the function SocketGetMessage can receive. This protects the attack vector of applications using the SocketGetMessage()/SocketPutMessage() protocol exposed to the internet.
 (xpprt1.dll)
 (W22HSB)

Correct the documentation on _conToOemCp(); the second parameter is an Ansi string, and the third parameter is the length of the Ansi string.
 (*.chm)
 (W22HSD)

Ensure the "add existing file" dialog is opened with the project directory set as the current directory
 (xppworkbench.exe)
 (W22HSJ)
 
 (PDR7495)

Ensure special characters such as Ampersands and Apostrophs are displayed correctly in asset descriptions.

 (xwbassets.dll)
 (W22HSK)

Document the maximum message size which can be received by the function SocketGetMessage().
 (xpprt1.dll)
 (W22HSP)

Ensure the GraBackground() function correctly erases the background if the Xbase Part uses a visual style with a partially transparent background.
 (xppui1.dll)
 (W22HST)
 
 (PDR7498)

Ensure the input focus remains in the "Messages" window of the Workbench after executing the "View source" (SHIFT-ENTER) command.
 (xppworkbench.exe)
 (W22HSU)

Ensure that the STRUCTURE buffer is always unlocked before calling an API function in EXTERN commands or DllExecuteCall().
 (xpprt1.dll)
 (W22HSW)
 
 (PDR7504)

Create a proper link request for assets with a dot in their name and which are referenced using the DEPENDS_ON define.
 (pbuild.exe)
 (W22HSX)
 
 (PDR7501)

Ensure dependent targets cannot be dragged into the "Dependencies" node of a target included using INCLUDE_FROM=. Such targets are read-only.


 (xppworkbench.exe)
 (W21HNP)

---

#### Build 2.00.1575 (closed workitems)

##### Fixes/Changes
Ensure the Project Manager in the Xbase++ Workbench can correctly handle UNC paths
 (xppworkbench.exe)
 (W22HPP)
 
 (PDR6549)

Ensure that ISAM emulated work areas preserve alias name and alias casing in SQL statements sent to server.
 (pgdbe.dll)
 (W22HQ1)
 
 (PDR7445)

Correct the commandline used by the Workbench for starting tools such as the activation tool (asac.exe). Ensure no error 193 occurs when opening the license manager.
 (xppworkbench.exe)
 (W22HQ2)
 
 (PDR7483)

Streamline ProjectBuilder output to ensure consistent file name and file type notation.
 (pbuild.exe)
 (W22HQB)

Fix the IDSC runtime error in SmtpClient:isConnected() before the method :connect() or after the method :disconnect() was called.
 (asinet10.dll)
 (W22HQR)
 
 (PDR7480)

Extend error handling to properly raise a runtime error "result-set out of memory" if the PostgreSQL client memory is exhausted due to large blobs. Also provide an ILX article which shows how to deal with this kind of situation.
 (pgdbe.dll)
 (W22HQX)

Create article regarding BLOBs and PostgreSQL ISAM emulation performance and how optimize.
See https://ilx.alaska-software.com/index.php?ams/using-large-blobs-with-the-postgresql-server.17/
 (ilx)
 (W22HQY)

Fix issue in Xbase++ Workbench where files with absolute path are grouped incorrectly.
 (xppworkbench.exe)
 (W22HR1)
 
 (PDR7308)

Ensure that a "Double click" on search result does correctly navigate between targets.
 (xppworkbench.exe)
 (W22HR2)
 
 (PDR7287)

Prevent files residing in a parent directory of a target from being visualized under a ".." folder node if grouping is enabled in Project Manager. Instead, display such files using their relative path.
 (xppworkbench.exe)
 (W22HRF)

Ensure relative file names are being used in the "Callstack" window of the debugger.
 (xppworkbench.exe)
 (W22HRG)

Analyze and fix issue where Fields have values after appending a record to ISAM table. See the following ILX article for scenarios which may lead to that situation.
https://ilx.alaska-software.com/index.php?ams/reccount-and-recno-integrity-testing-of-your-isam-emulating-postgresql-tables.70/
 (pgdbe.dll)
 (W22HRJ)
 
 (PDR7476)

Ensure the paths of the source files in a project do not become invalid if a target directory does not exist
 (xppworkbench.exe)
 (W22HRW)
 
 (PDR7256)

Extend unit test to re-configure PostgreSQL ISAM emulation to reduce memory requirements when dealing with large blob workloads while skipping over hundreds of thousands of records.


 (pgdbe.dll)
 (W21HH2)
 
 (PDR7351)

---

#### Build 2.00.1559 (closed workitems)

##### New features
Document the new method HttpClient():setOption()
 (*.chm)
 (W22HN4)

Implement the method HttpClient:setCertificateFromFile().
 (xpprt2.dll)
 (W22HP4)

Implement the method HttpEndpoint():setCertificateFromFile().
 (xpprt2.dll)
 (W22HP7)

Add an asset with support for the MQTT protocol. Implement a class for connecting to and interacting with an MQTT broker using the widely-used Mosquitto library.
 (assets)
 (W22HPA)

Document the method HttpClient:setCertificateFromFile().
 (*.chm)
 (W22HQG)

Document the method HttpEndpoint:setCertificateFromFile().
 (*.chm)
 (W22HQH)

Ensure the function IsCertificateAvailable() checks for a server and or client certificate according a prefix "server:" or "client:" in the subject name.

see unit-test of rtla/ipc

 (xpprt1.dll)
 (W22HQL)

Document the "client:" and "server:" subject prefixes of the functions CertificateSelect() and IsCertificateAvailable().
 (xpprt1.dll)
 (W22HQN)

##### Fixes/Changes
Ensure a target is properly referenced via the INCLUDE_FROM definition if the target contains a path component and is renamed.
 (pbuild.exe)
 (W21HK9)
 
 (PDR7474)

For consistency reasons ensure the command line invocation of tools such as xppfilt, aimplib from pbuild is not shown in the Xbase++ Workbench message window.
 (xppworkbench.exe)
 (W21HNN)

Correct the handling of font compound names in the checked listbox asset.
 (assets)
 (W21HNR)
 
 (PDR7459)

Ensure no diagnostic output is written to the current console by AdsSqlStatement:execute().
 (adsdbe.dll)
 (W22HN2)
 
 (PDR7464)

The function Set() raises a runtime error when wrong parameter types or values are passed. Remove the misleading sentence from the documentation which states the opposite.
 (*.chm)
 (W22HN7)

Ensure the product key (pkey) and activation key (akey) values are removed from product.config if the product SKU is different at installation.
 (xwbassochlp20.dll)
 (W22HN9)

Clarify the short description of method HttpClient():setCertificate(): Binds a client certificate from the Windows Certificate Store. Also correct the return type in the syntax section.
 (*.chm)
 (W22HNT)

Clarify the short description of method HttpEndpoint():setCertificate(): Binds a client certificate from the Windows Certificate Store.
 (*.chm)
 (W22HNU)

Add the return value to the syntax section of the function IsCertificateAvailable()
 (*.chm)
 (W22HNY)

Ensure selecting entry in "Runtime Error Callstack" window displays the corresponding source code even if the source is located in another target.

 (xppworkbench.exe)
 (W22HPB)
 
 (PDR7466)

Analyze and fix the issue with application hangups if high frequency http requests are executed with instances of the class HttpClient().
 (xpprt1.dll)
 (W22HPL)
 
 (PDR7472)

Ensure the function QP2Bin() ignores wrong input gracefully when the equal character "=" is not followed by 2 digits.
 (xpprt1.dll)
 (W22HPS)
 
 (PDR7473)

Ensure the class MimeContent properly manages header values if the value is spread over more than one line via the "Parameter Value Continuation" mechanism according RFC 2231
 (asinet10.dll)
 (W22HPT)
 
 (PDR7460)

Ensure that casing of Fieldlist names is used in Dataobject member name casing. For example:
SCATTER FIELDS LastName,ID NAME oData leads to members such as ":ID" and ":LastName"

 (xppsys.dll)
 (W22HPX)

Ensure meta files recorded using the XbpFileDevice class can be played back correctly regardless of the computer's desktop scale setting.
 (xppui1dll)
 (W22HQC)
 
 (PDR7051)

Ensure the AlertBox.exe example uses auto-sized icons to prevent fuzzyness
 (samples)
 (W22HQD)
 
 (PDR7477)

Ensure the GraArc() function draws arcs with a sweep angle less than two degrees
 (xppui1.dll)
 (W22HQF)
 
 (PDR7461)

Fix issue with SqlBrowse example where database create fails.
 (samples)
 (W22HQJ)
 
 (PDR7453)

Ensure a mime header value that contains more than one encoded word is properly decoded.
 (asinet10.dll)
 (W21HBT)
 
 (PDR7463)

---

#### Build 2.00.1520 (closed workitems)

##### New features
Implement full-text search for WebDoc based on elasticlunr.js
 (webdoc)
 (W21HJP)

Extend Xbase++ WebDocEmitter to create the JSON source for the elasticlunr full-text search index generation. Automate deployment of the resulting webdoc_index.json
 (webdocemitter.exe)
 (W21HJY)

##### Fixes/Changes
Ensure .ch files located in project sub-directories can be opened via a double-click in the Xbase++ Workbench Project Manager

 (xppworkbench.exe)
 (W21HHS)
 
 (PDR7414)

Analyze and fix the issue that reading or writing ACCESS ASSIGN CLASS METHODs result in loss of memory.
 (xpprt1.dll)
 (W21HHU)
 
 (PDR7432)

Ensure the function LoadFromUrl() is deprecated and HttpClient() is used in sample code.
 (xpprt2.dll)
 (W21HJ7)

Ensure included files can be opened with a double-click in Project Manager even if they have a non-standard extension
 (xppworkbench.exe)
 (W21HJA)
 
 (PDR6974)

Analyze and fix issue with deadlock when adding member to data object from another thread
 (xpprt1.dll)
 (W21HJC)
 
 (PDR7373)

Ensure the Workbench respects INCLUDE= directives in the .xpj file when opening .ch files
 (xppworkbench.exe)
 (W21HJF)
 
 (PDR6579)

Prevent opening of binaries listed under "Dependencies" when double-clicking the corresponding node in Project Manager
 (xppworkbench.exe)
 (W21HJG)

Correct typos in examples for configuring FOXDBE_LOCKMODE in the documentation on DbeInfo()

 (*.chm)
 (W21HJH)

Correct runtime errors caused by Watch expressions after terminating an application process in the Xbase++ Workbench debugger
 (xppdapi.dll)
 (W21HJK)
 
 (PDR7444)

Extend the resource compiler (arc.exe) to support Windows .bmp files which contain profile information
 (arc.exe)
 (W21HJU)
 
 (PDR7446)

Ensure :setMessage() does not perform automatic conversion of encodings after :setCharset() with an empty string as parameter was called.
 (asinet10.dll)
 (W21HKH)
 
 (PDR7411)

Resolve the issue where pbuild fails to handle cyclic dependencies between targets of a project.
 (pbuild.exe)
 (W21HG3)

---

#### Build 2.00.1503 (closed workitems)

##### New features
Implement and document the method HttpMessagePart:saveContent( cTargetFilename )
 (rt2)
 (W21HGL)

Document the new 'as' attribute for the .upsize configuration file. By using as="newname", an existing dbf table can be renamed in the upsize process. This is specifically useful in situations where tables 
have localized names.
 (dbfupsize.dll)
 (W21HJB)

##### Fixes/Changes
Ensure CtoD() converts four digit year input data even so the date format string (SET DATEFORMAT) has the year set with two digits ("yy").
 (xpprt1dll)
 (W21HGY)
 
 (PDR7440)

Review PDR about "DbAppend() may fail after application crash" due to inconsistent PostgreSQL sequence processing and write an article for ILX about how to fix it.

 (pgdbe.dll)
 (W21HH1)
 
 (PDR7374)

Identify issue with "DbSeek() may not find keys in upsized index with UDF" when using the PostgreSQL ISAM emulation. Fix the issue and add unit-tests to the regression suite.
 (pgdbe.dll)
 (W21HH3)
 
 (PDR7282)

Review PDR and provide solution to deal with ISAM table names which are invalid SQL table names.
For details see PDR 7271
 (pgdbe.dll)
 (W21HH4)
 
 (PDR7271)

Fix upsizing tool runtime error with partial identical table names. See PDR 7241 for more details.
 (dbfupsize.dll)
 (W21HH7)
 
 (PDR7241)

Ensure oMimeMessage:getFileName() properly returns the entire filename in situations where the filename value is Base64 encoded into multiple parts.

 (asinet10.dll)
 (W21HH9)
 
 (PDR7437)

Investigate and resolve performance degradation of DbAppend/DbCommit() operations in ISAM emulating tables with multiple millions of records.
 (pgdbe.dll)
 (W21HHP)
 
 (PDR7371)

Ensure AppDesktop():currentSize() returns the correct dimensions after the screen is rotated
 (xppui1.dll)
 (W21HHQ)
 
 (PDR7393)

Ensure .ch files included in .prg files located in sub-directories are shown in Project Manager under "Includes"
 (xppworkbench.exe)
 (W21HHR)
 
 (PDR7430)

Ensure oMimeMessage:getFileName() properly returns the filename when the mail data has the name value folded to the next line.

 (asinet10.dll)
 (W21HHT)
 
 (PDR7318)

Ensure that alias names in filter expressions are properly processed by the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W21HHY)
 
 (PDR7425)

Ensure destination address headers have the mail addresses comma-seperated. This affects the headers "to", "cc" and "bcc".
 (asinet10.dll)
 (W21HGJ)
 
 (PDR7434)

---

#### Build 2.00.1487 (closed workitems)

##### New features
Add entries to display an asset's readme and license file to the asset's context menu.
 (xppworkbench.exe)
 (W21HC2)

Implement the method HttpMessagePart:getPart( nOrdinal | cName ). The method returns the part specified by the numeric ordinal position, or the part that matches the name attribute of the "Content-Disposition" http header.
 (rt2)
 (W21HC4)

Document the cName parameter of method HttpMessagePart:getParts( cName )
 (*.chm)
 (W21HD7)

Document the method HttpMessagePart:getPart( cName | nOrdinal )
 (*.chm)
 (W21HDK)

Implement and Document the method HttpMessagePart:getPartCount()
 (*.chm)
 (W21HF4)

Document changed behavior of :sendAsync(). Large content is kept in a temporary file and no longer available after :disconnect() was called. Accessing content after :disconnect() was called raises a runtime error.
 (rt2)
 (W21HF9)

##### Fixes/Changes
Ensure Transform() respects the application's SET CHARSET setting properly when transforming numbers using system-defined separator characters.
 (xpprt1.dll)
 (W20GWR)
 
 (PDR7349)

Add a generic example to the STRUCTURE command documentation that does not depend on PM linking/GUI mode.
 (*.chm)
 (W21G2P)

Ensure a highlighted find result is unhighlighted in the editor when a key is pressed, the cursor is moved or a mouse button is clicked.
 (xppworkbench.exe)
 (W21HC3)
 
 (PDR7423)

Ensure the methods oMimeMessage:getParts() and :getPart() properly return the parts when the content stems from a http response.
 (xpprt2.dll)
 (W21HC7)

Correct Middleware Explorer so that it exits gracefully in case it cannot access its Registry store. Add new parameter /user to force current-user registry usage instead of default local-machine registry.
 (midex)
 (W21HCQ)
 
 (PDR7392)

Synchronize the 2d-barcode asset example with the readme.md file.
 (assets)
 (W21HCS)

Ensure the nodes for dependencies and header files are displayed before other dot-prefixed folder nodes in Project Manager in the german product version.
 (xppworkbench.exe)
 (W21HDB)

Create a new version of the checked listbox asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDP)

Create a new version of the image listbox asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDQ)

Create a new version of the panel container asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDR)

Fix issue with initial data set of scope, which may not be correct in the PostgreSQL ISAM emulation.

 (pgdbe.dll)
 (W21HFG)
 
 (PDR7416)

Fix issue in the PostgreSQL ISAM emulation where DbSetRelation() record position in child area is incorrect.
 (pgdbe.dll)
 (W21HFJ)
 
 (PDR7274)

Analyze and fix issue in the PostgreSQL ISAM emulation where skipping multiple records sets EOF flag wrongly.
 (pgdbe.dll)
 (W21HFN)
 
 (PDR7169)

Analyze and fix issue where append operation fails with ISAM table, error 8999 in the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W21HFP)
 
 (PDR7119)

Fix issue and add unit test for PDR 7204, RecNo() changes when deleting with SET DELETED ON in the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W21HGA)
 
 (PDR7204)

For the PostgreSQL ISAM emulation, fix lock required error after append with active filter which is filtering appended record.
 (pgdbe.dll)
 (W21HGB)
 
 (PDR7197)

Fix issue where a scope is not updated after an insert operation in the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W21HGC)
 
 (PDR7173)

Ensure that DllCall() as well as DllPrepareCall() raise an error XPP_ERR_MODULE_LOAD ("DLL couldn't be loaded") if the DLL was not found or could not be loaded.
 (xpprt1.dll)
 (W21HGD)
 
 (PDR7431)

Fix filtering in seek operations and add unit tests for PostgreSQL ISAM emulation.

 (pgdbe.dll)
 (W21HGF)
 
 (PDR7170)

Ensure that a append blank in the PostgreSQL ISAM emulation does maintain states/values properly.

 (pgdbe.dll)
 (W21HGG)
 
 (PDR7160)

Identify and fix issue why partial scopes may result in incorrect datasets in the PostgreSQL ISAM emulation.


 (pgdbe.dll)
 (W21HGH)
 
 (PDR7159)

Clarify the parameter cAttribute of the function File()

 (xpprt1.dll)
 (W20GH7)

---

#### Build 2.00.1477 (closed workitems)

##### New features
Add a generic example to the STRUCTURE docs. which doesn't depend on PM linking mode.
 (*.chm)
 (W21G2P)

Add entries for display an asset's readme and license file to the context menu opened when right-clicking an asset under "Dependencies"

Intern:
TODO:ensure license is shown in xwb
 - view via Asset Manager (always top-level license/readme)
 - view via context menu (license/readme version installed in project)

 (xppworkbench.exe)
 (W21HC2)

Implement the method HttpMessagePart:getPart( nOrdinal | cName ). The method returns the Part specified by the numeric ordinal position or the part that matches the name attribute of the Content-Disposition header.
 (rt2)
 (W21HC4)

Ensure the methods oMimeMessage:getParts() and :getPart() propery return the parts when the content stems from a http response.
 (xpprt2.dll)
 (W21HC7)

Synchronize the 2d-barcode example code with the readme.md file.

Intern:
AH Modified file
2d-barcode\source\readme.md
 (assets)
 (W21HCS)

Ensure the current asset stays selected in the asset list when adding an asset to a target

Intern: W20GBS fixed this?
- TAPI asset removal in asset manager ,leads to navigation to top #1 position in list view
- $TW: Cannot reproduce; TAPI stays selected in asset manager after remove?

 (xppworkbench.exe)
 (W21HCU)

Ensure the nodes for dependencies and header files are displayed before other dot-prefixed folder nodes in Project Manager in the product German version.
 (xppworkbench.exe)
 (W21HDB)

Create a new version of the checked listbox asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDP)

Create a new version of the image listbox asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDQ)

Create a new version of the panel container asset with streamlined usage of the WinSDK defines
 (assets)
 (W21HDR)

Clarify the parameter cAttribute of the function File()

Internal: file function and second parameter behaviour compared to Clipper.

 (xpprt1.dll)
 (W20GH7)

##### Fixes/Changes
Ensure Transform() respects the application's SET CHARSET setting when transforming numbers using system-defined separator characters.

TODO:
- fix defect see PDR, only.
 - AH PDR sample fails with build 1468. Thousend seperator is Chr( 146 ) which differs from the literal string ( Chr( 39 ) )
- unit-test in rtla\dcn
 - AH OK

 (xpprt1.dll)
 (W20GWR)
 
 (PDR7349)

Ensure a find result highlighted find result is unhighlighted in the editor when a key is pressed, the cursor is moved or a mouse button is clicked.
 (xppworkbench.exe)
 (W21HC3)
 
 (PDR7423)

Correct Middleware Explorer so that it exits gracefully in case it cannot access its Registry store

Intern:
 - add an error message telling user that the program can't access its settings and to try /user option
 - add a /user option which tells Midex to use the HEY_CURRENT_USER hive instead of HKEY_LOCAL_MACHINE
 (midex)
 (W21HCQ)
 
 (PDR7392)

Fix issue with initial data set of scope is not correct.
TODO:
- see PgIsamScope:testInitialRecordPosSetScope()

 (pgdbe.dll)
 (W21HFG)
 
 (PDR7416)

DbSetRelation(): record ptr. pos. in child area incorrect

Intern:
see PDR regression test
 (pgdbe.dll)
 (W21HFJ)
 
 (PDR7274)

Analysze and fix issue with "Skip multiple records sets eof flag wrongly"

Intern:
see PDR regression test
 (pgdbe.dll)
 (W21HFN)
 
 (PDR7169)

Analyze and fix issue with "Append operation fails with ISAM table, error 8999"

Intern:
- Check test case testFixSequence in verify fixies 
- Review the review of ILX article from AH: 
https://ilx.alaska-software.com/index.php?ams/repairing-the-postgresql-sequence-used-for-append-blank-dbappend-operations.23/
- Check: error message generated by sample, previously there was no error message hence root cause was uncelar.

 (pgdbe.dll)
 (W21HFP)
 
 (PDR7119)

---

#### Build 2.00.1461 (closed workitems)

##### New features
Ensure that WebDoc becomes a part of the regular release process and gets published with each new monthly update. See http://doc.alaska-software.com
 (webdoc)
 (W21HAB)

Implement an asset to encode QR-Code and Datamatrix.
 (assets)
 (W21HBA)

Extend the functions DToC() and CToD() with a second parameter to specify the date format used in the conversion.

 (xpprt1.dll)
 (W21HBD)

Extend the parameter list of HttpClient:wait() with a parameter nTimeOut.
 (xpprt2.dll)
 (W21HBK)

Document the 2nd parameter of DToC() and CToD().
 (xpprt1.dll)
 (W21HBP)

Document the new optional parameter nTimeOut of the method HttpClient:wait()
 (doc)
 (W21HBX)

##### Fixes/Changes
Ensure pasting text from the clipboard as well as typing keys overwrites find results highlighted via the "Find" or "Find in files" dialog.
 (xppworkbench.exe)
 (W21GXG)
 
 (PDR7357)

Limit the length of the list of most recently used search terms in the Find and Find in Files dialog.
 (xppworkbench.exe)
 (W21HA9)

Resolve the broken link from the DE product chm help welcome page to the list of changes.

 (chm)
 (W21HAK)
 
 (PDR7415)

Ensure the OAuth2 asset does reuse the refresh token if a new refresh token is not provided with a refresh request. Increment the asset version to 1.2.


 (assets)
 (W21HAL)

Avoid unneccessary instance initialization when subclassing from AutomationObject or ActiveXObject.
 (ascom10.dll)
 (W21HAN)
 
 (PDR7404)

Ensure the class MimeMessage() does handle timezones properly in the date header, which is in date/time format.
 (asinet10.dll)
 (W21HAS)
 
 (PDR7410)

Raise a runtime error if the full qualified path name of one of the files or folders to be removed exceeds 260 characters with the RemoveDir() function.
 (xpprt1.dll)
 (W21HAT)
 
 (PDR7391)

Fix issue where the first TAPI line is not returned by oTAPIClient:getLines().
 (assets)
 (W21HB1)
 
 (PDR7419)

Correct recurring access violations when closing a DB query window which was repositioned (docked) in the Xbase++ Workbench.
 (xppworkbench.exe)
 (W21HBG)
 
 (PDR7418)

In the class description of MimeMessage() clarify usage of the methods :getHeader() and :setHeader() for accessing recipient ("To"), carbon copy ("Cc") and blind copy ("Bcc") recipients.
 (chm)
 (W21HBH)

Ensure the build tools started by the ProjectBuilder pbuild.exe get assigned to a single randomly selected processor.
 (alink.exe)
 (W21HBL)
 
 (PDR7417)

Extend the tracing output of the TAPI asset to allow easier analysis in case of problems with infrastructures at end user deployments.
 (assets)
 (W21HBN)

Correct the typo in the "File Info" section in the docs on Bin2Mem(), Str2Mem() and Mem2Str(), ; the corresponding library is xpprt2.lib
 (doc)
 (W21HBQ)

Ensure child elements in XbpDialog objects using the Layout Manager class are positioned correctly when 
using the "Show Desktop" command (Windows Key + D)
 (xppui1.dll)
 (W21HBW)
 
 (PDR7412)

Ensure an implicit restore by dragging the title bar of a maximized XbpDialog object is correctly reflected
by the :getFrameState() method
 (xppui1.dll)
 (W21HBY)
 
 (PDR7409)

Review usage guidelines for the Impersonation asset regarding printing and similar operations


 (assets)
 (W21G9R)

---

#### Build 2.00.1440 (closed workitems)

##### New features
Extend the XbpDialog methods :setFrameState(), :getFrameState() to support full-screen mode as well as kiosk mode.
 (xppui1dll)
 (W20GWK)

Add customized prism syntax highlighter to the Xbase++ WebDoc code examples and ensure that the resulting Xbase++ WebDoc is properly rendered.
 (webdoc)
 (W21G19)

Ensure that compiler, linker and other build tools set the CPU affinity mask to allow the process to run on all CPUs available.
 (alink.exe)
 (W21G77)

At ProjectBuilder (pbuild.exe) startup randomly set the CPU affinity mask to bind the process to one of the available CPUs. This allows better workload distribution in a build server environment. Verbose /v shows used CPU.
 (pbuild.exe)
 (W21G79)

Document dialog behavior regarding full-screen and kiosk mode, explain the difference of the modes as well as use-cases. Add a table of Windows shortcuts which are now disabled in kiosk mode.
 (*.chm)
 (W21G7N)

Add feedback form to WebDoc to enable readers to post change requests or comments which are sent directly to the ticket system of support.
 (webdoc)
 (W21G7P)

Ensure that WebDoc becomes a part of the regular release process and gets published with each new monthly update. See http://doc.alaska-software.com
 (webdoc)
 (W21HAB)

Automatically disable system shortcut keys such as ALT+TAB when in kiosk mode. Ensure the shortcut is enabled at application shutdown or application abort/fatal.
 (xppui1.dll)
 (W20GWH)

##### Fixes/Changes
Add clarification to Bin2Mem() documentation regarding handling of NULL-termination.
 (*.chm)
 (W21G2Q)

Ensure the method :getPhysicalScreenFromWindow() either returns a valid physical screen object, or the value NIL.
 (xppsys.dll)
 (W21G4G)
 
 (PDR7399)

Correct the data type documented for DacSession:setProperty(PGDIC_TRACE_COMMUNICATION) of the PostgreSQL DatabaseEngine. A character string must be passed for this setting.
 (*.chm)
 (W21G4R)

Correct the documentation for the #page directive to properly reflect the app's log file as the destination for :trace() output
 (*.chm)
 (W21G71)

Ensure the encoded filename of an email attachment is properly decoded
 (asinet10.dll)
 (W21G7J)
 
 (PDR7403)

Correct documentation of the aPresParam parameter to XbpRtf:new()
 (*.chm)
 (W21G9L)

Ensure structure SystemTime declared by the assets tapi and swissbit-tse have a unique name. Update the assets accordingly and increase the asset minor version.
 (assets)
 (W21G9Q)
 
 (PDR7406)

Ensure ProjectBuilder removes temporary files also in case of an internal error.
 (pbuild.exe)
 (W21G9T)

Ensure the group link to a group is not broken for functions from the XbToolsIII and C-API books.
 (webdocemitter.exe)
 (W21GYP)

---

#### Build 2.00.1425 (closed workitems)

##### New features
Document the new behavior of the class HttpEndpoint to automatically select a free port from the dynamic port range when port zero is used. This affects the method :new().
 (*.chm)
 (W21G3C)

Add support for displaying update notes to the Update Manager of the Xbase++ Workbench. Also change the UI so that the version number is shown in addition to the build number.
 (xppworkbench.exe)
 (W21G3D)

Remove the list of closed PDRs from the documentation.
 (*.chm)
 (W21G3U)

Ensure that all unit-tests pass against the latest PostgreSQL server version (13.2 ) using the updated LibPQ client dll.
 (pgdbe.dll)
 (W21G7C)

Update LibPQ client dll of the PostgreSQL DatabaseEngine (pgdbe.dll) to version 13 and adapt product packaging as well as the runtime directory of the Xbase++ installation.
 (pgdbe.dll)
 (W21G7D)

##### Fixes/Changes
Verify behavior of SocketBind() when port 0 is passed.
 (xpprt1.dll)
 (W21G2W)

Ensure and validate PostgreSQL SCRAM authentication using the PGDBE.
 (pgdbe.dll)
 (W21G2Y)
 
 (PDR7375)

Clarify the documentation of SocketBind() and SocketCreate() if port 0 is passed.
 (xpprt1.dll)
 (W21G3A)

Resolve preprocessor error "L0029: PCLEX input buffer overflowed" which may happen with ambiguous match markers with large input data.
 (xpppp.dll)
 (W21G3H)
 
 (PDR7398)

Correct the example code in the documentation on DacSession:setProperty() for the PGDBE so that is uses the correct define values.

 (*.chm)
 (W21G3J)

Correct phrasing in the description of the return value of DacSession:isConnected() so that it is more precise.

 (*.chm)
 (W21G3K)

Improve the documentation example for the PGDIC_CONNECTION_RESET session property of the PostgreSQL DatabaseEngine.
 (*.chm)
 (W21G3Q)

Ensure all commandline tools print the logo with the proper year and have set the version resource accordingly.
 (makefile)
 (W21G3W)

Ensure the functions Var2XML(), XML2Var() and XMLSimpleParser() are included in the Xbase++ help file.
 (*.chm)
 (W21G41)

Ensure the functions SocketFD_Set(), SocketFD_Clr() and SocketFD_IsSet() do not fail with a runtime error when the parameter nSocket is NIL.
 (xpprt1.dll)
 (W21G47)
 
 (PDR6687)

Ensure the documentation of the function Version() refers about 4 digit build numbers.
 (*.chm)
 (W21G4L)

Clarify documentation on :setProperty(PGDIC_CONNECTION_RESET); a parameter must be passed for resetting a connection
 (*.chm)
 (W21G4N)
 
 (PDR7401)

Ensure proper runtime initialization for threads which are not created by the Xbase++ runtime. This is required for asynchronous operations with some ActiveX components.
 (xpprt1.dll)
 (W21G4S)
 
 (PDR7206)

Ensure STATIC support for EXTERN command.
 (extern.ch)
 (W21G4T)
 
 (PDR7102)

Ensure that a HttpEndpoint bound to any interface ("*") supports connections via localhost. Of course, "localhost" is still valid to bind an endpoint to localhost interface only.
 (extern.ch)
 (W21G4U)
 
 (PDR7044)

Ensure the function Bin2Base64() does not feed CRLF characters into the encoded character string.
 (xpprt1.dll)
 (W21G4W)
 
 (PDR7023)

Make sure that after calling the method oHttpRequest:setContentCharset( "utf8"), the content-type header with charset=utf8 is transmitted with the request.
 (xpprt2.dll)
 (W21G4Y)
 
 (PDR6999)

Add regression test and fix for DbGoBottom() runtime error with PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W21G7A)
 
 (PDR6891)

Add a description about how to fix an out of sync. record numbering in a ISAM emulating PostgreSQL table to PDR 7119.
 (pgdbe.dll)
 (W21G7B)
 
 (PDR7119)

Validate the updated LibPQ client dll of PGDBE and ensure that a proper runtime error instead of an internal protocol error ("lost sync" error message) is generated under heavy workloads.
 (pgdbe.dll)
 (W21GXX)
 
 (PDR7351)

Ensure the IPADDR_PORT value is in host byte order. This applies to aInetAddr values of SocketSendTo(), SocketRecvFrom(), SocketGetPeerName() and SocketGetSockName().

 (xpprt1.dll)
 (W21G27)
 
 (PDR7397)

---

#### Build 2.00.1400 (closed workitems)

##### Fixes/Changes
Ensure the Xbase++ pre-processor can handle literal arrays of multiple kilobyte in code.
 (xpppp.dlll)
 (W21G22)
 
 (PDR7394)

---

#### Build 2.00.1392 (closed workitems)

##### New features
Document the type DLL_TYPE_BOOL32/DLL_TYPE_BOOL8 for DllPrepareCall.
 (*.chm)
 (W21G14)

Extend DllPrepareCall() and DllExecuteCall() to support the datatype BOOL8.
 (xpprt1.dll)
 (W21G17)

Document the new function Mem2Str().
 (*.chm)
 (W21G1A)

Document the new function Bin2Mem().
 (*.chm)
 (W21G1B)

Extend the code grant configuration interface of the OAuth2 asset to allow setting of the html content sent to the Browser after authorization.
 (assets)
 (W21G1J)

Document STRUCTURE-support in the EXTERN command.
 (*.chm)
 (W21G1N)

Extend the Swissbit TSE API wrapper with respect to the latest Swissbit SDK.

 (assets)
 (W21G1P)

Update the swissbit readme for Swissbit version 5.7.5
 (assets)
 (W21G1Q)

Document STRUCTURE-support in the DllPrepareCall() function.
 (*.chm)
 (W21G1R)

Extend the STRUCTURE statement with a 32 Bit and 8 Bit boolean type. Adapt the unit-tests accordingly.


 (dll.ch)
 (W21G1U)

Document syntax to instantiate STRUCTURE instances as LOCAL variables.
 (*.chm)
 (W21G1W)

Implement the statement LOCAL name AS STRUCTURE structure | union.
 (struct.ch)
 (W21GYD)

Implement the STRUCTURE and UNION statement in the new header struct.ch
 (struct.ch)
 (W21GYT)

Document the STRUCTURE | UNION statement.
 (*.chm)
 (W21GYY)

Document the type BOOL and BOOL8 for the commands EXTERN and STRUCTURE.

 (*.chm)
 (W21G13)

##### Fixes/Changes
Extend the HtmlFileProcessor list of known file extensions by .ico and .map.

 (cxpcore.dll)
 (W21G1F)

Adapt OAuth2 asset example to use the web browser instead of the ActiveX HtmlViewer component.
 (assets)
 (W21G1K)
 
 (PDR7388)

Extend DllPrepareCall with the logical parameter type.
 (xpprt1.dll)
 (W21G1X)

Declare boolean structure members in the SecSigner asset AS BOOL.
 (assets)
 (W21G1Y)

Update the Release History of the Tapi-Client asset.
 (xpprt2.ch)
 (W21G2C)

Resolve the memory leak when sources are compiled with the /profile option.
 (xppprof.dll)
 (W21GX2)
 
 (PDR7369)

Correct the specifier for asynchronous callback in the documentation on EXTERN. It's ACALLBACK not CALLBACKA. Likewise, the corresponding value type specifier for DllPrepareCall() is DLL_TYPE_ACALLBACK.
 (*.chm)
 (W21GX4)

Review documentation on RunRexx() for Windows.
 (*.chm)
 (W21GX7)

Extend the EXTERN statement to support a logical return type.
 (extern.ch)
 (W21GY1)
 
 (PDR7385)

Remove DEFINE STRUCTURE statement from the asset code and adapt the code to the new STRUCTURE statement.
 (assets)
 (W21GY3)

Remove DEFINE STRUCTURE statement from the TAPI asset code and adapt the code to the new STRUCTURE statement.
 (assets)
 (W21GY7)

Move the command EXTERN to new header extern.ch
 (extern.ch)
 (W21GYN)

Ensure ProjectBuilder raises an error in single target mode when target does not exist.
 (pbuild.exe)
 (W21GYQ)
 
 (PDR7379)

Fix runtime error of ProjectBuilder when DEPENDS_ON of a Web target is processed.
 (pbuild.exe)
 (W21GYR)
 
 (PDR7380)

Ensure a dedicated error is raised when a thread cannot be created due to system resources.
 (xpprt1.dll)
 (W21GYX)
 
 (PDR7384)

---

#### Build 2.00.1360 (closed workitems)

##### New features
Document the new method XbpPrinter:setDefault() for setting the system's default printer
 (*.chm)
 (W20GWF)

Make :list() method a class instead of an instance method in the XbpPrinter class. This way, the system printers can be listed w/o instantiating a XbpPrinter object.

 (xppui1.dll)
 (W20GWL)

Ensure the Xbase++ desktop samples utilize the class method XbpPrinter():list() where applicable.
 (samples)
 (W21GXQ)

Clarify the OrdDestroy() documentation regarding the concrete index file (bag) / index (tag) related behavior with compound indexes.
 (chm)
 (W21GXS)

Add a method :setDefault() to the XbpPrinter class for setting the system's default printer
 (xppui1.dll)
 (W20GWD)

##### Fixes/Changes
Ensure activation tool asac.exe correctly activates installations if non-latin characters are contained in the user name.
 (asac.exe)
 (W20GWS)
 
 (PDR7350)

Ensure the command GATHER NAME IN locks the record in the indicated workarea.
 (xppsys.dll)
 (W21GW2)
 
 (PDR7355)

Ensure the ProjectBuilder creates the tmp folder if it does not exist.
 (pbuild.exe)
 (W21GXH)
 
 (PDR7358)

Correct the example in the GetObject() documentation where Excel is mentioned although Word is being used.
 (*.chm)
 (W21GXJ)

Ensure Win32 structures in VirtualScreen und PhysicalScreen implementation don't collide with other pre-existing classes.
 (xppsys.dll)
 (W21GXL)

Clarify error message of OrdDestroy() if a master tag was tried to be removed before all other tags are removed from a bag. Ensure also that the tag name parameter is optional and this way allows the removal of an order w/o passing dedicated tag names.
 (pgdbe.dll)
 (W21GXR)
 
 (PDR7359)

Resolve issue where DbDestroy() creates a runtime error if no table is used in the current workarea.
 (pgdbe.dll)
 (W21GXT)
 
 (PDR7363)

Ensure that Table() function is case insensitive when testing for tables on SQL backends. Extend the documentation accordingly.
 (pgdbe.dll)
 (W21GXU)
 
 (PDR7367)

---

#### Build 2.00.1354 (closed workitems)

##### New features
Merge VirtualScreen and PhysicalScreen classes from WebUI branch into the head of 2.x and adapt them to work properly with Xbase Parts.
 (xppsys.dll)
 (W20GS3)

Extend the :setFrameState() and :getFrameState() methods of the XbpDialog class to support kiosk mode for POS and Digital Signage applications
 (xppui1.dll)
 (W20GS7)

Add a function GetWindowRestorePlacement() for determining the restored position and dimension of a window
 (xppdui.dll)
 (W20GS9)

Add a method :setHTML() for changing the HTML content of an XbpHMTLWindow object at runtime.
 (xppwui.dll)
 (W20GSX)

Extend the function SetLocale() to return the current codepage as a string according to the IANA character name definition. The define for SetLocale() is NLS_SANSICP.
 (xpprt1.dll)
 (W20GT7)

Document the constant NLS_SANSICP for the function SetLocale()
 (xpprt1.dll)
 (W20GT9)

Implement the :setCharset() method used to control the character set used by the Mime message. The specified charset is used as value of the Content-Type Mime header.
 (asinet10.dll)
 (W20GTH)

Ensure that email content is retrieved from a Mime message according to the current OEM/ANSI runtime setting. Also ensure that Mime messages with content type UTF-8 get converted automatically to or from OEM/ANSI.
 (asinet10.dll)
 (W20GTJ)

Document function GetWindowRestorePlacement()
 (xppdui.dll)
 (W20GTQ)

Document the new kiosk mode-support in the :setFrameState() and :getFrameState() methods of the XbpDialog class
 (xppui1.dll)
 (W20GTR)

Document the VirtualScreen class used to describe multi screen environments.
 (xppsys.dll)
 (W20GU7)

Document the PhysicalScreen class used to describe a single screen device.
 (xppsys.dll)
 (W20GU9)

Document the new method MimeContent:setCharset()
 (asinet10.dll)
 (W20GUA)

Implement and document the method MIMEContent:isConverting()

 (asinet10.dll)
 (W20GUJ)

Implement and document the define PGDBO_ISAM_SQL_INDEX DbInfo() setting to disable SQL index creation for ISAM emulating orders.
 (pgdbe.dll)
 (W20GUL)

Document new method :setHTML() for changing the HTML content of an XbpHMTLWindow object at runtime.
 (xppwui.dll)
 (W20GS2)

##### Fixes/Changes
Correct runtime errors when changing the HTML content of an XbpHTMLWindow from another thread.
 (xppwui.dll)
 (W20GSW)
 
 (PDR6888)

Document the parameter nLineLen of the function Bin2QP()
 (xpprt1.dll)
 (W20GT1)

Automatically add the machine's current charset as a Content-Type header to the Mime message.
 (asinet10.dll)
 (W20GTG)

Ensure the mail subject is properly send when the subject exceeds 78 characters and when the subject contains umlauts.
 (asinet10.dll)
 (W20GTL)
 
 (PDR7334)

Automatically encode a message quoted-printable when non-7Bit characters are contained.
 (asinet10.dll)
 (W20GUB)

Ensure the methods FtpClient:get() and FtpClient:getFile() do not fetch data from cache.
 (asinet10.dll)
 (W20GUS)
 
 (PDR7344)

---

#### Build 2.00.1334 (closed workitems)

##### New features
Extend the sample code of the chapter "Programmatic Reference - dbfupsize.dll" to demonstrate implementation of all IUpsizeLogger interfaces.



 (*.chm)
 (W20GPX)

Document the new settings of the PostgreSQL DatabaseEngine to control ISAM key-value fixing when ISAM emulating data is changed via SQL.
 (pgdbe.dll)
 (W20GSS)

##### Fixes/Changes
Adapt the session cookie as well as the locale cookies to have "SameSite=Lax" as default value to ensure consistent behavior with legacy and modern browsers regarding restricting cookies to a first-party or same site context.
 (cxpcore.dll)
 (W20GLR)

Remove black and white (1 bit) flavors in icons of waa1srv.exe, xppdbg.exe and xppfd.exe.
 (waa1.icoxppfd.icoxppdbg.ico)
 (W20GP4)

Ensure the debugger activates the correct source file when stepping after an asset had been installed.
 (xppworkbench.exe)
 (W20GP9)
 
 (PDR7333)

Investigate in and resolve the runtime error when calling the method HttpClient:send() on Windows XP SP3 machines.
 (xpprt2.dll)
 (W20GQ1)
 
 (PDR7327)

Fix the deadlock that may occur when two concurrent threads execute local Universal SQL Statements.
 (asrdbc10.dll)
 (W20GQ3)
 
 (PDR7335)

Resolve the issue that prevents the ProjectBuilder from returning a non-zero value after a compiler error occurred.
 (pbuild.exe)
 (W20GQB)
 
 (PDR7331)

Ensure the formatting of a folded subject line is preserved when the subject is set with MimeMessage:setSubject().
 (asinet10.dll)
 (W20GQN)
 
 (PDR7334)

Ensure a subject line passed via MimeMessage():setSubject() is properly folded when the length of the field exceeds 78 characters.
 (asinet10.dll)
 (W20GQP)
 
 (PDR7334)

Analyze and resolve issue with PostreSQL ISAM emulation where an FLock is not released after improper application shutdown.
 (pgdbe.dll)
 (W20GQQ)
 
 (PDR7266)

Analyze and resolve issues leading to memory increase in DbUseArea()/DbCloseArea() in ISAM mode.
 (pgdbe.dll)
 (W20GQR)
 
 (PDR7329)

Correct runtime error when updating Unicode text columns ("nchar" type) using MS SQL server.
 (odbcdbe.dll)
 (W20GRK)
 
 (PDR7336)

Investigate and resolve the issue where sometimes the first record is not reindexed correctly with the ISAM emulation.
 (pgdbe.dll)
 (W20GSF)
 
 (PDR7285)

Document effects of WiFi hardware (MAC) address randomization on the activation mechanism in a PDR.
 (pdr)
 (W20GSH)
 
 (PDR7338)

Rename method :setJobAmount() to :setJobCount() in the IUpsizeLogger interface as well as adapt documentation.
 (dbfupsize.dll)
 (W20GSP)

Add entry for Xbase++ build number to xppworkbench.log file.
 (xppworkbench.exe)
 (W20GSQ)

Make sure that the GATHER NAME command only unlocks the record that was previously locked.
 (xppsys.dll)
 (W20GSR)
 
 (PDR7339)

Investigate into and fix issue with PostgreSQL ISAM emulation where closing a workarea does not clean up all memory.
 (pgdbe.dll)
 (W20GST)
 
 (PDR7236)

Analyse and resolve issue where PostgreSQL Pass-Through SQL queries and commands consume memory handles.
 (pgdbe.dll)
 (W20GSU)
 
 (PDR6834)

Analyse and resolve issue with automatic ISAM emulation index key-value inconsistency check and repair.
See PGDBE_ISAM_ORD_CHECKANDFIX_KEYS and PGDBO_ISAM_CHECKANDFIX_KEYS.
 (pgdbe.dll)
 (W18DND)
 
 (PDR6623)

---

#### Build 2.00.1314 (closed workitems)

##### New features
Ensure that KeyPairGenerator() and RSACRypt() properly support PEM (public/private key files) created with other cryptographic platforms such as OpenSSL.
 (assets)
 (W20GP2)

Package the Asymmetric Encryption asset and add it to the list of available assets for Xbase++
 (assets)
 (W20GP3)

Implement the class RSACrypt that allows encryption and decryption using RSA public and private keys.
 (assets)
 (W20GPL)

Implement the class KeyPairGenerator() that supports creation of public/private key pairs. This implementation supports RSA keypairs with different bit lengths.

 (assets)
 (W20GPN)

##### Fixes/Changes
Adapt XmlSimpleParser() as well as XmlNode() to manage attributes on demand and not by default. This will speed up processing of XML documents w/o attributes.
 (xpprt2.dll)
 (W20GP1)

Correct the issue causing incorrect replacement text to be used with "Replace in Files" feature.
 (xppworkbench.exe)
 (W20GPK)
 
 (PDR7325)

Reimplement attribute management of XmlNode() class based on workload metrics and avoid dynamic attribute management while parsing. This will reduce overall memory handle footprint of an XmlNode() instance.
 (xpprt2.dll)
 (W20GPY)

Analyze the memory handle consumption of the XmlNode tree returned by the function XmlSimpleParser().
 (xpprt2.dll)
 (W20GN9)
 
 (PDR7323)

---

#### Build 2.00.1304 (closed workitems)

##### Fixes/Changes
Ensure no runtime error ("index out of bounds") occurs when pressing the UP or DOWN key while a debugger tool tip is being shown
 (xppworkbench.exe)
 (W20GKR)
 
 (PDR7316)

Ensure the Find and Find in Files functions work correctly with sources using OEM encoding.
 (xppworkbench.exe)
 (W20GL1)
 
 (PDR7317)

Ensure the Find and replace function works correctly with sources using OEM encoding.
 (xppworkbench.exe)
 (W20GL2)
 
 (PDR7317)

Ensure the find results created by the Find and Find and replace functions correctly display matches in sources using OEM encoding.
 (xppworkbench.exe)
 (W20GL3)
 
 (PDR7317)

Ensure expressions involving the alias operator, such as "mywa->firstname", are handled correctly when deriving values for the debugger tool tip.
 (xppworkbench.exe)
 (W20GNH)
 
 (PDR7319)

Ensure the debugger tool tip appears consistently when hovering the mouse over expressions at the beginning of a line.
 (xppworkbench.exe)
 (W20GNJ)
 
 (PDR7213)

Ensure the Swissbit TSE asset exports only required symbols to avoid conflicts with the XbToolsIII function FileTime(). Release new asset version. Customers shall update asset using Xbase++ Workbench for existing projects.
 (assets)
 (W20GNQ)

Ensure text is pasted correctly from the clipboard into UI elements such as the find/replace dialog when the Workbench editor is in OEM mode.
 (xppworkbench.exe)
 (W20GNT)
 
 (PDR7320)

Ensure no memory is leaked when using Windows Bitmap files (.bmp) in the HTML and CSS used with XbpHMTLStyle and XbpHTMLWindow objects.
 (xppwui.dll)
 (W19FKC)
 
 (PDR7144)

---

#### Build 2.00.1289 (closed workitems)

##### New features
Ensure the EXTERN command allows the value NIL for parameters which are declared as a reference to numeric types such as ( @nValue as INTEGER ). Passing NIL is used to signal a NULL pointer to the callee.
 (xpprt1.dll)
 (W20GFR)

Correct the application template for std in/out applications so that it includes simpleio.ch and does some exemplary output for demonstrating VT100 escape sequences.
 (xpprt1dll)
 (W20GJ1)

Investigate into VT100 support for Xbase++ std in/out applications on Windows 10.
 (nat)
 (W20GJU)

Ensure low-level standard out/err functions such as OutStd() support using VT100 terminal emulation escape sequences for formatting character output.
 (xpprt1dll)
 (W20GJX)

Add a header file vt100.ch with defines for standard VT100 terminal escape sequences.
 (xpprt1dll)
 (W20GJY)

Add a pseudo-function IsVT100() for checking for VT100 escape sequence-support
 (vt100.ch)
 (W20GKD)

##### Fixes/Changes
Disable the automatic expand feature when hovering the mouse pointer over a collapsed project node during drag-and-drop.

 (xppworkbench.exe)
 (W20GH1)

Ensure the instantiation of HttpClient() and HttpRequest() do not reset the mapping tables that might have been configured by the function LocaleConfiguration().
 (xpprt2.dll)
 (W20GH4)
 
 (PDR7304)

Ensure the generated/injected project defines are properly aligned in the XPJ file.
 (xppworkbench.exe)
 (W20GH9)

Ensure the "Sort variables by name" variable setting in the debugger is persisted and restored correctly when the next debugging session is started.
 (xppworkbench.exe)
 (W20GJ7)

Ensure grouping of source files in Project Manager works independently of casing in file paths
 (xppworkbench.exe)
 (W20GJB)
 
 (PDR7303)

Remove the method :setCookie() from the documentation of class HttpClient. The class HttpClient does not implement that method.
 (*.chm)
 (W20GJD)
 
 (PDR7306)

Correct the issue causing access violations when rebuilding a project with modified sources prior to a debugging session.
 (xppworkbench.exe)
 (W20GJL)
 
 (PDR7307)

Correct the note about Scope for the command SET PRINTER so it is in line with similar notes for other commands. Search and correct similar doc tag patterns in the doc sources.
 (chm)
 (W20GJN)

Persist the expanded state of the folder nodes in Project Manager when the grouping feature is enabled.

 (xppworkbench.exe)
 (W20GJP)

Resolve the high CPU utilization on HttpClient send() operations with large content.
 (xpprt2.dll)
 (W20GJQ)
 
 (PDR7310)

Make sure that the HttpClient sends the authorization header immediately.
 (xpprt2.dll)
 (W20GJR)
 
 (PDR7279)

Make sure that the status code that is set in the webhandler method is transmitted to the client.
 (xpprt2.dll)
 (W20GKA)
 
 (PDR7312)

Ensure that links in the chapter "Technical concepts" of the CXP online help are working.

 (*.chm)
 (W20GKB)
 
 (PDR7313)

Correct the documentation of Xbase++ commands so they follow the typography convention.
 (*.chm)
 (W20GKC)
 
 (PDR7314)

Resolve the issue that prevents the deprecated function CToF() to show the link to Bin2F().
 (*.chm)
 (W20GD1)

---

#### Build 2.00.1271 (closed workitems)

##### New features
Extend the classes SmtpClient and Pop3Client to support XOAuth2 for authentication
 (asinet10.dll)
 (W20GGU)

Extend the documentation SET HASH and Char2Hash() regarding MD5 support.
 (chm)
 (W20GHD)

Add MD5 hash algorithm support to the Char2Hash() function and the SET HASH command.
 (xpprt1.dll)
 (W20GBJ)

##### Fixes/Changes
Ensure STATIC declaration of all EXTERN commands in the file-watcher asset.
 (assets)
 (W20GF9)

Resolve invalid UTF8 encoding issue when returning json content with a WebHandler.

 (xpprt2.dll)
 (W20GG1)

Ensure the jQuery and Metro UI assets can be removed from a target via the Asset Manager.
 (assets)
 (W20GGC)

Ensure the ProjectBuilder passes the LINK_FLAG value to the linker alink.exe when a exe target is created.
 (pbuild.exe)
 (W20GGK)
 
 (PDR7295)

Clarification: FSeek() allows the file pointer to be positioned (FS_SET) behind end of file.
 (chm)
 (W20GHC)
 
 (PDR7291)

Fix the issue that removes the path from a header dependency when the project XPJ is written by the Xbase++ Workbench.
 (xppworkbench.exe)
 (W20GHR)
 
 (PDR7302)

---

#### Build 2.00.1255 (closed workitems)

##### New features
Add documentation for ProjectBuilder variable substitution via $(<var-name>) for default variables as well as environment variables.
 (pbuild.exe)
 (W20F14)

Implement a wrapper to encapsulate the Swissbit TSE library (Worm API) as well as helper classes. Publish the wrapper as an Xbase++ asset.
 (assets)
 (W20F17)

Support variable substitution $(var-name) in xpj project files. Default variables are assets_path, debug_path, release_path and target_path. Also support variable substitution via environment variables.
 (pbuild.exe)
 (W20F1W)

Document the revised behavior of TARGET_DIR when it is specified in the [PROJECT] section of the project file. Note that for new projects, the default target dir location is .\run

 (chm)
 (W20F21)

Add an option for configuring grouping of source files under their respective sub-directories to the Project Manager options dialog.

 (xppworkbench.exe)
 (W20F29)

Implement a class to manage thread based impersonation and package it as an Xbase++ asset.
 (assets)
 (W20F2B)

Ensure targets in other projects can be referenced using the INCLUDE_FROM definition and are build automatically with the depending target.
 (pbuild.exe)
 (W20F2R)

Document the new pbuild feature INCLUDE_FROM to include targets from other projects.
 (*.chm)
 (W20F33)

Document the new second parameter of the Bin2Base64() function.
 (chm)
 (W20F72)

Add a usage section to the Xbase++ ProjectBuilder documentation.
 (*.chm)
 (W20F9U)

Implement an asset that enables Xbase++ desktop applications to perform OAuth2 authentication.
 (assets)
 (W20FY7)

Add a unified "Dependencies" node to the Xbase++ Workbench project view. Show libraries and assets under that node in alphabetical order.

 (xppworkbench.exe)
 (W20GBU)

Extend the EXTERN command with a STATIC clause.
 (dll.ch)
 (W20GC9)

Document the STATIC clause of the EXTERN command.
 (*.chm)
 (W20GDA)

Implement an EXTERN based wrapper of the SecSigner API to generate/verify qualified electronic signatures and attach them to documents. Package it as an Xbase++ asset.
 (assets)
 (W20GF4)

##### Fixes/Changes
Ensure files in sub-folders appear grouped under the folder name in Project Manager, even if the folder resides in a sub-directory (eg. helpers\.modules). 

 (xppworkbench.exe)
 (W19FHR)

Ensure the Pop3Client() reads the server response up to the mandatory CRLF.
 (asinet10.dll)
 (W20F12)
 
 (PDR7260)

Ensure the ProjectBuilder creates intermediates in the target-specific subfolders .\debug and .\release to avoid overwriting intermediates with same names but from different targets.

 (pbuild.exe)
 (W20F1U)

Ensure the ProjectBuilder prints an informational text when the variables INTERMEDIATE_DEBUG and INTERMEDIATE_RELEASE are not set in the project xpj file.
 (pbuild.exe)
 (W20F1X)

Ensure the SmtpClient connection is not aborted after receiving an incomplete acknowledgement during the LOGIN authentification.
 (asinet10.dll)
 (W20F1Y)
 
 (PDR7259)

Ensure the TARGET_DIR definition can be properly inherited from the root section in the project file.
 (pbuild.exe)
 (W20F2H)
 
 (PDR7267)

Adapt the Workbench templates so that TARGET_DIR = .\run is defined in the root section.
 (templates)
 (W20F2J)

Add the definition TARGET_DIR = .\run to the root node when the project file is generated by BUILD.EXE
 (pbuild.exe)
 (W20F2K)

Ensure PRE_BUILD and POST_BUILD are executed right before and after the target is created.
 (pbuild.exe)
 (W20F2L)

Ensure that a DEPENDS_ON= leads to an implicit link of the specified lib by automatically adding a /defaultlib request to the link process.
 (pbuild.exe)
 (W20F2N)

If an asset is referenced via DEPENDS_ON, copy all dlls from the asset's folder into the TARGET_DIR of the depending target. Also ensure the clean rule removes these DLLs.
 (pbuild.exe)
 (W20F2P)

Allow more than one DEPENDS_ON definitions to be defined, and ensure these are handled cumulatively.
 (pbuild.exe)
 (W20F2Q)

Ensure the installation of an asset closes the asset's ZIP archive in the local .asset repository
 (assets)
 (W20F2S)

Ensure hitting enter in the search term of the asset manager performs a search instead of closing the dialog .
 (assets)
 (W20F2T)

Collect keywords from all assets to generate a key word list relevant for the "Search" entry field in the asset manager. Display the categories in the drop-down filter combo box.
 (assets)
 (W20F2U)

Ensure htmlbehaviors.dll, htmlayout.dll and som.dll have the "load from swap" PE header marker set.
 (build process)
 (W20F3C)

Ensure keyboard shortcuts such as PG /UP DOWN work correctly in the "Manage Assets" dialog of the Workbench
 (assets)
 (W20F3N)

Ensure that DEPENDS_ON is resolved when performing a target-specific build using the ProjectBuilder.
 (xppworkbench.exe)
 (W20F41)

Ensure shortcut keys such as DEL work correctly in Project Manager even after a file dialog was opened, for example, for adding an existing file.
 (xppworkbench.exe)
 (W20F4C)
 
 (PDR7275)

Distinguish target-specific and project-global defines in the ProjectBuilder documentation.
 (*.chm)
 (W20F4W)

Investigate and fix the issue that prevents the HttpEndpoint from accepting client connections via TLS on the Windows 10 operating system.
 (xpprt1.dll)
 (W20F71)
 
 (PDR7278)

Extend the function Bin2Base64() to support output formatted with line breaks and unformatted output.
 (xpprt1.dll)
 (W20F7J)
 
 (PDR7276)

Remove formatting in the base64 encoded username and password of the SmtpClient().
 (asinet10.dll)
 (W20F7K)
 
 (PDR7276)

Ensure that HttpClient properly sends http authorization headers when long usernames and passwords are used.
 (asinet10.dll)
 (W20F7X)
 
 (PDR7250)

Ensure the function File() properly supports the file attributes passed via the second parameter.
 (xpprt1.dll)
 (W20F7Y)
 
 (PDR7277)

Extend the ProjectBuilder summary output to list relevant target names when errors or warnings occurred.
 (pbuild.exe)
 (W20F9C)

Ensure the sample(s) in the documentation reflect the current behavior when a project file is created from a filelist using pbuild.
 (*.chm)
 (W20F9L)

Prefix the intermediate folders with a dot (".").
 (pbuild.exe)
 (W20F9N)

Fix the unpredictable Workbench behavior when the debugger is started several times with a high frequency in cases when the project requires a rebuild.
 (xppworkbench.exe)
 (W20F9R)
 
 (PDR7281)

Ensure XbpFileDialog objects support both OEM and ANSI-encoded strings in their :title and :fileFilters members.
 (xppui2.dll)
 (W20FXL)
 
 (PDR7251)

Ensure the method oHtmlElement:getElementById() returns the proper object.
 (hrfclass.dll)
 (W20GB9)
 
 (PDR7283)

Extend the Asset Manager dialog so that it can be used for updating one or more assets which have an out-dated version.

 (xppworkbench.exe)
 (W20GBD)

Ensure proper visual feedback is given to the user when performing asset operations such as add, remove or update.
 (xppworkbench.exe)
 (W20GBT)

Merge the "Library" node content into the "Dependencies" node in Project Manager. Remove the "Library" node.
 (xppworkbench.exe)
 (W20GBW)

Ensure the settings dialog does not allow configuration of INCLUDE_FROM targets.
 (xppworkbench.exe)
 (W20GC3)

Ensure the ProjectBuilder prints the execution time, the warnings/errors and the summary.
 (pbuild.exe)
 (W20GCB)

Add the class TseTransaction to the Swissbit asset.
 (assets)
 (W20GCD)

Add the class TseExport to the swissbit asset.
 (assets)
 (W20GCF)

Clean up sample for XbpTabPage class in the documentation so that it no longer uses unnecessary code.
 (*.chm)
 (W20GCR)

Solve the issue that causes the method HttpResponse:getHeader() to return only an empty string when executing a CXP page.
 (cxpcore.dll)
 (W20GCT)
 
 (PDR7288)

Correct the "cannot focus invisible window" error when pressing ALT+F9 when the command window has the input focus.
 (xppworkbench.exe)
 (W20GCW)
 
 (PDR7286)

Remove the PRE_BUILD rules that copy all dll and lib files In the xpp-unit Workbench template. This is no longer required since DEPENDS_ON does this automatically.
 (templates)
 (W20GD3)

Correct the visual cue for the read-only state: display "RO" instead of "READ ONLY" in the status bar. Also ensure the "Use read-only color" editor setting is switched on by default for better distincion of read-only files.
 (xppworkbench.exe)
 (W20GDD)

Correct the documentation of the FUNCTION and PROCEDURE statements regarding the STATIC clause.
 (*.chm)
 (W20GFJ)

Cloning a DataObject via the :Copy() method causes memory to be leaked which is not reclaimed when the data object is freed by the garbage collector.
 (xpprt1.dll)
 (W14ADL)
 
 (PDR7280)

---

#### Build 2.00.1185 (closed workitems)

##### New features
Extend the class SMTPClient with the method :setAuthentication() to set the authentification method explicitly. See PDR 7235.


 (ascom10.dll)
 (W19FWY)

Extend the class POP3Client with the method :setConnectionSecurity( ) to enable SSL/TLS communication via non-standard ports. See PDR 7246.
 (asinet10.dll)
 (W20FX9)

Extend the class SMTPClient with the method :setConnectionSecurity( ) to allow SSL/TLS communication via non-standard ports. See PDR 7246.
 (asinet10.dll)
 (W20FXG)

Document the new method :setConnectionSecurity() of the classes SMTPClient and POP3Client
 (*.chm)
 (W20FYN)

Document the new method :setAuthentication() of the SMTPClient class.
 (chm)
 (W19FW1)

##### Fixes/Changes
Ensure the debugger's thread list is always properly sorted when new threads get added/removed.
 (xppworkbench.exe)
 (W19FW3)
 
 (PDR7239)

Investigate why the thread list is empty and why AltD() does not fire from time to time. 

 (xppdbgk.dll)
 (W19FW7)
 
 (PDR7240)

Make sure that Bin2Base64() works properly if the input misses padding characters ("=").
 (xpprt1.dll)
 (W19FWQ)
 
 (PDR7209)

Ensure that UTF8 byte order mark (BOM) is ignored by Utf82Char().
 (xpprt1.dll)
 (W19FWR)
 
 (PDR7233)

Mention the function IsCertificateAvailable() in the methods :setCertificate() of the classes HttpEndpoint() and HttpClient().
 (*.chm)
 (W20FXU)

Fix issue where application may sometimes crash after HttpClient usage.
 (xpprt1.dll)
 (W20FXW)
 
 (PDR7252)

Fix issue where some of the information shema queries with the PGDBE are empty with PostgreSQL server Version 12.
 (pgdbe.dll)
 (W20FYP)
 
 (PDR7254)

Resolve the issue that in a WebHandler request the first parameter name may have a leading question mark.
 (xpprt2.dll)
 (W20FYS)
 
 (PDR7255)

---

#### Build 2.00.1176 (closed workitems)

##### New features
Add :hasMenubar() method to XbpDialog and XbpCrt classes.
 (xppdui.dll)
 (W19FTP)

Document XbpDialog:hasMenuBar() and XbpCrt:hasMenuBar()
 (xppdui.dll)
 (W19FTQ)

Extend ADS DatabaseEngine to support >9.0 datatypes such as ADS_CISTRING, ADS_ROWVERSION and ADS_MODTIME
 (adsdbe.dll)
 (W19FWD)

##### Fixes/Changes
Correct "range check" errors in Object Inspector during debugging on computers with an up-time of several days.
 (xppworkbench.exe)
 (W19FTN)

Correct the "Build Settings" dialog of the Xbase++ Workbench so that it displays correctly on high-DPI systems.
 (xppworkbench.exe)
 (W19FU2)
 
 (PDR7224)

Ensure no memory handles are leaked when connecting to a PostgreSQL server, when opening work areas in ISAM mode and when performing SQL queries via SqlStatement().
 (pgdbe.dllxpprt1.dlladac20c.dll)
 (W19FU9)
 
 (PDR7133)

Change the Alaska Crt font for code page 437 to resolve the issue with incorrect character output under Windows 1903 and newer.
 (xppnat.dllxppui1dll)
 (W19FUB)
 
 (PDR7215)

Change the EXTERN command definition so that it uses by default the DLL_CALLMODE_COPY in order to avoid blocking of the Garbarge Collector in long lasting API calls.
 (dll.ch)
 (W19FUC)
 
 (PDR7216)

Ensure the PgUp and PgDn keys work correctly when folding away code sections in larger .PRG files.
 (xppworkbench.exe)
 (W19FUD)
 
 (PDR7218)

Make sure the source line is brought into view in the editor when double-clicking "Find in Files" search matches .
 (xppworkbench.exe)
 (W19FUF)
 
 (PDR7219)

Correct the documentation for ASort(); some words are missing in the second paragraph.
 (*.chm)
 (W19FUJ)

Ensure that HttpClient can properly send requests with URLs that contain fragments.
 (rt2)
 (W19FUN)
 
 (PDR7221)

Ensure no errors occur when messages are written to the "Messages" window, and the corresponding tab is sized to that the window has a height of 0.
 (xppworkbench.exe)
 (W19FUS)

Extend ADSDBE unit test to cover scope issue as outlined in PDR 6317, and fix the issue.
 (adsdbe.dll)
 (W19FWC)
 
 (PDR6317)

Identify and resolve the memory leak in the PostgreSQL DatabaseEngine when performing high frequency repeated connect/disconnect operations.
 (adsdbe.dll)
 (W19FWH)
 
 (PDR6909)

Resolve ADS scope bottom stays at EOF issue. Extend unit test and close PDR.
 (adsdbe.dll)
 (W19FWJ)
 
 (PDR4819)

Ensure that the ADS DatabaseEngine passes all unit tests with the ACE32 client dlls Version 11.1
 (adsdbe.dll)
 (W19FWL)
 
 (PDR6497)

Fix IDSC which occurs when closing a ADT table with a CISTRING field.
 (adsdbe.dll)
 (W19FWP)
 
 (PDR6313)

Correct the library/dll references in the Xbase Part documentation (xppdui.lib, xppdui.dll).
 (*.chm)
 (W18DY9)

---

#### Build 2.00.1159 (closed workitems)

##### New features
Add option for configuring vertical paging behavior in the Workbench source code editor. Default behavior is now to lock the cursor position when using PgUp/PgDn.
 (xppworkbench.exe)
 (W19FS3)

Correct generic runtime error during Workbench start occurring when the "folder protection" in Windows Defender blocks access to the user's documents folder. Output a warning instead to inform user to exclude folders from "Controlled folder access".
 (xppworkbench.exe)
 (W19FSK)

##### Fixes/Changes
Correct off-by-one error while calculating breakpoint positions when the ENTER or backspace keys are pressed.
 (xppworkbench.exe)
 (W19FQ7)
 
 (PDR7185)

Ensure the feature "complete class declaration" is available for newly created source files.
 (xppworkbench.exe)
 (W19FR1)
 
 (PDR6704)

Ensure the completion list (CTRL+SPACE) works for files that have been newly created.
 (xppworkbench.exe)
 (W19FR2)
 
 (PDR6967)

Ensure the binary not equal operator is properly handled by the workbench source code editor.
 (xppworkbench.exe)
 (W19FR3)
 
 (PDR7190)

Ensure expressions entered for array elements in Object Inspector correctly update the variable and watched expression list.
 (xppworkbench.exexppdbgk.dll)
 (W19FR4)
 
 (PDR7192)

Remove inoperational menu item "view as form" in the source code editor's context menu.
 (xppworkbench.exe)
 (W19FR9)
 
 (PDR6650)

Fix issue with #include completion inserting invalid selection from hint pop up.
 (xppworkbench.exe)
 (W19FRB)

Ensure new instance variables added to data objects and new elements added to arrays are displayed automatically in Object Inspector when stepping through code.
 (xppworkbench.exe)
 (W19FRG)
 
 (PDR7184)

Ensure non-virtual member variables are not marked as inaccessible in the debugger, when they have an ASSIGN but no ACCESS method.

 (xpprt1.dll)
 (W19FRK)

Ensure expressions evaluated in the expression inspector or the command window correctly update the Workbench debugger's variable list and the object inspector.
 (xppworkbench.exexppdapi.dll)
 (W19FRL)
 
 (PDR7187)

Ensure expressions evaluated in the expression inspector or the command window are executed only once by the Workbench debugger.
 (xppworkbench.exexppdapi.dll)
 (W19FRN)
 
 (PDR7188)

Ensure key words such as "FUNCTION" are recognized correctly by the Workbench source code editor, regardless of the locale configured for the system.
 (xppworkbench.exe)
 (W19FRP)
 
 (PDR7171)

Display the current code entity (function, procedure or method) in the status bar of the Workbench.
 (xppworkbench.exe)
 (W19FRR)
 
 (PDR6779)

Ensure the find result of the "Find in files" operation are displayed in the color specified by the user.
 (xppworkbench.exe)
 (W19FRS)
 
 (PDR6777)

Correct the colors used for the line continuation character correspond to the user's color scheme.
 (xppworkbench.exe)
 (W19FRT)
 
 (PDR6417)

Ensure the workbench source code editor is properly highlighting keywords behind the assignment operator (:=) in a FOR expression.
 (xppworkbench.exe)
 (W19FRW)
 
 (PDR7013)

Ensure the Workbench does not truncate files that contain null bytes.
 (xppworkbench.exe)
 (W19FRX)
 
 (PDR6727)

Ensure the line continuation character is properly handled by the workbench source code editor.
 (xppworkbench.exe)
 (W19FRY)
 
 (PDR7189)

Ensure the Workbench debugger options accept port numbers for the web application host with less then 4 digits.
 (xppworkbench.exe)
 (W19FS2)
 
 (PDR7205)

Highlight the actual search token instead of the whole line when using the "Find in Files" feature in the source code editor of the Workbench.
 (xppworkbench.exe)
 (W19FS4)

Ensure CTRL-left mouse button clicks on a procedure or function navigates to the respective implementation.
 (xppworkbench.exe)
 (W19FSA)
 
 (PDR6649)

Change navigation behavior of the source editor when pressing PGUP or PGDOWN; the view should be scrolled immediately instead of moving the cursor to the top or bottom first.
 (xppworkbench.exe)
 (W19FSB)
 
 (PDR6066)

Make sure a crashing debuggee does not destabilize the Workbench when changing values in Object Inspector during debugging.
 (xppworkbench.exe)
 (W19FSH)
 
 (PDR7193)

Correct line coloring in the source code editor of the Workbench so that the color black can be used as the background color for highlighting search matches or breakpoints.
 (xppworkbench.exe)
 (W19FSR)

Ensure non-editable member variables (VAR .. ASSIGNMENT HIDDEN) inherited from a base class are displayed correctly in the Workbench debugger.
 (xpprt1.dll)
 (W19FSS)

Disable the drop-down combo box element of the object inspector when executing the client in the Workbench debugger.
 (xppworkbench.exe)
 (W19FSX)

Correct the hang-up in the debugger of the Workbench when inspecting ActiveX controls.
 (xpprt1.dll)
 (W19FD2)
 
 (PDR7126)

---

#### Build 2.00.1150 (closed workitems)

##### Fixes/Changes
Review the docu description of GetLogicalProcessorCount() and SetLogicalProcessor(). Change feature grade of both functions to blue.

 (chm)
 (W19FPF)

Fix the memory handle leak in the method Abstract():classdescribe() when a parameter other then CLASS_DESCR_ALL is passed.
 (xpprt1.dll)
 (W19FPK)
 
 (PDR7172)

Resolve invalid links in the doc tag source files which lead to broken CHM documentation as well as webdoc links.
 (chm)
 (W19FPT)

Ensure the Workbench debugger displays variable and expression values in a tool tip in code located at the end of a source line. Also correct the issue causing the values of complex expressions such as ::currentPos( ::aPos ) to not be displayed in code highlighted with the mouse.
 (xppworkbench.exe)
 (W19FQ1)

Fix the defect that prevents entities behind a #endif preprocessor statement from being displayed in Code Explorer and Project Manager.
 (xppworkbench.exe)
 (W19FQ2)
 
 (PDR7150)

Investigate in and fix the reason why functions and procedures are not listed in the Code Explorer and Project Manager after a comment followed an #endif preprocessor directive.
 (xppworkbench.exe)
 (W19FQ3)
 
 (PDR7032)

Ensure the debugger allocates resources more efficiently when displaying arrays in the Object Inspector of the Workbench to increase performance.
 (xppworkbench.exe)
 (W19FQL)

Ensure that when attempting to compile a project with missing files in the Workbench, a reference to the file/folder is output in the message window.

 (xppworkbench.exe)
 (W19FQN)
 
 (PDR7177)

Fix issue in the Workbench debugger which causes member variables not to be shown in Object Inspector.
 (xppdbkt.dllxppdbgc.dll)
 (W19FQP)
 
 (PDR7178)

Ensure a scroll bar is always shown when inspecting objects and arrays with many members/elements in the Workbench debugger.
 (xppworkbench.exe)
 (W19FQQ)
 
 (PDR7182)

Resolve the issue that source code following a string literal is not colored correctly. This occurs when a backslash is the last character in the string literal.
 (xppworkbench.exe)
 (W19FQR)
 
 (PDR7180)

Ensure that the Xbase++ Workbench signals build errors for target names containing the word "error".
 (xppworkbench.exe)
 (W19FQS)
 
 (PDR7181)

Redesign and reimplement the reflection interfaces of dataobject to better conform with the debugger requirements. Instead of overriding :classDescribe() use nomReflection instead.

 (xpprt1.dll)
 (W19FQT)

Ensure breakpoints do not become invalid when source lines are added or removed during debugging.
 (xppworkbench.exe)
 (W19FQU)
 
 (PDR6992)

Extend the debugger kernel to handle ACCESS method-only as well as ASSIGN method- only members vars properly. (virtual and nonvirtual)
 (xpprt1.dll)
 (W19FQW)
 
 (PDR7000)

Ensure that the debug kernel is using the nom reflection interface instead of the :classDescribe() interface for member description retrieval to avoid debugger hangups under certain conditions.
 (xpprt1.dll)
 (W19FQX)
 
 (PDR6938)

Resolve issue with invalid filename completion for #include directive of Xbase++ Workbench
 (xppworkbench.exe)
 (W19FQY)
 
 (PDR7014)

Fix the Xbase++ Workbench memory leak when inspecting arrays with the object inspector.
 (xppworkbench.exe)
 (W19FP4)
 
 (PDR7175)

---

#### Build 2.00.1127 (closed workitems)

##### New features
Redesign the full text support of the Xbase++ DbfUpsizing tool to create per table update trigger functions instead of using the original PostgreSQL tsvector_update_trigger(). This is required since the PostgreSQL native update trigger fails to support char columns with Version 11.x and higher.
 (pgdbe.dll)
 (W19FH2)

Increase performance of positional operation of PGDBE ISAM emulation by caching partial calculation elements.
 (pgdbe.dll)
 (W19FKP)

Review existing positional SQL statements and eliminate intermediate calculation to increase performance.
 (pgdbe.dll)
 (W19FKQ)

Design and implement a meta-data cache to reduce ISAM emulation OrdListAdd()/DbUseArea() workload and increase performance in high frequency table open/close scenarios.
 (pgdbe.dll)
 (W19FKR)

##### Fixes/Changes
Fix the issue with COM event handlers where pass by reference strings are not properly processed.
 (ascom10c.dll)
 (W19FKA)
 
 (PDR7142)

Correct the typo of the define constant ADSDBE_MEMOFILE_EXT in the chapter "Configuration of the ADSDBE".
 (*.chm)
 (W19FKL)

Investigate into the reason why a LastRec() in ISAM emulation takes sometimes too much time and affects 
performance.
 (pgdbe.dll)
 (W19FKN)
 
 (PDR6960)

Adapt the Xbase++ documention syntax sections of the class Abstract() so that they conform with the overall syntax style. This applies to the class method :initClass() and the methods :init(), :notify() and :notifyLoaded().
 (*.msi)
 (W19FLB)

Investigate into and resolve the issue that a DbRLock() fails sometimes if connected to PostgreSQL Server > Version 11.x
 (pgdbe.dll)
 (W19FLD)
 
 (PDR7154)

Resolve issue that DbSkip() after DbGoTo() navigates to Eof() on logical orders.
 (pgdbe.dll)
 (W19FLF)
 
 (PDR7152)

Resolve issue that DbSkip() navigates to EOF() if logical order is active and the preceding operation was a soft seeek.
 (pgdbe.dll)
 (W19FLG)
 
 (PDR7151)

Fix issue where OrdSetFocus() navigates to phantom record with PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W19FLH)
 
 (PDR7146)

Ensure that error messages from the remote PostgreSQL server are properly encoded and return diacritic characters properly.
 (pgdbe.dll)
 (W19FLJ)
 
 (PDR7046)

Identify and fix issue with DbGoBottom() which yields a runtime error with PostgreSQL ISAM emulation with larger tables > 5 million rows.
 (pgdbe.dll)
 (W19FLK)
 
 (PDR6968)

Review the error message handling code of the PostgreSQL DatabaseEngine as well as the runtime interfaces to verify proper character encoding from/to UTF8.
 (pgdbe.dll)
 (W18D2U)

---

#### Build 2.00.1113 (closed workitems)

##### New features
Extend the SCATTER/GATHER commands to support IN <ncAlias> to make usage in different workarea contexts simpler.
 (xppsys.dll)
 (W19FCB)

Extend the SCATTER /GATHER commands to support an explicit fieldlist, an inclusion as well as an exclusion pattern.
 (xppsys.dll)
 (W19FCC)

Correct documentation examples listed for synchronous and asynchronous DLL callbacks.

 (chm)
 (W19FCN)

Implement a new adaptive read ahead optimizer for the PostgreSQL ISAM emulation based on the ISAM operation telemetry.
 (pgdbe.dll)
 (W19FDX)

Clarify the documentation of DataObject:setNoIVar() and :getNoIVar().
 (*.chm)
 (W19FHC)

Ensure that CxpApplication instance is returned when using GetApplication() inside your CXP/Web application code.
 (cxpcore.dll)
 (W19FHN)

Implement and document method :getElementsByClassName() for HTML Reflection Framework (HRF).
 (hrfclass.dll)
 (W19FJ4)

Document the new defines PGDBE_ISAM_ORD_REBUILD_BUFFER, PGDBE_ISAM_ORD_REBUILD_BATCHSIZE which are introduced to control buffer and batch sizes when rebuilding ISAM indexes.
 (*.chm)
 (W19FJD)

Extend the SCATTER command to support a ADDITIVE clause to add data from a record to an existing dataobject.
 (xppsys.dll)
 (W19FCA)

##### Fixes/Changes
Implement record scoping at the PostgreSQL DatabaseEngine level to ensure proper performance. It turned out that the current scope support of the PostgreSQL ISAM emulation which uses the generic core leads to incorrect behavior as well as performance issues.

 (pgdbe.dll)
 (W19FDJ)
 
 (PDR7088)

Ensure the Workbench Editor handles #ifndef statements correctly when they are nested and a corresponding define is set in a header file.
 (xppworkbench.exe)
 (W19FF1)
 
 (PDR7131)

Ensure XbpBitmap:loadFile() does not raise a runtime error when loading certain meta data.
 (ascom10c.dll)
 (W19FFP)
 
 (PDR7129)

Ensure prompts can be selected with the mouse in a MENU TO opened in a window opened via WOpen().
 (xpprt1.dll)
 (W19FGJ)
 
 (PDR7132)

Ensure a newly started Workbench instance gets the input focus instead of another instance which happens to be running.
 (xppworkbench.exe)
 (W19FGL)
 
 (PDR7134)

Ensure a minimized Workbench window is shown when clicking the task bar icon and a loaded .prg file is modified.
 (xppworkbench.exe)
 (W19FGY)
 
 (PDR7135)

When streaming the code tag, ensure the content follows the tag without linebreak or indentation.
 (hrfclass.dll)
 (W19FHJ)

Ensure that WebHandler can find a custom CXP installation when trying to build CXP pages. Ensure that CxpInstallRoot env. var. is properly processed.
 (cxpcore.dll)
 (W19FHK)

WebHandlers may set invalid content-length when performing a HttpResponse:WriteRaw(). In fact, there is no need to set content length since this is a secret of the protocol hence must be done automatically by httpresponse.
 (cxpcore.dll)
 (W19FHL)

Resolve issue with PGDIC_TRACE_COMMUNICATION being stopped leading to a fatal error.
 (pgdbe.dll)
 (W19FJ2)
 
 (PDR7123)

Ensure that childs of anchor tags are properly streamed when calling the method oHrfTag:toHtml().
 (xpphrfp.dll)
 (W19FJF)
 
 (PDR7137)

Ensure that childs of span tags are properly streamed when calling the method oHrfTag:toHtml().
 (xpphrfp.dll)
 (W19FJG)
 
 (PDR6320)

Ensure that text formatting is preserved when the inline font tag is streamed using the method oHrfTag:toHtml()
 (hrfclass.dll)
 (W19FJH)
 
 (PDR6253)

Ensure that text formatting is preserved when the inline anchor tag is streamed using the method oHrfTag:toHtml()
 (xpphrfp.dll)
 (W19FJJ)
 
 (PDR4828)

Ensure that empty tags have no closing tag after they are streamed with oHrfTag:toHtml(). Examples for empty tags are br, hr, img, input and others.
 (hrfclass.dll)
 (W19FJK)
 
 (PDR4827)

Ensure that text floating tags such as the p tag are properly streamed with oHrfTag:toHtml() when the tag appears as a child of an inline tag.
 (xpphrfp.dll)
 (W19FJL)
 
 (PDR4786)

Ensure that formatting characters are preserved when the pre tag is streamed with the method oHrfTag:toHtml()
 (hrfclass.dll)
 (W19FJN)
 
 (PDR4475)

Ensure the tags sub and sup are properly streamed with oHrfTag:toHtml() when they appear within a p tag.
 (xpphrfp.dll)
 (W19FJP)
 
 (PDR6643)

---

#### Build 2.00.1095 (closed workitems)

##### Fixes/Changes
Fix issue with Eof() returns invalid states with the PostgreSQL ISAM Emulation if OrdSetFocus() was used to change current order.
 (pgdbe.dll)
 (W18DL3)
 
 (PDR6943)

Fix issue with PostgreSQL ISAM emulation RecNo() returns 0 for ghost record. Extend unit tests accrdingly.
 (pgdbe.dll)
 (W18DL4)
 
 (PDR6922)

Create new unit tests for the ADSDBE to validate navigational behavior on natural order, indexed order and scopes. This is a precondition for re-opening PDR 6199 and extending the 5022 error code filtering to cover edge cases.
 (adsdbe.dll)
 (W19FBS)

Ensure the preprocessor directives #ifndef and #else are properly recognized by the Xbase++ Workbench source code parser.
 (xppworkbench.exe)
 (W19FCL)
 
 (PDR7080)

Remove the Windows 95 specific behavior from the Xbase++ MSI installation package. This should prevent message boxes from occasionally popping up offering a reboot.
 (*.msi)
 (W19FCQ)

Ensure XbpBitmap:saveFile() saves image files on Windows XP machines.
 (ascom10.dll)
 (W19FCS)
 
 (PDR7122)

Investigate into the reason why update and replace operations on ISAM tables with a autogenerated full text search index column may fail on PostgreSQL servers starting with 9.6 or higher.
 (pgdbe.dll)
 (W19FD3)
 
 (PDR7124)

Ensure that skip behavior of the PostgreSQL ISAM emulation behaves such as the CDXDBE.

 (pgdbe.dll)
 (W19FDA)
 
 (PDR6969)

Fix issues with DbSkip() on ghost record navigating to wrong record and extend unit test accordingly.
 (pgdbe.dll)
 (W19FDB)
 
 (PDR6924)

Ensure that DbSkip(0) does not move current record to unexpected position after seek.
 (pgdbe.dll)
 (W19FDC)
 
 (PDR6903)

Ensure that ISAM operations such as filtering or data changes raise an runtime error for SQL result sets. Note: result-sets in Xbase++ are always read-only.
 (pgdbe.dll)
 (W19FDD)
 
 (PDR7031)

Ensure that PostgreSQL ISAM emulation does reset EOF() state with a DbGoto() with SET DELETED ON. Extend unit tests accordingly.
 (pgdbe.dll)
 (W19FDF)
 
 (PDR7063)

Analyse and fix issue where PostgreSQL ISAM emulation sets the Eof() to invalid states after a DbSeek() operation.
 (pgdbe.dll)
 (W19FDG)
 
 (PDR7075)

Extend unit test to ensure that deleted record state is properly set when navigating to the bottom with the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W19FDH)
 
 (PDR7082)

Ensure that seeking to non-existing key values navigates to ghost record with the PostgreSQL. Extend unit test accordingly.
 (pgdbe.dll)
 (W19FDL)
 
 (PDR7083)

Ensure that seek with the PostgreSQL ISAM emulation does not find deleted records if SET DELETED is ON. Extend unit tests accordingly.
 (pgdbe.dll)
 (W19FDR)
 
 (PDR7030)

Ensure that seek after an append with the PostgreSQL ISAM emulation does find the appended record. Extend unit tests accordingly.
 (pgdbe.dll)
 (W19FDS)
 
 (PDR7008)

Fix seeking for the last record matching the seek value with DbSeek(). Ensure that ISAM emulation behaves according to NTX/CDX ordering.
 (pgdbe.dll)
 (W19FDT)
 
 (PDR6923)

Investigate into theoretical issue that ISAM index column can overflow for bigserial fields. For details see PDR 6892.

 (pgdbe.dll)
 (W19FDU)
 
 (PDR6892)

Analyze and fix incorrect behavior of the Like() function in conjunction with leading wildcards. Extend unit test.
 (xpprt1.dll)
 (W18D3C)
 
 (PDR7054)

---

#### Build 2.00.1087 (closed workitems)

##### New features
Document the function CertificateListStores()
 (*.chm)
 (W16CHN)

Document the function CertificateSelect().
 (*.chm)
 (W16CHP)

Extend the documentation for the function SocketNegotiateSSL().
 (*.chm)
 (W16CHQ)

Document the new method HttpEndpoint:setCertificate().
 (*.chm)
 (W16CHR)

Add the parameter nConnectMode to method WebSocketClient:connect() in the documentation .
 (*.chm)
 (W16CHS)

Write unit tests and implement the function IsCertificateAvailable() which allows testing for a installed certificate.
 (xpprt1.dll)
 (W19FB1)

Implement unit test and the function CertificateListStores() to list available stores for certificates on a Windows machine.
 (xpprt1.dll)
 (W19FB2)

Write unit tests and implement the function CertificateSelect() to select a certificate for the socket layer of Xbase++.
 (xpprt1.dll)
 (W19FB3)

Implement a function SocketNegotiateSSL() to expose the Xbase++ socket layer interface to start SSL negotiation on a given TCP/IP socket.
 (xpprt1.dll)
 (W19FB4)

Add method :setCertificate() to the HttpEndpoint class to allow the selection of a certificate to support SSL connections.
 (xpprt2.dll)
 (W19FB7)

Extend the WebSocketClient :connect() method to support SSL connections.
 (xpprt2.dll)
 (W19FB9)

Document the function IsCertificateAvailable().
 (*.chm)
 (W16CHL)

##### Fixes/Changes
Correct the documentation of HttpClient:setCertificate( cCertificate ). The first token must be "user" instead of "personal" in the certificate path.
 (*.chm)
 (W19FBR)

Extend Xbase++ platform validation (end user applications only) to legacy platforms such as Windows 2000 and Windows XP. Limitations are documented in PDR 7060.
 (build process)
 (W19FCF)
 
 (PDR7060)

---

#### Build 2.00.1079 (closed workitems)

##### Fixes/Changes
Ensure XbpBitmap:getColorTable() returns color information for images using a color table.
 (xppui1.dll)
 (W18FA2)
 
 (PDR7086)

Correct the issue in XbpBitmap:Draw() when using 32 bpp bitmaps with a transparent color (masking) and owner-drawing.
 (ascom10c.dll)
 (W18FAU)
 
 (PDR7084)

Ensure GraSetAttrArea() correctly set the GRA_SYM_DENSExx patterns for area fills.
 (xppui1.dll)
 (W18FAX)
 
 (PDR7087)

Ensure a masking color specified in :transparentClr is ignored by XbpBitmap:draw() when drawing images with an alpha channel.
 (xppui1.dll)
 (W19FA3)
 
 (PDR7089)

Clarify the HttpClient documentation regarding the supported encryption protocols for SSL.
 (*.chm)
 (W19FA4)

Ensure bitmaps stored into the clipboard using XbpClipboard:setBuffer() can be pasted into an RTF document using the method XbpRTF:paste().
 (xppui1.dll)
 (W19FBB)
 
 (PDR7095)

Fix issue where WAA worker may run into race condition with 100% CPU usage. This resolves WAA 2.x realiblity issues if deployed w/o firewall and under attack.
 (xpprt1.dll)
 (W19FBC)
 
 (PDR7099)

Ensure XbpBitmap:setBuffer() correctly handles the case when an empty string is passed.
 (xppui1.dll)
 (W19FBD)
 
 (PDR7106)

Ensure a type mismatch runtime error is raised when using a numeric and non-numeric operand with the $ operator (bitwise comparison).
 (xpprt1.dll)
 (W19FBF)
 
 (PDR5711)

Ensure all instance variables of an object are shown in Object Inspector, even if other instance variables exist with similar names.
 (xppdapi.dll)
 (W19FBG)
 
 (PDR6894)

Ensure all instance variables of an object are shown in Object Inspector, even when the object inherits HIDDEN member variables from a base class.
 (xpprt1.dll)
 (W19FBH)
 
 (PDR7090)

Correct the WebHandler and WebSocketHandler sample code to make use of localhost/loopback interface. For that, HttpEndpoint needs to bind to localhost.
 (*.chm)
 (W19FBJ)

Ensure Var2Json properly converts numeric values in scientific notation.
 (xpprt2.dll)
 (W19FBL)
 
 (PDR7108)

Fix issue with JSon2Var(), if backslash in JSON string is escaping delimiter. See PDR 7047
 (xpprt2.dll)
 (W19FBP)
 
 (PDR7047)

Correct issue in XbpBitmap:draw() which causes some 32 bpp images with alpha channel to be drawn without transparency.
 (ascom10c.dll)
 (W18FA1)
 
 (PDR7085)

---

#### Build 2.00.1068 (closed workitems)

##### Fixes/Changes
Correct the behavior of XbpBitmap:make() when illegal parameters are passed by the application.
 (ascom10c.dll)
 (W18FAT)
 
 (PDRChange)

Correct runtime error occuring randomly when loading bitmaps in several threads.
 (ascom10c.dll)
 (W18FAS)
 
 (PDR7081)

---

#### Build 2.00.1064 (closed workitems)

##### New features
Document the new <cCodecUUID> parameter to XbpBitmap:saveFile().
 (xppui1.dll)
 (W18D91)

Document the methods :getProperty() and :setProperty() for accessing meta data in bitmaps.

 (chm)
 (W18D97)

Extend XbpBitmap:setBuffer() and XbpBitmap:saveFile() so that arbitrary WIC decoders can be selected for installed image formats.
 (xppui1.dll)
 (W18D9S)

Add methods :getProperty() and :setProperty() to class XbpBitmap for accessing image properties in image meta data.
 (xppui1.dll)
 (W18D9T)

Ensure that the unit test template for console does copy all dlls/libs from project root into the unit-test directory to ensure an isolated testing environment.
 (templates)
 (W18D9U)

Ensure xpp-unit framework properly logs execution time of test and test-groups.
 (unit test)
 (W18D9W)

Ensure that default unit testing tools entries of the Xbase++ Workbench switch verbose mode on.
 (unit test)
 (W18D9X)

Document the new <cCodecUUID> parameter to XbpBitmap:setBuffer().
 (xppui1.dll)
 (W18D9Y)

Add automated versioning to CXP page binaries to cover runtime updates and enforce automated CXP page rebuilds.
 (cxpcore10.dll)
 (W18DTJ)

Implement WIC encoder and decoder based image processing to be used by the Xbase++ resource manager as well as the XbpBitmap class.
 (xppui1.dll)
 (W18FAJ)

Adapt the XbpBitmap() class to use the new imaging core based on WIC
 (xppui1.dll)
 (W18FAK)

Rework the runtime internal resource manager to use the new imaging core to acccess image data. Refactor accordingly.
 (xppui1.dll)
 (W18FAL)

Add a LRU-based access cache in front of the resource manager to reduce payload of the WIC encoder/decoders to increase performance, specifically if it comes to painting of images in the UI.
 (xppui1.dll)
 (W18FAN)

Ensure that multiple versions of an CXP page can coexist inside the same process. This is required to have WebHandlers serving CXP pages being able to rebuild and load updated CXP pages again and again.
 (cxpcore10.dll)
 (W18FAP)

##### Fixes/Changes
Ensure CYMK-encoded Jpeg images are loaded correctly by XbpBitmap.
 (xppui1.dll)
 (W18D3Q)
 
 (PDR6349)

Resolve the issue where the FtpClient class uses cached information when the method :directory() is executed.
 (asinet10.dll)
 (W18D42)
 
 (PDR7058)

Ensure tool bar items are correctly deleted using method :delItem() when the <cItemKey> parameter is used.
 (xppdui.dll)
 (W18D4H)
 
 (PDR7057)

Fix the issue that truncates pbuild output after a certain length (80 chars?). It is now 1024
 (pbuild.exe)
 (W18D4U)

Ensure XbpBrowse:configure() correctly updates the display of the browse cursor if the :cursorMode is changed.
 (xppdui.dll)
 (W18D4Y)
 
 (PDR7050)

Correct a possible application hangup when accessing a character string returned from the function Char2Hash() in a second thread.
 (xpprt1.dll)
 (W18D7A)
 
 (PDR7059)

Correct the issue causing "parameter type incorrect" errors in XbpIcon:getBitmap() under certain conditions.
 (xppdui.dll)
 (W18D7K)
 
 (PDR7062)

Make sure that the path of the host process is not modified when importing a target.
 (workbench.exe)
 (W18D92)

Remove the redundant define CHECK_DATE_TYPE from the header file xpp-test.ch of the unit-test asset.
 (unit test asset)
 (W18D93)

Correct incorrect GDI handle usage in XbpBitmap:getBuffer()
 (xppui1.dll)
 (W18D9A)

Review the usage of the function ErrorBlock() in the documentation and sample collection. When the break block was set ensure the error block is reset after the RECOVER and ENDSEQUENCE statement.
 (*.chm)
 (W18D9D)
 
 (PDR7069)

Ensure the preprocessor defines XPPVER, __WIN32__ and __XPP__ are known by the workbench source code editor.
 (xppworkbench.exe)
 (W18D9F)
 
 (PDR7070)

Extend HttpEndpoint() to automatically select the IP address with a valid gateway configuration on hosts with multiple network interfaces. This way WebHandlers can service remote devices on the same network.

 (xpprt2.dll)
 (W18DW2)

Ensure that the highest build# installed is shown at the top of the update history. IAW ensure descending sorting order of build# in history tab.
 (xppworkbench.exe)
 (W18D2W)

---

#### Build 2.00.1037 (closed workitems)

##### New features
Document the new project define DEPENDS_ON. DEPENDS_ON can be used to define targets on which a target depends on. This is used by pbuild to determine the build order of targets.
 (*.chm)
 (W18D34)

Add automated versioning to CXP page binaries to cover runtime updates and enforce automated CXP page rebuilds.
 (cxpcore10.dll)
 (W18DTJ)

Add a status line to the pbuild output to summarize the number of succeeded and failed targets in a build. This helps to get a better overview regarding the build outcome in larger projects with many targets.
 (pbuild.exe)
 (W18DU2)

Extend HttpEndpoint() to automatically select the IP address with a valid gateway configuration on hosts with multiple network interfaces. This way WebHandlers can service remote devices on the same network.

 (xpprt2.dll)
 (W18DW2)

##### Fixes/Changes
Fix issues with UNC paths used in source or target files of a Xbase++ project.
 (pbuild.exe)
 (W18D27)
 
 (PDR6548)

Ensure that pbuild can handle multiple nested subfolders in INTERMEDIATE_DEBUG/_RELEASE and OBJ_DIR definitions. Currently a runtime error is created in such cases.
 (pbuild.exe)
 (W18D29)
 
 (PDR6839)

Ensure that pbuild does not touch the project file after a dependency check if no changes where detected.

 (pbuild.exe)
 (W18D32)
 
 (PDR2346)

Ensure that the Xbase++ Workbench can handle project names with spaces.
 (xppworkbench.exe)
 (W18D33)
 
 (PDR7015)

Ensure that the xpp.exe compiler can handle network shares (UNC paths) as output directory.

 (xpp.exe)
 (W18D37)

Add XbpFromPoint() to the "See Also" section of the function GetPointerPos() and vice versa.
 (*.chm)
 (W18D3A)

Ensure that any compile error while creating dependencies is treated as an error and leaves the existing dependencies untouched. Also ensure that the intermediate ppo files get removed.
 (pbuild.exe)
 (W18D3F)
 
 (PDR6708)

Clarify the usage of COMPILE_FLAGS= in the documentation of pbuild as well as add a solution note to PDR 6665. In fact the usage of /i flags in the COMPILE_FLAGS= of a project file is not supported. Use the project file INCLUDE= definition instead.
 (dts)
 (W18D3G)
 
 (PDR6665)

Correct the source code examples in the documentation of the class HttpEndpoint() and in the chapter "Standalone CXP": localhost should be used to explicitly bind the HttpEndpoint to the loopback device.
 (*.chm)
 (W18D3H)

Ensure a backslash at the CxpInstallRoot environment variable's end to increase reliability.
 (xpprt2.dll)
 (W18D3J)

Ensure a successful project build in the Workbench does not move the input focus away from the editor.
 (xppworkbench.exe)
 (W18D3T)
 
 (PDR6673)

Correct the summary in the status line for single target builds. Consider all targets which were built including the ones the target depends on.
 (pbuild.exe)
 (W18D4F)

Execute the PRE_BUILD action for DLL targets before intermediates files are created.
 (pbuild.exe)
 (W18D22)
 
 (PDR7009)

---

#### Build 2.00.1023 (closed workitems)

##### New features
Implement a Windows TAPI 2.x client and package it as an asset for the Xbase++ Workbench.
 (TapiAsset)
 (W18D17)

Extend HttpEndpoint() to service multiple IP addresses such as localhost and other network interfaces with a valid IP address using the asterix ("*") as the address parameter. Technically this is called an unbound socket.
 (xpprt2.dll)
 (W18D2J)

Extend the Xbase++ Workbench stub xwb.exe to optionally navigate to a specific line number when loading a file.
 (xwb.exe)
 (W18D2L)

Create a sample for the Windows TAPI 2.x client asset readme.
 (TapiAsset)
 (W18D2N)

Extend "Internationalization support" documentation of CXP, clarify the usage of the L"" string delimiter and illustrate a usage pattern of data-driven locale string management.
 (*.chm)
 (W18D2R)

Extend mdidemo upsizing use case documentation to document the PostgreSQL full text search capability and its operators.
 (pgdbe.dll)
 (W18DLY)

Add versioning to CXP page binaries to cover runtime updates and enforce automated CXP page rebuilds.
 (cxpcore10.dll)
 (W18DTJ)

Extend HttpEndpoint() to automatically select the IP address with a valid gateway configuration on hosts with multiple network interfaces.

 (xpprt2.dll)
 (W18DW2)

##### Fixes/Changes
Ensure that bulk operations such as PACK and ZAP are executed in their own transaction. In case there is already a transaction context, these bulk operations must join that transaction.
 (pgdbe.dll)
 (W18D11)
 
 (PDR7042)

Ensure the variable list of the Workbench debugger correctly displays all variables after the debugging session was ended and then restarted when a sort order was selected.
 (xppworkbench.exe)
 (W18D1J)
 
 (PDR7048)

Ensure the watch view of the Workbench debugger correctly updates the values of watched expressions when the debugging session is ended and then restarted.
 (xppworkbench.exe)
 (W18D1K)

Ensure that HttpClient() properly handles multipart/form-data requests. If the content-type of an HttpMessage is multipart/form-data, parameters of the message must be migrated to mime parts of the content.
 (xpprt2.dll)
 (W18D1P)
 
 (PDR7041)

Fix access violation when scrolling with the mouse wheel over an empty object inspector in the Workbench.
 (xppworkbench.exe)
 (W18D1S)
 
 (PDR7040)

Correct the Microseconds() documentation. The function returns the elapsed time since the machine booted and not the elapsed time since midnight.
 (xpplang20.chm)
 (W18D2C)

Ensure that Pass-Through SQL handles SELECT statements with parameters properly and extend unit tests.
 (adac20b.dll)
 (W18D2F)

Ensure clicking on a frozen column does not scroll the data area of XbpBrowse objects.
 (xppdui.dll)
 (W18D2K)
 
 (PDR7045)

Correct the documentation on EXTERN; all pointer types should be declared as unsigned integer (UINTEGER).
 (*chm)
 (W18D2T)

Ensure that ISAM emulating SQL tables have an sql index for the internal __records and __deleted columns automatically created by the upsizing wizard and the DbCreate() function.
 (pgdbe.dll)
 (W18DL1)

Ensure that oSession:getLastMessage() returns PostgreSQL server side error messages without non- printable characters.


 (pgdbe.dll)
 (W18DL9)
 
 (PDR6901)

Physical navigation in large data sets takes too much time due to an issue with the PostgreSQL optimizer and OR conditions. Adapt the PGISAM emulation to rewrite the affected SQL statements in such a way to give optimizer better hints to increase performance.
 (pgdbe.dll)
 (W18DLW)
 
 (PDR6966)

To increase performance of seek as well as partial seek operation on ISAM indexes, the dbf upsizer as well as the OrdCreate() function needs to add SQL indexes with both comparison operator classes to the database.

 (pgdbe.dll)
 (W18DLX)

Fix issue with multiple JOINS in Universal SQL statements. Extend unit tests to cover that scenario.
 (adac20b.dll)
 (W17C92)
 
 (PDR6890)

---

#### Build 2.00.1015 (closed workitems)

##### New features
Store position and dimension of the main window of the Workbench in a workstation-specific file.
Location: programdata\alaska software\workbench20\xwb.config

 (xppworkbench.exe)
 (W18DWA)

Add a toggle switch to the Xbase++ Workbench -> Tools -> Environment Options -> Common-Tab to enable/disable smart layout switching. It is enabled by default.
 (xppworkbench.exe)
 (W18DXD)

Write a chapter about CXP Pagelets and explain their usage as well as how they differ from layouts.
 (chm)
 (W18DY2)

Write a chapter about CXP Session management
 (chm)
 (W18DY3)

Write a chapter about CXP caching of dynamic content. Explain all available caching providers.
 (chm)
 (W18DY4)

Write a chapter about the ratio behind helper dlls/libs and how to use them in your CXP projects.
 (chm)
 (W18DY7)

Rearrange the "Programming Guide" chapter of the CXP documentation for better didactics and extend the "Technical concepts" chapter to explain all features/concepts of CXP.
 (*.chm)
 (W18DYK)

Write a chapter about the CXP page/view syntax and provide guidance on when to use which syntax.
 (*.chm)
 (W18DYL)

Write chapters "CXP build and execution core" as well as "CXP page execution". Explain the underlying design/technical concept.
 (*.chm)
 (W18DYN)

Write chapter explaining the concept behind CXP code locality of as well as use cases
 (*.chm)
 (W18DYP)

Write a chapter about CXP layouts and the RENDER/SECTION commands.
 (*chm*chm)
 (W18DYQ)

Write chapter about locale support in CXP.
 (*.chm)
 (W18DYS)

Write chapters about web server based and standalone CXP
 (*.chm)
 (W18DYU)

##### Fixes/Changes
Correct problem loading the "Interactive" layout when the Workbench is restarted after it was closed while a different layout was active.
 (xppworkbench.exe)
 (W18D1C)

Ensure that the maximum startup size chosen by the Xbase++ Workbench is full hd. This will avoid a super wide XWB instance on dual hd or quad hd screens.
 (xppworkbench.exe)
 (W18DXF)

Correct the documentation to reflect the renaming of aspp18?.dll to aspapi?.dll.
 (*.chm)
 (W18DXH)

Correct the mouse position reported for xbeM_LbUp events in XbpBrowse objects configured with a top/left origin.
 (xppdui.dll)
 (W18DY1)
 
 (PDR7034)

Correct message shown when debugging projects built on another drive: "End Debugging" must be referenced instead of "Reset Program".
 (xppworkbench.exe)
 (W18DYC)

Correct the File() function so that it does not produce a runtime error when passing a large/uninitialized string buffer instead of a legal filename.
 (xpprt1.dll)
 (W18DYW)
 
 (PDR7037)

Verify validity of layout files in user' settings folder to prevent "cannot load layout" problems after a language switch.
 (xppworkbench.exe)
 (W18D1A)

---

#### Build 2.00.992 (closed workitems)

##### New features
Extend the class HttpEndpoint with readonly instance variables :port, :address and :lastError to reflect the socket at which the HttpEndpoint listens. Add the method :isListening() for listening state verification.
 (xpprt2.dll)
 (W18DWR)

Extend the HttpEndpoint :new() method with parameter cAddress to specify the IP address which the endpoint binds to. Allow to pass IP and hostname.
 (xpprt2.dll)
 (W18DWS)

Document the new features of the HttpEndpoint() class. This affects the methods :new(cPost, cAddress) and :isListening() as well as the instance variables :port, :address and :lastError.
 (xpprt2.dll)
 (W18DWY)

##### Fixes/Changes
Ensure the Workbench appears on the correct position the next time it is started when the last position saved of the Workbench was on a secondary monitor.
 (xppworkbench.exe)
 (W18DU3)

Ensure pressing CTRL+TAB in an editor window navigates the edit window tabs.
 (xppworkbench.exe)
 (W18DU7)

Ensure the Workbench switches to the "Standard" window layout when a new project is created via File->New.
 (xppworkbench.exe)
 (W18DUP)

Ensure localized layout files can be used with the Xbase++ Workbench.
 (xppworkbench.exe)
 (W18DUR)

Ensure the Xbase++ Workbench does not crash when loading projects repeatedly.
 (xppworkbench.exe)
 (W18DUX)

Ensure the F1 key displays context-sensitive help for the word currently under the cursor in the Workbench Editor.
 (xppworkbench.exe)
 (W18DUY)

Analyze and fix fatal error situations occuring right after a runtime error. The fatal error only occurs if a SUPER or SUPER:methodName() call is on the callstack.
 (xpprt1.dll)
 (W18DWC)
 
 (PDR7025)

Fix the issue that prevents parameters passed by reference to a COM/ActiveX component being properly
handled if an array is expected on return.
 (ascom10c.dll)
 (W18DWG)
 
 (PDR6853)

Fix issue with Xbase++ specific type detection of date and codeblock values in Json input data for Json2Var().
 (xpprt2.dll)
 (W18DWU)
 
 (PDR7029)

Ensure that the oHttpEndpoint():new() parameter cAddress defaults to the address of the host.
 (xpprt2.dll)
 (W18DWX)

Clarify the ARC documentation that only ids of type BITMAP buffer resources can be used where a resource id of an image type is expected. Also clarify that numeric resource ids can only reference BITMAP buffers in interfaces such as :caption or :addItem().
 (*.chm)
 (W18DTQ)

---

#### Build 2.00.972 (closed workitems)

##### New features
Consolidate the different status bars of the Xbase++ Workbench and rearrange the status bar panels according to the specs in AWI.
 (xppworkbench.exe)
 (W18DSG)

Adapt window arrangements defined in standard and debug layouts to specs in AWI.
 (xppworkbench.exe)
 (W18DT2)

Ensure "Ready" is shown in the status bar when the progress control is not shown/no operation is running. This will give the user more transparency about the Workbench's internal state.
 (xppworkbench.exe)
 (W18DT3)

Add a "Presentation" layout which displays just the editor for code and hides project manager and command window. The primary purpose of that layout is for presentations or code reviews.
 (xppworkbench.exe)
 (W18DTX)

Define the "Interactive" layout as the default for the Xbase++ Workbench when no project is loaded. Switch to the "Standard" layout automatically when a project is loaded or created.
 (xppworkbench.exe)
 (W18DUC)

Document the new layout management and productivity features of the Xbase++ Workbench.
 (xppworkbench.exe)
 (W18DUG)

Replace the existing docking implementation of the Xbase++ Workbench. Primary goal is utmost transparency about the docking operation and its possible outcome.
 (xppworkbench.exe)
 (W18DUL)

##### Fixes/Changes
Raise a syntax error after a comma when no further element is listed in the JSON array or object.
 (xpprt2)
 (W18DRU)

Raise a syntax error when a object member has no name.
 (xpprt2.dll)
 (W18DRW)

Create the project file project.xpj in lowercase if this file is newly created from a filelist.
 (pbuild.exe)
 (W18DS1)

Properly handle arrays when they are assigned to reference parameters in a COM/ActiveX event handler.
 (ascom10c.dll)
 (W18DUJ)
 
 (PDR6853)

Modify the WebUI so that it uses the POST verb when sending data to the server. POST should be used for all requests that have parameters, where as GET should be used for non-parameterized calls.
 (webui.jswebui.js)
 (W16CP2)

---

#### Build 2.00.951 (closed workitems)

##### New features
Implement JSON decoder ( JsonDecode() ) and add unit tests
 (xpprt2.dll)
 (W18DJJ)

Finalize json parser and write unit test for JsonSimpleParser().
 (xpprt2.dll)
 (W18DNH)

Finalize Var2Json() and add unit tests
 (xpprt2.dll)
 (W18DNJ)

Implement Json2Var() and add unit tests
 (xpprt2.dll)
 (W18DNK)

Document the function JsonDecode()
 (*.chm)
 (W18DNL)

Document the function JsonEncode()
 (*.chm)
 (W18DNN)

Create documentation for function Var2Json() and review unit tests.
 (*.chm)
 (W18DQ9)

Implement the thread local setting SET HASH TO to set the default hash algorithm for Char2Hash().
 (xpprt1.dll)
 (W18DQJ)

Document the new optional parameter nBitLen of Char2Hash( <cString> [,<nBitLen] ) used to determine the hashing algorithm (SHA1/SHA2/SHA3).
 (*.chm)
 (W18DQN)

Document the new command SET HASH TO.
 (*.chm)
 (W18DQP)

Create documentation for new function Json2Var() and review unit tests.
 (*.chm)
 (W18DRA)

##### Fixes/Changes
Fix endian issues with JSON encoder (JsonEncode()) and add unit tests.
 (xpprt2.dll)
 (W18DJH)

Ensure URI passed by parameter to method oHttpClient:new( cUri ) is used transparently without encoding.
 (xpprt2.dll)
 (W18DLR)
 
 (PDR6998)

Add a note to the documentation of SET PRINTER TO (OBJECT) explaining that the printer must support lineprinter mode to be able to use this printing method.
 (*.chm)
 (W18DN2)

The class HttpEndpoint must not send additional HTTP headers after file content was sent via the default static file processor to the client.
 (cxpcore10.dll)
 (W18DNR)
 
 (PDR7004)

Ensure that emails with a length of one character are properly sent using the classes MimeMessage and SmtpClient.
 (asinet10.dll)
 (W18DNS)
 
 (PDR7005)

Resolve the issue where the function RandomKey() returns an empty string on some machines.
 (xpprt1.dll)
 (W18DQ4)
 
 (PDR6491)

Ensure the method oHttpClient:getFile() always writes the entire file content to the harddrive.
 (xpprt2.dll)
 (W18DQ7)
 
 (PDR7019)

Ensure the list of member variables being shown in Object Inspector is not truncated when Chr(10)
characters are present in the values of these member variables.
 (xppdapi.dll)
 (W18DQY)
 
 (PDR7017)

Fix the method oFtpClient:directory() so that correct meta information for file size, date of last file access and file creation is returned.
 (asinet10.dll)
 (W18DRC)
 
 (PDR7020)

Ensure the current selection in the source code editor of the Workbench is not removed when opening the "Find..." dialog.
 (xppworkbench.exe)
 (W17C4R)
 
 (PDR6925)

---

#### Build 2.00.918 (closed workitems)

##### New features
Add the optional parameter bFilter to XmlNode:getNodes().
 (xpprt2.dll)
 (W18DJ1)

Document the optional parameter bFilter for the method XmlNode:getNodes().
 (xpprt2.dll)
 (W18DKP)

Apply final XmlNode documentation review and corrections.
 (xpprt2.dll)
 (W18DKQ)

Clarify the scope of the functions Unicode2Str(), Str2Unicode() and IsUnicode().
 (*.chm)
 (W16CKG)

##### Fixes/Changes
Fix the memory leak that loses 16k of memory per async. HTTP request.
 (xpprt2.dll)
 (W18DHK)
 
 (PDR6985)

Correct the wrong spelling of Betriebssystemfehler in the german xppnat.dll.
 (xppnat.dll)
 (W18DJ2)

Ensure all source files of the current project are closed when a new project is loaded into the Xbase++ Workbench.
 (xppworkbench.exe)
 (W18DJW)
 
 (PDR6989)

Ensure <u> elements are correctly recognized as child elements by the HRF when placed inside paragraphs.
 (xpphrfp.dll)
 (W18DK9)
 
 (PDR6995)

Reset the error state in HttpClient before invoking operating system API function. This is required as some API on Vista and XP do not reset error states in case of API success.
 (xpprt2.dll)
 (W18DKD)
 
 (PDR6990)

Correct random errors in XbpStatusBar:onTimerEvent().
 (xppdui.dll)
 (W18DKR)
 
 (PDR6991)

Ensure XbpBitmap:saveFile() returns failure in low memory situations and does not write partial files.
 (xppui1.dll)
 (W18DKU)
 
 (PDR6994)

Ensure correct parsing of XML CDATA sections.
 (xpprt2.dll)
 (W18DKW)

Consider an API function that returns a NULL pointer instead of a pointer to character string. The EXTERN command shall return NIL in this case. Create a unit-test for validation.
 (xpprt1.dll)
 (W18DLA)

Ensure that the EXTERN command supports passing numeric values as well as character values to parameters declared as STRING. The numeric value is to be treated as a pointer to memory.
 (xpprt1.dll)
 (W18DLD)

Add a note to the EXTERN command's STRING return type. A NULL pointer is returned as NIL.
 (chm)
 (W18DLF)

Add a note to the EXTERN command and its STRING type parameter: A pointer to memory can be expressed by passing numeric values.
 (*.chm)
 (W18DLG)

Ensure no runtime error occurs when starting the Workbench from a directory accessed via an UNC path.
 (xwbbridge20.dllxwbdbcmd20.dll)
 (W18DLH)
 
 (PDR6996)

Ensure that :addParameter() supports URL encoded parameter passing in cases where a POST verb is used. The behavior depends on the content-type: multipart or application/x-www-form-urlencoded will always pass parameter in body.
 (xpprt2.dll)
 (W18DLS)
 
 (PDR6998)

Ensure correct header composition for http request when a charset was assigned using the method HttpMessagePart:setContentCharset()
 (xpprt2.dll)
 (W18DLU)
 
 (PDR6999)

Avoid the runtime error in the HttpClient error management when the Windows API error is higher then 0x7fffffff.
 (xpprt2.dll)
 (W18DNP)
 
 (PDR7002)

Fix non matching token error which occurs with namespaces only. Extend unit test accordingly.
 (xpprt2.dll)
 (W18DNQ)
 
 (PDR6997)

---

#### Build 2.00.906 (closed workitems)

##### New features
Document the XmlSimpleParser() as well as its usage.


 (xpprt2.dll)
 (W18DH7)

Review class XmlNode() and extend unit tests.
 (xpprt2.dll)
 (W18DH9)

Extend the function RemoveDir() so that if required, folders containing subfolders or files are automatically deleted.
 (xpprt1.dll)
 (W18DHD)

Document the new parameter lForce of the function RemoveDir()
 (xpprt1.dll)
 (W18DHL)

Add the new method :getDate() to the class MimeMessage.
 (asinet10.dll)
 (W18DHP)

Document the method MimeMessage:getDate().
 (*.chm)
 (W18DHW)

Document the XMLNode class.
 (xpprt2.dll)
 (W18DJR)

##### Fixes/Changes
Remove the reference to xtbase.dll from the XbToolsIII documentation. Refer to xbtbase1.dll or xbtbase2.dll instead.
 (*.chm)
 (W18DH2)

Ensure no controls placed on the design form get deleted when rearranging controls via the form designer's "Tab Order" dialog.
 (xppfd.exe)
 (W18DHJ)
 
 (PDR6702)

Ensure method XbpBitmap:loadFile() does not crash the application when running into low memory situations and simply returns failure instead. Note: the image buffer of a 5000x5000 pixel true color image requires over 100Mb of memory. Uncompression and OS-level memory requirements may easily triple this number. It is recommended to use scaled-down versions of such large images when possible.

 (xppui1.dll)
 (W18DHN)
 
 (PDR6737)

The text-mode debugger (xppdbg.exe) uses expressions using function CtoD() for editing date values in the variable monitor. The date value, however, is in system format and StoD() must be used instead.
 (xppdbg.exe)
 (W18DHR)
 
 (PDR6986)

Add a note to the RemoveDir() documentation: The function fails if a file or folder was opened by
another process. FError() returns the error codes 32 (sharing violation) or 145 (directory not empty).
 (*.chm)
 (W18DHS)

Remove the redundant wording in the method descriptions of class MIMEMessage.
 (*.chm)
 (W18DJD)

Add a table of possible HTTP status codes to the HttpClient:getStatusCode() documentation.
 (*.chm)
 (W18DJK)

Remove the redundant method :getAllHeaders() in the MimeMessage documentation.
 (*.chm)
 (W18DJS)

In the documentation clarify that the function MemoTran() uses only the first character of the parameters cNewHardCR and cNewSoftCR. This is Clipper compatible behavior.

 (*.chm)
 (W18DG7)
 
 (PDR6980)

---

#### Build 2.00.886 (closed workitems)

##### New features
Document the method HttpClient:setUserAgent().
 (*.chm)
 (W17DGT)

Document the method HttpClient:getStatusText().
 (*.chm)
 (W17DGU)

Document the function XML2Var().
 (*.chm)
 (W18DHA)

Add a note to the documentation of the HttpClient class explaining that the security protocols used are operating system-dependent.
 (*.chm)
 (W18DHF)

Document the function Var2XML().
 (*.chm)
 (W18DHG)

Document the function BinaryName()
 (xpprt1.dll)
 (W18DHH)

##### Fixes/Changes
When having POST as the verb defined use the Content-Type application/x-www-form-urlencoded in case no content type is set.
 (xpprt1.dll)
 (W17DGK)

Rephrase the "up-to-date" check message of the Xbase++ Workbench so that it is clear that the operation completed.
 (xppworkbench.exe)
 (W17DGN)
 
 (PDR6973)

When a file download via :getFile() fails the reponse content shall be available via oHttpResponse:getContent() even if the download is incomplete.
 (xpprt2.dll)
 (W17DGP)

Ensure HttpClient:send() does not hang when specifying incorrect user credentials via :setAuthorization() prior to accessing a protected resource.
 (xpprt2.dll)
 (W17DGQ)

Ensure the "end debugging" command for terminating a client app running in the debugger does not crash the Workbench.
 (xppdbgk.dll)
 (W17DGY)
 
 (PDR6976)

Ensure files with an extension other than .txt can be dropped into XbpSLE objects.
 (xppui1.dll)
 (W18DG4)
 
 (PDR6977)

Fix possible IDSC runtime errors on HttpClient busy notifications

 (xpprt2.dll)
 (W18DG9)
 
 (PDR6981)

Reduce the amount of data written into the update log file. This may speed up the Xbase++ update process.
 (msi)
 (W17DAL)

---

#### Build 2.00.875 (closed workitems)

##### New features
Implement the class HttpMessagePart
 (xpprt2.dll)
 (W17DDB)

Document the HttpMessage class for HTTP parameter and query string processing.
 (xpplang20.chm)
 (W17DFH)

Document the HttpMessagePart class for specifying HTTP headers and (multi-part) content.
 (xpplang20.chm)
 (W17DFK)

Document the HttpClient class used for sending HTTP request messages and receive HTTP response messages.
 (xpplang20.chm)
 (W17DFL)

Document the HttpRequestMessage() class which represents the HTTP request message data.
 (xpplang20.chm)
 (W17DFP)

Document the HttpResponseMessage() class representing the HTTP response message including status code/text and headers.
 (xpplang20.chm)
 (W17DFR)

Remove the examples for LoadFromURL() from the product samples\asinet directory. LoadFromURL() is deprecated and HttpClient() shall be used instead.
 (samples)
 (W17DFS)

Mark function LoadFromURL() as deprecated.

Note: Add single-line comment on HttpClient usage.
 (xpplang20.chm)
 (W17DFT)

Review usage patterns of HTTP client feature and ensure HttpClient() class examples are correct.
 (awi)
 (W17DFW)

Clarify the usage of the /i compiler switch and the INCLUDE= setting in .XPJ files.
 (*.chm)
 (W17DGD)

Implement the HttpRequestMessage class
 (xpprt2.dll)
 (W17DGG)

Implement the HttpResponseMessage class
 (xpprt2.dll)
 (W17DGH)

Implement the HttpClient class
 (xpprt2.dll)
 (W17DGJ)

Implement the HttpMessage class
 (xpprt2.dll)
 (W17DDA)

##### Fixes/Changes
Correct the text-mode console so that CTRL key combinations such as CTRL+S are processed properly on Windows 10.
 (xpprt1.dll)
 (W17DFC)

---

#### Build 2.00.853 (closed workitems)

##### New features
Extend the class FtpClient to support passive mode connections.
 (asinet10.dll)
 (W16CJC)

Implement an automatic re-query of an SQL SELECT result-set when DbRefresh() is executed.
 (pgdbe.dll)
 (W17DC2)

Document the UTF8 conversion helpers Char2UTF8() and UTF82Char()
 (xpprt1.dll)
 (W17DC3)

Extend the function OS( OS_DESCRIPTION) to return the version instead of the major.minor version number on Windows 10 to ensure that the OS() function can be used to identify the different Windows 10 updates. See PDR 6953 for details.
 (xpprt1.dll)
 (W17DCD)

Create raw documentation for SCATTER NAME/ GATHER NAME commands.
 (xpplang20.chm)
 (W17DCR)

Implement method :createDir() of class FTPClient for creating a directory on the remote server.
 (asinet10.dll)
 (W17DCS)

Implement method :removeDir() of class FTPClient for removing a directory on the remote server.
 (asinet10.dll)
 (W17DCT)

Implement method :curDir() of class FTPClient for changing the current directory on the remote server.
 (asinet10.dll)
 (W17DCU)

Implement method :directory() of class FTPClient for listing the directories on the remote server.
 (asinet10.dll)
 (W17DCW)

Implement method :putFile() of class FTPClient for uploading a local file to the remote server.
 (asinet10.dll)
 (W17DCX)

Implement method :getFile() of class FTPClient for downloading a file from the remote server.
 (asinet10.dll)
 (W17DCY)

Document changed behavior of OS() function: the version information has 4 digits since Windows 10 and Windows Server 2016
 (*.chm)
 (W17DDQ)

Extend the SQL browse sample to illustrate editing records. The goal is to show how easy it is to mix SQL query and ISAM edit/business logic.
 (samples)
 (W16CGS)

##### Fixes/Changes
Ensure the websocket client properly handles the case when a ping message is received.
 (xpprt2.dll)
 (W17C3W)
 
 (PDR6899)

Correct the issue causing an invalid target to be created when a file is added via the "Neue Datei hinzufuegen"- Option in the Xbase++ Workbench german edition.
 (xppworkbench.exe)
 (W17DB1)
 
 (PDR6950)

Correct typo in the German version of the ..\basics\dll\main.exe sample.
 (samples)
 (W17DB3)

Ensure SetMode() correctly preserves existing screen content on Windows 10 when resizing a text-mode console window.
 (xpprt1.dll)
 (W17DC1)
 
 (PDR6955)

Ensure mouse events work correctly in the text-mode console window on Windows 10 when mouse events are enabled via SetMouse(.T.)
 (xpprt1.dll)
 (W17DCP)

Ensure that a DbRefresh() reloads the data from disk or server.
 (asrdbc10.dll)
 (W17DDC)
 
 (PDR5117)

---

#### Build 2.00.840 (closed workitems)

##### New features
Reengineer the whole samples/basics/extdll samples to use new EXTERN command.

 (samples)
 (W17C2S)

Add possibility to automatically add a target to the current project for the sample code contained in an asset's readme file.
 (asset)
 (W17DAY)

Group asset files and folders under a separate "Assets" node in the project manager of the Workbench.
 (xppworkbench.exe)
 (W17DBG)

##### Fixes/Changes
Ensure no runtime error results when destroying an XbpHTMLWindow object from within an event handler of an associated HTML element.
 (xppwui.dll)
 (W17C99)
 
 (PDR6941)

Correct the issue in XbpBrowse:addColumn() which prevents owner-drawn columns from displaying correctly.
 (xppdui.dll)
 (W17DA9)
 
 (PDR6946)

Ensure asset files are added with the correct path to the project when the corresponding target resides in a sub-folder of the project folder.
 (xppworkbench.exe)
 (W17DAA)

Ensure copy & paste can be used in the readme file displayed when an asset is added to a target.
 (asset)
 (W17DAC)

Ensure the transaction status is properly maintained by the DacSession when being connected to a 
PostgreSql server. This affects the methods :beginTransaction(), :rollbackTransaction() and :commitTransaction().
 (pgdbe.dll)
 (W17DAF)
 
 (PDR6942)

Extend the ACE32 client dll and ADS Server compatibility matrix in the documentation to clarify that the pattern shown in the table can be extended for later versions.
 (*.chm)
 (W17DAG)

Ensure methods :insert() and :pasteMarked() of XbpMLE objects can be use to insert more than 32K characters.
 (xppui1.dll)
 (W17DAH)
 
 (PDR6305)

Correct the "New..." dialog of the Workbench so that it no longer uses a beveled border.
 (xppworkbench.exe)
 (W17DBH)

Speed up the update process by omitting debug and verbose output in MSI log file.
 (asget.exe)
 (W14A1G)

---

#### Build 2.00.832 (closed workitems)

##### New features
Implement the date conversion function DtoJ()
 (xpprt1.dll)
 (W17C7D)

Implement the date conversion function JtoD()
 (xpprt1.dll)
 (W17C7F)

Ensure the Workbench displays a readme file packaged with an asset after adding the asset to a target.
 (xppworkbench.exe)
 (W17C9D)

##### Fixes/Changes
Review comments in the code of the Directory Watcher asset.

 (asset)
 (W17C37)

Correct XbpBrowse and XbpQuickBrowse so that support for touch gestures can be disabled via :inputMode.
 (xppdui.dll)
 (W17C41)
 
 (PDR6931)

Ensure the :stableBlock in XbpBrowse objects is evaluated after the last navigation is performed in :forceStable(). Currently, the stable block may be evaluated when the browse cursor is at an incorrect position.
 (xppdui.dll)
 (W17C42)
 
 (PDR6932)

Extend the XbpFontDialog class so that font style, weight and character set can be preselected.
 (xppdui.dll)
 (W17C4K)

Correct the issue in :addColumn(), which causes XbpBrowse objects to behave incorrectly when using touch input.
 (xppdui.dll)
 (W17C4X)
 
 (PDR6929)

Correct vertical scroll bar positioning in XbpBrowse objects when using :softTrack ("soft tracking").
 (xppdui.dll)
 (W17C4Y)
 
 (PDR6930)

Extend the method Html3:getFile() so that the content of a file can be accessed by filename.
 (waa1srv.exe)
 (W17C7A)
 
 (PDR6935)

Make sure the item "Open in Browse" in the context menu of the devwebserver opens the initial page in the webbrowser, regardless of which browser is being used.
 (xppworkbench.exe)
 (W17C7B)

Ensure that CXP pages started via the option "Run in Webbrowser" use the correct parameters as specified via "Environment Options -> Web Applications".
 (xppworkbench.exe)
 (W17C7S)

Correct the problem causing hang-ups or errors in the Workbench when closing the application while a webbrowser is still open (the option "Run in Webbrowser").
 (xppworkbench.exe)
 (W17C7T)

Investigate into the root cause why date/timestamp field values are handled as string if passed to a non SQL function such as year().
 (asrdbc10.dll)
 (W17C9K)
 
 (PDR6940)

Ensure an asset that has multiple versions appears only once in the asset browser of the Workbench.
 (xwbsteps.dll)
 (W17C9Q)

Review existing USQL core and ensure that engine uses the SET DECIMAL setting for calculated floating point values. PDR 6896 with its wrong aggregate results is a symptom of that issue.
 (asrdbc10.dll)
 (W17C9W)
 
 (PDR6896)

Correct the Workbench so that debugging CXP pages works correctly when using Windows 10 Anniversary Update and later versions.
 (xppworkbench.exe)
 (W16CNP)
 
 (PDR6919)

---

#### Build 2.00.817 (closed workitems)

##### Fixes/Changes
Extend the Directory Watcher asset so that a wildcard ("*") is the default value when no filename is passed to the method FileWatcher:bindFile().
 (asset)
 (W17C32)

Avoid duplicate dll/exe target creation in case TARGET_DIR is set in the project file.
 (pbuild.exe)
 (W17C34)
 
 (PDR6911)

Added a clarification to DacSession:setDefault() explaining that session objects have thread-local scope in most application scenarios.
 (*.chm)
 (W17C39)

Correct spelling errors in the CXP error page.

 (cxpcore10.dll)
 (W17C4C)

Correct the problem in the XbpHTMLWindow class which causes a hang-up or stall when switching focus between the elements in an HTML form.
 (xppwui.dll)
 (W17C4G)
 
 (PDR6920)

Fix an issue that prevents the last project from being restored by the Xbase++ Workbench after an update.
 (xppworkbench.exe)
 (W17C4H)
 
 (PDR6918)

Fix the issue that prevents the resource compiler to accept more then one include path via command line.
 (arc.exe)
 (W17C4J)
 
 (PDR6921)

Properly extract and display the error callstack from the xpperror.log file even if the log file contains a null byte.
 (xppworkbench.exe)
 (W17C4L)
 
 (PDR6905)

Correct the issue in the Set() function which may cause a trailing 0 character to be inserted into the device or file names used with SET PRINTER TO and SET ALTERNATE.
 (xpprt1.dll)
 (W17C4P)
 
 (PDR6928)

Show the timestamp when a build has finished in the message tab of the Workbench.
 (pbuild.exe)
 (W17C4Q)

Fix the issue that the selection in the command window tab can not be copied to the clipboard. CTRL+c copies the last line that was displayed in the tab Massages, Search Results or Runtime Error Callstack.

 (xppworkbench.exe)
 (W17CY2)

Correct the documentation regarding availability of the Microsoft HTML Help Workshop in the "Online Help" chapter. Add a corresponding note to the htmlhelp.exe example.
 (*.chm)
 (W17C1P)

---

#### Build 2.00.812 (closed workitems)

##### New features

##### Fixes/Changes
Analyze and resolve the Xbase++ Workbench hangup when a new file is saved to disk.
 (xppworkbench.exe)
 (W17C33)
 
 (PDR6908)

---

#### Build 2.00.807 (closed workitems)

##### New features
Extend DllPrepareCall() documentation to conform with the new typed interface and callback capabilities.
 (*.chm)
 (W17C2K)

Extend DllExecuteCall() documentation to conform with the new typed interface and callback capabilities.
 (*.chm)
 (W17C2L)

Document new DllCallback() class and provide a sample using the EXTERN command.
 (*.chm)
 (W17C2N)

Document new EXTERN command.
 (*.chm)
 (W17C2P)

Extend pbuild.exe to support INTERMEDIATE_DEBUG and INTERMEDIATE_RELEASE defines. They are used to specify where .obj and .res files are created for debug and release builds.
 (pbuild.exe)
 (W17C2U)

Add the defines "INTERMEDIATE_DEBUG = .debug" and "INTERMEDIATE_RELEASE = .release" to the workbench's target templates to ensure that new targets automatically manage their intermediate files in separate sub directories.
 (workbench templates)
 (W17C2W)

##### Fixes/Changes
Add site.layout to the event-management project file.
 (samples)
 (W17C1R)

In the WAA documentation correct the default installation paths to c:\program files[ (x86)]\Alaska Software\waa20 for binary data. Also, those parts of the WAA that require read/write credentials are installed at a different location c:\users\<username>\Xbase++\waa.
 (*.chm)
 (W17C1Y)

Remove the /ga flag from the Xbase++ Workbench project templates to avoid unnecessary ANSI to OEM conversion.
 (templates)
 (W17C24)

Mark the DLLFUNCTION command as deprecated in the Xbase++ help.
 (*.chm)
 (W17C2A)

Mark the function DllCall() as deprecated in the Xbase++ help.
 (*.chm)
 (W17C2C)

Add note to DllPrepareCall() and DllExecuteCall() explaining that they are low level, and that the EXTERN command should be used instead.
 (*.chm)
 (W17C2J)

Allow a semicolon separated path list for the project file's INCLUDE definition.
 (pbuild.exe)
 (W17C2X)
 
 (PDR6578)

Correct the code examples of the class DacSession in the Xbase++ help. Include dac.ch instead of dac20.ch.
 (*.chm)
 (W17C2Y)

Correct the issue in XbpFileDialog which might cause application slow-down over time due to an internal handle leak.
 (xppui1.dll)
 (W17C3B)
 
 (PDR6897)

Adapt docs. on XbpBitmap:hasAlphaChannel to reflect new behavior regarding alpha channel-support for Windows Bitmap files.
 (*.chm)
 (W17C3D)

Ensure that parameters with blanks are properly passed to user defined tools of the Xbase++ Workbench
 (workbench.exe)
 (W17C3N)

Identify and resolve the root cause why Xbase++ GUI applications may fail to startup on some Windows 10 Creators Update (Windows Version 1703 or higher) installations.
 (xppui1.dll)
 (W17C3S)
 
 (PDR6904)

Ensure that the Xbase++ websocket implementation conforms with RFC 6455, specifically with handling the mask bit and masking the payload.
 (xpprt2.dll)
 (W17C3U)
 
 (PDR6898)

Resolve possible stack overflow errors when converting large (>1MB) character strings from or to UTF8
 (xpprt1.dllpgdbe.dll)
 (W17CYD)
 
 (PDR6878)

Reimplement the file save operation so that the original file is temporarily backed up before it is overwritten.
 (xppworkbench.exe)
 (W17CYF)

Change XbpBitmap:draw() so that it ignores alpha channel information (transparency) in 32bpp Windows BMP files by default. The Windows BMP format is not well defined in this regard and too many image creators do not correctly initialize the corresponding parts of the image.
 (xppui1.dll)
 (W17C1Q)
 
 (PDR6886)

---

#### Build 2.00.785 (closed workitems)

##### New features
Resolve performance issues when seeking in ISAM emulated orders. Add unit tests to verify seek performance of the PostgreSQL ISAM emulation against a shared CDX, non - client/server scenario. Test must fail if PostgreSQL ISAM performance is not better than a CDX shared scenario.
 (pgdbe.dll)
 (W16CUN)

Design and implement the positional interface for the PostgreSQL ISAM emulation. Ensure via unit test that DbPosition() and DbGoPosition() behave such as it is with the FOXCDX or the DBFNTX storage engines.
 (pgdbe.dll)
 (W17CW9)

Add the member variable :driverName to the class XbpPrinter

 (xppui1.dll)
 (W17CYG)

Extend the XbpHTMLWindow documenation and clarify that HTML and CSS content must always be ANSI or UTF-8-encoded.



 (*.chm)
 (W16CTT)

##### Fixes/Changes
Resolve an issue where the debugger process dies after a certain amount of time when hosting a debuggee.
 (xppdbgk.dll)
 (W17CX3)
 (PDR6875)

Ensure the debugger in the Xbase++ Workbench correctly handles the case that inspecting an ACCESS variable causes the client process to exit.
 (xppworkbench.exe)
 (W17CY1)
 (PDR5520)

Fix the Runshell error handling when the 5th parameter aStdHandles is passed and the cProgram can not
be found.
 (xpprt1.dll)
 (W17CYL)
 (PDR6880)

Correct the XbpHTMLStyle class so that no runtime error occurs when the Xbase Part using the style is reconfigured via the :configure() method.
 (xppwui.dll)
 (W17CX7)

Extend the HTML Xbase Part assets so that the ambersand character (&) can be used as a shortcut denominator in captions.
 (asset)
 (W17CX9)

Ensure shortcuts such as CTRL+a work only on the respective UI element. Currently, shortcuts used in the Object Inspector or in the expression window may affect the source code in the editor.
 (xppworkbench.exe)
 (W17CYA)

Correct the runtime error in the Xbase++ Workbench when pressing a key or double-clicking in the debugger's variable list and no variables are shown.
 (xppworkbench.exe)
 (W17CYR)

Correct typo and misspelled link in the documentation on XbpPrinter:spoolFormat.
 (*.chm)
 (W17CYX)

---

#### Build 2.00.779 (closed workitems)

##### New features
Add function DbDestroy() to the data-definition-language (DDL) to delete an ISAM emulating table programmatically by the underlying DatabaseEngine.

 (xpprt1.dll)
 (W16CWL)

##### Fixes/Changes
Correct the calculation of the the column widths of the grids displayed in the debugger's auxilliary views. These may become smaller as the views get refreshed in a debugging session. 

 (xppworkbench.exe)
 (W16CTU)
 (PDR6868)

Correct debugger issue where debugging codeblocks and inspecting variable values crashes the client application and/or the debugger.
 (xppdbgk.dllxppdapi.dll)
 (W16CUC)
 (PDR6874)

Correct the Xbase++ debugger kernel so that breakpoints set in a calling context halt the debuggee after the STEP BACK (step out) command is used.
 (xppdbgk.dll)
 (W16CWG)
 (PDR6865)

Resolve issue where a replace operation may force a runtime error right after an append in exclusive mode of the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W16CWJ)
 (PDR6840)

Ensure that DllExecuteCall() allows NIL to signal NULL for all reference parameter types. If passed by value, only character, object and codeblock must support NIL to signal no input value.
 (xpprt1.dll)
 (W16CWQ)
 (PDR6864)

Correct the STEP BACK (step out) command of the Xbase++ debugger so that execution halts in the current context if the context was called recursively. Currently, the debuggee is halted only after the recursion has completed.
 (xppdbgk.dll)
 (W16CWR)
 (PDR6866)

Correct the debugger kernel so that a "step into" command stops the debuggee in the calling function or method if the current line contains a RETURN statement.
 (xppdbgk.dll)
 (W16CWT)
 (PDR6867)

Correct the callstack view in the Workbench debugger so that the current context (callstack level) is indicated correctly, even when debugging a function that is calling itself recursively.
 (xppworkbench.exe)
 (W17CW1)
 (PDR6869)

Correct the "step over" debugger command so that execution indeed stops after the current line when the cursor is on a line calling the current procedure recursively. Currently, the "step over" command behaves as if "step into" was executed, and execution stops in the first line of the current procedure.
 (xppdbgk.dll)
 (W17CW3)
 (PDR4692)

Fix race condition due to statement leak which leads the PostgreSQL server to hang.
 (pgdbe.dll)
 (W17CX1)
 (PDR6625)

Resolve issues where a filter condition may lead to a runtime error when executing GO TOP with the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W17CX2)
 (PDR6622)

Correct the XbpTreeView class so that tree view items can be manipulated with a stylus.
 (xppui1.dll)
 (W17CXB)
 (PDR6871)

Add a class method :setBehavior() to the XbpBrowse class to allow configuring the navigational behavior of all browse objects.
 (xppdui.dll)
 (W17CXH)
 (PDR6873)

Resolve IDSC or stall with 1-digit port in connection string of PostgreSQL DatabaseEngine. Add unit test.
 (pgdbe.dll)
 (W17CXJ)
 (PDR6861)

Resolve issue with runtime error on PACK using PostgreSQL ISAM emulation. Add unit test.
 (pgdbe.dll)
 (W17CXK)
 (PDR6856)

Resolve IDSC when opening ISAM table w/ SQL result set open. Add unit test.
 (pgdbe.dll)
 (W17CXL)
 (PDR6848)

Fix invalid return value of DacSession():executeQuery().
 (adac20b.dll)
 (W17CXN)
 (PDR6847)

Resolve issue with empty resultsets and invalid EOF() and Found() states. Extend existing unit test.
 (pgdbe.dll)
 (W17CXP)
 (PDR6827)

Fix issue with default precision handling for aggregate results. Add unit test to cover aggregate result type handling.
 (pgdbe.dll)
 (W17CXQ)
 (PDR6824)

Fix invalid Recno() and Eof() state after ZAP/DbZap() with PostgreSQL ISAM emulation
 (pgdbe.dll)
 (W17CXR)
 (PDR6819)

Resolve issue with wrong record number in empty workarea if all records get filtered out by the FOR expression of the current order. Extend unit test.
 (pgdbe.dll)
 (W17CXS)
 (PDR6818)

Resolve issues where OrdListRebuild() may run into an internal error with the PostgreSQL ISAM emulation.
 (pgdbe.dll)
 (W17CXT)
 (PDR6808)

Fix the issue where creating an index with same name as an open index yields error while the PGDBE is trying to update the seek procedure. Extend unit test.
 (pgdbe.dll)
 (W17CXU)
 (PDR6806)

Correct the PostgreSQL documentation regarding the numeric precision and scale calculation.
 (pgdbe.dll)
 (W17CXW)
 (PDR6804)

Resolve the issues where adding an index tag to an existing bag leads to invalid sql plan. Extend unit test also.
 (pgdbe.dll)
 (W17CXX)
 (PDR6801)

Resolve issues where SELECT Max(<charfield>) yields incorrect results with the PostgreSQL DatabaseEngine.
 (pgdbe.dll)
 (W17CXY)
 (PDR6767)

Ensure the debugger tool tips are displayed correctly when using the "Adjust the size of text and other display items" system option under Windows 10.
 (xppworkbench.exe)
 (W15B7X)
 (PDR6722)

Investigate and fix the issue in the Xbase++ Workbench which sometimes causes an error message to appear ("canvas drawing error") when building or debugging an application.

 (xppworkbench.exe)
 (W16CTK)

Correct the example code in the "Using northwind programmatically" programming guide chapter in the PGDBE documentation: the session object used with an SQL SELECT must be specified in parentheses.
 (*.chm)
 (W16CTR)

Output a warning when attempting to load executables containing name tokens such as "install" or "setup" into the debugger. This is required as Windows handles executables with these names differently and may not allow debugging.
 (xppworkbench.exe)
 (W16CUR)

Correct product sample readme files to conform to the specifications regarding content and format.

 (samples)
 (W16CWP)

Reduce flicker in the context windows of the debugger when stepping through the code. The callstack window, for example, flickers excessively when the callstack is large.
 (xppworkbench.exe)
 (W17CWW)

Ensure xppdui.dll is exported to the \runtime folder by the local makefile. And remove xppprof.dll, eventspy.dll a and memwatch.dll from the runtime folder of the installed product.

 (*.msi)
 (W17CWY)

---

#### Build 2.00.769 (closed workitems)

##### New features
Maintain asac.log in the users documents\xbase++\.logs folder.
 (xppworkbench.exe)
 (W16CTQ)

Ensure that all datatypes from types.ch are properly supported by the USQL local engine (embedded SQLite).
 (asrdbc10.dll)
 (W16CU4)

Add readme to the styled combo box example for the XbpHTMLStyle class to describe the rationale behind the sample.
 (samples)
 (W16CU7)

Extend DLLCall() with an optional DLL_CALLMODE_RESTOREFPU mode to ensure that called code is not affecting FPU status of the Xbase++ application.

 (xpprt1.dll)
 (W16CUB)

##### Fixes/Changes
Investigate and resolve issue why halting a running debuggee (CTRL+S) takes such a long time to complete under Windows 10 Anniversary Update.
 (xppdbgk.dll)
 (W16CNQ)
 (PDR6857)

Correct runtime FPU control word management so that calls to misbehaving API or printer driver code does not affect rounding behavior.
 (xpprt1.dll)
 (W16CT1)
 (PDR6678)

Ensure the scroll bars in XbpBrowse and XbpQuickBrowse objects can be operated with the finger, even after tapping the data area of the browse.
 (xppdui.dll)
 (W16CT3)
 (PDR6822)

Correct the XbpQuickBrowse class so that it works correctly with a top/left origin setting.
 (xppdui.dll)
 (W16CT4)
 (PDR6852)

Correct the XbpToolBar class so that no runtime error occurs when the first item has an icon image.
 (xppdui.dll)
 (W16CT7)
 (PDR6754)

Add code to the XbpPrinter for ensuring that the current FPU settings are reset after communicating with a printer driver.

 (xppui1.dll)
 (W16CTX)
 (PDR6854)

Correct the XbpHTMLStyle class so that the output is positioned correctly when used in conjunction with the XbpComboBox class.
 (xppwui.dll)
 (W16CU2)
 (PDR6860)

Correct the issue in the Workbench debugger which may cause runtime errors in the IDE after resuming the client application after stopping at a breakpoint.
 (xppdapi.dll)
 (W16CUG)
 (PDR6646)

Correct the Workbench debugger so that executables can be debugged which reside in a path containing Umlaut characters

 (xppworkbench.exe)
 (W16CUH)
 (PDR6639)

Fix SQLite type affinity related PDR 6855. Extend the existing test suite to ensure correct behaviour according to SQLite spec./doc.
 (asrdbc10.dll)
 (W16CUJ)
 (PDR6855)

Resolve issue where SQL SELECT operations against local tables may cause a runtime error (internal datastructures corrupted)
 (adac20b.dll)
 (W16CUK)
 (PDR6762)

The header files in the auto-dependency section must be normalized relative to the target.
 (pbuild.exe)
 (W16CUL)
 (PDR6851)

Resolve DACSqlStatement: No instances allowed for this class error and extend the test suite to cover USQL with ADSDBE also.
 (adsutil.dll)
 (W16CUQ)
 (PDR6815)

Remove implicit type negotiation of USQL.
 (asrdbc10.dll)
 (W16CUY)
 (PDR6757)

Ensure strings used with HTML/CSS-based Xbase Parts such as XbpCommandButton are converted to ANSI when the application uses an OEM charset (automatic OEM/ANSI conversion). 

 (xppwui.dll)
 (W15B3U)
 (PDR6712)

Remove the commandline switch /rc from the resource compiler executable and documentation.
 (arc.exe)
 (W16CT2)

Validate for the correct interface when a XmlMapper is passed as second parameter to Var2Xml()
 (xpprt2.dll)
 (W16CTW)

Correct the source code sample in the chapter "Programmatic reference - dbfupsize.dll"
 (pg20.chm)
 (W16CUA)

Ensure that SELECT ... INTO ARRAY aData returns a multi dimensional array for fieldcount 1 - N and an empty array for an empty result set. Review related unit-tests.
 (asrdbc10.dll)
 (W16CUS)

Review USQL unit tests with respect to the revised type system and ensure that the core types are properly validated.
 (adac20b.dll)
 (W16CUX)

---

#### Build 2.00.762 (closed workitems)

##### New features
Add alternative interfaces for loading images used in the HTML/CSS stream of an XbpHTMLStyle object. Currently, images must be Base64-encoded and defined via a :data URI scheme.
 (xppwui.dll)
 (W16CJT)

Ensure the project manager restores the collapse/expand state.
 (xppworkbench.exe)
 (W16CND)

Extend Workbench pre-defined macros to support all directories from the "Environment options" directories dialog.
 (xppworkbench.exe)
 (W16CNF)

Extend the DLL_TYPES with unsigned 16 and unsigned 32 bit types. Extend the unit-test to cover the entire range of possible values as parameter, reference parameter and return value.

 (xpprt1.dll)
 (W16CNR)

Add a function BinaryName() to identify the execution context. The function returns the name of the binary (exe or dll) executing the function.


 (xpprt1.dll)
 (W16CNX)

Extend the DLL_TYPES with signed and unsigned 64 bit types. Extend the unit-test to cover the entire range of possible values as parameter, reference parameter and return value.
 (xpprt1.dll)
 (W16CPK)

Add a control for indicating busy state to the Xbase++ Workbench.
 (xppworkbench.exe)
 (W16CQB)

The workbench must maintain logfiles in the user's documents folder under Xbase++\.logs. The folder Xbase++\logs becomes obsolete.
 (xppworkbench.exe)
 (W16CRW)

Add optional feature "Asset Repository" to the installation package. The feature is a child of "Xbase++ 2.0 for windows". Installation is done to the users documents folder "Xbase++\.assets".
 (xpp*.msi)
 (W16CH3)

##### Fixes/Changes
Add a resource setting to configure round() behavior according to PDR 6678.
 (xpprt1.dll)
 (W16CLL)
 (PDR6678)

Ensure that mails containing a line starting with a dot are send completly instead of as a fragment by the SmtpClient class. See PDR 6823.
 (asinet10.dll)
 (W16CNT)
 (PDR6823)

Ensure that the XbpColumn class correctly respects the XBP_PP_ORIGIN presentation parameter when computing the position of the header and footer elements.
 (xppdui.dll)
 (W16CPJ)
 (PDR6828)

Fix handle leak in PGDBE when performing SELECT queries and extend the unit test to cover that scenario. See PDR 6834
 (pgdbe.dll)
 (W16CR1)
 (PDR6834)

Highlight new content in the documentation using the color dark red.
 (xppref.css)
 (W16CJR)

Ensure the XbpImageListBox control conforms to our coding style.
 (asset)
 (W16CL2)

Ensure that asget writes error messages to stdout. This enables the workbench to display the error message.
 (asget.exe)
 (W16CL7)

Extend exisiting Workbench template mechanism in such a way that new templates can be easily added by the user
 (xppworkbench.exe)
 (W16CL9)

Ensure XbpPanelContainer and XbpCollapsiblePanel classes and associated files conform to our coding style.
 (asset)
 (W16CLC)

Ensure XbpHTMLStatic class and associated code conform to our coding style.
 (asset)
 (W16CLH)

Ensure the XbpCommandButton class and related files conform to our coding style.
 (asset)
 (W16CLJ)

Ensure the XbpCheckedListBox class and related files conform to our coding style.
 (asset)
 (W16CN1)

Ensure the dialog for managing target-specific assets remembers its current size and position, as well as splitbar position.
 (xppworkbench.exe)
 (W16CN2)

Ensure the "New Items" dialog remembers its current size and position
 (xppworkbench.exe)
 (W16CN3)

Create and add import definition for VFP modernizer to Workbench
 (xppworkbench.exe)
 (W16CNC)

Change "New items" dialog so that the view style (large icons etc.) is restored when the dialog is reopened.
 (xppworkbench.exe)
 (W16CNW)

Modify the event management sample in the CXP sample collection so that it uses the POST verb for transferring data, eg. when saving events.
 (alaska-software.webui.js)
 (W16CP1)

Add a static/non-collapsible panel class to the XbpPanelContainer control.
 (asset)
 (W16CP4)

Extend the styled list box example for the XbpHTMLStyle class so that it better illustrates the usage of the WebUI for customizing an existing Xbase Part.
 (samples)
 (W16CP7)

Ensure the XbpToggleButton class and related files conform to our coding style.
 (asset)
 (W16CPA)

Correct the htmlhelp.exe example so that it displays context-sensitive help when pressing the F1 key.
 (htmlhelp.exe)
 (W16CPC)

Ensure the new project manager target nodes are expanded by default.
 (xwbassochlp20.dll)
 (W16CPD)

Reorganize the closed workitems list in such a way that new features and changes are shown first followed by the list of fixes/corrections
 (changes20.chm)
 (W16CPL)

Ensure that ALINK is able to handle long import library names identical in the first 16 chars.
 (alink.exe)
 (W16CPQ)

Ensure that DLLs using XbpColumn can be unloaded/reloaded. For that, the XbpColumn class init state needs to be independent from module init state.
 (xppdui.dll)
 (W16CPY)

Use global busy indicator when build is in progress.
 (xppworkbench.exe)
 (W16CQ1)

Update "conventions" section in the reference documentation: changes are highlighted in red.
 (convent20.chm)
 (W16CRQ)

---

#### Build 2.00.726 (closed workitems)
Ensure auxiliary windows and editor tool tips appear on the same monitor the Workbench is displayed on.
 (xppworkbench.exe)
 
 (W14A2B)

Extend existing #include documentation to reflect revised search path when looking for files to be included.
 (xpplang20.chm)
 
 (W16CGF)

Ensure License Manager provides comprehensive error information in case activation fails, for example, because there is no Internet connection.
 (xppworkbench.exe)
 
 (W16CGY)

Correct parameter-processing in XbpWindow:setFontCompoundName(); NIL cannot be passed for the <cCompoundName> parameter even though the parameter is optional. See PDR 6732.
 (xppui1.dll)
 
 (W16CJB)

Fix invalid behaviour of function FSize() under multi I/O scenarios. See PDR 6805
 (xpprt1.dll)
 
 (W16CJS)

Correct the English documentation on Unicode2Str(); converting Unicode strings in Big Endian Byte order is not supported.
 (xpplang20.chm)
 
 (W16CKD)

Correct memory leak in XbpHTMLWindow life cycle. See PDR 6796.
 (xppwui.dll)
 
 (W16CKF)

Ensure a visual style assigned to the :visualStyle instance variable can be reset by assigning the value NIL when the part is in init state. See PDR 6809.
 (xppui1.dll)
 
 (W16CKH)

Ensure the function RandomKey properly works with user privileges. See PDR 6491
 (xpprt1.dll)
 
 (W16CLK)

Ensure that mixed case preprocessor directives #pragma and #include are properly visualized in the project manager view. See PDR 6803.
 (xppworkbench.exe)
 
 (W16CLN)

---

#### Build 2.00.721 (closed workitems)
Review and extend testcase to verify that default values of the ghost record are empty when using the PG ISAM emulation.
 (pgdbe.dll)
 
 (W14A3L)

Ensure that parameters of parametrized SQL Statements are passed properly with respect to the different datatypes. Extend the current approach to support type casting.
 (pgdbe.dll)
 
 (W14AHD)

Review and document DacSQLStatement(). Note, description and sample are missing. See also group "SQL" needs to be removed.
 (xpplang20.chm)
 
 (W14APN)

Ensure the WebSocketClient class can connect and establish a websocket connection to https endpoints.

See: rt1\ipc\unit-test
 (xpprt1.dll)
 
 (W16CA1)

Add SSL support to the HttpEndpoint() in such a way that WebHandlers as well as WebSockerHandlers accept secure connections.
 (xpprt2.dll)
 
 (W16CBW)

Fix all known navigational issues of the PostgreSQL ISAM emulation. See PDRs 6773, 6769, 6744, 6789 as well as 6788
 (pgdbe.dll)
 
 (W16CFA)

Fix PDR 6751 where Deleted() returns .F. for records which are deleted.

 (pgdbe.dll)
 
 (W16CFC)

Fix IDSC error when updating field in SQL result set which is read-only. See PDR 6745

 (pgdbe.dll)
 
 (W16CFD)

Fix upsize process to handle FOR condition properly. See PDR 6734

 (pgdbe.dll)
 
 (W16CFF)

Ensure that asac.exe properly handles "no internet connection" scenarios and provides a meaningful error message in this case.
 (asac.exe)
 
 (W16CGW)

Correct typo "haeder" in header files generated by tlb2ch.exe.
 (tlb2ch.exe)
 
 (W16CHF)

Properly handle the case when the value INVALID_SOCKET is passed to the function SocketSendTo() or SocketRecvFrom(). See PDR 6797.
 (xpprt1.dll)
 
 (W16CHG)

Add a FOXDBE specific DbInfo() define to retrieve the table codepage.
 (foxdbe.dll)
 
 (W16CHK)

Fix the infinite loop issue derived from testcase of PDR 6773
 (pgdbe.dll)
 
 (W16CHT)

Fix the incorrect BOF issue derived from testcase of PDR 6744
 (pgdbe.dll)
 
 (W16CHU)

---

#### Build 2.00.710 (closed workitems)
The Update Manager dialog should be shown in case no internet connection is available.
 (xppworkbench.exe)
 
 (W14A41)

The list of OEM fonts available for selection in the "Editor Settings" dialog of XppWorkbench is incomplete. Correct the list of OEM fonts available for selection.
 (xppworkbench.exe)
 
 (W14A4F)

Correct the devwebserver to support debugging of file upload. See PDR 6785
 (xpprt2.dll)
 
 (W14ACW)

Ensure the header generator tlb2ch.exe does not truncate names. See PDR 6781
 (tlb2ch.exe)
 
 (W16CFY)

Correct method :insItem() when using a visual style object with XbpListbox and XbpCombobox objects. See PDR 6793.
 (xppdui.dll)
 
 (W16CG2)

Correct method XbpIcon:saveFile() which in some cases just returns .F.. See PDR 6681.
 (xppdui.dll)
 
 (W16CG3)

Correct the "Customize" dialog so that pressing ALT+C (Intl. version) and ALT+S (German version) does not cause the Xbase++ Workbench to become inoperational. See PDR 6787.
 (xppworkbench.exe)
 
 (W16CG4)

Correct XbpBrowse:forceStable() to prevent runtime errors from occuring when the browse is resized.
 (xppdui.dll)
 
 (W16CG7)

Ensure that ALINK as well as AIMPLIB and XPPFILT are able to handle dotted library names such as mycompany.application.feature1.dll or mycompany.application.feature2.dll
 (alink.exe)
 
 (W16CGK)

Add support of HTTP verb POST to WebHandler.
 (xpprt2dll)
 
 (W16CGN)

Change the order in which available updates are displayed in Update Manager; the newest should be displayed first.
 (xppworkbench.exe)
 
 (W16CGP)

Review the error message of asget.exe in case an internet connection is not available. The error message must be suitable to be shown in the workbench update manager.
 (asget.exe)
 
 (W16CGU)

Ensure that SUPER properly works with macros such as SUPER:&(cMethodName)(2). See PDR 6790
 (xppgen.dll)
 
 (W16CGX)

Add macros to have current filename without file extension. This is helpful to automate test execution by convention.
 (xppworkbench.exe)
 
 (W16CHA)

Fix broken behavior of File() function with relative paths. See PDR 6791.
 (xpprt1.dll)
 
 (W16CHB)

Always print the complete numeric error code after a tool executed by project builder did not successfully complete execution.
 (pbuild.exe)
 
 (W16CHD)

---

#### Build 2.00.703 (closed workitems)
Make the macro-system (as in Tools configure &CURFILE) data-driven via transparent xml file.
 (xppworkbench.exe)
 
 (W14A7Q)

Enable the workbench macro system to support Xbase++ expressions.
 (xppworkbench.exe)
 
 (W14A7R)

DacSqlStatement:execute() and DacSession:executeStatement() need to return the rows affected to give the caller an idea about the outcome of the SQL statement
 (adac20b.dll)
 
 (W15BSN)

Remove <lRO> parameter description in DacSqlStatement:query() and DacSession:executeQuery() in documentation; in 2.0 all result sets are read-only.
 (xpplang20.chm)
 
 (W15BSX)

Translate the macro descriptions in the Tools Options dialog of the Xbase++ Workbench for the German version.
 (xppworkbench.exe)
 
 (W15BUF)

Add a second parameter <nNewSize> to the function FSize(). Resize the file when a numeric value is passed via the second parameter.
 (xpprt1.dll)
 
 (W16CC4)

Extend the File() function to set the parameter cFileName to the full-qualified file name if cFilename was passed by reference.
 (xpprt1.dll)
 
 (W16CCU)

Document the function MilliSeconds()
 (xpplang20.chm)
 
 (W16CCX)

Document the function MicroSeconds().
 (xpplang20.chm)
 
 (W16CCY)

Ensure the German workbench properly displays error description and callstack in the callstack window.

 (xppworkbench.exe)
 
 (W16CDC)

Ensure that Var2XML() handles EXPORTED readonly or assignment hidden instance members properly. See PDR 6768
 (xpprt2.dll)
 
 (W16CDF)

Correct "unknown member variable" error in German version of the solution\preview example.
 (samples)
 
 (W16CDL)

Ensure the xppui2 runtime DLL can be unloaded dynamically. See PDR 6770.
 (xppui2.dll)
 
 (W16CDT)

Add support for paths relative to the including file to the #include directive. For example, assume we have a order-report.prg located in source\myapp\reporting. A #include "..\plugins\ordermgmt.ch", must include from source\myapp\plugins\ordermgmt.ch.

 (xpppp.dll)
 
 (W16CF9)

Fix all known encoding issues of the PostgreSQL DatabaseEngine (ISAM and SQL access). See PDR 6728, 6726, 6724
 (pgdbe.dll)
 
 (W16CFB)

Investigate into the reason why DbUseArea() as well as OrdListAdd() with the PG ISAM emulation sometimes take very long and develop a strategy to resolve that. See PDR 6742.
 (pgdbe.dll)
 
 (W16CFJ)

Investigate into the reason why field access to ISAM emulated tables using XbpBrowse() or TBrowse() takes long if the amount of fields per table is high. (field count > 100)

 (pgdbe.dll)
 
 (W16CFK)

Ensure that DbCreateIndex() as well as OrdCreate() always create a server side SQL index for each ISAM order for performance reasons.
 (dbfupsize.exe)
 
 (W16CFP)

Ensure that macros are expanded correctly in the "Program" property of the Tool Properties dialog.
 (xppworkbench.exe)
 
 (W16CFS)

Extend AppKeyState() to allow modifying the toggled state of special keys such as INS, NUMLOCK and CAPSLOCK.
 (xpprt1.dll)
 
 (W16CFX)

Ensure macro insertion/expansion for "program" and "project manager file types" in the Tool Properties dialog.
 (xppworkbench.exe)
 
 (W16CGD)

Ensure that SSL clients properly handle client certificate requests by ssl server. 
See PDR 6783
 (xpprt1.dll)
 
 (W16CGH)

---

#### Build 2.00.685 (closed workitems)
Review compiler and linker error messages XBLM701-7?? and ensure that they are properly documented in the docs.
 (aum)
 
 (W14AJD)

Ensure macros are expanded properly even if the macro name matches partially.
 (xppworkbench.exe)
 
 (W15B41)

List the macros in alphabetical order in the Tool Properties dialog
 (xppworkbench.exe)
 
 (W15B42)

Ensure that MimeMessage:AddHeader() properly handles semicolons in header values.
 (asinet10.dll)
 
 (W15B43)

Ensure the documentation start page states that a trial product is in use.
 (xpp-dev.html)
 
 (W15B47)

Add sample for XbpHTMLStyle class usage from US conference session material to the sample collection.
 (samples)
 
 (W15B7S)

Change cxp build processing to make use of a cxc-builder list file instead of passing all build parameters using the environment.
 (cxpcore10.dll)
 
 (W15B9C)

Ensure XbpWindow:setFont() does not return a string in case a non-existing font is assigned prior to calling the :create() method.
 (xppui1.dll)
 
 (W15B9G)

Ensure the MENU TO command is not terminated when pressing a function such as F1.
 (xpprt1.dll)
 
 (W15B9H)

Ensure XbpStatic objects are properly redrawn after calling :invalidateRect() when the :clipChildren setting of the parent object is set to .T. (true).
 (xppui1.dll)
 
 (W15B9J)

Remove usage of undocumented method MimeContent:setHeaderValue() from htmlmail sample, mailmain.prg and use proper/documented method MimeMessage:AddHeader() instead.
 (mailmain.lpg)
 
 (W16B94)

Add the OrdCondSet() function to the "see also" section in documentation on OrdCreate().
 (xpplang20.chm)
 
 (W16B97)

Correct typos found sofar in the reference documentation.
 (xpplang20.chmxpptools20.chm)
 
 (W16B99)

Ensure method XbpHTMLViewer:setHTML() supports memo field as parameter-type for passing the HTML buffer.
 (xppdui.dll)
 
 (W16B9W)

Ensure that cxc-builder handles obj/lib names with spaces properly when passing to the linker. This fix may also lead to a change of the compiler to pass the parameters using a list file to the linker as well.
 (cxc-builder.exe)
 
 (W16B9X)

Fix incorrect parameter usage of the XbpHTMLViewer:navigate() method in the documentation example.
 (xpplang20.chm)
 
 (W16CAA)

Ensure that SmtpClient() properly connects to all kinds of eMail server by following the SSL negotiation standard by sending a second HELO command after the connection was secured.

 (asinet10.dll)
 
 (W16CAQ)

Review Xbase++ coding standard and remove non final section so we have a publishable document
 (awi)
 
 (W16CB2)

Correct the "see also" section in the documentation of the ROLLBACK command; the second link points to the same page but should point to the BEGIN TRANSACTION command.
 (xpplang20.chm)
 
 (W16CBX)

Add a reference to the SQL SELECT command to the "see also" section in the documentation of the SQL INSERT command.
 (xpplang20.chm)
 
 (W16CBY)

Ensure proper initialization of the default tool menu entries when the workbench starts up the first time.
 (xppworkbench.exe)
 
 (W16CCW)

---

#### Build 2.00.656 (closed workitems)
Reformat the output of xppload.exe's version information for better readability on standard console windows displaying 80 characters per line.
 (xppload.exe)
 
 (W15B32)

Resolve memory leak in function LoadResource() when loading a version resource.
 (xpprt1.dll)
 
 (W15B33)

Correct the documentation of MimeMessage and MimeContent according to the class hierarchy. MimeMessage is a subclass of MimeContent.
 (asinet20.chm)
 
 (W15B3Q)

Correct errors when performing a find operation when text is marked in the editor and the cursor is positioned at the end of the selection. Ensure the search is performed in global scope.
 (xppworkbench.exe)
 
 (W15B3W)

Allow function names starting with "imports" or "exports" to be exported by a dll.
 (aimplib.exe)
 
 (W15B3X)

When creating a .def file xppfilt.exe shall introduce the list of exported functions and procedures by the statement "EXPORTS:" instead of "EXPORTS". This allows exporting a function named "EXPORTS". The library manager aimplib.exe must be adapted accordingly.
 (xppfilt.exeaimplib.exe)
 
 (W15B3Y)

Change macro-definitions.config. CurFile Summary: Full qualified name of current selected file. Change other curXXXX
macros accordingly (except: curtoken). Also adapt editor-context section macros from "Full qualified name of current file" to "Full qualified name of current editor file"

 (macro-definitions.config)
 
 (W15B4J)

On german builds ensure the workbench language is german. This was broken on build 644.
 (xppworkbench.exe)
 
 (W15B4T)

Change macro-definitions.config: "Full qualified name of active target" -> "Full qualified name of active target binary file
 (macro-definition.config)
 
 (W15B4U)

Change macro-definitions.config: targetfiledir to targetprjdir. Sync summary accordingly.
 (macro-definition.config)
 
 (W15B4W)

---

#### Build 2.00.644 (closed workitems)
Rename "Hint" to "Info" in "Message" tab as these type of messages are purely informational.
 (xppworkbench.exe)
 
 (W14AC2)

Perform syntax prototype review of SELECT - SQL SELECT clause and update documentation accordingly.
 (xpprle)
 
 (W14ANW)

Perform syntax prototype review of SELECT - SQL FROM clause and update documentation accordingly.

 (xpprle.dll)
 
 (W14ANY)

Perform syntax prototype review of UPDATE SQL command, Update documentation accordingly.
 (xpprle.dll)
 
 (W14APH)

Perform syntax prototype review of UNION clause, update documentation accordingly.
 (xpprle.dll)
 
 (W14APL)

Perform syntax prototype review of SELECT statement and update documentation accordingly.
 (xpprle.dll)
 
 (W14APQ)

Perform syntax prototype review of DELETE SQL command, Update documentation accordingly.
 (xpprle.dll)
 
 (W14APU)

The WAA gateway's must consistently load their cfg files from the location of the binary (waa1gate.exe,isa,dll)
 (waa1gate.dllwaa1gate.isa)
 
 (W14ARN)

Add siteurl macro.
 (xppworkbench.exe)
 
 (W15B1C)

Adapt the errorsys to copy the error log file to a location defined by the Workbench.

 (xppsys.dll)
 
 (W15B1J)

Ensure the Workbench sets an environment variable specifying the location to which the xpperror.log is evacuated.
 (xppworkbench.exe)
 
 (W15B1N)

Use new macros defined in macro-definitions.config when creating the default Tool items of the Xbase++ Workbench.
 (xppworkbench.exe)
 
 (W15B1P)

Add Database Container (FoxPro DBC) open to the Xbase++ data-access runtime to ease usage of dbf table based databases.

 (adac20b.dll)
 
 (W15B1Q)

Add Workspace open (.wks file) capabilities to the Xbase++ data-access runtime to ease usage of a data model
 (adac20b.dll)
 
 (W15B1R)

Add named sessions to the DacSession management. This way sessions can be addressed by name instead referenced by var. This makes usage of sessions within an interactive environment such as the Xbase++ Workbench easier as well as gives developers a better way to handle session usage across threads.
 (adac20b.dll)
 
 (W15B1S)

Fix default alias naming for function defined input data such as SELECT * FROM (Directory()). Ensure that the default alias name is properly normalized. Add case to unit test.
 (adac20b.dll)
 
 (W15B21)

Ensure Sqlite databases can be at least attached to the current workspace using the OPEN DATABASE command. Add unit tests for the northwind.sqlite3.db database.
 (adac20b.dll)
 
 (W15B22)

Add support for the line continuation character ";" to the command window.,
 (xppworkbench.exe)
 
 (W15B23)

Adapt the WebHandler method dispatching algorithm to support class methods.
 (xpprt2.dll)
 
 (W15B27)

Add SCATTER/GATHER commands, NAME option only in the first step, from the VFP namespace to the standard Xbase++ command set.
 (std.ch)
 
 (W15B29)

Adapt dbcmd package to support VIA clause (session by name) based SQL statements.
 (xwbdbcmd20.dll)
 
 (W15B2B)

Prevent the code folding parser from re-parsing source files when switching between tabs in the editor.
 (xppworkbench.exe)
 
 (W15B2G)

Clarify orange feature grade definition according to the internal/existing measure.
 (convent20.chm)
 
 (W15B2H)

Enlarge the drop-down element of the Object Inspector in the Xbase++ Workbench so that it displays a larger number of variables.

 (xppworkbench.exe)
 
 (W15B2P)

Extend the unit tests for SQL statements to verify the VIA clause supports not only oSession but also cSession.
 (adac20b.dll)
 
 (W15B2T)

Implement and validate the CLASS feature for the INTO OBJECTS result clause of the SQL SELECT statement. Add unit test to suite.
 (adac20b.dll)
 
 (W15B2U)

Implement and validate the EVAL feature for the result clause of the SQL SELECT statement. Add unit test to suite.
 (xpprle.dll)
 
 (W15B2W)

Implement and validate the compound operator for SQL SELECT statement. Add unit test to suite.
 (xpprle.dll)
 
 (W15B2X)

Fix and validate the JOIN operator of the SQL SELECT statement. Add unit test to suite.
 (adac20b.dll)
 
 (W15B2Y)

Ensure non main thread runtime errors are properly displayed by the generic Xbase++ workbench error handler.
 (xppworkbench.exe)
 
 (W15B3H)

Add support for multi-line macro expansion to templates of the Xbase++ Workbench.
 (xppworkbench.exe)
 
 (W15B3K)

In the documentation "The .upsize configuration file" wrong dbe names is used in the dbeload node. This must be corrected.
 (pg20.chm)
 
 (W15BHQ)

The code folding parser must be corrected so that switching between the tabs of .PRG files open in the editor doesn't prevent the user from editing code.
 (xppworkbench.exe)
 
 (W15BNW)

The VIA clause needs to support identifiers and expressions.
 (xpprle.dll)
 
 (W15BSJ)

Ensure the FROM clause supports expressions
 (xpprle.dll)
 
 (W15BSK)

Ensure that all SQL statement sub clauses (eg. FROM/VIA) support logical and arithmetic expressions.
 (xpprle.dll)
 
 (W15BSL)

Ensure INSERT stmt. FROM option works properly with objects and arrays. Extend test suite accordingly.
 (adac20b.dll)
 
 (W15BSP)

Perform syntax prototype review of INSERT SQL command, Update documentation accordingly.
 (xpprle.dll)
 
 (W15BSQ)

Ensure that all invalid Universal SQL statement raise a proper syntax error when compiled.
 (xpprle.dll)
 
 (W15BSR)

Add state analysis to the Universal SQL parser to create helpful and specific error messages. Reserved error code range is XBTS600 - XBTS699
 (xpprle.dll)
 
 (W15BSS)

Fix INSERT with sub select expression as source specifier. Add unit test and adapt documentation.
 (xpprle.dll)
 
 (W15BSU)

Update the Source Code Pro font to the latest version
 (xpp*.msi)
 
 (W15BWB)

Add macros to macro-definition.config for project and target. Have full qualified path, name only and path only available as sub macros.

 (macro-definition.config)
 
 (W15BX1)

Copy-Editing of existing PostgreSQL documentation as well as breaking larger files into smaller ones for better maintainability.
 (pg20.chm)
 
 (W15BXH)

In the workbench source code editor ensure functions are found via CTRL+LeftMouse click even if the implementation exists in a different prg source file.
 (xppworkbench.exe)
 
 (W15BXW)

Add descriptive text (summary) to macro-definition.config according to former hard-coded implementation
 (macro-definition.config)
 
 (W15BY1)

Ensure that all field/column and table qualifiers support plain symbolic names in their AS clause as well as expressions. For example LastName AS 'ln' is identical to LastName AS ln, or LastName AS (cName) where cName:="ln".
 (xpprle.dll)
 
 (W15BYU)

Ensure the action "Complete class declaration" injects missing method implementations after the implementation of the
previous method in the declaration. If no method is implemented yet the implementation shall be injected after the class
declaration.
 (xppworkbench.exe)
 
 (W15BYX)

---

#### Build 2.00.623 (closed workitems)
The behavior of the "Find in files" dialog must be corrected regarding the "Regular Expressions" check box; currently, all search expressions are subjected to regular expression-parsing even if no regular expression is to be used. This causes syntax/mask errors with certain expressions.
 (xppworkbench.exe)
 
 (W14BAU)

Ensure that all ASINet functions return a network address as unsigned integer. See PDR 6615 for details.
 (xpprt1.dll)
 
 (W15BCA)

Ensure that session persistence works properly in case of nested cxp pages such as it is the case when .layout pages are used.
 (cxpcore10.dll)
 
 (W15BCC)

Ensure that static and dynamic helper libraries are searched relative to the cxp page or the layout page.
 (cxpcore10.dll)
 
 (W15BCD)

Add an :setChanged() interface to the CXP session management to explicitly give the developer a chance to force a
writeback of session data.
 (cxpcore10.dll)
 
 (W15BCF)

Fix Var2XML() issue as outlined in PDR 6617
 (xpprt2.dll)
 
 (W15BDN)

The update manager must clearly indicate to the user that updates are cummulative and therefore only the latest update needs to be installed.
 (xppworkbench.exe)
 
 (W15BDP)

LoadFromURL() must be corrected so that the port encoded in the URL is handled properly. See PDR 6582 for details.
 (asinet10.dll)
 
 (W15BLC)

Ensure proper FPU setup for thread-1 on 64Bit Windows Vista/Server 2003 or higher. See PDR 6678 for details.
 (xpprt1dll)
 
 (W15BRD)

Ensure the "Product Readme" menu item of the Xbase++ Workbench is enabled.
 (xppworkbench.exe)
 
 (W15BRG)

Add SUPER and SELF to the index of the help file (bookshelf).
 (xppguide2)
 
 (W15BRH)

Correct form resize management in Middleware Explorer (MIDEX) . The size of the panel containing the browse is incorrect if the form is resized, and another item is then clicked in the tree view control.
 (midex.exe)
 
 (W15BRN)

Analyse and resolve the memory/handle leak of DataObjects having string values as dynamic member. (PDR 6632)

 (xpprt1.dll)
 
 (W15BRP)

Ensure that :setNoIVar() and :getNoIVar() interfaces of DataObjects work properly and behave tolerant.
 (xpprt1.dll)
 
 (W15BRQ)

Ensure the OS() function recognizes Windows 10 properly.
 (xpprt1.dll)
 
 (W15BS2)

Correct XbpHTMLWindow so that SetAppFocus() correctly sets the input focus to the HTML content area. See PDR 6684 for details.
 (xppwui.dll)
 
 (W15BSB)

Validate Xbase++ 2.0 head revision installation-package and product-features against Windows 10 Insider 10074 (en only)
 (*.msi)
 
 (W15BST)

Change the visual style used in the UI of the upsizer tool to ensure the application name is readable under Windows 10.
 (dbfupsize.exedbfupsize.exe)
 
 (W15BTJ)

Verify XbpCrt class to ensure the window border size is computed correctly when using the XBPDLG_SIZEBORDER and XBPDLG_RAISEDBORDERTHICK styles under Windows 10. This caused problems in Windows 10 preview builds.
 (xppdui.dll)
 
 (W15BTN)

Enhance the error-handling in Update Manager so that better instructions are posted to the user in case the product isn't activated.
 (xppworkbench.exe)
 
 (W15BTP)

Final validation of Xbase++ 2.0 head against Windows 10 release farm.
 (xpp*.msi)
 
 (W15BTQ)

Extend the parameter checking for following functions: SocketFD_Set(), SocketFD_Clr() and SocketFD_IsSet(). The
parameter <nSocket> must not be NIL. See PDR 6687 for further details.
 (xpprt1)
 
 (W15BTR)

---

#### Build 2.00.575 (closed workitems)
Ensure that xppnat.dll is released in case of abnormal process termination.

 (xppui1.dll)
 
 (W14BA1)

Ensure that reading of partial data is properly handled immediately after SSL negotiation.
 (xpprt1.dll,xpprt2.dll)
 
 (W14BAR)

Ensure that the current record is highlighted in APPBROWSE objects after APPDISPLAY returns. 



 (xppui2.dll)
 
 (W14BAY)

The Layout Manager class must be corrected so that layouts are computed correctly in applications that use :SetPresParam() to specify a top/left origin location on the desktop object. Currently, only the Presentation Parameter setting of the parent form is examined.
 (xppdui.dll)
 
 (W15BA9)

The usage of the SocketRecv() function must be corrected regarding parameter profile in the sample samples\sockets.
 (client.prgserver.prgclient.prgserver.prg)
 
 (W15BBA)

Handling of user-defined clipping regions in Micro Presentation Spaces obtained via :LockPS() must be corrected. Currently, resetting clipping via GraPathClip( , .F.) may fail in specific circumstances. When this happens, childs may suddenly begin overwriting each other. 

 (xppui1.dll)
 
 (W15BBC)

The code querying the physical media installed in a computer for hardware key generation must be corrected so that only the physical disk 0 is used. Currently, plugging/unplugging an external device (HD or Flashdrive) may cause the algorithm to use auxiliary devices due to the device enumeration of the operating system.
 (asac.exe)
 
 (W15BBD)

Implement validation cases and resolve open issues regarding FRAX backwards compatibility in 2.0. Precondition is W14BAC. For more details see PDR 6609.
 (xpprt1.dll)
 
 (W15BBK)

---

#### Build 2.00.570 (closed workitems)
The "see also" section of the DELETE FILE command has a link to itself.
 (xpplang20.chm)
 
 (W14A1X)

The key combination STRG+ALT+N is used in eastern Windows to type "}". Consequently Workbench is not allowed to use that shortcut.
 (xppworkbench.exe)
 
 (W14A3S)

The window serving as the frame for the HTML content displayed in an XbpHTMLWindow object should be created with child clipping enabled. This reduces flicker when the XbpHTMLWindow object is resized.
 (xppwui.dll)
 
 (W14A4J)

WebsocketClient:new(): parameter cHost is renamed to cClientName, default value is GetEnv("computername")

 (xpprt2.dll)
 
 (W14A4Q)

Various documentation issues reported by community members must be corrected.
 (*.chm)
 
 (W14A4U)

Images with alpha channel should ignore the transparent color setting via :TransparentClr. Currently they may appear darker than normal if an alpha channel (i.e. per-pixel transparency information) is present in the image. Note: per-pixel transparency is supported only in images with 32 Bit color depth. This behavior must be documented.
 (xppui1.dll)
 
 (W14A97)

The :ForceStable() method must be corrected so that XbpBrowse objects are stabilized regardless of whether 
a :PosBlock is specified or not. This implements behavior compatible to version 1.9.
 (xppdui.dll)
 
 (W14A9L)

Cxp-worker.exe should link the ActiveX subsystem to a CXP page by default.
 (cxpcore10.dll)
 
 (W14A9N)

The Xbase++ pre-processor may run into a stack overflow if expressions of a parameter of a function call are nested more than 25 times.

 (makefile)
 
 (W14A9Y)

APPBROWSE objects should only attempt to synchronize the row cursor in sibling browses if the row cursor was actually moved. Otherwise, this access pattern may escalate between sibling browses up to a point where the application appears to be hung.
 (xppdui.dll)
 
 (W14BAA)

Add a config mechanism (resource cfg) to the Xbase++ runtime to emulate 1.9x return values for CAPI _conType/_conTypeA as well as _paratype/ _paratypea interfaces. This is a prerequisite to provide FRAX reporting system backward compatiblity.
 (xpprt1.dll)
 
 (W14BAC)

Ensure that hardware identifier calculation is not sensitive to SD card and USB device as well as last MAC address changes.
 (asac.exe)
 
 (W14BAD)

---

#### Build 2.00.560 (closed workitems)
The Workbench should flash its taskbar icon if a breakpoint is hit and the workbench is not the active application.
 (xppworkbench.exe)
 
 (W14A2D)

On the installation wizards "SetupComplete" dialog the message "Completing the Alaska Software Xbase++ 2.0 Foundation|Professional Setup Wizard" must not be truncated.
 (xpp*.msi)
 
 (W14A3G)

Attempting to rebuild the depdencies while the debugger is running leads to a confirmation dialog asking whether to continue debugging or not. This dialog must properly respect the No selection.
 (xppworkbench.exe)
 
 (W14A43)

The output produced by the XbpBitmap:Draw() method may contain horizontal stripes or other artifacts if the image drawn is an interlaced 32 Bit PNG images with an alpha channel.
 (xppui1.dll)
 
 (W14A47)

The WAA runtime must create a valid HTTP response from the html data returned by the method :prgError() of HTML3 class.
 (waa1user.dll, waa1srv.exe)
 
 (W14A4H)

The collection of XbpHTMLElements which represent the HTML markup assigned to the :HTML member variable
must be properly reset in XbpHTMLWindow:destroy. Otherwise, event callbacks such as :lbDown may fail to fire 
when the XbpHTMLWindow object is recreated.
 (xppwui.dll)
 
 (W14A72)

If a tool is cloned via the "Copy" button in the Workbench, it must be ensured that the new tool's name is unique. 
Otherwise, duplicate items may be created.
 (xppworkbench.exe)
 
 (W14A73)

The :Create() method of an XbpTabPage object must not display the OS-level window of the body element if the tab is minimized. Otherwise, other tabs may be obscured when the tab is in the foreground.
 (xppdui.dll)
 
 (W14A77)

Having the workbench started and performing an display extend leads to access violations with the next dialog being shown.
 (xppworkbench.exe)
 
 (W14A7D)

Ensure that all output from user defined tools is redirected to the messages tab.
 (xppworkbench.exe)
 
 (W14A7K)

Add CURFILENAME macro to user defined tools setup.
 (xppworkbench.exe)
 
 (W14A7L)

Add the ability to have sub menu groups with user defined tools in the context menu of the project manager.
 (xppworkbench.exe)
 
 (W14A7N)

Enhance the user defined tools options dialog with a copy function to avoid repeated data entry when adding user defined tools.
 (xppworkbench.exe)
 
 (W14A7P)

APPBROWSE objects synchronize themselves incorrectly if another entitity performs navigation in the table being browsed. If two APPBROWSE objects are being used to browse the same table, selecting a row in one browse should cause the same row to become selected in the second browse, too. This synchronization may not work correctly. however, and the correct record may not be visible in the second browse.

 (xppui2.dll)
 
 (W14AH4)

---

#### Build 2.00.556 (closed workitems)
The HTML content assigned to the XbpHTMLWindow:HTML member variable is not shown automatically
if the XbpHTMLWindow object is destroyed and then recreated. Instead, the method :Show() must
be called to force a re-display of the HTML content.
 (xppwui.dll)
 
 (W14A31)

Using one of the methods :Down(), :Up(), :PageDown(), :PageUp() of the XbpBrowse class may fail with runtime error "error in array index". This happens if the browser is not (yet) visible and has not been stabilized.

 (xppdui.dll)
 
 (W14A39)

The workbench should not issue a beep when checking for updates fails.
 (xppworkbench.exe)
 
 (W14A3K)

Bitmaps loaded using the XbpBitmap class may not be shown correctly when the XbpBitmap:Draw() method 
is called repeatedly. When this happens, calling :Draw() succeeds the first time but fails to render the
image during the next call.

 (xppdui.dll)
 
 (W14A3T)

The Start menu entry must be corrected - it still contains the abbreviation "CTP".
 (xpp20*.msi)
 
 (W14A3Y)

A runtime error ("receiver of message is not an object") may occur if an XbpHTMLWindow object is created as a direct child of an XbpCrt window.
 (xppwui.dll)
 
 (W14A4A)

Mouse click events which occur in an XbpHtmlWindow object must be bubbled up in the hierarchy of XbpHTMLElements. Otherwise, event handlers registered via the :LbDown callback of a surrounding HTML element object may not fire correctly.


 (xppwui.dll)
 
 (W14A4B)

---

#### Build 2.00.554 (closed workitems)
Review known issues and remove resolved entries
 (xpp-dev.chm)
 
 (W14A27)

Final documentation welcome page review
 (xpp-dev.chm)
 
 (W14A29)

Fix the function Table() which fails to restore the workarea of the calling context if the test was made for a remote table and the query of the meta data failed.
 (xpprt2.dll)
 
 (W14A2G)

Some applications may experience a random font change in their UI sometime during execution. When this happens, all UI elements using the same font are suddenly displayed with another font. 


 (xppui1.dll)
 
 (W14A2J)

Backward compatiblity to 1.9 persitence data (xpf,xff,var2bin()) is broken. The current serializer in the Xbase++ 2.0 runtime fails to load 1.90.355 and earlier Xbase++ persistence data. Consequently, Bin2Var() fails with 1.9 data. 


 (xpprt1.dll)
 
 (W14A2K)

Add documentation content to illustrate how SmtpClient and Pop3Client SSL-support is to be used (port numbers are missing!). Ensure that documentation examples use the SSL feature via a public secure mail account.
 (asinet10.dll)
 
 (W14A2P)

Final review of product readme.
 (readme.html)
 
 (W14A3B)

The sample in the documentation on the POP3Client class has code for deleting the message(s) retrieved from the server. This code is currently commented out and hence should be removed.
 (samples)
 
 (W14A3D)

Fix XML2Var() empty date leads to runtime error.
 (xpprt2.dll)
 
 (W14A3F)

Specify and implement the TLS handshake protocol for SmtpClient().
 (asinet10.dll)
 
 (W14AFK)

---

#### Build 2.00.547 (closed workitems)
The -history option shall show the currently installed version first. The remaining versions shall be sorted via build number
 (asget.exe)
 
 (W14A1H)

The project file for building a user defined xppsys.dll needs to be reviewed and adapted to 2.0
 (xppsys.dll)
 
 (W14AGQ)

Pass web applications start url as 2nd. parameter to devwebserver for the "Show in Browser" option of devwebserver.
 (xppworkbench.exe)
 
 (W14AHY)

Add status option (-s) to asac tool. Status reports the activation/product.config state with a error # LM701-LM799
 (asac.exe)
 
 (W14AJF)

Implement License Manager UI for Workbench. Uses asac.exe to perform action and retrieve status.
 (xppworkbench.exe)
 
 (W14AJG)

Implement Update Manager UI which utilizes asget.exe for listing, installing and rolling back updates.
 (xppworkbench.exe)
 
 (W14AKF)

Add project files in source\runtime\ to .\sys and .\dui to create corresponding xppsys.dll and xppdui.dll in lib subdirectory. Both project files must be suitable to create customized xppsys.dll and xppdui.dll runtime libraries.
 (source\runtime\sys\project.xpjsource\runtime\dui\project.xpj)
 
 (W14AQ2)

Move XbpDatePicker and XbpMonthView classes to xppdui.dll. Add documentation to reference guide.
 (xppdui.dll)
 
 (W14AQK)

Move XbpSplitBar class to xppdui.dll. Add documentation to reference guide.
 (xppdui.dll)
 
 (W14AQL)

The following files must be moved to xppdui.dll: activex.prg, layoutmgr.prg, xbparts.prg and axctrls.prg

 (xppdui.dll)
 
 (W14AQX)

Flip the defines XBP_???EDGE into XBP_EDGE??? to become consistent with XBP_RELYPOS. In addition verify if define is in sync. with other complex xbp defines.
 (xppdui.dll)
 
 (W14AR1)

Add files to installation package required to build xppdui.dll to professional package only.
 (xppdui.dll)
 
 (W14ARL)

Fix the drop capability, which was broken somewhere between build 483 and build 484.
 (xppui1.dll)
 
 (W14ARU)

Move XbpBrowse, XbpColumn and XbpQuickBrowse source code to xppdui.dll.
 (xppdui.dll)
 
 (W14AS9)

Review the OS() function and its documentation. Do this with respect to the latest Windows operating system releases and the Windows versions supported by Xbase++.

 (xpprt1.dll)
 
 (W14ASQ)

When converting an object the Var2JSON() conversion needs to quote the name of a member variable.
 (xpprt2.dll)
 
 (W14AT4)

The WebHandlerProcessor must set the http header Content-Length instead of Content-Lenght
 (xpprt2.dll)
 
 (W14ATG)

Fix :setCueBanner to avoid garbage being printed after the displayed cuebanner.
 (xppsys.dll)
 
 (W14ATT)

Arrays and multidimensional arrays are converted wrong to their corresponding COM/ActiveX type in case the invokation is done via CC_STDCALL.
 (ascom10c.dll)
 
 (W14AUB)

Create MSI installation package sets for Foundation and Professional Edition
 (xpp20*.msi)
 
 (W14AUP)

Review and complete build process regarding xppsys.dll source file split to xppdui.dll
 (makefile)
 
 (W14AUY)

Naming of files in public\shark\dui must be reviewed. xbpbrowse.prg etc. were moved into xppdui.dll from ex Professional CD content (.ZIPS).
 (xppdui.dll)
 
 (W14AWK)

Implement XML2Var(), specifically the proper XML mapper.
 (xpprt2.dll)
 
 (W14AWU)

The Xbase++ Installation package must set the FastCGI request timeout to 20000 seconds to support long lasting CXP requests such as file downloads.


 (xpp20*.msi)
 
 (W14AWX)

Splashscreen should show product name and version from product config.
 (xppworkbench.exe)
 
 (W14AXY)

By default the installer must not install the feature "ActiveX Redistributables"
 (xpp20*.msi)
 
 (W14AYF)

Log files of asget.exe and asac.exe must go to <documents folder>\Xbase++\logs. The workbench needs to set its current directory accordingly, and it must create the folder if it doesn't exist. The tools need to make sure they write their logs to the current folder.
 (asget.exe)
 
 (W14AYK)

---

#### Build 2.00.519 (closed workitems)
XbpHMTLStyle class cannot be used in applications that use XbpBrowse objects.
 (cxplocal10.dll,xppui2.dll)
 
 (W14AA1)

Documentation on Layout Manager constants is misleading.
 (xpplang20.chm)
 
 (W14ABQ)

The :layoutManager and :layoutAlign member variables of the XbpWindow class are documented as runtime variables, which means their respective values may be changed after the object is created. This is not corrected. Both :layoutManager and :layoutAlign are configuration variables and must be specified before the :create() method is called.
 (xpplang20.chm)
 
 (W14ADG)

Review and define the child items of "Web Application Adaptor 2.0" in the "Custom Setup" dialog of the installation package.
 (xpp20-en.msi)
 
 (W14AG4)

The descriptive text on the installers "Custom Setup" dialog feature-tree items requires a review.
 (xpp20-en.msi)
 
 (W14AGW)

The IDE chapter needs to be renamed into "The Xbase++ Workbench". The "Introducing the Xbase++ workbench chapter" needs to be renamed into "Overview"

 (workbench.chm)
 
 (W14AHK)

Enhance CHM generator (AHCHTML.EXE) to lookup feature status for each !FEATURE tag. Generate header-html with the proper feature-status CSS as well as the proper feature class (Internal, Foundation, Professional, Sdk). If no entry can be found or no feature tag is given the status is derived from the feature parent according to the feature tree. Backup strategy is derivation by doc-tag hierarchy.
 (ahc.dll)
 
 (W14AJ7)

The "Help" menu entry "Development Environment (IDE)" must be renamed to "Xbase++ Workbench".
 (xppworkbench.exe)
 
 (W14AJR)

The documentation needs a legend chapter which describes the notation and conventions in the documentation.
 (xpp-dev.chm)
 
 (W14AK1)

The function OS() must be sensitive for Windows 8 and Windows 8.1.
 (xpprt1.dll)
 
 (W14AK3)

Review all existing features in feature table, formaliy verify parent/child linkage but verify and confirm feature-state and feature-class.
 (*.msi)
 
 (W14AKA)

Review all generated (doc-link true) features and define feature-state and feature-class.
 (*.chm)
 
 (W14AKB)

The documentation needs a legend chapter which describes the color markings (feature states) used in the documentation.
 (xpp-dev.chm)
 
 (W14AKY)

The "deployment" chapter must be reviewed regarding the runtime DLLs listed. We also need to add notes regarding the fact that installation of runtime dlls into the system32 or wow63 directory is not an option.
 (xpp20*.msi)
 
 (W14ALK)

Add documentation for XbpHTMLStyle, XbpHTMLElement, XbpHTMLayoutStatic (rename to XbpHTMLWindow)
 (*.chm)
 
 (W14ALU)

Add automated Feature status coloring scheme to the Xbase++ Online Documentation creation process.
 (*.chm)
 
 (W14ALW)

Add automated product grade (Foundation Edition, Professional Edition) marking to each feature in the online documentation.
 (*.chm)
 
 (W14ALX)

Add complete new introduction chapter to online documentation to explain sytnax scheme and conventions as well as feature classifications.
 (*.chm)
 
 (W14ALY)

Remove WAA Server and WAA base from the WAA sub feature of the Xbase++ installation. Have the WAA installation always install the samples to ensure the WAA can be used right out of the box. Finally remove Apache package from installation image.
 (xpp20*.msi)
 
 (W14AP1)

Toggling the breakpoint active state in the IDE's breakpoint view is not possible. The corresponding item in the context menu is always disabled.

 (xppworkbench.exe)
 
 (W14AQ3)

Review feature descriptions and feature names in the installation package.
 (xpp20*.msi)
 
 (W14AQB)

The Xbase++ installation package must install the Xbase++ redistributables into the folder xpp20\runtime.
 (xpp20*.msi)
 
 (W14AQC)

The file startwaa.bat must be installed to Documents\Xbase++\waa. The start menu entry "WAA Server Start" executes this batch file for running the WAA server.
 (xpp20.msi)
 
 (W14AQF)

On Windows 8/8.1 ensure environment variable changes are instantly propagated by the installer.
 (xpp*.msi)
 
 (W14ARX)

Remove duplicate entries in runtime-data from XbpWindow class documentation for :layoutAlign and :layoutManager

 (*.chm)
 
 (W14ARY)

---

#### Build 2.00.511 (closed workitems)
ISAM index with descend attribute is upsized to PGISAM index without descend order.
 (pgdbe.dll)
 
 (W14ABC)

When Debugging websamples\grid1.cxp (web application) and having successfully executed the first cxp page the DevWebServer dies because of a request for an non existing css resource.
 (devwebserver.exe)
 
 (W14ABK)

Have DevWebServer use an info-tip to report http response status except OK.
 (devwebserver.exe)
 
 (W14AC1)

Loading a project may not restore all watch expressions from the project.xpj.<user> file.
 (xppworkbench.exe)
 
 (W14ACD)

If the user opts for "rebuild target" because source code was changed while debugging a cxp page then the debug
session becomes unusable. It is required to reset the debug session (Alt+F2) and start the debugger from scratch.
 (xppworkbench.exe)
 
 (W14ACF)

Using the "Stop on Dll load" feature of the debugger leads to implicit breakpoints for all procedures/functions/methods in all dll's being loaded dynamically. These implicit breakpoints must be cleared after having executed one of them.

Unfortunately clearing those breakpoints does not occur in all cases when debugging using the F7 or F10 command. The problem does not occur after F5.

 (xppdbgk.dll)
 
 (W14ACK)

Have tray-icon for DevWebServer with quit and status context menu items. Quit performs shutdown, Status shows dialog with url, port and hostname.
 (devwebserver.exe)
 
 (W14ACY)

The function FToC() always returns a binary string of the length 8 where each byte equals Chr(0).
 (xbtbase1.dll,xbtbase2.dll)
 
 (W14AD1)

URLs to resources of the types as shown below should be supported by the class HttpEndPoint: 
.html, .htm, .gif, .png, .jpg, .js, .css, .woff, .eot, .otf, .ttf, .svg and .json

 (xpprt2.dll)
 
 (W14AD3)

The following interfaces have been removed:
 1. WebHandler:onRequest() 
 2. WebHandler:ContentType 

The following interfaces must be documented:
 1. WebHandler:Execute()
 2. WebHandler:HttpResponse
 3. WebHandler:HttpRequest

 (xpprt2.dll)
 
 (W14AD4)

Using the PGDBE, OrdCreate() and OrdListRebuild() fail with non-empty tables with umlauts in key values.
 (pgdbe.dll)
 
 (W14AD7)

The <cCookie> parameter of LoadFromURL() is handled incorrectly. Passing a NIL value by reference in <cCookie> causes the parameter to be ignored. In this case, however, <cCookie> should be set to the cookie returned by the server.
 (asinet10.dll)
 
 (W14ADT)

LoadFromURL() returns a string with a trailing zero (NULL terminator) in its <cCookie> parameter.
 (asinet10.dll)
 
 (W14ADU)

Assigning a character string that is longer than a character field raises a runtime error. Instead it should silently truncate the string.
 (pgdbe.dll)
 
 (W14AFD)

The function Valtype() returns the type "C" for memo fields (ValType(field->comment)=="C"), however "M" should be returned.
 (pgdbe.dll)
 
 (W14AFF)

The thumb height of the vertical scroll bar is sometimes not computed correctly in method XbpBrowse:RefreshAll(). For example, if the new data displayed by :RefreshAll() has less rows than before, the vertical scroll bar may still allow to scroll the previous (larger) area. 

 (xppui2.dll)
 
 (W14AFP)

XbpBrowse:RefreshAll() may compute an incorrect data window when called after the record
pointer was moved using DbSkip(). Instead of showing the current row at the top of the
visible area, the display area may not be updated at all.

 (xppui2.dll)
 
 (W14AFQ)

The online help must be a seperate feature item in the "Custom Setup" dialog of the MSI installation package. The installation directory must be help20.
 (xpp20-en.msi)
 
 (W14AG2)

The name of the method :start() in the example of the HttpEndPoint class is misleading and should be renamed to :hello().
 (xpplang20.chm)
 
 (W14AGD)

The readme must be updated to reflect new behaviour of the installation package. An installation will no longer require a previous version to be deinstalled. If an installation already exists then certain aspects of the existing installation are not be invalidated. This includes the workbench settings and file associations.
 (readme.html)
 
 (W14AGN)

Remove the "Choose Setup Type" dialog and use the "Custom Setup Dialog" only. By default, all features except apache are enabled so users can perform an installation without further action. Power users can individually choose what shoud be installed.
 (xpp20-en.msi)
 
 (W14AGR)

Rename the following start menu items:

Start Server -> WAA Server Start
Configuration -> WAA Samples
Web Samples Source -> Web Samples

 (xpp20-en.msi)
 
 (W14AGU)

When installing Xbase++ using the MSI installation package the feature "ActiveX Redistributables" must be installed by default.
 (xpp20-en.msi)
 
 (W14AHA)

When installing Xbase++ the option "Environment Variables" must become a distinct feature on the "Custom Setup" dialog.
 (xpp20-en.msi)
 
 (W14AHB)

A commandline ("CMD Shell") with an environment suitable for using the Xbase++ 2.0 build tools can only be opened via Project Manager, and only if a project is loaded. An item for opening such a comandline should also be available in the "Tools" menu.
 (xppworkbench.exe)
 
 (W14AHT)

---

#### Build 2.00.502 (closed workitems)
If the OBJ_DIR points to a folder on a harddrive different to the drive where the project is then rebuilding the
dependencies (pbuild -g or menu Build->Rebuild Dependencies) will add leading "..\" to the target name and
to the intermediate node project.xpj.
 ()
 
 (W14AA4)

Implementation of SocketNegotiateSSL(), required to upgrade existing socket connection to ssl connection.
 ()
 
 (W14AB2)

Implement SocketGetHandle() to gain access to the operating-system handle/descriptor of a socket.
 ()
 
 (W14AB3)

CXP params member not initialize if no params passed.
 ()
 
 (W14ABA)

Passed param values are "lowered" by DevWebServer. In other words, DWS changes passed parameter values.
 ()
 
 (W14ABB)

Childs positioned using the XBP_XCENTER and XBP_YCENTER layout contants may be off-center if the form is maximized.
 ()
 
 (W14ABP)

If the <cAlias> parameter is used with the FieldWBlock() function and specifies a workarea different than the current workarea, the return value either is NIL or a codeblock which is incorrect.
 ()
 
 (W14AC7)

The value INVALID_SOCKET is not accepted as a parameter by socket functions accepting a socket descriptor.
 ()
 
 (W14AC9)

If a RETURN statement contains an expression with a user-defined function and the "Step Over" command is executed, the debugger performs a "Step Into" command instead. This causes execution to go into the called procedure instead of stepping back into the calling context.
 ()
 
 (W14ACL)

If a RETURN statement contains an expression with a user-defined function and the "Step Over" command is executed, the debugger performs a "Step Into" command instead. This causes execution to go into the called procedure instead of stepping back into the calling context.
 ()
 
 (W14ACN)

The Workbench debugger now uses a cast to the Thread class when accessing the :debug member variable. This is done in case the application reintroduces :debug in a custom class derived from Thread.
 ()
 
 (W14ACS)

Deadlocks may occur when resizing XbpDialog windows which have :SizeRedraw set to .T..
 ()
 
 (W14ACT)

The debugger cursor (source line highlight state) sometimes is not reset correctly. This occurs when another source file is activated in the editor before executing any debugger command or performing a reset program (end debugging). In this case, more than one line is marked as the current line in the source code being debugged.
 ()
 
 (W14ACU)

The XbToolsIII functions FToC() and CToF() must be marked as deprecated In the documentation.
 ()
 
 (W14AD2)

Presentation Parameters specified for an XbpColumn object may not be realized correctly if the column is
added to the XbpBrowse using :AddColumn(). Depending on the settings specified in the Presentation Parameters, this may cause incorrect colors or cell dimenstions to be used when the column becomes visible.
 ()
 
 (W14ADA)

Childs anchored to opposite borders using the LayoutManager class may be positioned incorrectly if the parent is resized so that the child's dimension becomes negative.

 (xppsys.dll)
 
 (W14ADC)

The AChoice() functions may terminate returning 0 (no selection) if a space character is in the keyboard buffer. This occurs only under specific circumstances.
 ()
 
 (W14ADF)

Webhandler fails to process web requests with parameters such as "http://server/class/method?name1=value1".
 ()
 
 (W14ADH)

In case a webbrowser is closing a socket right after successfully connecting to the WebHandler/WebSockets the message "Http Request malformed or socket error(-1)" is printed to the debug output log. The message is misleading as in this case no error occurred.
 ()
 
 (W14ADK)

The function SocketSendTo() returns a value of an incorrect type if one of the passed parameters are of the wrong type.
 ()
 
 (W14ADN)

The return value of SocketCatMark() is always incorrect.

 ()
 
 (W14ADP)

If the current context is changed by double-clicking an item in Callstack View, the corresponding source file and line are displayed in the editor. However the variables view is not updated accordingly.
 ()
 
 (W14ADQ)

If :listBoxSize() is used to increase the size of the drop-down part of an XbpComboBox object, clicking into the drop-down part may no longer select the corresponding item. This occurs if the mouse pointer is positioned under the drop-down arrow.

 (xppui1.dll)
 
 (W14ADR)

The debugger's Watch view is not updated correctly when switching to another target. If one or more watch expressions were defined for the current target, these expressions are not removed. Instead, the watch expressions defined for the new target are added to Watch view.
 ()
 
 (W14ADS)

Var2Bin()/Bin2Var() as well as SAVE TO / RESTORE FROM fail to handle objects of class DataObject and derived classes properly. It is possible that some or all dynamic members are not saved.
 ()
 
 (W14ADW)

The DevWebServer is not able to handle http requests which need to be normalized such as it is the case if an %20 is in the URL.
 ()
 
 (W14ADY)

.XFF files saved with the Xbase++ Form Designer application can no longer be opened. Instead, an XPPFATAL error is raised ("stack overflow").
 ()
 
 (W14AFA)

The editor options dialog doesn't allow to specify fonts smaller than 8 points. However, other development packages such as Visual FoxPro use 7 point fonts. The Workbench should also allow using smaller fonts for compatibility.
 ()
 
 (W14AFL)

The debugger's STEP BACK command only examines the calling procedure for finding the next line of code to execute. If the current procedure was called from within a RETURN statement (ie. if there is no further code to execute in the calling procedure), execution will not be stopped. The same behavior occurs under said conditions when using the STEP OVER command.
 ()
 
 (W14AFN)

---

#### Build 2.00.488 (closed workitems)
Ensure that node/attribute symbolic-name scanner in rt2 xml parser conforms with intersection of http://www.w3.org/TR/2008/REC-xml-20081126 and Xbase++ language names and token definitons.
 (xpprt2.dll)(W14AAQ)

Methods :SetPos(), :SetSize(), :SetPosAndSize() of XbpComboBox class yield a runtime error after the size of the edit component was changed using the SLESize() method.
 (xppsys.dll)(W14AA2)

Problem with owner-drawing variable-height items in XbpComboBox objects.
 (xppui1.dll)(W14AA3)

Websamples suppliers.cxp is broken due to an unresolved external Var2Xml(); cxc-builder needs to request xpprt2.lib by default.
 (cxc-builder.exe)(W14ABJ)

The file handle used to read the project.xpj.<user> file remains open until the workbench is closed. Hence it is
not possible to delete the file project.xpj.<user> although the project was closed.
 (xwbassochlp.dll,xpprt2.dll)(W14ABL)

The classes SmtpClient and Pop3Client do not support SSL encrypted communication.
 (asinet10.dll)(W14ABR)

The PreProcessor and Xbase++ compiler use stderr and stdout in inconsistent way. Leading to output such as a warning splitted into those different output channels. This in turn causes outout in the Xbase++ Workbench message window to be garbled.
 (xpp.exe,arc.exe,alink.exe,xppfilt.exe,aimplib.exe,pbuild.exed)(W14ABT)

If the "Debug INIT/Startup procedures" setting is off, breakpoints in INIT/Startup procedures only fire in the first debugging session after starting the Workbench. In subsequent debugging sessions, the breakpoints are ignored. Instead, execution only stops at breakpoints which reside in normal procedures.
 (xppdapi.dll)(W14ABW)

The Xbase++ Workbench project and code-explorer trees do not show the proper entities if resource file specific keywords (icons, bitmap, file or pointer) are used in prg files.
 (xppworkbench.exe)(PDR:06300)(W14ABX)

"Goto Cursor" command is ignored when debugging CXP pages. Instead, execution continues past the current cursor position and depending on whether breakpoints were set in the code, may never stop.
 (xppdbgk.dll)(W14ABY)

Gesture-support in XbpBrowse does not work with certain touch pads.
 (xppui2.dll)(W14AB1)

ALINK fails to handle double quoted path names if full qualified filename had a single quote.
 (alink.exe)(W14ACB)

Having dependent DataObjects(), that is DataObjects created with the copy() method leads to loss of memory and possible application hangup.
 (xpprt1.dll)(W14ACC)

Breakpoints cannot be set in code not (yet) loaded into the executable once the application is being debugged. This makes it difficult to debug code which is part of a larger framework, such as dynamic DLLs or CXP pagelets.
 (xppworkbench.exe,xppdbgk.dll)(W14ACH)

If a RETURN statement contains an expression with a user-defined function and the "Step Over" command is executed, the debugger performs a "Step Into" command instead. This causes execution to go into the called procedure instead of stepping back into the calling context.
 (xppworkbench.exe)(W14ACL)

If a RETURN statement contains an expression with a user-defined function and the "Step Over" command is executed, the debugger performs a "Step Into" command instead. This causes execution to go into the called procedure instead of stepping back into the calling context.
 (xppdbg.exe)(W14ACN)

The Workbench debugger now uses a cast to the Thread class when accessing the :debug member variable. This is done in case the application reintroduces :debug in a custom class derived from Thread.
 (xppdapi.dll)(W14ACS)

Deadlocks may occur when resizing XbpDialog windows which have :SizeRedraw set to .T..
 (xppui1.dll)(W14ACT)

The debugger cursor (source line highlight state) sometimes is not reset correctly when the "Step Into" or "Step Over" command is executed. This occurs when another source file is activated in the editor before the executing the debugger command. In this case, more than one line is marked as the current line in the source code being debugged.
 (xppworkbench.exe)(W14ACU)

---

#### Build 2.00.485 (closed workitems)
Fixed issue with DataObject:ClassDescribe being not 
 a class method. (xpprt1.dll, PDR:06493)(W14AAA)

Rebuilding dependencies produced incomplete xpj file
 in case OBJ_DIR in xpj has full qualified pathname. 
 (pbuild.exe)(W14AAB)

Pbuild failed with internal error in case OBJ_DIR 
 in xpj has full qualified pathname. (pbuild.exe)(W14AAC)

Open prg by double click in project manager fails in case file is
 located on different drive. (xppworkbench.exe)(W14AAD)

Target fails to execute or being debugged in case TARGET_DIR is
 a full qualified path name. (xppworkbench.exe)(W14AAF)

Installation of workbench without compiler tools leads to exceptions 
 if build actions are used. (xppworkbench.exe)(W14AAG)

Filenames missing in compiler warnings made it impossible to navigate
 to the source code location using click/return in the messages tab. 
 (xppcfe.dll,xpperr.dll)(W14AAH)

Malformed compiler warnings may lead to incorrect icons
 such as error-icon for warnings to be shown in message tab.
 (xppcfe.dll,xpperr.dll)(W14AAJ)

Added XbpBrowse:goPhyPosBlock which allows compatible usage patterns
 with the new navigational behavior; the record pointer is reset to
 the selected record after stabilization.
 (xppui2.dll)(W14AAK)

Corrected error message in IDE when pbuild cannot be started.
 (xppworkbench.exe)(W14AAL)

Per-build changelog added to documentation as well as TOC restructured.
 (chg20.chm)(W14AAN)

Moved known issues from readme to documentation.
 (readme.html,chg20.chm)(W14AAP)

---

## Compiled Xbase++ Pages
The Compiled Xbase++ Pages (CXP) are new in 2.0. The following is 
a list of possible starting points for the CXP technology.

Creating your first CXP page

CXP Technical concepts explained

---

## Known Issues
**Documentation:**

The German product edition of Xbase++ 2.0 is shipped with English documentation.

**PostgreSQL ISAM:**

There are issues with complex filter expressions when using the PostgreSQL ISAM
 support. For example, the usage of a user-defined function in a filter
 expression may lead to an invalid or incorrect set of data.

**Universal SQL:**

Using larger binary data in Universal SQL statements such as SQL INSERT 
 or SQL UPDATE may lead to performance issues.

Universal SQL currently fails if the target of an SQL SELECT 
 operation is another workarea (INTO CURSOR clause). Use the INTO ARRAY or INTO OBJECTS clause instead.