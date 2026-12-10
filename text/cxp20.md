# cxp20

---

## Programming Guide
The Compiled Xbase++ Pages technology (CXP) is a infrastructure
that allows programmers to create powerful dynamic web
sites or web applications. A CXP page contains HTML markup as well
as Xbase++ code that contributes content retrieved from databases
or other application logic. Because CXP pages are executed in native
code, no scripting environment is required as it is the case using other
technologies, such as ASP or PHP. Using CXP, programmers knowing Xbase++, FoxPro or Visual FoxPro can
benefit from their knowledge of their respective development language.

In addition to the CXP documentation, we encourage you to also study the 
CXP samples which are installed by the installation package. The CXP samples 
explain and demonstrate various aspects and techniques for creating dynamic
web content and for using CXP. See Xbase++ Workbench -> Help -> Web Samples
for the source code.

---

### Verifying your installation
**CXP environment**

Prerequisite for being able to follow the steps outlined in this guide
is a working installation of the CXP environment. To verify whether
CXP has been installed correctly on your computer, please follow the
steps outlined below:

1. Start your web browser. For example, if you are using Microsoft 
Internet Explorer, click on the item "Internet Explorer" in your Start 
menu.

2. Enter the URL http://localhost/cxpinfo.cxp in the address bar
of your web browser and press the ENTER key.

This should display an info page listing various details about your
CXP installation. If the info page is not displayed
or if you receive an error, your system has not been set up correctly
for running CXP. In this case, please consult the README file which
came with your copy of CXP to make sure you have completed all steps
required for installing CXP.

There also is a instructional video on the "Compiled Xbase++ Pages installation and first steps"
which you can find here: *https://youtu.be/G3e_btI7oSU;https://youtu.be/G3e_btI7oSU*

**Path and URL of your website**

To be able run your CXP pages directly from within the development
environment, you also need to make sure the document root folder and
the root URL of your web site have been configured correctly.

1. Please click on "Xbase++ Workbench" in your Start menu, and then select
the "Environment Options..." item in the "Tools" menu. Verify
that the site URL and the site root folder were set up 
correctly during installation. On a computer using Microsoft Internet
Services (IIS), the default site root folder is 
"c:\inetpub\wwwroot". Unless a specific URL and/or port must be used
to connect to your website, make sure "http://localhost:80" is specified
as the site URL.

2. When you are done, click "OK" to close the options dialog.

You are now ready to begin web development with CXP.

---

### Creating your first CXP page
In the following paragraphs, you will be guided through the steps required
to create and run your first CXP page. Along the process, you will be able
to familiarize yourself with the development environment as well as with 
some of the general concepts used in web development.

1. To begin with this exercise, open up the development environment by
clicking on "Xbase++ Workbench (Admin)" in your Start menu. This will run 
the application using elevated privileges, hence making sure you have
write access to the files we are about to modify. Once the IDE is 
running, please make sure that no project is loaded, or select 
"File" -> "Close all" to close it.

2. Select "File" -> "New..." to bring up the "New Items" dialog. This
is where you can create new CXP pages and instances of the other file or 
project types supported by the IDE. To create a new CXP page, select 
the "CXP file" icon on the "Source" tab of the dialog.

3. Specify "Myfirstpage" as the name of the new file in the "Name" 
entry field. Also, specify the root folder of your website in the
"Location" entry field, or use the button directly beside it
to display a folder selection dialog. For Internet Information Services 
(IIS) users, the default site root folder is "c:\inetpub\wwwroot".

4. Finally, click "OK" to complete the process. This will create the
file and will also load it into the source code editor.

What you now see is the content of the file, which right now contains 
nothing but the skeleton code required for a CXP page:

```
<!DOCTYPE html>
<html>
<head>
   <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"/>
</head>

<body>
</body>
</html>
```
You will learn more about HTML later. For now, let it suffice to say that
what you see is a HTML document which, although set up correctly, does
not contain any content. Loading this document into a web browser will
just display a blank page. Try it!

5. Right-click your mouse in the source code editor, and select
"Run in WebBrowser" from the context menu to load the
CXP page into your web browser. Click "Ok" when asked to save the
file. Because the page does not contain any
content, the document displayed in the web browser is empty. However, we 
will change that in the next step!

6. Find the body section in the document, which begins with the 
HTML tag <body>, and ends with the tag </body>. Note the slash ("/"), 
which makes the latter a closing tag. Enter the following HTML
code between the opening and closing body tags:

```
  <h1>Hello World</h1>
```
Your document should now look similar to this:

```
<!DOCTYPE html>
<html>
<head>
   <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"/>
</head>

<body>
</body>
  <h1>Hello World</h1>
</html>
```
7. Again, perform a right-click in the source code editor, and
select "Run in WebBrowser" to see the result of 
your efforts. If all went well, you will see
the famous legend "Hello World" printed in the browser window.

What you have just seen is a complete development cycle of a CXP
page. The file was loaded into the editor, and changes were applied to 
the file contents. Also, you have seen how easy it is to load your 
page into the web browser to see the results.
However, so far we have dealt only with editing some HTML, something
which you could probably also do using your word processor. 
What we did not actually do was to add programming logic 
to the page. Instead, the page contained only static content 
(the string "Hello World"). We will change that right away...

8. Add the following code to the body section of your CXP page:

```
  <%
    ? "Today is: " + CDow(Date())
  %>
```
When you are done, your page might look like this:

```
<!DOCTYPE html>
<html>
<head>
   <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"/>
</head>

<body>
</body>
  <h1>Hello World</h1>
  <%
    ? "Today is: " + CDow(Date())
  %>
</html>
```
The functions CDow() and Date() will certainly look familiar, as will the 
syntax for concatenating strings. What we just did, was to program 
Xbase++ code alongside the HTML markup. And this finally is what CXP is 
all about; mixing HTML code with programming logic! Loading this page into 
your web browser will cause the Xbase++ code contained in the CXP
page to be automatically executed, and the resulting character string to 
be embedded into the HTML code, which is then sent to the browser. In 
other words, calling up your page another day will cause different 
content to be displayed to the user! Just see for yourself.

10. Use the "Run in WebBrowser" option from the source editor's context menu
to run your page; you should see the string "Today is: <day name>" displayed below
the "Hello World".

This basic example illustrates how Xbase++ code can be used to create 
dynamic web pages. The concept is extremely powerful. Just imagine 
that you can use all of the language constructs and virtually all 
functionality available in Xbase++! Can you guess, for instance, what
would happen if you placed the line of code above in a FOR-loop?

---

### Error management and tracing/logging
In this chapter, you will learn how CXP deals with compile/link time and
runtime errors, and how CXP can assist you in fixing them.

Also, you will see how tracing/logging can be used to answer typical 
programming questions which you are likely to encounter when working with
web applications.

---

#### Error management walkthrough
The CXP infrastructure knows about different error types. Each error type is
demonstrated by the *Error-handling* sample on the intro tab. Clicking on the
sample's name will show instructions and more information abouth the example
in a second browser window or tab.

**Compiler error**

The following steps provoke a typical error that is detected by the compiler.

Open the file errors.cxp in the folder <wwwroot>/samples with a text editor.

Modify the first line in the following code section by replacing #if 0 with #if 1.

```
00: // compile
01: #if 0
02:   SD SD
03:   FOR x:=1 TO 10
04:     ? "TaTa"
05:   ENDIF
06: #endif
```

```
00: // compile
01: #if 0
02:   SD SD
03:   FOR x:=1 TO 10
04:     ? "TaTa"
05:   ENDIF
06: #endif
```
Save the file errors.cxp.

In the web browser, click on the heading *Error-handling*. This will 
reload the errors.cxp page.

Explanation:

By replacing the *#if 0* preprocessor statement with *#if 1*, subsequent
lines are made visible to the compiler. However, line #2 does not contain a valid 
Xbase++ expression which causes the compiler to raise an error. 
In addition, the *ENDIF* statement in line #5 has no matching *IF* statement. 
As a result, a descriptive error page including detailed information about the
nature of the errors is provided by the CXP infrastructure.

Fix the compiler error as follows:

Comment out line #2.

Replace *ENDIF* with *NEXT* in line #05.

**Linker error**

The CXP infrastructure is also able to detect errors which are raised by
the linker. The following procedure demonstrates this type of error.

Modify the first line in the following code section by replacing #if 0 with #if 1.

```
00: // link
01: #if 0
02:   TaTa()
03: #endif
```

```
00: // link
01: #if 0
02:   TaTa()
03: #endif
```
Save the file errors.cxp.

In the web browser, click on the heading *Error-handling*. This will 
again reload the errors.cxp page.

Explanation:

The line #2 contains a *TaTa()* function call. As this function is not
defined, the symbol *TaTa* cannot be resolved by the linker. Therefore,
the CXP infrastructure aborts the build and provides you with information 
about the problem in an error page.

Fix the linker error as follows:

Comment out line #2

**Runtime error**

Some errors cannot be detected by the CXP build environment. These
errors are raised while the CXP page is executed and therefore are
named runtime errors. Follow the instructions below to provoke a runtime 
error and see how the CXP infrastructure deals with it.

Modify the first line in the following code section by replacing #if 0 with #if 1.

```
00: // runtime error
01: #if 0
02:   ? test test
03: #endif
```

```
00: // runtime error
01: #if 0
02:   ? test test
03: #endif
```
Save the file errors.cxp

In the web browser, click the heading *Error-handling* to force a
reload of the CXP page.

Explanation:

In line #2 the symbol test is accessed. Because test cannot be resolved
by the CXP runtime environment, a descriptive error page is returned
from the CXP infrastructure.

Fix the runtime error as follows:

Correct the runtime error in line #2 by adding string delimiters to form 
a legal character expression.

---

#### Tracing and logging with CXP
CXP comes with integrated logging facilities. The CxpAbstractPage class from which all
of your CXP pages are derived from provides a :trace()
method used to output data to a log file.

All CXP-specific log files are located in \ProgramData\Alaska Software\logfiles\cxp20\.
CXP creates one log file per day. An exemplary log entry is shown below:

```
2018-07-30 13:48:37.587 23348:001 [info] Cxp-request-start(10) cpu(3)
2018-07-30 13:48:37.588 23348:001 [info] Global-Config-Loaded: c:\inetpub\wwwroot\global.config
2018-07-30 13:48:37.593 23348:001 [info] CxpApplication:FindClassObject(URL:/index.cxp)
2018-07-30 13:48:37.615 23348:001 [info] Cxp-request-end Elapsed(28ms)
```
The log output above is the minimum output of a single CXP page execution if tracing is disabled. The
first line shows the number of requests previously serviced by this cxp-worker process as well as the
the CPU the worker is currently using. The next log entry specifies the global config used 
for the CXP page execution followed by the CXP page URL.
Finally, the time required for processing the page is written to the log file. The log file format 
used and its columns are described below:

| CXP log file columns |  |
|---|---|
| Column | Description |
| Date | Date of log entry in ISO format. |
| Time | Time including milliseconds in 24h format. |
| Process:Thread | Id of process and Xbase++ thread which generated the log entry. |
| [info] | Log entry classification. Possible values are info/warning/error. |
| Text | The log message can have any length. |

Tracing is the ability of the cxp-worker to document via logging the process of receiving HTTP requests
and processing the corresponding CXP page. The more complex your web application is, the more helpful 
the logging information becomes since it provides detailed information about the individual steps 
performed for processing your requests.

It is considered good practice to use the tracing capability for documenting the workflow inside your 
web application. By default, tracing is disabled. To enable tracing, add the trace attribute to the
page directive of your CXP page as shown below:

```
<%#page layout="/site.layout" trace="yes"%>
...
```
Alternatively, you can manage tracing at a global level via the buildmanager 
settings in the global.config file.

```
<buildmanager>
  <behaviour trace="yes" clean="no"/>
</buildmanager>
```

---

### Debugging a CXP page
In this chapter you will learn how to debug an CXP based Web application.

---

#### Overview
When executing a Web target via the Shift+F9 shortcut, a Web browser instance 
is started to load the default CXP page associated with the target. This generates an
implicit request which generates the HTML code for the page using the CXP 
infrastructure. The HTML code is then displayed in the Web browser.

Debugging a CXP page occurs in a similar fashion. The CXP page is first loaded 
into a Web browser instance created for this purpose. However, the CXP application 
is also loaded into the debugger,
so that the Xbase++ code which runs inside the CXP page can be analyzed.
For example, breakpoints can be set to halt execution at certain locations
in the code so that variable field values can be examined at
runtime.

A Web application consists of several elements:

The application front-end running in the Web browser

The application code running in the CXP page

Potential intermediate layers, such as a Web server.

Unlike with a monolithic desktop application, only some of these
elements are under application control and hence are accessible from
within the development tool. For example, only the Xbase++ code which 
executes inside a CXP page can be debugged in the Xbase++ Workbench. 
The application front-end running inside the Web browser cannot be
analyzed this way.

> The HTML and Javascript code making up the application front-end 
> cannot be debugged inside the Xbase++ Workbench. The tools 
> provided in the browser or some other means must be used to do 
> this.

---

#### Example
The following paragraphs outline the basic steps required for 
debugging a CXP page.

1 Start the administrator version of the Xbase++ Workbench
("Xbase++ Workbench (Admin)".

**Note:**
Web servers are often installed so that administrator privileges
are required for changing files located in the site root (document
root) folder of your website. The administrator version of the
version Workbench is started with elevated privileges, allowing
you to access your files even if the site root folder is 
inaccessible to normal users.

2 Create an empty Web page project by choosing 
*File -> New -> Web Target*, and select *Empty Web Page*
in the list that is shown. Specify "debug_test" as the name
for the new project. Click *OK* to have the project created
for you.

3 Open the CXP page in source code editor. To do this, 
double-click on the .CXP file which is now shown in Project
Manager. The file is named something like *default1.cxp*.

4 Locate the <body> element in the HTML code and add 
Xbase++ code for displaying the famous "hello World" legend
a couple of times. Your <body> element should now look like this:

```
<body>
  <!--- Page content goes here --->
  <%
   c := "Hello World"
   FOR i:=1 TO 5
      ? c
   NEXT
  %>
</body>
```
5 Press F8 to load the CXP into the debugger. A new
Web browser window opens to load the page. In addition,
the debugger cursor should be displayed next to the first 
line which you've entered. Take a minute to familiarize 
yourself with the information that is presented.

6 Press F5 to set a breakpoint on the line containing
the opening statement of the FOR loop. The line should now
be marked as a breakpoint with a different background color 
and a little red bullet placed next to the line number.

7 Press F9 to continue executing the page. "Hello 
World" should now appear in the Web browser window.

**Note:** Some Web browsers display an error message if
the application does not respond within a certain timeframe.
This is an operating system setting and does not imply 
something is wrong with your CXP page. Simply proceed 
to the next step if you see a "page cannot be loaded"
message.

8 Press F5 in the Web browser or use the respective 
browser command to reload the page. This generates another
request for the CXP page and execution should again stop
at the breakpoint that was set in step 5 above.

9 Press F8 repeatedly to step through the FOR loop
which you've coded in your page. Note how the value of the
variable *i* increases with each iteration. Also note
that no output becomes visible in the Web browser yet.
This is because you are debugging the code which generates
a HTML response which is sent back to the Web browser
once your page code exits.

10 When you are done debugging the demo page, press
Ctrl+F2 to reset the program and end the debugging session.
Notice that the browser window which was opened at the 
beginning of the debugging is closed automatically when
your application is terminated.

---

#### Prerequisites
By default, the system starts an instance of the standard Web browser 
configured for the computer to load a CXP page for execution and for
debugging. This reflects the user's choice and should be suitable 
for development in most cases. However, a different browser application
may need to be used in some cases. For example, company policy sometimes 
dictates usage of a certain Web browser, which then may have to be
used for development and testing. In this case, the corresponding 
executable must be specified in the environment options of the Workbench, 
see *Tools -> Environment Options -> Web Applications*.

When debugging a Web target, the development Web server uses a certain 
port for communicating with the Web browser. If this port is already 
in use by another application or if the port is blocked by the system's 
firewall, an alternate port must be configured for the debugger, see 
*Tools -> Debugger Options -> Web Applications*.

**Note:** The default Web browser application on the Windows platform
is Microsoft Internet Explorer. If another Web browser is configured
for executing Web targets, care must be taken to specify the correct 
parameters to ensure that only a single instance (process) is created 
per browser window. Some Web browsers off-load processing to newly 
spawned processes which may break the binding to a debugging session.
Debugging may not work correctly in this case. Please consult the 
documentation of your Web browser to learn more about the available
command line parameters.

---

#### Debugging CXP pages on other devices
In order to initiate a debugging session on a development machine, the
Workbench first creates a Web browser instance to load the CXP page
associated with the respective target. The resulting page request 
then causes debugging to commence once execution steps into the page 
code.

If the front-end of a CXP application runs on another device such 
as a smartphone, however, the client browser no longer is under
the control of the Xbase++ Workbench. In this case, the page request 
initiating the debugging session must be issued on the device itself. 
To do this, the URL of the initial CXP page may have to be entered 
into the address bar of the client browser, or the page request must 
be triggered via some other means. The URL for loading a CXP page 
into the debugger has the following form:

```
   http://<machine name>:5000/<CXP page>

   Example: http://W8-VM:5000/cxpinfo.cxp
```
In addition, the normal 
spawning of a new Web browser instance must be switched off. To 
do this, uncheck the appropriate check box in the debugger options, 
see *Tools -> Debugger Options -> Web Applications*.

---

## Technical Concepts
In this chapter you will learn the basic concepts behind CXP, how it works
and how the final output is rendered. We use the general term output here because
CXP can be used to create not just HTML/XML documents but content of any other output 
data format (including images) to be returned to a WWW client such as a browser.

Since CXP uses a unified web platform, your CXP views can be used in web as well
as in standalone environments, such as in deskop applications under Windows.

In the following chapters, we will use the term view or page interchangeably.

Most chapters will close with a couple of best-practice guidelines. These
guidelines have been developed over the past years since the release of CXP. We
strongly encourage you to follow these guidelines.

---

### Page/view syntax
The page or view syntax is designed to mix imperative and declarative programming.

Xbase++ code sections - the imperative part - start with <% tag and end with %> tag.
In addition, arbitrary expressions can easily be embedded into the declarative part 
of your view using the @(<expression>) inline syntax.

There also is a single-line syntax which marks a line in your view as
code. Just use the @ marker as the first character of a line to mark it as
a line of code.

The code below shows the previously outlined syntactical elements. The
picture further down shows the result produced when requesting the 
CXP view from within your browser.

```
<!DOCTYPE html>
<html>
<body style="background-color:CornflowerBlue ;color:MintCream">
<!-- just HTML markup -->
<h1>Hello World</h1>

<!-- inline syntax inside HTML markup-->
<p>Today is @(Date())!</p>

<!-- using single-line syntax and inline sytnax instead of a code section -->
<h1>Again ASCII codes from 39-44</h2>
<p>
@FOR n:=39 TO 44
 <!-- since this is markup we need to use HTML comments -->
 CodePoint:@(StrZero(n,2)) <b>IS:</b> @(Chr(n))<br>
@NEXT n
</p>

<h1>ASCII codes from 33-38</h2>
<!-- code section start/end tag. output rendering via ? -->
<p>
<%
 FOR n:=33 TO 38
  // Normal Xbase++ syntax must be used for code and
  // comments in the code sections
  ? "CodePoint:",StrZero(n,2)," <b>IS:</b>",Chr(n),"</br>"
 NEXT n
%>
</p>

</body>
</html>
```

The general idea behind the different syntaxes is to increase readability of 
your code and markup. The following are considered best-practice rules for coding in CXP:

Use the <% %> tags only for pure Xbase++ code. Do not output HTML inside Xbase++ code sections using ?/??.

Use the @() inline expression syntax in your views to output data, and for binding models to views.

Use the @ single-line marker only for defining the start and end of iterators such as FOR/WHILE,
and for conditional sections in your markup enclosed in IF/ELSE/ENDIF

Try to avoid writing business logic mixed with markup. Use
code locality tags
instead for
isolating your logic code from view markup.

---

### CXP file types and usage
The following table lists all CXP-specific file types and their description. Each of these file
types will be explained in more detail below.

| CXP file types |  |
|---|---|
| Extension | Description |
| .cxp | A CXP source file. Contains a mix of Xbase++ code and HTML markup. |
| .layout | A layout file. Use for structuring complex content. |
| .config | A configuration file specific to the CXP page/layout file with the same name. |
| .locale | A collection of locale definitions specific to the CXP page/layout file with the same name. |
| application.config | Configuration file for all CXP pages within the same directory. |
| global.config | Global configuration of your website. |

**<filename>.cxp:** The .cxp file contains your markup and Xbase++ source code
for creating the presentation layer of your web application. Typically, a web
application consists of multiple .cxp files located in the same sub-directory.

**<filename>.layout:** A .layout file is like a .cxp file. However, .layout's can never be
requested directly via the browser. Instead, layout files are referenced by
multiple CXP pages which have the same visual structure. In fact, layout files allow to organize
the visual appearance of your website or web application at a central place.

**<filename.cxp>.config:** Any CXP page can have an associated .config file. This file can be
used to control the behavior as well as the build management of your CXP page. In addition, 
any user-defined node in the config file can be accessed using the *::config* member
variable of your page object.

**<filename.cxp>.locale:** Any CXP page can have an associated .locale file. The locale file
is used to resolve language specific tokens inside your CXP page.

**<application.config>:** Any directory which contains multiple CXP pages is considered an 
application. The application.config file is used to configure the behavior of all CXP pages 
contained in the application directory.

**<global.config>:** The <global.config> file is used to define website global CXP-specific
configuration parameters, such as the location of the session storage or the timeouts of 
the session cookies.

---

### Build and execution core
A CXP (*.cxp or *.layout) file is automatically compiled at runtime when the view (URL ending with 
.cxp) is requested by the client, typically by a browser. Of course, compiling must be done 
only the first time the view is requested. Future requests just load the DLL and execute the
code inside it. It is even possible to configure CXP so that multiple view requests are serviced 
by the same cxp-worker process, hence avoiding the overhead of loading of the DLL. This leads 
to super-fast view delivery times.

The cxc-builder is used to perform the CXP build process. The table below lists all files which 
are created during the transpile/compile/link cycle of the cxc-builder.

| CXP file types |  |
|---|---|
| File | Description |
| hello.cxp.20180817-62777310.dll*) | The resulting DLL which contains the executable code of the CXP page/view |
| hello.cxp.20180817-62777310.lst*) | The cxc-builder list file |
| hello.cxp.obj | The intermediate obj file of your view |
| hello.cxp.prg | The PRG code resulting from the CXP page/view transpilation process |

**Note: *)** CXP does not use the name of your CXP page as the name of the class. Instead the filename is mangled
and extended with a timestamp. This is required to allow CXP to load different versions of the page at the same time.

You can find these files under the .\cxp-application directory. By default, all files except the DLL 
are cleaned up automatically. To avoid deletion, add the following XML markup to your global.config 
file in the root directory of your website.

```
<buildmanager>
  <behaviour trace="yes" clean="no"/>
</buildmanager>
```
The following are some best-practice rules for analyzing errors in the CXP build process.

Always have trace="yes" and clean="no" in your global.config of your development environment. This 
ensures that tracing is enabled leading to detailed information about the execution and build of
your CXP pages. In addition, runtime or compile time errors show the problematic line of code and
the source code. Of course, do not forget to ensure clean="yes" before deployment.

In case you can not find the reason for a syntax error in your CXP page, simply look into the 
<filename>.cxp.prg file. You can use the command line compiler xpp.exe to re-compile the .prg to see the syntax error again.

You can use cxc-builder @<filename>.cxp.<date>-<microseconds>.lst to perform a manual build of your 
CXP page from the command line.

Consult the log files under \programdata\alaska software\logfiles\cxp20\... for information about 
CXP internals.

In the event you are still lost, simply send these logs along with your problem description and the problematic
CXP page to the Alaska Software technical support.

---

### CXP page execution
The primary task of the cxc-builder transpilation process is to generate the prg source code of 
a Xbase++ class for each CXP file. In fact, all HTML markup defined in your view is injected into 
the :render() method of the generated Xbase++ class.
The same is true for your Xbase++ code. The resulting Xbase++ class is derived from the 
*CxpAbstractPage* class.

Whenever a request for a CXP page is received by the cxp-worker, the associated DLL is loaded, and an 
instance of the page class is created. The following outlines the order of execution of the methods 
of the generated page class.

1 :load() is executed right after the DLL was loaded, and before the first instance of the page 
class is created.

2 :render() is executed for creating the content of the view.

3 :unload() is executed before the cxp-worker process shuts down. Repeated page requests do not
lead to a new load/unload cycle.

---

### Code locality in CXP pages
The cxc-builder transpiles the CXP page into PRG code. For this, the cxc-builder creates Xbase++
code for the HTML markup and merges the generated code with the code in the <%...%> code sections
defined in the CXP page. By default, the resulting code is injected into the *:render()* method of the 
page class.

However, sometimes more complex code needs to be added to a CXP page. For this, code locality 
directives can be used to tell the cxc-builder where to place the Xbase++ code in your code sections. The 
following code is injected into the header of the resulting PRG file, allowing the developer to add 
functions/procedures/classes or statics to a CXP page.

```
<!DOCTYPE html>
<html>
<%#code locality="page-global"%>
<%
// This section is injected into the module header
STATIC aData := { 3, 5, 7, 11 }

FUNCTION MyHelper(cInput)
   LOCAL cDate
   cDate := SubStr( CMonth(Date()), 1, 3) + ". "
   cDate += Str( Day(Date()) ,2)          + ", "
   cDate += Str( Year(Date()) ,4)
RETURN(cDate)
%>
<body>
  <p>Today is @(MyHelper())!</p>
</body>
</html>
```
To sum it up, using <%#code locality> directives the location of your Xbase++ code in the 
generated code can be controlled. This way, your CXP pages and related code can be organized 
in such a way that there is no chaotic mixup between code and markup. To learn more about 
the separation between view and logic, see the
CXP helpers
chapter.

CXP comes with the following localities for your code: page-init, page-load, page-unload, 
page-global and finally, the default
locality which is page-render. For a detailed explanation of the different code localities, see 
the
#code directive
in the Language Reference chapter.

The following are some best-practice rules related to code locality.

Use page-load for database connects, table USE and other operations related to acquiring 
external resources. In case you return .F. from code defined with page-load locality, the CXP 
page returns a server error 500 to the client.

Use page-global for helper functions, classes or static data. Always try to avoid writing logic 
code mixed with markup code in code sections. Instead, add a helper function
to the page-global section or even define a class to encapsulate your logic. This way, your 
page markup is better readable.

---

### Layout management
Most websites have the same content in every page or in a large number of pages. Headers, footers and navigational
elements are just a few examples. Site-wide scripts and stylesheets also fall into this group of resources. 
However, adding the same content to every page of your website and maintaining it this way is time consuming 
and error prone. If you want to change the appearance of the page header later, for example, you must edit each page. 
The correct solution for this problem is to use one or more layout pages.

A layout page serves as a template for all pages or views that refer to it. The pages that link to the layout page
are called content pages. Content pages are not complete HTML pages with a body and a head. Instead, they contain only the
content that varies from one page to the next. The following example code shows a very simple layout page:

```
<!-- simplesite.layout -->
<!DOCTYPE html>
<html>
 <head>
   <title>MySite by @(Version())</title>
 </head>

 <body>
   <div style="font-size:18pt;background-color:#ff0000;color:#efefef;">
     MyApplication
   </div>

   <!--- result from content page is rendered here -->
   @RENDER Body
 </body>
</html>
```
What makes this page a layout page other than its filename is the @RENDER Body command. This command causes the
result of the content page to be inserted at the same location. Content pages
contain a relative reference to their layout page, which is defined using the layout directive. Below is an 
example of a content page using the simplesite.layout shown above.

```
<!-- layout1.cxp -->
<%#page layout="./simplesite.layout" %>

<!-- Here, we just define the content of the body -->
<h2>This text and the text in the footer are defined in page layout1.cxp</h2>
<h3>The heading, colors and the overall page structure are defined in layout file simplesite.layout</h3>
```
Layout pages have the extension .layout. The extension prevents layout pages from being accessed directly. 
You can use the :hasLayout() method of your CXP page to check if 
your page has a layout associated.

You can find examples of different complexity levels illustrating layouts and their usage in the 
Xbase++ websamples collection.

---

#### Understanding sections
The placement of the @RENDER Body command within the layout page determines where the content of
a content page is rendered. In addition to rendering complete content pages, it is also possible 
to include only specific content provided by the content page within a layout. This is 
controlled by placing @SECTION <section-name> commands in your content page, and by rendering these sections with 
@RENDER <section-name> in the layout page.
The following example adds a footer section to the content page and renders it in the layout page.

```
<-- layout2.cxp -->
<%#page layout="./simplesite.layout" %>

<!-- Here, we just define the content for the body -->
<h2>This text and the text in the footer are defined in page layout2.cxp</h2>
<h3>The heading, colors and the overall page structure are defined in layout file simplesite.layout</h3>

<!-- Now we select the section named Footer  -->
<!-- Subsequent HTML markup or content is now collected   -->
<!-- in the footer section instead of in the body section -->
@SECTION Footer
<p>Nothing special today</p>
```
Below is the code of the layout page which renders the body as well as the footer sections from the content page 
using the @RENDER <section-name> command:

```
<!-- simplesite.layout -->
<!DOCTYPE html>
<html>
  <head>
    <title>MySite by @(Version())</title>
  </head>

  <body>
    <div style="font-size:18pt;background-color:#ff0000;color:#efefef;">
     MyApplication
    </div>

   <!--- default content from content page is rendered here -->
   @RENDER Body

   <div style="font-size:8pt;background-color:#0000ff;color:#efefef;">
      <!---  the "footer" section gets rendered inside the div!  -->
      @RENDER Footer
   </div>
 </body>
</html>
```
The rendering of a section can be made optional. Simply use the 
:hasSection()
method as shown in the example below. This way,
you can have optional sections in your global layout files, which only
some CXP pages in your application generate content for. In the example 
below, we output some static content if the content 
page does not provide us with content for the footer section.

```
@IF ::hasSection("Footer")
    <!--- if the content page has defined a section with the -->
    <!--- name "footer", this section gets rendered here!    -->
    @RENDER Footer
@ELSE
    <h3>Some alternative static content</h3>
@ENDIF
```

---

#### Nested layouts
Layout pages can be nested. It is absolutely legal to reference another
layout from a layout page. In fact, layout pages support all features of 
a CXP page, except that they can not be accessed directly. Instead, layouts
need to be referenced in a CXP page for being executed.

A nested layout is a layout which refers to another (outer) layout. This approach is useful
when a subset of pages require the same markup, as is often the case when certain sections of
a website or web application need to appear slightly different from the others while retaining
the same look and feel.

In the layout file below, we output the department description and the content of the
content page. We also create a footer section to be rendered in the referenced layout
company.layout.

```
<!-- file: development.cxp -->
<%#page layout="./development.layout" %>

<h2>We love to create the future...</h2>
<%
 ::Session:EmployeeCount := 9
%>

<h2>@(Milliseconds()) ms since midnight!</h2>
```
```
<!-- file: development.layout -->
<%#page layout="./company.layout" %>
<div style="font-size:18pt;background-color:#aaaaaa;color:#efefef;">
Development Department<br><small>@(::Session:EmployeeCount)</small>
</div>

@RENDER Body

@SECTION Footer
<%
  aTips := {;
            "Not everything that can be counted counts, and not everything that counts can be counted.",;
            "Imagination is more important than knowledge.",;
            "There are no facts, only interpretations.",;
            "The best way to predict the future is to invent it.",;
            "Well done is better than well said.",;
            "Research is what I'm doing when I don't know what I'm doing." }
%>
<p>@(aTips[RandomInt(1,Len(aTips))])</p>
```
```
<!-- file: company.layout -->
<!DOCTYPE html>
<html>
 <head>
   <title>MyCompany</title>
 </head>

 <body>
   <div style="font-size:18pt;background-color:#ff0000;color:#efefef;">
   MyCompany
   </div>

   <!--- content from page/layout referencing this layout is rendered here -->
   @RENDER Body

   <div style="font-size:8pt;background-color:#0000ff;color:#efefef;">
      @RENDER Footer
   </div>
 </body>
</html>
```
**Note:** It is important to explicitly render the body within each layout
page using a
:renderSection("Body")
method call or a @RENDER Body command in your
markup. Otherwise, the content will not appear in the outer layout(s).

The order of execution of your Xbase++ code is as follows: first, the development.cxp content page is
executed. Afterwards, the referenced development.layout is called and the content created by the CXP page
is rendered at the location of the @RENDER Body command. After the content of the development.layout page
has been created, the referenced layout page company.layout is executed and again, the content of the 
inner layout is rendered using the @RENDER Body command. In addition the Footer section from our 
inner layout is rendered using the @RENDER Body command. In addition the Footer section from our
development.layout page is also rendered using the @RENDER Footer command. The final content is then
delivered to the client.

The following are some best-practice rules related to layout pages:

Whenever you find yourself adding the same content to more than one CXP page, it is time to consider using 
layouts for defining this content at a central location, and for sharing it between pages.

Always try to have all your CSS/JS files included in the master layout file.

If a CXP pages requires specific Javascript frameworks to be included, simply add a script section to your master 
layout file.

Do not have more than 3 to 4 levels of nested layout files. Do not define more than 3 to 4 sections. This is enough 
even for large websites.

---

### Pagelets explained
While layouts are used to give different CXP pages the same structure and for sharing content, pagelets
are like functions. Pagelets act like independent HTML content and provide discrete access to this content. 
Pagelets can be included in any number of pages or layouts. Also, pagelets can be used for breaking up 
complex pages into smaller reusable units.

A pagelet can be included in the calling page via the *:renderPage()* method as shown below. The first
parameter is the relative URL of the CXP page implementing the pagelet. Subsequent parameters provided
in the call are simply passed on to the pagelet, and can be retrieved using PValue()/PCount() or via 
the :params collection of the CXP page.

```
<!-- main.cxp -->
<h1>Random collection of quotes!</h1>
<%
 FOR n:=1 TO 5
   ::RenderPage(".\pagelet.cxp", "Quote #"+AllTrim(Str(n))+" of the day!" )
 NEXT n
%>
```
```
<!-- pagelet.cxp -->
<%
 aTips := {}
 AAdd( aTips, {"One of my most productive days was throwing away 1000 lines of code.","Ken Thompson" } )
 AAdd( aTips, {"Simplicity is the ultimate sophistication.","Leonardo da Vinci"} )
 AAdd( aTips, {"Controlling complexity is the essence of computer programming.","Brian Kernigan"} )
 AAdd( aTips, {"Simplicity is prerequisite for reliability.","Edsger W. Dijkstra"} )
 AAdd( aTips, {"The crazier the theory, the more likely it is to be correct.","Niels Bohr"} )

 nIdx   := RandomInt(1,Len(aTips))
 cTitle := PValue(1)
%>
<div style="font-family: 'Segoe UI Light', 'Segoe UI', Verdana, Arial, Helvetica;font-size:9pt;color:white;background-color:#efefef;width:20em;padding:0px;margin:0px;">
<h1 style="background-color:#13346e; color:#efefef;padding-left:5px;font-size:11pt; margin-bottom:5px;" >@(cTitle)</h1>
<div style="padding-left:5px; padding-top:2px; padding-bottom:2px; padding-right:1px;color:#13346e;">
  <a href="#" style="text-decoration:none">
  @(aTips[nIdx][1])<br>
  <small>@(aTips[nIdx][2])</small>
  </a>
</div>
<div style="margin:0px 0px 1px 0px">&nbsp;</div>
</div>
```

---

### Internationalization support
By default, the CXP core determines the requested locale from your browser settings. This is done by
inspecting the "Accept-Language" header field of the HTTP request. The locale is then used for finding a
suitable CXP page to execute for satisfying the request. Assuming the browser requests a URL such
as /test.cxp, the CXP core now checks to see if there is a /test.cxp.<locale> file. If this is the
case, this locale-specific CXP page is executed. For example, if your browsers default language is "de" and the
requesting URL is /test.cxp, then the CXP core tries to execute the /test.cxp.de CXP page. If there is no
such locale-specific file, the /test.cxp page is executed instead.

Try it out! Include the following two CXP pages in a web project, request /test.cxp from your browser and 
change the locale of your browser from "en" to "de" or vice versa. Then request the page again.

```
<!-- test.cxp.de -->
<!DOCTYPE html>
<html>
 <head><title>Unterschiedliche Lokale in CXP</title>
 </head>
 <body>
 <h1>Willkommen</h1>
 </body>
</html>
```
```
<!-- test.cxp -->
<!DOCTYPE html>
<html>
 <head><title>Different locale in CXP</title>
 </head>
 <body>
 <h1>Welcome</h1>
 </body>
</html>
```
Sometimes it makes no sense to have a separate CXP page for each locale. This is specifically true when 
creating dynamic content. However, defining locale-specific text directly in your CXP page and writing
code for accessing it is as tedious as it is error prone. 
Instead, the text should better be stored independently from your source code and retrieved dynamically.
With CXP, text constants inside the source code can be expressed in a locale agnostic way.

The following CXP page locale-sample.cxp outputs a message in different languages depending on the language selected
in the browser. This is achieved by using the L"" locale string delimiter for the language agnostic strings. In
other words, in CXP there are two types of string literals: ""/[]/'' which are treated as binary data, and L"" which
denote locale string tokens.

```
<!-- locale-sample.cxp -->
<!DOCTYPE html>
<html>
 <head>
   <title>Internationalization support in CXP</title>
 </head>
 <body>
 <h1>@( L"welcome-today")<small> @(Var2LChar(Date()))</small></h1>
 </body>
</html>
```
In this example, a locale string token "welcome-today" is being used. Now, the locale-specific
texts must be defined for this token. This is done by adding a sample-locale.cxp.locale file to your project. 
The locale file is named after the CXP
page it is associated with, but has a .locale postfix as part of the filename. The content of the 
locale-sample.cxp.locale file is shown below. .locale files are XML files which have a <context> root node 
announcing the supported locale(s). The <context> node can have
an unlimited amount of <message> child nodes, each of which needs to have a "token" attribute with the 
locale string token as the
value, and one or more locale attributes defining the locale-specific message text.

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
<context view="locale-sample.cxp" locale="en,de,fr,es">
  <message token="welcome-today"
     en   ="Welcome,today's date is"
     de   ="Willkommen,das heutige Datum ist"
     fr   ="Bienvenue, la date d'aujourd'hui est"
     es   ="Bienvenidos, la fecha de hoy es" />
</context>
```
To use locale message strings via message tokens coming from a table or variable you need to use the
LocaleMessage( <cToken>, SELF ) helper function within your CXP page. Note that SELF references your
CXP page which is required to select the proper locale message dictionary. The following code leads
to the identical localized message output and illustrates the usage of LocaleMessage().

```
 @ cToken := "welcome-today"
 <h1>@( L"welcome-today")</h1>
 <h1>@( LocaleMessage( cToken , SELF ))</h1>
```
Best-practice rules for the different locale concepts are:

If a page primarily consists of static content, consider using locale-specific CXP files.

If your page creates dynamic content, use locale agnostic string literals for non dynamic content.

---

#### Changing locales programmatically
As outlined previously, the default approach for determining the locale is to analyze the "Accept-Language" 
HTTP request header. However, this approach leads to a limited usability of your website or application as
it forces your users to change browser settings for changing the locale. To avoid this, the CXP core optionally 
supports managing the locale independently from your browser settings on a user-specific level.

Any CXP application can overwrite the browser settings via the *:application* object of a CXP
page. The following code sets the user locale to English and makes your application locale independent from
the user's browser settings. A CXP locale definition takes precedence over the browser's language 
settings.

```
<%
  // this will set a user cookie: CxcUserLocale = en
  :application:SetCurrentUserLocale("en")
%>
```
However, in some cases you may want to provide the users of your web application with a way for changing 
the locale. For this, the Xbase++ WebUI for browsers features a "setlocale" command which can be triggered
via a page element such as a href. The command is declared via a data-action "setlocale" attribute in your 
HTML markup. A data-parameter attribute specifies the new locale. Once the corresponding HTML element is 
activated by the user, your CXP content is automatically reloaded with the new locale-specific settings. The 
locale-sample.cxp page shown below makes use of this feature. It uses links defined in the page for 
changing the locale of the application. Simply click on a link to reload the page and display the
content in the selected language.

```
<!-- locale-sample.cxp -->
<!DOCTYPE html>
<html>
 <head>
   <script src="http://cdn.computing-anywhere.net/assets/js/jquery/jquery.min.js"></script>
   <script src="http://cdn.computing-anywhere.net/assets/js/alaska-software.webui.js"></script>
   <script src="http://cdn.computing-anywhere.net/assets/js/site.js"></script>
   <title>Internationalization support in CXP</title>
 </head>
 <body>

 <!-- declarative binding of actions to a HTML element using data-action/data-parameter of WebUI for browsers -->
 <li><a href="" data-action="setlocale" data-parameter="en">English</a></li>
 <li><a href="" data-action="setlocale" data-parameter="de">Deutsch</a></li>
 <li><a href="" data-action="setlocale" data-parameter="fr">French</a></li>
 <li><a href="" data-action="setlocale" data-parameter="es">Spain</a></li>

 <h1>@( L"welcome-today")<small> @(Var2LChar(Date()))</small></h1>
 </body>
</html>
```
**Note:** The CXP page above uses jQuery, the Alaska Software WebUI for browsers (pre-release) as well as
a helper script for initializing the WebUI. The files are retrieved from a download location provided by the 
Amazon content delivery network in your local region. These resources are not a partof the Xbase++ 
installation.

---

### Session management
HTTP is a stateless protocol. This means that a web server processes each HTTP request as an
isolated unit. The server does not retain any knowledge about the state or outcome of a previous request
from the same user. With the session management, the CXP core provides a mechanism with which you can temporarily
store and retrieve user-specific values. These values can be stored on your website for the duration of the
user's session or even for a longer period of time, if required.

For technical reasons, the CXP session management requires that the browser allows cookies to be set. Cookies 
are used for storing a unqiue value (UUID) on the browser side, which is then used for identifying the client 
in subsequent requests, and for retrieving or storing session-specific data.

The session management in CXP is fully automated and transparent. You do not need to care about when data needs
saving, for example. Just assign your session data as values of members of the 
:session object, or read these members for retrieving the information. The 
CXP core uses dbf/cdx tables for
storing the session data under the cxp-data directory of your website. You can configure the storage manager used
for maintaining session information in your global.config or in your application.config file. The latter file can 
be used to isolate different web applications from your website in terms of session management for performance or security
reasons. However, the default configuration should be perfect in most if not all cases.

The following two CXP pages illustrate the usage of session data. The session-form.cxp allows you to enter your name
in a form and uses the session-save.cxp page below for storing this information in the session object. Whenever 
the session-form.cxp page is requested again, it checks if session data has been defined. If so, the entered
information is displayed, the session data is reset and a link is displayed to start over from the beginning.

```
<!-- session-form.cxp -->
<!DOCTYPE html>
<html>
 <head>
  <title>Session-Sample</title>
 </head>
 <body>
@IF(::session:user==NIL)
   <!-- No session data defined: create a HTML form to get some data -->
   <h1>Session Basics</h1>
   <form action="./session-save.cxp" method="get">
     Username:<input type="text" name="user" />
     <input type="submit" value="Submit" />
   </form>
@ELSE
   <!-- Session data defined: dump the information and reset -->
   <h1>Session data from session object:</h1>
   <h2>User:@(::session:user)<br>
   Entered at:@(::session:time)</h2>
   <a href='./session-form.cxp'>Click here to enter new session data</a>
@::session:user := NIL; ::session:time := NIL
@ENDIF
 </body>
</html>
```
```
<!-- session-save.cxp -->
<!DOCTYPE html>
<html>
 <head>
  <title>Session-Sample</title>
 </head>
 <body>
<%
    // Assigning a value to a session variable not only stores the value, but
    // also creates the member if it doesn't exist yet.
    ::session:user := ::params:user
    ::session:time := Time()
%>
    <h1>Form data stored in session object!</h1>
    <a href='./session-form.cxp'>Click here to load session data</a>
 </body>
</html>
```

---

#### Session timeout and slicing
The default session timeout is 15 minutes. You can configure this timeout by adding a section to your global.config or
application.config file. Using the application.config file allows you to manage your sesssion timeouts independently 
on an per-application level.

The code below shows the default session configuration. The CxpCookieSessionManager is currently the only provider
for CXP. However, the CXP architecture allows the development of your own providers. The timeout is 45 minutes.

```
<sessionmanager
   provider = "CxpCookieSessionManager"
   timeout  = "45"/>
```
If a session timeout elapses, the information available in the session object is gone and can no longer be 
retrieved. In fact, the storage may already have been reused by this time. With each new request the session 
timer is reset. This process is called slicing. As outlined previously, the CXP session manager tracks automatically 
if data has been assigned to the *:session* object. However, there are situations where
this automated tracking unable to detect changes. This the case if your *:session* references an instance 
object. If you change values in the member variables of this instance object, the CXP session manager can not 
detect data changes. Consequently, your changes are lost. To avoid this, you can explicit mark the session as 
changed using the *:setChanged( .T. )* method of the session object. Doing so prompts the session manager
to persist the *:session* information regardless of whether any changes are detected.

Sometimes the opposite is required, however. There are situations where you need the session timer to not be reset
when a request is performed by the browser. An automated request from your web application for tracking 
some state would be such a use case; this request would reset the session timer permanently, even though the user 
did not perform any action. In cases such as this, use the *:session:noSlice()* method at the beginning of 
your CXP page. This way, your CXP page does not reset the session timer when it is requested, and therefore no 
slicing occurs.

---

### Caching dynamic content
CXP supports caching of the content that is generated. You can cache the page either on the client-side (browser) 
making the request, or by making use of CXP server-side caching. Caching offers you a powerful way 
for improving the performance of your
web applications. Caching makes it possible to satisfy subsequent requests for a page directly from the 
cache, so that the code that originally created the page content does not have to be executed again.

Client-side caching is controlled via the *:httpResponse:clientCachePolicy* member variable. Use the 
method *:disable()*
of the object stored in this member to disable client-side caching, or use *:enable( 3600 )* for caching
your content for a certain timeframe. In this example, the content will
be cached for 3600 seconds or one hour.

Server-side caching is more flexible and allows you to specify various conditions under which the 
cached data is invalidated and the creation of new content is enforced by again executing the CXP page. 
The CXP core provides a set of predefined caching policies as outlined below.

| CXP caching policies |  |
|---|---|
| Provider | Description |
| CxpCacheTimeoutByRequests | The cache is invalidated after a certain number of requests |
| CxpCacheTimeoutByInterval | Cache invalidation occurs after a certain period of time |
| CxpCacheTimeoutByFileChanged | The cache gets invalidated as soon as one or more referenced files are changed |

In order to use a caching provider for your CXP page, simply add a provider configuration to the 
.config file of your CXP page. If you need to cache all files in a specific directory, add the 
configuration to the application.config file instead. The following .config file configures the "timeout by 
request" provider so that three page requests are delivered from the cache. Every fourth request leads 
to a CXP page execution followed by another three requests delivered from cache.

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
<config>
 <cachepolicy
   provider="CxpCacheTimeoutByRequests"
   requests ="3" />
</config>
```
The following .config file demonstrates configuration of the "timeout by interval" provider. 
In this case, we set up an interval of five seconds. All subsequent requests for a cached CXP 
page occuring within this timeframe are delivered from the cache. Once the timeout elapses, 
the cache is reset and the page content is recreated upon the next request.

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
<config>
 <cachepolicy
   provider="CxpCacheTimeoutByInterval"
   interval ="5" />
</config>
```
> The CxpCacheTimeoutByInterval provider is great to avoid race conditions for pages which are under 
> heavy load. An example would be a page which is requested multiple times per second, but 
> whose content generation takes hundreds of milliseconds.

The final example demonstrates using the "timeout by file change" provider. For this, we need to specify 
one or more files on the file system. In the example below, we reference a local file in the 
root of our c: drive as well as a file on a remote NAS. Keep in mind that your cxp-worker process 
needs the proper rights for accessing the file location(s). The first time the
CXP page is executed, the caching provider ensures that the content produced by CXP is cached until 
the last update date/time of one of the referenced files changes.

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
<config>
 <cachepolicy
   provider="CxpCacheTimeoutByFileChanged"
   file ="c:\newsletter.txt"
   file ="\\nas\shared\global-weather-warning.txt" />
</config>
```

---

### Organizing your code with helpers
As a developer, you may already know and hopefully follow the idea of "divide and conquer". In fact, 
when a unit of code grows too large and contains too many elements, it becomes hard to navigate, hard to
get an overview of, and hard to understand. In short: it becomes complex. Our main weapon against this 
complexity is divide and conquer: we split the unit into smaller parts which we can understand and test 
in isolation.

This is especially true when you look at your CXP pages: they consist of HTML markup, possibly Javascript
code and finally your Xbase++ code. This is fine as long as you just create dynamic content 
or super small web applications. But what if you develop a web application with business logic and views? An 
indication that you are actually creating a web application is the number of CXP pages. If your project consists 
of more than 3-4 CXP pages sharing logic or the same datasource, then you need follow the rules below without exception:

> Move all Javascript and CSS code out to separate files which are included in a layout page used 
> by your CXP pages.

> Use members or methods only via the @() inline syntax inside your CXP pages/views.

> Use the @ single-line syntax for iterators and conditional sections.

> Never have code in your CXP page which performs ?/?? HTML output.

> Try to avoid code sections (<% %>) in your CXP pages. Of course, you can have CXP pages which contain 
> just code.

> Add a DLL target to your project. The location of the DLL target must be in .\helpers.

> Move all your business logic or function code to this DLL target.

> Add a unit-test target to your DLL target, so that you can write automated tests for your business logic.

But how does a CXP page know that the classes and functions you want to use in your code are located in
a helper DLL? Well, for this you need to add a helper section to your <filename>.cxp.config or 
application.config file as shown below:

```
  <helpers lib="featuremgmt.lib"
           lib="sitecore.lib"
           dll="anotherdll.dll" />
```
The previous helpers declaration forces the cxc-builder to link two libraries to your CXP page 
when building the page's binary. The "dll" entries of your helpers declaration are used by 
the cxp-worker, however, which will load these DLLs into the process before loading your CXP 
binary and executing the code in your page.

It should be noted that there are no path elements allowed in the helper LIB and DLL references. 
The reason for this is that each web application should be self-contained and moveable to 
another location without reconfiguration. Consequently, all helper DLLs and LIBs must be deployed 
in a helpers sub-directory relative to your CXP page.

---

### Web server-based CXP
Web server-based CXP can be compared to PHP or ASP.NET, where your scripts or binaries are executed 
on the web server. The benefit of this scenario is that your web application scales 
automatically and does not need to take care about delivering static HTML pages since this is 
done automatically by the web server. Only the requests to resources ending
with .cxp are processed by the cxp-worker process. Of course, the drawback of this scenario is 
a setup and configuration management which is more complex; the web server, the 
FastCGI configuration and the web server-specific CXP configuration, all these areas must be
managed by you for your application to work correctly.

The following illustration shows the flow of a web request with web server-based CXP:

1 Your browser or any other HTTP client, for example, an Xbase++ HttpClient object tries to 
access a resource via an URI. The client finds the host, in our case a web server and sends the HTTP 
request to this server.

2 The web server, usually a Microsoft IIS or Apache instance, receives the request and checks 
the URL to see if the requested resource is handled by CXP. This is done by simply checking the 
extension of the resource addressed in the URI. If the extension is .cxp, the web server routes the 
request to the FastCGI inter-process communication gateway.

3 The FastCGI gateway now forwards the request to either an existing cxp-worker process, or to a 
dedicated cxp-worker process which is spawned for handling the request. This behavior can be configured 
via the FastCGI configuration. CXP is able to operate both ways. It
should be noted that a re-use of cxp-worker processes leads to an increased performance since repeated CXP 
page load operations do not occur anymore. You can also configure via the FastCGI configuration how many 
cxp-worker processes are allowed to run, and the timeout the web server waits for content from the 
cxp-worker until it returns with an HTTP error 500.

4 Finally, the cxp-worker process receives the request, checks if all resources and 
binaries are available and executes the *:render()* method of the CXP page.

5 If the resources are not available, the cxp-worker spawns the cxc-builder to transpile/compile 
and link the binaries of the CXP page. Note that in such cases, the
loading of the CXP page binaries also leads to a *:load()* method invocation. If the .cxp file is 
not found and no binary is available, a HTTP status 404 is returned. If the .cxp file is missing but 
the binaries are available, the request is processed simply by executing the existing binary in the
application's cxp-application folder. It is therefore legal to delete .cxp sources files after the 
binaries have been created.

6 After the cxp-worker has processed the request, it returns the generated content, the 
HTTP protocol status code as well as a status text to the FastCGI gateway, which in turn makes the 
data available to the web server.

The web server then as a last step delivers the HTTP response to the client which displays the 
view using the data received.

---

#### Configuration of web server-based CXP
The configuration of a web server for CXP is the same for all web servers supporting FastCGI, which
is a prerequisite for using CXP in conjunction with a web server.

1 First, you need to install FastCGI for your web server.

2 Second, a handler must be set up for your website which routes all 
*.cxp requests (POST/GET/PUT/DELETE...) to the installed FastCGI gateway.

3 Ensure that the handler mapping points to the cxp-worker.exe in your 
\program files\alaska software\cxp20\bin directory.

4 Also check that .cxp is a supported MIME type of your web server.

In the event you are using Microsoft IIS, most of these steps are automatically performed 
for you by the Xbase++ installer. You only need to make sure that FastCGI is enabled within IIS
prior to installing your Xbase++ MSI package. Only the Xbase+++ for Web product feature is
required for using CXP. This will install the Compiled Xbase++ Pages as well as configure the 
IIS for CXP.

You can watch a video about "Compiled Xbase++ Pages installation and first steps" 
here: https://youtu.be/G3e_btI7oSU

---

### Standalone CXP
Standalone CXP refers to the ability of Xbase++ to use a 
HttpEndpoint
for servicing your CXP requests
in addition to RESTful API calls using a
WebHandler.
The benefits of this scenario are outlined in
the following:

- Simple setup. Just start the Xbase++ executable and your application is ready for handling 
CXP requests.

- Faster response times since there is no web server or FastCGI gateway involved

- Super easy integration: you can add a CXP endpoint to your existing point-of-sales solution and this 
way support the mobile devices used by your service personnel.

An illustration about the relationship of the CXP infrastructure and HttpEndpoints is shown below.

1 Your browser or any other HTTP client, for example, an Xbase++
HttpClient
object tries to access
a resource via an URI. The client finds the host, which in our case is the machine which runs the Xbase+++ 
process with a HttpEndpoint.

2 The HttpEndpoint receives the request and forwards all URIs ending with .cxp to a cxp-worker thread. 
All other requests are routed to the proper processor depending on the URI. Typically, this is a Webhandler.

3 The cxp-worker thread finally receives the request, checks if all resources and binaries are 
available and executes the *:render()* method of the CXP page.

4 If the resources are not available, the cxp-worker spawns the cxc-builder to transpile/compile and 
link the binaries of the CXP page. Note that in such cases, the loading of the CXP page binaries also leads 
to a *:load()* method invocation.

5 After the cxp-worker has processed the request, it returns the generated content, the 
HTTP protocol status code as well as a status text via the HttpEndPoint to the requesting HTTP client.

---

#### Setting up standalone CXP
In order to use CXP inside your applications, you need to set up a HttpEndpoint for receiving incoming 
requests. By default, a HttpEndpoint forwards all requests to a set of preconfigured processors,
including WebHandlers and WebSocketHandlers. For servicing CXP requests, however, we need to extend the 
HttpEndpoint sligthly. Fortunately, this is very easy since all web technologies share the same unified 
web platform in Xbase++. We simply need to add a CXP processor to the HttpEndpoint and add a litte
configuration code. Afterwards, the end point can process CXP pages right away.

For simplicity, the following code implements a CxpEndpoint class which is derived from 
HttpEndpoint which starts an end point for serving CXP pages located in the current directory of the 
process. This directory is considered the document root.

```
// Required to link CXP to our application
//
#pragma library("cxpcore10.lib")
REQUEST CxpApplication

#define PORT 81

/// <summary>
/// First, we create a test CXP page and save it to disk. Then, we start
/// up the CxpEndpoint. Afterwards, the URI: http://localhost:PORT/hello.cxp
/// entered in a browser shows us our hello world.
/// </summary>
PROCEDURE main
  LOCAL cPort
  LOCAL oHttp
  LOCAL cHtml
  LOCAL lStarted

  cPort := Var2Char(PORT)

TEXT INTO cHtml WRAP
  <!DOCTYPE html>
  <html>
   <body>
   <h1>Hello World from @(AppName())</h1>
   <p>Today is @(Date())</p>
   </body>
  </html>
ENDTEXT

  MemoWrit("hello.cxp",cHtml)

  oHttp := CxpEndpoint():new( PORT, "localhost" )
  lStarted := oHttp:start()
  IF .NOT. lStarted
    ? "Startup error. Check if port "+cPort+" is already in use."
    WAIT
    RETURN
  ENDIF

  ? "http://localhost:"+cPort+"/hello.cxp"
  WAIT
RETURN

/// <summary>
/// Implement a CxpEndpoint class which adds the
/// CXP processor and handles default configuration
/// </summary>
CLASS CxpEndpoint FROM HttpEndpoint
  EXPORTED:
  METHOD defaultProcessors()
  METHOD defaultConfig()
ENDCLASS

/// <summary>
/// We simply add the CxpProcessor to the array of
/// default processors of this end point.
/// </summary>
METHOD CxpEndpoint:defaultProcessors()
  LOCAL aRet
  aRet := SUPER:DefaultProcessors()
  AAdd( aRet , "CxpProcessor" )
RETURN( aRet )

/// <summary>
/// We need to ensure the FOXCDX DBE is available.
/// This is a requirement of the CXP storage manager.
/// We then use DataObjects to return default
/// configuration data for the CXP processor.
/// </summary>
METHOD CxpEndpoint:defaultConfig(cToken)
  LOCAL oDO := DataObject():New()

  IF !("CDXDBE" $ dbelist())
    DbeLoad("CDXDBE")
  ENDIF
  IF !("FOXDBE" $ dbelist())
    DbeLoad("FOXDBE")
  ENDIF
  IF !("FOXCDX" $ dbelist())
    DbeBuild("FOXCDX","FOXDBE","CDXDBE")
  ENDIF

  cToken := Lower(AllTrim(cToken))
  IF cToken=="session"
    oDO:Provider := "CxpCookieSessionManager"
    oDO:Timeout  := 15
  ELSEIF cToken=="storage"
   oDO:Provider := "AppStorageManager"
   oDO:Store    := "cxp-data\application-storage.dbf"
  ENDIF
RETURN( oDO )
```
**CxpInstallRoot:** By default, CXP is installed on your development machine in the folder 
\program files\alaska software\cxp20. However, when deploying on a customer site you need to deploy CXP 
alongside with your Xbase++ application. To do this, install the complete cxp20 directory from 
your development machine at your customer site. Afterwards, set the following environment 
variable for telling the CXP processor where to find the cxc-builder:

```
SET CxpInstallRoot=<your install location>\cxp20\
```

---

### Configuration management
Various aspects of the CXP infrastructure can be configured using configuration files
which are loaded automatically prior to processing a page request. Options configured in 
the global configuration file are used for every CXP page. However,
these defaults can be overriden on per-page basis through the usage of page-specific 
configuration files.

Configuration files must contain valid XML syntax and begin with the line

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
```
Each XML node in a configuration file corresponds to a certain feature or function group, 
and each XML attribute represents an option or setting which is configured. The paragraph 
below shows an exemplary configuration file.

```
<?xml version="1.0" encoding="iso-8859-1" standalone="yes"?>
<cachepolicy
   provider="CxpCacheTimeoutByRequests"
   Requests ="3"/>
```

---

#### Global settings
Various aspects of the CXP infrastructure can be configured in a global configuration file
named *global.config*. This file is optional. If it is used, it must be placed in the web server's
*document root* directory and it must contain valid XML syntax. The global.config file is loaded
automatically when the CXP system is initialized prior to processing a page request. Each XML
node in the file corresponds to a certain feature or function group, and each XML attribute
represents an option or setting which is configured. Sections or attributes not specified in
*global.config* are initialized to their default values.
The following sections list the various CXP features which are configurable through the
*global.config* file.

**Section *httpmanager***

The *HttpManager* configures settings on the HTTP protocol-level of 
the CXP infrastructure. The following exemplary XML fragment configures CXP so that
uploaded files are written to the folder *c:\upload*.

```
<httpmanager
   UseUploadFolder="yes"
   UploadFolder="c:\upload"/>
```
**Section *StorageManager***

The StorageManager configures the storage provider and the storage location for session, application
and page related data which is persistet automatically by the CXP Infrastructure. At runtime this
storage is accessible via CxpAbstractPage:Data or CxpApplication:Data.

```
<storagemanager
   provider="AppStorageManager"
   store="./cxp-data/shared-storage"/>
```
**Section *sessionmanager***

The SessionManager configures session-specific
settings. The XML fragment below configures CXP to maintain session persistence via cookies
stored in the client browser.

```
<sessionmanager
   provider="CxpCookieSessionManager"
   timeout="45"/>
```

---

#### Application settings
Application specific settings are maintained in the *application.config* file. It is responsible
for all CXP pages in the current directory and its subdirectories. However, if there is a page-specific
config file, the page specific configuration overwrittes the application.config setting.

**User-defined sections**

In addition to the sections which configure certain system attributes, user-defined sections
can be defined in the *application.config* file. Usually, a separate XML node is defined per 
feature or function group. The attributes of the XML node correspond to the configurable 
attributes. The following paragraph contains an example for a user-defined section which 
defines the mail server properties to be used in CXP pages.

```
<smtp server   = "mail.yoursite.com"
      sender   = "sample@yoursite.com"
      user     = "sample"
      pwd      = "password"
      Recipient= "sample.recipient@yoursite.com"
      Admin    = "webmaster@yoursite.com"
      test     = "yes" />
```
The various properties can be accessed via the :Config 
instance variable of the application object. The following line of code reads the user name 
configured in the *application.config* file:

```
  cUser := ::Application:Config:Smtp:User
```

---

#### Page-specific settings
Various aspects of the CXP infrastructure can be configured individually on a per-page basis.
This is done in a configuration file which must be named after the page, such as
*mypage.config*. This file is optional. If it is used, it must be placed in the same folder
as the corresponding page and it must contain valid XML syntax. The page config file is loaded
automatically prior to to processing a page request. Each XML
node in the file corresponds to a certain feature or function group, and each XML attribute
represents an option or setting which is configured. Sections or attributes not specified in
the page config file are initialized to the values configured in the *global.config* file.
If no global config file exists, default values are used instead.
The following sections list the various CXP features which are configurable through the
page config file.

**Section *cachepolicy***

The CachePolicy configures the policy based on 
which the CXP infrastructure caches page execution. The following exemplary XML fragment
causes the page to be rerendered every three requests.

```
<cachepolicy
   provider="CxpCacheTimeoutByRequests"
   Requests ="3"/>
```
**User-defined sections**

In addition to the sections which configure certain pageattributes, user-defined sections
can be defined in the configuration file. Usually, a separate XML node is defined per 
feature or function group. The attributes of the XML node correspond to the configurable 
attributes. The following paragraph contains an example for a user-defined section which 
configures the name of the folder for storing the database files used in the CXP
page.

```
<databases
  folder = "./databases"/>
```
The configured properties can be accessed via the :Config 
instance variable of the page object. The following line of code reads the name of the
database folder:

```
  cFolder := ::Config:databases:folder
```

---

## Language Reference
<CXP/> extends the standard Xbase++ language with special commands and directives 
for writing page code in a mixed imperative and declarative environment.

#code directive

#page directive

#region directive

<%...%> code section

@(...) inline expression

@... single-line code

RENDER <SectionName>

SECTION <SectionName>

---

## code directive
Controls where code is emitted by the CxcBuilder

```
<%#code locality=<locality-name>%>
```

#### Description
The #code directive is used to specify the locality of the code section following 
the directive. The supported locality tokens are described in the table below. The default 
locality is "page-render". The CxcBuilder automatically switches back to that locality 
after it has emitted the code section immediately following a #code directive.

| Locality Tokens |  |
|---|---|
| Token | Description |
| *) Default locality |  |
| page-init | Code section is injected at the end of the :Init() method of the page class |
| page-load | Code section is injected into the :Load() method of the page class. :Load() is executed when the page binary is loaded into the worker process. |
| page-unload | Code section is injected into the :Unload() method of the page class. :Unload() is executed when the page binary is unloaded from worker process. This usually occurs before the worker process gets recycled. The exact time is not determined. |
| page-render*) | Code section is injected into the :Render() method of the page class. :Render() is where the HTML output (view content) is created. |
| page-global | Code section is injected into the module header of the page class implementation file. Use this locality for defining your own functions, classes or static declarations. #include statements should also be placed in this locality. |

**Note:** page-load/page-unload is a good place for database connections such
as DacSession() connect / disconnect or table USE operations, as this will increase 
performance if a worker process is used to handle multiple requests.

#### Declare static variable [Top]
```
<%#code locality="page-global"%>
<%
// This section is injected into the module header
STATIC aData := { 3, 5, 7, 11 }

FUNCTION MyHelper(cInput)
RETURN(cOutput)
%>
<!-- this comment and the following code goes into -->
<!-- the page-render method.                       -->
<h1>
<%
 ? Version()
%>
</h1>
```

#### See also

---

## page directive
Controls page behaviour

```
<%#page layout=<filename>
        trace="yes|no"
        implements=<classname>
        inherits=<baseclass> %>
```

#### Description
Using the #page directive, the behavior of a page can be customized. The table 
below shows the available page token/value pairs.

| page tokens |  |
|---|---|
| Token | Description |
| layout | Defines the layout master file for this page |
| trace | Enables/disables tracing output created via the :Trace() method. The output is written to a log file located in the folder %programdata%\alaska software\logfiles\cxp20. |
| implements | Allows changing the name of the page class. By default, the class name is derived from the filename of the cxp page. |
| inherits | Allows overriding the base class of the page class. By default, CxpAbstractPage is used. |

**Note:** See the chapter 
Layout Management
for an in-depth discussion of the "layout" token.

#### See also

---

## region directive
Controls display of code in the source code editor

```
<%#region <your text>%>
<%#end%>
```

#### Description
The #region directive allows specifying a block of code that can be expanded or collapsed 
in the source code editor. By default, content embedded into a #region/#end directive is 
displayed collapsed and is not visible in the editor. Instead, only the text defined in 
<your text> is shown. This feature, called "code folding", can contribute significantly to 
source code readability.

**Note:** A #region block cannot overlap with an #if block. However, a #region block can be 
nested in an #if block, and an #if block can be nested in a #region block.

The following screenshot illustrates the difference between code defined in a #region that
is currently collapsed (folded away) and expanded.

#### See also

---

## <%...%> code section
Defines a code section

```
<% ... %> or
<%
 ...
%>
```

#### Description
A <CXP/> file normally contains HTML tags, just like an HTML file. However, a 
<CXP/> file can also contain code sections surrounded by the tags <% and %>. These
code sections are executed on the server and can be made up of any expression, statement, 
procedure, or class valid in the Xbase++ language.

Inside a code section, the **?** command is used to write to the current output section. 
The following example writes the string "Hello World" into the body element of the
document.

```
<html>
<body>
<%
 ? "Hello World!"
%>
</body>
</html>
```
The command **?** internally uses the method ::HttpResponse:WriteStr(), which performs 
HTML-encoding and appends a CRLF-pair to the string. Data without a line break can be
output using the command **??**, which uses the ::HttpResponse:Write() method 
instead. To output the data as-is, without any encoding or line breaks, the method
::HttpResponse:WriteRaw() must be called directly.

#### <%...%> [Top]
```
<html>
<head>
<!-- Output the version data inside the title -->
<!-- without a crlf pair                      -->
<title>Greetings from <%??Version()%></title>
<body>
<%

 // This iteration repeats the output, adding 16 lines
 // of text to the resulting page
 FOR n := 1 TO 16
   ? "<p style='background-color:#f5"+StrZero(n*6,2)+"20'>Hello world v2!</p>"
 NEXT n
%>
</body>
</html>
```

#### See also

---

## @(...) inline expression
Defines an inline expression with implicit output to the current section

```
@(<expression>)
```

#### Description
The @(<expression>) syntax allows embedding expressions directly
inside your declarative HTML markup in a simple and distinct way. 
The following sample code shows some usage patterns and how the 
expression is transformed by the CxcBuilder to output the expression
result in the current section.

```
Markup:
<h1>@(FIELD->TITLE)</h1>
Code:
::HttpResponse:WriteStr("<h1>",FIELD->TITLE,"</h1>")
```
```
Markup:
<p>Today is @(Date())!</p>
Code:
::HttpResponse:WriteStr("<p>Today is ",Date(),"!</p>")
```
**Note:** Note that the output is automatically HTML-encoded! 
Therefore, inline expressions cannot be used to write raw data 
to the output section.

---

## @... single-line code
Defines a single line of code

```
@<expression>|<command>|<statement>
```

#### Description
Using the @ command declares the entire line as code. The line continuation
character (;) can be used to break a single statement into multiple lines. The @ command 
allows writing code without the open/close markers normally required to identify code 
sections (<%...%>). In sections containing alternating lines of Xbase++ code and HTML markup, 
using the @ command increases readability and avoids unnecessary noise. This is demonstrated
in the code fragment below. Please note that it is not allowed to have multiple @ commands 
in the same line.

```
@IF x > 10
  <h1>x is larger than 10</h1>
@ELSE
  <h1>x is smaller or equal to 10</h1>
@ENDIF
```
```
<h1>Product list</h1>
<ul>
@FOR n := 1 TO Len(aProducts)
  <li>@(aProducts[n]:Name)</li>
@NEXT n
</ul>
```

---

## RENDER
Renders a specific section

```
RENDER <SectionName>
RENDER BODY
RENDER SCRIPTS
```

#### Description
The RENDER command is used in layout files to specify the location in which a specific
page section is rendered. If a layout file is referenced in a page, page composition is defined 
in the layout file. In this case, the RENDER command must be used to selectively render 
the output defined in the content page. To do this, the name of the section must be specified.

By default, output of a content page is written to the BODY section. Therefore at least
the RENDER BODY command has to be used in the layout file. Otherwise the output of the
content page is lost.

Section names are case-insensitive. If the <SectionName> does not identify a section, 
the composition engine writes an HTML comment to the output as shown below:

```
<!-- Informational: RenderSection() used to write an unknown section [SectionName]! -->
```
**Sample layout file ("simplesite.layout")**

```
<html>
<head>
  <title>MySite by @(Version())</title>
</head>
<body>
  <div style="font-size:18pt;background-color:#ff0000;color:#efefef;">
  MyApplication
  </div>

  <!--- output from content page is rendered here -->
  @RENDER Body
  <div style="font-size:8pt;background-color:#0000ff;color:#efefef;">
    <!--- If the content page has defined a section with the name -->
    <!--- "Footer", this section gets rendered here!              -->
    @RENDER Footer
  </div>
</body>
</html>
```
**CXP Page with layout reference ("layout1.cxp")**

```
<!-- We need to reference the layout file to make use of it -->
<%#page layout="./simplesite.layout" %>

<!-- Here we just define the content for the body -->
<h2>This text and the text in the footer are defined in page layout1.cxp</h2>
<h3>The heading, colors and the overall page structure are defined
in the layout file simplesite.layout</h3>

<!-- Now we declare and switch to another section named Footer -->
<!-- Subsequent HTML markup or output is collected now in the  -->
<!-- Footer section instead of the body                        -->
@SECTION Footer
<p>Nothing special today</p>
```

#### See also
SECTION
 

CxpAbstractPage():hasSection()

---

## SECTION
Sets current output section

```
SECTION <SectionName>
```

#### Description
Any output made using the commands **?|??**, or the 
:WriteStr(), 
:Write() and 
:WriteRaw() methods 
goes to the current output section. The default output section
of a <CXP/> page is the BODY section. When a page is executed using the :Render() 
method, the content aggregated in the default BODY section is
sent to the client browser.

Using the SECTION command, a section is made the current output section.
If the section specified in *<SectionName>* does not exist, the section 
is created. Otherwise, the existing section is made current and new content 
is added to the existing section. Section names are case-insensitive.

The current section aggregates all content
subsequently generated using both HTML markup or Xbase++ code. The section
remains current until the end of the page, or until another section is made the 
current output section.

Only the content of the BODY section is output automatically when a page is
executed. Page content defined in other sections must be output manually 
using the RENDER command. Typically, this occurs in a layout
file associated with the <CXP/> page. In this case, RENDER is used to
selectively output individual sections defined in the content page 
referencing the layout. For more details see
Layout Management.

```
<h1>My Site Title</h1>
<p>This goes to the body of my page</p>
@SECTION Footer
<p>And this is going to the footer section</p>
@SECTION BODY
<p>The end of this page is here</p>
```
The previous sample code produces the following output when rendered
using the RENDER BODY command in a layout page.

```
<h1>My Site Title</h1>
<p>This goes to the body of my page</p>
<p>The end of this page is here</p>
```
The RENDER Footer outputs the content in the Footer section and 
produces the following output.

```
<p>And this is going to the footer section</p>
```

#### See also
RENDER
 

CxpAbstractPage():renderSection()

---

## Class Reference
TBD

---

## CxpAbstractPage()
This class implements the core features for any <CXP/> page created by the CxcBuilder.

#### Superclass

#### Subclass

#### Description
All <CXP/> pages are by default derived from this class. Whenever a <CXP/> page needs to be rebuild, the CxcBuilder first creates an intermediate PRG file for the page. This file contains the implementation of a class which by default is derived from CxpAbstractPage. You can override this default behaviour by using the inherits directive.

Unless specified otherwise, the code and HTML markup contained in a CXP file is emitted into the :Render() method of the page class. This means that for a simple <CXP/> page, the framework just executes :Render() to display the page at runtime. In this case, the HTML markup together with any output generated with the ?/?? commands will be used to create the response send back to the browser after a page request.

For more complex scenarios, <CXP/> applications can use the code-locality directive to 
control the location where code is emitted in the intermediate PRG file created by the 
CxcBuilder. This way, application code can be made to execute not only during :Render(),
but also when a page is loaded, for example. In addition, by using the HttpResponse Object
and its dedicated output methods, the :Render() method of a <CXP/> page can return other 
content than just plain HTML.

#### Configuration [Top]
|  | Determines the cache policy of the page. |
|---|---|
|  | Fully-qualified filename of the config file of the page. |
|  | Represents the root node of the configuration data for the page. |

#### Properties [Top]
|  | References the CxpApplication object the page belongs to. |
|---|---|
|  | References the session object handling session state for the page. |
|  | References an object for accessing functionality of the host machine or WWW server the <CXP/> application is running on. |
|  | References a container object which handles the data associated with the page. |
|  | Contains a container object for the parameters passed to the page. |
|  | Contains the fully-qualified URL of the <CXP/> file, such as localhost/samples/index.cxp. |
|  | Contains the path to the page, such as localhost/samples/. |
|  | Contains the path of the physical file location of the page, eg. c:\inetpub\samples\. |
|  | References a HttpRequest object representing the incoming request to the page. |
|  | References a HttpResponse object representing the response created by the page. |
|  | Enables or disables tracing output. |

#### Layout Management [Top]
|  | Determine if the page has a layout associated. |
|---|---|
|  | Determine if a specific Section has been defined |
|  | Renders the content of the given section by name |
|  | Selects a section by name. |

#### Deferred Methods [Top]
|  | Renders the page content which is returned to the client browser. |
|---|---|
|  | Gets executed when the page is loaded into memory. |
|  | Gets executed when the page is unloaded from memory. Page unloading occurs when a <CXP/> worker process is recylced or when the www server shuts down. |

#### Error-handling and tracing-support [Top]
|  | Output trace information to the Windows Debug interface. |
|---|---|
|  | The default handler for runtime errors occuring during page execution. |

#### See also

#### File info

**Include file**

**Dynamic library**

---

## CxpAbstractPage:Application
References the CxpApplication object the page belongs to.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | CxpApplication |

#### Description
TBD

---

## CxpAbstractPage:CachePolicy
Determines the cache policy of the page.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Object (NIL) |

#### Description
The cache policy determines the policy based on which the <CXP/> infrastructure caches page execution. Configuration is done by specifying the cache policy in the global.config or page-specific .config file. The <CXP/> infrastructures comes with a set of pre-defined page cache policies as shown below:

| Available page caching policies |  |  |
|---|---|---|
| ClassName | Description | Parameter |
| CxpCachetimeoutByRequest | Timeframe is determined by page request count | Requests |
| CxpCacheTimeoutByInterval | Timeframe is determined by seconds elapsed | Interval |
| CxpCacheTimeoutByFileChanged | Timeframe ends with next file change |  |

If no cache policy is specified for the page, the *:CachePolicy* member variable contains the value NIL. Otherwise, *:CachePolicy* contains a reference to an instance of a class derived from ICxpPageCachePolicy.

The usage of different caching policies and the proper configuration is shown below:

```
<!-- Page gets re-rendered every 3 requests
<cachepolicy
   provider="CxpCacheTimeoutByRequests"
   Requests ="3"
/>

<!-- Page gets re-rendered every 3 seconds -->
<cachepolicy
   provider="CxpCacheTimeoutByInterval"
   Interval ="3"
/>

<!-- Page gets re-rendered only if one of the files listed is changed -->
<cachepolicy
   provider="CxpCacheTimeoutByFileChanged"
   file ="c:\newsletter.txt"
   file ="c:\test.txt"
/>

```

---

## CxpAbstractPage:Config
Represents the root node of the configuration data for the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | XmlNode() |

#### Description
Configuration data is managed by default in a configuration file using the XML format. The <CXP/> 
infrastructure uses the XMLSimpleStringParser() class to create a tree of XmlNode() objects
from the XML data found the file. Each node in the tree represents a node in the
XML file, making navigation in configuration files relatively easy. For example, in the following XML data, 
the timeout attribute can be easily accessed using :Config:SessionManager:TimeOut. 
Likewise, reading the default sushi is done using ::Config:Sushi:Default. In addition, user-defined
data can be added to any .config file in the <CXP/> system.

```
<sessionmanager
   provider="CxpCookieSessionManager"
   timeout="45"/>

<sushi
  default = "maki" />
```

---

## CxpAbstractPage:ConfigFile
Fully-qualified filename of the config file of the page.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Character (NIL) |

#### Description
The *:ConfigFile* member variable is only set if the <CXP/> page is not running in the
context of an MVC application. In general, page-specific configuration allows to fine-tune
caching behaviour of a page, or to associate a stand-alone <CXP/> page with an MVC application.
Other configurable options are the configuration of the hierachical storage manager and 
the session management.

The following table gives an overview about the directives allowed in a page-specific
configuration file.

| Page-specific configuration options |  |
|---|---|
| Directive | Description |
| cachepolicy | Specify caching policy |
| sessionmanager | Configure the session manager |
| storagemanager | Configure the storage manager |
| using | Load MVC solution |

NOTE: The following sample config file shows the usage of the configuration options outlined previously.

```
<!-- Session management is done using cookies, -->
<!-- the session times out after 45 minutes.   -->
<!-- The session timeout counter is reset with -->
<!-- each incoming request                     -->
<sessionmanager
   provider="CxpCookieSessionManager"
   timeout="45"/>

<!-- Because this page needs to share session  -->
<!-- state with another application/page, the  -->
<!-- storage manager is set up accordingly.    -->
<storagemanager
   provider="AppStorageManager"
   store="/user-account-mgmt/cxp-data/hierarchical-storage"/>

<!-- This pages makes use of the authentication-->
<!-- controller in the user-account-mgmt       -->
<!-- application                               -->
<using>
  <solution location="/user-account-mgmt">
    <requires controller="Authentification"/>
  </solution>
</using>

<!--- This page has a caching policy of 5      -->
<!--- requests, meaning it is served from the  -->
<!--- cache and executed only every 5 requests -->
<cachepolicy
   provider="CxpCacheTimeoutByRequests"
   Requests ="5"
/>

```

---

## CxpAbstractPage:Data
References a container object which handles the data associated with the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | AppNodeContainer |

#### Description
The object in *:Data* is a container for state information. All information assigned to the member variables of the data object is automatically saved and restored as needed (automatic persistence). Assigning a value to a member variable not only stores the respective value, but also creates the member variable if it does not exist yet.

The data stored in the container is page-specific. This is in contrast to *:Session*, which has a user/session-specific scope, or *:Application* which maintains information with a context which is application-wide.
The following code shows how the *:Data* container can be used from within your page/application.

```
/// Member access returns NIL, if the member doesn't exist
///
IF(::Data:LastName==NIL)

  /// Assign a value to a member. If the member doesn't exist, the
  /// container creates the member variable :LastName for this
  /// object dynamically.
  ///
  ::Data:LastName := "Maki"
ENDIF

/// Access the member value
? ::Data:LastName

/// Assigning NIL to a member removes it from the storage
::Data:LastName := NIL
```

---

## CxpAbstractPage:ErrorHandler()
The default handler for runtime errors occuring during page execution.

```
:ErrorHandler() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpAbstractPage:File
Contains the fully-qualified URL of the <CXP/> file, such as localhost/samples/index.cxp.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## CxpAbstractPage:HasLayout()
Determine if the page has a layout associated.

```
:HasLayout() --> lLayout
```

#### Return
TBD

#### Description
TBD

---

## CxpAbstractPage:HasSection()
Determine if a specific Section has been defined

```
:HasSection(cSectionName) --> lSectionDefined
```

#### Return
TBD

#### Description
TBD

---

## CxpAbstractPage:Host
References an object for accessing functionality of the host machine or WWW server the <CXP/> application is running on.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | object |

#### Description
By default, this member variable contains an instance of the CxpCGIHost class.

---

## CxpAbstractPage:HttpRequest
References a HttpRequest object representing the incoming request to the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | HttpRequest |

#### Description
TBD

---

## CxpAbstractPage:HttpResponse
References a HttpResponse object representing the response created by the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | HttpResponse |

#### Description
TBD

---

## CxpAbstractPage:Load()
Gets executed when the page is loaded into memory.

```
:Load() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpAbstractPage:Params
Contains a container object for the parameters passed to the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Object |

#### Description
If a <CXP/> page is executed without an application context, then the *:Params* object contains a reference to the container object for the form transferred with the page request, see
::HttpRequest:Form. However, if the <CXP/> page is executed
as a view in the context of an MVC application, *:Params* references a container object for
the name/value pairs from the RESTful path, or the URL used to call the view.

In both cases, the variable names and values of the parameters can be accessed through a corresponding member variable of the :Params object. 

In addition, PCount() always
reflects the amount of parameters passed and PValue() provides access to the parameters
by ordinal.

**Note:** Application code with a dedicated code-locality such as page-global or 
page-unload can not use PCount() or PValue() to access parameters passed to the page.

---

## CxpAbstractPage:Path
Contains the path to the page, such as localhost/samples/.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## CxpAbstractPage:PhysicalPath
Contains the path of the physical file location of the page, eg. c:\inetpub\samples\.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## CxpAbstractPage:Render()
Renders the page content which is returned to the client browser.

```
:Render() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpAbstractPage:RenderSection()
Renders the content of the given section by name

```
:RenderSection(cSectionName) --> self
```

#### Return
TBD

#### Description
- Scripts and Body are predefined sections which always exist

- Body: refers to the content created by the page to which the layout is
associated with.

- Scripts: is a special content container which eliminates redundancy 
automatically. Duplicate link or script entries are not rednered to the output

- It is allowed to render the same section twice!

- If the given section name is not found a HTML comment is rednered instead:

```
<!-- Informational: RenderSection() used to write a unknown section [SectionName]! -->
```

---

## CxpAbstractPage:SelectSection()
Selects a section by name.

```
:SelectSection(cSectionName) --> self
```

#### Return
TBD

#### Description
Selects a section by name. Subsequent output is written to this
new section. If the section already existis, content is concatenated,
if the section doesn't exist already this section is created.

---

## CxpAbstractPage:Session
References the session object handling session state for the page.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Object |

#### Description
By default, this member variable contains an instance of the 
CxpCookieSessionManager class.

---

## CxpAbstractPage:Trace
Enables or disables tracing output.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Logical |

#### Description
TBD

---

## CxpAbstractPage:Trace()
Output trace information to the Windows Debug interface.

```
:Trace( <xOutput> ) --> self
```

#### Return
If a value of a data type other than character is passed in *:<xValue>*, it is first transformed using the function Var2Char().

#### Description
TBD

---

## CxpAbstractPage:Unload()
Gets executed when the page is unloaded from memory. Page unloading occurs when a <CXP/> worker process is recylced or when the www server shuts down.

```
:Unload() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication()
Class function of the CxpApplication class.

#### Return
The function CxpApplication() returns the class object of the CxpApplication class.

#### Superclass

#### Subclass

#### Description
TBD

#### Configuration [Top]
|  | Determines the cache policy of the pages. |
|---|---|

#### Properties [Top]

#### Manipulation [Top]

#### File info

**Include file**

TBD

**Dynamic library**

TBD

---

## CxpApplication:AddDefaultConfig()

```
:AddDefaultConfig() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:AddProcessor()

```
:AddProcessor() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:ApplyConfig()

```
:ApplyConfig() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:AppPath
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Author
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:BinPath
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:BuildManager
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Cache
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:CachePolicy
Determines the cache policy of the pages.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Object (NIL) |

#### Description
The cache policy determines the policy based on which the <CXP/> infrastructure caches page 
execution. The global cache policy configured in the global.config file is used for all <CXP/> 
pages. However, cache policies different from the global setting can be specified using
page-specific .config file. Please see the documentation on 
CxpAbstractPage:CachePolicy for further details.

---

## CxpApplication:CheckForCodebehind()

```
:CheckForCodeBehind() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:Config
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:ConfigFile
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Copyright
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:ErrorHandler()

```
:ErrorHandler() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:ErrorManager
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:GetObject()

```
:GetObject() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:GetProcessor()

```
:GetProcessor() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:Host
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:HostPath
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:HttpManager
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
See the class HttpManager for further information.

---

## CxpApplication:HttpRequest
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:HttpResponse
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Name
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:OutputTraceInfo()

```
:OutputTraceInfo() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:PagePath
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Prepare()

```
:Prepare() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:RaiseError()

```
:RaiseError() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:RunPage()

```
:RunPage() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:ServerName
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:SessionManager
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:SessionOrigin
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:SessionProvider
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:SessionTimeout
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:SetRenderParameter()

```
:SetRenderParameter() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:Shutdown()

```
:Shutdown() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:SitePath
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Startup()

```
:Startup() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:StorageManager
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:StorageOrigin
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:StorageProvider
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:StorageStore
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## CxpApplication:Trace()

```
:Trace() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadApplicationConfig()

```
:TryLoadApplicationConfig() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadBuildManager()

```
:TryLoadBuildManager() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadErrorManager()

```
:TryLoadErrorManager() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadHttpManager()

```
:TryLoadHttpManager() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadPageConfig()

```
:TryLoadPageConfig() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadProcessor()

```
:TryLoadProcessor() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadProcessorConfig()

```
:TryLoadProcessorConfig() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadSessionManager()

```
:TryLoadSessionManager() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadSolution()

```
:TryLoadSolution() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:TryLoadStorageManager()

```
:TryLoadStorageManager() --> self
```

#### Return
TBD

#### Description
TBD

---

## CxpApplication:Version
| Attribute: | EXPORTED |
|---|---|
| Data type: | Any (NIL) |

#### Description
TBD

---

## HttpManager()
Class function of the HttpManager class.

#### Return
The function HttpManager() returns the class object of the HttpManager class.

#### Description
The class *HttpManager* controls the behaviour of the application on
the HTTP protocol-level.

#### Configuration [Top]
|  | Specifies whether uploaded files are stored in a local drive |
|---|---|
|  | The folder where uploaded files are stored in |

#### See also
HttpUploadedFile()

#### File info

**Dynamic library**

cxpcore10.dll

---

## HttpManager:UploadFolder
The folder where uploaded files are stored in
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("") |

#### Description
The value of the *UploadFolder* instance variable specifies the path to the
folder for storing files uploaded from the browser. Note that the specified
folder must exist and that the <CXP/> infrastructure requires write permission
to the folder. If the folder does not exist, no file will be stored on the
hard drive.

If *UploadFolder* is not specified and the value .T. (true) is assigned
to the instance variable *UseUploadFolder*, then uploaded files are stored
in a temporary folder on the web server?'s harddisk.

For additional information about the handling of
uploaded files also refer to the chapter HttpUploadedFile.

---

## HttpManager:UseUploadFolder
Specifies whether uploaded files are stored in a local drive
| Attribute: | EXPORTED |
|---|---|
| Data type: | Logical (.F.) |

#### Description
If the value .T. (true) is specified for the *UseUploadFolder*
instance variable, all files uploaded from the web browser are written
to the web server's hard drive during the upload process.

Setting *UseUploadFolder* to .T. can be useful to avoid holding large
files in memory. By default, a file uploaded from the web browser is held in
memory by the <CXP/> worker process. This can be problematic in case the
file size exceeds the amount of memory which can be addressed by a process.
Also, one <CXP/> worker process is started for each client connected. In
heavy workload situations where files are uploaded from several clients at
once, the memory consumption of the worker processes combined can exhaust
the total amount of memory available on the web server. To avoid such
situations, .T. can be assigned to the instance variable
*UseUploadFolder*.

For additional information about the handling of
uploaded files also refer to the chapter HttpUploadedFile.

---

## HttpRequest()
Objects of this class encapsulate the incoming request from the client.

#### Description
TBD

#### Properties [Top]
|  | Provides access to the form variables of the request. |
|---|---|
|  | Provides access to the cookies of the request. |
|  | Provides access to the files uploaded from the browser. |
|  | Provides access to the headers of the request. |
|  | Contains the physical path to the document root of the site. |
|  | Contains the query string as posted by the browser. |
|  | Provides access to the accept languages order as posted by the browser. |
|  | Contains the content encoding of the request. |

#### Manipulation [Top]
|  | Retrieve the value of a CGI/FastCGI variable. |
|---|---|

#### File info

**Include file**

TBD

**Dynamic library**

TBD

---

## HttpRequest:AcceptLanguages
Provides access to the accept languages order as posted by the browser.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Array |

#### Description
TBD

---

## HttpRequest:ContentEncoding
Contains the content encoding of the request.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## HttpRequest:Cookies
Provides access to the cookies of the request.
| Attribute: | EXPORTED |
|---|---|
| Data type: | HttpNameValueContainer |

#### Description
The *:Cookies* object stores the name and value of all cookies transmitted by
the client to the server. Through the cookies object, a <CXP/> application can
access the cookies previously stored by the browser.

---

## HttpRequest:DocumentRoot
Contains the physical path to the document root of the site.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## HttpRequest:Files
Provides access to the files uploaded from the browser.
| Attribute: | EXPORTED |
|---|---|
| Data type: | HttpNameValueContainer |

#### Description
The member variable *:Files* provides access to files that have been uploaded
from the web browser.

The following HTML markup is required for uploading a file to upload.cxp.
The method attribute must be *post*, the enctype attribute must be
*multipart/form-data*.

```
   <form action="upload.cxp" method="post" enctype="multipart/form-data">
      <input type="file"   name="filedata"   />
      <input type="submit" name="SubmitButton" />
   </form>
```
In the following example the member variable *:NumItems* is used to test if
a file was uploaded from the browser. The file then is accessed via a member
variable with the name *:filedata* which is an instance of the class
HttpUploadedFile. Note that the name of the instance
variable corresponds with the *name* attribute of the HTML input tag above:

```
   @IF 0 == ::HttpRequest:Files:NumItems
      <h1>No file was uploaded</h1>
   @ELSE
      @oHttpUploadedFile := ::HttpRequest:Files:filedata
      <h1>File received</h1>
      <h2>The name is @(oHttpUploadedFile:Name)</h2>
   @ENDIF
```
Assumed the file *readme.txt* was uploaded then this is the resulting HTML
markup:

```
  <h1>File received</h1>
  <h2>The name is readme.txt</h2>
```
It is possible to upload more then one file at the same time by
having several file input elements in a single form:

```
   <form action="upload.cxp" method="post" enctype="multipart/form-data">
      <input type="file"   name="filedata1"  />
      <input type="file"   name="filedata2"  />
      <input type="submit" name="SubmitButton" />
   </form>
```
The *:Files* object provides the method *:getItem()* and the instance
variable *:NumItems* that allow to iterate through the *HttpUploadedFile*
instances:

```
   @IF 0 == ::HttpRequest:Files:NumItems
      <h1>No file was uploaded</h1>
   @ELSE
      <h1>Files received</h1>
      @FOR nFile := 1 TO ::HttpRequest:Files:NumItems
         @oHttpUploadedFile ::HttpRequest:Files:getItem( nFile )
         <h2>Name #@(Str(nFile,1)) is @(oHttpUploadedFile:Name)</h2>
      @NEXT
   @ENDIF
```
The resulting HTML markup will look like this in case
*image.png* and *description.xml* have been upload:

```
  <h1>Files received</h1>
  <h2>Name #1 is image.png</h2>
  <h2>Name #2 is description.xml</h2>
```

---

## HttpRequest:Form
Provides access to the form variables of the request.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | HttpNameValueContainer |

#### Description
The form object provides access to the name/value pairs of a form request posted
from a browser. Each HTML form variable becomes a member variable of the *:Form*
object. Assignment to these member variables is ignored.

---

## HttpRequest:GetVariable()
Retrieve the value of a CGI/FastCGI variable.

```
:GetVariable(cVarName) --> cValue
```

#### Return
TBD

#### Description
TBD

---

## HttpRequest:Headers
Provides access to the headers of the request.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Array |

#### Description
TBD

---

## HttpRequest:QueryString
Contains the query string as posted by the browser.
| Attribute: | EXPORTED READONLY |
|---|---|
| Data type: | Character |

#### Description
TBD

---

## HttpResponse()
Objects of this class encapsulate the outgoing HTTP response.

#### Description
TBD

#### Properties [Top]
|  | Controls the browser's client cache policy for the response. |
|---|---|
|  | Contains the content type requested by the client. |
|  | Determines the cache policy of this request. |
|  | The response as send to the server. |

#### HTTP Header Management [Top]
|  | Add a header token and value to the response. |
|---|---|
|  | Remove a header token from the response. |
|  | Remove all headers, or just the headers with a given token from the response. |
|  | Get a header value given its token. |

#### Cookie Management [Top]
|  | Add a cookie. |
|---|---|
|  | Delete a cookie given its name. |
|  | Delete all cookies. |

#### Manipulation [Top]
|  | Write an arbitrary value to the response. |
|---|---|
|  | Write an arbitrary value to the response. |
|  | Write one or more values to the response with CRLF appended. |
|  | Write binary data directly to the response. |
|  | Sends back a file to the client. |
|  | Transfers the execution path to another page or controller. |
|  | Redirects the browser to another URL. |
|  | Discards any pending content. |
|  | Sends the response to the client. |

#### File info

**Include file**

TBD

**Dynamic library**

TBD

---

## HttpResponse:AddCookie()
Add a cookie.

```
:AddCookie() --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:AddHeader()
Add a header token and value to the response.

```
:AddHeader(cToken [,cValue] ) --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:ClientCachePolicy
Controls the browser's client cache policy for the response.
| Attribute: | EXPORTED |
|---|---|
| Data type: | HttpClientCachePolicy |

#### Description
By default, client caching is disabled. The <CXP/> infrastructure sends back to the client a HTTP header with the "Cache-Control private",
cache policy. In addition, for backward compatiblity with HTTP 1.0 "Pragma no-cache" is set. However, in 
some situations, it may be desirable even for a dynamic web application to allow the client to cache content, eg.
for performance reasons. The method ::ClientCachePolicy:Enable([<nSeconds>]) allows to control client-side caching. <nSeconds> defaults to 3600 seconds or 1 day. Calling ::ClientCachePolicy:Disable() disables client caching, and is equivalent to the defaults normally sent in the HTTP header.

---

## HttpResponse:ContentType
Contains the content type requested by the client.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Character |

#### Description
The content type is a piece of information send by the client to tell the server what kind of data is requested 
by the client. By default, the <CXP/> infrastructure uses the content type "text/html". Some well-known content 
types are outlined in the table below. A full list of the content/mime types currently registered 
can be found here: http://www.iana.org/assignments/media-types

| Most used content types |  |
|---|---|
| Content-Type | Description |
| image/jpeg | Jpeg image |
| image/gif | GIF image |
| text/plain | Plain text |
| text/xml | XML/text data |
| application/json | Json-encoded data stream |

---

## HttpResponse:DelCookie()
Delete a cookie given its name.

```
:DelCookie(cName) --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:DelCookies()
Delete all cookies.

```
:DelCookies() --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:DelHeader()
Remove a header token from the response.

```
:DelHeader(cToken) --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:DelHeaders()
Remove all headers, or just the headers with a given token from the response.

```
:DelHeaders([cToken]) --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:GetHeader()
Get a header value given its token.

```
:GetHeader(cToken) --> cValue
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:Redirect()
Redirects the browser to another URL.

```
:Redirect(cUrl) --> self
```

#### Description
The method *:Redirect()* sends a response with status code 302 to the client, which instructs
the browser to retrieve the resource from a different location. *:Redirect()* therefore has 
the drawback of requiring an additional request/reply cycle. However, *:Redirect()* can be used
to redirect to any location, while *:Transfer()* is restricted to another <CXP/> resource or 
MVC path only.

---

## HttpResponse:Reset()
Discards any pending content.

```
:Reset() --> self
```

#### Return
SELF

#### Description
The *:Reset()* method discards any content previously sent using *Write()* or *WriteStr()*. 
By default, all content sent using these methods is collected by the HttpResponse object until 
the *:Send()* method is executed. Using *:Reset()*, this content can be discarded.

Note: Content sent using *WriteFile()* or *WriteBinary()* can not be discarded, as it is sent 
directly to the client for performance reasons.

---

## HttpResponse:Response
The response as send to the server.
| Attribute: | READONLY |
|---|---|
| Data type: | Character (Binary) |

#### Description
The value contained in *:Response* is actually built based on header and other 
information.

---

## HttpResponse:Send()
Sends the response to the client.

```
:Send([cData]) --> self
```

#### Return
SELF

#### Description
Using *:Send()*, the response is sent to the client. If no parameter is given, the response is created 
by first collecting the headers, then the content, and sending both to the client together. If a character
string is specified in *<cData>*, only the specified string is sent to the client. If no value is passed
in *<cData>*, using *:Send()* is equivalent to the following call: ::Send( ::Response )

---

## HttpResponse:ServerCachePolicy
Determines the cache policy of this request.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Object |

#### Description
The *:ServerCachePolicy* member variable determines the policy based on which the <CXP/> infrastructure caches page execution. For more details, see CxpAbstractPage:CachePolicy. 
*:ServerCachePolicy* references an object of a class derived from ICxpPageCachePolicy.

---

## HttpResponse:Transfer()
Transfers the execution path to another page or controller.

```
:Transfer(cLocalUrl) --> self
```

#### Return
TBD

#### Description
TBD

---

## HttpResponse:Write()
Write an arbitrary value to the response.

```
:Write(xVal [,xValN,...]) --> self
```

#### Return
SELF

#### Description
Writes the value in the *<xValue>* parameter to the http response as a character string. No carriage return/linefeed (CRLF) is appended to the string. If a value of a data type other than character is passed in *:<xValue>*, it is first transformed using the function Var2Char(). In addition, normalization of the character string according to HTML rules is done implicitly.

---

## HttpResponse:WriteBinary()
Write binary data directly to the response.

```
:WriteBinary(xData) --> self
```

#### Return
SELF

#### Description
A response created using the *::WriteBinary()* method only consists of the headers plus the binary data 
passed in parameter *<xData>*. No other data is added to the response and no transformation is performed 
by *:WriteBinary()*.

Output generated using *:WriteBinary()* is directly sent to the client, without any intermediate caching 
taking place.

---

## HttpResponse:WriteFile()
Sends back a file to the client.

```
:WriteFile(cFile, [nChunkSize]) --> self
```

#### Return
SELF

#### Description
Using method *::WriteFile()*, any type of file of any size can be send back to the client. The second 
parameter *<nChunksize>* specifies the byte size of the chunks the file is broken into prior to
the transfer. The default chunk size if 10MB.

---

## HttpResponse:WriteRaw()
Write an arbitrary value to the response.

```
:Write(xVal) --> self
```

#### Return
SELF

#### Description
Writes the value in the *<xValue>* parameter to the http response as a character string. No carriage return/linefeed (CRLF) is appended to the string, no normalizatio of character according to HTML rules is done implicit.

---

## HttpResponse:WriteStr()
Write one or more values to the response with CRLF appended.

```
:WriteStr( xVal [,xValN,...] ) --> self
```

#### Return
SELF

#### Description
Composes the values of all input parameters to form a single line of text, which is then written to the http response with with a carriage return/linefeed (CRLF) appended. All values of a data type other than character are first transformed using the function Var2Char(). In addition, normalization of the character string according to HTML rules is done implicitly.

---

## HttpUploadedFile()
Class function of the HttpUploadedFile class.

#### Return
The function HttpUploadedFile() returns the class object of the HttpUploadedFile
class.

#### Description
Instances of the class *HttpUploadedFile* represent files which are uploaded
from within a <CXP/> page. The *HttpUploadedFile* objects are created
automatically by the <CXP/> infrastructure and can be accessed via the 
:Files instance variable of the
*HttpRequest* object.

#### Properties [Top]
|  | Contains the file content. |
|---|---|
|  | Specifies whether the file is stored on disk. |
|  | Contains the error code of the last file operation. |
|  | Contains the full pathname of the file on the web server’s hard drive. |
|  | Contains the filename. |
|  | Specifies the size of the file. |

#### See also
HttpRequest()

#### File info

**Dynamic library**

cxpcore10.dll

---

## HttpUploadedFile:Data
Contains the file content.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("") |

#### Description
The member variable *:Data* contains a character string with the content
of the file.

File content can be accessed directly when reading *:Data*. If 
the file is stored on disk, the file first is automatically opened
and read into memory when *:Data* is accessed for the first time. If an error
occurs when opening or reading the file, the member variable
:LastError contains the error code of
the file operation. For further details on configuring uploaded file management
please refer to the section Global settings in
this documentation.

**Example:**

The following HTML markup implements a file upload from the client to the server.
The upload begins when the submit button is pressed and the <CXP/> page upload.cxp
is invoked to process the data sent by the client. Note that the *method*
attribute of the HTML form element must be set to "post", the * enctype*
attribute must be "multipart/form-data".

```
   <form action="upload.cxp" method="post" enctype="multipart/form-data">
      <input type="file"   name="filedata"   />
      <input type="submit" name="SubmitButton" />
   </form>
```
The following code fragment illustrates processing of the uploaded file in the
<CXP/> page *upload.cxp*. In the example, the file content is stored in a
database:

```
   <%
   IF 0 != ::HttpRequest:Files:NumItems
      oHttpUploadedFile := ::HttpRequest:Files:filedata
      cData := oHttpUploadedFile:Data
      IF oHttpUploadedFile:LastError == 0
         FILESTORE->CONTENT := cData
         ? "<h1>File was stored to database</h1>"
      ELSE
         ? "<h1>Error oHttpUploadedFile:LastError</h1>"
         ? "<b>ErrorMessage:</b>"
         ? "<p>"
         ? DosErrorMessage(oHttpUploadedFile:LastError)
         ? "</p>"
      ENDIF
   ENDIF
   %>
```

---

## HttpUploadedFile:IsOnDisk
Specifies whether the file is stored on disk.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Logical (.F.) |

#### Description
The member variable *:IsOnDisk* specifies whether the file was saved to the web
server’s hard disk during the upload process or if it only exists in memory. If
*:IsOnDisk* is .T. (true), the file is disk-based. ln this case, the
:NameOnDisk member variable contains
the full pathname of the file. If .F. is assigned to*:IsOnDisk*, the file only
exists in memory.

For further details on how to configure uploaded file management, please refer to 
Global in this documentation.

**Example:**

The following example demonstrates an efficient way to receive files where it is
not feasible to hold the file content in memory. Receiving files where the file
size is expected to be more then several Megabyte or Gigabyte is 
an example for such a case.

Assume the configuration file global.config contains the following
XML fragment, which configures <CXP/> to store uploaded files on the web server’s
harddisk:

```
   <HttpManager
      UseUploadFolder="yes"
   />
```
The following code is an excerpt from the <CXP/> page which processes the uploaded
file. Because the file is known to reside on disk, the code just associates the
file’s pathname with a unique id for later retrieval. In this example, this is the
id of the customer (CID) currently selected, which is read from session variable.
This approach prevents the file from being loaded into memory, which is what would
have occurred if the file was accessed via the member variable
:Data. Instead, dedicated code can be written
for processing the file at a later stage, if needed. Successively reading
in chunks of data using the file functions makes it unnecessary to keep the whole
file in memory, for insstance.

```
   < %
   IF 0 != ::HttpRequest:Files:NumItems
      oHttpUploadedFile := ::HttpRequest:Files:filedata
      IF oHttpUploadedFile:IsOnDisk
         ? "<h1>File has been received</h1>"
         FILESTORE->PATHNAME := oHttpUploadedFile:NameOnDisk
         FILESTORE->CUST_ID  := ::Session:CustomerId
      ELSE
         ? "<h1>Error</h1>"
         ? "<p>"
         ? "System configuration is incorrect: files need to be stored on disk!"
         ? "</p>"
      ENDIF
   ENDIF
   %>
```

---

## HttpUploadedFile:LastError
Contains the error code of the last file operation.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Numeric (0) |

#### Description
*:LastError* contains the operating system error code of the last file operation
used during the upload process or while accessing the file content via the member
variable *:Data*. The value in *:LastError* is updated by the system only when
accessing disk-based files. No disk access occurs for files residing in memory.
Consequently, no error status is reported in this case.

Also see the section on the
global configuration file 
and the member variable :IsOnDisk for
more information on uploaded file management and configuration.

---

## HttpUploadedFile:Name
Contains the filename.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("") |

#### Description
*:Name* contains a character string with the name of the file. Note that
*:Name* contains a logical file name which differs from name of the
physical file specified in the member variable *:NameOnDisk*. See the
:NameOnDisk and
:IsOnDisk member variables for further
information.

---

## HttpUploadedFile:NameOnDisk
Contains the full pathname of the file on the web server’s hard drive.
| Attribute: | EXPORTED |
|---|---|
| Data type: | CHARACTER ("") |

#### Description
*:NameOnDisk* contains the fully-qualified path and the name of the file.
Note that the physical name of a disk-based file is guaranteed to be unique
in the folder where the file is uploaded to. Thus *:NameOnDisk* differs
from the logical name accessible via the member variable
:Name.

For memory-based files, *:NameOnDisk* contains the empty string. 
:IsOnDisk can be used to determine
whether the file is stored on disk or in memory.

---

## HttpUploadedFile:Size
Specifies the size of the file.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Numeric (0) |

#### Description
The numerical value in *:Size* specifies the size of the file.