# waa20

---

## Read me first
Welcome to the Alaska Web Application Adaptor (WAA).
With this application server development kit, you have chosen an
advanced server architecture based on the leading 32-bit
multi-threading technology of the Alaska Xbase++ application development
tool. WAA not only lets you integrate your database applications with the
Internet (Web) very easily, it also solves a major shortcoming of
Common Gateway Interface (CGI)-based Web applications: scalability.

In CGI-based Web applications, the application is an executable file
which is launched on the Web server once a client station requests
an application. If many client stations request the same application
at the same time, a heavy workload is created on the server. This again
leads to either a poor response time or a high memory requirement on the
server side, or both. Thus, the response time of CGI-based Web applications
rapidly deteriorates with the number of clients connected to the Web
application server.

With the Alaska WAA, a Web application resides in a DLL file, rather than an
EXE file. WAA loads a DLL file once and is then ready for client connections.
Each time a client makes a request for an application, the WAA server fulfills
it in a different thread. This way, server memory is reserved for data required
by the client connection, while memory for the application logic remains
shared for all client connections. Therefore, the WAA approach
leads to a drastically reduced memory requirement on the server. In turn,
the response time of the Web server becomes dependent on the complexity
of the Web application, or complexity of the application logic, rather
than the number of client connections. Also, the multi-threading
technology provides for a truly scalable server architecture where
the server performance can be increased by using SMP rather than by
increasing memory.

**Requirements**

WAA requires the following, properly installed and running, items:

-

Internet Protocol (IP infrastructure must exist)

-

HTTP server (like the Apache HTTP server provided with the WAA installation)

-

Xbase++ runtime environment version 1.90 or higher (available on the installation package)

-

Gateway between the HTTP server and WAA (provided with the WAA installation)

-

Web applications (what you develop and deploy on the Web)

---

## Installation
This documentation describes the configuration steps, which include the following items:

-

Deployment of the WAA gateway to the HTTP server of your choice.

-

Configuration of the WAA gateway.

-

Configuration of the HTTP server.

-

Deployment of the HTML page that serves as starting point for the WAA samples.

The following sections will guide you through all the steps required for installing
the WAA and integrating your database applications with the Web using the Alaska Web
Application Adaptor. Please refer to the chapter
Planning Client and Server Sides
to get a better understanding of the WAA concept which includes a Web server, the
WAA gateway and the WAA server itself.

---

### WAA Server kit
By default the WAA development kit is installed on drive C: whereby the
location is split into two parts. The first part contains the binaries
and is installed in the *Program Files* folder, which on 32-bit operating
systems is: *C:\Program Files\Alaska Software\waa20* and on 64-bit operating
systems is: *C:\Program Files (x86)\Alaska Software\waa20*.

The following directories are created if the respective feature was enabled
during the installation process:

| Directory | Description |
|---|---|
| Gateway | Gateway between the HTTP server and WAA |
| Server | Web Application Adaptor (WAA) and Xbase++ runtime |

The connection between the HTTP server and the WAA is managed by a gateway
that is available as CGI application for Windows and Linux and as ISAPI
module for the Microsoft IIS web server. How to install and configure the
gateway depends on where and how the HTTP server is installed.

The second part is installed to the *Documents* folder of the user who is
installing the WAA package. On operating systems up to Windows XP, this folder is
named: *C:\Documents and Settings\<username>\My Documents\Xbase++\waa*,
while on later operating systems, the folder is named:
*C:\Users\<username>\Documents\Xbase++\waa*.
The configuration file "waa1srv.cfg" is installed in this folder.

Depending on what feature was enabled during the installation process, the
following directories are created:

| Directory | Description |
|---|---|
| Logfiles | The directory where the WAA Server writes its log files to |
| Samples | The WAA sample collection |
| Waa-data | The database files for session management |

---

### HTTP server
An HTTP server provides the connection between a Web browser like FireFox
or MS Internet Explorer, often working on a remote client station, and the
WAA server. The HTTP server and the WAA server can be installed on the
same or on two different computers. If you do not have an HTTP server running,
you may install the Apache HTTP server supplied with the WAA development kit.

If you intend to use a different HTTP server, or if you have an HTTP server
already up and running, please refer to the installation guide that comes
along with that server product. After an HTTP server is installed, you must
connect it with the WAA server. This connection is provided by the WAA
gateway which must be installed and configured on the computer that runs
the HTTP server.

As a rule of thumb, the HTTP server must have a ...\CGI-BIN directory where
the "waa1gate.exe" gateway is to be installed. The name of this directory,
however, can vary between different HTTP servers; it can even be a virtual
directory. It is therefore highly recommended to consult the documentation
of your HTTP server for detailed information.

---

#### Apache HTTP server
The WAA development kit includes the Apache HTTP server
for the Windows platform. Note that the HTTP server and the WAA
server may reside on two different workstations. For a complete documentation
of the Apache HTTP server refer to *http://www.apache.org/docs*.

To install the Apache Web Server, select *Apache Web Server* in the *Start*
menu entry of the WAA installation. The file *apache_2.2.10-win32-x86-no_ssl.msi*
is a Microsoft Installer Package and installs the Apache HTTP server as a service
on your computer. During the installation process it is recommended not to change
the directory into which the Apache server will be installed as all help files
depend upon this installation directory.

Detailed information about the WAA installation can be found in the section
WAA Server kit.

---

#### Microsoft Internet Information Server
This section includes notes on how to install the Microsoft
Internet Information Server, referred to as IIS from here on.

**For IIS versions smaller than 4.0**

First install the MS IIS by opening the Network icon in the Control Panel.
Select Services and click the Add button. Now select the IIS (or Peer Web Services,
if you are running Windows NT Workstation). Follow the installation instructions.
If you had a Service Pack for Windows NT installed, you should install it again.
As default, Windows NT installs the version 2.0 of the IIS. Service Pack 3 for
Windows NT upgrades this to version 3.0.

**For IIS versions 4.0 to 6.0**

Make sure that your system fulfills the requirements for the IIS 4.0 and
install it from the Windows NT-Option Pack CD. A standard installation
enables WAA to run properly.

**All versions up to version 6.0**

After a successful installation of the IIS, use the Internet Service Manager
to configure your HTTP server. Select the WWW service and check if you already
have a virtual directory named /SCRIPTS. If this is not the case, add a
new virtual directory and make sure that it will allow for accessing and
executing programs. Note that every virtual directory is mapped to a
physical one; so you have to make sure that the physical directory really
exists. For example, the virtual directory /SCRIPTS can be mapped to
the physical directory C:\INETPUB\SCRIPTS. This does not create the
\INETPUB\SCRIPTS directory on drive C:, but only maps a virtual directory
to this location. The Read and Execute rights must be granted by checking
the corresponding check boxes.

**For IIS version 7.0**

The Internet Information Server 7 (IIS7) is available for Windows Vista
Professional (Business, Enterprise and Ultimate) and later (Professional Edition)
operating systems. Make sure that your system fully meets the requirements
for the IIS7.

To install IIS7, select *Programs* in the control panel. In the category
*Programs and Features*, select *Turn Windows Features on or off*.
Select the item *Internet Information Services*.

Using IIS7, the preferred gateway is "waa1gate.dll". You therefore need to ensure
that the option *ISAPI Extensions* is enabled. *ISAPI Extensions* is a sub
item of *Turn Windows Features on or off* -> *Internet Information Services,
World Wide Web Services* -> *Application Development Features*.

Refer to the section IIS version 7.0
on how to configure the IIS7 Web Server to run the sample collection coming
with the WAA installation package.

Information about the IIS7 and its configuration can be found
on the IIS website http://www.iis.net.

---

## Configuration
After the installation is complete, you need to configure the three
components of the development kit: HTTP server, gateway and WAA server.
For this you must edit various configuration files using a standard ASCII
editor.

The best way to familiarize oneself with the Web server and the WAA server
is to configure the Web server and the WAA gateway to be able to access the
sample collection that comes with the WAA installation package.

For this, the WAA gateway and its configuration file must be deployed on the
Web server. Furthermore, the HTML index page which serves as starting point to
the web applications of the sample collection must be deployed to the
document root directory of the web server. Depending on the type of WAA gateway,
this index page can be *indexEXE.htm*, *indexISA.htm*, or *indexDLL.htm*.

The index pages differ only in the request paths of the URLs used to invoke
the WAA applications. If the WAA gateway should be accessible via a different
request path, then the corresponding index HTML page must be adapted accordingly.

The WAA samples depend on the ability to write files to the web server's root
directory. It is therefore necessary to ensure the appropriate credentials for
the application.

The sample application *Klondike Computer Shop* depends on the existence of
the folder *temp* in the document root directory. It is recommended to assure
the existence of this folder.

In this section you can find the basic steps on how to configure different
types of Web servers to work with the appropriate WAA gateway. This is outlined
for the Apache Web server,
the IIS up to version 6 and the
IIS version 7.0.
A generic description of other Web servers can be found
here.

---

### Apache HTTP server (version 2.2.10)

**Attention:** The following steps require copying of files and creating folders
in directories of the Apache installation. On the Windows operating systems Vista
and higher, ensure that these steps are done with Administrator privileges.
Alternatively the User Access Control (UAC) may be turned off.

The description below refers to the installation directory of the Apache
web server. By default, the Apache web server installs to the directory
*C:\Program Files\Apache Software Foundation\Apache2.2*. On Windows
64-Bit, the directory is *C:\Program Files (x86)\Apache Software Foundation\Apache2.2*.
For information about the WAA installation location refer to the chapter
WAA Server kit

**1:** The *Klondike Computer Shop* from the WAA's sample collection
depends on the folder *temp* in the *DocumentRoot* directory of the
Web server. Create the folder *temp* in the directory *htdocs* of
the Apache web server installation.

**2:** From the WAA sample collection, copy *indexEXE.htm* to the *DocumentRoot*
directory. The file *indexEXE.htm* can be found via a click on the item
*Sample Collection* of the WAA installation in the Windows *Start* menu.
The Apache web server is configured to use the file "index.html" as the default
page, so you may want to rename *indexEXE.htm* to *index.html*.

**3:** Copy the files "waa1gate.exe" and "waa1gate.cfg" from the directory
*\gateway\w32* of the WAA installation to the folder *cgi-bin* of the
Apache web server installation. For more information on how to configure the
gateway, refer to the section WAA gateway
of this manual.

If you want to configure your Apache server beyond this setup, please read
the comments found in the Apache configuration file *HTTPD.CONF*
and refer to *http://www.apache.org/docs*. By default, the
configuration file can be found in the directory
*C:\Program Files\Apache Software Foundation\Apache2.2\conf*.

---

### IIS up to version 6.0
Copy the file "waa1gate.cfg" from the \WAA1W32\Gateway\ISAPI directory of your WAA
installation to the \WINNT\System32\inetsrv directory of your Windows installation.
If the configuration file is not placed in the \WINNT\System32\inetsrv directory,
you will receive error messages when the WAA gateway is accessed.

**Note:** Depending on the setup of your IIS installation and depending on the
Windows operating system used, the default location for the configuration file
differs.

Edit the copied gateway configuration file and set the variable "docroot=" to
the physical directory where you will store your HTML pages. IIS uses
the directory \Inetpub\wwwroot as default. Make sure that the variable
"hostname" matches the name of the machine that will be running the WAA
server. If this variable is not set correctly, the WAA gateway will not
find the WAA server. If the WAA server is running on the same machine as
the WAA gateway and HTTP server, this variable can remain on its default
setting "localhost".

Now copy the file "waa1gate.isa" from the \WAA1W32\GATEWAY\ISAPI directory to
the physical directory matching your virtual \SCRIPTS directory. Be sure
that you copy the file with the extension ".ISA" -- the IIS will not work
properly with a "normal" DLL, it insists on DLLs with the extension ".ISA".

**Note:** There is a "waa1gate.dll" file in the ISAPI directory which does not
differ from "waa1gate.isa" except for its extension.

For more information on how to configure the WAA gateway, refer to the section
WAA Gateway in this manual.

By default, the document root directory for the IIS is C:\Inetpub\wwwroot.
Install the file "indexISA.htm" from the WAA sample collection to this
directory. Also create a folder *temp* in this directory, as the
*Klondike Computer Shop* sample application depends on this directory.

---

### IIS version 7.0
The following description refers to the installation directory of the WAA server.
By default the WAA server installs to the directory
*C:\Program Files\Alaska Software\waa20.* On Windows 64 Bit the directory is
*C:\Program Files (x86)\Alaska Software\waa20.*

**1:** From the folder *gateway\isapi* of the WAA installation copy the files
*waa1gate.dll and waa1gate.cfg* to the folder *C:\Windows\System32\Inetsrv.*
Please refer to the section WAA Server kit for
more information about the WAA installation. For more information on how to configure
the gateway, be referred to the section WAA gateway
in this manual.

**2:** The WAA sample collection depends on a folder *temp* in the
*DocumentRoot* directory of the Web server. Create the folder *temp*
in the directory *c:\inetpub\wwwroot.*

**3:** Copy the file indexDLL.htm from the WAA sample collection to the folder
*c:\inetpub\wwwroot.*

**4:** The WAA sample collection depends on write permissions for the document root
of the Web server. Ensure that the folder c:\inetpub\wwwroot exposes write permissions
to *IIS_IUSRS* and *IUSR.*

**5:** Create a request path that is mapped to the WAA gateway. For this start
the *Internet Information Service (IIS) Manager* by entering the command
*inetmgr* on a command line.

On the *Connections* pane mark *Default Web Site* and then double click
the item *Handler Mapping*. Click on *Add Script Map* on the *Actions*
pane. For running the WAA packages coming with the sample collection it is
recommended to fill out the form with following values:

**Request Path:** /scripts/waa1gate.dll

**Executable:** C:\Windows\System32\inetsrv\waa1gate.dll

**Name:** Waa Gateway

Once this has been accomplished any HTTP request using the form
*http://<your server>/scripts/waa1gate.dll...* will be directed to the gateway.

---

### Other HTTP servers
The WAA gateway can be configured for other HTTP servers, as described for
the Apache HTTP server. That means, "waa1gate.exe" and "waa1gate.cfg" must
be copied to the \CGI-BIN directory and the settings "host=", "port="
and "docroot=" must be defined in the configuration file.

---

### WAA gateway
The following files must be located in the same directory: "waa1gate.exe",
"waa1gate.isa" or "waa1gate.dll" and the file "waa1gate.cfg".
In "waa1gate.cfg" you must specify the host name of the computer where
the WAA server is run, the port number to be used by the gateway, and
the document root directory used by your HTTP server.
In case the Web server and the WAA server are both running on the
same machine, the host name can be *localhost*.
If you do not know the host name, consult your network administrator.
Under Windows you can find the computer's host name by typing
*HOSTNAME* on a command prompt. It is recommended to use 1024 as
port number. This is an example gateway configuration:

```
  //
  // basic configuration file for the WAA gateway
  //
  hostname = www.smartguys.com
  port     = 1024
  docroot  = C:/Program Files/Apache Software Foundation/Apache2.2/htdocs
```
Alternatively you can specify the IP address for *hostname*.
If you don't know the IP address, you can obtain it by typing
PING <host name> on the command line. This will display the IP
address of the host computer. The configuration file then could
look like this:

```
  //
  // basic configuration file for the WAA gateway
  //
  hostname = 192.153.1.13
  port     = 1024
  docroot  = C:/Program Files/Apache Software Foundation/Apache2.2/htdocs
```
An optional configuration variable can be specified in the "waa1gate.cfg"
file for sending e-mail. It specifies the name of the mail server:

```
  smtphost = mailServerName
```
If not specified, this variable defaults to *smtphost = mail*.

Another optional configuration variable can be specified to limit the
approximate maximum file size allowed to be uploaded to the server.
This may be useful when the web application implements file uploads
from the client site to the WAA server and/or when the server
shouldn't handle files of arbitrary size.

Please note that the upload includes the file(s) as well as protocol
overhead. This means that the maximum size of the file(s) to be
transferred is always slightly less then the size specified.
*MaxUploadSize* is expressed in Kilobytes and defaults to 0 which means
that no restriction is active:

```
  maxuploadsize = 0
```

---

### WAA server
The configuration data for "waa1srv.exe" is provided in two ways:
via environment variables and with the "waa1srv.cfg" configuration file.
The "waa1srv.cfg" file contains the locations of package DLLs to
be loaded automatically when "waa1srv.exe" is started. Check the
"waa1srv.cfg" file for the correct locations of package DLLs.

You must specify the environment variables required by "waa1srv.exe".
The easiest way to do this, is by creating a batch file similar to this one:

```
  REM File: STARTWAA.BAT
  REM
  REM Setting environment variables for WAA1SRV.EXE
  SET WAA_WORKERTHREADS=10
  SET WAA_HOST=www.smartguys.com
  SET WAA_PORT=1024
  START %1 WAA1SRV.EXE
```
This batch file ("startwaa.bat") sets the environment variables before
"waa1srv.exe" is invoked. For debugging WAA packages, the Xbase++ debugger
may be passed as parameter to the batch file. The WAA executable is then
loaded into the debugger.

The following environment variables are supported by the "waa1srv.exe":

WAA_WORKERTHREADS


This is the maximum number of threads available for servicing client
requests. The recommended value is 10. You can increase this number later
if this is required. The maximum number of threads equals the maximum
number of simultaneously-serviced client connections. When you develop
package DLLs providing complex and time consuming application logic,
you should increase the maximum number of threads.

WAA_HOST


This is the host name of the workstation on which the WAA server is
running.

WAA_PORT


This indicates the port number which is used for communication between
WAA gateway and server. You must enter the same port number in the
"waa1gate.cfg" configuration file for setting up the gateway.

WAA_NAME


This environment variable is only required when more than one WAA server
is running on a computer (e.g.: SET WAA_NAME=WAASERVER1). In a normal,
single server installation, WAA_NAME does not need to be specified.

WAA_TRACE


If this environment variable is set to "ON", then more detailed
information about the request is printed into the WAA log file. By default
WAA_TRACE is set to "OFF".

WAA_INTERNAL_LOG


If this environment variable is set to "ON", then the WAA log file contains
information about internal server errors recovered by the error management.
This might be helpful for Alaska Technical Support to analyze WAA related issues.
WAA_INTERNAL_LOG is set to "OFF" by default.

WAA_CONFIGURATION


Normally this environment variable is created by the WAA installation
package and contains the directory path from where the package configuration
file "waa1srv.cfg" is loaded.

If the environment variable WAA_CONFIGURATION is not set, then
the file "waa1srv.cfg" is read from the directory where the WAA server is
installed and the log files are created in the same directory.

---

### Testing the configuration
After completing the configuration, you should perform the following tests, to verify that
everything works properly and correctly.

**A) Test the availability of the HTTP server**

On the machine where the HTTP server is running, open a web browser and enter the following
URL to navigate to the default HTML page of the HTTP Server: *http://localhost*. After
this has been successfully accomplished, append the name of the index page file (that was
earlier copied from the sample directory to the root drive of the HTTP server) to the URL.
For example, if the HTML file *indexdll.htm* was copied, enter following URL:
*http://localhost/indexdll.htm*.

**B) Test the communication between the HTTP server and the Gateway**

Start your Web browser, like Internet Explorer or Mozilla, and connect to the HTTP
server by entering the host name of your HTTP server as URL, for example
*http://www.smartguys.com*. If the index page of the WAA samples package is not
configured as the default index page, then it is required to explicitly request the
page "indexEXE.htm", "indexISA.htm", or "indexDLL.htm" using the URL
*http://www.smartguys.com/indexEXE.htm* for example.

Ensure that the WAA server is not running and click any link or one of the push buttons
displayed on the samples' start-up page. The following error should be displayed:

```
  WAA Gateway Error
  Description: WAA1GATE cannot establish connection to WAA1SRV
  Code:        10061
  Message:     No connection could be made because the target
               machine actively refused it.
```
This error message indicates that the HTTP server has invoked the gateway
properly and that the WAA server is not available (since at this stage we have
not yet started the WAA server). If you do not get this error message, you must
check the deployment of the WAA gateway as described in earlier sections.
Also check the data in "waa1gate.cfg" as described in the section
WAA Gateway.

**C) Test the communications between the Gateway and the WAA server**

The next step is to start the WAA server. For this, execute the entry
*Start Server* of the WAA installation in the Windows *Start* menu.

Now reload the index page of the WAA samples in your browser as described above
and click on any link or on any push button that is displayed.

A click on the push button *A Computer Shop* may return the following error
page:

```
  WAA Gateway Error
  Description: Cannot open file <document root>\htdocs\temp/Waablue.gif
  Code:        0
  Message:     The operation completed successfully.
```
This message indicates that the gateway was not able to write the file
*Waablue.gif* to the folder *temp*. In that case ensure that this
folder exists.

Should you observe different error messages at this stage, then the WAA gateway
can not communicate with the WAA server. In that case, you must re-check the
configuration and environment variables required for "waa1srv.exe".

If your Web browser displays a new HTML page after a link or push button is
clicked, both installation and configuration are correct and verified!

---

## Web application overview
This section gives some overview about the general architecture
of a WAA Web application.

---

### Planning client and server sides
From the basic concepts described in the chapter My first Web application
it is clear that a Web application consists of a client and server side.
The server side is programmed with Xbase++ while the client side is
predefined. It can be any Web browser, like Firefox, Opera or the Internet
Explorer, for example. In addition, the data format for the client side is
predefined so that a Web application must provide data for the client in
HTML format. This again requires you to program the server side with PRG code,
and to plan how data is presented in a Web browser, or which HTML code
will be sent from your Web application to a remote client. Before we look
at the different steps for developing a Web application, let us first
review which parts client and server side consist of and how they
communicate:

***Communication flow in Web applications***

The diagram shows that five components in total are involved in the
communication. When you program your Web applications, you should
install all five components on the computer that you use for development.
This makes it easier for you to test what you have programmed. However,
you should keep in mind that the five components may reside on three
different computers when your Web application "goes public". The Web browser
is always somewhere in the Internet, while HTTP server and gateway may
reside on a different machine than WAA server and your Web application.
Therefore, you should make sure that all components are located in different
directories on your development machine, and that no component can "see"
the directory of another component. This way you assure that the
communication is done via IP, even if the components are installed on
the same computer.

The communication, or data flow, is like a closed circle in the diagram and
is initiated by the Web browser. The browser sends a request to the HTTP
server which routes it via Gateway and WAA server to the Web application.
The response is prepared in the Web application as an HTML page and sent
all the way back to the Web browser, which, in turn, can issue a new
request.

This communication cycle is a good starting point for planning your
Web applications. Try to draw the request/response actions on a sheet of
paper and assign to each required HTML page (request) one PRG module
that will prepare the response. Note that the response is an HTML page
that may lead to the next request. Your plan could finally follow
the pattern shown below:

***Planning steps for Web applications***

When you prepare a plan and know what data to present in HTML pages, you
have a good idea how to structure the PRG code that creates the HTML
pages and how to break down the PRG code into single modules.

---

### Access a WAA form function
The following example shows the pattern of HTML tags to be used for
exchanging data between a remote client (Web browser) and the WAA server
(package DLL).

```
1: <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=POST>
2: <INPUT TYPE=hidden NAME="WAA_PACKAGE"     VALUE="[package-DLL name]">
3: <INPUT TYPE=hidden NAME="WAA_FORM"        VALUE="[function name]">
4: <INPUT TYPE="text" NAME="[variable name]" SIZE=20>
5: <INPUT TYPE=submit VALUE="Send">
6: </FORM>
```
**1:**

The <FORM> tag marks the beginning of the definition of data to be sent
from a Web browser to the WAA server. For the attribute ACTION=, the
value *"/cgi-bin/waa1gate.exe"* must be used. This instructs the
HTTP server to pass received name/value pairs to the gateway which
forwards them to the WAA server. It is recommended to specify METHOD=POST
instead of METHOD=GET. The latter restricts the length of a forwarded
string to 127 characters.

**2:**

<INPUT TYPE=hidden NAME="WAA_PACKAGE" ...> must be used in order to
specify the package DLL that is to process a remote client request.
The name of the package DLL is specified with the VALUE= attribute. Note
that the name of the package DLL must be included in the WAA1SRV.CFG
file as well. An example for the configuration file is this line:

```
   addpkg = \alaska\waa1w32\source\samples\waa\alaska1\myWebApp
```

```
   addpkg = \alaska\waa1w32\source\samples\waa\alaska1\myWebApp
```
**3:**

<INPUT TYPE=hidden NAME="WAA_FORM" ...> must be used for specifying
the name of the function within package DLL that is to be invoked after
a remote client request. The name of the function is specified with
the VALUE= attribute.

**4:**

<INPUT TYPE=text NAME= ...> must be used when data is entered on a
remote station and sent to the server. The NAME= attribute defines the
variable name which must be passed as a character string to
the *oHTML:getVar()* method when retrieving remotely edited data in
the Web application. Note that TYPE= specifies the type of the
edit control displayed in the Web browser. TYPE=text displays a
single line entry field.

**5:**

At least one TYPE=submit must be present in an HTML page. It displays
a pushbutton that submits data of the <FORM> to the HTTP server. The
VALUE= attribute defines the caption of the pushbutton.

**6:**

The closing tag </FORM> is required to mark the end of a form displayed
in a Web browser.

---

### The entry point
The best thing to start with when developing a new Web application is to
design the start-up HTML page that serves as the entry point into your
package DLL. Remember, the PRG code will be linked to a DLL that is loaded
dynamically by the WAA server. There is no Main procedure in your PRG code
and nothing will be executed automatically when the package DLL is
loaded, except for the *_Register()* function which tells the WAA server
the form-functions available in the DLL (refer to the discussion in the
chapter My first Web application
for details).

The start-up HTML page must be located in the document root directory of
the HTTP server. This is required because the page is accessed by a
Web browser via an URL address. The HTTP server returns the start-up page
which must contain at least the following five lines of HTML code to
enable the Web browser to call functions inside a package DLL:

```
   <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=post>
     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="My_Dll">
     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="My_Function">
     <INPUT TYPE=submit VALUE="Caption">
   </FORM>
```
These lines define the name of the gateway, the package DLL, the form-function
to invoke and a submit button. When a user clicks this button, the names
are sent to the WAA server which invokes the corresponding function in
your Web application (**Note:** The name of the gateway is "waa1gate.isa" when
MS Internet Information Server is used as HTTP server).

If the form contains one or more html input tags of the type file and the file
contents shall be uploaded to the server then it is also
required to specify the form encoding as *"multipart/form-data"*.
If this is omitted then only the name of the file is transferred to the
WAA server.

```
   <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=post
         ENCTYPE="multipart/form-data">
     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="My_Dll">
     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="My_Function">
     <INPUT TYPE=file   NAME="File1">
     <INPUT TYPE=submit VALUE="Caption">
   </FORM>
```

---

### User interface and program flow
When the submit button is clicked in the start-up page, your Web application
will create the response and return an HTML page to the Web browser. This
is what you program in PRG code using the HTML3 object and a Context object,
if necessary. Both objects are passed to a form-function and must be used
to prepare and return the response. The HTML3 object is the one you will
use most frequently because its task is to assemble the HTML page. For
this, it has a variety of methods for creating standard HTML code. However,
the individual design of an HTML page is up to you and you should be
familiar with the HTML format and the most common HTML tags. How to design
HTML pages is beyond the scope of this discussion (there are many good books
about this), and we will concentrate on PRG code and focus on logical
issues.

The important part of an assembled HTML page is the user interface, or how
a user can interact with your Web application. This is analogous to any
Xbase++ application running on a single computer. You would use the
@..SAY..GET command or a single line edit control (XbpSLE) to obtain user
input, assign input data to a variable when the user hits the Enter key
and finally process the data in your program. This all happens in the
memory of one computer, and it is the point where the similarity between a
"normal" Xbase++ program and a HTML based Web application ends.

In a Web application, the user interface is provided by the Web browser
and you are limited to the input controls supported in the HTML tag
language. However, the most important difference is the fact that you
cannot declare a LOCAL or PRIVATE variable in your Web application for
holding a value that is edited in a Web browser. Instead, the name of a
variable and its value must be bound to the HTML page sent to the remote
computer. Let us see now what this means in terms of PRG code:

```
01:   FUNCTION _Register( oPackage )
02:      oPackage:registerForm( "My_Function" )
03:      oPackage:registerForm( "UserName"    )
04:   RETURN .T.
05:
06:
07:   FUNCTION My_Function( oHtml, oContext )
08:      oHtml:header()
09:
10:      oHtml:formStart()
11:
12:      oHtml:setVar( "WAA_PACKAGE"   , "My_Dll"    )
13:      oHtml:setVar( "WAA_FORM"      , "UserName"  )
14:      oHtml:SLE( "Enter your name:" , "USER_NAME" )
15:      oHtml:submitButton( "Send it" )
16:
17:      oHtml:formEnd()
18:
19:      oHtml:footer()
20:   RETURN .T.
21:
22:
23:   FUNCTION UserName( oHtml, oContext )
24:      LOCAL cUserName := oHtml:getVar( "USER_NAME" )
25:
26:      oHtml:header()
27:      oHtml:put( "<H1>Hello, " + cUserName + "</H1>" )
28:      oHtml:footer()
20:   RETURN .T.
```
Note that the functions *_Version()* and *_Copyright()* are omitted
in this code example for simplicity. Only the *_Register()* function
is included which registers two form-functions that can be invoked
by the WAA server. The first function *My_Function()* is called from
the start-up page as described in the previous section. It prepares the
initial response and assembles an HTML page displaying an input field
(line #14) and a submit button (line #15). Both controls form the user
interface for this Web application and are displayed by the Web browser when
*My_function()* returns. To be HTML compliant, the definition of the two
controls must be embedded in the method calls *:header()* / *:formStart()*
and *:formEnd()* / *:footer()*. If these methods are not called, the
Web browser will not display a correct HTML page, and there is no way to
find out, if the HTML page assembled by *My_Function()* is received
correctly or received at all (this is something you have to test on your
development computer).

For the Web application's program logic, there are three variables bound
to the HTML page: WAA_PACKAGE, WAA_FORM and USER_NAME (lines #12-#14). The
values "My_Dll" and "UserName" are assigned to WAA_PACKAGE and WAA_FORM, respectively,
while the variable USER_NAME has no value. It will receive what a user
types into the SLE control. However, the values of these variables
become only important when the user clicks the submit button defined in
line #15. Then, the HTML page is returned back to the WAA server which
uses the values of WAA_PACKAGE and WAA_FORM to call the corresponding
function in your package DLL. In this example, the funtion *UserName()*
would be called, where the value of the variable USER_NAME is retrieved
from the HTML object (line #24) and included in a new HTML page as a
response (line #27). Since no further input controls are included in this
HTML page, it would be the end, or last page, of this Web application.

The following statements summarize this discussion:

1.

The user interface of a Web application is created by a Web browser
from HTML code and only those input controls supported by
HTML are available. The HTML3 object has a variety of methods for
creating input controls in HTML pages (refer to a reference of
the HTML3 object for a complete method
overview).

2.

Data entered into input controls can only be retrieved if a variable
is defined for the control and bound to the HTML page.

3.

The program flow of a Web application relies on the two reserved variables
WAA_PACKAGE and WAA_FORM which are defined using the *:setVar()* method
of the HTML3 object.

4.

Each HTML page containing input controls must have a submit button for
returning that page to the Web application.

---

### Debugging Web applications
When you have implemented both the start-up HTML page and your Web application,
you should test their functionality before "going public". This is
accomplished by starting a Web browser and loading the HTML page of
your new Web application. Test the functionality of the HTML page first
and submit the form. When you get a correct response from the package DLL,
it is most likely that your Web application functions correctly.
However, there is always a chance to have overlooked a possible error
condition and you might get as a response from the WAA server a
message about a runtime error that occurred in your package DLL.
It includes the following information:

```
Error message from Alaska Software's Web Application Adaptor
Package [DLL NAME] has failed to fulfill the request of form [FUNCTION].

The following error occurred at package execution:
Error: [DESCRIPTION]
Operation: [DESCRIPTION]
[CALL STACK]

Please consult the WebAdministrator of this site!
```
When a runtime error occurs in your package DLL, it is handled by the
WAA server. An HTML page is assembled containing information about
the error condition and in which line of your PRG code the error was raised.
This information is sufficient in most cases to correct the PRG code.

In some cases, though, runtime errors are hard to isolate and require
to step through the source code using a debugger. If this is the case, you
must load the WAA1SRV.EXE binary into the Xbase++ debugger and press F5 to run the
WAA server. The debugger interrupts the startup sequence of WAA1SRV.EXE each time
a package DLL is loaded and waits in the _Register() function for your
input. To start the WAA1SRV.EXE with the Xbase++ debugger, execute
following line from the commandline:

```
    STARTWAA.BAT XppDbg.exe
```
Now you can set break points in your PRG code and press F5 again until
the WAA server is up and running. If you submit the form again from the
Web browser, the debugger interrupts the execution of your Web application
at the first break point it runs into. From here on you proceed as usual
when debugging an Xbase++ application.

---

## Developing Web Applications
This chapter describes programming techniques for developing Web
applications and how they can be accessed from a remote client. A
small project demonstrates the basic concepts for WAA1 usage,
the Standard package is discussed from the HTML point of view.

---

### My first Web application
This is a discussion of a small Web application project to provide you
with the very basic concepts to understand when using WAA1. We will
build an HTML page with an entry field where a user can enter a
name. The name is sent to the Web application where it is processed and
a response is sent back to the Web browser.

Let us first have a look at the Web browser, or client side, of the
application. It consists of one HTML file which looks like this when
displayed with a Web browser:

***Entry field in HTML page***

The user is prompted to enter his name in an entry field and a pushbutton
is displayed. The HTML code for this page consists of only 16 lines:

```
01:  <HTML>
02:  <HEAD>
03:     <TITLE>My First Web application</TITLE>
04:  </HEAD>
05:  <BODY>
06:  <B><FONT SIZE=+1>My First HTML Page</FONT></B><BR>
07:
08:     <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=post>
09:     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="myfirst">
10:     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="SayHello">
11:     Enter your name: <INPUT TYPE="text" NAME="TheName" SIZE=20>
12:     <INPUT TYPE=submit VALUE="Send it"> <P>
13:     </FORM>
14:
15:  </BODY>
16:  </HTML>
```
**
**Note for WAA version 1.90.347 and higher:** This sample utilizes the myfirst.dll
WAA package included in the WAA Server sample collection.
Upon WAA version 1.90.347 and higher the samples in general no
longer require static
html pages in the root directory of the WWW server, except the index page
of course. In order to be able to follow-through upon
explanations in this chapter, first create the html page myfirst.htm
on the root directory of the web Server. Then this page can be viewed
in a web browser when the URL *http://<servername>/myfirst.htm* is entered.

If a different WAA gateway than the waa1gate.exe shall be used, the
*FORM ACTION* in the html code above needs to be modified accordingly.

The interesting part of the code is enclosed in the <FORM> and </FORM> tags.
In line 8, the ACTION= attribute instructs the HTTP server to invoke the
gateway WAA1GATE.EXE
and pass the INPUT values on to it when the form is submitted (by clicking the
"Send It" pushbutton). Two of the
input values are defined as *hidden* (lines 9 and 10). They are not
displayed in the browser,
but have a name and a value. You will program such lines frequently since
"WAA_PACKAGE" indicates the package DLL the WAA server is to use and
"WAA_FORM" defines the function in the package DLL which creates a response.

The gateway
receives information from the HTTP server and forwards it on to the WAA
server. There, the file MYFIRST.DLL is actually addressed when
the pushbutton "Send it" is clicked. In the DLL, the function SayHello()
is programmed and processes the entered string.

The response of the Web application is displayed when the user clicks
the pushbutton. This way, the entered string is submitted to the HTTP server
together with the hidden values. The result is this:

***Result of the Web application***

Since the response is displayed in the Web browser, it is clear that the
Web application (or package DLL) assembles an HTML page and returns it via
the gateway to the HTTP server which, in turn, forwards it to the
Web browser, or client station. The assembly of the HTML page is done with
the following 24 lines of Xbase++ code which represent the entire
Web application:

```
01:  FUNCTION _Register( oPackage )
02:     oPackage:registerForm( "SAYHELLO" )
03:    RETURN .T.
04:
05:  FUNCTION _Version()
06:    RETURN "Version 1.0"
07:
08:  FUNCTION _Copyright()
09:    RETURN "Alaska Software, (c) 1998. All rights reserved."
10:
11:  FUNCTION SayHello( oHTML, oContext )
12:     LOCAL cName := oHTML:getVar( "TheName" )
13:     LOCAL cINet := oContext:getRemoteAddr()
14:
15:     IF Empty( cName )
16:        oHTML:message( "Error in SayHello()", "No name specified" )
17:     ELSE
18:        oHTML:header()
19:        oHTML:put( "<P>Hello " + cName + "! </P>" )
20:        oHTML:put( "<P>Your internet address is " + cINet + "</P>" )
21:        oHTML:footer()
22:     ENDIF
23:
24:    RETURN .T.
```
**
The code starts with the declaration of three compulsory functions that
**must exist** in each Web application: _Register(), _Copyright() and _Version().
The _Register() function receives a package object from the WAA server and
registers all function names that may be called from an HTML page. This
is accomplished by passing the function names as character strings to
the *:registerForm()* method of the object. Each registered function
is responsible for the assembly of one HTML page, or Form.
Have a look again at line 10 in the HTML file:

```
10:     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="SayHello">
```
The name "WAA_FORM" of the hidden INPUT TYPE indicates a registered
form-function
in a package DLL, while VALUE= specifies the function's name. Therefore,
the function SayHello() is invoked by the WAA server to process data
received via the gateway.

For data processing, each registered form-function receives two objects: one
represents the HTML page on the client side (oHTML) and the other one
holds information about the context, or connection, when the function is
called (oContext). The oHTML object knows what was entered in the entry
field, and we know the name of the variable from line 11 in the HTML file:

```
11:     Enter your name: <INPUT TYPE="text" NAME="TheName" SIZE=20>
```
By passing the variable name "TheName" to the *:getVar()* method of
the oHTML object in line 12 of the PRG code, we retrieve its value, or
what was entered by
the user. From here on it is pretty simple to process the data and to
assemble an HTML page as a response. It is done in the lines 18-21 by
calling various methods of the oHTML object.

The important part is that the assembly of the HTML page is embedded
within the method calls *:header()* and *:footer()*. These methods
mark the begin and the end of an HTML page returned to the client station.
Between *:header()* and *:footer()*, the method *:put()* is
used in the example to create two paragraphs (HTML tags <P> and </P>)
in the returned HTML page. Both paragraphs contain information retrieved
from the oHTML and oContext object. The RETURN value .T. (true) of the
function tells the WAA server that the HTML page is complete and can
be returned to the HTTP server. If the return value would be .F. (false),
the WAA server would not send the assembled page.

So far, we have seen the client side (HTML file) and the server side
(PRG file) of the Web application. Now let's see how to put the pieces
together. The HTML file must be located in a directory visible
to the HTTP server. Usually it is a sub-directory of \<ROOT>\htdocs where
<ROOT> is the root directory of the HTTP server.

The PRG file must be compiled and linked to a DLL file which can be loaded
dynamically. The easiest way to accomplish this is to use a project file
and let the Alaska ProjectBuilder (PBUILD.EXE) do the job. Assuming the
example PRG code is contained in the file MYFIRST.PRG, the project file
(PROJECT.XPJ) looks like this:

```
[PROJECT]
    COMPILE       = xpp /dll:dynamic /w /wi /wl /wu
    COMPILE_FLAGS = -q
    DEBUG         = yes
    GUI           = no
    LINKER        = alink
    LINK_FLAGS    =
    RC_COMPILE    = arc
    RC_FLAGS      = -v
    PROJECT.XPJ

[PROJECT.XPJ]
    MYFIRST.DLL

[MYFIRST.DLL]
    MYFIRST.PRG
```
**
Note the compiler switch */dll:dynamic*. It must be used for creating a
package DLL since the WAA server loads package DLLs dynamically. The
result of the ProjectBuilder is the file MYFIRST.DLL which contains the
Web application. All what is left to do is to edit the WAA1SRV.CFG
file and add the name and location of the new Web application. For example,
we add this line to the configuration file:

```
   addpkg = \alaska\waa1w32\source\samples\waa\misc\myfirst
```
When WAA1SRV.EXE starts, it loads the file MYFIRST.DLL and is ready to
respond to user input made in the HTML page on the client station.

**Summary**

This chapter has outlined the basic concepts for developing Web
applications using the Alaska Web Application Adaptor.

-

The client side is implemented in an HTML file which contains the HTML
tags <FORM> and <INPUT TYPE ...>. This HTML file must be visible for
the HTTP server.

-

Two hidden INPUT TYPEs must be used, which use the name/value pair syntax.
One uses NAME="WAA_PACKAGE" and its VALUE= indicates the file name
of the package DLL. The other one
uses as name/value pair WAA_FORM and the name of the form-function that
is to be invoked.

-

The server side is implemented in a PRG file which is linked as a
dynamically loadable DLL.
In the PRG code, three functions must be programmed. All other functions
that may be called from a client station (HTML page) must be
registered in the _Register() function. They assemble HTML pages and
are called *form-functions*.

-

Name and location of the DLL file must be specified in the WAA1SRV.CFG file.

---

### Using the Standard Package DLL
The WAA server development kit contains a standard Web application for
accessing arbitrary database files. It is located in
the ..\SAMPLES\WAA\ALASKA1 directory where you find the full HTML and PRG
source code as well as a ready-to-use package DLL. If you don't own Xbase++
yet, you can develop Web applications with database integration using the
ALASKA1.DLL package.

The standard Web application for databases provides for an Edit and a
Browse view, data collection from remote workstations is possible as well
as searching data remotely in index files, and filter conditions can be
defined on the remote station to view subsets of records in a database
file. An example of how to use the standard Web application is given in
the file ALASKA1.HTML where all available database operations are used.

You can program your own Web database applications with the standard
package DLL by using the predefined name/value pairs for hidden INPUT
TYPEs. The two views, for example, can be programmed this way:

```
01: <HTML>
02: <HEAD>
03: <TITLE>Using the Standard Package-DLL</TITLE>
04: </HEAD>
05: <B>Connect to Customer database </B><HR>
06:
07: <TABLE ALIGN=LEFT COLS=2 WIDTH=250><TR>
08: <TD>
09: <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=POST>
10:    <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="alaska1">
11:    <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="dbedit">
12:    <INPUT TYPE=hidden NAME="WAA_USE"     VALUE="customer.dbf">
13:    <INPUT TYPE=hidden NAME="WAA_OPTIONS" VALUE="RW">
14:    <INPUT TYPE=submit VALUE="   Edit   ">
15: </FORM></TD>
16: <TD>
17: <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=POST>
18:    <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="alaska1">
19:    <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="dbbrowse">
20:    <INPUT TYPE=hidden NAME="WAA_USE"     VALUE="customer.dbf">
21:    <INPUT TYPE=hidden NAME="WAA_OPTIONS" VALUE="RO">
22:    <INPUT TYPE=submit VALUE="Browse">
23: </FORM></TD>
24: </TR></TABLE>
25: </BODY>
26: </HTML>
```
This HTML code is all you need for displaying databases on a remote client
station and storing remotely edited data on the server. The output
looks like this:

***Connecting to a DBF file***

When the Edit pushbutton is clicked, all fields of the current record
in the CUSTOMER.DBF file are displayed in an Edit view, while the Browse
pushbutton causes the Web application to return data in tabular form to
the client station.

***Remote Edit view of a database***

***Remote Browse view of a database***

The example code
demonstrates the pattern for using the standard package DLL: the NAME=
attribute of the <INPUT> tag selects a service while the VALUE= attribute
is used to specify data for a Web application. We have seen "WAA_PACKAGE"
and "WAA_FORM" in the previous section already. They are used to address
the package DLL (*alaska1* in lines 10 and 18) and the contained function
(*dbedit* in line 11 and *dbbrowse* in line 19). The database to use
in the Web application is specified with NAME="WAA_USE" in lines 12 and 20,
where the VALUE= attribute indicates the name of the file (customer.dbf).
The value "RW" for "WAA_OPTIONS" in line 13 means Read/Write and is the
opposite of "RO" (read-only) used in line 21.

As a conclusion, the standard package DLL (ALASKA1.DLL) allows for
programming standard database applications by using predefined NAME=
attributes and specifying VALUE= data in the <INPUT> tag of your HTML page.
All TYPE= attributes are *hidden* except TYPE=submit (lines 14 and 22).
The table below gives an overview, a detailed description follows:

| Name/Value pairs for the standard package DLL |  |
|---|---|
| Name | Value description |
| WAA_PACKAGE | Name of the DLL |
| WAA_FORM | Name of the function |
| WAA_USE | Database and index file to open |
| WAA_DBE | Database Engine for opening the files |
| WAA_OPTIONS | Edit mode and list of field names |
| WAA_KEY | Record number or index key to search for |
| WAA_FILTER | Filter condition for database |

**NAME="WAA_PACKAGE"**

To access the standard package DLL, VALUE="alaska1" must be used.

**NAME="WAA_FORM"**

Two values can be specified for "WAA_FORM". VALUE="dbedit" displays the
Edit view and VALUE="dbbrowse" creates a Browse view.

**NAME="WAA_USE"**

The database and optional index files are specified with "WAA_USE". The
file name of the database comes first and may be followed by a comma
separated list of index file names. If the file names do not include the
directory, the files are searched only in the directory of the package DLL.
For example, these are legal file definitions:

```
<INPUT TYPE=hidden NAME="WAA_USE" VALUE="customer.dbf,customer.ntx">

<INPUT TYPE=hidden NAME="WAA_USE" VALUE="d:\data\customer.dbf">
```

```
<INPUT TYPE=hidden NAME="WAA_USE" VALUE="customer.dbf,customer.ntx">

<INPUT TYPE=hidden NAME="WAA_USE" VALUE="d:\data\customer.dbf">
```
**NAME="WAA_DBE"**

The DatabaseEngine for opening the database file on the server can be
selected with "WAA_DBE". Three DatabaseEngines are available for
database handling: DBFNTX, DBFCDX and FOXCDX.

| Available DatabaseEngines |  |
|---|---|
| VALUE= | Description |
| *) Default |  |
| "DBFNTX" *) | Memo fields in DBT format, index file in NTX format (Clipper 5.2 compatible) |
| "DBFCDX" | Memo fields in DBT format, index file in CDX format (compatible with Clipper 5.2 plus CDX RDD) |
| "FOXCDX" | Memo fields in FPT format, index file in CDX format (Visual FoxPro compatible) |

If "WAA_DBE" is omitted, the default DatabaseEngine is used (DBFNTX).
The following two lines demonstrate how to open a database file together
with a CDX index file:

```
<INPUT TYPE=hidden NAME="WAA_DBE" VALUE="DBFCDX">

<INPUT TYPE=hidden NAME="WAA_USE" VALUE="customer.dbf,customer.cdx">
```

```
<INPUT TYPE=hidden NAME="WAA_DBE" VALUE="DBFCDX">

<INPUT TYPE=hidden NAME="WAA_USE" VALUE="customer.dbf,customer.cdx">
```
**NAME="WAA_OPTIONS"**

The value for "WAA_OPTIONS" defines whether or not data can be edited
on a remote station and which fields are displayed. The first option
is "RW" (editable) or "RO" (read-only). After this, a comma separated
list of field names can be specified. If no fields are given, all
fields are displayed in a view. The following example specifies two
fields that can be edited:

```
<INPUT TYPE=hidden NAME="WAA_OPTIONS" VALUE="RW,Firstname,Lastname">
```

```
<INPUT TYPE=hidden NAME="WAA_OPTIONS" VALUE="RW,Firstname,Lastname">
```
**NAME="WAA_KEY"**

The purpose of "WAA_KEY" is to navigate the record pointer or to search
for data if an index file is open. Without an open index file, the
VALUE= attribute indicates the record number and must be provided using
digits. If a database is opened along with an index file, the VALUE=
attribute indicates the character string to search for in the index. Since
it is only possible to search for character strings, the index expression
must yield a value of the data type Character, or Valtype()=="C".

Examples for positioning the record pointer using the record number or
using an index are found in the ALASKA1.HTML file. The number of the
desired record or the string to search for is entered in the Web browser
(client side), and an appropriate response is created by the standard
package DLL on the server side.

**NAME="WAA_FILTER"**

With this attribute, a filter condition can be specified on the client side
in the VALUE= attribute. This causes the Web application to respond with a
subset of records, which is a recommended way for keeping the response
time short. A filter is particularly useful for Browse views, since no
filter results in an HTML page that lists all records of a database file.
This can result in quite a long response time, depending
on how many fields are to be displayed and how many records are stored
in the database on the server.

The filter condition must be a valid Xbase++ expression that can be
compiled using the macro operator. An example is this line:

```
<INPUT TYPE=hidden NAME="WAA_FILTER"  VALUE="EMP_ID=='0001'">
```

```
<INPUT TYPE=hidden NAME="WAA_FILTER"  VALUE="EMP_ID=='0001'">
```
The filter expression is defined as hidden and the standard package DLL
would return only those records where the field EMP_ID contains the
string '0001'. If a filter expression is to be entered on a remote
station, we would provide for an entry field in the HTML page:

```
Enter filter: <INPUT TYPE=text NAME="WAA_FILTER" SIZE=80>
```

```
Enter filter: <INPUT TYPE=text NAME="WAA_FILTER" SIZE=80>
```
This example lets a user enter a filter condition which is processed by
the standard package DLL. If a filter condition entered on a remote station
contains wrong syntax or field names, the standard package DLL responds
with an error message.

---

### User-defined HTML3 classes
The HTML3, Frameset and Frame classes can be customized in subclasses
by declaring a new HTML3 class in a package DLL:

```
    CLASS MyHTML3 FROM HTML3
       <...>
    ENDCLASS
```
The WAA is instructed to instantiate a user-defined HTML3 class with a
hidden input variable included in a HTML form definition, for example:

```
   <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=post>
   <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="MyDll">
   <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="MyFunc">
   <INPUT TYPE=hidden NAME="WAA_HTML3CLASS" VALUE="MyHtml3">
   <INPUT TYPE=submit VALUE="Send it">
   </FORM>
```
**
This way it becomes possible to use HTML classes specialized for a
particular HTML form-definition.

---

### User-defined error messages
The HTML3 class has three methods used to return informational messages
to a Web browser when an error condition occurs while the WAA and/or
a package DLL is accessed. The methods are called by the WAA server
in these situations:

**:cgiError()**

An invalid CGI string is submitted from the Web browser to the WAA.
The WAA is unable to detect which package DLL to access and/or which
form function to invoke (WAA_PACKAGE and/or WAA_FORM is not defined
in a HTML page).

**:dllError()**

The package DLL specified with WAA_PACKAGE is not loaded or the function
specified with WAA_FORM does not exist in the DLL.

**:prgError()**

A runtime error occurred in the package DLL (PRG code level).

The first two methods return standard HTML pages to the Web browser. The
method *:prgError()* does not return a HTML page. Instead, it creates
HTML code and must return it to the WAA server which forwards it on to
the Web browser. The *:prgError()* method uses a HTML template file
and fills it with information about the error condition. The default
template is the WAA1ERR.HTM file located in the directory where WAA1SRV.EXE
is found. This HTML file may be edited to display the error text in another
language than English, for example. It also contains two <META> tags that
control how the error is reported:

```
<meta error_in_new_window="false">
```

```
<meta error_in_new_window="false">
```
By default, the error message is displayed in the current browser window.
If this meta tag is set to "true", a new browser window is opened for
the error message. This, however, requires a JavaScript enabled browser.

```
<meta admin_email_address="">
```

```
<meta admin_email_address="">
```
This meta tag allows for adding the e-mail address of the Web administrator
responsible for Web applications. If specified, the WAA server additionally
sends an e-mail containing error information to this address.

Information about a runtime error is inserted into the WAA1ERR.HTM file
before it is returned to the client. The file is scanned for placeholders
identifying error condition details and/or HTML variables. The placeholders
are then replaced with the corresponding information or the contents of
HTML variables. The placeholders must appear in the HTML file between
the characters <% and %>. For example:

```
    Package <%var=WAA_PACKAGE%> has failed to
    fulfill the request of form <%var=WAA_FORM%>.
```
In this text, the name of the package DLL and the form-function causing
the error is inserted by the HTML3 object, since both are available as
HTML variables. In addition to HTML variables, the HTML3 class uses
pre-defined place holders that correspond with instance variables of
an Error object:

```
    Placeholder in HTML file      is replaced with
    -------------------------     ------------------
    <%var=ERROR_DESCRIPTION%>     oError:description
    <%var=ERROR_OPERATION%>       oError:operation
    <%var=ERROR_GENCODE%>         oError:genCode
    <%var=ERROR_OSCODE%>          oError:osCode

    <%var=CALLSTACK%>             Callstack when error occurred
```
**Note:** the place holders and names of HTML variables are case sensitive!

**Individual error messages**

Different error messages can be sent for different package DLLs by defining
the HTML file containing the error message in the HTML variable
WAA_ERROR. For example:

```
   <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="MyDll">
   <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="MyFunc">
   <INPUT TYPE=hidden NAME="WAA_ERROR" VALUE="MyError.html">
```
**
When a HTML file is specified in this way, the HTML3 object searches this
file in the directory of the package DLL, loads it
instead of the default error message file and returns it to the
client. This way, error messages can be defined individually for
a single form-function.

Another possibility of producing user-defined error messages is to
create a user-defined class from the HTML3 class and overload
the methods *:cgiError()*, *:dllError()* and *:prgError()*.

---

## The Klondike Computer Shop
The Klondike Computer Shop is an example Web application consisting of
two package DLLs. It gets invoked from the WAA Samples Start-up Page
(INDEXEXE.HTM, INDEXISA.HTM or INDEXDLL.HTM), and it gets
built in such a way that the HTTP server and
the WAA server may be installed on two different computers. If you have
not familiarized yourself with the example program yet, it is highly recommended
to read through the different HTML pages and components before going ahead
reading this tutorial. You find the following components:

1.

A **menu page** offers access to different parts of the Klondike Computer
Shop.

2.

The **Address entry form** demonstrates how customer data can be obtained
from a remote station in the Internet and stored in a local database.

3.

The **Showroom** uses a local database and sends a list of records to
a remote computer. This is what can be ordered in the Klondike Computer
Shop.

4.

The **Order basket** displays a list of selected records. This corresponds
to the computers being selected in the showroom of the Klondike Computer
Shop on a remote station.

**Note:** The PRG source code of this tutorial is located in the
..\SAMPLES\KLONDIKE directory. The following chapters refer to PRG files in
this directory when different aspects of Web application programming
are discussed. You are also well advised to be familiar with the very
basic concepts of the WAA as described in the
chapter My first Web application.

---

### The menu
The first page of any Web application is accessed via an HTML page
that must be deployed in a directory of the HTTP server. Depending on what
gateway is used the index page INDEXEXE.HTM, INDEXDLL.HTM or INDEXISA.HTM
needs to be deployed. Those index pages can be found
in the ...\SAMPLES directroy. They define form actions that connect to
the initial page of the Klondike Computer Shop. In case of INDEXEXE.HTM
the code looks like the following:

```
    <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=POST>
     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="Menu">
     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="Mainmenu">
     <INPUT TYPE=submit VALUE="A Computer Shop">
    </FORM>
```
For INDEXDLL.HTM the corresponding section looks like this:

```
    <FORM ACTION="/scripts/waa1gate.dll" METHOD=POST>
     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="Menu">
     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="Mainmenu">
     <INPUT TYPE=submit VALUE="A Computer Shop">
    </FORM>
```
The five lines of HTML code represent the minimum requirement for invoking
a function in a package DLL. When the submit button is clicked, the Web
browser sends the data embedded in the <FORM> </FORM> tags to the HTTP
server which, in turn, invokes the gateway and passes the data on to the
WAA server (**Note:** The name of the gateway depends on what gateway
is deployed and configured on the HTTP server).

The WAA server uses the contents of WAA_PACKAGE and WAA_FORM to call the
form-function inside the corresponding package DLL. In this example, the
function *MainMenu()* in MENU.DLL is called. It presents the entry to
the Klondike Computer Store from where a visitor can explore this Web
application. The different options are available through submit buttons
which are arranged in a menu-like fashion. This is the only way to create
something like a menu in Web applications since there is no HTML tag that
would allow for building a menu control. The usual way of using links with
the tags <A HREF="XYZ.HTML"> </A> is not possible unless the linked HTML
pages are available on the HTTP server. However, this is not the case
because the HTML page is created by the form-function *MainMenu()*
(see MENU.PRG).

The PRG code creating the menu page begins with the definition of a
head line that precedes the submit buttons. The method call *oHtml:header()*
marks the beginning of the HTML page definition and must be used
as the first method call. The string passed to this method is displayed
in the title bar of the Web browser when it receives the HTML page:

```
01:   oHtml:header( 'The Klondike Computer Shop' )
02:
03:   oHtml:put( '<CENTER>' )
04:   oHtml:put( '<TABLE><TR><TD>' )
05:   oHtml:img( "images\waablue.gif", "/temp/Waablue.gif", "Waa" )
06:   oHtml:put( '</TD><TD>' )
07:
08:   oHtml:put( '<B><FONT FACE="Arial,Helvetica" COLOR="#0000CC" SIZE=+4>' )
09:   oHtml:put( 'The Klondike<BR>Computer Shop' )
10:   oHtml:put( '</FONT></B>' )
11:   oHtml:put( '</TD></TR></TABLE>' )
12:
13:   oHtml:put( '<HR>' )
```
**
The head line is almost completely built with the method *:put()* which
is the most versatile method of the HTML3 object. It accepts as a parameter any
HTML-formatted string and puts it into the resulting HTML page. The head line
is defined as a table (<TABLE> </TABLE>) consisting of one row (<TR> </TR>)
and two columns (<TD> </TD>, stands for Table Detail). The left column
contains a GIF image and the right column displays a string in large, blue
letters using the Arial typeface (<FONT> </FONT>).

The inclusion of images in HTML pages is easily done with the method *:img()*
in line #5, but this line needs some additional comments. The method accepts
two file names for one image file! This is required because image files are
included into HTML pages as a reference, or link. The referenced file must
be located on the HTTP server so that it can transfer the image to the Web
browser, but the Web application must find the file as well. This, however,
is not possible when WAA server and HTTP server are installed on two
different computers.

The solution for this problem is that the image file is copied from a
directory visible for the WAA server to a directory visible for the HTTP
server by the *:img()* method. The first parameter specifies the name and
location of the image file relative to the current directory of the package
DLL (this is visible to the WAA server). The second parameter does
the same but the location is relative to the document root directory
of the HTTP server. Note also that the WAA server directory is specified
using backslashes "\" and the HTTP server directory needs the HTML
compliant forward slash "/". The image file specification for WAA and HTTP
server is summarized below:

```
 WAA server location

    Relative: images\waablue.gif
    Absolute: C:\PROGRAMDATA\ALASKA\WAA1W32\SAMPLES\KLONDIKE\images\waablue.gif

              Upper case part is equal to CurDir() and depands on where
              the sample packages are installed.

 HTTP server location

    Relative: /temp/waablue.gif
    Absolute: <DocumentRoot>/temp/waablue.gif

              The part <DocumentRoot> is the document root directory
              of the HTTP server and  must be specified as docroot= in
              the gateway configuration file WAA1GATE.CFG
```
If you use image files in your Web applications, you should always
use the third parameter of the *:img()* method. This string is
displayed in the Web browser if the image cannot be displayed. It
gives you an immediate hint which file you should look for when checking
whether the file's location is defined correctly in your PRG code or if
the document root is properly set for gateway and HTTP server.

After the head line is defined, a horizontal ruler (<HR>) separates it
from the following submit buttons which represent the menu. The buttons
are displayed within a table just as described for the head line, so that
we can focus on how to program the submit buttons:

```
01:   oHtml:formStart()
02:   oHtml:setVar( "WAA_PACKAGE", "Klondike"       )
03:   oHtml:setVar( "WAA_FORM"   , "EnterAddress"   )
04:   oHtml:submitButton( "  Enter your Address   " )
05:   oHtml:formEnd()
06:
07:   oHtml:put( '<BR>' )  // line break
08:
09:   oHtml:formStart()
10:   oHtml:setVar( "WAA_PACKAGE", "Klondike"     )
11:   oHtml:setVar( "WAA_FORM"   , "ViewShowRoom" )
12:   oHtml:submitButton( " Visit our Showroom  " )
13:   oHtml:formEnd()
14:
15:   oHtml:put( '<BR>' )  // line break
16:
17:   oHtml:formStart()
18:   oHtml:setVar( "WAA_PACKAGE", "Klondike"        )
19:   oHtml:setVar( "WAA_FORM"   , "ViewOrderBasket" )
20:   oHtml:submitButton( "View your Computers"      )
21:   oHtml:formEnd()
22:
23:   <...>
24:
25:   oHtml:footer()
26:
27:   RETURN .T.
```
The code defining control elements for user input in the HTML page must
be enclosed by the method calls *:formStart()* and *:formEnd()*.
Between both methods, the *:setVar()* method defines variables along
with their values which are bound to the HTML page. The two variables
WAA_PACKAGE and WAA_FORM are evaluated by the WAA server when a submit
button is clicked in the Web browser. Since each submit button defines a
different value for WAA_FORM (lines #3, #11 and #19), the WAA server will
invoke the corresponding form-function so that a user can choose different
parts of the Klondike Computer Shop from the initial menu page.

The end of the menu definition is reached when the *:footer()* method
is executed, and this marks also the end of the HTML page. After *:footer()*,
the form-function must return .T. (true) to tell the WAA server to transfer
the assembled HTML page to the Web browser.

**Note:** The menu is programmed in the file MENU.PRG which is the only PRG file the
MENU.DLL package is built from. The submit buttons in the example call functions
inside KLONDIKE.DLL (WAA_PACKAGE is set to "Klondike" in the code) so that
you can customize this menu page simply by using different literal strings
for head line, image files, captions of the submit buttons and the variables
WAA_PACKAGE and WAA_FORM.

---

### The address form
The first selection in the menu page leads to the Address Entry Form where
a potential customer can enter address data and submit the form. This is
a common task of Web applications and requires two form-functions: the first
sends an HTML page to a Web browser presenting input controls to the user,
and the second receives input data and stores it in a database on the
server side. The two functions *EnterAddress()* and *SaveAddress()*
serve this purpose in the Klondike Computer Shop example and are programmed
in the file ADDRESS.PRG. Let us start with looking at *EnterAddress()*:

```
01: FUNCTION EnterAddress( oHTML, oContext )
02:    OpenCustomerDbf()
03:    KlondikeHeader( oHtml )
04:
05:    oHtml:formStart()
06:
07:    oHtml:put( '<H3><B>Please enter your complete address:</B></H3>' )
08:
09:    BuildAddressTable( oHtml, oContext )
10:
11:    oHtml:put( '<BR>' )
12:
13:    oHtml:setVar( "WAA_PACKAGE", "Klondike"    )
14:    oHtml:setVar( "WAA_FORM"   , "SaveAddress" )
15:    oHtml:submitButton( "Send Address" )
16:
17:    oHtml:formEnd()
18:
19:    KlondikeFooter( oHtml )
20:    CloseCustomerDbf()
21: RETURN .T.
```
**
The code starts with opening a Customer database which is encapsulated
in the user-defined function *OpenCustomerDbf()*. This function simply
checks for the existence of CUSTOMER.DBF and CUSTOMER.CDX and creates
these files if missing. The HTML code creation starts in *KlondikeHeader()*
which is a wrapper function for the *oHtml:header()* method call. This
way, a uniform head line can be created easily for all HTML pages of the
Klondike Computer Store (KlondikeHeader() and KlondikeFooter() are
programmed in KLONDIKE.PRG). If the head line needs to be changed, there is
only one place to adapt PRG code.

The form definition between *:formStart()* and *:formEnd()* includes
the required submit button in line #15 which invokes the *SaveAddress()*
function when the user has entered address data. The HTML code for the 
corresponding input controls is created by the procedure *BuildAddressTable()*
in line #9 whose code follows:

```
01: PROCEDURE BuildAddressTable( oHtml, oContext )
02:
03:    <... position record pointer ...>
04:
05:    oHtml:put( '<TABLE WIDTH="80%" BORDER=0 BGCOLOR="#CCCCCC">' )
06:
07:    oHtml:put( '<TR><TD>' )
08:    oHtml:SLE( 'First Name:' , 'F_FIRSTNAME', Trim( Cust->FIRSTNAME ) )
09:
10:    oHtml:put( '</TD><TD>' )
11:    oHtml:SLE( 'Last Name:'  , 'F_LASTNAME' , Trim( Cust->LASTNAME  ) )
12:
13:    <... rest of input controls ...>
14:
15:    oHtml:put( '</TD></TR></TABLE>' )
16: RETURN
```
**
Single line edit controls are created for the different database fields
of CUSTOMER.DBF using the *oHtml:SLE()* method in line #8 and #11. This
method builds the HTML code for SLEs, including caption, variable name and
initial value for the SLE's edit buffer (parameters 1-3). The latter is
taken from the database if a user has visited this HTML page already.
However, this is discussed later when we
look at session management since we
have to finish the discussion of the Edit/Save cycle first. Just keep in
mind that the record pointer of CUSTOMER.DBF is moved to an existing
record in line #3 or ends up at the ghost record so that the SLEs are
initialized with empty data.

All input controls are arranged in the HTML page in tabular form, and the
HTML code for the table is added with the *:put()* method. The procedure
returns when the table is completely defined. This means that the only task
of procedure *BuildAddressTable()* is to create the HTML code for one
complex control, the address entry table, consisting of well arranged
standard input controls. Since no other HTML code is created in this
procedure, like header, footer or text, for example, it can be re-used
in the definition of other HTML pages, and that is the reason why the
code is isolated from the form-function *EnterAddress()* (as a
matter of fact, the address table is used in two HTML pages of the
Klondike Computer Shop).

When a user has filled in address data in a Web browser and submits the
form, entered data is processed in the *SaveAddress()* function which
starts with validating retrieved data:

```
01: FUNCTION SaveAddress( oHTML, oContext )
02:    LOCAL cLastName  := oHtml:getVar( "F_LASTNAME"  )
03:    LOCAL cFirstName := oHtml:getVar( "F_FIRSTNAME" )
04:    LOCAL cEmail     := oHtml:getVar( "F_EMAIL"     )
05:    <...>
06:
07:    IF Empty( cLastName ) .OR. Empty( cFirstName ) .OR. Empty( cEmail )
08:       oHtml:message( "Missing data", ;
09:             "Please fill First Name, Last Name and EMail address." )
10:       RETURN .T.
11:    ENDIF
12:
13:    cSeek := Upper( PadR( cLastName , 30 ) + ;
14:                    PadR( cFirstName, 30 ) + ;
15:                    PadR( cEmail    , 40 )   )
16:
17:    OpenCustomerDbf()
18:
19:    IF ! DbSeek( cSeek )
20:       APPEND BLANK
21:    ENDIF
22:
23:    IF ! Rlock()
24:       CloseCustomerDbf()
25:       oHtml:message( "Unavailable file", ;
26:             "Sorry, your data cannot be processed at the moment." )
27:       RETURN .T.
28:    ENDIF
29:
30:    REPLACE Cust->FIRSTNAME WITH oHtml:getVar( "F_FIRSTNAME" )
31:    REPLACE Cust->LASTNAME  WITH oHtml:getVar( "F_LASTNAME"  )
32:
33:    <...>
34:
35:    CloseCustomerDbf()
36:
37: RETURN ViewShowRoom( oHtml, oContext, ... )
```
Edited data is retrieved from input controls by passing the variable name
attached to the control to the *:getVar()* method (lines #2-4). It
returns the edited value as a string. Since HTML controls do not support any
kind of data validation, it is the Web application's responsibility to
verify data submitted from a Web browser. This example tests for three
"must fill" input fields and returns a message if one is left empty.
Note the RETURN .T. statement in line #10. It must follow immediately
after the *:message()* call and no other method of the HTML3 object
may be called after *:message()*.

The example program uses first name, last name and e-mail address as
unique identifier for a potential customer and adds a new record to the
database if this data is not found (line #20). Since the database is opened
in shared mode, the record must be locked before data is finally written
into the database. When this is done, the function returns an HTML page
which is created in anothter form-function and presents the "showroom" of
the Klondike Computer Shop.

**Note:** When your Web application allows for data input in a Web browser,
it must use at least two form-functions. One creates the HTML page with
input controls and the other stores received data in a database. For this,
you must open the database in shared mode because your Web application can
be accessed simultaneously as many times as you have dimensioned the pool
of worker threads for the WAA server (refer to the configuration
of the WAA server).

---

### Session management
A major drawback of HTML based applications is that an HTML page is
stateless. There is no state information available that would tell if
an address form, for example, has been filled in already by a user so that
the Web application can present the form with the correct data when the
user reloads this particular HTML page. In the Klondike Computer Shop,
there are two places where address data is required: 
the address entry form,
and the purchase order form. It would be annoying for a user to have to 
type the same data twice in two places, so this is something a Web
application must take care of and we are going to see how this is done
most easily.

When you recall the discussion of the *BuildAddressTable()* function,
you remember that the record pointer of the Customer database is moved
"somehow" to the appropriate record before input controls are filled with
data from the database. This is accomplished in the following way. When
address data is submitted for the first time and stored in the Customer
database, a session is opened by the Context object and data identifying
the record is attached to this object. This data can be retrieved later
from a Context object until either the session is closed or the Web browser
on the remote station is terminated by the user.

The PRG code relevant for managing the session follows. From the
logical point of view, it begins in the *SaveAddress()* function when
address data is stored for the first time. It continues
with *BuildAddressTable()* when the address table is built (at least)
for the second time. **NOTE:** All lines of code are omitted below which
are not required for the logic of session handling:

```
01: FUNCTION SaveAddress( oHTML, oContext )
02:    LOCAL cLastName  := oHtml:getVar( "F_LASTNAME"  )
03:    LOCAL dDate      := Date()
04:    LOCAL cTime      := Time()
05:
06:    REPLACE Cust->FIRSTNAME WITH oHtml:getVar( "F_FIRSTNAME" )
07:    REPLACE Cust->ENTRYDATE WITH dDate
08:    REPLACE Cust->ENTRYTIME WITH cTime
09:
10:    oContext:openSession()
11:    oContext:setCargo( "ADDRESS_DATA", { Recno(), dDate, cTime } )
12:
13: RETURN ViewShowRoom( oHtml, oContext, ... )
14:
15: PROCEDURE BuildAddressTable( oHtml, oContext )
16:    LOCAL aAddress
17:
18:    oContext:openSession()
19:    aAddress := oContext:getCargo( "ADDRESS_DATA" )
20:
21:    IF aAddress == NIL
22:       GOTO Lastrec()+1
23:    ELSE
24:       GOTO aAddress[1]
25:
26:       IF aAddress[2] <> Cust->ENTRYDATE .OR. ;
27:          aAddress[3] <> Cust->ENTRYTIME
28:
29:          GOTO Lastrec()+1
30:       ENDIF
31:    ENDIF
32:
33:    oHtml:SLE( 'First Name:'   , 'F_FIRSTNAME', Trim( Cust->FIRSTNAME ) )
34: RETURN
```
**
Each record of the Customer database gets a date/time stamp when data
retrieved from the HTML object is stored (lines #3-8). The date/time stamp
serves as unique identifier so that records could be deleted by another
application during a session (this could be the case when a purchase order
is processed by another program, but is out of scope here). Immediately
after data is written to the file, the session is opened in line #10 and
the record number plus date/time stamp is attached to the Context object
using the *:setCargo()* method in line #11. The data identifying this
record is saved as an array along with the symbolic name ADDRESS_DATA.

The name ADDRESS_DATA is used for retrieving the array from the Context
object when the address table is requested again from the remote station.
This is done in line #18 and #19 where the session is opened again. If the
array exists, the record pointer of the Customer database is positioned
accordingly and the input controls are filled with data that are submitted
already. If the array does not exist or if the date/time stamp does not
match, the record pointer is moved to the ghost record, so that input
controls are filled with empty data.

**Note:** When a session is opened by the Context object with *:openSession()*, all
values attached to the object with *:setCargo()* can be retrieved
with *:getCargo()* at a later point in time in your Web application.
They remain accessible until the session is closed by calling the *:closeSession()*
method. This way, the state of an HTML page edited on a remote computer can
be maintained easily while a session is open. Note that there is a 1:1
relationship between a session and a Web browser. For example, if 100 remote
clients connect to your Web application at the same time, there will be
100 different sessions. However, only one session can be open for one
connection, or Web browser, at any point in time. This means that the
method *:openSession()* creates either a new session or re-opens an
existing one if a Web browser requests an HTML page more than once.

---

### The showroom
The "Showroom" of the Klondike Computer Shop displays records of one
database which represent the items that can be ordered via the Internet.
It is implemented in the SHOWROOM.PRG file and uses a variety of programming
techniques you may find useful for your own Web applications. The techniques
are in particular:

1.

The database is listed page-wise so that each page displays a subset of
records.

2.

A variable number of submit buttons is displayed at the end of each 
HTML page. For example, a "Next page" button is only displayed if the
user has not reached the last record.

3.

Images are stored in a memo field and transferred via temporary files.

4.

Records can be marked for selection in multiple HTML pages whose state
is maintained.

The following discussion describes the implementation of these techniques
as you find them in SHOWROOM.PRG. However, only those lines of code are
discussed that apply to the respective technique.

---

#### Displaying subsets of records
When a Web application distributes data from multiple records of a database,
it is always a good idea to estimate the volume of data to be transferred
to a remote station. As a rule of thumb: if the amount of data exceeds
approximately 50Kb, it is advantageous to transfer subsets of records
rather than the entire database in order to keep the response time, or
download time, low. Data for the showroom of the Klondike Computer Shop,
for example, sum up to an amount of 200Kb. Therefore, the showroom is split
into four HTML pages displaying consecutive records of the COMPUTER.DBF file.
This requires the Web application to keep track of the current HTML page
sent to the client station so that the next or previous set of records can
be transferred when the user decides to view the corresponding page.

Keeping track of data sent to a Web browser means to maintain the state on
the client side of the Web application. This can be done
via session management, as described in the previous chapter,
or by binding a state variable to each HTML page sent to the client station.
The latter approach is used for the showroom of the Klondike Computer Shop
to demonstrate another technique for maintaining a state. This approach
can be used as long as a state requires only one or few variables. Let us
see now how this is done in SHOWROOM.PRG:

```
01: #define  RECORDS_PER_PAGE   8
02:
03: FUNCTION PageCount( nRecordsPerPage )
04: RETURN Int( ( LastRec() / nRecordsPerPage )  + ;
05:          IIf( LastRec() % nRecordsPerPage <> 0, 1, 0 ) )
06:
07:
08: FUNCTION ViewShowRoom( oHTML, oContext, cPage )
09:    LOCAL nPageCount
10:
11:    OpenComputerDbf()
12:    nPageCount := PageCount( RECORDS_PER_PAGE )
13:
14:    IF cPage == NIL
15:       cPage := oHtml:getVar( "START_PAGE" )
16:    ENDIF
17:
18:    IF Val( cPage ) < 1
19:       cPage := "1"
20:    ELSEIF Val( cPage ) > nPageCount
21:       cPage := LTrim( Str(nPageCount) )
22:    ENDIF
23:
24:    Comp->( DbSkip( RECORDS_PER_PAGE * ( Val(cPage)-1 ) ) )
25:
26:    KlondikeHeader( oHtml )
27:    oHtml:formStart()
28:
29:    BuildShopTable( oHtml, oContext )
30:
31:    oHtml:setVar( "WAA_PACKAGE" , "Klondike"   )
32:    oHtml:setVar( "WAA_FORM"    , "Dispatcher" )
33:    oHtml:setVar( "START_PAGE"  , cPage        )
34:
35:    IF cPage <> "1" .AND. nPageCount > 1
36:       oHtml:submitButton( " Previous Page " , 'NAME="WEB_ACTION"' )
37:    ENDIF
38:
39:    IF Val(cPage) <> nPageCount
40:       oHtml:submitButton( "   Next Page   " , 'NAME="WEB_ACTION"' )
41:    ENDIF
42:
43:    oHtml:formEnd()
44:    KlondikeFooter( oHtml )
45:
46:    CloseComputerDbf()
47: RETURN .T.
48:
49:
50: FUNCTION Dispatcher( oHTML, oContext )
51:    LOCAL cPage   := oHtml:getVar( "START_PAGE" )
52:    LOCAL cAction := ALLtrim( oHtml:getVar( "WEB_ACTION" ) )
53:
54:    DO CASE
55:    CASE cAction == "Previous Page"
56:       cPage := LTrim( Str( Val(cPage)-1 ) )
57:    CASE cAction == "Next Page"
58:       cPage := LTrim( Str( Val(cPage)+1 ) )
59:    ENDCASE
60: RETURN ViewShowRoom( oHtml, oContext, cPage )
```
Function *ViewShowRoom()* is invoked by the WAA server. It starts with
opening the database COMPUTER.DBF in line #11 and determining how many
HTML pages are required to display all records of the database using the
RECORDS_PER_PAGE constant. The next step is to retrieve the value of the
state variable START_PAGE from the HTML3 object in line #15 which is a null
string when *ViewShowRoom()* is executed for the first time. As a result,
the function begins with the first page, or first set of records, and
moves the record pointer accordingly (lines #18-24).

The definition of the HTML page begins when the record pointer is positioned
on the first record of the required record set. Data from the records is
added to the HTML page in function *BuildShopTable()* which is discussed
in a next chapter. For now it is important to know that checkboxes are
created as input controls in this function which allow for selecting one
or more records when the HTML page is transferred to the client station.
This means that the checkboxes belong to the same form-definition
(*:formStart()* and *:formEnd()*) as the two submit buttons created
in lines #36 and #40. Also, the state variable START_PAGE, which is set in
line #33 for indicating the current page, belongs to this form-definition.

This leads to the situation that two different submit buttons return
the same values to the Web application if the user
clicks either button in the Web browser. However, both submit buttons
must trigger different actions in the Web application. The ambiguity of
having two submit buttons returning the same data is resolved by using
a dispatcher function that detects which submit button is clicked by a
user. The function's name is bound to the WAA_FORM varible in line #33
and the variable name WEB_ACTION is attached to both submit buttons.

Now we assume that *ViewShowRoom()* has completed the HTML page and the
user has clicked the "Next page" button. What happens? The WAA server
calls the *Dispatcher()* function in line #50 where the value of the
state variable START_PAGE is retrieved from the HTML3 object, plus the
value of the variable named WEB_ACTION. Its value is the caption of the
clicked submit button, so that we know that the next page is requested.
Consequently, the current page is incremented in line #58
and *ViewShowRoom()* is called again to build the HTML page containing
the next set of records.

**Note:** The program logic for displaying a database page-wise is based on a
state variable, a dispatcher function and two submit buttons having the
same variable name but two different captions. This programming technique
can be used in all situations where a HTML page allows for user input and
returned data may be processed in different functions. If more than one
submit button is included in an HTML page, the clicked button can be
detected by its caption so that the Web application can branch to the
appropriate function.

---

#### Displaying multiple records
Displaying data from multiple records of a database is an easy task when
using a HTML table definition. The contents of a record is added to the
table as a row where each cell displays data of one database field. The
value of field variables must be transformed to the character data type
since this is the only one supported by HTML. The PRG code for building
the list of computers in the Klondike Computer Shop consists basically
of the following lines of code:

```
01: STATIC PROCEDURE BuildShopTable( oHtml, oContext )
02:    LOCAL i
03:
04:    oHtml:put( '<TABLE BORDER=0 BGCOLOR="#EEEEEE">' )
05:
06:    oHtml:put( '<TR BGCOLOR="#CCCCCC">' )
07:    oHtml:put( '<TH>Part #</TH>' )
08:    oHtml:put( '<TH>Producer</TH>' )
09:    oHtml:put( '<TH>Computer</TH>' )
10:    oHtml:put( '<TH># and Type<BR>of Processors</TH>' )
11:    oHtml:put( '<TH>Price</TH>' )
12:    oHtml:put( '<TH>Check here<BR>to order</TH>' )
13:    oHtml:put( "<TH>That's how<BR>they look</TH>" )
14:    oHtml:put( '</TR>')
15:
16:    FOR i:=1 TO RECORDS_PER_PAGE
17:       oHtml:put( '<TR>')
18:       oHtml:put( '<TD ALIGN=RIGHT>' + Comp->PARTNO + '</TD>' )
19:       oHtml:put( '<TD>' +  Trim( Comp->PRODUCER  ) + '</TD>' )
20:       oHtml:put( '<TD>' +  Trim( Comp->COMPUTER  ) + '</TD>' )
21:       oHtml:put( '<TD>' + LTrim( Str(Comp->CPUCOUNT) ) + '<BR>' + ;
22:                                Trim( Comp->CPUTYPE ) + '</TD>' )
23:       oHtml:put( '<TD ALIGN=RIGHT>' + LTrim( Str(Comp->PRICE) ) + '</TD>' )
24:
25:       <... include checkbox ...>
26:       <... include image ...>
27:       SKIP
28:
29:       IF Eof()
30:         EXIT
31:       ENDIF
32:    NEXT
33:
34:    oHtml:put( '</TABLE><BR>' )
35: RETURN
```
The entire table is build in the HTML page using the *:put()* method of
the HTML object and four tags are required along with their end
tags: <TABLE>, <TH>, <TR> and <TD>. The first table row displays the column
headings (lines #6-14). The following rows display field data and are
created in the FOR..NEXT loop which skips in each iteration to the next
record.

This code can be adapted easily to display fields of any database. In the
showroom of the Klondike Computer Shop, however, there are two particular
table columns that need some special attention. Let us first see how the
table column containing JPEG images is created. For this you must know that
the images are stored in a binary memo field of the COMPUTER.DBF database:

```
01: STATIC PROCEDURE BuildShopTable( oHtml, oContext )
02:    LOCAL i, cJpgFile
03:
04:    <... table column headings ...>
05:
06:    FOR i:=1 TO RECORDS_PER_PAGE
07:       <... columns for fields ...>
08:
09:       cJpgFile := "Cp"+StrZero( Comp->(Recno()), 6 ) + ".jpg"
10:       oHtml:putData( Comp->JPG_IMAGE, "\temp\" + cJpgFile )
11:
12:       oHtml:put( '<TD ALIGN=CENTER>')
13:       oHtml:put( '<IMG SRC=/temp/' + cJpgFile + ;
14:                  ' ALIGN=CENTER ALT=' + Trim( Comp->COMPUTER ) +'>' )
15:       oHtml:put( '</TD>')
16:    NEXT
17: RETURN
```
**
The basic mechanism is that the contents of a database field (Comp->JPG_IMAGE)
is copied by the HTML object to a temporary file visible for the HTTP server.
This is accomplished in line #10 by the *:putData()* method which accepts
as parameters a string (file contents) and a file name. The latter is
created in line #9 and used to reference the JPEG image in the <IMG> tag
added to the HTML page in line #13. This follows the same program logic
as discussed for the *:img()* method in the
chapter The menu, except that the temporary file is
not created from another file but from a database field. It is, therefore,
important that the file name is choosen relative to the document root
directory of the HTTP server, and that the image data of each record is
copied to a file having a unique name.

---

#### Selecting multiple records
When a database is displayed across several HTML pages and each page
allows for selecting one ore more records, there are three problems to
be resolved. We must choose an appropriate input control that
identifies a single record, we must know which records are displayed on the
current page sent to a Web browser, and we must be able to identify the
selected records when a user submits the current page.

A solution to these three problems is demonstrated in the showroom of the
Klondike Computer Shop where for each record displayed in the HTML page a
checkbox is included as input control. The state of the checkboxes is
maintained via session management and
each checkbox is assigned
a unique, dynamically created variable name. The entire program logic is
split into the procedures *BuildShopTable()*, which creates the HTML page
displaying multiple records, and *ResumeShopping()* for maintaining
the state of the checkboxes while the session is open. The PRG code for
both procedures follows, but keep in mind that only the relevant lines of
code are listed (see SHOWROOM.PRG for the entire code). Also, we must
distinguish the situations where the showroom page is accessed for the first
time (no record is selected), and repeatedly (some records may be selected).
Just assume for now that the page is accessed for the first time:

```
01: STATIC PROCEDURE BuildShopTable( oHtml, oContext )
02:    LOCAL i, nRecno, aRecords, aSelected
03:
04:    ResumeShopping( oHtml, oContext, @aRecords, @aSelected )
05:
06:    FOR i:=1 TO RECORDS_PER_PAGE
07:       nRecno := Comp->(Recno())
08:       AAdd( aRecords, nRecno )
09:
10:       IF AScan( aSelected, nRecno ) == 0
11:          oHtml:checkBox( PadL( nRecno, 8, "0" ), , "" )
12:       ELSE
13:          oHtml:checkBox( PadL( nRecno, 8, "0" ), , "", "checked" )
14:       ENDIF
15:       SKIP
16:    NEXT
17:
18:    oHtml:setVar( "USER_SELECTION", "YES" )
19:
20:    oContext:setCargo( "REC_INPAGE", aRecords  )
21:    oContext:setCargo( "REC_SELECT", aSelected )
22: RETURN
```
**
The session is opened in *ResumeShopping()* and the two variables
*aRecords* and *aSelected* are initialized with empty arrays when
the page is accessed for the first time. The numbers of the records displayed
in the HTML page are added to the *aRecords* array in line #8, and a
checkbox in Unchecked state is created for each record in line #11 by
the *:checkBox()* method of the HTML object. Each checkbox receives a name
created from the record number with the *PadL()* function.

When the FOR..NEXT loop is complete, the state variable USER_SELECTION is
bound to the HTML page so that we can detect later if the page contains
user-selectable items. Finally, the two arrays holding the record numbers
of the displayed and selected records are attached to the Context object
with *:setCargo()*. Then, the complete HTML page is sent to the Web
browser where a user can mark records by clicking the checkboxes. The
selection is submitted when a user clicks "Next Page" or "Previous Page"
and this leads to a repeated call of *BuildShopTable()*.

In this case, the procedure *ResumeShopping()* becomes important, because
it detects which records are marked for selection. For this, the session
is re-opened, and the two arrays *aRecords* and *aSelected* are
retrieved from the Context object:

```
23: PROCEDURE ResumeShopping( oHtml, oContext, aRecords, aSelected )
24:    LOCAL cValue, nSelect, i, imax
25:
26:    oContext:openSession()
27:
28:    aRecords  := oContext:getCargo( "REC_INPAGE" )
29:    aSelected := oContext:getCargo( "REC_SELECT" )
30:
31:    IF aRecords == NIL
32:      aRecords := {}
33:    ENDIF
34:
35:    IF aSelected == NIL
36:      aSelected := {}
37:    ENDIF
38:
39:    cValue := oHtml:getVar( "USER_SELECTION" )
40:
41:    IF .NOT. cValue == "YES"
42:       RETURN
43:    ENDIF
44:
45:    imax := Len( aRecords )
46:    FOR i:=1 TO imax
47:       cValue  := oHtml:getVar( PadL( aRecords[i], 8, "0" ) )
48:       nSelect := AScan( aSelected, aRecords[i] )
49:
50:       IF Empty( cValue )
51:          IF nSelect > 0
52:             ADel ( aSelected, nSelect )
53:             ASize( aSelected, Len(aSelected)-1 )
54:          ENDIF
55:       ELSE
56:          IF nSelect == 0
57:             AAdd( aSelected, aRecords[i] )
58:          ENDIF
59:       ENDIF
60:    NEXT
61: RETURN
```
The procedure determines selected records only if the state variable
USER_SELECTION is set to "YES" (line #41). Then, it iterates through the
array *aRecords* which holds the record numbers of the records currently
being displayed on the client side of the Web application. Since each record
number corresponds with the name of a checkbox for that record, the
state of a checkbox is detected in line #47 where the value of this
variable is retrieved with *:getVar()*. If the checkbox is Unchecked,
the method returns a null string. This is used in line #50 to find out
whether or not the user has (un)marked a record for selection.

**Note:** A checkbox can have assigned a value, but it is usually not
relevant since an Empty vs. a Not Empty string returned
from *:getVar()* is sufficient to detect a checkbox's state.

In the lines #51-59, the record numbers of selected records are added to,
or deleted from the *aSelected* array, depending on whether the user
changed the state of the corresponding checkbox from Unchecked to Checked
or vice versa. As a result, the numbers of all marked records are stored
in the *aSelected* array and this, in turn, is used in line #10
of *BuildShopTable()* to detect the selection state of an arbitrary
record, and to create a checkbox with the correct state when a new
HTML page is returned to the Web browser (lines #11 and #13). This way,
the selection state of all records of the database is maintained.

**Note:** It is possible to monitor the selection state of records using state
variables for each record. However, this is not a recommended technique
since a number of LastRec() state variables needs to be bound to an HTML
page. This can lead to a huge amount of hidden data being transferred to
the client station. The session approach discussed here is more adequate
since the effective volume of transferred data is determined by the number
of records displayed in one HTML page, not by the total number of records in
the database.

---

## WAA and mobile devices (WAP)
The WAA1WAP.LIB and WAA1WAP.DLL files contain classes suitable for
servicing mobile devices from the WAA server. Mobile devices, such as
mobile phones or hand-held computers, can use the Wireless Application
Protocol (WAP) to exchange data with applications running on desktop
computers or servers. The following chapters explain how mobile
devices can be supported from WAA.

---

### Building WAP sites
The major difference between WAP applications and Web applications
is the mark-up language required for the presentation of content.
HTML (Hyper Text Markup Language) is the mark-up language for the Web,
while WML (Wireless Markup Language) is the one for WAP devices. WML
is easy to learn and there are some very good tutorials and crash courses
available in the Internet that give you a complete picture about this
language in almost no time (refer to
WAP and WML related online resources).
Therefore, we are not going to explain WML in depth but will concentrate
on some major WML topics and what else must be known to build a WAP site.

The most important part to understand in WML is that one WML document
may contain several pages. This is different to HTML where one HTML
file contains one page to be displayed in a browser. A WML file, in
contrast, contains so called "cards" (pages) which make up a "card-deck"
(document). This is pretty comfortable compared to HTML since
several pages can be combined in one WML file. In addition, WML allows
a programmer to define the sequence of card display, or how a user may 
navigate through a card-deck.

Before you start thinking now "Great, I can put an entire WAP site into
one file", be warned: you can't, unless it is a small one. The
reason is that you are dealing with WAP devices that have a limited
amount of memory and may support only a limited transfer rate of 9600
baud. Another limitation is that WAP devices don't come with a 17 inch
monitor supporting a 1280x1024 resolution. Instead, a WAP developer deals
with something like modest 90x65 pixel LCD screens that fit into a mobile
phone and may not be able to display more than four lines of text without
scrolling.

It is the limitation of the hardware that caused the language designers
to introduce the card/card-deck functionality into WML and it makes real
good sense. Just imagine how much information can be transfered with
5 kB of data. This amount can be transfered in reasonable time at a 9600
baud transmission rate and it can include more text than you have read
so far from the beginning of this chapter. As a matter of fact, the first
five paragraphs of this chapter make up 2782 bytes (white space included).

If you were to include these five paragraphs in a WAP site, you could
organize them in one WML file and use a card for each paragraph. The WML
file (including mark-up) would not exceed 5 kB in size so that it could be
transfered entirely to a mobile phone in a reasonable time. The user could
then display the text by skipping through the card-deck and scrolling the
contents of each card in the LCD display without the need to connect to
a WAP provider each time the next paragraph, or card, is requested.

However, it would not be a good idea to include so much text in a card
that is to be displayed in a mobile phone. In contrast, if the WAP device
was a PDA (Personal Digital Assistant, hand held computer) the text of one
paragraph could fit into the display and the one paragraph/one card
approach could be appropriate.

This introductory discussion should make you aware of a variety of issues
that must be taken into consideration when planning and designing WAP
sites. "What are the hardware limitations of the WAP device?" and "How much
text can be displayed?" are the most important questions to be answered.
The most restrictive device in this context is a mobile phone and that's
why we are using it as the candidate for discussing basic WML principles.

These illustrations are screen shots of the M3Gate WAP browser that emulates
a mobile phone not only visually but also in user interaction. It is a great
tool for testing a WAP site during development without a WAP phone since
M3Gate exposes all characteristics of a mobile phone (Note: M3Gate can also
be run in PDA mode). The two phones display a WML document consisting of
two cards, and this is the WML code used to produce the screen shots:

```
01: <?xml version="1.0"?>
02: <!DOCTYPE wml PUBLIC "-//WAPFORUM//DTD WML 1.1//EN"
03:          "http://www.wapforum.org/DTD/wml_1.1.xml">
04: <wml>
05:  <card id="card1" newcontext="true">
06:   <do type="accept" label="Enter">
07:    <go href="#card2"/>
08:   </do>
09:
10:   <p align="center">
11:     <img src="alaska.wbmp" alt="Alaska Software"/>
12:   </p>
13:
14:   <p align="center"><br/>
15:     WAA meets WAP
16:   </p>
17:  </card>
18:
19:  <card id="card2">
20:   <do type="accept" label="Back">
21:    <go href="#card1"/>
22:   </do>
23:   <p>
24:    Welcome to the world
25:    of mobile computing.
26:   </p>
27:  </card>
28: </wml>
```
WML is implemented in XML (eXtensible Markup Language) and that's why
each WML file must begin with the code shown in lines #1-3. However, this
is just informational and nothing you are bothered with when using the
WML classes of WAA. The code is structured by tags -just as in HTML- and
begins/ends always with <wml> .. </wml>.

The characteristical WML tags are <card> (lines #5 and #19) and the
<do><go></go></do> tags. The former separate the contents of individual
cards in the card-deck while the latter define navigational tasks, which is
unknown in HTML. A task is executed when the user activates a label being
displayed in the WAP device, and the document specified in the "href="
attribute of the <go> tag is loaded/displayed as a result.

This is about all you need to know at the beginning about WML and we
look now into the PRG source code you would use in a WAA package DLL
to create the same result:

```
01: FUNCTION MyWMLFunc( oWMLDeck, oContext )
02:    LOCAL oWMLCard := oWMLDeck:newCard()
03:
04:    oWMLCard:put( '<p>' )
05:    oWMLCard:img( 'alaska.wbmp', 'Alaska Software' )
06:    oWMLCard:put( '</p>' )
07:    oWMLCard:paragraph( '</br>WAA meets WAP', 'center' )
08:
09:    oWMLCard := oDeck:newCard()
10:    oWMLCard:paragraph( 'Welcome to the world of mobile computing.' )
11: RETURN .T.
```
This function gets passed from the WAA a WMLDeck object which represents
a WML card-deck. The individual cards are created by *:newCard()* which
returns a new WMLCard object. Contents and attributes for WML tags are
then defined using methods of WMLCard objects. That's all about WML class
usage. The required WML header is built into the classes as well as
default tasks for navigating through a card-deck.

The only thing left to know is how to instruct the WAA to instantiate
the WMLDeck class and pass the object to your DLL. This is easiest been
done by this PRG code:

```
01: #pragma Library( "WAA1WAP.LIB" )
02:
03: PROCEDURE Main
04:    LOCAL oWMLDeck := WMLDeck():new()
05:    LOCAL oWMLCard := oWMLDeck:newCard()
06:
07:    oWMLCard:setWaa( "MyDLL", "MyWMLFunc" )
08:    oWMLCard:setTimeOut( 0, oWMLCard:getWAALink() )
09:
10:    SET ALTERNATE TO Index.wml
11:    SET ALTERNATE ON
12:
13:    ? oWMLDeck:toWML()
14: RETURN
```
The code's sole purpose is to create the initial WML file that is returned
by a HTTP server to a WAP device when a user starts visiting a WAP site.
It creates the file *Index.wml* which serves as the entry point into
a WAA controlled WAP site. The name of a package DLL and the function to
invoke are defined in line #7. Both are required for the *:getWaaLink()*
method in line #8. This method simply returns a character string containing
the link required for accessing the WAA. The link is passed to the
method *:setTimeOut()*, which, in turn, creates the WML code for a timer.
When the time-out period is reached, the WAP device loads automatically
the WML document specified with the link. Since the time-out value
is set to 0, the DLL function defined in line #7 is immediately invoked
when *Index.wml* is loaded into a WAP device.

The resulting *Index.wml* file must then be stored in the HTTP server's
document root directory. It contains this WML code:

```
01: <?xml version="1.0"?>
02: <!DOCTYPE wml PUBLIC "-//WAPFORUM//DTD WML 1.1//EN"
03:          "http://www.wapforum.org/DTD/wml_1.1.xml">
04: <wml>
05:  <card id="card1" ontimer="/cgi-bin/waa1gate.exe?
06:                           WAA_HTML3CLASS=WMLDeck&amp;
07:                           WAA_PACKAGE=MyDll&amp;
08:                           WAA_FORM=MyWMLFunc">
09:   <timer value="0"/>
10:  </card>
11: </wml>
```
The class to be instantiated by the WAA server is encoded in the CGI string
which is returned to the HTTP server when the time-out period is reached.
The CGI variable WAA_HTML3CLASS holds the name of that class.

---

### Configuring a HTTP server for WAP
The HTTP server must be instructed to support WML files. This configuration
differs between HTTP servers but is easily done.

**Apache Server 1.3.12**

1.

Load the file \Apache\Conf\mime.types into your text editor

2.

Search for "wap"

3.

Add the proper file extensions for the MIME types

| WAP related mime types |  |
|---|---|
| Defined MIME type | Extension to add |
| image/vnd.wap.wbmp | wbmp |
| text/vnd.wap.wml | wml |
| text/vnd.wap.wmlscript | wmls |

4.

Load the file \Apache\Conf\httpd.conf into your text editor

5.

Specify the default index file to be returned to the user
agent upon initial connection, if required:

```
#old: DirectoryIndex index.htm
DirectoryIndex index.wml
```

```
#old: DirectoryIndex index.htm
DirectoryIndex index.wml
```
**IIS / PWS**

Microsoft's HTTP servers IIS (Internet Information Server) and PWS
(Personal Web Services) require only to know the default WML document
to search for when a mobile device accesses the server. This is done
via the administration tool of the HTTP server by entering the name of
the initial WML document of a WAP site to the list of default documents.
It is usually INDEX.WML and must be located in the document root directory.

---

### WAP and WML related online resources
This section lists a variety of useful URLs related to WAP application
development. You can find there everything you need to answer WAP and
WML related questions.

```
(*) marks recommended sites or software for download
```
**German WAP sites**

```
(*) http://www.wap.de
```
**English WAP sites**

```
(*) http://www.wap.com
.   http://www.wapforum.org
```
**WML & WMLS crash courses/tutorials**

```
(*) http://allnetdevices.com/developer/tutorials/
(*) http://www.AnywhereYouGo.com/ayg/ayg/Content.po?name=wap/Fivesteps
.   http://idm.internet.com/articles/200008/uw_08_30_00a.html
.   http://www.wirelessdevnet.com/training/WAP/
```
**WML Tag reference**

```
(*) http://www.AnywhereYouGo.com/images/wml_ref.pdf
.   http://www.AnywhereYouGo.com/ayg/ayg/Content.po?name=wap/Wmlidx
.   http://www.wirelessdevnet.com/channels/refview.phtml?cat=wmltags
```
**WML FAQs**

```
.   http://allnetdevices.com/faq/?faqredir=yes
.   http://www.wap.com/cgi-bin/wapfaq.cgi?chapter=0
```
**WAP Toolkits for download (user registration required)**

```
(*) http://www.nokia.com/corporate/wap/sdk.html
.   http://www.ericsson.com/developerszone/
.   http://www.motorola.com/developers/wireless/
.   http://www.phone.com/products/upsdk.html
```
**WAP browser for download (M3Gate)**

```
(*) http://www.numeric.ru/m3gate/
```
**WBMP image converter for download**

```
(*) http://www.gingco.de/wap/content/download.html
```
**Java Runtime Environment for download**

```
(*) http://java.sun.com/products//jdk/1.2/jre/download-windows.html
```
**Online WAP emulator**

```
(*) http://www.wirelessdevnet.com/channels/wap/emulator/
```
Online WAP emulator (java applet 10 days free trial):

```
.   http://www.yospace.com/spewe.html
```
**Device Specs (not very complete)**

```
.   http://allnetdevices.com/devicespecs/handheld/
.   http://allnetdevices.com/devicespecs/smart_phone/
```

---

## Functions
This chapter is a complete reference for functions and methods which
are implemented in the WAA development kit. They can be used togther
with the entire functionality of Xbase++ for the development of Web
applications. HTML tags required for connecting to a Web application
are described as well.

---

## _CopyRight()
Copyright callback function.

```
_CopyRight() --> cCopyRight
```

#### Return
The function returns the copyright information as character string.

#### Description
The function is called to return copyright information.

Example

```
   FUNCTION _CopyRight()
   RETURN "Copyright (c) 1911 Smarter Guys Inc."
```
The function _CopyRight() must be implemented in each package DLL.

#### See also

---

## _Register()
Register callback function.

```
_Register( <oPackage> ) -> .T. (true)
```

#### Parameters

**<oPackage>
**

The parameter *<oPackage>* is an object used to register a form function.

#### Return
The function returns .T. (true).

#### Description
The function registers the names of form-functions in a package DLL which
may be called from a HTML page, or a Web browser, respectively. Each
registered form-function assembles one HTML page as a response from Web
application to Web browser.

Example:

```
   FUNCTION _Register( oPackage )
      oPackage:registerForm( "UserRegistration" )
      oPackage:registerForm( "ProductQuery" )
   RETURN .T.
```
The function _Register() must be implemented in each package DLL.

#### See also

---

## _Version()
Version callback function.

```
_Version() -> cVersion
```

#### Return
The function returns information about the WAA package version as character string.

#### Description
The function is called to return WAA package version information.

Example

```
   FUNCTION _Version()
   RETURN "Web package-DLL 1.0"
```
The function _Version() must be implemented in each package DLL.

#### See also

---

## Classes

---

## Context()
Class function of the Context class

#### Return
The function Context() returns the class object of the Context
class.

#### Description
A Context object provides information about the connection between
Web browser and WAA gateway. It is passed as the second parameter
to a registered form-function. Example:

```
   FUNCTION _Register( oPackage )
      oPackage:registerForm( "UserForm" )
   RETURN

   FUNCTION UserForm( oHTML3, oContext )
      <...>
   RETURN .T.
```
With methods in the group *Connection* information about the connected gateway
can be retrieved.

Methods in this group *Session management* allow attaching persistent data to a session
consisting of multiple HTML pages. This way, data entered by a user in an
HTML page can be stored within a registered form-function by passing them
to the *oContext:setCargo()* method. When a user selects the next HTML page,
stored data can be retrieved in another form-function using *oContext:getCargo()*.

#### Connection [Top]
|  | Query the document root. |
|---|---|
|  | Query a CGI environment variable on the gateway. |
|  | Query the referrer. |
|  | Retrieve the client's IP address. |
|  | Query name of the Web browser. |
|  | Query the remote eMail address of the client |
|  | Query the remote hostname |
|  | Query the authenticated username. |
|  | Query the scriptname used by the HTTP server. |
|  | Query the name of the HTTP server. |
|  | Query the name of the HTTP server software. |

#### Session management [Top]
|  | Open a session. |
|---|---|
|  | Close a session. |
|  | Store a value in the session. |
|  | Retrieve a value stored by *:setCargo() |

#### E-mail [Top]
|  | Sending an e-mail via the connected gateway. |
|---|---|

#### See also
Html3()

#### File info

**Static library**

waa1user.lib

**Dynamic library**

waa1user.dll

---

## Context:closeSession()
Close a session.

```
:closeSession() --> lSuccess
```

#### Return
The method returns .T. (true) if the session could be closed,
otherwise .F. (false) is returned.

#### Description
Closes a session and discards data stored via the *:setCargo()* method.

---

## Context:getCargo()
Retrieve a value stored by *:setCargo()*

```
:getCargo( [<cName>] ) --> xValue
```

#### Parameters

**<cName>
**

The optional parameter *<cName>* is the symbolic name under which
a value is stored.

#### Return
The method returns the value previously store by *:setCargo()*.

#### Description
Retrieves a value stored by *:setCargo()*. If multiple values are stored,
a single value can be retrieved using the character string *<cName>*.

---

## Context:getDocRoot()
Query the document root.

```
:getDocRoot() --> cRootDirectory
```

#### Return
The method returns a character string representing the root directory of the web server.

#### Description
The method returns a string pointing to the document root directory of the
HTTP server. It is identical to the *docroot=* entry in the
configuration file of the gateway (WAA1GATE.CFG).

---

## Context:getEnv()
Query a CGI environment variable on the gateway.

```
:getEnv( <cCGIvarname> ) --> cValue
```

#### Parameters

**<cCGIvarname>
**

*<cCGIvarname>* is a character string containing the name of the CGI environment
variable that shall be retrieved.

#### Return
The method returns a character string containing the value of the CGI environment variable.

#### Description
The method *:getEnv()* accepts a character string *<cCGIvarname>*
defining the name of a CGI environment variable and returns its contents as
character string.

---

## Context:getReferer()
Query the referrer.

```
:getReferer() --> cReferrer
```

#### Return
The method returns the link from which the WAA was accessed as character string.

#### Description
The method returns a string containing the HTTP link that refers to the WAA,
i.e. the link from which the WAA is accessed.

---

## Context:getRemoteAddr()
Retrieve the client's IP address.

```
:getRemoteAddr() --> cIP
```

#### Return
The method returns the remote client's IP address as character string.

#### Description
The method returns a string containing the IP address of the remote client.

---

## Context:getRemoteBrowser()
Query name of the Web browser.

```
:getRemoteBrowser() --> cBrowserName
```

#### Return
The method returns the name of the Web browser as character string.

#### Description
The method returns a string containing the name of the Web browser
running on the client.

---

## Context:getRemoteEMail()
Query the remote eMail address of the client

```
:getRemoteEMail() --> cEMailAddress
```

#### Return
The method retuns the remote eMail address as character string.

#### Description
The method returns a character string containing the eMail address of the client.

---

## Context:getRemoteHost()
Query the remote hostname

```
:getRemoteHost() --> cHostName
```

#### Return
The method returns the remote hostname as character string.

#### Description
The method returns the name of the client's host.

---

## Context:getRemoteUser()
Query the authenticated username.

```
:getRemoteUser() --> cUserName
```

#### Return
The method returns the authenticity of the username.

#### Description
The method returns a string containing the authenticated name of the
client.

---

## Context:getScriptName()
Query the scriptname used by the HTTP server.

```
:getScriptName() --> cScriptName
```

#### Return
The method returns the scriptname as character string.

#### Description
The method returns a string containing the CGI script name used by the
HTTP server when a form is submitted. It is equivalent to the ACTION=
attribute of the <FORM> tag (e.g.: /cgi-bin/waa1gate.exe).

---

## Context:getServerName()
Query the name of the HTTP server.

```
:getServerName() --> cServerName
```

#### Return
The method returns the servername as character string.

#### Description
The method returns a character string containing the domain name of the HTTP
server.

---

## Context:getServerSoftware()
Query the name of the HTTP server software.

```
:getServerSoftware() --> cSoftwareName
```

#### Return
The method returns the name of the HTTP server software as character string.

#### Description
The method returns a string containing the name of the HTTP server software.

---

## Context:openSession()
Open a session.

```
:openSession() --> lSuccess
```

#### Return
The method returns .T. (true) if the session could have been opened, otherwise
.F. (false) is returned.

#### Description
(Re)Opens a session that consists of several HTML pages, or form-functions.
When a session is open, data can be stored/retrieved by *:setCargo()*
and *:getCargo()*. Only one session can be open for one client.

---

## Context:sendMail()
Sending an e-mail via the connected gateway.

```
:sendMail(  <cSubject>,           ;
            <cMailText>,          ;
            <cFromAddr>,          ;
            <cTo1Addr> ,          ;
            [<cToNAddr>, ...] ) --> lSuccess
```

#### Parameters

**<cSubject>
**

*<cSubject>* is a character string that is the subject line of the e-mail.

**<cMailText>
**

*<cMailText>* is a character string that is the message of the e-mail.

**<cFromAddr>
**

*<cFromAddr>* is a character string that is the e-mail address from which the
e-mail is sent.

**<cTo1Addr>
**

*<cTo1Addr>* is a character string that is the recipient address to which the
e-mail is sent.

**<cToNAddr>
**

The optional parameter *<cToNAddr>* is a comma seperated list of additional
recipient addresses to which the e-mail is sent.

#### Return
The method returns .T. (true) if the e-mail could have been sent, otherwise
.F. (false) is returned.

#### Description
The Context class allows for sending an e-mail from a Web application to one
ore more recipients.

The first four parameters must be specified for this method to indicate
subject, message text, sender name and e-mail address of the first recipient.
Addresses of additional recipients can be specified optionally beginning
with the 5th parameter *<cToNAddr>*.

---

## Context:setCargo()
Store a value in the session.

```
:setCargo( <cName>|<xValue>[, <xValue>] ) --> lSuccess
```

#### Parameters

**<cName>
**

*<cName>* the symbolic name under which the value *<xValue>*
is stored.

**<xValue>
**

*<xValue>* can be of any Xbase++ data type to be stored. If *<xValue>*
is passed as second parameter then the symbolic name must be passed as
first parameter.

#### Return
The method returns .T. (true) if the value could have been stored, otherwise
.F. (false) is returned.

#### Description
Stores the value *<xValue>* until a session is closed. The value may
be of any Xbase++ data type and can be associated with a string *<cName>*
serving as a symbolic name. In this case, the symbolic name must be passed
as first parameter and the value as second parameter.

---

## FrameSet()
Class function of the FrameSet class.

#### Return
The function returns the class object of the FrameSet class.

#### Superclass
Html3()

#### Description
The Frameset class is derived from the HTML3 class, but its usage is
limited to the creation of framesets which consist of more than one
HTML file. The HTML code for a single frame is then defined by a
Frame object created by a Frameset object. A comprehensive
example for framesets is included in the directory ..\samples\waa\frameset.
The following steps describe a general usage scenario:

In the HTML startup page, the HTML3 class to be
used by the WAA server must be defined:

```
   <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="MyDll">
   <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="MyFunc">
   <INPUT TYPE=hidden NAME="WAA_HTML3CLASS" VALUE="Frameset">
```
**
When the value of the hidden variable WAA_HTML3CLASS is set to "Frameset",
the WAA server is instructed to pass a Frameset object to the function
MyFunc().

The form-function receives the Frameset object and must create
Frame objects which, in turn, create the HTML code for each frame:

```
    FUNCTION MyFunc( oFrameset, oContext )
       LOCAL oFrame

       oFrameset:header()
       oFrameset:beginFrameset( , "50,*" )

       oFrame := oFrameset:newFrame( 'Left', 'SCROLLING="NO"', ;
                                              "/temp/LEFT.HTM" )
       oFrame:header()
       oFrame:put   ( "<p>Left frame</p>" )
       oFrame:footer()

       oFrame := oFrameset:newFrame( 'Right', , "/temp/RIGHT.HTM" )

       oFrame:header()
       oFrame:put   ( "<p>Right frame</p>" )
       oFrame:footer()

       oFrameset:endFrameset()
       oFrameset:footer()
    RETURN .T.
```
**Note:** A Frame object is created by a the Frameset object with the
*:newFrame()* method. A Frame object is then used in the same way
as an HTML3 object for creating HTML output to be displayed in the
frame.

The methods of a Frameset object must be called in the following sequence
to successfully create a frameset:

```
    :header()
    :beginFrameset()
    :newFrame()
    :newFrame()
    :endFrameset()
    :footer()
```

#### Methods [Top]
|  | Mark the begin of information sent to the Web browser. |
|---|---|
|  | Begins a new frameset definition. |
|  | Create a new frame. |
|  | Ends a frameset definition. |
|  | Mark the end of a frameset. |
|  | Adds a frame to the frameset. |

#### See also
Html3()

#### File info

**Include file**

header file

**Static library**

waa1user.lib

**Dynamic library**

waa1user.dll

---

## FrameSet:addFrame()
Adds a frame to the frameset.

```
:addFrame( <oFrame> ) --> lSuccess
```

#### Parameters

**<oFrame>
**

The object *<oFrame>* of class Frame is added to the internal stack.

#### Return
The method returns .T. (true) if the file was written successfully, otherwise .F. (false) is returned.

#### Description
This method does not produce HTML output but is used to add a Frame
object to the internal stack of a Frameset object. It is only relevant
when a Frame object is not created by the *:newFrame()* method.

---

## FrameSet:beginFrameset()
Begins a new frameset definition.

```
:beginFrameset( [<cRows>]     , ;
                [<cCols>]     , ;
                [<cOptions>]) --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
The method begins a new frameset definition. A nested frameset is
created when the method is called again, prior to executing the
*:endFrameset()* method. Either the first or second parameter (or both)
must be specified in order to dimension the frames of the frameset.
The parameters define the attributes of the <FRAMESET> tag.

HTML output:

```
   <frameset [rows="cRows"]
             [cols="cCols"]
             [cOptions]>
```
**

---

## FrameSet:endFrameset()
Ends a frameset definition.

```
:endFrameset() --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
The method ends a frameset definition and transfers the HTML code of
the frames to the HTTP server. The method must be called as often
as *:beginFrameset()*.

HTML output:

```
   </frameset>
```

---

## FrameSet:footer()
Mark the end of a frameset.

```
:footer( [<cNoFramesInfo>] ) --> NIL
```

#### Parameters

**<cNoFramesInfo>
**

The character string *<cNoFramesInfo>* will be displayed on Web browsers
that do not support frames.

#### Return
The return value of the method *:footer()* is always NIL.

#### Description
The method ends the HTML code for a frameset and includes information
for browsers not capable of displaying frames. If *<cNoFramesInfo>* is
not specified, a default message is added including URLs for
downloading Web browsers which can display frames.

HTML output:

```
   <noframes>
   <body>
   cNoFramesInfo
   </body>
   </noframes>
   </html>
```
**

---

## FrameSet:header()
Mark the begin of information sent to the Web browser.

```
:header( [<cTitle>] ) --> NIL
```

#### Parameters

**<cTitle>
**

The parameter *<cTitle>* becomes the title of the
resulting HTML page.

#### Return
The return value of the method *:header()* is always NIL.

#### Description
This method marks the begin of information sent to the Web browser.

HTML output:

```
   <html>
   <head><title>[cTitle]</title></head>
```
**

---

## FrameSet:newFrame()
Create a new frame.

```
:newFrame( <cName>       , ;
           [<cOptions>]  , ;
           <cHttpFile> ) --> oFrame
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name* attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into the HTML <frame> tag.

**<cHttpFile>
**

The parameter *<cHttpFile>* becomes the value of the *src* attribute.

#### Return
The method returns an object of class Frame.

#### Description
The method creates a Frame object and adds it to the internal frames stack.
The Frame object must be used to define the HTML code for the frame using
the HTML output methods of the HTML3 class.

Since the HTML code of a frame resides in a separate HTML file, the parameter
*<cHttpFile>* must be specified as a file name valid for the HTTP
server. If the file name includes a path, it must be relative to the
document root directory of the HTTP server.

HTML output:

```
   <frame name="cName"
          src="cHttpFile"
          [cOptions]>
```
**

---

## Html3()
Class function of the Html3 class.

#### Return
The function Html3() returns the class object of the Html3 class.

#### Description
An HTML3 object is used to retrieve information entered in a Web browser
and to send HTML formatted strings from a package DLL back to a Web
browser. An HTML3 object is passed as the first parameter to a registered
form-function. Example:

```
   FUNCTION _Register( oPackage )
      oPackage:registerForm( "UserForm" )
   RETURN

   FUNCTION UserForm( oHTML3, oContext )
      <...>
   RETURN .T.

```
Most of the methods of the HTML3 object accept
as parameters character strings used to create HTML formatted strings.

Any HTML page can be assembled using three generic methods. The begin
and the end of an HTML page is marked by the methods *:header()* and
*:footer()*. Calling other methods in between *:header()* and
*:footer()* defines the contents of the HTML page that is returned
to the Web browser.

#### Generic [Top]
|  | Create a HTML page with a notification. |
|---|---|
|  | Redirect a request to a different URL. |
|  | Mark the beginning of the HTML page. Web browser. |
|  | Add HTML code. |
|  | Mark the end of the HTML page. |

#### Html form variables [Top]
|  | Get all name value pairs from an HTML form request. |
|---|---|
|  | Get the content of a file that was uploaded to the WAA server. |
|  | Get the values of a HTML form variable. |
|  | Define a hidden variable in the HTML page. |

#### File transfer [Top]
|  | Write a file on the HTTP server machine. |
|---|---|
|  | Copy a file from the WAA server machine to the HTTP server machine. |
|  | Create HTML code for an image. |

#### Html form [Top]
|  | Mark the begin of an HTML form. |
|---|---|
|  | Create the epilog of an HTML form. |
|  | Creat HTML code for a resetbutton. |
|  | Create a submit button. |

#### Html Input controls [Top]
|  | Create HTML code for a checkbox. |
|---|---|
|  | Create HTML code for a radiobutton. |
|  | Create HTML code for a hyperlink. |
|  | Mark the begin of a selection. |
|  | Create HTML code for an option. |
|  | Mark the end of a selection. |
|  | Create HTML code for a single line entry field. |
|  | Create HTML code for a multi-line entry field. |

#### Cookies [Top]
|  | Get the cookies sent from the Web browser. |
|---|---|
|  | Set a cookie. |
|  | Invalidate all cookies set. |

#### Error Handling [Top]
|  | Error handling on uncomplete CGI requests. |
|---|---|
|  | Error handling on unavailable packages or form functions. |
|  | Error handling for runtime errors on PRG code level. |

#### Browse view [Top]
|  | Create the title of a browse view. |
|---|---|
|  | Create the row of a browse view. |
|  | Mark the end of a browse view. |

#### Remote Edit view [Top]
|  | Create the header of a remote edit view. |
|---|---|
|  | Create an input control for the remote edit view. |
|  | Create informational text. |
|  | Mark the end of a remote edit view. |

#### See also
Context()

#### File info

**Static library**

waa1user.lib

**Dynamic library**

waa1user.dll

---

## Html3:browseFooter()
Mark the end of a browse view.

```
:browseFooter() --> NIL
```

#### Return
The return value of the method *:browseFooter()* is always NIL.

#### Description
The method must be called when the definition of a Browse view is
complete. It marks the end of a Browse view in the HTML code.

These methods
must be enclosed by calls to the methods *:header()* and *:footer()*.

Refer to the file ALASKA1.PRG in the ..\SAMPLES\WAA\ALASKA1 directory
for usage examples.

---

## Html3:browseHeader()
Create the title of a browse view.

```
:browseHeader( <cTitle>    , ;
               <lEdit>     , ;
               <aHeader> ) --> NIL
```

#### Parameters

**<cTitle>
**

*<cTitle>* is the title of the browse view.

**<lEdit>
**

The logical parameter *<lEdit>* indicating whether displayed records.
can be edited

**<aHeader>
**

*<aHeader>* is an array containing charater strings for the
column headers of the browse view.

#### Return
The return value of the method *:browseHeader()* is always NIL.

#### Description
These methods
must be enclosed by calls to the methods *:header()* and *:footer()*.

Refer to the file ALASKA1.PRG in the ..\SAMPLES\WAA\ALASKA1 directory
for usage examples.

---

## Html3:browseRow()
Create the row of a browse view.

```
:browseRow( <aData>, [<aLookup>] ) --> NIL
```

#### Parameters

**<aData>
**

*<aData>* is an array with the values to be displayed on a row.
Only elements of type C, D, L, N and M are supported.

**<aLookup>
**

<aLookup> is an array of arrays. The first element of the sub array
is the name as character string, the second element is the value
as character string.
If the browse view is editable then this parameter is mandatory.

#### Return
The return value of the method *:browseRow()* is always NIL.

#### Description
The method creates the HTML code for one data row in the Browse view.
In case the browse view is editable, a pushbutton invokes the Edit view for
that record when clicked.
In the standard package DLL, following array is used for *<aLookup>*:

```
 { "RecordID", StrZero(Recno()) }
```
If the brwose is editable, the first column in the Browse view displays
pushbuttons for each record. Furthermore the second parameter *<aLookup>*
is mendatory as this parameter holds the name value pair for each pushbutton.

The method must be enclosed by calls to the methods *:browseHeader()* and
*:browseHeader()*.

Refer to the file ALASKA1.PRG in the ..\SAMPLES\WAA\ALASKA1 directory
for usage examples.

---

## Html3:cgiError()
Error handling on uncomplete CGI requests.

```
:cgiError() --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
This method is called when an incomplete CGI string is submitted to
the WAA. A CGI string is not complete when WAA_PACKAGE and/or WAA_FORM
is missing. If this is the case, an error message is created and returned
using the *:message()* method.

---

## Html3:checkBox()
Create HTML code for a checkbox.

```
:checkbox( <cName>        , ;
           [<cValue>]     , ;
           [<cCaption>]   , ;
           [<cOptions>] ) --> NIL
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name*
attribute.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the *value*
attribute.

**<cCaption>
**

The optional parameter *<cCaption>* becomes the value of the *caption*
attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is
inserted into the HTML <input> tag.

#### Return
The return value of the method *:checkBox()* is always NIL.

#### Description
The method creates the HTML code for a checkbox. The parameter
*<cValue>* is the string returned from *oHTML:getVar(<cName>)* if
the checkbox is checked. When it is not checked, *oHTML:getVar(<cName>)*
returns the value NIL. *<cValue>* defaults to "on". To create a
checkbox in checked state, pass the character string "checked" as fourth
parameter.

A call to this method must be enclosed by the method calls *:formStart()*
and *:formEnd()*

HTML output:

```
   <input type=checkbox name="cName" value="[cValue]" [cOptions]>[cCaption]
```
**
PRG example:

```
   IF FIELD->LOGIC
      oHTML:checkbox( "LOGIC", , "Check here!", "checked" )
   ELSE
      oHTML:checkbox( "LOGIC", , "Check here!" )
   ENDIF
```

---

## Html3:dllError()
Error handling on unavailable packages or form functions.

```
:dllError() --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
This method is called when WAA_PACKAGE contains the name of a DLL that
is not loaded, or when WAA_FORM contains the name of a function that does
not exist. In either case, an error message is created and returned
using the *:message()* method.

---

## Html3:editComment()
Create informational text.

```
::editComment( <cText> ) --> NIL
```

#### Parameters

**<cText>
**

The parameter *<cText>* is the comment to be displayed.

#### Return
The return value of the method *:editCommet()* is always NIL.

#### Description
The method creates the HTML code for text to be displayed between
two edit controls.

---

## Html3:editField()
Create an input control for the remote edit view.

```
:editField( <cName>      , ;
            <cType>      , ;
            <nLen>       , ;
            <xValue>     , ;
            <lDistance>) --> NIL
```

#### Parameters

**<cName>
**

The parameter *<cName>* is the filename.

**<cType>
**

*<cType>* is a letter that corresponds with the field type listed
in the DbStruct() array.

**<nLen>
**

*<nLen>* is the field length.

**<xValue>
**

*<xValue>* is the value stored in a field

**<lDistance>
**

If the parameter *<lDistance>* is .T. (true), the controls are created
in separate paragraphs (they are embedded in <p> and </p> tags).

#### Return
The return value of the method *:editField()* is always NIL.

#### Description
The method creates the HTML code for input controls that allow for
remote editing of database fields.

The datatype *<cType>* of a field variable determines the type of
the input control. If "C" or "N" is passed for
*<cType>* (character or numeric), a single-line edit control is
created. The letter "L" (logical) results in a checkbox, while the
letter "M" (memo) produces a multiple-line entry field. Date fields
are not supported.

---

## Html3:editFooter()
Mark the end of a remote edit view.

```
:editFooter() --> NIL
```

#### Return
The return value of the method *:editFooter()* is always NIL.

#### Description
The method must be called when the definition of an Edit view is
complete.

---

## Html3:editHeader()
Create the header of a remote edit view.

```
:editHeader( <cTitle>, [<cAlert>] ) --> NIL
```

#### Parameters

**<cTitle>
**

The parameter *<cTitle>* is displayed as the title of the Edit view.

**<cAlert>
**

*<cAlert>* is an emphasized subtitle that is displayed when
the standard package DLL reaches Bof() or Eof().

#### Return
The return value of the method *:editHeader()* is always NIL.

#### Description
This method must be enclosed by calls to the methods *:header()*
and *:footer()*.

Refer to the file ALASKA1.PRG in the ..\SAMPLES\WAA\ALASKA1 directory
for usage examples.

---

## Html3:footer()
Mark the end of the HTML page.

```
:footer( [<cFooter>] ) --> NIL
```

#### Parameters

**<cFooter>
**

The optional argument *<cFooter>* is an HTML formatted character string
is staffed at the end of the HTML <body> tag.

#### Return
The return value of the method *:footer()* is always NIL.

#### Description
After *:footer()* is called in a
form-function, the function must return .T. (true) to instruct the
WAA server to send the assembled HTML page. If a form-function
returns .F. (false), all information assembled so far is discarded.

HTML output:

```
   [cFooter]
   </body>
   </html>
```
**

---

## Html3:formEnd()
Create the epilog of an HTML form.

```
:formEnd() --> NIL
```

#### Return
The return value of the method *:formEnd()* is always NIL.

#### Description
This method marks the end of a form definition.

HTML output:

```
   </form>
```

---

## Html3:formStart()
Mark the begin of an HTML form.

```
:formStart( [<cName>]      , ;
            [<cTarget>]    , ;
            [<cOptions>]   , ;
            [<cAction>]    , ;
            [<cEnctype>] ) --> NIL
```

#### Parameters

**<cName>
**

The optional parameter *<cName>* becomes the value of the *name*
attribute in the form.

**<cTarget>
**

The optional parameter *<cTarget>* becomes the value of the *target*
attribute in the form.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that
is inserted into the HTML <form> tag.

**<cAction>
**

The optional parameter *<cAction>* becomes the value of the *action*
attribute in the form.

**<cEnctype>
**

The optional parameter *<cEnctype>* becomes the value of the *enctype*
attribute in the form.

#### Return
The return value of the method *:formStart()* is always NIL.

#### Description
This method marks the beginning of a form definition. After this method is
called, methods from the "Input" group are used to create
dialog elements for user input in the HTML page.

If the form contains html input tags of type file, then the character string
"multipart/form-data" must be passed in parameter *<cEnctype>*. Otherwise
the contents of the file is not uploaded to the WAA server.

The optional parameters of this method are used to define values for various
attributes of the HTML <FORM> tag. Note that *<cAction>* defaults to
"/cgi-bin/waa1gate.exe".

HTML output:

```
   <form [name=cName]
         [target=cTarget]
         [cOptions]
         [enctype=cEnctype]
         action=cAction method=post>
```
**

---

## Html3:getAllVars()
Get all name value pairs from an HTML form request.

```
:getAllVars( [<nInfo>] ) --> aNameValues
```

#### Return
The return value is an array of arrays of the following structure:

```
   { [ {<cName>, {<cValue1>}}, ... ] }
```
*<cName>* is a character string with the name of the form element,
*<cValue>* is an array of character string with the corresponding values.

#### Description
The method retrieves all name value pairs that have been submitted with
the form request. Each element of the result is an array where
the first element is the name of the form element and the second element is
an array of assigned values. A valid WAA request consists of at least two
elements:

```
   {{"WAA_PACKAGE", {"PackageName" }}, ;
    {"WAA_FORM",    {"FormName"}}}
```
If the value to be retrieved is of type file then the second element holds
the name of the file. Use the method *:getFile()* in order to access the
file contents. Note that the encoding of the form must have been specified
as *"multipart/form-data"* then.

---

## Html3:getCookie()
Get the cookies sent from the Web browser.

```
:getCookie() --> cCookies
```

#### Return
The method returns a string holding all cookies set on the client side,
or stored by the Web browser, respectively. Multiple cookies are delimited
with a semicolon. One cookie consists of a NAME=VALUE pair.

---

## Html3:getFile()
Get the content of a file that was uploaded to the WAA server.

```
:getFile( <cFilename> | <cVarName> ) --> cFileContents | NIL
```

#### Parameters

**<cFilename>
**

*<cFilename>* is the filename of the file uploaded to the WAA server.

**<cVarName>
**

*<cVarName>* is the name of the file uploaded to the WAA server.

#### Return
The method returns the contents of the file that was uploaded to the server.

#### Description
Retrieving a file that was uploaded to the WAA server must be
accomplished in two steps: first, retrieve the filename using the
method *:getVar()*, then use this method to retrieve the 
file's contents.

Note that the encoding of the HTML form must have been specified
as *"multipart/form-data"* in order to transfer the file contents.

Code of the HTML form:

```
   <FORM ACTION="/cgi-bin/waa1gate.exe" METHOD=post
         ENCTYPE="multipart/form-data">
     <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="My_Dll">
     <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="My_Function">
     <INPUT TYPE=file   NAME="File1"       multiple>
     <INPUT TYPE=submit VALUE="Caption">
   </FORM>
```
PRG code to retrieve the file's contents:

```
   xFileNames := oHTML:getVar( "File1" )

   IF "C" == ValType( xFileNames )
      xFileNames := {xFileNames}
   ENDIF

   // Successively retrieve the content of each file that
   // was uploaded. Note the "multiple" attribute in the
   // HTML, which allows to select multiple files in the
   // client browser.
   FOR nFileName := 1 TO Len( xFileNames )

     cFileName := xFileNames[nFileName]

     cContents := oHTML:getFile( cFileName )

     // Todo: Process the contents of the file

   NEXT
```

---

## Html3:getVar()
Get the values of a HTML form variable.

```
:getVar( <cVarName> ) --> cValue | aValue | NIL
```

#### Parameters

**<cVarName>
**

*<cVarName>* is the name of a HTML form element.

#### Return
The method retrieves the value of the HTML form variable as a character
string. If more than one value was assigned to one form variable, then an
array of character strings is returned. The method returns NIL if no value
was assigned.

#### Description
As an example, the method is
frequently used in Web applications based on the standard package DLL
when the name of a database file is to be determined. In this case,
*<cVarName>* is the string "WAA_USE".

The name of the dbf file can be specified with following HTML code:

```
   <INPUT TYPE=hidden NAME="WAA_USE" VALUE="customer.dbf">
```
With following PRG code the value can be queried within a WAA form
function:

```
   cDbf := oHTML:getVar( "WAA_USE" ) // => "customer.dbf"
   USE (cDbf)
```
If the value to be retrieved is of type file then the return value is
the name of the file. Use the method *:getFile()* in order to access the
file contents. Note that the encoding of the form must have been specified
as *"multipart/form-data"* then.

---

## Html3:header()
Mark the beginning of the HTML page.
Web browser.

```
:header( [<cTitle>], [<cBody>] ) --> NIL
```

#### Parameters

**<cTitle>
**

The optional parameter *<cTitle>* is a character string becoming the title
of the HTML page.

**<cBody>
**

The optional parameter *<cBody>* is a character string becoming the body
of the HTML page.

#### Return
The return value of the method *:addHeader()* is always NIL.

#### Description
The method *:header()* marks the begin of information sent to the Web
browser. If the method is called a second time, all previous HTML output
is discarded and a new HTML page definition starts.

HTML output:

```
   <html>
   <head><title>[cTitle]</title></head>
   <body[ cBody]>
```
**

---

## Html3:img()
Create HTML code for an image.

```
:img(  <cWaaFile>    , ;
       [<cHttpFile>] , ;
       [<cAlt>]      , ;
       [<cAlign>]    , ;
       [<cWidth>]    , ;
       [<cHeight>] ) --> lSuccess
```

#### Parameters

**<cWaaFile>
**

The parameter *<cWaaFile>* is the name of the file that shall be copied.

**<cHttpFile>
**

The optional parameter *<cHttpFile>* becomes the name of the file on the HTTP
server to which the file *<cWaaFile>* is copied to.

**<cAlt>
**

The optional parameter *<cAlt>* becomes the value of the *alt*
property in the image tag.

**<cAlign>
**

The optional parameter *<cAlign>* becomes the value of the *align*
property in the image tag.

**<cWidth>
**

The optional parameter *<cWidth>* becomes the value of the *width*
property in the image tag.

**<cHeight>
**

The optional parameter *<cHeight>* becomes the value of the *height*
property in the image tag.

#### Return
The method returns .T. (true) if image tag could be created successfully,
otherwise .F. (false) is returned.

#### Description
The method creates the HTML image tag (<img>) with all required attributes
and includes it in the HTML page. Before the image tag is included, the image
file is copied from the WAA server machine to the HTTP server machine.

PRG code:

```
   oHTML:img( "\images\logo.gif", "/temp/logo.gif" )
```
Resulting HTML code:

```
   <img src="cHttpFile" [alt="cAlt] [align="cAlign"] [width="cWidth] [height="cHeight]>
```
**
If an HTML page is to contain images, only the URLs of the corresponding
files are included in the HTML code. This requires the image files to reside
on the computer where the HTTP server is running (they must be visible for
the HTTP server). If the WAA server is running on another computer, the
image files must be transferred from the WAA server machine to the HTTP server
machine.

The file *cWaaFile* must be accessible from the package DLL,
or Web application. Its name can include a complete path as it is
usually coded in any Xbase++ application. The backslash "\" is used
as delimiter for directories.

The file *cHttpFile* must be accessible from the HTTP server.
The file name must include a directory which is located in the document
root-directory of the HTTP server. This is normally the directory where
temporary files are stored. The forward slash "/" is used as delimiter
for directories.

---

## Html3:message()
Create a HTML page with a notification.

```
:message( <cTitle>, <cMessage> ) --> NIL
```

#### Parameters

**<cTitle>
**

*<cTitle>* is the title of the HTML page.

**<cMessage>
**

*<cMessage>* is the message of the notification.

#### Return
The return value of the method *:message()* is always NIL.

#### Description
This method is used to send an notification to the Web browser.
The function calling the method must then return .T. (true) without
calling any other methods of the HTML3 object. The HTML output of all
previously called methods is discarded and only one complete
HTML page displaying the message is sent to the Web browser.

HTML output:

```
   <html>
   <head><title>[cTitle]</title></head>
   <body>
   <h2>[cMessage]</h2>
   </body>
   </html>
```
**

---

## Html3:MLE()
Create HTML code for a multi-line entry field.

```
:MLE( <cTitle>       , ;
      <cName>        , ;
      [<cValue>]     , ;
      [<cOptions>] ) --> NIL
```

#### Parameters

**<cTitle>
**

The character string *<cTitle>* is displayed on top of the entry field.

**<cName>
**

The parameter *<cName>* becomes the value of the *name*
attribute.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the *value*
attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is
inserted into the HTML <input> tag.

#### Return

#### Description
The method creates the HTML code for a multiple-line entry field.
Use the ROWS= and COLS= attributes in *<cOptions>* to limit
the size of the control.

HTML output:

```
 cTitle<br>
   <textarea name="cName" value="[cValue]" [cOptions]>
   </textarea>
```
**

---

## Html3:prgError()
Error handling for runtime errors on PRG code level.

```
:prgError( oError, oContext ) --> cHTML
```

#### Parameters

**<oError>
**

*<oError>* is the object of the class *Error*.

**<oContext>
**

*<oContext>* is the object of the class *Context*.

#### Return
The method returns a HTML formated string with details about
the Runtime error.

#### Description
This method is called when a runtime error occurs (PRG code level).
The method must return a HTML formatted string containing error
information. By default, the file WAA1ERR.HTM is used as HTML template
and filled with error information. The HTML code returned by *:prgError()*
is forwarded to the Web browser.

The WAA server passes two parameters to this method: an Error object
containing the error information and a COntext object. The latter
can be used to send an e-mail to the Web administrator via *:sendMail()*
(see User-defined error messages
for more information on this topic).

---

## Html3:put()
Add HTML code.

```
:put( <cHTML> ) --> NIL
```

#### Parameters

**<cHTML>
**

*<cHTML>* is an HTML formatted character string.

#### Return
The return value of the method *:put()* is always NIL.

#### Description
The method *:put()* adds a character string to be send to the Web browser.
As any string can be added, this method is the most flexible one 
to send HTML content.

---

## Html3:putData()
Write a file on the HTTP server machine.

```
:putData( <cFileContents>, <cHttpFile> ) --> lSuccess
```

#### Parameters

**<cFileContents>
**

*<cFileContents>* is the content of the file *<cHttpFile>*.

**<cHttpFile>
**

*<cHttpFile>* is the name of the file that shall be written on the
HTTP server machine.

#### Return
The method returns .T. (true) if the file was written successfully,
otherwise .F. (false) is returned.

#### Description
This method writes the character string *<cFileContents* into the
file *cHttpFile>*.

If an HTML page shall reference files, only the URLs of the corresponding
files are included in the HTML code. This requires the files to reside
on the computer where the HTTP server is running (they must be visible for
the HTTP server). If the WAA server is running on another computer, the
files must be transferred from the WAA server machine to the HTTP server
machine.

The file *cHttpFile* must be accessible from the HTTP server.
The file name must include a directory which is located in the document
root-directory of the HTTP server. This is normally the directory where
temporary files are stored. The forward slash "/" is used as delimiter
for directories.

---

## Html3:putFile()
Copy a file from the WAA server machine to the HTTP server machine.

```
:putFile( <cWaaFile>, [<cHttpFile>] ) --> aReturn
```

#### Parameters

**<cWaaFile>
**

The parameter *<cWaaFile>* is the name of the file to be copied.

**<cHttpFile>
**

The optional parameter *<cHttpFile>* is the name of the file on the HTTP
server to which the file *<cWaaFile>* is copied to.

#### Return
The method returns .T. (true) if the file was copied successfully,
otherwise .F. (false) is returned.

#### Description
The method *:putFile()* can be used to copy a file from the WAA server machine
to the HTTP server machine. This can be usefull, for example, when the HTML page
shall contain references to images on the HTTP server machine.

When an HTML page is to include a background image follwing code sequence can be used:

```
   oHTML:putFile( "images\background.gif", ;
                  "temp/bgrd.gif" )
   oHTML:header(  "My Web Application",    ;
                  'BACKGROUND="/temp/bgrd.gif"' )
```
If an HTML page shall reference files, only the URLs of the corresponding
files are included in the HTML code. This requires the files to reside
on the computer where the HTTP server is running (they must be visible for
the HTTP server). If the WAA server is running on another computer, the
files must be transferred from the WAA server machine to the HTTP server
machine.

The file *cWaaFile* must be accessible from the package DLL,
or Web application. Its name can include a complete path as it is
usually coded in any Xbase++ application. The backslash "\" is used
as delimiter for directories.

The file *cHttpFile* must be accessible from the HTTP server.
The file name must include a directory which is located in the document
root-directory of the HTTP server. This is normally the directory where
temporary files are stored. The forward slash "/" is used as delimiter
for directories.

---

## Html3:radioButton()
Create HTML code for a radiobutton.

```
:radioButton( <cName>        , ;
              <cValue>       , ;
              [<cCaption>]   , ;
              [<cOptions>] ) --> NIL
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name*
attribute.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the *value*
attribute.

**<cCaption>
**

The optional parameter *<cCaption>* becomes the value of the *caption*
attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is
inserted into the HTML <input> tag.

#### Return
The return value of the method *:radioButton()* is always NIL.

#### Description
The method creates the HTML code for a radiobutton. Normally, several
radiobuttons with the same name *<cName>* and different values
*<cValue>* are created. Only the checked radiobutton will return a
name/value pair when a form is submitted. Pass the character string
"checked" as fourth parameter to define the pre-selected radiobutton.

HTML output:

```
   <input type=radio name="cName" value="cValue" [cOptions]>[cCaption]
```
**
PRG example:

```
   oHTML:radioButton( "COMPORT", "1" , "Com1", "checked" )
   oHTML:radioButton( "COMPORT", "2" , "Com2" )
   oHTML:radioButton( "COMPORT", "3" , "Com3" )
```

---

## Html3:ref()
Create HTML code for a hyperlink.

```
:ref( <cTitle>           , ;
      <cRefURL>|<aVars>  , ;
      [<cTargetFrame>] ) --> NIL
```

#### Parameters

**<cTitle>
**

*<cTitle>* is the hyperlink text.

**<cRefURL>
**

*<cRefURL>* is the uniform resource locator (URL) for the hyperlink.

**<aVars>
**

*<aVars>* is an array. Each element is an array with two values whereby
the first element is the name of a hidden HTML input element and the
second element is its value.

**<cTargetFrame>
**

The optional parameter *<cTargetFrame>* is the frame name in which the
hyperlink is opened.

#### Return
The return value of the method *:ref()* is always NIL.

#### Description
If the parameter *<aVars>* is used then the corresponding variables
are sent to the WAA gateway so that a Web application can be accessed
via a hyper-text link without the need to display a submit button.

Example PRG code with parameter *aVars*:

```
    aVars := { { "WAA_PACKAGE", "YOURDLL"  }, ;
               { "WAA_FORM"   , "YOURFUNC" }  }
    oHtml:ref( "Link to your package", aVars )
```
HTML output with parameter *cRefUrl*:

```
      <a href="cRefURL">cTitle</a>
```
**
```
      <a href="/cgi-bin/waa1gate.exe?NAME1=VALUE1&NAME2=VALUE2">cTitle</a>
```
**

---

## Html3:resetButton()
Creat HTML code for a resetbutton.

```
:resetButton( [<cCaption>],[<cOptions>] ) --> NIL
```

#### Parameters

**<cCaption>
**

The optional parameter *<cCaption>* is a character string that
becomes the value of the *value* attribute in the resulting HTML code.

**<cOptions>
**

The optional parameter *<cOptions>* is a characters string that is
inserted into the HTML <input> tag.

#### Return
The return value of the method *:resetButton()* is always NIL.

#### Description
The method creates the HTML code for a Reset button that reloads
all VALUE= attributes from the HTTP server when clicked in the
Web browser.

HTML output:

```
   <input type=reset value="[cCaption]" [cOptions]>
```
**

---

## Html3:resetCookie()
Invalidate all cookies set.

```
:resetCookie() --> NIL
```

#### Return
The return value of the method *:resetCookie()* is always NIL.

#### Description
The method voids all information defined with the method *:setCookie()*.
This affects only information which is about to be sent to the client.
The method does not influence existing cookies on the client side.

---

## Html3:selectEnd()
Mark the end of a selection.

```
::selectEnd() --> NIL
```

#### Return
The return value of the method *:selectEnd()* is always NIL.

#### Description
The method creates the HTML code to mark the end of a selection,
or combobox, respectively.

HTML output:

```
   </select>
```

---

## Html3:selectOption()
Create HTML code for an option.

```
:selectOption( <cCaption>      , ;
               [<cValue>]      , ;
               [<lSelected>] ) --> NIL
```

#### Parameters

**<cCaption>
**

The character string *<cCaption>* is displayed in the combobox.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the 
attribute *value* in the <option> tag.

**<lSelected>
**

If the parameter *<lSelected>* is .T. (true) the item is initially
selected.

#### Return
The return value of the method *:selectOption()* is always NIL.

#### Description
The method defines an item of a selection. The parameter *<cCaption>*
is displayed in the combobox. An optional value *<cValue>* can be
defined to be used instead of *<cCaption>* in the name/value pair when
the form is submitted.

---

## Html3:selectStart()
Mark the begin of a selection.

```
:selectStart( <cName>        , ;
              [<lMultiple>]  , ;
              [<cOptions>] ) --> NIL
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name*
attribute.

**<lMultiple>
**

If the parameter *<lMultiple>* is .T. (true) the attribute
*multible* is set in the HTML <select> tag. This parameter 
defaults to .F. (false).

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is
inserted into the HTML <select> tag.

#### Return
The return value of the method *:selectStart()* is always NIL.

#### Description
The method creates the HTML code to mark the begin of a selection,
or combobox, respectively. Only the selected item is transferred in
the name/value pair when the form is submitted.

HTML output:

```
   <select [multiple] name="cName" [cOptions]>
```
**

---

## Html3:setCookie()
Set a cookie.

```
:setCookie( <cName>        , ;
            [<cValue>]     , ;
            [<dExpiryDate>], ;
            [<cPath>]      , ;
            [<cDomain>] )  --> cSetCookie
```

#### Parameters

**<cName>
**

*<cName>* is the symbolic name of the cookie.

**<cValue>
**

*<cValue>* is an optional string that represents a value associated with a
cookie.

**<dExpiryDate>
**

The optional parameter *<dExpiryDate>* is the date when the cookie expires.

**<cPath>
**

The optional parameter *<cPath>* is the path of the cookie.

**<cDomain>
**

The optional parameter *<cDomain>* is the domain of the cookie.

#### Return
The method returns the string that will be sent to the client, or Web browser.

#### Description
The method adds information to a HTML page required to set a cookie on
the client side when the HTML page is returned from the package DLL (Server side)
to the client.

A cookie remains on the client side until the expiry date is reached. After
that date, the cookie is deleted by a Web browser. Once a cookie is
set, it can be voided from the server side by setting the cookie again
with an expiry date of yesterday.

---

## Html3:setLocation()
Redirect a request to a different URL.

```
:setLocation( <cURL> ) --> cURL
```

#### Parameters

**<cURL>
**

*<cURL>* is the uniform resource locator to which the request is
re-directed.

#### Return
The method returns a character string holding the uniform resource
locator (URL) to which the form request is re-directed.

#### Description
The method *:setLocation()* instructs the HTTP server to retrieve
the document specified with *<cURL>* and send it as a response to
the client side of the Web application. A form function must return .T.
(true) immediately after the method is called and no further HTML output
is possible.

PRG code:

```
   FUNCTION LinkToAlaska( oHtml )
      oHTML:setLocation( "www.alaska-software.com" )
   RETURN .T.
```

---

## Html3:setVar()
Define a hidden variable in the HTML page.

```
:setVar( <cVarName>, <cValue> ) --> NIL
```

#### Parameters

**<cVarName>
**

*<cVarName>* is the name of the variable.

**<cValue>
**

*<cValue>* is the value of the parameter.

#### Return
The return value of the method *:setVar()* is always NIL.

#### Description
This method is frequently used for defining both, package DLL
and form-function to be invoked by a submit button:

HTML code:

```
   <INPUT TYPE=hidden NAME="WAA_PACKAGE" VALUE="MyDll">
   <INPUT TYPE=hidden NAME="WAA_FORM"    VALUE="MyFormFunction">
   <INPUT TYPE=submit VALUE="Go get it">
```
PRG code:

```
   oHTML:setVar( "WAA_PACKAGE", "MyDLL" )
   oHTML:setVar( "WAA_FORM"   , "MyFormFunction )
   oHtml:submitButton( "Go get it" )
```

```
   oHTML:setVar( "WAA_PACKAGE", "MyDLL" )
   oHTML:setVar( "WAA_FORM"   , "MyFormFunction )
   oHtml:submitButton( "Go get it" )
```

---

## Html3:SLE()
Create HTML code for a single line entry field.

```
:SLE( <cTitle>    , ;
      <cName>     , ;
      [<cValue>]  , ;
      [<cOptions>], ;
      [<cType>] ) --> NIL
```

#### Parameters

**<cTitle>
**

The character string *<cTitle>* is displayed on top of the entry field.

**<cName>
**

The parameter *<cName>* becomes the value of the *name*
attribute.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the *value*
attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is
inserted into the HTML <input> tag.

**<cType>
**

The optional parameter *<cType>* becomes the value of the *type*
attribute.

#### Return
The return value of the method *:SLE()* is always NIL.

#### Description
The method creates the HTML code for a single-line entry field.
Use the SIZE= and MAXLENGTH= attributes in *<cOptions>* to limit
the size of the edit buffer and the displayed string when creating
a control for editing database fields.

If the character string "file" is passed in parameter *<cType>*
then a button is added to the single line edit field that opens a
file dialog. This can be useful to upload the name and the
contents of a file to the WAA server. Note that a form must specify
the enctype as "multipart/form-data" in order to upload the contents
of the file.

HTML output:

```
 cTitle<br>
   <input type="cType" name="cName" value="[cValue]" [cOptions]>
```
**

---

## Html3:submitButton()
Create a submit button.

```
:submitButton( [<cCaption>], [<cOptions>] ) --> NIL
```

#### Parameters

**<cCaption>
**

The optional parameter *<cCaption>* is the caption on the submit button.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted
into the HTML <input> tag.

#### Return
The return value of the method *:submitButton()* is always NIL.

#### Description
The method creates the HTML code for a Submit button that sends
all paired NAME= VALUE= attributes to the HTTP server when clicked in the
Web browser. At least one submit button must exist in a HTML page
for data transmission.

HTML output:

```
   <input type=submit value="[cCaption]" [cOptions]>
```
**

---

## WMLCard()
Class function of the WMLCard class.

#### Return
The function WMLCard() returns the class object of the WMLCard class.

#### Superclass
Html3()

#### Description
Objects of The WMLCard class must be created by the *:newCard()* method
of the WMLDeck class. They cannot exist on their own but require a WMLDeck
object as their container. A WMLCard object manages a single card in the
card-deck and creates WML code enclosed by the <card> and </card> tags.

**Note:** The tags within the group "Methods for input" are only allowed
with in a paragraph (<p>...</p>). Before calling a method of this group,
call *:put( '<p>' )* to begin a paragraph, and close the paragraph later
with *:put( '</p>' )*.

#### Instance variables [Top]
|  | Unique identifier. |
|---|---|
|  | The WMLCard's title |

#### Methods for text [Top]
|  | Add a paragraph. |
|---|---|
|  | Add a linebreak. |

#### Methods for input [Top]
|  | Mark the begin of a selection list. |
|---|---|
|  | Create a single item in a selection list. |
|  | Mark the end of a selection list. |
|  | Create an input element. |
|  | Create a link to a WBMP image file. |

#### Methods for navigation [Top]
|  | Create a WML hyperlink. |
|---|---|
|  | Set a timeout. |
|  | Add a link to a WAA package function. |
|  | Create a CGI variable. |
|  | Create a task. |

#### Miscellaneous methods [Top]
|  | Build a CGI connection string. |
|---|---|
|  | Add WML code. |
|  | Set or get the parent WMLDeck. |
|  | Get or set next WMLCard in the WMLDeck. |
|  | Get or set previous WMLCard in the WMLDeck. |

#### See also
WMLDeck()

#### File info

**Static library**

waa1wap.lib

**Dynamic library**

waa1wap.dll

---

## WMLCard:getWaaLink()
Build a CGI connection string.

```
:getWaaLink() --> cCGILink
```

#### Return
A WAA connection string as character string.

#### Description
The method builds the CGI string required to submit a card to WAA.
It uses the data specified with *:setWaa()*, *:sle()*, *:select()*
and *:setVar()* for string creation. These are methods that define
name/value pairs and allow for user input. Only those CGI variables defined
before *:getWaaLink()* is called are included in the returned string.

PRG code example:

```
oCard:href( 'Submit data', oCard:getWAALink() )
```

---

## WMLCard:href()
Create a WML hyperlink.

```
:href( [<cLabel>]     , ;
       <cURL>         , ;
       [<cOptions>] ) --> self
```

#### Parameters

**<cLabel>
**

The parameter *<cLabel>* becomes the body of the WML <href> tag.

**<cURL>
**

The parameter *<cURL>* becomes the value of the *href* attribute.

**<cOptions>
**

The parameter *<cOptions>* is a character string that is inserted into the WML <href> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method creates a hyper link to another WML document or card. Note that
WML code created by this method is only allowed within a paragraph (<p>...</p>).

WML output:

```
<a href="cURL" [cOptions]>[cLabel]</a>
```
**

---

## WMLCard:id
Unique identifier.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("cardN") |

#### Description
The ID of a card is stored in this instance variable.

---

## WMLCard:img()
Create a link to a WBMP image file.

```
:img( <cLocation>    , ;
      <cAltText>     , ;
      [<cOptions>] ) --> self
```

#### Parameters

**<cLocation>
**

The parameter *<cLocation>* becomes the value of the *location* attribute.

**<cAltText>
**

The parameter *<cAltText>* becomes the value of the *AltText* attribute.

**<cOptions>
**

The parameter *<cOptions>* is a character string that is inserted into the WML <img> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method creates a link to a WBMP image file to be displayed in the card.

WML output:

```
<img src="cLocation" alt="cAltText" [cOptions]/>
```
**

---

## WMLCard:linebreak()
Add a linebreak.

```
:linebreak() --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
This method adds the line break tag <br/> to the card.

---

## WMLCard:paragraph()
Add a paragraph.

```
:paragraph( [<cText>], [<cAlign>] ) --> self
```

#### Parameters

**<cText>
**

The parameter *<cText>* becomes the body of the paragraph.

**<cAlign>
**

The parameter *<cAlign>* becomes the value of the *align* attribute.

#### Return
This method returns the object executing the method (self).

#### Description
This method adds a paragraph and text to the card.

WML output:

```
<p [align="cAlign"]>
 [cText]
</p>
```
**

---

## WMLCard:put()
Add WML code.

```
:put( <cWMLCode> ) --> self
```

#### Parameters

**<cWMLCode>
**

The WML code in parameter *<cWMLCode>* is added to the WML card.

#### Return
This method returns the object executing the method (self).

#### Description
The method adds arbitrary WML code to a card.

---

## WMLCard:selectEnd()
Mark the end of a selection list.

```
:selectEnd() --> self
```

#### Return
This method returns the object executing the method (self).

#### Description
The method ends the definition of a selection list by adding the </select>
tag.

---

## WMLCard:selectOption()
Create a single item in a selection list.

```
:selectOption( <cLabel>       , ;
               [<cValue>]     , ;
               [<cOptions>] ) --> self
```

#### Parameters

**<cLabel>
**

The parameter *<cLabel>* becomes the body of the WML <option> tag.

**<cValue>
**

The parameter *<cValue>* becomes the value of the *value* attribute.

**<cOptions>
**

The parameter *<cOptions>* is a character string that is inserted into the WML <option> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method creates a single item in a selection list.

WML output:

```
<option [value="cValue">] [cOptions]>cLabel<option/>
```
**

---

## WMLCard:selectStart()
Mark the begin of a selection list.

```
:selectStart( [<cName>]      , ;
              [<cValue>]     , ;
              [<lMultiple>]  , ;
              [<cOptions>] ) --> self
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name* attribute.

**<cValue>
**

The parameter *<cValue>* becomes the value of the *value* attribute.

**<lMultiple>
**

If *<lMultiple>* if .T. (true) the value of the attribute *multible* becomes "true",
otherwise the value becomes "false".

**<cOptions>
**

The parameter *<cOptions>* is a character string that is inserted into the WML <select> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method begins the definition of a selection list. Individual items of
the list must then be defined with *:selectOption()*

WML output:

```
<select [name="cName"] [value="cValue"] [multiple="true"] [cOptions]>
```
**

---

## WMLCard:setNextCard()
Get or set next WMLCard in the WMLDeck.

```
:setNextCard( [<oWMLCard>] ) --> oWMLCard
```

#### Parameters

**<oWMLDeck>
**

The optional parameter *<oWMLDeck>* becomes the next WMLCard.

#### Return
The method returns the next WMLCard in the WMLDeck.

#### Description
This method can be used to retrieve or assign the WMLCard object to be
displayed as the next card in the card-deck.

---

## WMLCard:setParent()
Set or get the parent WMLDeck.

```
:setParent( [<oWMLDeck>] ) --> oWMLDeck
```

#### Parameters

**<oWMLDeck>
**

The optional parameter *<oWMLDeck>* becomes the parent of the WMLCard.

#### Return
The method returns the parent object which is of class WMLDeck.

#### Description
This method can be used to retrieve or assign the WMLDeck object to a
WMLCard object.

---

## WMLCard:setPrevCard()
Get or set previous WMLCard in the WMLDeck.

```
:setPrevCard( [<oWMLCard>] ) --> oWMLCard
```

#### Parameters

**<oWMLDeck>
**

The optional parameter *<oWMLDeck>* becomes the previous WMLCard.

#### Return
The method returns the previous WMLCard in the WMLDeck.

#### Description
This method can be used to retrieve or assign the WMLCard object to be
displayed as the previous card in the card-deck.

---

## WMLCard:setTimeOut()
Set a timeout.

```
:setTimeOut( <nSecs>, <cURL> ) --> self
```

#### Parameters

**<nSecs>
**

The parameter *<nSecs>* becomes the value of the *value* attribute
in the WML <timer> tag.

**<cURL>
**

The parameter *<cURL>* becomes the value of the *href* attribute
in the WML <card> tag.

#### Return
This method returns the object executing the method (self).

#### Description
This method defines a timer and a timeout value in 10ths of a second.
When the time has elapsed, a new WML document or card specified with *<cURL>*
is automatically loaded.

WML output:

```
<card ... ontimer="cURL" ... >
 <timer value="nSecs"/>
```
**

---

## WMLCard:setVar()
Create a CGI variable.

```
:setVar( <cName>, <cValue> ) --> self
```

#### Parameters

**<cName>
**

*<cName>* is the name of the CGI variable.

**<cValue>
**

*<cValue>* is the value of the CGI variable.

#### Return
This method returns the object executing the method (self).

#### Description
The method creates a CGI variable along with its value for WAA WAP
applications. All variables are sent to WAA if the card is submitted from
the mobile device to the WAA.

---

## WMLCard:setWaa()
Add a link to a WAA package function.

```
:setWaa( <cPackage> , ;
         <cForm>    , ;
         <cLabel> ) --> self
```

#### Parameters

**<cPackage>
**

The parameter *<cPackage>* becomes the value of WAA_PACKAGE attribute
of the connection string.

**<cForm>
**

The parameter *<cForm>* becomes the value of WAA_FORM attribute
of the connection string.

**<cLabel>
**

The parameter *<cLabel>* becomes the value of the *label* attribute
in the WML <do> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method defines the WAA package DLL and form function to be accessed
from the card and adds a link to the card displaying the text <cLabel>.
The link is returned by the method *:getWAALink()*. It is automatically
included when no link to the WAA is defined and *oWMLDeck:default* is
set to .T. (true).

WML output:

```
<do type="accept" label="cLabel">
 <go href=" + ::getWAALink() + "/>
</do>
```
**

---

## WMLCard:sle()
Create an input element.

```
:sle( <cName>        , ;
      [<cType>]      , ;
      [<cValue>]     , ;
      [<cOptions>] ) --> self
```

#### Parameters

**<cName>
**

The parameter *<cName>* becomes the value of the *name* attribute.

**<cType>
**

The optional parameter *<cType>* becomes the value of the *type* attribute.

**<cValue>
**

The optional parameter *<cValue>* becomes the value of the *value* attribute.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into the WML <input> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method defines an input element in the card. The parameter *<cType>*
can be "text" or "password", it defaults to "text".

WML output:

```
<input name="cName" [type="cType"] [value="cValue"] [cOptions]/>
```
**

---

## WMLCard:task()
Create a task.

```
:task( [<cLabel>], ;
       <cURL>    , ;
       [<cType>] , ;
       [<cOptions>] ) --> self
```

#### Parameters

**<cLabel>
**

The optional parameter *<cLabel>* becomes the value of the *label* attribute
in the WML <do> tag.

**<cURL>
**

The parameter *<cURL>* becomes the value of the *href* attribute in
the WML <go> tag.

**<cType>
**

The optional parameter *<cType>* becomes the value of the *type* attribute
in the WML <do> tag.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into the
WML <do> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method specifies a task in a card which usually defines how a user
can navigate beween cards in a deck or between WML documents. The
parameter *<cURL>* indicates the target of the task, i.e. this is
what the mobile device is to load when the user activates the
link indicated with *<cLabel>*.

The parameter *<cType>* defaults to "accept" (=positive acknowledgement).
Other valid types for a task are "prev" (=backward navigation),
"help" (=request for help) and "refresh" (=reload current document).

WML output when <cURL> is a #cardID or a http: link:

```
<do type="cType" [label="cLabel"] [cOptions]>
 <go href="cURL"/>
</do>
```
**
WML output when <cURL> is a predefined task such as <prev/>:

```
<do type="cType" [label="cLabel"] [cOptions]>
 <prev/>
</do>
```
**

---

## WMLCard:title
The WMLCard's title
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("") |

#### Description
The title of a card is stored in this instance variable.

---

## WMLDeck()
Class function of the WMLDeck class

#### Return
The function WMLDeck() returns the class object of the WMLDeck class.

#### Superclass
Html3()

#### Description
The WMLDeck class is derived from the HTML3 class of the WAA package and
uses the communication features of this class to exchange data with mobile
devices. The *:newCard()* method of a WMLDeck object must be used to
create WMLCard objects which, in turn, have methods that create WML code
to be returned from a WAA-WAP application to a mobile device.

#### Methods [Top]
|  | Create a WMLCard object. |
|---|---|
|  | Create a template for the task *prev. |

#### IVars [Top]
|  | Displayed text for a link to the next card. |
|---|---|
|  | Displayed text for a link to the previous card. |

#### Miscellaneous methods [Top]
|  | Retrieve the child list of WMLCard objects. |
|---|---|
|  | Initialize the WMLDeck object. |
|  | Create a notification. |
|  | Add some WML formatted string to the code stack. |
|  | Create WML template code. |
|  | Create the WML code. |

#### See also
WMLDeck()

#### File info

**Static library**

waa1wap.lib

**Dynamic library**

waa1wap.dll

---

## WMLDeck:childList()
Retrieve the child list of WMLCard objects.

```
::childList() --> aWMLCards
```

#### Return
The method returns an array where each element is of the class WMLCard.

#### Description
The method returns an array of WMLCard objects that are created by
the *:newCard()* method.

---

## WMLDeck:header()
Initialize the WMLDeck object.

```
:header( [<cContent>] ) --> self
```

#### Parameters

**<cContent>
**

The optional parameter *<cContent>* becomes the header text.

#### Return
This method returns the object executing the method (self).

#### Description
This method deletes all previously created WMLCard objects and adds
a <head> tag to the WML code when *<cContent>* is specified.

WML output:

```
<head>cContent</head>
```
**

---

## WMLDeck:message()
Create a notification.

```
:message( [<cTitle>]     , ;
          [<cMessage>]   , ;
          [<cOptions>] ) --> self
```

#### Parameters

**<cTitle>
**

The optional parameter *<cTitle>* becomes the value of the *title* attribute
in the WML <card> tag.

**<cMessage>
**

The optional parameter *<cMessage>* becomes the body of the WML <p> tag.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into
the body of the WML <card> tag.

#### Return
This method returns the object executing the method (self).

#### Description
This method deletes all previously created WMLCard objects and defines
a single card containing informational text.

WML output:

```
<card id="card1" title="cTitle">
 [cOptions]
 <p>
 [cMessage]
 </p>
</card>
```
**

---

## WMLDeck:newCard()
Create a WMLCard object.

```
:newCard( [<cTitle>]     , ;
          [<cCardID>]    , ;
          [<lNewContext>], ;
          [<cOptions>] ) --> oWMLCard
```

#### Parameters

**<cTitle>
**

The optional parameter *<cTitle>* becomes the value of the *title* attribute.

**<cCardID>
**

The optional parameter *<cCardID>* becomes the value of the *id* attribute.

**<lNewContext>
**

If the optional parameter *<lNewContext>* is .T. (true) the character string
"true" is assigned to the attribute *newcontext*.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into the WML <card> tag.

#### Return
The method returns a new instance of the class WMLCard

#### Description
This method creates a new WMLCard object and inserts a *<card>* tag
into the WML code. All parameters are optional. If the card ID is not
specified, it is created from the ordinal position of the new card in the
card-deck (e.g: id="card1", id="card2", id="card3", etc.)

WML output:

```
<card id="[cCardID]" [title="cTitle]"
      [newcontext="true"] [cOptions]>
 [... WML code created by WMLCard object ...]
</card>
```
**
PRG example:

```
   oWMLCard := oWMLDeck:newCard( "Login" )
```

---

## WMLDeck:nextLabel
Displayed text for a link to the next card.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("Next") |

#### Description
This instance variable contains a character string to be displayed for the
link to the next card in the deck. It defaults to "Next" and is used
when the instance variable *:default* is set to .T. (true).

---

## WMLDeck:prevLabel
Displayed text for a link to the previous card.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("Back") |

#### Description
This instance variable contains a text string to be displayed for the
link to the previous card in the deck. It defaults to "Back" and is used
when the instance variable *:default* is set to .T. (true).

---

## WMLDeck:put()
Add some WML formatted string to the code stack.

```
:put( [<cWMLCode>] ) --> self
```

#### Parameters

**<cWMLCode>
**

*<cWMLCode>* is the WML code to be added.

#### Return
This method returns the object executing the method (self).

#### Description
This method adds any WML code to the code stack. Note that this code
appears outside WML card definitions, i.e. only WML code that is allowed
outside the opening and closing <card> tags may be passed to this method.
Otherwise, the resulting WML code is illegal and cannot be displayed
in a WAP device. The WMLCard object has also a *:put()* method that
can be used to specify WML code allowed inside the <card> and </card> tags.

---

## WMLDeck:setPrevTemplate()
Create a template for the task *prev*.

```
:setPrevTemplate( [<cLabel>] ) --> self
```

#### Parameters

**<cLabel>
**

The optional parameter *<cLabel>* becomes the value of the *label*
attribute in the WML <do> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method defines a template for the task "prev" which displays the
previous card of the card-deck. The label *<cLabel>* is then displayed
on all cards of the card-deck to indicate backwards navigation. The
default text for *<cLabel>* is "Back".

WML output:

```
<template>
 <do type="prev" label="Go Back">
  <prev/>
 </do>
</template>
```
PRG example:

```
oWmlDeck:setPrevTemplate( "Go Back" )
```

---

## WMLDeck:template()
Create WML template code.

```
:template( <cContent>, [<cOptions>] ) --> self
```

#### Parameters

**<cContent>
**

The parameter *<cContent>* becomes the body of the template.

**<cOptions>
**

The optional parameter *<cOptions>* is a character string that is inserted into the WML <template> tag.

#### Return
This method returns the object executing the method (self).

#### Description
The method creates the WML code for a template.

WML output:

```
<template [cOptions]>
  cContent
</template>
```
**

---

## WMLDeck:toWML()
Create the WML code.

```
:toWML() --> cWMLCode
```

#### Return
The method returns the WML code as character string.

#### Description
The method returns a character string containing the WML code for the
entire card-deck.