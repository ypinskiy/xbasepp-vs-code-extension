# hrf20

---

## HRF Programmer's Guide
The HTML Reflection Framework (HRF) is an implementation of the Document
Object Model 1.0 (DOM) specification of the W3C (see *http://www.w3c.org*).
The HRF is implemented as an Xbase++ class-model reflecting any HTML
document and its contents. The HRF includes an object generator which can
parse a HTML page and reflect it via a collection of objects. This enables
Xbase++ developers to transparently manipulate HTML documents on the PRG
source code level. Similar to the Parent/Child relationship of Xbase Parts,
the structure of a HTML document is represented as a tree structure of
objects. This is illustrated in the following picture.

The driving force for the development of the HRF is the increasing demand
for creating/modifying HTML documents with dynamic content. Publishing
frequently changing data on-time, for example, requires tables to be
modified in HTML documents, rows/cells in tables must be added/removed
or their content must be changed, etc. This imposes a continuously
increasing complexity for Web site administration which can be eased by
connecting database and Internet technology. The major design goals for
the HRF are therefore:

1.

Present a structured model of the HTML document on the PRG source code level.

2.

As easy to use as possible

3.

As fast in the performance as possible

The advantages of the HTML Reflection Framework are:

1.

It eases the creation of HTML pages in Xbase++ code from scratch.

2.

It may be used by every application which needs to analyze the contents
of a HTML page.

3.

It allows easy manipulation of HTML page contents (example: form elements, tables)

Next topic

---

### HTML file manipulation
This chapter describes HRF usage scenarios for manipulating HTML files,
or documents.

Next topic

---

#### Creating a HTML document from scratch
The task is to create a HTML document from scratch, containing a HTML
tag, a Body and a Paragraph tag along with some text. Let us make a
"HELLO WORLD" document in Xbase++ code:

```
01: // HELLO.PRG
02: #pragma Library( "HrfClass.lib" )
03:
04: PROCEDURE Main
05:   LOCAL oDocument := HTMLDocument():New()
06:   LOCAL oTag      := HTMLHtmlElement():New( oDocument )
07:
08:   oTag := HTMLBodyElement():New( oTag )
09:   oTag := HTMLParagraphElement():New( oTag,,, "Hello World" )
10:
11:   oDocument:saveFile( "Hello.htm" )
12: RETURN
```
The example program HELLO.PRG demonstrates the most important aspects for
successfully using HRF classes, and we discuss it line by line after
having a look at the resulting HTML code:

```
<html>
 <body>
  <p>
   Hello World
  </p>
 </body>
</html>
```
The file "Hello.htm" contains well formatted HTML code including all
opening and closing HTML tags, although no HTML tag is written in the
PRG source code. This is the task of the various HTML..() classes being
part of the HRF: they know the HTML tag they reflect and they know how to
create well formatted HTML code. They even know how to produce perfectly
readable HTML code which is extremely valuable for "debugging" complex
HTML pages. However, let's go into details now:

Line #2

The *#pragma* directive is the best way to ensure that the library
HrfClass.lib will be linked to the executable. This file includes the
HRF classes.

Line #5

A HTMLDocument() object does not reflect a particular HTML tag, it is
responsible for file handling and has methods for loading/saving HTML
files.

Line #6

All HTML documents must start with the opening <html> tag and must end
with the closing </html> tag. This is what the object *oTag* takes care
of. The HTMLHtmlElement() class reflects the <html> tag and this might
give you an idea of the naming convention for HRF classes. Classes reflecting
HTML tags have "HTML" as prefix, followed by the tag name and "Element" at
the end.

Another important aspect is that the object *oDocument* is passed to
the *:new()* method. This way, *oDocument* becomes the parent of
*oTag* and *oTag* is a child of *oDocument*. Just as with Xbase
Parts, *oTag* is stored in the child-list array of *oDocument*, and
that's why we can re-use the variable *oTag* when the next object is
created.

Line #8

The object for the <body> tag is created by passing *oTag* to *:new()*
and assigning the new object to *oTag*, i.e. a new level in the
parent/child hierarchy is created. The object previously referenced
in *oTag* is still available via:

```
   oDocument:childList()[1]
```

```
   oDocument:childList()[1]
```
Line #9

The creation of the Paragraph object demonstrates how an HRF object obtains
knowledge about the content embedded in an opening and closing HTML tag. It
is the fourth parameter of the *:new()* method. Just keep in mind, the
first parameter is always the parent and the 4th is always the content.
This parameter interface for *:new()* is consistently used in all 55
HTML..() classes.

Line #11

The object hierarchy reflecting the HTML document is complete and we can
tell the document object to create the HTML code for us and write it to
a file. All we have to provide in PRG code is the file name, the rest is
done by the method *:saveFile()*.

**Remarks**

The example program demonstrates the recommended usage of HTML..() classes,
there are other possibilities, though. For example, the same result of
HELLO.PRG could be achieved with the following code:

```
PROCEDURE Main
   LOCAL cContent  := "<html><body><p>Hello World></p></body></html>"
   LOCAL oDocument := HTMLDocument():New( ,,, cContent )

   oDocument:saveFile( "Hello.htm" )
RETURN
```
The content of the HTML document is hard coded in a HTML formatted string
and passed to the *:new()* method. This is legal code, but it has no
advantage over the initial implementation since the HTML string is parsed
by the HRF object generator and the same number of HRF objects are
created when *:new()* returns. This coding style may require less
typing, but it leads to the disadvantage that the well-formedness of a HTML
document is left to the programmer and that HTML code is mixed with PRG
code. The latter is something you should avoid, if possible. As a
rule of thumb: leave HTML code in HTML files and PRG code in PRG files.
The HRF connects both.

**Useful links**

HTML tags and HRF classes

HTMLDocument() class reference

Next topic

---

#### Changing the background color of a HTML page
After we have seen how to create a HTML document from scratch, we will
use the created file "Hello.htm" to demonstrate the next technique:
manipulating HTML tag attributes. Instance variables exist for this purpose
in HRF classes and we are going to change the background color of the
HTML page defined in "Hello.htm". This is how it works:

```
01: // HELLO1.PRG
02: #pragma Library( "HrfClass.lib" )
03:
04: PROCEDURE Main
05:    LOCAL oDocument := HTMLDocument():loadFile( "Hello.htm" )
06:
07:    oDocument:body:bgColor := "Yellow"
08:    oDocument:saveFile( "Hello1.htm" )
09: RETURN
```
The HTML document object is created in line #5 by the *:loadFile()*
method. This is one of the most useful methods of the HTMLDocument()
class since it reads an entire HTML file, parses it and creates a tree
structure of HRF objects reflecting the file. All objects are accessible
via the *:childList()* array, but some of the HRF objects are also
referenced in instance variables.

For example, the object reflecting
the <body> tag is accessible via *oDocument:body* (line #7), i.e. the
*:body* instance variable references a HTMLBodyElement object. An
attribute of <body> is "bgColor" which is also the name of an instance
variable of the HTMLBodyElement object. By assigning a
string to *:bgColor* in line #7, we simply change the value of this
tag attribute. As a result, the HTML code stored in "Hello1.htm" (line #8)
looks like this:

```
<html>
 <body bgColor="Yellow">
  <p>
   Hello World
  </p>
 </body>
</html>
```
To change the attribute of a HTML tag is really simple: just assign the
value for the tag to the instance variable reflecting the attribute. That's
all. However, in some rare cases, the DOM standard does not define
all instance variables reflecting all attributes of a HTML tag. If you
encounter such a situation, you can use the following approach:

```
   oDocument:body:setAttribute( "bgColor", "Yellow" )
```
The *:setAttribute()* method is implemented in the "root" class of HRF.
It assigns a value to a HTML attribute and/or adds the attribute if it
does not exist. The name of the "root" class is HRFTag() and it includes
methods which are quite handy in daily programming but may not be defined
in the DOM standard.

**Useful links**

HTML tags and HRF classes

HRFTag() class reference

HTMLDocument() class reference

Next topic

---

#### Changing the URLs of all image files
The occasional requirement to re-structure the directories of a Web site
is a nightmare for Web administrators when HTML files refer to
other documents that are located in other directories. In this case, all
hyper links must be adjusted in HTML files so that all links remain
intact after the directories are changed.

This is the scenario for the task we are going to discuss now, and how it
can be solved using HRF classes. The major problem is: how to change URLs
in HTML files that link to other documents. Assume that all image files
(GIF, JPG) of a Web site are stored in the directory "..\images" and that
there is a need to store GIF and JPG files in two separate directories.

A Web administrator can easily separate GIF and JPG files on the Web server
using a low level "move" on the command line:

```
   move  ..\images\*.gif  ..\GifImages
   move  ..\images\*.jpg  ..\JpgImages
```
This action, however, results in broken links for all HTML documents in
the Web site which refererence an image file in the "..\images" directory.
As a consequence, all HTML documents must be changed to reflect the new
directory structure. Let us see now how this can be accomplished using
HRF classes:

```
01: PROCEDURE Main
02:    LOCAL aFiles  := Directory( "*.htm" )
03:    LOCAL i, imax := Len( aFiles )
04:    LOCAL j, jmax
05:    LOCAL oDocument, aImages, cURL
06:
07:    FOR i:=1 TO imax
08:       oDocument := HTMLDocument():loadFile( aFiles[i,1] )
09:       aImages   := oDocument:images
10:       jmax      := Len( aImages )
11:
12:       FOR j:=1 TO jmax
13:          cURL := Upper( aImages[i]:src )
14:
15:          IF "GIF" $ cURL
16:             cURL := StrTran( cURL, "/IMAGES", "/GifImages" )
17:          ELSE
18:             cURL := StrTran( cURL, "/IMAGES", "/JpgImages" )
19:          ENDIF
20:
21:          aImages[i]:src := cURL
22:       NEXT
23:
24:       oDocument:saveFile( aFiles[i,1] )
25:    NEXT
26: RETURN
```
This program creates an array of HTML files (line #2) and iterates through
this array. Each HTML file is loaded in line #8, and the image files
referenced in the current HTML file are obtained in line #9. The instance
variable *:images* of the HTML document object holds an array which
references in each element a HTMLImageElement() object reflecting the <img>
tag. The URL of an image file is the value of the attribute SRC, and this
is obtained in line #13. The URL is changed in the program by the StrTran()
function (line #16 and #18), and is assigned to *:src* (line #21) before
the HTML file is written back to disk (line #24).

This example program clearly demonstrates the power of HRF classes since
it is possible to update all URLs for image files in any number of HTML files
using only 26 lines of Xbase++ code. The key logic for the program is
provided by a single instance variable of the HTMLDocument class:
*:images*. It contains an array which holds references to all
HTMLImageElement() objects, i.e. this array can be used to modify all
<img> tags contained in a HTML file.

The *:images* instance variable is just one example to demonstrate
that you can access a collection of same HTML tags contained in a HTML file.
There are more instance variables containing arrays of HRF objects.
The complete list is: *:anchors*, *:applets*, *:forms*, *:images*
and *:links*. Each array contains objects of the same HRF class.

**Useful links**

HTMLAnchorElement() class reference

HTMLAppletElement() class reference

HTMLFormElement() class reference

HTMLImageElement() class reference

HTMLLinkElement() class reference

Next topic

---

### HTML tag manipulation
This chapter describes HRF usage scenarios for manipulating HTML tags.

Next topic

---

#### Retrieving individual HTML tags
A common task in HRF usage is to create HTML pages from template files.
Such files contain all HTML tags required for the page design, or the
presentation of content, and can be prepared by a Web designer. The
content is then inserted dynamically into the template. Assume we
want to publish a HTML file displaying the current date (this
could be done with JavaScript, but date is a good example for dynamic
content). What must be done?

The first thing is to prepare a template file in a way that it can be
easily processed by HRF classes, and we use the following template code
for our discussion:

```
<html>
 <body>
  <p id="TODAY">
  $DATE$
  </p>
 </body>
</html>
```
The paragraph tag has the ID attribute set, and it embeds the string
$DATE$. This is the place where we insert the current date, i.e. $DATE$
will be replaced. This means that the content of the paragraph tag does
not matter for the template processing, but it is helpful when the
template is designed with a visual HTML editor. In this case, the
Web designer gets an idea of what will be displayed in the template
file since $DATE$ is visible, while the HTML tags are hidden by the
design tool.

The important part for HRF is the ID attribute because it is used to
retrieve the HTMLParagraphElement() object when the template file
is loaded:

```
01: // TODAY.PRG
02: #pragma Library( "HrfClass.lib" )
03:
04: PROCEDURE Main
05:    LOCAL oDocument := HTMLDocument():loadFile( "$Today.htm" )
06:    LOCAL oTag      := oDocument:getElementByID( "TODAY" )
07:
08:    oTag:childList()[1]:setContent( DtoC( Date() ) )
09:
10:    oDocument:saveFile( "Today.htm" )
11: RETURN
```
The method *:getElementByID()* is used to retrieve a particular
HRF object from the document. It accepts a character string defining the
value of the ID attribute. Note that this string is case sensitive, so
it is a good idea to use consistently upper or lower case writing for
ID values in both, PRG and HTML files.

The textual content of a paragraph tag is stored in a HRF object which
is referenced in the first element of the *:childList()* array (line #8).
It is an object of the HRFText() class. This class reflects text embedded
between an opening and closing HTML tag. By calling the method *:setContent()*
we replace $DATE$ with today's date. The changed HTML template code is then
written into a new file.

The ID attribute is valid in all HTML tags and its value must be unique
in a HTML document. Therefore it can be used to retrieve arbitrary
HRF objects from the document object via *:getElementByID()* when the
value of the attribute is known.

An alternative to ID is the NAME attribute which is valid in all HTML tags
allowing for user input in a Web browser. Such tags must be embedded in a
<form>..</form> tag and can be queried using *:getElementByName()*.
Since the NAME attribute is required to obtain input data when a HTML form
is submitted, the additional inclusion of the ID attribute would be
redundant. However, there is one major difference to the ID attribute:
NAME is unique within a form and may not be unique within a HTML document.
The method *:getElementsByName()* is available in the HTMLDocument()
class to retrieve all tags having the same value in their NAME attribute.

The following code summarizes the methods available for retrieving
individual HRF objects by a symbolic identifier:

```
   // ID= attribute is set
   oTag   := oDocument:getElementByID( cID )

   // NAME= attribute is set
   oTag   := oDocument:getElementByName( cName )

   // Multiple tags have the same NAME= value
   aArray := oDocument:getElementsByName( cName )

   // Find a tag matching ID= or NAME=
   oTag   := oHrfObject:getElement( cString )

   // Find a tag by tag name
   oTag   := oHrfObject:childFromTag( cHtmlTag )
```

**Useful links**

HRFText() class reference

HTMLDocument() class reference

HTMLElement() class reference

Next topic

---

#### Filling a multi-selection listbox
There is a variety of HTML tags that are only valid if they are embedded
in another particuler tag. The <option> tag is an example for this since
it must exist within <select>..</select> and nowhere else, i.e. <option>
is always a child tag of <select>. In such a case, the HRF class reflecting
the parent tag has methods for manipulating child tags directly.

We will discuss this by filling a multi-selection listbox dynamically in
a HTML page and use the template approach as described in the previous
section. This is the HTML template code:

```
<html>
 <body>
  <form>
   <p>Select an option:&nbsp;
    <select name="LISTBOX"></select>
   </p>
  </form>
 </body>
</html>
```
We just fill the days of the week as options into the selection list
because this data is easy to create in PRG code. Note that the MULTIPLE 
attribute is not set in the template, but will be set in the PRG code.

```
01: // LISTBOX.PRG
02: #pragma Library( "HrfClass.lib" )
03:
04: PROCEDURE Main
05:    LOCAL oDocument := HTMLDocument():loadFile( "$Listbox.htm" )
06:    LOCAL oSelect   := oDocument:getElementByName( "LISTBOX" )
07:    LOCAL oOption, n
08:
09:    FOR n:=1 TO 7
10:       oOption := oSelect:add( CDoW(Date()+n), Dow(Date()+n) )
11:       oOption:value := "day" + Ltrim(Str( Dow(Date()+n) ))
12:
13:       IF CDoW( Date()+n ) == CDoW( Date() )
14:          oOption:selected := .T.
15:       ENDIF
16:    NEXT
17:
18:    oSelect:multiple := .T.
19:    oSelect:size     :=  3
20:
21:    oDocument:saveFile( "Listbox.htm" )
22: RETURN
```
The interesting part of this example program is the FOR..NEXT loop which
creates the HTMLOptionElement() objects required to reflect the <option>
tags. The objects are not created via the *:new()* method, but returned
by the *:add()* method in line #10. The HTMLSelectElement() class has
this method which creates the child objects and inserts them at the
position specified with the second parameter.

An additional value for an option is assigned to an option object
in line #11, and today's day is marked as being selected in the list (line #14).
The HTML code resulting from template file processing then looks like this:

```
<html>
 <body>
  <form>
   <p>
    Select an option:&nbsp;
    <select name="LISTBOX" multiple size="3">
     <option value="day1">
      Sunday
     </option>
     <option value="day2">
      Monday
     </option>
     <option value="day3">
      Tuesday
     </option>
     <option value="day4">
      Wednesday
     </option>
     <option value="day5" selected>
      Thursday
     </option>
     <option value="day6">
      Friday
     </option>
     <option value="day7">
      Saturday
     </option>
    </select>
   </p>
  </form>
 </body>
</html>
```
Compared to the template, the output contains quite a lot more HTML code, 
of which the data contribute the smallest part. Most of the additional
code comes from indentation and the <option> tag. This is something you
should be aware of when you create complex HTML pages and publish them
on the Web. Indentation is good to check the HTML output for correctness,
but it also blows up a HTML file in size which slows down the transfer
of the file when it is published.

To keep the file size as small as possible, you can remove all indentation
and line breaks by saving the HTML file in this way:

```
   oDocument:saveFile( "Listbox.htm", 0, "" )
```
The result is a stream of HTML code without superfluous indentation and
line-end markers.

**Useful links**

HTMLSelectElement() class reference

HTMLOptionElement() class reference

HTMLTableElement() class reference

HTMLTableRowElement() class reference

Next topic

---

#### Creating a DBF report in HTML format
One of the biggest advantages of HTML is the fact that this tag language
describes the presentation of a document, or **how** data is to be 
displayed. There are a variety of tools available which accept HTML
formatted files and display their data according to the HTML tags embedding
the textual content. The two common HTML viewers are NetScape and Microsoft's
Internet Explorer, and at least one of them exists on almost any desktop
computer. This leads to an obvious question: Why should you not take
advantage of the capabilities of HTML viewers? For example, whenever you
need to create a report from your databases that needs to be previewed
and printed, you could use the capabilities of an HTML viewer to format
your documents.

The HRF is a connection to HTML. HRF is implemented in Xbase++, and
Xbase++ gives you database access. This means: HRF can be used as the
connector beween data stored in databases and HTML files. The only
question is: **How to transfer data from a database file into a HTML
file?** The answer to this question is subject of the following
discussion.

The example we have choosen requires very little code and demonstrates
the most important aspects: We are going to extract a list of phone
numbers from a customer database and list them in a HTML file ordered
by customer name. This leads to a tabular DBF report having three
columns: Lastname, Firstname and Phone number.

**The HTML template**

According to the discussions in previous sections, we start with the
design of the HTML template file that defines how our report will
be presented. The easiest way to accomplish this is a visual HTML editor
that displays a HTML file WYSIWYG (what you see is what you get). The
display of the HTML template file used in this discussion is shown in the
following image and the HTML code of the template comes next.

***Template file***

```
01: <html>
02:  <style type="text/css">
03:  <!--
04:  tr {font-family:Arial,Helvetica; font-size:10px;}
05:  th {font-family:Arial,Helvetica; font-size:14px;
06:     font-weight:bold; color:#FFFFFF;}
07:  //-->
08:  </style>
09:  <body>
10:   <table width="350" border="0" cellspacing="0" cellpadding="3">
11:    <tr align="left" bgColor="#000000">
12:     <th>Lastname</th>
13:     <th>Firstname</th>
14:     <th>Phone</th>
15:    </tr>
16:    <tr id="DATA" bgColor="#EFEFEF">
17:     <td id="LAST">$LASTNAME$</td>
18:     <td id="FIRST">$FIRSTNAME$</td>
19:     <td id="PHONE">$PHONE$</td>
20:    </tr>
21:   </table>
22:  </body>
23: </html>
```
The HTML template uses the <style> tag to define how individual
HTML tags are displayed (<tr> in line #4 and <th> in line#5). Using
<style> reduces the size of the resulting HTML file, i.e. this approach
reduces the download time of the final HTML document.

The HTML code relevant for data transfer is listed in lines #16 to #19: the
table row receiving data has the ID attibute set, just as each single
cell in the row. The content of the cells in the template is $LASTNAME$,
$FIRSTNAME$ and $PHONE$, and this is what is visible in a visual Web
design tool.

**Template processing**

Let us first see how the output of the PRG code processing the template is
displayed. The data we have used for the following image comes from the
CUSTOMER.DBF file included in the ..\DATA directory of the Xbase++
samples.

***Result of template processing***

This image illustrates what the template processor is doing: it uses the
HTML code of the template file and fills a table with data coming
from a database. The color of each row of data changes, which enhances the
readability of the phone-number list.

The PRG code used to produce the phone list is given below. It starts
with loading the HTML template file and continues with retrieving the
HRF objects required to receive data stored in the CUSTOMER.DBF file:

```
01: // PHONE.PRG
02: #pragma Library( "HrfClass.lib" )
03:
04: PROCEDURE Main
05:    LOCAL oDocument := HTMLDocument():loadFile( "$Phone.htm" )
06:    LOCAL oRow      := oDocument:getElementByID( "DATA" )
07:    LOCAL oTable    := oRow:setParent()
08:    LOCAL cColor1   := "#EFEFEF"
09:    LOCAL cColor2   := "#CDCDCD"
10:    LOCAL nCount    := 0
11:
12:    USE Customer
13:    SET INDEX TO CustName  // -> Upper( LASTNAME + FIRSTNAME )
14:
15:    oRow:destroy()
16:
17:    DO WHILE ! Eof()
18:       oRow:getElement( "LAST"  ):setContent( FIELD->LASTNAME  )
19:       oRow:getElement( "FIRST" ):setContent( FIELD->FIRSTNAME )
20:       oRow:getElement( "PHONE" ):setContent( FIELD->PHONE     )
21:
22:       oRow:bgColor := IIf( ++nCount % 2 == 0, cColor1, cColor2 )
23:       oRow:setParent( oTable )
24:
25:       oRow := oRow:clone()
26:       SKIP
27:    ENDDO
28:
29:    oDocument:saveFile( "Phone.htm", 0, "" )
30: RETURN
```
Line #5

We can recommend from our HRF experience to have a naming convention
for the HTML template file and the HTML output file resulting from the 
template. Our naming convention is: the template file starts with the
"$" sign and the corresponding output file has the same name without
the "$" sign ( "$Phone.htm" versus "Phone.htm" )

Line #6

The HRF object having the value "DATA" set for its ID attribute is the
one which displays $LASTNAME$, $FIRSTNAME$ and $PHONE$ in the template.
This object reflects a table row (<tr> tag).

Line #7

The parent object of a table row reflects the <table> tag. The table
object must be retrieved to specify the parent for new row objects.

Line #8

The variables *cColor1* and *cColor2* contain HTML compliant
strings for the color definition of table rows.

Line #10

The variable *nCount* is used to define alternating colors for
the rows in the resulting HTML table.

Line #15

The *:destroy()* method removes a HRF object from the child-list array
of its parent. This method call makes sure that the table row displaying
$LASTNAME$, $FIRSTNAME$ and $PHONE$ in the template file will not be
included in the resulting HTML file.

Line #18

The method call *:getElement()* retrieves HRF objects reflecting
<td> tags, or single cells in the table. The content of the cells is
replaced with data stored in the database using *:setContent()*

Line #22

The effect of alternating colors for each table row is achieved using
a counter variable, the modulus operator and an IIf() call. One of
two colors is assigned to *:bgColor* which changes the BGCOLOR
attribute of the <tr> tags in the resulting HTML file.

Line #23

Each row object (<tr> tag) must have as parent the table object (<table> tag).

Line #25

The *:clone()* method duplicates a HRF object. This is an efficient way
to create an object having the same attributes and child tags as an
existing HRF object.

Line #29

The HTML file is stored without indentation and line-end markers. This
leads to a minimum file size.

**Conclusions**

We have discussed an efficient way to export data from a DBF
file into a HTML file. The key is the template file which defines the
layout for data presentation. This layout can be canged without affecting
the template processing program as long as the ID attributes remain intact.
The table row receiving data serves as a kind of sub-template within
the HTML file since it is duplicated, or cloned, for each record in the
database and only data is replaced in the cloned row object.

---

## HRF Class Reference
The HRF Class Framework is an Xbase++ implementation 
of the Document Object Model 1.0 (DOM), proposed 
by the W3C consortium. Refer to *http://www.w3c.org* 
to learn all about the DOM standard.

The following list shows HTML tags 
and links to the HRF class reflecting 
a HTML tag.

**Html Tag**

**HRF Class**

*HTML file*

HTMLDocument()

**<a>**

HTMLAnchorElement()

**<abbr>**

HTMLElement()

**<acronym>**

HTMLElement()

**<address>**

HTMLElement()

**<applet>**

HTMLAppletElement()

**<area>**

HTMLAreaElement()

**<b>**

HTMLElement()

**<base>**

HTMLBaseElement()

**<basefont>**

HTMLBaseFontElement()

**<bdo>**

HTMLElement()

**<bgsound>**

HTMLElement()

**<big>**

HTMLElement()

**<blink>**

HTMLElement()

**<blockquote>**

HTMLBlockquoteElement()

**<body>**

HTMLBodyElement()

**<br>**

HTMLBRElement()

**<button>**

HTMLButtonElement()

**<caption>**

HTMLTableCaptionElement()

**<center>**

HTMLElement()

**<cite>**

HTMLElement()

**<code>**

HTMLElement()

**<col>**

HTMLTableColElement()

**<colgroup>**

HTMLTableColElement()

**<dd>**

HTMLElement()

**<del>**

HTMLModElement()

**<dfn>**

HTMLElement()

**<dir>**

HTMLDirectoryElement()

**<div>**

HTMLDivElement()

**<dl>**

HTMLDListElement()

**<dt>**

HTMLElement()

**<em>**

HTMLElement()

**<embed>**

HTMLElement()

**<fieldset>**

HTMLFieldSetElement()

**<font>**

HTMLFontElement()

**<form>**

HTMLFormElement()

**<frame>**

HTMLFrameElement()

**<frameset>**

HTMLFrameSetElement()

**<h1> ... <h6>**

HTMLHeadingElement()

**<head>**

HTMLHeadElement()

**<hr>**

HTMLHRElement()

**<html>**

HTMLHtmlElement()

**<i>**

HTMLElement()

**<iframe>**

HTMLIFrameElement()

**<ilayer>**

HTMLElement()

**<img>**

HTMLImageElement()

**<input>**

HTMLInputElement()

**<ins>**

HTMLModElement()

**<isindex>**

HTMLIsIndexElement()

**<kbd>**

HTMLElement()

**<keygen>**

HTMLElement()

**<label>**

HTMLLabelElement()

**<layer>**

HTMLElement()

**<legend>**

HTMLLegendElement()

**<li>**

HTMLLIElement()

**<link>**

HTMLLinkElement()

**<map>**

HTMLMapElement()

**<marquee>**

HTMLElement()

**<menu>**

HTMLMenuElement()

**<meta>**

HTMLMetaElement()

**<multicol>**

HTMLElement()

**<nobr>**

HTMLElement()

**<noembed>**

HTMLElement()

**<noframes>**

HTMLElement()

**<nolayer>**

HTMLElement()

**<noscript>**

HTMLElement()

**<object>**

HTMLObjectElement()

**<ol>**

HTMLOListElement()

**<optgroup>**

HTMLOptGroupElement()

**<option>**

HTMLOptionElement()

**<p>**

HTMLParagraphElement()

**<param>**

HTMLParamElement()

**<pre>**

HTMLPreElement()

**<q>**

HTMLQuoteELement()

**<s>**

HTMLElement()

**<samp>**

HTMLElement()

**<script>**

HTMLScriptElement()

**<select>**

HTMLSelectElement()

**<small>**

HTMLElement()

**<sound>**

HTMLElement()

**<spacer>**

HTMLElement()

**<span>**

HTMLElement()

**<strike>**

HTMLElement()

**<strong>**

HTMLElement()

**<style>**

HTMLStyleElement()

**<sub>**

HTMLElement()

**<sup>**

HTMLElement()

**<table>**

HTMLTableElement()

**<tbody>**

HTMLTableSectionElement()

**<td>**

HTMLTableCellElement()

**<textarea>**

HTMLTextAreaElement()

**<tfoot>**

HTMLTableSectionElement()

**<th>**

HTMLTableCellElement()

**<thead>**

HTMLTableSectionElement()

**<title>**

HTMLTitleElement()

**<tr>**

HTMLTableRowElement()

**<tt>**

HTMLElement()

**<u>**

HTMLElement()

**<ul>**

HTMLUListElement()

**<var>**

HTMLElement()

**<wbr>**

HTMLElement()

**<xmp>**

HTMLElement()

---

### HRFTag()
**Class function**

```
HRFTag()
```

```
HRFTag()
```
This class is the root class of the HTML Reflection Framework (HRF). All
methods and instance variables of the HrfTag() class are available in
all HTML..() classes.

**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHRFTag
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHRFTag
```
*<oParent>* is the HRF object serving as the parent. *<cHTMLTag>* is
a string containing the name of the HTML tag for which a HRF object is
created. If specified, it must be given without the angled brackets.
*<cHTMAttributes>* is a string containing additional attributes for
the HTML tag. The string must be formatted HTML compliant.
*<cHTMLContent>* is a string containing the content of the HTML tag, i.e.
the text between the opening and closing HTML tag. *<lHasEndTag>* is
a logical value indicationg whether or not the closing HTML tag "</TAG>"
is included when the method *:toHTML()* generates HTML code.

**Class methods**

```
:createObjFromTag( [<oParent>]        , ;
                   [<cHTMLTag>]       , ;
                   [<cHTMLAttributes>], ;
                   [<cHTMLContent>]   , ;
                   [<lHasEndTag>]       ) --> oHTML
```

```
:createObjFromTag( [<oParent>]        , ;
                   [<cHTMLTag>]       , ;
                   [<cHTMLAttributes>], ;
                   [<cHTMLContent>]   , ;
                   [<lHasEndTag>]       ) --> oHTML
```
This method creates an object of the class reflecting a particular HTML
tag. The parameters are the same as for *:new()*.

**Instance variables**

```
:cargo      | any user-defined data
```

```
:cargo      | any user-defined data
```
This instance variable is available for user-defined purposes and can be
assigned values of any data type.

**Methods**

```
:clone( <oParent> ) --> oClone
```

```
:clone( <oParent> ) --> oClone
```
Clones an HRF object and assigns it to a parent object.

```
:destroy() --> self
```

```
:destroy() --> self
```
Remove the object from the parent/child hierarchy.

**Parent/child manipulation**

```
:childFromTag( <cHTMLTag>, [<lRecursive>] ) --> oChild | NIL
```

```
:childFromTag( <cHTMLTag>, [<lRecursive>] ) --> oChild | NIL
```
Accepts a HTML tag as string and retrieves a child object matching this
tag in the child-list. Nested child-lists are searched unless
*<lRecursive>* is set to .F. (false).

```
:childList() --> aChildList
```

```
:childList() --> aChildList
```
Returns a one-dimesional array holding references to child objects.

```
:delChild( <nOrdinal>|<oChild> ) --> oChild
```

```
:delChild( <nOrdinal>|<oChild> ) --> oChild
```
Removes an object from the child-list array. Either the numeric position
in the list or the object to be removed must be specified.

```
:getChild( <nOrdinal> ) --> oChild
```

```
:getChild( <nOrdinal> ) --> oChild
```
Returns the object stored in the child-list array at the numeric
position *<nOrdinal>*.

```
:insChild( <oChild>, [<nInsPos>|<oSibling>] ) --> nOrdinal
```

```
:insChild( <oChild>, [<nInsPos>|<oSibling>] ) --> nOrdinal
```
Adds the object *<oChild>* to the end of the child-list array or inserts
it into the child-list at a given position. The position can be
specified by passing a numeric ordinal *<nInsPos>*, or by passing an
object *<oSibling>* already referenced in the child-list.

```
:isChild( <oChild> ) --> lIsChild
```

```
:isChild( <oChild> ) --> lIsChild
```
Returns .T. (true) if the passed object *<oChild>* is referenced in the
child-list array.

```
:nextSibling() --> oSibling | NIL
```

```
:nextSibling() --> oSibling | NIL
```
Returns the next sibling of Self. It is the object referenced in the
child-list of Self's parent, which is located in the next array
element where Self is stored.

```
:previousSibling() --> oSibling | NIL
```

```
:previousSibling() --> oSibling | NIL
```
Returns the previous sibling of Self. It is the object referenced in the
child-list of Self's parent, which is located in the previous array
element where Self is stored.

```
:replaceChild( <oNewChild>, <nOrdinal>|<oChild> ) --> oOldChild | NIL
```

```
:replaceChild( <oNewChild>, <nOrdinal>|<oChild> ) --> oOldChild | NIL
```
Replaces an object referenced in the child-list array with a new object
*<oNewChild>*. The position in the child-list can be specified as
numeric ordinal *<nOrdinal>* or by passing the object *<oChild>* to
be replaced.

```
:setParent( [<oNewParent>] ) --> oOldParent
```

```
:setParent( [<oNewParent>] ) --> oOldParent
```
Retrieves or optionally assigns the parent object. If a new parent
*<oNewParent>* is passed, Self is removed from the child-list of the
current parent and transferred to the child-list of the new parent.

**HTML code manipulation**

```
:getAttribute( <cAttribute> ) --> cValue
```

```
:getAttribute( <cAttribute> ) --> cValue
```
Retrieves the value of an attribute of a HTML tag. If the attribute
is not set or has no value, a null string ("") is returned.

```
:getContent() --> cHtmlCode
```

```
:getContent() --> cHtmlCode
```
Returns a HTML formatted character string representing the contents of the
objects referenced in the child-list array.

```
:getFlag( <cAttribute> ) --> lExists
```

```
:getFlag( <cAttribute> ) --> lExists
```
Returns .T. (true) if an attribute having no value exists in a HTML
tag.

```
:removeAttribute( <cAttribute> ) --> lSuccess
```

```
:removeAttribute( <cAttribute> ) --> lSuccess
```
Returns .T. (true) if the specified attribute is removed from a HTML tag.

```
:setAttribute( <cAttribute>, <cValue>, <ConvMode> ) --> lSuccess
```

```
:setAttribute( <cAttribute>, <cValue>, <ConvMode> ) --> lSuccess
```
Returns .T. (true) if the value *<cValue>* is assigned to the HTML
attribute *<cAttribute>*.

<Value> will be converted according parameter <ConvMode>.
Possible values are defined in hrf.ch:

| Conversion modes |  |
|---|---|
| #define constant | Description |
| *) Default |  |
| CONVERT_SYSTEM *) | Assume input string encoded according system settings. |
| CONVERT_OEM | Assume input string OEM encoded. |
| CONVERT_ANSI | Assume input string ANSI encoded. |
| CONVERT_NOT | Do not convert. |

```
:setContent( <cHtmlCode> ) --> lSuccess
```

```
:setContent( <cHtmlCode> ) --> lSuccess
```
Accepts a HTML formatted character string and builds from it a new
child-list array. The new objects in the array reflect the HTML tags
contained in *<cHtmlCode>*. Objects referenced in the previous
child-list array are discarded.

```
:setFlag( <cAttribute> ) --> lSuccess
```

```
:setFlag( <cAttribute> ) --> lSuccess
```
Returns .T. (true) if the attribute *<cAttribute>* having no value is
set for a HTML tag.

```
:toHTML( [<nIndent>], [<cLineBreak>] ) --> cHtmlCode
```

```
:toHTML( [<nIndent>], [<cLineBreak>] ) --> cHtmlCode
```
Returns a character string containing the HTML code reflected by the object
**and** its child objects. The HTML code is formatted according to the passed
parameters. *<nIndent>* is a numeric value specifying the number of spaces
to be used as indentation for each nested level of child-list arrays
(defaults to 1 space per level), and *<cLineBreak>* defines the
character(s) to be used as line end markers (defaults to Chr(13)+Chr(10)).

---

### HRFText()
**Super class**

HRFTag()

**Class function**

```
HRFText()
```

```
HRFText()
```
This class reflects textual content embedded in an opening and closing
HTML tag.

**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHRFText
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHRFText
```
**Instance variables**

```
:ID      | Character
```

```
:ID      | Character
```

---

### HRFUnknown()
**Super class**

HTMLElement()

**Class function**

```
HRFUnknown()
```

```
HRFUnknown()
```
This class reflects all tags unknown in the HTML Reflection Framework.

**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHRFUnknown
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHRFUnknown
```

---

### HTMLAnchorElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLAnchorElement()
```

```
HTMLAnchorElement()
```
**Reflected HTML tag**

```
<a>  </a>
```

```
<a>  </a>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAnchorElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAnchorElement
```
**Instance variables reflecting tag attributes**

```
:accessKey     | Character
:charset       | Character
:coords        | Character
:href          | Character
:hreflang      | Character
:name          | Character
:rel           | Character
:rev           | Character
:shape         | Character
:tabIndex      | Numeric
:target        | Character
:type          | Character
```

```
:accessKey     | Character
:charset       | Character
:coords        | Character
:href          | Character
:hreflang      | Character
:name          | Character
:rel           | Character
:rev           | Character
:shape         | Character
:tabIndex      | Numeric
:target        | Character
:type          | Character
```

---

### HTMLAppletElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLAppletElement()
```

```
HTMLAppletElement()
```
**Reflected HTML tag**

```
<applet>  </applet>
```

```
<applet>  </applet>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAppletElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAppletElement
```
**Instance variables reflecting tag attributes**

```
:align        | Character
:alt          | Character
:archive      | Character
:code         | Character
:codeBase     | Character
:height       | Character
:hspace       | Character
:name         | Character
:object       | Character
:vspace       | Character
:width        | Character
```

```
:align        | Character
:alt          | Character
:archive      | Character
:code         | Character
:codeBase     | Character
:height       | Character
:hspace       | Character
:name         | Character
:object       | Character
:vspace       | Character
:width        | Character
```

---

### HTMLAreaElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLAreaElement()
```

```
HTMLAreaElement()
```
**Reflected HTML tag**

```
<area>  </area>
```

```
<area>  </area>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAreaElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLAreaElement
```
**Instance variables reflecting tag attributes**

```
:accessKey     | Character
:alt           | Character
:coords        | Character
:href          | Character
:noHref        | Logical
:shape         | Character
:tabIndex      | Numeric
:target        | Character
```

```
:accessKey     | Character
:alt           | Character
:coords        | Character
:href          | Character
:noHref        | Logical
:shape         | Character
:tabIndex      | Numeric
:target        | Character
```

---

### HTMLBaseElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLBaseElement()
```

```
HTMLBaseElement()
```
**Reflected HTML tag**

```
<base>  </base>
```

```
<base>  </base>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBaseElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBaseElement
```
**Instance variables reflecting tag attributes**

```
:href       | Character
:target     | Character
```

```
:href       | Character
:target     | Character
```

---

### HTMLBaseFontElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLBaseFontElement()
```

```
HTMLBaseFontElement()
```
**Reflected HTML tag**

```
<basefont>  </basefont>
```

```
<basefont>  </basefont>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBaseFontElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBaseFontElement
```
**Instance variables reflecting tag attributes**

```
:color     | Character
:face      | Character
:size      | Character
```

```
:color     | Character
:face      | Character
:size      | Character
```

---

### HTMLBlockquoteElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLBlockquoteElement()
```

```
HTMLBlockquoteElement()
```
**Reflected HTML tag**

```
<blockquote>  </blockquote>
```

```
<blockquote>  </blockquote>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBlockquoteElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBlockquoteElement
```
**Instance variables reflecting tag attributes**

```
:cite     | Character
```

```
:cite     | Character
```

---

### HTMLBodyElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLBodyElement()
```

```
HTMLBodyElement()
```
**Reflected HTML tag**

```
<body>  </body>
```

```
<body>  </body>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBodyElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBodyElement
```
**Instance variables reflecting tag attributes**

```
:aLink          | Character
:background     | Character
:bgColor        | Character
:link           | Character
:text           | Character
:vLink          | Character
```

```
:aLink          | Character
:background     | Character
:bgColor        | Character
:link           | Character
:text           | Character
:vLink          | Character
```

---

### HTMLBRElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLBRElement()
```

```
HTMLBRElement()
```
**Reflected HTML tag**

```
<br>
```

```
<br>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBRElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLBRElement
```
**Instance variables reflecting tag attributes**

```
:clear     | Character
```

```
:clear     | Character
```

---

### HTMLButtonElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLButtonElement()
```

```
HTMLButtonElement()
```
**Reflected HTML tag**

```
<button>  </button>
```

```
<button>  </button>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLButtonElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLButtonElement
```
**Instance variables reflecting tag attributes**

```
:accessKey     | Character
:disabled      | Logical
:form          | oHTMLFormElement   READONLY
:name          | Character
:tabIndex      | Numeric
:type          | Character          READONLY
:value         | Character
```

```
:accessKey     | Character
:disabled      | Logical
:form          | oHTMLFormElement   READONLY
:name          | Character
:tabIndex      | Numeric
:type          | Character          READONLY
:value         | Character
```

---

### HTMLDirectoryElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLDirectoryElement()
```

```
HTMLDirectoryElement()
```
**Reflected HTML tag**

```
<dir>  </dir>
```

```
<dir>  </dir>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDirectoryElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDirectoryElement
```
**Instance variables reflecting tag attributes**

```
:compact     | Logical
```

```
:compact     | Logical
```

---

### HTMLDivElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLDivElement()
```

```
HTMLDivElement()
```
**Reflected HTML tag**

```
<div>  </div>
```

```
<div>  </div>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDivElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDivElement
```
**Instance variables reflecting tag attributes**

```
:align     | Character
```

```
:align     | Character
```

---

### HTMLDListElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLDListElement()
```

```
HTMLDListElement()
```
**Reflected HTML tag**

```
<dl>  </dl>
```

```
<dl>  </dl>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDListElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDListElement
```
**Instance variables reflecting tag attributes**

```
:compact     | Logical
```

```
:compact     | Logical
```

---

### HTMLDocument()
**Super class**

HRFTag()

**Class function**

```
HTMLDocument()
```

```
HTMLDocument()
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDocument
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLDocument
```
**Class methods**

```
:loadFile( <cHTMLFileName> ) --> oHTMLDocument | NIL
```

```
:loadFile( <cHTMLFileName> ) --> oHTMLDocument | NIL
```
Reads a HTML file from disk and returns a HTMLDocument object reflecting
the file. The object contains other HRF objects in its *:childList()*
array reflecting the HTML tags in the HTML file.

**Instance variables reflecting tag attributes**

```
:anchors      | Array          READONLY
:applets      | Array          READONLY
:body         | oHTMLElement
:cookie       | Character
:domain       | Character      READONLY
:forms        | Array          READONLY
:images       | Array          READONLY
:links        | Array          READONLY
:referrer     | Character      READONLY
:title        | Character
:URL          | Character      READONLY
```

```
:anchors      | Array          READONLY
:applets      | Array          READONLY
:body         | oHTMLElement
:cookie       | Character
:domain       | Character      READONLY
:forms        | Array          READONLY
:images       | Array          READONLY
:links        | Array          READONLY
:referrer     | Character      READONLY
:title        | Character
:URL          | Character      READONLY
```
**Methods**

```
:getElement( <cID>|<cName> ) --> oHTML | NIL
```

```
:getElement( <cID>|<cName> ) --> oHTML | NIL
```
The method accepts a string and scans the child-lists recursively for a
child object with a matching "ID=" or "NAME=" attribute value. Either NIL
or the first found object is returned.

```
:getElementById( <cID> ) --> oHTML | NIL
```

```
:getElementById( <cID> ) --> oHTML | NIL
```
The method accepts a string and scans the child-lists recursively for a
child object with a matching "ID=" attribute value. Either NIL
or the first found object is returned.

```
:getElementByName( <cName> ) --> oHTML | NIL
```

```
:getElementByName( <cName> ) --> oHTML | NIL
```
The method accepts a string and scans the child-lists recursively for a
child object with a matching "NAME=" attribute value. Either NIL
or the found object is returned.

```
:getElementsByClassName( <cClass> ) --> aArray
```

```
:getElementsByClassName( <cClass> ) --> aArray
```
The method accepts a string and scans the child-lists recursively for all
child objects with a matching value in the "CLASS=" attribute. All found objects
are referenced in the array returned.

```
:getElementsByName( <cName> ) --> aArray
```

```
:getElementsByName( <cName> ) --> aArray
```
The method accepts a string and scans the child-lists recursively for all
child objects with a matching "NAME=" attribute value. All found objects
are referenced in the array returned.

```
:saveFile( <cHTMLFileName>, [<nIndent>], [<cLineBreak>] ) --> lSuccess
```

```
:saveFile( <cHTMLFileName>, [<nIndent>], [<cLineBreak>] ) --> lSuccess
```
Stores the HTML code reflected by the object **and** its child objects in
the file *<cHTMLFileName>*. The HTML code is formatted according to
the passed parameters. *<nIndent>* is a numeric value specifying the
number of spaces to be used as indentation for each nested level of
child-list arrays (defaults to 1 space per level), and *<cLineBreak>*
defines the character(s) to be used as line-end markers
(defaults to Chr(13)+Chr(10)).

---

### HTMLElement()
**Super class**

HRFTag()

**Class function**

```
HTMLElement()
```

```
HTMLElement()
```
**Reflected HTML tags**

```
<abbr>      </abbr>
<acronym>   </acronym>
<address>   </address>
<b>         </b>
<bdo>       </bdo>
<bgsound>   </bgsound>
<big>       </big>
<blink>     </blink>
<center>    </center>
<cite>      </cite>
<code>      </code>
<dd>        </dd>
<dfn>       </dfn>
<dt>        </dt>
<em>        </em>
<embed>     </embed>
<i>         </i>
<ilayer>    </ilayer>
<kbd>       </kbd>
<keygen>    </keygen>
<layer>     </layer>
<marquee>   </marquee>
<multicol>  </multicol>
<nobr>      </nobr>
<noembed>   </noembed>
<noframes>  </noframes>
<nolayer>   </nolayer>
<noscript>  </noscript>
<s>         </s>
<samp>      </samp>
<small>     </small>
<sound>     </sound>
<spacer>    </spacer>
<span>      </span>
<strike>    </strike>
<strong>    </strong>
<sub>       </sub>
<sup>       </sup>
<tt>        </tt>
<u>         </u>
<var>       </var>
<wbr>       </wbr>
<xmp>       </xmp>
```

```
<abbr>      </abbr>
<acronym>   </acronym>
<address>   </address>
<b>         </b>
<bdo>       </bdo>
<bgsound>   </bgsound>
<big>       </big>
<blink>     </blink>
<center>    </center>
<cite>      </cite>
<code>      </code>
<dd>        </dd>
<dfn>       </dfn>
<dt>        </dt>
<em>        </em>
<embed>     </embed>
<i>         </i>
<ilayer>    </ilayer>
<kbd>       </kbd>
<keygen>    </keygen>
<layer>     </layer>
<marquee>   </marquee>
<multicol>  </multicol>
<nobr>      </nobr>
<noembed>   </noembed>
<noframes>  </noframes>
<nolayer>   </nolayer>
<noscript>  </noscript>
<s>         </s>
<samp>      </samp>
<small>     </small>
<sound>     </sound>
<spacer>    </spacer>
<span>      </span>
<strike>    </strike>
<strong>    </strong>
<sub>       </sub>
<sup>       </sup>
<tt>        </tt>
<u>         </u>
<var>       </var>
<wbr>       </wbr>
<xmp>       </xmp>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLElement
```
**Instance variables reflecting tag attributes**

```
:_className     | Character
:dir            | Character
:id             | Character
:lang           | Character
:title          | Character
```

```
:_className     | Character
:dir            | Character
:id             | Character
:lang           | Character
:title          | Character
```
**Methods**

```
:getElement( <cID>|<cName> ) --> oHTML | NIL
```

```
:getElement( <cID>|<cName> ) --> oHTML | NIL
```
The method accepts a string and scans the child-lists recursively for a
child object with a matching "ID=" or "NAME=" attribute value. Either NIL
or the first found object is returned.

---

### HTMLFieldSetElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLFieldSetElement()
```

```
HTMLFieldSetElement()
```
**Reflected HTML tag**

```
<fieldset>  </fieldset>
```

```
<fieldset>  </fieldset>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFieldSetElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFieldSetElement
```
**Instance variables reflecting tag attributes**

```
:form     | oHTMLFormElement   READONLY
```

```
:form     | oHTMLFormElement   READONLY
```

---

### HTMLFontElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLFontElement()
```

```
HTMLFontElement()
```
**Reflected HTML tag**

```
<font>  </font>
```

```
<font>  </font>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFontElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFontElement
```
**Instance variables reflecting tag attributes**

```
:color     | Character
:face      | Character
:size      | Character
```

```
:color     | Character
:face      | Character
:size      | Character
```

---

### HTMLFormElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLFormElement()
```

```
HTMLFormElement()
```
**Reflected HTML tag**

```
<form>  </form>
```

```
<form>  </form>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFormElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFormElement
```
**Instance variables reflecting tag attributes**

```
:acceptCharset     | Character
:action            | Character
:elements          | Array       READONLY
:enctype           | Character
:length            | Numeric     READONLY
:_method           | Character
:name              | Character
:target            | Character
```

```
:acceptCharset     | Character
:action            | Character
:elements          | Array       READONLY
:enctype           | Character
:length            | Numeric     READONLY
:_method           | Character
:name              | Character
:target            | Character
```

---

### HTMLFrameElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLFrameElement()
```

```
HTMLFrameElement()
```
**Reflected HTML tag**

```
<frame>  </frame>
```

```
<frame>  </frame>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFrameElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFrameElement
```
**Instance variables reflecting tag attributes**

```
:frameBorder      | Character
:longDesc         | Character
:marginHeight     | Character
:marginWidth      | Character
:name             | Character
:noResize         | Logical
:scrolling        | Character
:src              | Character
```

```
:frameBorder      | Character
:longDesc         | Character
:marginHeight     | Character
:marginWidth      | Character
:name             | Character
:noResize         | Logical
:scrolling        | Character
:src              | Character
```

---

### HTMLFrameSetElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLFrameSetElement()
```

```
HTMLFrameSetElement()
```
**Reflected HTML tag**

```
<frameset>  </frameset>
```

```
<frameset>  </frameset>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFrameSetElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLFrameSetElement
```
**Instance variables reflecting tag attributes**

```
:cols     | Character
:rows     | Character
```

```
:cols     | Character
:rows     | Character
```

---

### HTMLHeadElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLHeadElement()
```

```
HTMLHeadElement()
```
**Reflected HTML tag**

```
<head>  </head>
```

```
<head>  </head>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHeadElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHeadElement
```
**Instance variables reflecting tag attributes**

```
:profile     | Character
```

```
:profile     | Character
```

---

### HTMLHeadingElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLHeadingElement()
```

```
HTMLHeadingElement()
```
**Reflected HTML tag**

```
<h1> ... <h6>  </h1> ...  </h6>
```

```
<h1> ... <h6>  </h1> ...  </h6>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHeadingElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHeadingElement
```
**Instance variables reflecting tag attributes**

```
:align     | Character
```

```
:align     | Character
```

---

### HTMLHRElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLHRElement()
```

```
HTMLHRElement()
```
**Reflected HTML tag**

```
<hr>
```

```
<hr>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHRElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHRElement
```
**Instance variables reflecting tag attributes**

```
:align       | Character
:noShade     | Logical
:size        | Character
:width       | Character
```

```
:align       | Character
:noShade     | Logical
:size        | Character
:width       | Character
```

---

### HTMLHtmlElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLHtmlElement()
```

```
HTMLHtmlElement()
```
**Reflected HTML tag**

```
<html>  </html>
```

```
<html>  </html>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHtmlElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLHtmlElement
```
**Instance variables reflecting tag attributes**

```
:version     | Character
```

```
:version     | Character
```

---

### HTMLIFrameElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLIFrameElement()
```

```
HTMLIFrameElement()
```
**Reflected HTML tag**

```
<iframe>  </iframe>
```

```
<iframe>  </iframe>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLIFrameElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLIFrameElement
```
**Instance variables reflecting tag attributes**

```
:align            | Character
:frameBorder      | Character
:height           | Character
:longDesc         | Character
:marginHeight     | Character
:marginWidth      | Character
:name             | Character
:scrolling        | Character
:src              | Character
:width            | Character
```

```
:align            | Character
:frameBorder      | Character
:height           | Character
:longDesc         | Character
:marginHeight     | Character
:marginWidth      | Character
:name             | Character
:scrolling        | Character
:src              | Character
:width            | Character
```

---

### HTMLImageElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLImageElement()
```

```
HTMLImageElement()
```
**Reflected HTML tag**

```
<img>
```

```
<img>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLImageElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLImageElement
```
**Instance variables reflecting tag attributes**

```
:align        | Character
:alt          | Character
:border       | Character
:height       | Character
:hspace       | Character
:isMap        | Logical
:longDesc     | Character
:lowSrc       | Character
:name         | Character
:src          | Character
:useMap       | Character
:vspace       | Character
:width        | Character
```

```
:align        | Character
:alt          | Character
:border       | Character
:height       | Character
:hspace       | Character
:isMap        | Logical
:longDesc     | Character
:lowSrc       | Character
:name         | Character
:src          | Character
:useMap       | Character
:vspace       | Character
:width        | Character
```

---

### HTMLInputElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLInputElement()
```

```
HTMLInputElement()
```
**Reflected HTML tag**

```
<input>
```

```
<input>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLInputElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLInputElement
```
**Instance variables reflecting tag attributes**

```
:accept             | Character
:accessKey          | Character
:align              | Character
:alt                | Character
:checked            | Logical
:defaultChecked     | Logical
:defaultValue       | Character
:disabled           | Logical
:form               | oHTMLFormElement   READONLY
:maxLength          | Numeric
:name               | Character
:_readOnly          | Logical
:size               | Character
:src                | Character
:tabIndex           | Numeric
:type               | Character          READONLY
:useMap             | Character
:value              | Character
```

```
:accept             | Character
:accessKey          | Character
:align              | Character
:alt                | Character
:checked            | Logical
:defaultChecked     | Logical
:defaultValue       | Character
:disabled           | Logical
:form               | oHTMLFormElement   READONLY
:maxLength          | Numeric
:name               | Character
:_readOnly          | Logical
:size               | Character
:src                | Character
:tabIndex           | Numeric
:type               | Character          READONLY
:useMap             | Character
:value              | Character
```

---

### HTMLIsIndexElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLIsIndexElement()
```

```
HTMLIsIndexElement()
```
**Reflected HTML tag**

```
<isindex>  </isindex>
```

```
<isindex>  </isindex>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLIsIndexElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLIsIndexElement
```
**Instance variables reflecting tag attributes**

```
:form       | oHTMLFormElement   READONLY
:prompt     | Character
```

```
:form       | oHTMLFormElement   READONLY
:prompt     | Character
```

---

### HTMLLabelElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLLabelElement()
```

```
HTMLLabelElement()
```
**Reflected HTML tag**

```
<label>  </label>
```

```
<label>  </label>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLabelElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLabelElement
```
**Instance variables reflecting tag attributes**

```
:accessKey     | Character
:form          | oHTMLFormElement   READONLY
:htmlFor       | Character
```

```
:accessKey     | Character
:form          | oHTMLFormElement   READONLY
:htmlFor       | Character
```

---

### HTMLLegendElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLLegendElement()
```

```
HTMLLegendElement()
```
**Reflected HTML tag**

```
<legend>  </legend>
```

```
<legend>  </legend>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLegendElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLegendElement
```
**Instance variables reflecting tag attributes**

```
:accessKey     | Character
:align         | Character
:form          | oHTMLFormElement   READONLY
```

```
:accessKey     | Character
:align         | Character
:form          | oHTMLFormElement   READONLY
```

---

### HTMLLIElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLLIElement()
```

```
HTMLLIElement()
```
**Reflected HTML tag**

```
<li>  </li>
```

```
<li>  </li>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLIElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLIElement
```
**Instance variables reflecting tag attributes**

```
:type      | Character
:value     | Numeric
```

```
:type      | Character
:value     | Numeric
```

---

### HTMLLinkElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLLinkElement()
```

```
HTMLLinkElement()
```
**Reflected HTML tag**

```
<link>  </link>
```

```
<link>  </link>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLinkElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLLinkElement
```
**Instance variables reflecting tag attributes**

```
:charset      | Character
:disabled     | Logical
:href         | Character
:hreflang     | Character
:media        | Character
:rel          | Character
:rev          | Character
:target       | Character
:type         | Character
```

```
:charset      | Character
:disabled     | Logical
:href         | Character
:hreflang     | Character
:media        | Character
:rel          | Character
:rev          | Character
:target       | Character
:type         | Character
```

---

### HTMLMapElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLMapElement()
```

```
HTMLMapElement()
```
**Reflected HTML tag**

```
<map>  </map>
```

```
<map>  </map>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMapElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMapElement
```
**Instance variables reflecting tag attributes**

```
:areas     | Array       READONLY
:name      | Character
```

```
:areas     | Array       READONLY
:name      | Character
```

---

### HTMLMenuElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLMenuElement()
```

```
HTMLMenuElement()
```
**Reflected HTML tag**

```
<menu>  </menu>
```

```
<menu>  </menu>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMenuElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMenuElement
```
**Instance variables reflecting tag attributes**

```
:compact     | Logical
```

```
:compact     | Logical
```

---

### HTMLMetaElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLMetaElement()
```

```
HTMLMetaElement()
```
**Reflected HTML tag**

```
<meta>
```

```
<meta>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMetaElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLMetaElement
```
**Instance variables reflecting tag attributes**

```
:content       | Character
:httpEquiv     | Character
:name          | Character
:scheme        | Character
```

```
:content       | Character
:httpEquiv     | Character
:name          | Character
:scheme        | Character
```

---

### HTMLModElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLModElement()
```

```
HTMLModElement()
```
**Reflected HTML tags**

```
<del>  </del>
<ins>  </ins>
```

```
<del>  </del>
<ins>  </ins>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLModElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLModElement
```
**Instance variables reflecting tag attributes**

```
:cite         | Character
:dateTime     | Character
```

```
:cite         | Character
:dateTime     | Character
```

---

### HTMLObjectElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLObjectElement()
```

```
HTMLObjectElement()
```
**Reflected HTML tag**

```
<object>  </object>
```

```
<object>  </object>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLObjectElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLObjectElement
```
**Instance variables reflecting tag attributes**

```
:align        | Character
:archive      | Character
:border       | Character
:code         | Character
:codeBase     | Character
:codeType     | Character
:data         | Character
:_declare     | Logical
:form         | oHTMLFormElement   READONLY
:height       | Character
:hspace       | Character
:name         | Character
:standby      | Character
:tabIndex     | Numeric
:type         | Character
:useMap       | Character
:vspace       | Character
:width        | Character
```

```
:align        | Character
:archive      | Character
:border       | Character
:code         | Character
:codeBase     | Character
:codeType     | Character
:data         | Character
:_declare     | Logical
:form         | oHTMLFormElement   READONLY
:height       | Character
:hspace       | Character
:name         | Character
:standby      | Character
:tabIndex     | Numeric
:type         | Character
:useMap       | Character
:vspace       | Character
:width        | Character
```

---

### HTMLOListElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLOListElement()
```

```
HTMLOListElement()
```
**Reflected HTML tag**

```
<ol>  </ol>
```

```
<ol>  </ol>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLOListElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLOListElement
```
**Instance variables reflecting tag attributes**

```
:compact     | Logical
:start       | Numeric
:type        | Character
```

```
:compact     | Logical
:start       | Numeric
:type        | Character
```

---

### HTMLOptGroupElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLOptGroupElement()
```

```
HTMLOptGroupElement()
```
**Reflected HTML tag**

```
<optgroup>  </optgroup>
```

```
<optgroup>  </optgroup>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLOptGroupElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLOptGroupElement
```
**Instance variables reflecting tag attributes**

```
:disabled     | Logical
:label        | Character
```

```
:disabled     | Logical
:label        | Character
```

---

### HTMLOptionElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLOptionElement()
```

```
HTMLOptionElement()
```
**Reflected HTML tag**

```
<option>  </option>
```

```
<option>  </option>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLOptionElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLOptionElement
```
**Instance variables reflecting tag attributes**

```
:defaultSelected     | Logical
:disabled            | Logical
:form                | oHTMLFormElement   READONLY
:index               | Numeric
:label               | Character
:selected            | Logical            READONLY
:text                | Character          READONLY
:value               | Character
```

```
:defaultSelected     | Logical
:disabled            | Logical
:form                | oHTMLFormElement   READONLY
:index               | Numeric
:label               | Character
:selected            | Logical            READONLY
:text                | Character          READONLY
:value               | Character
```

---

### HTMLParagraphElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLParagraphElement()
```

```
HTMLParagraphElement()
```
**Reflected HTML tag**

```
<p>  </p>
```

```
<p>  </p>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLParagraphElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLParagraphElement
```
**Instance variables reflecting tag attributes**

```
:align     | Character
```

```
:align     | Character
```

---

### HTMLParamElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLParamElement()
```

```
HTMLParamElement()
```
**Reflected HTML tag**

```
<param>  </param>
```

```
<param>  </param>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLParamElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLParamElement
```
**Instance variables reflecting tag attributes**

```
:name          | Character
:type          | Character
:value         | Character
:valueType     | Character
```

```
:name          | Character
:type          | Character
:value         | Character
:valueType     | Character
```

---

### HTMLPreElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLPreElement()
```

```
HTMLPreElement()
```
**Reflected HTML tag**

```
<pre>  </pre>
```

```
<pre>  </pre>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLPreElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLPreElement
```
**Instance variables reflecting tag attributes**

```
:width     | Numeric
```

```
:width     | Numeric
```

---

### HTMLQuoteElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLQuoteElement()
```

```
HTMLQuoteElement()
```
**Reflected HTML tag**

```
<q>  </q>
```

```
<q>  </q>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLQuoteElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLQuoteElement
```
**Instance variables reflecting tag attributes**

```
:cite     | Character
```

```
:cite     | Character
```

---

### HTMLScriptElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLScriptElement()
```

```
HTMLScriptElement()
```
**Reflected HTML tag**

```
<script>  </script>
```

```
<script>  </script>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLScriptElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLScriptElement
```
**Instance variables reflecting tag attributes**

```
:charset     | Character
:defer       | Logical
:event       | Character
:htmlFor     | Character
:src         | Character
:text        | Character
:type        | Character
```

```
:charset     | Character
:defer       | Logical
:event       | Character
:htmlFor     | Character
:src         | Character
:text        | Character
:type        | Character
```

---

### HTMLSelectElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLSelectElement()
```

```
HTMLSelectElement()
```
**Reflected HTML tag**

```
<select>  </select>
```

```
<select>  </select>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLSelectElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLSelectElement
```
**Instance variables reflecting tag attributes**

```
:disabled          | Logical
:form              | oHTMLFormElement   READONLY
:length            | Numeric            READONLY
:multiple          | Logical
:name              | Character
:options           | Array              READONLY
:selectedIndex     | Numeric
:size              | Numeric
:tabIndex          | Numeric
:type              | Character          READONLY
:value             | Character
```

```
:disabled          | Logical
:form              | oHTMLFormElement   READONLY
:length            | Numeric            READONLY
:multiple          | Logical
:name              | Character
:options           | Array              READONLY
:selectedIndex     | Numeric
:size              | Numeric
:tabIndex          | Numeric
:type              | Character          READONLY
:value             | Character
```
**Methods**

```
:add( [<oHTMLOptionElement>], [<noInsertPos>] ) --> oHTMLOptionElement
```

```
:add( [<oHTMLOptionElement>], [<noInsertPos>] ) --> oHTMLOptionElement
```
Inserts a HTMLOptionElement in the *:options* array. If no parameter
is passed, a new HTMLOptionElement is created and added to the end of
the array. The insert position can either be specified as the numeric
ordinal or by passing an object already existing in *:options*. The
inserted object is returned.

```
:remove( <nOrdinal>|<oHTMLOptionElement> ) --> oHTMLOptionElement | NIL
```

```
:remove( <nOrdinal>|<oHTMLOptionElement> ) --> oHTMLOptionElement | NIL
```
Removes a HTMLOptionElement object from the *:options* array. Either
the numeric ordinal or the object to be removed must be specified. The
removed object is returned.

---

### HTMLStyleElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLStyleElement()
```

```
HTMLStyleElement()
```
**Reflected HTML tag**

```
<style>  </style>
```

```
<style>  </style>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLStyleElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLStyleElement
```
**Instance variables reflecting tag attributes**

```
:disabled     | Logical
:media        | Character
:type         | Character
```

```
:disabled     | Logical
:media        | Character
:type         | Character
```

---

### HTMLTableCaptionElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableCaptionElement()
```

```
HTMLTableCaptionElement()
```
**Reflected HTML tag**

```
<caption>  </caption>
```

```
<caption>  </caption>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableCaptionElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableCaptionElement
```
**Instance variables reflecting tag attributes**

```
:align     | Character
```

```
:align     | Character
```

---

### HTMLTableCellElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableCellElement()
```

```
HTMLTableCellElement()
```
**Reflected HTML tags**

```
<td>  </td>
<th>  </th>
```

```
<td>  </td>
<th>  </th>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableCellElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableCellElement
```
**Instance variables reflecting tag attributes**

```
:abbr          | Character
:align         | Character
:axis          | Character
:bgColor       | Character
:cellIndex     | Numeric
:ch            | Character
:chOff         | Character
:colSpan       | Numeric
:headers       | Character
:height        | Character
:noWrap        | Logical
:Row           | oHTMLTableRowElement  READONLY
:rowSpan       | Numeric
:scope         | Character
:vAlign        | Character
:width         | Character
```

```
:abbr          | Character
:align         | Character
:axis          | Character
:bgColor       | Character
:cellIndex     | Numeric
:ch            | Character
:chOff         | Character
:colSpan       | Numeric
:headers       | Character
:height        | Character
:noWrap        | Logical
:Row           | oHTMLTableRowElement  READONLY
:rowSpan       | Numeric
:scope         | Character
:vAlign        | Character
:width         | Character
```

---

### HTMLTableColElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableColElement()
```

```
HTMLTableColElement()
```
**Reflected HTML tags**

```
<col>       </col>
<colgroup>  </colgroup>
```

```
<col>       </col>
<colgroup>  </colgroup>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableColElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableColElement
```
**Instance variables reflecting tag attributes**

```
:align      | Character
:ch         | Character
:chOff      | Character
:span       | Numeric
:vAlign     | Character
:width      | Character
```

```
:align      | Character
:ch         | Character
:chOff      | Character
:span       | Numeric
:vAlign     | Character
:width      | Character
```

---

### HTMLTableElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableElement()
```

```
HTMLTableElement()
```
**Reflected HTML tag**

```
<table>  </table>
```

```
<table>  </table>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableElement
```
**Instance variables reflecting tag attributes**

```
:align           | Character
:bgColor         | Character
:border          | Character
:caption         | oHTMLTableCaptionElement
:cellPadding     | Character
:cellSpacing     | Character
:frame           | Character
:rows            | Array                      READONLY
:rules           | Character
:summary         | Character
:tBodies         | Array                      READONLY
:tFoot           | oHTMLTableSectionElement
:tHead           | oHTMLTableSectionElement
:width           | Character
```

```
:align           | Character
:bgColor         | Character
:border          | Character
:caption         | oHTMLTableCaptionElement
:cellPadding     | Character
:cellSpacing     | Character
:frame           | Character
:rows            | Array                      READONLY
:rules           | Character
:summary         | Character
:tBodies         | Array                      READONLY
:tFoot           | oHTMLTableSectionElement
:tHead           | oHTMLTableSectionElement
:width           | Character
```
**Methods**

```
:createCaption() --> oHTMLTableCaptionElement
```

```
:createCaption() --> oHTMLTableCaptionElement
```
If *:caption* contains NIL, a new HTMLTableCaptionElement is created
and assigned to this instance variable.

```
:createTFoot() --> oHTMLTableSectionElement
```

```
:createTFoot() --> oHTMLTableSectionElement
```
If *:tFoot* contains NIL, a new HTMLTableCaptionElement is created
and assigned to this instance variable.

```
:createTHead() --> oHTMLTableSectionElement
```

```
:createTHead() --> oHTMLTableSectionElement
```
If *:tHead* contains NIL, a new HTMLTableCaptionElement is created
and assigned to this instance variable.

```
:deleteCaption() --> oHTMLTableSectionElement | NIL
```

```
:deleteCaption() --> oHTMLTableSectionElement | NIL
```
Deletes the object assigned to *:caption* from the *:rows* array and
assigns NIL to this instance variable. The removed object is returned.

```
:deleteRow( <nRowPos> ) --> oHTMLTableRowElement | NIL
```

```
:deleteRow( <nRowPos> ) --> oHTMLTableRowElement | NIL
```
Removes the object stored at the position *<nRowPos>* in the *:rows*
array. The removed object is returned.

```
:deleteTFoot() --> oHTMLTableSectionElement | NIL
```

```
:deleteTFoot() --> oHTMLTableSectionElement | NIL
```
Deletes the object assigned to *:tFoot* from the *:rows* array and
assigns NIL to this instance variable. The removed object is returned.

```
:deleteTHead() --> oHTMLTableSectionElement | NIL
```

```
:deleteTHead() --> oHTMLTableSectionElement | NIL
```
Deletes the object assigned to *:tHead* from the *:rows* array and
assigns NIL to this instance variable. The removed object is returned.

```
:insertRow( [<nRowPos>]        , ;
            [<cHTMLAttributes>], ;
            [<cHTMLContent>]     ) --> oHTMLTableRowElement
```

```
:insertRow( [<nRowPos>]        , ;
            [<cHTMLAttributes>], ;
            [<cHTMLContent>]     ) --> oHTMLTableRowElement
```
Inserts a HTMLTableRowElement object in the *:rows* array and returns
the new object. If no insert position *<nRowPos>* is specified, the
object is added to the end of *:rows*.

---

### HTMLTableRowElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableRowElement()
```

```
HTMLTableRowElement()
```
**Reflected HTML tag**

```
<tr>  </tr>
```

```
<tr>  </tr>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableRowElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableRowElement
```
**Instance variables reflecting tag attributes**

```
:align               | Character
:bgColor             | Character
:cells               | Array
:ch                  | Character
:chOff               | Character
:rowIndex            | Numeric
:Section             | oHTMLTableSectionElement  READONLY
:sectionRowIndex     | Numeric
:Table               | oHTMLTableElement         READONLY
:vAlign              | Character
```

```
:align               | Character
:bgColor             | Character
:cells               | Array
:ch                  | Character
:chOff               | Character
:rowIndex            | Numeric
:Section             | oHTMLTableSectionElement  READONLY
:sectionRowIndex     | Numeric
:Table               | oHTMLTableElement         READONLY
:vAlign              | Character
```
**Methods**

```
:deleteCell( <nCellPos> ) --> oHTMLTableCellElement | NIL
```

```
:deleteCell( <nCellPos> ) --> oHTMLTableCellElement | NIL
```
Removes the object stored at the position *<nCellPos>* in the *:cells*
array. The removed object is returned.

```
:insertCell( [<nCellPos>]       , ;
             [<cHTMLAttributes>], ;
             [<cHTMLContent>]     ) --> oHTMLTableCellElement
```

```
:insertCell( [<nCellPos>]       , ;
             [<cHTMLAttributes>], ;
             [<cHTMLContent>]     ) --> oHTMLTableCellElement
```
Inserts a HTMLTableCellElement object in the *:cells* array and returns
the new object. If no insert position *<nCellPos>* is specified, the
object is added to the end of *:cells*.

---

### HTMLTableSectionElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTableSectionElement()
```

```
HTMLTableSectionElement()
```
**Reflected HTML tags**

```
<tbody>  </tbody>
<tfoot>  </tfoot>
<thead>  </thead>
```

```
<tbody>  </tbody>
<tfoot>  </tfoot>
<thead>  </thead>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableSectionElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTableSectionElement
```
**Instance variables reflecting tag attributes**

```
:align      | Character
:ch         | Character
:chOff      | Character
:rows       | Array       READONLY
:vAlign     | Character
```

```
:align      | Character
:ch         | Character
:chOff      | Character
:rows       | Array       READONLY
:vAlign     | Character
```
**Methods**

```
:deleteRow( <nRowPos> )  --> oHTMLTableRowElement | NIL
```

```
:deleteRow( <nRowPos> )  --> oHTMLTableRowElement | NIL
```
Removes the object stored at the position *<nRowPos>* in the *:rows*
array. The removed object is returned.

```
:insertRow( [<nRowPos>]        , ;
            [<cHTMLAttributes>], ;
            [<cHTMLContent>]     ) --> oHTMLTableRowElement
```

```
:insertRow( [<nRowPos>]        , ;
            [<cHTMLAttributes>], ;
            [<cHTMLContent>]     ) --> oHTMLTableRowElement
```
Inserts a HTMLTableRowElement object in the *:rows* array and returns
the new object. If no insert position *<nRowPos>* is specified, the
object is added to the end of *:rows*.

---

### HTMLTextAreaElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTextAreaElement()
```

```
HTMLTextAreaElement()
```
**Reflected HTML tag**

```
<textarea>  </textarea>
```

```
<textarea>  </textarea>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLTextAreaElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]   , ;
      [<lHasEndTag>]       ) --> oHTMLTextAreaElement
```
**Instance variables reflecting tag attributes**

```
:accessKey        | Character
:cols             | Numeric
:defaultValue     | Character
:disabled         | Logical
:form             | oHTMLFormElement   READONLY
:name             | Character
:_readOnly        | Logical
:rows             | Numeric
:tabIndex         | Numeric
:type             | Character          READONLY
:value            | Character
```

```
:accessKey        | Character
:cols             | Numeric
:defaultValue     | Character
:disabled         | Logical
:form             | oHTMLFormElement   READONLY
:name             | Character
:_readOnly        | Logical
:rows             | Numeric
:tabIndex         | Numeric
:type             | Character          READONLY
:value            | Character
```

---

### HTMLTitleElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLTitleElement()
```

```
HTMLTitleElement()
```
**Reflected HTML tag**

```
<title>  </title>
```

```
<title>  </title>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTitleElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLTitleElement
```
**Instance variables reflecting tag attributes**

```
:text     | Character
```

```
:text     | Character
```

---

### HTMLUListElement()
**Super class**

HTMLElement()

**Class function**

```
HTMLUListElement()
```

```
HTMLUListElement()
```
**Reflected HTML tag**

```
<ul>  </ul>
```

```
<ul>  </ul>
```
**Instantiation**

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLUListElement
```

```
:new( [<oParent>]        , ;
      [<cHTMLTag>]       , ;
      [<cHTMLAttributes>], ;
      [<cHTMLContent>]     ) --> oHTMLUListElement
```
**Instance variables reflecting tag attributes**

```
:compact     | Logical
:type        | Character
```

```
:compact     | Logical
:type        | Character
```