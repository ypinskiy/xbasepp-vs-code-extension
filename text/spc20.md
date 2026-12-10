# spc20

---

## The Xbase++ C-API

---

### C-API Overview
The C-API of Xbase++ is provided for C developers. Using the C-API, functions 
developed in C can be used with Xbase++. The *__cdecl* 
convention is used for both Xbase++ functions and C-API functions.

After compilation, the C-code may be treated like Xbase++ object files.
It can simply be linked into the Xbase++ application either static or as a
DLL. It is not possible to use 16 bit code with Xbase++. Note that for 
the debugging of C code within a Xbase++ application, a C-Debugger 
must be used.

Important: The declaration for a C function to be called from
Xbase++ looks like this:

```
    XPPRET XPPENTRY xppFunction(XppParamList paramList);
```
The functions can then be called from Xbase++ with any parameters. 
In order to be able to call the C-function via macro expressions, the Xbase++ code
must have the following statement:

```
   REQUEST xppFunction
```
This is true even if the function is already called in normal Xbase++
code.

**Important:**

To ensure correct operation, each function called from
Xbase++ must post a return value using either one of the *_ret...()*
functions or *_conReturn()*. If a return value is not posted, the
result is unpredictable and can lead to a process hangup. This also
applies to procedures which are defined as functions with a return value
of NIL. Also, all functions must be re-entrant, since Xbase++ applications
are multi-threaded.

As long as the multi-threading C-library is used, almost no limitations 
relating to the use of C-library functions exist. For example, although
the memory-API makes complete memory management available, *malloc()* can
also be used without a problem. However, some functions
(e.g. printf) require that the C-library is initialized first. 
These subjects are discussed in the following chapters.

Note that the Xbase++ libraries must always be linked before the C-libraries.
Otherwise it is not guaranteed that the program is initialized as an
Xbase++ application.

If you are using a C-compiler which defines the same calling convention as
XPPENTRY for the following standard C-library functions, there will be a 
name conflict between them and the standard Xbase++ functions:

```
        abs()    exp()    fclose()   ferror()   fopen()
        fread()  fseek()  fwrite()   getenv()   log()
        sqrt()   time()

```
In this rare case, these C-functions cannot be used if the C-Code is linked
statically into the Xbase++ 
application because they are exported both from the C-library and from the 
Xbase++ import library. If one of these functions is needed, the C-code has to
be linked into a separate DLL. Most C-compilers define a different calling
convention for built-in functions, though.

---

### Example for building a C-API project
This section demonstrates how to use the C-API within your projects.
An example is discussed in detail showing the different steps
required to compile your C-sources and link them to an Xbase++ application.

**1.**

**Requirements**

Make sure you have installed the Xbase++ C-API correctly.

The following files must be located in a directory listed
in your INCLUDE-path.

```
      xppdef.h, xppcon.h, xpppar.h
```

```
      xppdef.h, xppcon.h, xpppar.h
```
You need Microsoft Visual-C++ Version 4.0 or higher.

You need IBM VisualAge-C++ Version 3.0 or higher.

Also make sure that the directories of your C-compiler are correctly
listed in the PATH, LIB and INCLUDE environment variables.

**2.**

**Preparation**

Create a makefile to build both the Xbase++ source and the C-source and
link the two resulting OBJ files. The makefile includes the following
instructions:

```
      CC=cl /c /Zl /Tc
      LINK=alink /DE
```

```
      CC=cl /c /Zl /Tc
      LINK=alink /DE
```
```
      sample.exe: sample.obj f2bin.obj
          $(LINK) sample.obj f2bin.obj

      sample.obj: sample.prg
           xpp /b /q $*

      f2bin.obj: f2bin.c
           $(CC) f2bin.c
```

```
      sample.exe: sample.obj f2bin.obj
          $(LINK) sample.obj f2bin.obj

      sample.obj: sample.prg
           xpp /b /q $*

      f2bin.obj: f2bin.c
           $(CC) f2bin.c
```
**3.**

**Now you can write your C-API functions**

In the example, any numeric value is converted to an 8-Byte-binary
string and vice versa. The code in the file F2BIN.C looks like this:

```
      #include <windows.h>
```

```
      #include <windows.h>
```
```
      #include "xppdef.h"
      #include "xpppar.h"
      #include "xppcon.h"
```

```
      #include "xppdef.h"
      #include "xpppar.h"
      #include "xppcon.h"
```
```
      #ifdef _MSC_VER
      int _fltused;
      #endif
```

```
      #ifdef _MSC_VER
      int _fltused;
      #endif
```
```
      #define MAXLEN 8
      /* this is the "little secret":
       * treat the memory of a double
       * like a string with 8 bytes (and the terminating 0)
       */
      typedef union {
         double dbl;
         char string[MAXLEN+1];
      } F2BinBuffer;

      /*
       * Create a binary string from a numeric
       *
       * F2BIN(nNumber) => c8Binary
       */
      XPPRET XPPENTRY F2BIN(XppParamList paramList) {
         ContainerHandle chResult = _conNew(NULLCONTAINER);
         F2BinBuffer valBuffer={0};
         if ( XPP_IS_NUM( _partype( paramList, 1) ) ) {
            valBuffer.dbl = _parnd( paramList, 1);
         }
         else {
            // return a 0-filled buffer if any errors
            valBuffer.dbl = 0.0;
         }
         _conPutCL( chResult, valBuffer.string, MAXLEN );
         _conReturn( paramList, chResult);
         _conRelease( chResult);
         return;
      }

      /*
       * reverse the binary string to a numeric
       *
       * BIN2F(c8Binary) => nNumber (0 if any parameter errors)
       */
      XPPRET XPPENTRY BIN2F(XppParamList paramList) {
         F2BinBuffer valBuffer={0};
         if ( XPP_IS_CHAR( _partype( paramList, 1) ) ) {
            _parc( valBuffer.string, MAXLEN+1, paramList, 1 );
         }
         _retnd( paramList, valBuffer.dbl);
         return;
      }

```

```
      #define MAXLEN 8
      /* this is the "little secret":
       * treat the memory of a double
       * like a string with 8 bytes (and the terminating 0)
       */
      typedef union {
         double dbl;
         char string[MAXLEN+1];
      } F2BinBuffer;

      /*
       * Create a binary string from a numeric
       *
       * F2BIN(nNumber) => c8Binary
       */
      XPPRET XPPENTRY F2BIN(XppParamList paramList) {
         ContainerHandle chResult = _conNew(NULLCONTAINER);
         F2BinBuffer valBuffer={0};
         if ( XPP_IS_NUM( _partype( paramList, 1) ) ) {
            valBuffer.dbl = _parnd( paramList, 1);
         }
         else {
            // return a 0-filled buffer if any errors
            valBuffer.dbl = 0.0;
         }
         _conPutCL( chResult, valBuffer.string, MAXLEN );
         _conReturn( paramList, chResult);
         _conRelease( chResult);
         return;
      }

      /*
       * reverse the binary string to a numeric
       *
       * BIN2F(c8Binary) => nNumber (0 if any parameter errors)
       */
      XPPRET XPPENTRY BIN2F(XppParamList paramList) {
         F2BinBuffer valBuffer={0};
         if ( XPP_IS_CHAR( _partype( paramList, 1) ) ) {
            _parc( valBuffer.string, MAXLEN+1, paramList, 1 );
         }
         _retnd( paramList, valBuffer.dbl);
         return;
      }

```
**4.**

**Use the functions in your Xbase++ code**

The C-compiler mangles __cdecl function names with a preceding underscore.
Therefore, you must map the function names in your Xbase++ code to match the
actual C-function names (refer to the next section for details
about *#pragma map*). The following Xbase++ code tests the C-functions
F2Bin() and Bin2F() (file SAMPLE.PRG):

```
      #pragma map(F2BIN,"_F2BIN")
      #pragma map(BIN2F,"_BIN2F")

      PROCEDURE Main
         LOCAL nNumber, cTemp

         /* XPP_DOUBLE - Test */
         nNumber := 100.234e16
         ? nNumber
         cTemp := F2Bin(nNumber)
         nNumber := Bin2F(cTemp)
         ? nNumber

         /* XPP_NUMERIC - Test */
         nNumber := 45345
         ? nNumber
         cTemp := F2Bin(nNumber)
         nNumber := Bin2F(cTemp)
         ? nNumber
      RETURN
```

```
      #pragma map(F2BIN,"_F2BIN")
      #pragma map(BIN2F,"_BIN2F")

      PROCEDURE Main
         LOCAL nNumber, cTemp

         /* XPP_DOUBLE - Test */
         nNumber := 100.234e16
         ? nNumber
         cTemp := F2Bin(nNumber)
         nNumber := Bin2F(cTemp)
         ? nNumber

         /* XPP_NUMERIC - Test */
         nNumber := 45345
         ? nNumber
         cTemp := F2Bin(nNumber)
         nNumber := Bin2F(cTemp)
         ? nNumber
      RETURN
```
**5.**

**Build the project**

To build the project you enter on the command line:

```
      make -f <name of makefile>
```

```
      make -f <name of makefile>
```

---

### Design considerations for using the C-API
**1.**

**Using C-runtime functions**

Since you will hardly write plain C-code, you need to use
the C-runtime functionality. The problem is in this case that some
functions need an initialization.

Also, if you write C++ code, you are forced to let the C-runtime
initialize several things for you. Initialization can be accomplished
in two ways:

** 1.1**

**Link to the C-runtime DLL**

The easiest way is linking the C-runtime import library to your EXE.
You only need to specify it in your link directive:

```
           alink <options> <OBJ files> msvcrt.lib
```

```
           alink <options> <OBJ files> msvcrt.lib
```
This way, the C-runtime DLL will be initialized automatically when
the Xbase++ application is started. However, there is a slight disadvantage
due to a larger overhead at program startup and, of course, you have to
distribute the C-runtime DLL(s) along with your application.

** 1.2**

**Split your C-project**

The second possibility also uses DLLs. However, they are created from
different "types" of C-code. If you separate the actual C-code from
the C-API code, you can build a DLL for the C-sources which access
the C-runtime functions. The C-API is then used to program wrapper
functions which call the C-functions.

When you use this possibility, you are required to create an import
library for the DLL which contains C-functions and link it together
with the modules containing Xbase++ code and the C-API functions to
the EXE file. In this scenario, your program consists of three layers:

PRG code which calls functions programmed with the C-API (OBJ module).

C-API code which calls functions programmed in C (OBJ module).

C code which uses C-runtime functionality (separated in DLL).

The advantage is that you can use functions like sprintf(), strcpy()
and so on in your C-code and can debug it prior to including it into
your Xbase++ application.

**2.**

**Debugging**

Due to the different language levels, you must use the
appropriate linker and debugger.

** 2.1**

**Debugging Xbase++ code**

If you want to debug the C-API functions at the Xbase++ level, you
must use ALINK to link and XPPDBG to debug.

** 2.2**

**Debugging C-code**

If you want to debug the C-code, you can use the linker and debugger that 
comes with Visual C++.

**3.**

**Function name mangling**

The C-compiler mangles all __cdecl functions with a leading underscore.
If you link statically, you must use these mangled function names
in your Xbase++ code. With some C-compilers you are able to turn off
this behaviour. However, you can map function names used in the Xbase++
code to the mangled C-function names. The Xbase++ compiler uses the
directive *#pragma map* for that purpose:

```
      #pragma map(<funcname in PRG>,"<funcname in C>")
```

```
      #pragma map(<funcname in PRG>,"<funcname in C>")
```
This maps an implemented or referenced function name to a new name for
the current source file. Note that the second function name must be enclosed
in double quotes while the first one is not. Also, be aware that this
may also map an Xbase++ function name.

If you create a DLL which isolates the C-functionality, you can change
the function names already by mapping them in a DEF-file. Then the import
library contains the mapped function names. The file F2BIN.DEF for the
example discussed in the previous section would look like this:

```
      LIBRARY F2Bin.Dll
      EXPORTS
            F2BIN = _F2BIN
            BIN2F = _BIN2F
```

```
      LIBRARY F2Bin.Dll
      EXPORTS
            F2BIN = _F2BIN
            BIN2F = _BIN2F
```
From this DEF file, you create an import library and a binary export definition
file with AImplib:

```
      aimplib f2bin.def
```

```
      aimplib f2bin.def
```
At this stage, you should delete all previously declared *#pragma map*
directives from your Xbase++ code.

Finally, your makefile must be modified to reflect the correct build rules:

```
      CC   = cl /LD /Tc
      LINK = alink /DE

      sample.exe: sample.obj f2bin.lib f2bin.dll
          $(LINK) sample.obj f2bin.lib

      sample.obj: sample.prg
           xpp /b /q $*

      f2bin.dll: f2bin.c f2bin.exp
           $(CC) f2bin.c /link xpprt1.lib f2bin.exp

      f2bin.exp f2bin.lib: f2bin.def
           aimplib $*.def
```

```
      CC   = cl /LD /Tc
      LINK = alink /DE

      sample.exe: sample.obj f2bin.lib f2bin.dll
          $(LINK) sample.obj f2bin.lib

      sample.obj: sample.prg
           xpp /b /q $*

      f2bin.dll: f2bin.c f2bin.exp
           $(CC) f2bin.c /link xpprt1.lib f2bin.exp

      f2bin.exp f2bin.lib: f2bin.def
           aimplib $*.def
```
This makefile creates a SAMPLE.EXE file, which uses the F2BIN.DLL file.

**4.**

**Compile and link options**

The following table summarizes all compile and link options which must
be used at different stages of a C-API project:

| Description of options |  |  |  |
|---|---|---|---|
| Tool | Option | Meaning | Use when |
| alink | /DE | include debug info | debugging Xbase++ code |
| xpp | /b | include debug info | debugging Xbase++ code |
| cl | /c | compile only | you link with ALINK |
| cl | /LD | compile for DLL | separating C-code in a DLL |
| cl | /link | specify link option | separating C-code in a DLL |
| cl | /Tc | compile as plain C |  |
| cl | /Zl | no default libs | no C-runtime functions are used |
| cl | /Z7 | include debug info | debugging C code |

---

### Creating Xbase++ DLLs with the C-API
The two functions F2Bin() and Bin2F() from the example project in the
previous section are linked into a DLL file. The result is an ordinary
DLL which can be used by an Xbase++ application. However, at this stage it
is not possible to call the two functions using the macro operator.
The reason is that the linker translates a function's symbol into its
address and the symbol is no longer available at runtime. To solve this
problem, two approaches are possible:

**1.**

**Declaration of function symbols**

A function's symbol can be created in the PRG source code using the
REQUEST declaration. This causes the compiler to add a function's name to
the symbol table and the linker to search for this symbol.

```
        REQUEST F2BIN
        REQUEST BIN2F
```

```
        REQUEST F2BIN
        REQUEST BIN2F
```
The two declarations make sure that the symbols F2BIN and BIN2F exist at
runtime of an Xbase++ application. It is also guaranteed that the linker
will link the DLL file to the EXE when C-API functions are only called
in the PRG code via the macro operator.

This approach, however, has the disadvantage that a DLL must be linked
statically to the EXE since it is the linker who creates the function
symbols. It is not possible to link the file F2BIN.DLL dynamically, load
it at runtime with
DllLoad() and call the contained functions by passing their symbolic names
to DllCall(). For this, a different approach must be used.

**2.**

**Registration of function symbols**

If C-API functions are to be contained in dynamically loadable DLL files
(DllLoad()/DllUnload()), it becomes necessary to register the function
symbols as soon as the DLL is loaded with DllLoad(). Likewise, the symbols
must be unregistered before the DLL is released using DllUnload(). For
this, two functions are available whose prototypes are given below:

```
        /* registers function symbols */
        XPPAPIRET XPPAPIENTRY _conRegisterF(XppRegisterFunction *funcs,
                                            int numOfFuncs,
                                            XppRegisterTable *tbl);

        /* unregisters function symbols */
        XPPAPIRET XPPAPIENTRY _conUnRegisterF(XppRegisterTable *tbl);
```

```
        /* registers function symbols */
        XPPAPIRET XPPAPIENTRY _conRegisterF(XppRegisterFunction *funcs,
                                            int numOfFuncs,
                                            XppRegisterTable *tbl);

        /* unregisters function symbols */
        XPPAPIRET XPPAPIENTRY _conUnRegisterF(XppRegisterTable *tbl);
```
The functions contained in the DLL are declared along with their symbolic
names in a static table and additional information required for
unregistration is saved to the static variabel of the XppRegisterTable type:

```
        XppRegisterFunction MyFuncs = { { "F2BIN", F2BIN } ,
                                        { "BIN2F", BIN2F } };

        XppRegisterTable MyFuncsInfo;
```

```
        XppRegisterFunction MyFuncs = { { "F2BIN", F2BIN } ,
                                        { "BIN2F", BIN2F } };

        XppRegisterTable MyFuncsInfo;
```
After these two declarations, the function symbols can be registered:

```
        _conRegisterF(&MyFuncs,
                      sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                      &MyFuncsInfo);
```

```
        _conRegisterF(&MyFuncs,
                      sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                      &MyFuncsInfo);
```
The next function call is used to unregister the function symbols:

```
        _conUnRegisterF(&MyFuncsInfo);
```

```
        _conUnRegisterF(&MyFuncsInfo);
```
To guarantee the availability of function symbols when a DLL is loaded,
and to automatically release the symbols when the DLL is unloaded, it is
recommended to call the two functions _conRegisterF() and _conUnRegisterF().
Here are some ideas on how to initialize a C-DLL:

Call the two functions _conRegisterF() and _conUnRegisterF() from the 
Xbase++ application. This requires to encapsulate both function calls 
in the C-code:

```
        int f2b_register() {
                return _conRegisterF(&MyFuns,
                                     sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                                     &MyFuncsInfo);
        }

        int f2b_unregister() {
                return _conUnRegisterF(&MyFunsInfo);
        }
```

```
        int f2b_register() {
                return _conRegisterF(&MyFuns,
                                     sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                                     &MyFuncsInfo);
        }

        int f2b_unregister() {
                return _conUnRegisterF(&MyFunsInfo);
        }
```
The PRG source code then looks like this:

```
        DllLoad( "F2BIN.DLL" )
        DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_register" )
        ....
        DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_unregister" )
        DllUnLoad( "F2BIN.DLL" )
```

```
        DllLoad( "F2BIN.DLL" )
        DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_register" )
        ....
        DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_unregister" )
        DllUnLoad( "F2BIN.DLL" )
```
When a C-API DLL is created in this way, it can be used dynamically just
as any other Xbase++ DLL. The disadvantage is obviously the required
extra call into the DLL.

Another possibility is to put the calls into Xbase++ - INIT/EXIT procedures 
either of the EXE program if the DLL will be statically linked or into an
Xbase++ - DLL, if the C-DLL is accompanied by such an Xbase++ - DLL.
The advantage over the previous approach is the usage of the implicit call to
to INIT/EXIT procedures everytime a DLL gets loaded for ensuring correct
symbol initialization.

```
        INIT PROCEDURE DLL1
            DllLoad( "F2BIN.DLL" )
            DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_register" )
        RETURN
```

```
        INIT PROCEDURE DLL1
            DllLoad( "F2BIN.DLL" )
            DllCall( "F2BIN.DLL", DLL_CDECL, "f2b_register" )
        RETURN
```
If the C-DLL must stand on its own feets, i.e. shall be usable without
any extra Xbase++ - code, use _conRegisterDll() / _conUnRegisterDll() 
from the initialization routine which is called by the operating system
when the DLL is (un)loaded. 
This is the most recommended way of making a DLL written in C behave
like a Xbase++ - DLL.

```
        unsigned long _System _DLL_InitTerm( unsigned long modHandle ,
                                             unsigned long modeFlag,
                                             LPVOID dummy )
        {
          switch( modeFlag )
            {
            case DLL_PROCESS_ATTACH:
                if (!_conRegisterDll(modHandle, &myDllRecord))
                   return 0;
              break;

            case DLL_PROCESS_DETACH:
                _conUnRegisterDll(modHandle);
              break;

            }
          return 1;
        }
```

```
        unsigned long _System _DLL_InitTerm( unsigned long modHandle ,
                                             unsigned long modeFlag,
                                             LPVOID dummy )
        {
          switch( modeFlag )
            {
            case DLL_PROCESS_ATTACH:
                if (!_conRegisterDll(modHandle, &myDllRecord))
                   return 0;
              break;

            case DLL_PROCESS_DETACH:
                _conUnRegisterDll(modHandle);
              break;

            }
          return 1;
        }
```
Please consult your C-compiler manual for more information on programming
DLL startup routines.

---

### Container API
The container API allows access to the internal data structures of
Xbase++. Each variable in Xbase++ is based internally on a data
structure called a *Container object*. Each container object manages
the type and the value of a variable. Access to a container is only
possible through the *ContainerHandle* of the object.

The container API uses functions to create new container objects
(_conNew...()), to read their values (_conGet...()) and to change their
values (_conPut...()). Because the *ContainerHandle* of a parameter
can be accessed and the return value of a function set using the
container API, all of the operations of the parameter API can also be
accomplished with the container API. Note: Even though the _par...() and
_con...() functions can be used jointly, it is recommended that the
container API will be used.

For each of the functions of the container API, success or failure of
the function is determined by examining the return value. Functions
which return *ContainerHandles* return the value NULLCONTAINER when
an error occurs. All other functions indicate an error by a return value
not equal to NULL.

**Important:**
Instead of testing the type of container and then reading the value, the
value should be read and the return value tested. This is because
Xbase++ allows several threads in an application, all of which can
access Xbase++ variables. So that programs can work correctly, all
operations on variables are atomic. This keeps two threads from
attempting to change the value of a variable at the same time. In this
situation, the changes are executed sequentially such that the second
change sets the value.

Examination of the variable type with _conType() and reading the value
with _conGet...() are two different operations. Therefore, it is
possible that the variable could be changed by another thread after
testing the type but before reading the value.

The following chapter gives an alphabetical reference of all container
API functions.

---

## _conArrayGet()
Assigns a copy of an array element to a container.

```
ContainerHandle _conArrayGet(ContainerHandle cha,
                             ContainerHandle ch, ...);
```

#### Parameters

**ContainerHandle cha
**

Handle of an array container.

**ContainerHandle ch
**

Handle of any container to which the value of the array element or
NULLCONTAINER is assigned.

**. . .
**

The remaining arguments must be of ULONG type and identify the array
element. One index should be included per array dimension.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
When successful, the function returns the handle of the passed container
*ch* or of the newly created container. The function returns
NULLCONTAINER when the container *cha* is not an array, the indexes
are not correct or the assignment of the element value has failed.
Checking of the exact cause of error is done with *_conLastError()*.

#### Description
*_conArrayGet()* allows access to elements of an array. The value of
the element can either be copied into a passed container or a new
container can be created if NULLCONTAINER is passed as the parameter
*ch*. Since the value of the element is copied in both cases, later
changes to this container do not alter the value of the original array
element.

**Note:**

If a new container is created by *_conArrayGet()*, it must later be
released with *_conRelease()*.

#### add all numeric and string elements of an array [Top]
```
#include "xpppar.h"
#include "xppcon.h"

#define TYPE_OPTNUM(x)  (XPP_IS_UNDEF(x) || XPP_IS_NUM(x))
/*
   FT_ASUM( <aArray> [, <nStartIndex> [, <nEndIndex> ] ] ) -> nSumme

   For string elements is length will be added and for numeric elements
   the value. All other types are ignored.
*/
XPPRET XPPENTRY FT_ASUM(XppParamList paramList )
{
   ContainerHandle chArray;
   ContainerHandle chElement;
   ULONG           lArrayLen;
   LONG            lStartIndex;
   LONG            lEndIndex;
   LONG            lSum = 0;
   LONG            lElement;
   LONG            lValue;

   /*
      check type of parameters
   */
   if ( XPP_IS_ARRAY(_partype(paramList, 1) ) &&
        TYPE_OPTNUM( _partype(paramList, 2) ) &&
        TYPE_OPTNUM( _partype(paramList, 3) )
   {
      /*
         get array parameter and retrieve the length of the array
      */
      chArray = _conParam(paramList, 1, NULL);
      if (chArray == NULLCONTAINER)
      {
         _retnl(paramList, 0);
         return;
      }
      _conSizeA(chArray, &lArrayLen, 0);
      /*
         get the optional parameter for start and end index
         and check if 0 < lStartIndex <= lEndIndex <= lArrayLen
      */
      if ( XPP_IS_NUM(_partype(paramList, 2)) )
         lStartIndex = _parnl(paramList, 2);
      else
         lStartIndex = 0;
      if ( XPP_IS_NUM(_partype(paramList, 3) ) )
      {
         lEndIndex = _parnl(paramList, 3);
         if (lEndIndex < 1) lEndIndex = 1;
         else if (lEndIndex > lArrayLen) lEndIndex = lArrayLen;
      }
      else
         lEndIndex = lArrayLen;
      if (lStartIndex < 1) lStartIndex = 1;
      else if (lStartIndex > lEndIndex) lStartIndex = lEndIndex;

      chElement = NULLCONTAINER;
      for (lElement = lStartIndex; lElement <= lEndIndex; lElement++)
      {
         /*
            get next element of array
         */
         chElement = _conArrayGet(chArray, chElement, lElement, 0);
         /*
            for numeric elements: add the value
         */
         if (! _conGetNL(chElement, &lValue))
            lSum += lValue;
         /*
            for string elements: add the length
         */
         else if (! _conSizeC(chElement, (ULONG*)&lValue))
            lSum += lValue;
      }
      /*
         release the temporary element container and
         the parameter container
      */
      if (chElement != NULLCONTAINER)
         _conRelease(chElement);
      _conRelease(chArray);
   }
   _retnl( paramList, lSum );
}
```

#### See also
_conParam()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conArrayGetA()
Assign an element of an array of any dimension to a container.

```
ContainerHandle _conArrayGetA(ContainerHandle chArray,
                              ContainerHandle chResult,
                              int *index);
```

#### Parameters

**ContainerHandle chArray
**

Handle of a container of n-dimensional array type.

**ContainerHandle chResult
**

Handle of a container which will contain the value. If *NULLCONTAINER*
is passed, a new container will be created.

**Integer* index
**

*index* is a 0-terminated field of integers that describe the array index.
For example, if the value of element [1][2] of the Array *chArray* shall be
stored to the container *chResult*, *index* has to point to a field {1,2,0}.

#### Return
This function returns a handle to a container that holds the requested value.

#### Description
The function *_conArrayGetA()* is used to assign the values of array
elements to a container. Xbase++ arrays can contain elements of different types. The
value of the array element determined by the pointer *index* is passed to the
container *chResult*.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   /* Declare and initialize variables */
   ContainerHandle chArray;
   ContainerHandle chDest;
   ContainerHandle chOldValue;
   BOOL bchArrayRef;
   int index[] = { 1,2,0 };

   /* Get array from parameter list. It is expected to */
   /* be the first parameter.                          */
   chArray = _conParam( paramList, 1, &bchArrayRef );

   /* Get old value from array field [1,2]. */
   /* A two dimensional array is expected.  */
   chOldValue = _conArrayGetA( chArray, NULLCONTAINER, index);

   /* Prepare container */
   chDest = _conPutC( NULLCONTAINER, "New Value" );

   /* Store new value to array field [1,2] */
   if (_conArrayPutA( chArray, chDest, index))
   {
     /* Operation unsuccessful... */
     /* ...handle the error.      */
   }

   /* Return old value */
   _conReturn( paramList, chOldValue );

   /* Release containers */
   _conRelease( chArray );
   _conRelease( chDest );
   _conRelease( chOldValue );
}

/* Xbase++ Code */
PROCEDURE Main
   LOCAL aMyArray := { {"A", "A"}, ;
                       {"B", "B"}, ;
                       {"C", "C"}  }

   CLS

   ? aMyArray

   ? MyCAPIFunction( aMyArray )

   ? aMyArray
RETURN
```

#### See also
_conArrayGet()
 

_conArrayPut()
 

_conArrayPutA()
 

_conNewArray()
 

_conSizeA()
 

_conTypeA()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conArrayPut()
Assigns a new value to an element of an array.

```
XPPAPIRET _conArrayPut(ContainerHandle cha,
                       ContainerHandle chx, ...);
```

#### Parameters

**ContainerHandle cha
**

Handle of a container of array type whose element is to have its
value changed.

**ContainerHandle chx
**

Handle of a container which has the new value.

**. . .
**

The remaining arguments must be of ULONG type and identify the array
element to be changed. One index should be included per dimension.
**Note:** The end of the array index list must be indicated by
incorporating a NULL as the last value in the list.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*cha* is not an array, the indexes are not valid or the value of the
element could not be changed for some other reason. If the return value
is NULL, the operation was successful.

#### Description
The function *_conArrayPut()* is used to change the values of array
elements. Xbase++ arrays can contain elements of different types. The
value of the passed container is merely copied into the array element.

**Note:**

Xbase++ has several internal threads which can execute code blocks.
Since arrays are always passed by reference it is possible that two
threads are simultaneously working on an array. Therefore if an array is
not created locally within a function, it is possible that the size or
the content of the array may change. Therefore, the return values should
always be checked, even if the array structure has been determined via
_conSizeA() and _conTypeA().

#### Spliting a character string into tokens. [Top]
```
#include "xpppar.h"
#include "xppcon.h"

static CHAR *strtoken(CHAR *psf, ULONG sfLen, CHAR *psi, ULONG siLen);

/*
   TOKENIZE( <cString>, [ <cSeparator> ] ) -> aTokens
*/
XPPRET XPPENTRY TOKENIZE(XppParamList paramList )
{
   ContainerHandle  chString;
   CHAR            *pStr;
   LONG             lenStr;
   ContainerHandle  chSeparator;
   CHAR            *pSep;
   ULONG            lenSep;
   CHAR            *p;
   ULONG            i;
   ContainerHandle  chArray = NULLCONTAINER;
   ContainerHandle  chTmp = NULLCONTAINER;
   XPPAPIRET        xr;

   /*
      get parameters
   */
   chString = _conParam( paramList, 1, NULL );
   chSeparator = _conParam( paramList, 2, NULL );
   /*
      lock string to search
   */
   if (chString != NULLCONTAINER
       &&  chSeparator != NULLCONTAINER
       &&  ! _conRLockC( chString, &pStr, (ULONG*)&lenStr ))
   {
      /*
         lock separator string
         or set default separator ";"
      */
      if (_conRLockC( chSeparator, &pSep, &lenSep ) != 0)
      {
         pSep = ";";
         lenSep = 1;
         _conRelease(chSeparator);
         chSeparator = NULLCONTAINER;
      }
      if (lenStr > 0  &&  lenSep != 0)
      {
         /*
            count tokens for array size
         */
         p = pStr, i = 0;
         do {
            p = strtoken(pSep, lenSep, p, lenStr-(p-pStr)) + lenSep;
            i++;
         } while (p < pStr + lenStr);
         /*
            create array and a temporary container
         */
         chArray = _conNewArray(1, i);
         chTmp = _conNew(NULLCONTAINER);

         if (chArray != NULLCONTAINER  &&  chTmp != NULLCONTAINER)
         {
            /*
               assign each token to a string container
               and set array element with this container
            */
            i = 1, p = pStr;
            do {
               p = strtoken(pSep, lenSep, p, lenStr);
               if (_conPutCL(chTmp, pStr, p-pStr) != chTmp)
                  break;
               if (_conArrayPut(chArray, chTmp, i, 0) != 0)
                  break;
               i++;
               p += lenSep;
               lenStr -= p-pStr;
               pStr = p;
            } while (lenStr > 0);
         }
         /*
            release temporary container
         */
         if (chTmp != NULLCONTAINER)
            _conRelease( chTmp );
         /*
            unlock parameter containers
         */
         if (chSeparator != NULLCONTAINER)
            _conUnlockC( chSeparator );
      }
      _conUnlockC( chString );
   }
   /*
      release parameter containers
   */
   if (chString != NULLCONTAINER)
      _conRelease(chString);
   if (chSeparator != NULLCONTAINER)
      _conRelease(chSeparator);
   /*
      return array and release array container
   */
   if (chArray != NULLCONTAINER)
   {
      _conReturn( paramList, chArray );
      _conRelease( chArray );
   }
   else
      _ret(paramList);
}

/*
   return ^ to first char of first occurance of psf in psi
*/
static CHAR *strtoken(CHAR *psf, ULONG sfLen, CHAR *psi, ULONG siLen)
{
   ULONG i;

   while (siLen >= sfLen)
   {
      if (*psf == *psi)
      {
         for( i=1; i<sfLen; i++ )
            if (psf[i] != psi[i])
               break;
         if (i == sfLen)
            return psi;
      }
      psi++;
      siLen--;
   }
   return psi+siLen;
}
```

#### See also
_conArrayGet()
 

_conNewArray()
 

_conSizeA()
 

_conTypeA()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conArrayPutA()
Assign the value of a container to an element of an array of any dimension.

```
XPPAPIRET _conArrayPutA(ContainerHandle chArray,
                        ContainerHandle chValue,
                        int *index);
```

#### Parameters

**ContainerHandle chArray
**

Handle of a container of array type whose element is to have its
value changed.

**ContainerHandle chValue
**

Handle of a container which has the new value.

**Integer* index
**

*index* is a 0-terminated field of integers that describe the array index.
For example, if the value of element [1][2] of the Array *chArray* has to
be changed, *index* has to point to a field {1,2,0}.

#### Return
The function returns an error code (XPP_ERR_...) when the operation
was not successful, otherwise the return value is NULL.

#### Description
The function *_conArrayPutA()* is used to change the values of array
elements. Xbase++ arrays can contain elements of different types. The
value of the passed container *chValue* is merely copied into the array element
defined by the field pointed to by *index*.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   /* Declare and initialize variables */
   ContainerHandle chArray;
   ContainerHandle chDest;
   ContainerHandle chOldValue;
   BOOL bchArrayRef;
   int index[] = { 1,2,0 };

   /* Get array from parameter list. It is expected to */
   /* be the first parameter.                          */
   chArray = _conParam( paramList, 1, &bchArrayRef );

   /* Get old value from array field [1,2]. */
   /* A two dimensional array is expected.  */
   chOldValue = _conArrayGetA( chArray, NULLCONTAINER, index);

   /* Prepare container */
   chDest = _conPutC( NULLCONTAINER, "New Value" );

   /* Store new value to array field [1,2] */
   if (_conArrayPutA( chArray, chDest, index))
   {
     /* Operation unsuccessful... */
     /* ...handle the error.      */
   }

   /* Return old value */
   _conReturn( paramList, chOldValue );

   /* Release containers */
   _conRelease( chArray );
   _conRelease( chDest );
   _conRelease( chOldValue );
}

/* Xbase++ Code */
PROCEDURE Main
   LOCAL aMyArray := { {"A", "A"}, ;
                       {"B", "B"}, ;
                       {"C", "C"}  }

   CLS

   ? aMyArray

   ? MyCAPIFunction( aMyArray )

   ? aMyArray
RETURN
```

#### See also
_conArrayGet()
 

_conArrayGetA()
 

_conNewArray()
 

_conSizeA()
 

_conTypeA()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCharSetIsAnsi()
Checks if the character set of the current thread is of type ANSI.

```
BOOL XPPAPIENTRY _conCharSetIsAnsi()
```

#### Return
This function returns a logical value.

#### Description
The function *_conCharSetIsAnsi()* is used to determine whether the
current thread's character set is of type ANSI. Its return value is a
boolean value, which is TRUE if an ANSI character set is used, otherwise
it is FALSE.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   _retl( paramList, _conCharSetIsAnsi() );
}
```

#### See also
_conGetCharSet()
 

_conCharSetIsOem()
 

_conToAnsiCp()
 

_conToOemCp()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCharSetIsOem()
Checks if the character set of the current thread is of type OEM.

```
BOOL XPPAPIENTRY _conCharSetIsOem()
```

#### Return
This function returns a logical value.

#### Description
The function *_conCharSetIsOem()* is used to determine whether the
current thread's character set is of type OEM. Its return value is a
boolean value, which is TRUE if an OEM character set is used, otherwise
it is FALSE.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   _retl( paramList, _conCharSetIsOem() );
}
```

#### See also
_conGetCharSet()
 

_conCharSetIsAnsi()
 

_conToAnsiCp()
 

_conToOemCp()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetCharSet()
Checks if the character set of the current thread is of type OEM or ANSI.

```
ULONG XPPAPIENTRY _conGetCharSet()
```

#### Return
This function returns one of the values defined in *COLLAT.CH*.

#### Description
The function *_conGetCharSet()* is used to query the type of the current
thread's character set. It returns a value as defined in *COLLAT.CH*. If
the thread's character set is of type OEM, *CHARSET_OEM* is returned. In
case the character set is of type ANSI, *CHARSET_ANSI* is returned.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

#include "collat.ch"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chCollation;

   ULONG ulCollationType = _conGetCharSet();

   switch( ulCollationType )
   { case CHARSET_ANSI:
          chCollation = _conPutC( NULLCONTAINER, "ANSI collation type" );
          break;
     case CHARSET_OEM:
          chCollation = _conPutC( NULLCONTAINER, "OEM collation type" );
          break;
     default:
          chCollation = _conPutC( NULLCONTAINER, "Unknown collation type" );
   }

   _conReturn( paramList, chCollation );

   _conRelease( chCollation );
}
```

#### See also
_conCharSetIsOem()
 

_conCharSetIsAnsi()
 

_conToAnsiCp()
 

_conToOemCp()

#### File info

**Include file**

xppcon.h
collat.ch

**Dynamic library**

XppRt1.dll

---

## _conGetCL()
Copies the value of a string container into a buffer.

```
XPPAPIRET _conGetCL(ContainerHandle chs, ULONG *ulCopy,
                     CHAR *pcBuffer, ULONG ulSize);
```

#### Parameters

**ContainerHandle chs
**

Handle of a container of character string type.

**ULONG *ulCopy
**

Pointer to a ULONG. After the call, this contains the number of
characters which were copied into the buffer.

**CHAR *pcBuffer
**

Pointer to the buffer into which the character string is to be copied.
**Note:**
In Xbase++ character strings may contain NULL characters. However no
NULL character is written at the end of the character string.

**ULONG ulSize
**

Length of the passed buffer. The resulting character string contains a
maximum of *ulSize* characters.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chs* is not a character string. If the return value is NULL, the
operation was successful.

#### Description
The function copies a container of character string type into a buffer.
The copied string can contain NULL characters, however no NULL character
is automatically written at the end of the copied character string.

#### [Top]
```
/*
   Copies the first 10 characters of a character string and then
   terminates with a NULL character.
*/
#include <xppcon.h>

ContainerHandle  hString;
XPPAPIRET        xr;
CHAR             buffer[11];
ULONG            resultLen;

/* Assigns a value to... hString */
xr = _conGetCL(hString, &resultLen, buffer, sizeof(buffer)-1);
if (xr == 0)
{
   /* Terminate with NULL character */
   buffer[resultLen] = '\0';
   /* ... Operations with the buffer */
}

```

#### See also
_conPutC()
 

_conPutCL()
 

_conSizeC()
 

_conRLockC()
 

_conUnlockC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetCurrentField()
Assign the value of a field variable of the current workarea to a container.

```
ContainerHandle __conGetCurrentField(CHAR *field,
                                     ContainerHandle chDest);
```

#### Parameters

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chDest
**

The handle of a container that is to obtain the value of the field variable.

#### Return
This function returns the handle of a container that holds the value of the
field variable.

#### Description
The function *_conGetCurrentField()* is used to assign the value of a
field variable of the current workarea to a container.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetCurrentField( "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetCurrentField( "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetCurrentField( "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetCurrentField( "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN

```

#### See also
_conSetCurrentField()
 

_conGetFieldCC()
 

_conSetFieldCC()
 

_conGetFieldNC()
 

_conSetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetDS()
Writes the content of a date type container into the passed buffer as a
character string.

```
XPPAPIRET _conGetDS(ContainerHandle chd, CHAR pcBuffer[8]);
```

#### Parameters

**ContainerHandle chd
**

Handle to a container of type date.

**CHAR pcBuffer[8]
**

Pointer to the buffer where the date character string is to be written.
The character string is always 8 characters long and is not terminated
with a NULL character.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chd* is not a date. If the return value is NULL, the operation was
successful.

#### Description
_conGetDS() is used to access a date container. The date value is
written as a character string in the format "YYYYMMDD" into the passed
buffer. The year is written with four digits, month and day with two
digits, zero padded if needed (example: 7/22/94 -> "19940722"). The
character string is not terminated with a NULL character. If the
value is a NULL date, the character string is filled with blank spaces.
This behavior corresponds with the Xbase++ function DtoS(), therefore the
date settings of SET DATE have no effect.

#### [Top]
```
/*
   Writes the date value of a container into the buffer as a string.
*/
#include <xppcon.h>

ContainerHandle  hDate;
XPPAPIRET        xr;
CHAR             buffer[9];

/* Assigns a value to ... hDate */

xr = _conGetDS(hDate, buffer);
if (xr == 0)
{
   /* ... Operations with the date string */
}
```

#### See also
_conPutDS()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetFieldCC()
Obtain the value of a field variable of a specified workarea.

```
ContainerHandle _conGetFieldCC(CHAR *warea,
                               CHAR *field,
                               ContainerHandle chDest);
```

#### Parameters

**CHAR* warea
**

The character pointer *warea* contains the alias name of a workarea.

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chDest
**

The handle of a container that will hold the value of the field variable of the
specified workarea. If *NULLCONTAINER* is passed to the function, a new
container will be generated.

#### Return
This function returns the handle of a container that holds the value of the
requested field variable of the specified workarea.

#### Description
This function is used to request the value of a field variable of a specific
workarea.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetFieldCC( "PHONELIST", "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetFieldCC( "PHONELIST", "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetFieldCC( "PHONELIST", "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetFieldCC( "PHONELIST", "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN

```

#### See also
_conGetCurrentField()
 

_conSetCurrentField()
 

_conSetFieldCC()
 

_conGetFieldNC()
 

_conSetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetFieldNC()
Obtain the value of a specific field variable of a certain workarea.

```
ContainerHandle _conGetFieldNC(int warea,
                               CHAR *field,
                               ContainerHandle chDest);
```

#### Parameters

**int warea
**

The integer variable *warea* contains the numeric identifier of the workarea.

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chDest
**

The handle of the container that is to hold the value of the specified field
variable. If *NULLCONTAINER* is passed to the function, a new container for
the requested value will be generated.

#### Return
This function returns a handle to a container that contains the value of the
requested field variable.

#### Description
This function is used to assign the value of specific field variable of a certain
workarea to a container.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetFieldNC( 1, "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetFieldNC( 1, "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetFieldNC( 1, "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetFieldNC( 1, "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN

```

#### See also
_conGetCurrentField()
 

_conSetCurrentField()
 

_conGetFieldCC()
 

_conSetFieldCC()
 

_conSetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetL()
Copies the value of a logical container into a buffer.

```
XPPAPIRET _conGetL(ContainerHandle chl, BOOL *lValue);
```

#### Parameters

**ContainerHandle chl
**

Handle of a container with a logical value

**BOOL *lValue
**

Pointer to a BOOL buffer into which the logical value of the container
is to be written.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chl* is not of logical type. If the return value is NULL the
operation was successful.

#### Description
_conGetL() accesses the value of a logical container. The parameter
*lValue contains TRUE (= 1) or FALSE (= 0) after the call. If the
function returns an error the passed buffer is not changed.

#### [Top]
```
/*
   Reads a logical value and outputs a response to <stdout>
*/
#include <xppcon.h>
#include <stdio.h>

ContainerHandle  hLogic;
XPPAPIRET        xr;
BOOL             logic;

/* Assigns a value to ... hLogic */

xr = _conGetL(hLogic, &logic);
if (xr == 0)
{
   if (logic == 0)
      printf("Incorrect\n");
   else /* logic == 1 */
      printf("Correct\n");
}
```

#### See also
_conPutL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetMember()
Requests the value of a member variable of an Xbase++ object.

```
XPPAPIRET _conGetMember(ContainerHandle chObject,
                        char *mName,
                        ContainerHandle chDest);
```

#### Parameters

**ContainerHandle chObject
**

Handle of a container that contains the Xbase++ object.

**CHAR* mName
**

The character pointer *mName* contains the name of the member variable.

**ContainerHandle chDest
**

Handle of a container that will contain the value of the requested
member variable.

#### Return
This function returns NULL if no error occured, otherwise it returns an
error code which can be checked by *_conLastError()*.

#### Description
The function *_conGetMember()* is used to request the value of a member
variable of an Xbase++ object.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chAnimal1, chAnimal2;
   ContainerHandle chName, chNewName;
   ContainerHandle chParams[2];

   /* Two objects are expected as parameters. */
   chAnimal1 = _conParam( paramList, 1, NULL );
   chAnimal2 = _conParam( paramList, 2, NULL );

   /* Create new container containing new name for object */
   /* and empty container for other object.               */
   chNewName = _conPutC( NULLCONTAINER, "Sheep in wolf clothing" );
   chName = _conNew( NULLCONTAINER );

   /* Retrieve name of object one and set new name for object two. */
   _conGetMember( chAnimal1, "NAME", chName );
   _conSetMember( chAnimal2, "NAME", chNewName );

   /* Prepare method call */
   chParams[0]=chAnimal2;
   chParams[1]=chName;

   /* Call object's method. */
   _conCallMethodPa( chAnimal2, "EAT", 2, chParams );

   /* Return */
   _conReturn( paramList, chName );

   /* Release containers */
   _conRelease( chAnimal1 );
   _conRelease( chAnimal2 );
   _conRelease( chName );
   _conRelease( chNewName );
   _conRelease( chParams );
}

/* Xbase++ code */
CLASS Animal
   EXPORTED:
   VAR Name
   INLINE METHOD Init( cName )
      ::Name := cName
   RETURN self

   INLINE METHOD Eat( cFood )
       ? ::Name, "eats", cFood
   RETURN self
ENDCLASS

PROCEDURE Main
   LOCAL oWolf  := Animal():New( "Wolf" )
   LOCAL oSheep := Animal():New( "Sheep" )

   CLS

   ? MyCAPIFunction( oWolf, oSheep )

   ? oWolf:Name
   ? oSheep:Name
RETURN

```

#### See also
_conSetMember()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetMemvar()
Assign the value of an Xbase++ memvar to a container.

```
ContainerHandle _conGetMemvar(CHAR *name,
                              ContainerHandle chDest);
```

#### Parameters

**CHAR* name
**

The character pointer *name* contains the name of the Xbase++ memvar.

**ContainerHandle chDest
**

Handle of a container that will contain the value of the Xbase++
memvar. If *NULLCONTAINER* is passed, a new container will be created.

#### Return
This function returns the handle of a container holding the value of the requested
memvar.

#### Description
The function *_conGetMemvar()* is used to assign the value of an Xbase++
memvar to a container.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chValueA = _conGetMemvar( "VALUEA", NULLCONTAINER );
   ContainerHandle chValueB = _conGetMemvar( "VALUEB", NULLCONTAINER );

   /* Now swap values. */
   _conSetMemvar( "VALUEA", chValueB );
   _conSetMemvar( "VALUEB", chValueA );

   /* Release containers. */
   _conRelease( chValueA );
   _conRelease( chValueB );
}

/* Xbase++ code */
PROCEDURE Main
   PUBLIC ValueA := 1
   PUBLIC ValueB := 2

   CLS
   ? ValueA, ValueB

   MyCAPIFunction()

   ? ValueA, ValueB
RETURN
```

#### See also
_conSetMemvar()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetND()
Reads the value of a numeric container as a floating point number.

```
XPPAPIRET _conGetND(ContainerHandle chn, double *ndValue);
```

#### Parameters

**ContainerHandle chn
**

Handle of a container with a numeric value.

**double *ndValue
**

Pointer to a buffer of type double into which the value of the numeric
container is to be written.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chn* is not of numeric type. If the return value is NULL the
operation was successful.

#### Description
The function _conGetND() accesses the value of a container of numeric
type. The value is written into a buffer of double type. The data type
double can take any numeric value permitted in Xbase++.

#### [Top]
```
/*
   Determines the numeric value of a container.
*/
#include <xppcon.h>

ContainerHandle  hNumeric;
XPPAPIRET        xr;
double           ndValue;

/* Assigns a value to ... hNumeric */

xr = _conGetND(hNumeric, &ndValue);
if (xr == 0)
{
   /* ... operations with the double value */
}
```

#### See also
_conGetNL()
 

_conPutND()
 

_conPutNL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetNDF()
Reads the value and the default format of a numeric container.

```
XPPAPIRET _conGetNDF(ContainerHandle chn, double *ndValue
                     LONG *intDigits, LONG *decDigits);
```

#### Parameters

**ContainerHandle chn
**

Handle of a container with a numeric value.

**double *ndValue
**

Pointer to a buffer of double type into which the value of the numeric
container is to be written.

**LONG *intDigits
**

Pointer to a buffer into which the desired number places to the left of
the decimal point is to be written. If the number of places to the left
of the decimal point is not defined the furnished value is negative.

**LONG *decDigits
**

Pointer to a buffer into which the desired number of places to the right
of the decimal point is to be written.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chn* is not of numeric type. If the return value is NULL the
operation was successful.

#### Description
The function _conGetNDF() returns the value of a container of numeric
type, along with information about the desired formatting for output of
this value. The returned number of places before and after the decimal
point give no information about the actual values before and after the
decimal point.

#### [Top]
```
/*
   Determines the value and the format of a numeric container.
*/
#include <xppcon.h>
#include <stdio.h>
ContainerHandle  chNumeric;
LONG             nIntgDigits, nDecDigits;
XPPAPIRET        xr;
double           ndValue;

/* Assigns a value to ... hNumeric */

xr = _conGetNDF(hNumeric, &ndValue, &nIntgDigits, &nDecDigits);
if (xr == 0)
{
   /* Output of the value of the number in the default format:  */
   printf(buffer,"%*.*f\n", nIntgDigits, nDecDigits, ndValue);
}
```

#### See also
_conGetND()
 

_conGetNL()
 

_conPutND()
 

_conPutNDF()
 

_conPutNL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conGetNL()
Return the value of a numeric container as an integer.

```
XPPAPIRET _conGetNL(ContainerHandle chn, LONG *nlValue);
```

#### Parameters

**ContainerHandle chn
**

Handle of a container with numeric value.

**LONG *nlValue
**

Pointer to a buffer of LONG type into which the value of the numeric
container is written.

#### Return
The return value is NULL if the operation was successful. The function
returns an error code (XPP_ERR_...) when the container *chn* is not
of numeric type or the numeric value can not be represented as LONG.

#### Description
_conGetNL() is used like _conGetND to read a numeric value of a
container. The buffer is of the LONG type. When the numeric value has
decimal places they are truncated.

**Note:**

The numeric type in Xbase++ can contain values that can not be
represented in a LONG. If this occurs, an error is returned and the
buffer is not changed. In this case, *_conGetND()* can be used to
determine the value.

#### [Top]
```
/*
   Determines the numeric value of a container as LONG.
*/
#include <xppcon.h>

ContainerHandle  hNumeric;
XPPAPIRET        xr;
LONG             nlValue;

xr = _conGetNL(hNumeric, &nlValue);
if (xr == 0)
{
   /* ... Operations with the LONG value */
}

```

#### See also
_conGetND()
 

_conGetNDF()
 

_conPutND()
 

_conPutNL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conLastError()
Determines the error code of the last operation.

```
XPPAPIRET _conLastError();
```

#### Return
The function returns an error code (XPP_ERR_...).

#### Description
_conLastError() is used to determine the error code for functions that
return no error code. These are the functions for creating containers
(_conNew...()) and for modifying containers (_conPut...()). When no
error has occurred during the last called function, the return value of
_conLastError() is undefined.

#### [Top]
```
/*
   Produces an array with 2 x 5000 elements and determines the error if
  the operation fails.
*/
#include <xppcon.h>

ContainerHandle  hArray;
XPPAPIRET        xr;

hArray = _conNewArray(2, 2, 5000);
if (hArray == NULLCONTAINER)
{
   xr = _conLastError();
   /* ... error handling */
}
else
{
   /* ... operations with the array container */

   _conRelease(hNew);
}

```

#### See also
_conNew()
 

_conPutC()
 

_conPutCL()
 

_conPutDS()
 

_conPutL()
 

_conPutND()

#### File info

**Include file**

xppcon.h
error.ch

**Dynamic library**

XppRt1.dll

---

## _conNew()
Copies a container or produces a NIL container.

```
ContainerHandle _conNew(ContainerHandle chx);
```

#### Parameters

**ContainerHandle chx
**

Handle of a container of any type or NULLCONTAINER.

#### Return
Returns the handle of the container created or the value NULLCONTAINER
when an error has occurred.

#### Description
A new container is created with _conNew(). If the parameter has the
value NULLCONTAINER, a NIL container is created. If the parameter is the
handle of an existing container, a copy of this container is made.

**Note:**

Each container created with _conNew() or another _conNew...() function
must be released with _conRelease() when it is no longer needed. If it
is not released, memory space is lost which can not be recovered by the
garbage collector.

#### [Top]
```
/*
   Produces a new NIL container
*/
#include <xppcon.h>

ContainerHandle  hNew;
XPPAPIRET        xr;

hNew = _conNew(NULLCONTAINER);
if (hArray == NULLCONTAINER)
{
   xr = _conLastError();
   /* ... error handling */
}
else
{
   /* ... operations with the Nil container */

   _conRelease(hNew);
}

```

#### See also
_conLastError()
 

_conNewArray()
 

_conRelease()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conNewArray()
Produces a new array container.

```
ContainerHandle _conNewArray(ULONG ulDim, ...);
```

#### Parameters

**ULONG ulDim
**

Number of dimensions of the new array (at least 1).

**. . .
**

The remaining arguments must be of the ULONG type and indicate the
number of elements in each array dimension.
**Note:**
There must be exactly as many values indicated as there are dimensions
defined with <ulDim>.

#### Return
Returns the handle of a new array container when the operation is
successful. The function returns NULLCONTAINER when insufficient memory
is available for the new array container.

#### Description
A new container of the type array is created with _conNewArray(). The
array created can have any number of dimensions and any number of
elements in each dimension. The theoretic limit is ULONG_MAX (=
4,294,967,295). Very large arrays may significantly slow down the
garbage collection.

**Note:**

Each container created with the *_conNewArray()* function must be
released with *_conRelease()* when it is no longer needed. If it
is not released, memory space is lost which can not be recovered
by the garbage collector.

#### [Top]
```
/*
   Creates an array with 1 x 2 x 10000 elements and
   determines the error if the operation fails.
*/
#include <xppcon.h>

ContainerHandle  hArray;
XPPAPIRET        xr;

hArray = _conNewArray(3, 1, 2, 10000);
if (hArray == NULLCONTAINER)
{
   xr = _conLastError();
   /* ... error handling */
}
else
{
   /* ... operations with the array container */

   _conRelease(hNew);
}

```

#### See also
_conLastError()
 

_conNew()
 

_conRelease()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conParam()
Returns a container handle for an Xbase++ parameter.

```
ContainerHandle _conParam(XppParamList pList, ULONG ulIndex,
                          BOOL *pbRef);
```

#### Parameters

**XppParamList pList
**

Pointer to Xbase++ parameter list through which the parameters are
accessed.

**ULONG ulIndex
**

Position of the parameter for which a container handle is to
be returned. Parameters are numbered beginning with 1.

**BOOL *pbRef
**

Pointer to a BOOL buffer which is set to TRUE when the parameter was
passed by reference. The pointer may also be NULL. In this case the
function will create a copy of the parameter even if it is passed
by reference.

#### Return
The function returns the container handle of a parameter. If the
corresponding parameter is not passed to your function a NIL-container
will be returned. The returned container handle is normally a copy
which has to be freed with *_conRelease()*. The only exception are
reference parameters. As long as *pbRef* is not NULL there is no
new container created for parameters which are passed by reference.
So for reference parameters it is not allowed to call *_conRelease()*!
If the parameter can not be furnished due to any errors, a NULLCONTAINER
is returned.

#### Description
*_conParam()* allows access to the parameters which were passed to the C
function from within the Xbase++ program. The container handle furnished
by this function can be used to read and write the value of the
parameter using the _conGet...() and _conPut...() functions.

Since it can not be determined later (from the container alone) whether
the Xbase++ parameter was passed by reference, this information can be
determined by using the additional argument *pbRef*. When no error
occurs, after the call this buffer contains TRUE if the parameter was
passed by reference and otherwise contains FALSE. If *pbRef* is not
used (i.e. NULL) *_conParam* will always return a copy which has to
be freed with *_conRelease()* even if the parameter was passed by
reference. If *pbRef* is used you have always to check that the
parameter is not passed by reference before you call *_conRelease()*.

#### Splitting of an event code [Top]
```
#include <ctype.h>        /* isupper(), iscntrl(), tolower() */
#include "xpppar.h"
#include "xppcon.h"

#define xbeK_KeyMask            0x0000FFFF // extract pure key code
#define xbeK_Virtual            0x00010000 // flag for special keys
#define xbeK_Shift              0x00020000
#define xbeK_Alt                0x00040000
#define xbeK_Ctrl               0x00080000

#define xbeB_Event              0x00100000
#define xbeB_PartEvent          0x00200000
#define xbeP_User               0x08000000

/*
   splitEvent( nEvent, [@isShift], [@isCntrl], [@isAlt],
               [@isVirtual], [@isSpecialEvent] ) -> nKeyCode

    Note: to use isupper(), iscntrl() and tolower() the
    C-Library has to be initialised first!
*/
XPPRET XPPENTRY splitEvent( XppParamList paramList )
{
   ULONG           event;
   ULONG           key;
   ContainerHandle chFlag;
   BOOL            isRef;

   /*
      read parameter with event code
   */
   event = _parnl( paramList, 1 );
   /*
      get shift and control state of alphabetic characters
   */
   key = event & xbeK_KeyMask;
   if (! (event & (xbeK_Virtual|xbeB_Event|xbeB_PartEvent|xbeP_User)))
   {
      if (isupper(key))
      {
         key = tolower(key);
         event |= xbeK_Shift;
      }
      if (iscntrl(key))
      {
         key = 'a'-1 + key;
         event |= xbeK_Ctrl;
      }
   }
   /* SHIFT-Key ? */
   chFlag = _conParam( paramList, 2, &isRef );
   if (! isRef)
   {
      _conRelease( chFlag );
   }
   else
   {
      _conPutL( chFlag, event & xbeK_Shift );
   }
   /* CONTROL-Key ? */
   chFlag = _conParam( paramList, 3, &isRef );
   if (! isRef)
   {
      _conRelease( chFlag );
   }
   else
   {
      _conPutL( chFlag, event & xbeK_Ctrl );
   }
   /* ALTERNATE-Key ? */
   chFlag = _conParam( paramList, 4, &isRef );
   if (! isRef)
   {
      _conRelease( chFlag );
   }
   else
   {
      _conPutL( chFlag, event & xbeK_Alt );
   }
   /* Special-Key ? (Function-Keys, Cursor-Keys, ...) */
   chFlag = _conParam( paramList, 5, &isRef );
   if (! isRef)
   {
      _conRelease( chFlag );
   }
   else
   {
      _conPutL( chFlag, event & xbeK_Virtual );
   }
   /* Special Event ? (Mouse events, Xbase-Part events, ... ) */
   chFlag = _conParam( paramList, 6, &isRef );
   if (! isRef)
   {
      _conRelease( chFlag );
   }
   else
   {
      _conPutL( chFlag, event & (xbeB_Event|xbeB_PartEvent|xbeP_User) );
   }

   _retnl( paramList, key);
}
```

#### See also
_conReturn()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPut()
Assigns the value of a container to another container.

```
ContainerHandle _conPut(ContainerHandle chDest, ContainerHandle chSrc);
```

#### Parameters

**ContainerHandle chDest
**

Handle of the destination container or NULLCONTAINER.

**ContainerHandle chSrc
**

Handle of the container whose value is to be copied or NULLCONTAINER.

#### Return
Returns the passed (*chDest*) or a newly created container handle.
The return value is NULLCONTAINER if an error has occurred.

#### Description
Using this function an available container can be assigned the value of
another container regardless of its type. When the passed container
handle *chDest* has the value NULLCONTAINER, a new container is
created as if calling *_conNew()*. If *chSrc* is NULLCONTAINER the
value of the destination container will be NIL.

**Note:**

When a new container is created, it must be released with _conRelease()
when it is no longer needed.

#### [Top]
```
/*
   Assignment of any container value to a parameter:
*/
#include <xppcon.h>

ContainerHandle  hSrc;
ContainerHandle  hDest;
BOOL             isRef;
XPPAPIRET        xr;

hSrc = _conPutC(NULLCONTAINER,
                "This container has a string");

hDest = _conParam(<pList>, 1, &isRef);

if (hSrc == NULLCONTAINER || hDest == NULLCONTAINER
    || !isRef
    || _conPut(hDest, hSrc) == NULLCONTAINER)
{
   xr = _conLastError();
   /* ... error handling */

   /*
      release parameter container
      (if not passed by reference)
   */
   if (hDest != NULLCONTAINER  &&  !isRef)
      _conRelease(hDest);
}
else
   conRelease(hSrc);

```

#### See also
_conLastError()
 

_conNew()
 

_conPutEmptyData()
 

_conRelease()
 

_conReturn()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutC()
Assigns a NULL terminated character string to a container or creates a
string container.

```
ContainerHandle _conPutC(ContainerHandle ch, CHAR *pcString);
```

#### Parameters

**ContainerHandle ch
**

Handle of a container or NULLCONTAINER.

**CHAR *pcString
**

Pointer to a NULL terminated string which is copied into the container.

#### Return
Returns the passed container handle or a newly created container handle.
The return value is NULLCONTAINER if an error occurs.

#### Description
Using this function, not only can a string value be assigned to an
available container, but a new container can be created. When the passed
container handle has the value NULLCONTAINER, a new container is
created. Otherwise the value of the passed container is changed. The C
string that is passed is copied into the container up to the first NULL
character.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Creates a container of character type:
*/
#include <xppcon.h>

ContainerHandle  hString;
XPPAPIRET        xr;

hString = _conPutC(NULLCONTAINER,
                   "This is the value of the new container");
if (hString != NULLCONTAINER)
{
   /* ... operations with the container */

   _conRelease(hString);
}
else
{
   xr = _conLastError();
   /* ... error handling */
}

```

#### See also
_conGetCL()
 

_conLastError()
 

_conPutCL()
 

_conRelease()
 

_conWLockC()
 

_conUnlockC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutCL()
Assigns a character string with an explicit length to a container or
produces a new string container.

```
ContainerHandle _conPutCL(ContainerHandle ch,
                          CHAR *pBuffer, ULONG ulSize);
```

#### Parameters

**ContainerHandle ch
**

Handle of a container or NULLCONTAINER.

**CHAR *buffer
**

Pointer to any character string which is copied into the
container.

**ULONG ulSize
**

Length of the character string.

#### Return
Returns either the passed container handle or a handle to a new
container. The return value is NULLCONTAINER if an error occurrs.

#### Description
The function _conPutCL() is used to assign a character string of
explicit length to a container. The character string is copied up to the
indicated length, including any contained NULL characters. When the
passed container handle has the value NULLCONTAINER, a new container is
created. Otherwise, the value of the passed container is changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Creates a container with data of character type.
*/
#include <xppcon.h>

ContainerHandle  hString;
CHAR             cBuffer[100];
XPPAPIRET        xr;

/* ... initialization of the buffer with any data */

hString = _conPutCL(NULLCONTAINER, cBuffer, sizeof(cBuffer));
if (hString != NULLCONTAINER)
{
   /* ... operations with the container */

   _conRelease(hString);
}
else
{
   xr = _conLastError();
   /* ... error handling */
}
```

#### See also
_conGetCL()
 

_conLastError()
 

_conPutC()
 

_conRelease()
 

_conWLockC()
 

_conUnlockC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutDS()
Assigns a character string as a date value to a container or produces a
new date container.

```
ContainerHandle _conPutDS(ContainerHandle ch, CHAR pcBuffer[8]);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container or NULLCONTAINER.

**CHAR pcBuffer[8]
**

Pointer to the date character string which is to be assigned to the
container. Only the first 8 characters are used.

#### Return
Returns either the passed container handle or a handle to a new
container. The return value is NULLCONTAINER if an error occurrs.

#### Description
_conPutDS() is used to assign a date value to a container. The date
value in the passed buffer must be a character string in the format
"YYYYMMDD". This format is independent of the actual system date format
setting. The year is formatted with 4 digits, month and day each with
two digits with leading zeros (example: 7/22/94 -> "19940722"). Any
additional characters in the character string are ignored. If the passed
character string is not a valid date, a NULL date is passed to the
container.

When the passed container handle has the value NULLCONTAINER, a new date
container is created. Otherwise, the date value is assigned to the
passed container.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Produces a new date container.
*/
#include <xppcon.h>
#include <stdio.h>

ContainerHandle  hDate;
CHAR             buffer[9];
int              year = 1994,
                 month = 7,
                 day = 29;
XPPAPIRET        xr;

sprintf(buffer,"%04%02%02", year, month, day);
hDate = _conPutDS(hDate, buffer);

if (hDate != NULLCONTAINER)
{
   /* ... operations with the date container */

   _conRelease(hDate);
}
else
{
   xr = _conLastError();
   /* ... error handling */
}

```

#### See also
_conGetDS()
 

_conLastError()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutEmptyData()
Store the default null value of the passed datatype to its container.

```
ContainerHandle _conPutEmptyData(ContainerHandle chDest,
                              ULONG xppType,
                              LONG length,
                              LONG decs);
```

#### Parameters

**ContainerHandle chDest
**

Handle of a container that will contain the null value. If
NULLCONTAINER is passed, a new container will be created.

**ULONG xppType
**

Xbase++ datatype of the null value. Datatypes are defined in types.ch.

**LONG length
**

In case the Xbase++ datatype is a memo field or a character string,
this parameter is used to determine the length of the empty string
that shall be created.

**LONG decs
**

If the specified Xbase++ datatype is a numeric type, this parameter
is used to determine the amount of decimals of the empty value.

#### Return
This function returns a container containing the new value.

#### Description
The function *_conPutEmptyData()* is used to assign a default null value
of a certain Xbase++ datatype to a container. If a null value for the
Xbase++ datatypes "C" or "M" is to be created, the resulting container
will contain an empty string of a specified length. Logical values will
default to .F. (FALSE). The date datatype will be emptied, and numeric
values will default to zero.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chTemp;
   ContainerHandle chResult = _conNewArray( 1, 4 );

   /* Create NULL values.*/
   chTemp = _conPutEmptyData( NULLCONTAINER, XPP_CHARACTER, 10, 0 );
   if(_conArrayPut( chResult, chTemp, 1, 0 ))
   { /* Error handling... */
   }

   chTemp = _conPutEmptyData( chTemp, XPP_LOGICAL, 0, 0 );
   if(_conArrayPut( chResult, chTemp, 2, 0 ))
   { /* Error handling... */
   }

   chTemp = _conPutEmptyData( chTemp, XPP_DATE, 0, 0 );
   if(_conArrayPut( chResult, chTemp, 3, 0 ))
   { /* Error handling... */
   }

   chTemp = _conPutEmptyData( chTemp, XPP_NUMERIC, 10, 0 );
   if(_conArrayPut( chResult, chTemp, 4, 0 ))
   { /* Error handling... */
   }

   /* Return created array. */
   _conReturn( paramList, chResult );

   /* Release containers. */
   _conRelease( chTemp );
   _conRelease( chResult );
}

```

#### See also
_conPut()

#### File info

**Include file**

xppcon.h
types.ch

**Dynamic library**

XppRt1.dll

---

## _conPutL()
Assigns a logical value to a container or creates a new logical
container.

```
ContainerHandle _conPutL(ContainerHandle ch, BOOL lValue);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container or NULLCONTAINER.

**BOOL lValue
**

Logical value (TRUE or FALSE).

#### Return
Returns either the passed or the newly created container handle. The
return value is NULLCONTAINER if an error occurs.

#### Description
_conPutL() is used to assign a logical value to a container. When the
passed container handle has the value NULLCONTAINER, a new logical
container is created. Otherwise the value of the passed container is
changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Returns a logical value as a return value to Xbase++.
*/
#include <xppcon.h>

ContainerHandle  hLogic;
BOOL             logic;

/* Assigns ... logic a value */

hLogic = _conPutL(NULLCONTAINER, logic);
if (hLogic != NULLCONTAINER)
{
   _conReturn(<pList>, hLogic);
   _conRelease(hLogic);
}
else
{
   /* error occurred: return NIL */
   _conReturn(<pList>, NULLCONTAINER);
}
return;

```

#### See also
_conGetL()
 

_conLastError()
 

_conReturn()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutML()
Assigns a memo character string with explicit length to a container or
produces a new memo container.

```
ContainerHandle _conPutML(ContainerHandle ch,
                          CHAR *pBuffer, ULONG ulSize);
```

#### Parameters

**ContainerHandle ch
**

Handle of a container or NULLCONTAINER.

**CHAR *pBuffer
**

Pointer to any character string which is to be copied into the
container.

**ULONG ulSize
**

Length of the character string.

#### Return
Returns either the passed container handle or the handle to a new
container. The return value is NULLCONTAINER if an error occurs.

#### Description
The function _conPutML() is used like _conPutCL() to assign a character
string with explicit length to a container. The container is of memo
type. This function is normally needed only for databases which support
memo fields. Note that no corollary function _conGetML() exists. Since
internally no difference exists between the memo type and character
string type, _conGetCL() can be used as the corollary function to
_conPutCL().

The character string is copied up to the indicated length including any
NULL characters. When the container handle passed to _conPutML() has the
value NULLCONTAINER, a new container is created. Otherwise, the value of
the passed container is changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Creates a container of memo type.
*/
#include <xppcon.h>

ContainerHandle  hString;
CHAR             cBuffer[100];
XPPAPIRET        xr;

/* ... initialization of the buffer with any data */

hString = _conPutML(NULLCONTAINER, cBuffer, sizeof(cBuffer));
if (hString != NULLCONTAINER)
{
   /* ... operations with the container */

   _conRelease(hString);
}
else
{
   xr = _conLastError();
   /* ... error handling */
}
```

#### See also
_conGetCL()
 

_conLastError()
 

_conPutC()
 

_conRelease()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutND()
Assigns a floating point number to a container or produces a new numeric
container.

```
ContainerHandle _conPutND(ContainerHandle ch, double nfValue);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container or NULLCONTAINER.

**double nfValue
**

New numeric value of the container.

#### Return
Returns either the passed or the new container handle. The return value
is NULLCONTAINER if an error occurs.

#### Description
_conPutND() is used to assign a numeric value to a container. When the
passed container handle has the value NULLCONTAINER a new numeric
container is created. Otherwise the value of the passed container is
changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Returns a floating point number as a return value to Xbase++.
*/
#include <xppcon.h>

ContainerHandle  hNumeric;
double           nfValue;

/* Calculate ... nfValue  */

hNumeric = _conPutND(NULLCONTAINER, nfValue);
if (hNumeric != NULLCONTAINER)
{
   _conReturn(<pList>, hNumeric);
   _conRelease(hNumeric);
}
else
{
   /* error occurred: return Nil. */
   _conReturn(<pList>, NULLCONTAINER);
}

```

#### See also
_conGetND()
 

_conGetNDF()
 

_conGetNL()
 

_conLastError()
 

_conPutNL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutNDF()
Assigns a floating point number with a predefined format to a container
or produces a new numeric container.

```
ContainerHandle _conPutNDF(ContainerHandle ch, double nfValue
                           LONG intDigits, LONG decDigits);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container or NULLCONTAINER.

**double nfValue
**

New numeric value of the container.

**LONG intDigits
**

Number of desired places to the left of decimal point for output of the
value. To indicate that no places to the left of the decimal are
desired, pass a -1 for this argument.

**LONG decDigits
**

Number of desired places to the right of the decimal point for
output of the value.

#### Return
Returns either the passed container handle or the container handle of
the newly created container. The return value is NULLCONTAINER if an
error occurs.

#### Description
_conPutNDF() is used to assign a numeric value with a predefined output
format to a container. This function is needed with databases which
define a specified format for numeric values. When the passed container
handle has the value NULLCONTAINER, a new numeric container is created.
Otherwise the value of the passed container is changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Returns a floating point number with a specified number of places to
   the right of the decimal point as a return value to Xbase++.
*/
#include <xppcon.h>

ContainerHandle  hNumeric;
double           nfValue;
LONG             nDecDigits;

/* ... Calculates nfValue and nDecDigits */

hNumeric = _conPutNDF(NULLCONTAINER, nfValue, -1, nDecDigits);
if (hNumeric != NULLCONTAINER)
{
   _conReturn(<pList>, hNumeric);
   _conRelease(hNumeric);
}
else
{
   /* Error occurred: return NIL. */
   _conReturn(<pList>, NULLCONTAINER);
}

```

#### See also
_conGetND()
 

_conGetNDF()
 

_conGetNL()
 

_conLastError()
 

_conPutND()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conPutNL()
Assigns a long integer to a container or produces a new numeric
container.

```
ContainerHandle _conPutNL(ContainerHandle ch, LONG nlValue);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container or NULLCONTAINER.

**LONG nlValue
**

New long integer value of the container.

#### Return
Returns either the passed container handle or the container handle of
the newly created container. The return value is NULLCONTAINER if an
error occurs.

#### Description
_conPutND() is used to assign a numeric value to a container. When the
passed container handle has the value NULLCONTAINER, a new numeric
container is created. Otherwise the value of the passed container is
changed.

**Note:**

When a new container is created, it must be released with _conRelease()
as soon as it is no longer needed.

#### [Top]
```
/*
   Returns an integer value as the return value to Xbase++.
*/
#include <xppcon.h>

ContainerHandle  hNumeric;
LONG             nlValue;

/* ... Calculates nlValue */

hNumeric = _conPutNL(NULLCONTAINER, nlValue);
if (hNumeric != NULLCONTAINER)
{
   _conReturn(<pList>, hNumeric);
   _conRelease(hNumeric);
}
else
{
   /* error occurred: return NIL. */
   _conReturn(<pList>, NULLCONTAINER);
}

```

#### See also
_conGetND()
 

_conGetNDF()
 

_conGetNL()
 

_conLastError()
 

_conPutND()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conRelease()
Releases the memory space of a container which is no longer needed.

```
XPPAPIRET _conRelease(ContainerHandle ch);
```

#### Parameters

**ContainerHandle ch
**

Handle of any container.

#### Return
The function returns an error code (XPP_ERR_...) when the passed
container handle could not be released. If the return value is NULL the
operation was successful.

#### Description
The function _conRelease() releases the memory space of container
objects. It must be called for each container which is created with the
container API. New containers can be created not only from the
_conNew...() functions, but also from the _conPut...() functions and
from _conArrayGet(). The release of a container handle produces only one
error: when the passed value is not a container handle of an existing
container. After its release the container handle can no longer be used.

**Note:**
The function *_conParam()* does not create a new container for
reference parameters. Therefore if *pbRef* is used you have
to check that the parameter is not passed by reference before you
call *_conRelease()*.

#### [Top]
```
/*
   Creates array with 10 elements and assigns the numerical value 42 to
   the 10th element.
*/
#include "xppcon.h"

XPPAPIRET       xr;
ContainerHandle hArray,
                hValue;

hArray = _conNewArray(1, 10);

if (hArray != NULLCONTAINER)
{
   /* Produces numeric container */
   hValue = _conPutNL(NULLCONTAINER, 42);

   xr = _conArrayPut(hArray, hValue, 10, 0);
   if (xr != 0)
   {
      /* ... error handling */
   }
   /* ... */

   if (hValue != NULLCONTAINER)
      _conRelease(hValue);

   _conRelease(hArray);
}

```

#### See also
_conArrayGet()
 

_conNew()
 

_conNewArray()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conResizeC()
Change the length of a character string container.

```
XPPAPIRET _conResizeC(ContainerHandle chs, ULONG ulNewSize);
```

#### Parameters

**ContainerHandle chs
**

Handle of a container of character string type.

**ULONG ulNewSize
**

New length of the character string.

#### Return
The function returns an error code (XPP_ERR_...) when the container is not of
character type, if not enough memory is availiable or the container was locked
before. On success, the returned value is NULL and the length of the string
is changed.

#### Description
This function can together with *_conWLockC()* be used to manipulate character
strings directly. First you can use *_conResizeC()* to define the length of
a string container. Then you can lock the string with *_conWLockC()* and write
its content. If the string length is increased with *_conResizeC()* the old
content will be preserved and addtional bytes will be of undefined content.
If the new length is shorter the string is truncated at the end.

Note that a call with a locked container will be rejected because the location
in memory may change and thus the previous returned pointer would be invalid.

#### Return all environment entries as string or array [Top]
```
#define INCL_DOSPROCESS         /* for PTIB, PPIB */
#include <os2.h>                /* DosGetInfoBlocks() */
#include <string.h>             /* strlen(), strcat() */
#include "xpppar.h"
#include "xppcon.h"

#define CRLF       "\x0D\x0A"
/*
    FT_GETE( [ @<xResultVar> ] ) -> nEntries

    The environment entries will be returned in the reference
    parameter one whose type defines the return type.
    The returned value is the number of environments entries.
*/
XPPRET XPPENTRY FT_GETE( XppParamList paramList )
{
   PTIB            ptib;
   PPIB            ppib;
   CHAR           *pEnviron;
   CHAR           *pc;
   ContainerHandle chParam;
   BOOL            isRef;
   ULONG           returnType = XPP_UNDEF;
   ULONG           numEntries = 0;
   ULONG           totalSize = 0;
   ULONG           i;

   /*
      Get the environment pointer of the current process.
      The format of the environment string is:
      <name>'='<value>'\0' ... <name>'='<value>'\0''\0'
   */
   DosGetInfoBlocks(&ptib, &ppib);
   pEnviron = ppib->pib_pchenv;

   /*
      get reference parameter and check which kind of return is desired.
   */
   chParam = _conParam( paramList, 1, &isRef );
   if ( chParam != NULLCONTAINER )
   {
      if (isRef)
         _conType( chParam, &returnType );
      else
         _conRelease( chParam );
   }
   /*
      count number of environment entries and
      total length of all environment strings
   */
   pc = pEnviron;
   while (*pc != '\0')
   {
      i = strlen(pc);
      totalSize += i;
      pc += i+1;
      numEntries++;
   }

   if ( XPP_IS_CHAR(returnType) )
   {
      /*
         copy the entries into the string and separate them with CR/LF
      */
      totalSize += 2*numEntries + 1;
      if (! _conResizeC( chParam, totalSize )
          && ! _conWLockC( chParam, &pc, &totalSize ))
      {
         *pc = '\0';
         while (*pEnviron != '\0')
         {
            strcat(pc, pEnviron);
            strcat(pc, CRLF);
            pEnviron += strlen(pEnviron)+1;
         }
         _conUnlockC( chParam );
      }
   }
   else if ( XPP_IS_ARRAY( returnType ) )
   {
      /*
         copy the entries into the array
         (If the array has not enough elements the
         errors are just ignored)
      */
      i = 1;
      while (*pEnviron != '\0')
      {
         _storc( pEnviron, paramList, 1, i, 0 );
         pEnviron += strlen(pEnviron)+1;
         i++;
      }
   }
   /*
      return value is always the total number of entries
   */
   _retnl( paramList, numEntries );
}
```

#### See also
_conSizeC()
 

_conWLockC()
 

_conUnlockC()
 

_conPutC()
 

_conPutCL()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conRestWArea()
Restore the old workarea using its numeric identifier.

```
XPPAPIRET _conRestWArea(int oldWArea);
```

#### Parameters

**int oldWArea
**

The integer variable *oldWArea* contains the numeric identifier of the old workarea.

#### Return
This function returns NULL in case no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
This function is used to restore the old workarea using its numeric identifier.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */

   if(_conRestWArea( (int)1 ))
   { /* Error handling... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aDb1Struct := { {"NR",    "C",  5, 0}, ;
                         {"NAME",  "C", 30, 0}  }
   LOCAL aDb2Struct := { {"NR",    "C",  5, 0}, ;
                         {"PHONE", "C", 30, 0}  }

   CLS

   DbCreate( "DB1", aDb1Struct )
   DbCreate( "DB2", aDb2Struct )

   USE DB1 NEW EXCLUSIVE
   USE DB2 NEW EXCLUSIVE

   ? Select(), Alias()

   MyCAPIFunction()

   ? Select(), Alias()
RETURN
```

#### See also
_conSetCWArea()
 

_conSetIWArea()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conReturn()
Defines the value returned by the function to Xbase++.

```
XPPAPIRET _conReturn(XppParamList pList, ContainerHandle chx);
```

#### Parameters

**XppParamList pList
**

Xbase++ Parameter pointer through which the parameter list is
accessed.

**ContainerHandle chx
**

Handle of a container with any value or NULLCONTAINER.

#### Return
Returns NULL when the operation was successful. The function returns an
error code (XPP_ERR_...) when the Xbase++ return value could not be set.

#### Description
_conReturn() is used to set the return value a function sends to the
calling Xbase++ application. If NULLCONTAINER is passed instead of a
container handle, the return value is set to NIL. _conReturn() does not
end the actual function but merely establishes its return value.

**Note:**

In order to insure correct operation, a return value should always be
specified. In Xbase++, procedures are defined as functions which return
NIL. But there may be only one call to one of the return functions
(*_ret...()* or *_conReturn*). After the call an access to
other C-API functions is not allowed any more and the function should
return immediately. An exception is the call to _conRelease() which
releases the ContainerHandle passed to _conReturn().

#### [Top]
```
/*
   Returns a logical value as a return value to Xbase++.
*/
#include <xppcon.h>

ContainerHandle  hLogic;
BOOL             logic;

/* ... assigns value to new logic type container */

hLogic = _conPutL(NULLCONTAINER, logic);
if (hLogic != NULLCONTAINER)
{
   _conReturn(<pList>, hLogic);
   _conRelease(hLogic);
}
else
{
   /* Error occurred: return NIL. */
   _conReturn(<pList>, NULLCONTAINER);
}
return;

```

#### See also
_conParam()
 

_conPut()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conRLockC()
Locks a string container for direct read access.

```
XPPAPIRET _conRLockC(ContainerHandle chs, CHAR **ppstr,
                     ULONG *pulSize);
```

#### Parameters

**ContainerHandle chs
**

Handle of a container of character string type.

**CHAR **ppstr
**

Buffer for the returned pointer to the character string. The string is not
copied, but *Fppstr* points to the internal representation of the string.
The pointer may be used for reading only. It is not allowed to change the
string!

**ULONG *pulSize
**

Pointer to a ULONG. After the call, this contains length of the string
*F*ppstr* points to.
**Note:**
In Xbase++ character strings may contain NULL characters.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chs* is not a character string or if the read access failed (e.g.
if there is already a write-lock on the container). If the return
value is NULL, the operation was successful.

#### Description
This function is used to read the value of a string container without
copying the string into a buffer. However, the returned string pointer may
never be used to change the string. There may be several containers
which share the same internal string representation. After the value was
read, the lock has to be removed with *_conUnlock()*. This should be done
as soon as possible, because the garbage collector may be blocked otherwise.

Please note, that a NULL character is guaranteed after the end of the
string but the string itself may contain NULL characters too.

**Important:**
If the container locked with *_conRLockC()* is a reference container
returned from *_conParam()*, the unlock has to be done before one of
the return functions (_ret...() or _conReturn()) is called! This
restriction is valid only for reference containers and not for other
parameter containers or locally created containers.

#### Retrieve the number of occurances of one string within another [Top]
```
#include <ctype.h>        /* toupper() */
#include "xpppar.h"
#include "xppcon.h"
/*
   FT_NOOCCUR( <cSuchDies>, <cHierDrin>
               [, <lIgnoriereCase> ] )     -> <nAnzahl>
*/
XPPRET XPPENTRY FT_NOOCCUR( XppParamList paramList )
{
   ContainerHandle  chSearchFor;
   BOOL             sfRef;
   CHAR            *psf;
   ULONG            sfLen;
   ContainerHandle  chSearchIn;
   BOOL             siRef;
   CHAR            *psi;
   ULONG            siLen;
   BOOL             ignoreCase;
   ULONG            count = 0;
   ULONG            i;

   /*
      Get the parameters (the 3rd parameter is optional and
      as the default is FALSE we just use the _parl() function)
   */
   chSearchFor = _conParam( paramList, 1, &sfRef );
   chSearchIn = _conParam( paramList, 2, &siRef );
   ignoreCase = _parl( paramList, 3 );
#define CHRNEQ(a,b) (ignoreCase ? toupper(a) != toupper(b) : (a) != (b))

   /*
      lock both string parameters for read access
   */
   if (chSearchFor != NULLCONTAINER
       &&  chSearchIn != NULLCONTAINER
       &&  ! _conRLockC( chSearchFor, &psf, &sfLen ))
   {
      if (sfLen != 0  &&  ! _conRLockC( chSearchIn, &psi, &siLen ))
      {
         /*
            search psf within psi
         */
         while (siLen >= sfLen)
         {
            if (CHRNEQ(*psf, *psi))
            {
               psi++;
               siLen--;
            }
            else
            {
               for( i=1; i<sfLen; i++ )
                  if (CHRNEQ(psf[i], psi[i]))
                     break;
               if (i != sfLen)
               {
                  psi++;
                  siLen--;
               }
               else
               {
                  count++;
                  psi += sfLen;
                  siLen -= sfLen;
               }
            }
         }
         /*
            unlock read access of parameters
         */
         _conUnlockC( chSearchIn );
      }
      _conUnlockC( chSearchFor );
   }
   /*
      release parameter containers (if neccessary)
      and set return value
   */
   if (chSearchFor != NULLCONTAINER && !sfRef)
      _conRelease(chSearchFor);
   if (chSearchIn != NULLCONTAINER && !siRef)
      _conRelease(chSearchIn);

   _retnl( paramList, count );
}
```

#### See also
_conGetCL()
 

_conSizeC()
 

_conWLockC()
 

_conUnlockC()
 

_conParam()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetCurrentField()
Assign the value of a container to a field variable of the current workarea.

```
XPPAPIRET _conSetCurrentField(CHAR *field,
                              ContainerHandle chValue);
```

#### Parameters

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chValue
**

The handle of a container that holds the value that is to be assigned to the
field variable.

#### Return
This function returns NULL if no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
The function *_conSetCurrentField()* is used to assign a new value to
a field variable of the current workarea.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetCurrentField( "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetCurrentField( "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetCurrentField( "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetCurrentField( "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN
```

#### See also
_conGetCurrentField()
 

_conGetFieldCC()
 

_conSetFieldCC()
 

_conGetFieldNC()
 

_conSetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetCWArea()
Set new workarea and return the numeric identifier of the old workarea.

```
XPPAPIRET _conSetCWArea(char *newWArea,
                        int *oldWArea);
```

#### Parameters

**CHAR* newWArea
**

The character pointer *newWArea* points to a character string identifying the new workarea.

**int* oldWArea
**

The address of an integer variable that is to contain the numeric identifier of the
old workarea.

#### Return
This function returns NULL in case no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
This function is used to set a new workarea using its alias name.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   int iOldWArea;

   if(_conSetCWArea( "DB1", &iOldWArea ))
   { /* Error handling... */
   }

   _retnl( paramList, (LONG)iOldWArea );
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aDb1Struct := { {"NR",    "C",  5, 0}, ;
                         {"NAME",  "C", 30, 0}  }
   LOCAL aDb2Struct := { {"NR",    "C",  5, 0}, ;
                         {"PHONE", "C", 30, 0}  }

   CLS

   DbCreate( "DB1", aDb1Struct )
   DbCreate( "DB2", aDb2Struct )

   USE DB1 NEW EXCLUSIVE
   USE DB2 NEW EXCLUSIVE

   ? Select(), Alias()

   ? MyCAPIFunction()

   ? Select(), Alias()
RETURN
```

#### See also
_conSetIWArea()
 

_conRestWArea()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetFieldCC()
Assign the value of a container to a field variable of a specified workarea.

```
XPPAPIRET _conSetFieldCC(CHAR *warea,
                         CHAR *field,
                         ContainerHandle chValue);
```

#### Parameters

**CHAR* warea
**

The character pointer *warea* contains the alias name of a workarea.

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chValue
**

The handle of the container whose value is to be assigned to the specified
field variable.

#### Return
This function returns NULL in case no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
This function us used to assign a new value to specific field variable of a
certain workarea.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetFieldCC( "PHONELIST", "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetFieldCC( "PHONELIST", "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetFieldCC( "PHONELIST", "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetFieldCC( "PHONELIST", "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN

```

#### See also
_conGetCurrentField()
 

_conSetCurrentField()
 

_conGetFieldCC()
 

_conGetFieldNC()
 

_conSetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetFieldNC()
Assign a new value to a specific field variable of a certain workarea.

```
XPPAPIRET _conSetFieldNC(int warea,
                         CHAR *field,
                         ContainerHandle chValue);
```

#### Parameters

**int warea
**

The integer variable *warea* contains the numeric identifier of the workarea.

**CHAR* field
**

The character pointer *field* contains the name of the Xbase++ field variable.

**ContainerHandle chValue
**

A handle to the container that contains the new value of the field variable.

#### Return
This function returns NULL in case no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
This function is used to assign a new value to a specific field variable of a
certain workarea.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{
   ContainerHandle chName  = _conGetFieldNC( 1, "NAME",  NULLCONTAINER );
   ContainerHandle chPhone = _conGetFieldNC( 1, "PHONE", NULLCONTAINER );

   /* Now swap name and phone number... */

   if(_conSetFieldNC( 1, "NAME", chPhone ))
   {
      /* Error handler... */
   }

   if(_conSetFieldNC( 1, "PHONE", chName ))
   {
      /* Error handler... */
   }
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aStruct := { { "NAME",  "C", 30, 0 }, ;
                      { "PHONE", "C", 30, 0 }  }
   CLS

   DbCreate( "PHONELIST", aStruct )

   USE PHONELIST NEW EXCLUSIVE

   APPEND BLANK
   PHONELIST->NAME  := "XENIA B."
   PHONELIST->PHONE := "+49 6196 9572-0"

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   MyCAPIFunction()

   ? "NAME :", PHONELIST->NAME
   ? "PHONE:", PHONELIST->PHONE

   CLOSE DATABASES
RETURN

```

#### See also
_conGetCurrentField()
 

_conSetCurrentField()
 

_conGetFieldCC()
 

_conSetFieldCC()
 

_conGetFieldNC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetIWArea()
Set new workarea and return the numeric identifier of the old workarea.

```
XPPAPIRET _conSetIWArea(int newWArea,
                        int *oldWArea);
```

#### Parameters

**int newWArea
**

The integer variable *newWArea* contains the numeric identifier of the new workarea.

**int* oldWArea
**

The address of an integer variable that is to contain the numeric identifier of the
old workarea.

#### Return
This function returns NULL in case no error occured, otherwise it returns an error
code (XPP_ERR_...).

#### Description
This function is used to set a new workarea using its numeric identifier.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   int iOldWArea;

   if(_conSetIWArea( (int)1, &iOldWArea ))
   { /* Error handling... */
   }

   _retnl( paramList, (LONG)iOldWArea );
}

/* Xbase++ code */
PROCEDURE Main
   LOCAL aDb1Struct := { {"NR",    "C",  5, 0}, ;
                         {"NAME",  "C", 30, 0}  }
   LOCAL aDb2Struct := { {"NR",    "C",  5, 0}, ;
                         {"PHONE", "C", 30, 0}  }

   CLS

   DbCreate( "DB1", aDb1Struct )
   DbCreate( "DB2", aDb2Struct )

   USE DB1 NEW EXCLUSIVE
   USE DB2 NEW EXCLUSIVE

   ? Select(), Alias()

   ? MyCAPIFunction()

   ? Select(), Alias()
RETURN
```

#### See also
_conSetCWArea()
 

_conRestWArea()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetMember()
Assigns a new value to a member variable of an Xbase++ object.

```
XPPAPIRET _conSetMember(ContainerHandle chObject,
                        char *mName,
                        ContainerHandle chValue);
```

#### Parameters

**ContainerHandle chObject
**

Handle of a container that contains the Xbase++ object.

**CHAR* mName
**

The character pointer *mName* contains the name of the member variable.

**ContainerHandle chDest
**

Handle of a container that contains the value that will be assigned
to the member variable.

#### Return
This function returns NULL if no error occured, otherwise it returns an
error code which can be checked by *_conLastError()*.

#### Description
The function *_conSetMember()* is used to assign the value of a container
to a member variable of an Xbase++ object.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chAnimal1, chAnimal2;
   ContainerHandle chName, chNewName;
   ContainerHandle chParams[2];

   /* Two objects are expected as parameters. */
   chAnimal1 = _conParam( paramList, 1, NULL );
   chAnimal2 = _conParam( paramList, 2, NULL );

   /* Create new container containing new name for object */
   /* and empty container for other object.               */
   chNewName = _conPutC( NULLCONTAINER, "Sheep in wolf clothing" );
   chName = _conNew( NULLCONTAINER );

   /* Retrieve name of object one and set new name for object two. */
   _conGetMember( chAnimal1, "NAME", chName );
   _conSetMember( chAnimal2, "NAME", chNewName );

   /* Prepare method call */
   chParams[0]=chAnimal2;
   chParams[1]=chName;

   /* Call object's method. */
   _conCallMethodPa( chAnimal2, "EAT", 2, chParams );

   /* Return */
   _conReturn( paramList, chName );

   /* Release containers */
   _conRelease( chAnimal1 );
   _conRelease( chAnimal2 );
   _conRelease( chName );
   _conRelease( chNewName );
   _conRelease( chParams );
}

/* Xbase++ code */
CLASS Animal
   EXPORTED:
   VAR Name
   INLINE METHOD Init( cName )
      ::Name := cName
   RETURN self

   INLINE METHOD Eat( cFood )
       ? ::Name, "eats", cFood
   RETURN self
ENDCLASS

PROCEDURE Main
   LOCAL oWolf  := Animal():New( "Wolf" )
   LOCAL oSheep := Animal():New( "Sheep" )

   CLS

   ? MyCAPIFunction( oWolf, oSheep )

   ? oWolf:Name
   ? oSheep:Name
RETURN

```

#### See also
_conGetMember()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSetMemvar()
Assign the value of a container to an Xbase++ memvar.

```
XPPAPIRET _conSetMemvar(CHAR *name,
                        ContainerHandle chValue);
```

#### Parameters

**CHAR* name
**

The character pointer *name* contains the name of the Xbase++ memvar.

**ContainerHandle chDest
**

Handle of a container that contains the value that will be assigned
to the Xbase++ memvar.

#### Return
This function returns NULL if no error occured, otherwise it returns an
error code which can be checked by *_conLastError()*.

#### Description
The function *_conSetMemvar()* is used to assign the value of a container
to an Xbase++ memvar. If this memvar does not already exist, it will be
created by the function.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chValueA = _conGetMemvar( "VALUEA", NULLCONTAINER );
   ContainerHandle chValueB = _conGetMemvar( "VALUEB", NULLCONTAINER );

   /* Now swap values. */
   _conSetMemvar( "VALUEA", chValueB );
   _conSetMemvar( "VALUEB", chValueA );

   /* Release containers. */
   _conRelease( chValueA );
   _conRelease( chValueB );
}

/* Xbase++ code */
PROCEDURE Main
   PUBLIC ValueA := 1
   PUBLIC ValueB := 2

   CLS
   ? ValueA, ValueB

   MyCAPIFunction()

   ? ValueA, ValueB
RETURN
```

#### See also
_conGetMemvar()
 

_conLastError()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSizeA()
Determines the number of elements in an array container.

```
XPPAPIRET _conSizeA(ContainerHandle cha, ULONG *ulSize, ...);
```

#### Parameters

**ContainerHandle cha
**

Handle of a container of the array type.

**ULONG *ulSize
**

Pointer to a ULONG buffer into which the array size is written.

**. . .
**

The remaining arguments must be of ULONG type and define the subarray
within a multidimensional array whose length should be returned. An
index is specified per array dimension to select the subarray.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Returns NULL when the length of the array could be determined. The
function returns an error code (XPP_ERR_...) when the container *cha*
is not an array, the indices are not valid, or the selected element is
not an array.

#### Description
Using this function the length of an array, or the length of a subarray
in a multidimensional array, can be determined. If the first index is
NULL, the length of the passed array container is given. Otherwise the
length of the specified subarray is furnished.

**Note:**

Xbase++ has several internal threads which can execute code blocks.
Since arrays are always passed by reference, it is possible that two
threads could be working with the same array at the same time. Unless an
array was created locally in a function, the size or the content of the
array may be changed by another thread. Therefore, return values should
always be checked, even when the array structure was determined with
_conSizeA() and _conTypeA().

#### [Top]
```
/*
   Determines the number of elements in a parameter which is an array
   and the type of the first element.
*/
#include <xppcon.h>

ContainerHandle  hArray,
BOOL             isRef;
ULONG            aSize;
ULONG            aeType;
XPPAPIRET        xr;

hArray = _conParam(<pList>, 1, &isRef);
if (hArray != NULLCONTAINER)
{
   /* Number of elements ? */
   xr = _conSizeA(hArray, &aSize, 0);
   if (xr == 0)
   {
      /* Type of the first element ? */
      xr = _conTypeA(hArray, &aeType, 1, 0);
      if (xr != 0)
      {
         /* ... error handling */
      }

      /* ... test of the type of element 1 */
   }
   /*
      release the parameter container
      (if not passed by reference)
   */
   if (!isRef)
      _conRelease(hArray);
}

```

#### See also
_conArrayGet()
 

_conNewArray()
 

_conTypeA()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conSizeC()
Determines the number of characters in a string container.

```
XPPAPIRET _conSizeC(ContainerHandle chs, ULONG *ulSize);
```

#### Parameters

**ContainerHandle chs
**

Handle of a container of string character type.

**ULONG *ulSize
**

Pointer to a ULONG buffer into which the length of the character string
of the container is written.

#### Return
The function returns an error code (XPP_ERR_...) when the container is
not of character type. Otherwise the return value is NULL and the length
is placed in **ulSize*.

#### Description
Using _conSizeC() the length of the character string of a container of
character or memo type can be determined.

**Note:**
Since this function returns an error when the passed container does not
contain a character string, it is not necessary to test its type before
the call of _conSizeC().

#### [Top]
```
/*
   Determines the length of a character string.
*/

#include <xppcon.h>

ContainerHandle chs;
BOOL            isRef;
XPPAPIRET       xr;
ULONG           sSize;

chs = _conParam(<pList>, 1, &isRef);
xr = _conSizeC(chs, &sSize);
if (xr != 0)
{
   /*
      ... error: parameter 1 is not a string or no parameters were
      passed.
   */
}
else
{
   /*
      ... Parameter 1 is a string and *sSize contains the length of
      the string
   */
}
/*
   release the parameter container
   (if not passed by reference)
*/
if (!isRef)
   _conRelease(chs);

```

#### See also
_conGetCL()
 

_conPutC()
 

_conPutCL()
 

_conType()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conToAnsiCp()
Converts an OEM string to an ANSI string.

```
XPPAPIRET XPPAPIENTRY _conToAnsiCp(CHAR *strAnsi,
                                   const CHAR *strOem,
                                   ULONG oemLength);

```

#### Parameters

**CHAR* strAnsi
**

Pointer to a string which will contain the ANSI string.

**CHAR* strOem
**

Pointer to the OEM string that is to be converted to an ANSI character set.

**ULONG oemLength
**

The length of the OEM character string that is to be converted.

#### Return
If the string could be converted, NULL is returned.
Otherwise the error which occurred is indicated by the return value (see
the XPP_ERR_... macros).

#### Description
The function *_conToAnsiCp* is used to convert a string
from an OEM to an ANSI character set.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chResult;
   char cString[20];
   int i;

   for(i=0;i<20;cString[i++]=0);

   if( _conToAnsiCp( cString, "äöüß", 4 ))
   { /* Error handling... */
   }

   chResult = _conPutC( NULLCONTAINER, cString );

   _conReturn( paramList, chResult );
}

```

#### See also
_conGetCharSet()
 

_conCharSetIsAnsi()
 

_conCharSetIsOem()
 

_conToOemCp()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conToOemCp()
Converts an ANSI string to an OEM string.

```
XPPAPIRET XPPAPIENTRY _conToOemCp(CHAR *strOem,
                                   const CHAR *strAnsi,
                                   ULONG ansiLength);

```

#### Parameters

**CHAR* strOem
**

Pointer to a string which will contain the OEM string.

**CHAR* strAnsi
**

Pointer to the ANSI string that is to be converted to an OEM character set.

**ULONG ansiLength
**

The length of the ANSI character string that is to be converted.

#### Return
If the string could be converted, NULL is returned.
Otherwise the error which occurred is indicated by the return value (see
the XPP_ERR_... macros).

#### Description
The function *_conToOemCp* is used to convert a string
from an ANSI to an OEM character set.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
0#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chResult;
   char cString[20];
   int i;

   for(i=0;i<20;cString[i++]=0);

   if( _conToOemCp( cString, "äöüß", 4 ))
   { /* Error handling... */
   }

   chResult = _conPutC( NULLCONTAINER, cString );

   _conReturn( paramList, chResult );
}
```

#### See also
_conGetCharSet()
 

_conCharSetIsAnsi()
 

_conCharSetIsOem()
 

_conToAnsiCp()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conType()
Determines the type of a container.

```
XPPAPIRET _conType(ContainerHandle, ULONG *ulType);
```

#### Parameters

**ContainerHandle ch;
**

Handle of any container.

**ULONG *ulType
**

Pointer to a ULONG buffer into which the type of the container is
written.

#### Return
If the type of the container could be determined, NULL is returned.
Otherwise the error which occurred is indicated by the return value (see
the XPP_ERR_... macros).

#### Description
The function *_conType()* determines the type of a container.

It should be noted that for some types more then one bit is masked in
the return value. Furthermore, the numeric value representing a type
may change in future Xbase++ versions. Because of these reasons the
return value should be tested with one of the macros defined in the
header file xpppar.h. The following table lists the macros and the
types for which the macro evaluates to true:

| Type checking macros |  |  |
|---|---|---|
| Macro | Type | Meaning |
| XPP_IS_UNDEF() | XPP_UNDEF | NIL |
| XPP_IS_CHAR() | XPP_CHARACTER or XPP_MEMO | Character string |
| XPP_IS_MEMO() | XPP_MEMO | Memo character string |
| XPP_IS_NUM() | XPP_NUMERIC or XPP_DOUBLE | Numeric |
| XPP_IS_FLOAT() | XPP_DOUBLE | Floating point |
| XPP_IS_LOGIC() | XPP_LOGICAL | Logical |
| XPP_IS_DATE() | XPP_DATE | Date |
| XPP_IS_ARRAY() | XPP_ARRAY | Array |
| XPP_IS_BLOCK() | XPP_BLOCK | Code block |
| XPP_IS_OBJECT() | XPP_OBJECT | Object |

#### [Top]
```
/*
    Read a parameter which either contains a character string
    or a number.
*/
#include <xppcon.h>

ContainerHandle chs;
BOOL            isRef;
XPPAPIRET       xr;
ULONG           type;

chs = _conParam(<pList>, 1, &isRef);
xr = _conType(chs, &type);
if (xr != 0)
{
   /* ... error: no parameters were passed. */
}
else
{
   /* <type> has the type of Parameter 1 */
   if ( XPP_IS_CHAR(type) )
      if ( XPP_IS_MEMO(type) )
         /*
            parameter is a memo ...
         */
      else
         /*
            parameter is a character string (not a memo) ...
         */
   else if ( XPP_IS_NUM(type) )
      if ( XPP_IS_FLOAT(type) )
         /*
            parameter is numeric and should
            be read with _conGetND() ...
         */
      else
         /*
            parameter is numeric and can be
            read with _conGetN() ...
         */
   else
      /* a different type ... */
}
/*
   release the parameter container
   (if not passed by reference)
*/
if (!isRef)
   _conRelease(chs);

```

#### See also
_conParam()
 

_conTypeA()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conTypeA()
Determines the type of an array element.

```
XPPAPIRET _conTypeA(ContainerHandle cha, ULONG *ulType, ...);
```

#### Parameters

**ContainerHandle cha
**

Handle of a container of the array type.

**ULONG *ulType
**

Pointer to a ULONG buffer into which the element type is written.

**. . .
**

The remaining arguments must be of the ULONG type and define the element
of a multidimensional array. An index is specified per array dimension
to select the subarray.
**note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Returns NULL when the type of the array element could be determined. The
function returns an error code (XPP_ERR_...) when the container *cha*
is not an array or when the indexes are not valid.

#### Description
The function _conTypeA() determines the type of an element in the array
container *cha*.

It should be noted that for some types more then one bit is masked in
the return value. Furthermore, the numeric value representing a type
may change in future Xbase++ versions. Because of these reasons the
return value should be tested with one of the macros defined in the
header file xpppar.h. The following table lists the macros and the
types for which the macro evaluates to true:

| Type checking macros |  |  |
|---|---|---|
| Macro | Type | Meaning |
| XPP_IS_UNDEF() | XPP_UNDEF | NIL |
| XPP_IS_CHAR() | XPP_CHARACTER or XPP_MEMO | Character string |
| XPP_IS_MEMO() | XPP_MEMO | Memo character string |
| XPP_IS_NUM() | XPP_NUMERIC or XPP_DOUBLE | Numeric |
| XPP_IS_FLOAT() | XPP_DOUBLE | Floating point |
| XPP_IS_LOGIC() | XPP_LOGICAL | Logical |
| XPP_IS_DATE() | XPP_DATE | Date |
| XPP_IS_ARRAY() | XPP_ARRAY | Array |
| XPP_IS_BLOCK() | XPP_BLOCK | Code block |
| XPP_IS_OBJECT() | XPP_OBJECT | Object |

#### [Top]
```
/*
   Determines the number of elements in an array passed as a parameter
   and the type of the first element.
*/
#include <xppcon.h>

ContainerHandle  hArray;
BOOL             isRef;
ULONG            aSize;
ULONG            aeType;
XPPAPIRET        xr;

hArray = _conParam(<pList>, 1, &isRef);
if (hArray != NULLCONTAINER)
{
   /* Determines number of elements  */
   xr = _conSizeA(hArray, &aSize, 0);
   if (xr == 0)
   {
      /* Determines type of the first element  */
      xr = _conTypeA(hArray, &aeType, 1, 0);
      if (xr != 0)
      {
         /* ... error handling */
      }
      /* Check the type of the first element  */
      if( XPP_IS_UNDEF(aeType) ){
         /* ... */
      }else if( XPP_IS_CHAR(aeType) ){
         /* ... */
      }else if( XPP_IS_NUM(aeType) ){
         /* ... */
      }else if( XPP_IS_LOGIC(aeType) ){
         /* ... */
      }else if( XPP_IS_DATE(aeType) ){
         /* ... */
      }else if( XPP_IS_ARRAY(aeType) ){
         /* ... */
      }else if( XPP_IS_BLOCK(aeType) ){
         /* ... */
      }else if( XPP_IS_OBJECT(aeType) ){
         /* ... */
      }else{
         /* unknown type! ... */
      }
   }
   /*
      release the parameter container
      (if not passed by reference)
   */
   if (!isRef)
      _conRelease(hArray);
}

```

#### See also
_conSizeA()
 

_conType()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conUnlockC()
Finshs the read or write lock of a string container.

```
XPPAPIRET _conUnlockC(ContainerHandle chs);
```

#### Parameters

**ContainerHandle chs
**

Handle of a locked container of character string type.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chs* is not locked for read or write access. If the return
value is zero, the string container was successfully unlocked.

#### Description
For direct read and write access to a string container, the string data is
locked within the memory, so the memory manager cannot move it. The lock
also prevents other threads from accessing the string data - a thread
which tries to read a string locked by another thread is blocked until
the lock is removed. For these reasons it is essentially neccessary to
remove each lock with *_conRLockC()* or *_conWLockC()* as soon
as possible with *_conUnlockC()*.

#### [Top]
```
/*
   Write access to a string.
*/
#include <xppcon.h>

ContainerHandle  hString;
XPPAPIRET        xr;
CHAR            *pString;
ULONG            lenString;

/* ... assign value to hString */

xr = _conWLockC(hString, &pString, &lenString);
if (xr != 0)
{
   /* Error: hString either contains no characters
             or hString is alredy fixed */
}
else
{
   /* Operations with the string ... */

   xr = _conUnlockC(hString);
   if (xr != 0)
   {
      /* fatal error ! */
   }
}

```

#### See also
_conRLockC()
 

_conWLockC()
 

_conResizeC()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conWLockC()
Locks a string container for direct write access.

```
XPPAPIRET _conWLockC(ContainerHandle chs, CHAR **ppstr,
                     ULONG *pulSize);
```

#### Parameters

**ContainerHandle chs
**

Handle of a container of character string type.

**CHAR **ppstr
**

Buffer for the returned pointer to the character string. The string is not
copied, but *ppstr* points to the internal representation of the string.
The pointer may be used to change the string but the string can not be
resized while it is locked.

**ULONG *pulSize
**

Pointer to a ULONG. After the call, this contains length of the string
**ppstr* points to.
**Note:**
In Xbase++ character strings may contain NULL characters.

#### Return
The function returns an error code (XPP_ERR_...) when the container
*chs* is not a character string or when the write access failed (e.g.
if there is already a read-lock on the container). If the return
value is NULL, the operation was successful.

#### Description
Especially for long strings this function is used to change the value of
a string container directly. The returned pointer may be used to write
into the string. However, the length of the string can be changed only
after write access was finished with *_conUnlockC()*. The call of
*_conUnlockC()* should be done as soon as possible, as the garbage
collector may be blocked otherwise.

Please note that a NULL character is guaranteed after the end of the
string but the string itself may contain NULL characters, too.

**Important:**
If the container locked with *_conWLockC()* is a reference container
returned from *_conParam()* the unlock has to be done before one of
the return functions (_ret...() or _conReturn()) is called! This
restriction is valid only for reference-containers and not for other
parameter containers or locally created containers.

#### Convert first character of all words to uppercase [Top]
```
#include <ctype.h>        /* isalpha(), tolower(), toupper() */
#include "xpppar.h"
#include "xppcon.h"

/*
    FT_PROPER( <cString> ) -> cProperName

    Note: To use isalpha(), toupper() and tolower() the
    C-library has to be initialised first!
*/
XPPRET XPPENTRY FT_PROPER( XppParamList paramList )
{
  ContainerHandle  chParam;
  CHAR            *pc;
  ULONG            srcLen;
  ULONG            i;
  BOOL             doCap = TRUE;

  /*
     Get copy of parameter 1 (As long as the third parameter
     is NULL _conParam asserts that a copy is generated
     even when the parameter is passed by reference )
  */
  chParam = _conParam( paramList, 1, NULL );

  if (chParam != NULLCONTAINER)
  {
     if (! _conWLockC( chParam, &pc, &srcLen ))
     {
        for( i = 0; i < srcLen + 1; i++ )
        {
           if( isalpha( pc[i] ) )
           {
              if( doCap )
                 pc[i] = toupper( pc[i] );
              else
                 pc[i] = tolower( pc[i] );
           }
           doCap = ( pc[i] == ' ' || pc[i] == '-' || pc[i] == '\'' );
        }

        for( i = 0; i <= srcLen; i++ )
           if( pc[i] == 'M' && pc[i+1] == 'c' )
              pc[i+2] = toupper( pc[i+2] );

        _conUnlockC( chParam );
        _conReturn( paramList, chParam );
     }
     else
        _retc( paramList, "" );
     _conRelease( chParam );
  }
  else
     _retc( paramList, "" );
  return;
}
```

#### See also
_conPutCL()
 

_conRLockC()
 

_conSizeC()
 

_conResizeC()
 

_conUnlockC()
 

_conParam()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

### Eval API
The Eval API allows the C programmer access to certain functionality of
the Xbase++ language. This includes the ability to generate code blocks,
execute code blocks, call Xbase++ functions and compare character
strings based on the current Xbase++ comparison SET switches.

---

## _conCall()
Calls an Xbase++ function with parameters.

```
XPPAPIRET _conCall(ContainerHandle chres, char *pszFuncName,
                    ULONG nParams, ...);
```

#### Parameters

**ContainerHandle chres
**

Handle of a container into which the result of the function call is
written.

**char *pszFuncName
**

NULL terminated character string which has the name of the function to
call.

**ULONG nParams
**

Number of parameters to pass to the function. **Note:** when calling
functions in the Xbase++ runtime library, all non-optional parameters
must be passed.

**. . .
**

The remaining arguments must be of the container handle type and are
passed as parameters to the function. Note that since the arguments are
containers, the parameters are passed by reference, not by value.

#### Return
Returns NULL when the function is called successfully. Otherwise an
error value is returned (XPP_ERR_...). If errors occur during execution
of the function, the error code block is called. **Note:** If the error
code block causes a BREAK, the return value of _conCall() is
XPP_ERR_BREAK. If the error can be rectified by the error code block, 
the return value is NULL.

#### Description
Using this function, all functions and procedures in an Xbase++ program
not declared static, and all functions in the Xbase++ runtime library
can be called. It is critical to pay attention to the number of
parameters required by the function being called. If too few parameters
are passed, a fatal error is generated and the process terminates.

#### [Top]
```
/*
   Read a character by calling the function Inkey(0)
*/
#include <xppcon.h>

ContainerHandle  chnKey, chn;
XPPAPIRET        xr;
LONG             nKey;

chnKey = _conNew( NULLCONTAINER );
chn = _conPutNL( NULLCONTAINER, 0 );

if (chnKey != NULLCONTAINER  &&  chn != NULLCONTAINER)
{
   xr = _conCall( chnKey, "inkey", 1, chn );
   if (xr == 0)
   {
      xr = _conGetNL( chnKey, &nKey );
      if (xr == 0)
      {
          /*
             Evaluates characters ...
          */
      }
   }
   else
   {
      /* Error handling ... */
   }
   _conRelease( chnKey );
   _conRelease( chn );
}

```

#### See also
_conEvalB()
 

_conCallPa()
 

_conCallMethodPa()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCallMethodPa()
Calls a method of an Xbase++ object.

```
XPPAPIRET _conCallMethodPa(ContainerHandle chResult,
                           char *mName,
                           ULONG numParams,
                           ContainerHandle *chParams);
```

#### Parameters

**ContainerHandle chResult
**

When *_conCallMethodPa()* is executed, *chResult* will contain the
return value of the called method.

**CHAR* mName
**

The character pointer *mName* points to a string identifying
the name of the method.

**ULONG numParams
**

The amount of parameters that will be passed to the Xbase++ method. Add one
for the object itself. If the method expects two parameters, for example,
*numParams* should be set to three, because the object itself is counted, too.

**ContainerHandle* chParams
**

**chParams* points to an array of container handles, where the first
array field contains the object whose method is to be called. The other
array elements have to contain the parameters that shall be passed to
the method.

#### Return
This function returns NULL if no error occured, otherwise it returns an
error code (XPP_ERR_...).

#### Description
The function *_conCallMethodPa()* is used to call a method of an
Xbase++ object with a variable parameter list. The parameter list is
stored in an array and passed over to the method.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chAnimal1, chAnimal2;
   ContainerHandle chName, chNewName;
   ContainerHandle chParams[2];

   /* Two objects are expected as parameters. */
   chAnimal1 = _conParam( paramList, 1, NULL );
   chAnimal2 = _conParam( paramList, 2, NULL );

   /* Create new container containing new name for object */
   /* and empty container for other object.               */
   chNewName = _conPutC( NULLCONTAINER, "Sheep in wolf clothing" );
   chName = _conNew( NULLCONTAINER );

   /* Retrieve name of object one and set new name for object two. */
   _conGetMember( chAnimal1, "NAME", chName );
   _conSetMember( chAnimal2, "NAME", chNewName );

   /* Prepare method call */
   chParams[0]=chAnimal2;
   chParams[1]=chName;

   /* Call object's method. */
   _conCallMethodPa( chAnimal2, "EAT", 2, chParams );

   /* Return */
   _conReturn( paramList, chName );

   /* Release containers */
   _conRelease( chAnimal1 );
   _conRelease( chAnimal2 );
   _conRelease( chName );
   _conRelease( chNewName );
   _conRelease( chParams );
}

/* Xbase++ code */
CLASS Animal
   EXPORTED:
   VAR Name
   INLINE METHOD Init( cName )
      ::Name := cName
   RETURN self

   INLINE METHOD Eat( cFood )
       ? ::Name, "eats", cFood
   RETURN self
ENDCLASS

PROCEDURE Main
   LOCAL oWolf  := Animal():New( "Wolf" )
   LOCAL oSheep := Animal():New( "Sheep" )

   CLS

   ? MyCAPIFunction( oWolf, oSheep )

   ? oWolf:Name
   ? oSheep:Name
RETURN

```

#### See also
_conCall()
 

_conEvalB()
 

_conCallPa()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCallPa()
Calls an Xbase++ function.

```
XPPAPIRET _conCallPa(ContainerHandle chResult,
                     char *funcName,
                     ULONG numParams,
                     ContainerHandle *chParams);
```

#### Parameters

**ContainerHandle chResult
**

Handle of a container that will contain the return value of the
Xbase++ function.

**CHAR* funcName
**

The character pointer *funcName* points to a string identifying
the name of the Xbase++ function.

**ULONG numParams
**

The amount of parameters that will be passed to the Xbase++ function.

**ContainerHandle* chParams
**

**chParams* points to an array of containers that contain the parameters
that shall be passed to the Xbase++ function.

#### Return
This function returns NULL if no error occured, otherwise it returns an
error code (XPP_ERR_...).

#### Description
The function *_conCallPa()* is used to call an Xbase++ function with
a variable parameter list. The parameter list is stored in an array
and passed over to the Xbase++ function.

#### [Top]
```
#include <windows.h>

#include "xppdef.h"
#include "xpppar.h"
#include "xppcon.h"

XPPRET XPPENTRY MyCAPIFunction(XppParamList paramList)
{  /* Declare and initialize variables */
   ContainerHandle chResult = _conNew( NULLCONTAINER );
   ContainerHandle chParams[1];

   /* Prepare function call */
   chParams[0]=_conPutNL( NULLCONTAINER, (LONG)2 );

   /* Call function. */
   _conCallPa( chResult, "SQUARE", 1, chParams );

   /* Return */
   _conReturn( paramList, chResult );

   /* Release containers. */
   _conRelease( chResult );
   _conRelease( chParams );
}

/* Xbase++ code */
FUNCTION Square( nValue )
RETURN nValue * nValue

PROCEDURE Main
   CLS

   ? MyCAPIFunction()
RETURN
```

#### See also
_conCall()
 

_conEvalB()
 

_conCallMethodPa()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCompare()
Compares two containers.

```
XPPAPIRET _conCompare(LONG *cmp,
                      ContainerHandle ch1, ContainerHandle ch2);
```

#### Parameters

**LONG *cmp
**

Pointer to a LONG value in which the result of the comparison is placed.
If *ch1 < ch2*, this value is negative after the call. If *ch1 =
ch2*, the value is NULL. If *ch1 > ch2*, the value is positive.

**ContainerHandle ch1
**

First container whose content is to be compared.

**ContainerHandle ch2
**

Second container whose content is to be compared.

#### Return
Returns an error code (XPP_ERR_...) if the containers are not of the
same type.

#### Description
Using this function the comparison operators (<, <=, >=, >) of the
Xbase++ language level become accessible to the C programmer. The
comparison incorporates the current values of SET EXACT and SET LEXICAL.

#### [Top]
```
/*
   Comparison of two string containers
*/
#include <xppcon.h>

XPPAPIRET       xr;
ContainerHandle chs1, chs2;
LONG            cmp;

/*
   Generate and initialize string containers ...
*/

xr = _conCompare( &cmp, chs1, chs2 );
if (xr == 0)
{
   if (cmp < 0)
      /* chs1 less than chs2 ... */
   else if (cmp > 0)
      /* chs1 greater than chs2 ... */
   else
      /* chs1 equal to chs2 ... */
}
/*
   Release of the string container ...
*/

```

#### See also
_conCompareStr()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conCompareStr()
Compares two strings up to the specified length.

```
LONG _conCompareStr(char *ps1, ULONG nlen1,
                    char *ps2, ULONG nlen2);
```

#### Parameters

**char *ps1
**

Pointer to the first character string (may contain NULL
characters).

**ULONG nlen1
**

Length of the first character string.

**char *ps2
**

Pointer to the second character string (may contain NULL
characters).

**ULONG nlen2
**

Length of the second character string.

#### Return
A negative value is returned when *ps1* < *ps2*. NULL is returned
when *ps1* = *ps2*. A positive value is returned if *ps1* >
*ps2*.

#### Description
This function compares two strings and incorporates the current values
of SET EXACT and SET LEXICAL. Each string can contain any characters
including NULL characters.

#### [Top]
```
/*
   Compare two NULL terminated strings
*/
#include <xppcon.h>
#include <string.h>

XPPAPIRET       xr;
CHAR           *ps1, ps2;

/*
   Initialize string pointers ...
*/

xr = _conCompareStr( ps1, strlen(ps1), ps2, strlen(ps2) );
if (xr < 0)
   /* ps1 less than ps2 ... */
else if (xr > 0)
   /* ps1 greater than ps2 ... */
else
   /* ps1 equal to ps2 ... */

/*
   Release of string pointers ...
*/

```

#### See also
_conCompare()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conEvalB()
Evaluates a code block.

```
XPPAPIRET _conEvalB(ContainerHandle chres, ContainerHandle chb,
                    ULONG nParams, ...);
```

#### Parameters

**ContainerHandle chres
**

Handle of a container into which the result of the code block is
written.

**ContainerHandle chb
**

Handle of the container holding the code block to execute.

**ULONG nParams
**

Number of parameter containers to pass to the code block.

**. . .
**

The remaining arguments must be of the container handle type and are
passed as parameters to the code block. Note that since the arguments
are containers, the parameters are passed by reference, not by value.

#### Return
Returns NULL when the code block was called successfully. Otherwise an
error value is returned (XPP_ERR_...). If errors occur during execution
of the code block, the error code block is called. **Note:** If the
error code block causes a BREAK, the return value of _conEvalB() is
XPP_ERR_BREAK. If the error can be rectified by the error code block, 
the return value is NULL.

#### Description
Using this function any code block can be executed.

#### [Top]
```
/*
   Executes a code block passed as a parameter, passing it a single
   argument.
*/
#include <xppcon.h>

XPPAPIRET        xr;
ContainerHandle  chCodeblock, chResult, chx;

/*
   Reads Parameter 1
*/
chCodeblock = _conParam(<pList>, 1, NULL);
if (chCodeblock != NULLCONTAINER)
{
   /*
      Creates containers for the call
   */
   chResult = _conNew(NULLCONTAINER);
   chx = _conPutC(NULLCONTAINER, "Argument for the code block");
   if (chResult != NULLCONTAINER && chx != NULLCONTAINER)
   {
      /*
         attempt to evaluate the code block ...
      */
      xr = _conEvalB(chResult, chCodeblock, 1, chx);
      if (xr == 0)
      {
          /* Evaluates the result of the code block ... */
      }
      else
      {
          /*
             error handling ...
             (Parameter possibly not a code block?)
          */
      }
      _conRelease(chResult);
      _conRelease(chx);
   }
}

```

#### See also
_conEvalMacro()
 

_conEvalMacroStr()
 

_conCall()
 

_conCallPa()
 

_conCallMethodPa()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conEvalMacro()
Executes a macro expression in a container.

```
XPPAPIRET _conEvalMacro(ContainerHandle chres,
                        ContainerHandle chcMacro);
```

#### Parameters

**ContainerHandle chres
**

Handle of a container for the result of the macro expression.

**ContainerHandle chcMacro
**

String container which contains a macro expression. Any expression is
allowed which the Xbase++ macro operator (&) can execute.

#### Return
When the passed string container does not have a valid macro expression,
an error value is returned (XPP_ERR_...). If an error occurs during
execution of the expression, the error code block is called. **Note:**
If the error code block causes a BREAK, the return value of
_conEvalMacro() is XPP_ERR_BREAK. If the error can be rectified by the 
error code block, the return value is NULL.

#### Description
Using this function, dynamically created expressions can be evaluated.
For example, initialized multidimensional arrays and code blocks can be
created, functions with constant parameters can be called and PRIVATE
and PUBLIC variables can be accessed.

It should be noted that the runtime execution of macros is not very
efficient, since the expression must first be translated each time the
macro is executed. If an expression is to be executed frequently, it is
recommended that a code block will be created.

#### [Top]
```
/*
   Execute a string as a macro expression
*/
#include <xppcon.h>

XPPAPIRET        xr
ContainerHandle  chsMacro, chxResult;

chsMacro = _conPutC( NULLCONTAINER, "1+1" );
chxResult = _conNew( NULLCONTAINER );

if (chsMacro != NULLCONTAINER  &&  chxResult != NULLCONTAINER)
{
   xr = _conEvalMacro( chxResult, chsMacro );
   if (xr == 0)
   {
      /* The result should be a numeric */
      if( XPP_IS_NUM( _conType( chxResult ) ){
         /* The value should be 2*/
      }
   }
   else
   {
      /* error handling ... */
   }
   _conRelease( chsMacro );
   _conRelease( chResult );
}

```

#### See also
_conEvalB()
 

_conEvalMacroStr()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conEvalMacroStr()
Execution of a macro expression in a string.

```
XPPAPIRET _conEvalMacroStr(ContainerHandle chres,
                            char *pszExpr);
```

#### Parameters

**ContainerHandle chres
**

Handle of a container for the result of the macro expression.

**char *pszExpr
**

NULL terminated character string which contains a macro expression.
Any expression is allowed which the Xbase++ macro operator(&)
can execute.

#### Return
When the passed string container does not contain a valid macro
expression, an error value is returned (XPP_ERR_...). If an error occurs
during execution of the expression, the error code block is called.
**Note:** If the error code block causes a BREAK, the return value of
_conEvalMacroStr() is XPP_ERR_BREAK. If the error can be rectified 
by the error code block, the return value is NULL.

#### Description
Using this function any valid expression can be executed. Since "{|a, b|
... }" is an expression, code blocks can be created for later evaluation
by*_conEvalB()* or returned to Xbase++. Access to PUBLIC and PRIVATE
variables is also possible.

It should be noted that the runtime execution of macros is not very
efficient, since the expression must be first translated each time it is
executed. If an expression is to be executed frequently, it is
recommended that a code block will be generated.

#### [Top]
```
/*
   Executes a constant macro string
*/
#include <xppcon.h>

XPPAPIRET        xr
ContainerHandle  chxResult;

chxResult = _conNew( NULLCONTAINER );

if (chxResult != NULLCONTAINER)
{
   xr = _conEvalMacroStr( chxResult, "1+1 == 2" );
   if (xr == 0)
   {
      /* The result in this case should be a logic type */
      if( XPP_IS_LOGIC( _conType( chxResult) ) ){
         /* The value should be .T.*/
      }
   }
   else
   {
      /* error handling ... */
   }
   _conRelease( chResult );
}

```

#### See also
_conEvalB()
 

_conEvalMacro()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conRegisterDll()
Registers DLL written in C at load time

```
BOOL XPPAPIENTRY _conRegisterDll(ULONG dllHandle,
                                 XppDllRegistration *pDllRecord);
```

#### Parameters

**dllHandle
**

The handle of the DLL to register. If the handle is not of
type ULONG, a type cast is necessary when passing the value.

***pDllRecord
**

The pointer to a static record of the XppDllRegistration type.
A value of NULL is not allowed.

#### Return
The function returns TRUE if the registration was accepted,
FALSE if not enough memory was available to complete the operation.

#### Description
A DLL created by a C-development kit can be linked to an Xbase++ - executable, or 
can be loaded and unloaded dynamically by using DllLoad() and DllUnload(), respectively.
Using _conRegisterF() for symbol initialization, will make this DLL 
behave almost as any Xbase++ - DLL. For this to work, _conRegisterDll()
must be used in the DLL's DllMain() function to register it with the Xbase kernel.

Although non-Xbase++ DLLs can be loaded dynamically, there is a difference
in the DLL initialization compared to Xbase++ DLLs that must be recognized:
An Xbase++ - DLL and other DLLs statically linked to it 
are first loaded and low-level initialized. Then, the Xbase++ - initialization 
is performed for each DLL. Finally, all INIT-procedures are called. This ensures 
the runtime to be fully operational at the time the first INIT-procedure is called.

In contrast, a plain C-DLL will be initialized "DLL-by-DLL", that is, each DLL is
fully initialized before proceeding to the next one. This can lead to errors 
when using functionality from other DLLs in initialization code because these may
not yet be initialized.

The order in which all initialization (low-level, Xbase++ - level, 
INIT-procedure-level) is performed, however, depends on the OS loader 
and must be assumed to be random in all cases.

The function can be used for statically linked DLLs or when dynamic loading is desired.

#### [Top]
```
// ------------------------------------------------
// C-API code for dynamic registration of a DLL

#include "windows.h"
#include "xppdef.h"
#include "xppcon.h"

// This is a function usable by Xbase++.
XPPRET XPPENTRY C_TESTFUNC(XppParamList paramList);

XPPRET XPPENTRY C_TESTFUNC(XppParamList paramList) {

   ContainerHandle chResult = _conNew(NULLCONTAINER);

   _conPutCL( chResult, "TESTFUNC", 8 );
   _conReturn( paramList, chResult);
   _conRelease( chResult);

}

/*
 * This is the description of the symbol registration
 * information, see _conRegisterF().
 */
XppRegisterFunction MyFuncs[1] = { { "_C_TESTFUNC", C_TESTFUNC } };
XppRegisterTable MyFuncsInfo;

/*
 * This is the DLL registration record. It incorporates the
 * descriptions for the symbol registration, and pointers to
 * C-implemented INIT/EXIT procedures.
 */
XppDllRegistration MyDllRecord = {MyFuncs,
                                  sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                                  0, cdllinit, cdllexit, "Hi"};

/*
 * This is the user-defined INIT procedure for this DLL.
 * If this function is called, the Xbase++ runtime (and possible
 * C-Runtime-Dlls) are operational.
 */
ULONG XPPAPIENTRY cdllinit(void *data)
{
   char *name = (char*)data;
   /* in this case, data can be casted to (char*)
    * and points to the "Hi"-string of the
    * DLL registration record.
    */
   return 1;
}

/*
 * This is the user-defined EXIT procedure for this DLL.
 * If this function is called, the Xbase++ runtime (and possible
 * C-Runtime-Dlls) is still operational.
 */
ULONG XPPAPIENTRY cdllexit(void *data)
{
   char *name = (char*)data;
   /* in this case, data can be casted to (char*)
    * and points to the "Hi"-string of the
    * DLL registration record.
    */
   return 1;
}

/*
 * This is the Dll-init function which will be called
 * by the OS loader. The function symbol must be linked
 * as the DLL entry point.
 */

#ifdef __IBMCPP__
unsigned long __stdcall _DLL_InitTerm(unsigned long hModule, unsigned long
                                            ulFlag, LPVOID dummy)
#else
BOOL WINAPI DllMain(HINSTANCE hModule, DWORD ulFlag, LPVOID dummy)
#endif
{
   switch (ulFlag) {

      case DLL_PROCESS_ATTACH :
         /* Register the DLL to the Xbase++ Runtime
          * This is the only valid call to the C-API at this point.
          */
         if (!_conRegisterDll((ULONG)hModule, &MyDllRecord))
            return 0;
         break;

      case DLL_PROCESS_DETACH :
         /* Deregister the DLL.
          * This is the only valid call to the C-API at this point.
          */
         _conUnRegisterDll((ULONG)hModule);
         break;

      default:
         return 0;
   }

   return 1;
}

```

#### See also
_conUnRegisterDll()
 

_conRegisterF()
 

XppDllRegistration

#### File info

**Include file**

xppcon.h
xpppar.h

**Dynamic library**

XppRt1.dll

---

## _conRegisterF()
Registers C-API functions at runtime

```
XPPAPIRET XPPAPIENTRY _conRegisterF(XppRegisterFunction *funcs,
                                    int numOfFuncs,
                                    XppRegisterTable *tbl);

```

#### Parameters

**XppRegisterFunction *funcs
**

The table containing symbols and addresses of the functions to be
registered.

**int numOfFuncs
**

The number of functions in the table.

**XppRegisterTable *tbl
**

Information required later by the function _conUnregisterF().

#### Return
The function returns a value > 0 when the registration is successful.

#### Description
The function _conRegisterF() registers symbolic names of C-API functions
at runtime of an Xbase++ application. This is required when C-API
functions are linked into a DLL which is loaded dynamically with DllLoad().
In this case, REQUEST declarations cannot be used in the PRG code for
declaring symbols for the linker. If REQUEST is used to declare a
symbolic name, the DLL must be linked statically.

**Note:** before a dynamically loaded DLL is released using DllUnload(),
all dynamically registered function symbols must be released first with
_conUnRegisterF().

#### [Top]
```
// ---------------------------------------------
// Xbase++ PRG code for dynamic registration of
// C-API function symbols
//

   #include "DLL.CH"

   DllLoad( "F2BIN.DLL" )
   DllCall( "F2BIN.DLL", DLL_CDECL, "my_register" )

// ----------------------------------------------
// C-API code for dynamic registration of symbols
//

/*
 * Functions declared in static table
 */
XppRegisterFunction MyFuncs = { { "F2BIN", F2BIN } ,
                                { "BIN2F", BIN2F } };

/*
 * Static structure to store all information required
 * for later unregistration with _conUnregisterF()
 */
XppRegisterTable MyFuncsInfo;

/* Function which encapsulates registration. It can be called
 * from the DLL startup routine or via DllCall().
 */
int my_register() {
    return _conRegisterF(&MyFuncs,
                         sizeof(MyFuncs) / sizeof(XppRegisterFunction),
                         &MyFuncsInfo);
}

```

#### See also
_conUnRegisterF()
 

_conRegisterDll()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _conUnRegisterDll()
Unregisters DLL written in C before unload

```
BOOL XPPAPIENTRY _conUnRegisterDll(ULONG dllHandle);
```

#### Parameters

**dllHandle
**

The handle of the DLL to unregister. If the handle is not of
type ULONG, a type cast is necessary when passing the value.

#### Return
The function returns TRUE if the unregistration was succesfull.
If FALSE is returned, the DLL probably was never registered using
_conRegisterDll().

#### Description
Unregisters a DLL previously registered via _conRegisterDll() from the Xbase++ 
runtime. If a <destroyFunc> function was specified in the XppDllRegistration 
record passed in the corresponding call to _conRegisterDll(), it is called 
implicitly with <userData> as its parameter before unregistration is performed.

When _conUnRegisterDll() is called, it is very likely that other DLLs are already
deinitialized, so calling other C-API functions or even functions of the
C-library must be avoided.

Every call to _conRegisterDll() must be matched by a corresponding call to
_conUnregisterDll(). This is very important to keep the runtime information 
of Xbase++ consistent. Failure to do so could lead to unexpectable errors.

#### [Top]
```
// ------------------------------------------------
// C-API code for dynamic unregistration of a DLL
// see _conRegisterDll()

```

#### See also
_conRegisterDll()
 

XppDllRegistration
 

_conRegisterF()

#### File info

**Include file**

xppcon.h xpppar.h

**Dynamic library**

XppRt1.dll

---

## _conUnRegisterF()
Unregisters C-API functions at runtime

```
XPPAPIRET XPPAPIENTRY _conUnRegisterF(XppRegisterTable *tbl);
```

#### Parameters

**XppRegisterTable *tbl
**

Information required for unregistration. It is provided by the function
_ConRegisterF().

#### Return
The function returns a value > 0 when unregistration is successful.

#### Description
The function _conUnRegisterF() removes symbols of C-API functions from
the symbol table that have been addded with the function _conRegisterF().

#### [Top]
```
// ----------------------------------------------
// Xbase++ PRG code for dynamic unregistration of
// C-API function symbols
//

   #include "DLL.CH"

   DllCall( "F2BIN.DLL", DLL_CDECL, "my_unregister" )
   DllUnload( "F2BIN.DLL" )

// ------------------------------------------------
// C-API code for dynamic unregistration of symbols

/*
 * Static structure that holds all information required
 * for unregistration. It is filled by _conRegisterF()
 */
XppRegisterTable MyFuncsInfo;

/* Function which encapsulates unregistration. It can be called
 * from the DLL startup routine or via DllCall().
 */
int my_unregister() {
    return _conUnRegisterF(&MyFuncsInfo);
}

```

#### See also
_conRegisterF()
 

_conUnRegisterDll()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## XppDllRegistration
Describes the data required for registering a DLL

```
typedef struct {
      XppRegisterFunction *xppFuncs;
      ULONG                numFunc;
      MomHandle            funcHandle;
      XPPDLLFUNC           createFunc;
      XPPDLLFUNC           destroyFunc;
      void                *userData;
} XppDllRegistration;
```

#### Parameters

***xppFuncs
**

The pointer to a static table of XppRegisterFunction entries.
See _conRegisterF(). If the value is NULL, numFunc must
be set to zero.

**numFunc
**

The number of entries in the xppFuncs table. If numFunc is
zero, the value of xppFuncs is ignored.

**funcHandle
**

This value is reserved for internal use. Do not use this handle.

**createFunc
**

The address of a function which will be called after the DLL is 
loaded. The function will get the <userdata> passed as a parameter.
A value of NULL will be accepted to indicate "no function to call"

XPPDLLFUNC is defined as:

```
   typedef ULONG (* XPPAPIENTRY XPPDLLFUNC)(void *);
```
A return value greater zero indicates succesfull initialization.
If the return value equals to zero, the <destroyFunc> will not be
called when the DLL is unloaded.

**destroyFunc
**

The address of a function which will be called when the DLL is 
about to removed from process space. 
The function will get the <userdata> passed as a parameter.
A value of NULL will be accepted to indicate "no function to call".
The return value should be greater than zero if succesful. However,
it is currently ignored.

***userdata
**

A pointer to any type of data or NULL. This pointer will be passed to
the <createFunc> and <destroyFunc>.

#### Description
The XppDllRegistration record describes the data required to register
a DLL using _conRegisterDll(). It is defined in xppdef.h.

#### [Top]
```
// ------------------------------------------------
// see _conRegisterDll()

```

#### See also
_conRegisterDll()
 

_conUnRegisterDll()
 

_conRegisterF()

#### File info

**Include file**

xppcon.h
xppdef.h

**Dynamic library**

XppRt1.dll

---

### Memory API
The functions described in the chapter on the memory API allow the C
programmer to use Xbase++ memory management for data within a C
function. The memory management of Xbase++ is not based on pointers
(like the ANSI-C functions malloc/free), but on handles. Each memory
object is clearly identified by its handle and the memory area where the
data of the object has been put can only be determined using this
handle. This indirection has various advantages:

-Since all references to memory objects are defined by their handles,
the objects can be moved in memory to reduce fragmentation.

- Memory objects can be resized after generation (_momResize).

- Concurrent access to data from several threads is managed through the
handles. It is guaranteed that only one thread can access a data object
at one time.

- With this access management scheme, it is possible to run the garbage
collector on a separate thread, independent of the rest of the
application.

This mechanism does require more effort to access a memory object.
Before data of an object can be read or changed, the pointer to the data
must be requested via _momLock(). This fixes the position of the object
in memory and prevents simultaneous access from other threads. As soon
as access to the object is complete, the area must be released with
_momUnlock().

**Warning:**
All data from Xbase++ is put in memory objects, which means containers
must also be locked before access. Handles from memory objects
(momHandle) must not be confused with handles from containers
(ContainerHandle). Accessing a momHandle with functions of the container
API or manipulation of a container handle with memory functions will
guarantee fatal results! Put another way, if the wrong type of handles
are used with a particular API, there is no guarantee that an application
will continue to run.

**Note:** Remember that it is not required to use the memory API. If
its use seems too complex at first, memory management of the operating
system or from the C library
can be used. Be aware, however, that if the memory API is not used,
protecting memory from simultaneous access by multiple threads becomes
the responsibility of the programmer (for example it may be handled by
semaphores).

---

## _momAlloc()
Creates a new memory object and returns its handle.

```
MomHandle _momAlloc(ULONG size);
```

#### Parameters

**ULONG size
**

Size needed for the memory object in bytes (the size is NOT limited).

#### Return
This function returns the handle of the created memory object. When not
enough memory is available or another error occurs, the value MOM_NULLHANDLE
is returned. MOM_NULLHANDLE is never a valid handle of a successfully
created memory object.

#### Description
*_momAlloc()* is used to create a new memory object. The newly
created object always has an even number of bytes, but at least <size>
bytes. A new memory object is not automatically assigned a default
value. This means that until it is initialized by the programmer, its
value is meaningless.

A memory object can not be created when there are no more free handles
or not enough memory is available for the object. The cause of a
creation error can be checked with *_conLastError()*.

**Warning:**
As soon as the memory object is no longer needed, *_momFree()* must
be called. This is important because garbage collection is not done for
objects created with *_momAlloc()*. Responsibility for the management
of these objects lies completely with the C programmer.

#### [Top]
```
/*
   Generate a memory object and initialize with NULLs.
*/
#include "xppcon.h"

MomHandle  hNew;
BYTE      *pNew;
LONG       size = 50;

hNew = _momAlloc(size);
if (hNew != MOM_NULLHANDLE)
{
   pNew = _momLock(hNew);

   while (size-- > 0)
        *pNew++ = 0;

   _momUnlock(hNew);
}
else
{
   /* ... error handling */
}

```

#### See also
_momFree()
 

_momResize()
 

_momSize()
 

_conLastError()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momDebug()
Tests for errors in dynamic memory objects.

```
XPPAPIRET _momDebug();
```

#### Return
Returns XPP_ERR_CORRUPTION if memory objects are found whose structures
have been destroyed. Otherwise the return value is NULL.

#### Description
This function serves only as an aid when debugging C functions. It tests
the structure of all dynamic memory objects and determines whether any
writes beyond the limit of an object have occurred. It does not test
whether the content of memory objects or container objects are correct.

Dynamic memory does not only contain the C API generated memory objects and
containers, but also Xbase++ generated objects.

**Note:** If *_momDebug()* returns an error it is always fatal,
because it indicates that internal structures have been destroyed. When
this is the case, an application becomes unpredictable and 
should be terminated.

#### [Top]
```
/*
   Test memory for errors
*/
#include "xppcon.h"

if (_momDebug() != 0)
{
   /* Outputs debugging information and program terminates. */
}
```

#### See also

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momFree()
Releases a memory object.

```
XPPAPIRET _momFree(MomHandle hOld);
```

#### Parameters

**MomHandle hOld
**

Handle of a memory object that is no longer needed. This object must
have been created with *_momAlloc()*.

#### Return
The return value is always 0.

#### Description
*_momFree()* should always be called when a memory object is no
longer needed. If this does not happen the memory object remains
allocated until the end of the Xbase++ program, since no garbage
collection is performed for memory objects created with
*_momAlloc()*.

*Important:*

The handle which is passed to *_momFree()* must belong to an object
created with *_momAlloc()* and not yet released. If this is not the
case, a fatal error is generated and the application terminates. When
calling *_momFree()*, the memory object must not be locked by the
thread making the call, since *_momFree()* would wait endlessly for
the unlock. If the memory object is locked by a different thread,
*_momFree()* waits until *_momUnlock()* is called by that thread
and then releases the object.

#### [Top]
```
/*
   Creation and release of a temporary buffer
*/
#include "xppcon.h"

MomHandle  hNew;
BYTE      *pNew;
LONG       size = 50;

hNew = _momAlloc(size);
if (hNew != MOM_NULLHANDLE)
{
   pNew = _momLock(hNew);

   /*
      ... operations on the memory object
   */

   _momUnlock(hNew);
   _momFree(hNew);
}
```

#### See also
_momAlloc()
 

_momLock()
 

_momUnlock()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momLock()
Fixes a memory object for access and returns the pointer to the data.

```
BYTE *_momLock(MomHandle mhObj);
```

#### Parameters

**MomHandle mhObj
**

Handle of a memory object created with *_momAlloc()*, whose memory
area is to be accessed.

#### Return
Pointer to the first byte of the memory object.

#### Description
*_momLock()* is used to access the data of a memory object. As long
as a memory object is not locked, its position in memory can be changed
by *_momResize()* or at any time by internal memory packing. The call
to *_momLock()* prevents moving of the object. The data of the memory
object can be read and changed via the returned pointer.

*_momLock()* also coordinates access of several threads to a memory
object. If an object is locked from a different thread, *_momLock()*
waits until *_momUnlock()* is called and then locks the object for
this individual thread.

#### [Top]
```
/*
   Generate a memory object and initialize with NULLs.
*/
#include "xppcon.h"

MomHandle  hNew;
BYTE      *pNew;
LONG       size = 50;

hNew = _momAlloc(size);
if (hNew != MOM_NULLHANDLE)
{
   pNew = _momLock(hNew);

   while (size-- > 0)
          *pNew++ = 0;

   /* Note: after the following call the value of pNew is invalid */
   _momUnlock(hNew);
}
else
{
   /* ... error handling */
}

```

#### See also
_momUnlock()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momResize()
Changes the size of a memory object.

```
XPPAPIRET _momResize(MomHandle mhObj, ULONG size);
```

#### Parameters

**MomHandle mhObj
**

Handle of the memory object whose size is to be changed.

**ULONG size
**

Desired size of the memory object in bytes.

#### Return
Returns NULL when the size is successfully changed. Otherwise an error
value is returned and the memory object retins its old size.

#### Description
*_momResize()* is used to change the size of a memory object created
with *_momAlloc()*. If the object is enlarged the previous content
will be remained. The bytes added at the end of the object are not initialized. 
If the object is reduced in size, data bytes at the end of the object are
truncated. The remainder of the content is unchanged.

**Note:** Do not pass a handle to a memory object that is already locked.

#### [Top]
```
/*
   Create a memory object, then change its size
*/
#include "xppcon.h"

MomHandle hNew;

hNew = _momAlloc(10);
if (hNew != MOM_NULLHANDLE)
{
   if (_momResize(hNew, 20) == 0)
   {
      /* ... operations with hNew */
   }
   else
   {
      /* ... error handling */
   }
   _momFree(hNew);
}
else
{
   /* ... error handling */
}

```

#### See also
_momAlloc()
 

_momSize()
 

_momFree()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momSize()
Determines the size of a memory object.

```
XPPAPIRET _momSize(MomHandle mhObj, ULONG *size);
```

#### Parameters

**MomHandle mhObj
**

Handle of the memory object whose size is to be determined.

**ULONG size
**

Pointer to a buffer into which the size of the memory object is
written.

#### Return
Always returns NULL.

#### Description
*_momSize()* is used to determine the size of a memory object. For
this function, it makes no difference whether or not the object is
locked. Note that the functions *_momAlloc()* and *_momResize()*
only define the desired minimal size of the memory object. Since a
slightly larger memory object is allocated under some circumstances,
*_momSize()* can give a value a few bytes larger than what was
allocated.

#### [Top]
```
/*
   Determines the minimal size of a memory object.
*/
#include "xppcon.h"
#include "stdio.h"

MomHandle hNew;
ULONG     size;

hNew = _momAlloc(0);
if (hNew != MOM_NULLHANDLE)
{
   _momSize(hNew, &size);
   printf("Minimal size of a memory object: %ld\n", size);
}

```

#### See also
_momAlloc()
 

_momResize()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

## _momUnlock()
Ends access to a memory object.

```
XPPAPIRET _momUnlock(MomHandle mhObj);
```

#### Parameters

**MomHandle mhObj
**

Handle of a memory object locked with *_momLock()*.

#### Return
Always returns NULL.

#### Description
*_momUnlock()* is used to end access to a memory object. This
function should be called as soon as the pointer to the object's data
(returned by *_momLock()*) is no longer needed.

The unlock should always take place before the end of the function which
has locked the object. Locking a memory object over a longer time span is
not illegal, but should be avoided. The more objects are locked in memory
the less efficient is the packing of memory, which causes fragmentation.

**Note:** Since Xbase++ applications have several internal threads, the position
of the data in memory can be changed at any time after the call to
*_momUnlock()*, either by *_momResize()* or internal memory
packing. That means the pointer returned by *_momLock()* can not be
used after *_momUnlock()*.

#### [Top]
```
/*
   Generate a memory object and initialize with NULLs.
*/
#include "xppcon.h"

MomHandle  hNew;
BYTE      *pNew;
LONG       size = 50;

hNew = _momAlloc(size);
if (hNew != MOM_NULLHANDLE)
{
   pNew = _momLock(hNew);

   while (size-- > 0)
          *pNew++ = 0;

   /* Warning: after the following call the value pNew is invalid */
   _momUnlock(hNew);
}
else
{
   /* ... error handling */
}
```

#### See also
_momLock()

#### File info

**Include file**

xppcon.h

**Dynamic library**

XppRt1.dll

---

### Parameter API
The parameter API provides simple extensions of Xbase++ functionality.
The prototype for C functions called from Xbase++ is:

```
  XPPRET XPPENTRY c_function(XppParamList XppParameters)
```
Access functions available in the parameter API allow access to values
of the argument containers passed in <Xbase2Parameters>. Parameter API
functions can also be used to set the value returned to Xbase++.

It should be noted that the parameter API is specifically for C. This
means that when parameters are read, the data is converted into C data
types. Data is again converted when it is written, this time into
Xbase++ internal data types. Since an Xbase++ container can contain any
data type, the C programmer should test the type of a parameter before
reading it. The values that each of the parameter API functions return
when incorrect parameter types are passed is described in the
documentation of the individual API functions. The following chapter
lists all the functions of the parameter API in alphabetical order.

---

## _paralen()
Determines the number of elements in an array.

```
ULONG _paralen(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position within the parameter list (first position is 1) of the
parameter that is an array whose length is to be determined.

**...
**

The remaining arguments must be of the ULONG type and identify which
subarrays of a multidimensional array to determine the length of. An
index is specified per array dimension to select the subarray. The end
of the array index list must be indicated by incorporating a NULL as the
last value in the list.

#### Return
Returns the length of the array. Arrays of length 0 are possible (if
there are no elements). NULL is also returned when the parameter or the
indexed array element does not refer to an array.

#### Description
_paralen() and _paratype() are used to determine the structure and size
of multidimensional arrays. If the first array index passed to paralen()
is NULL, the length of the entire array is returned. If non-NULL indexes
into the array are passed, the length of the corresponding subarray is
determined. In CA Clipper the function _parinfa() is used to determine
similar information, but it does not support multidimensional arrays.

**Warning:**
To determine the length of an array, a NULL index must always be passed
to indicate the end of the index list. When the array is one
dimensional, a single NULL value should be passed.

#### [Top]
```
/*
   The example determines the length of an array.
*/
#include <xpppar.h>

LONG   len;
                                /* Is parameter 1 an array? */
if ( XPP_IS_ARRAY( _partype(<pList>, 1) ) )
{
   len = _paralen(<pList>, 1, 0);  /* determines the length */
}
else
   len = -1;                    /* error: store illegal length */

```

#### See also
_paratype()
 

_partype()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _paratype()
Determines the type of an array element in a multidimensional array.

```
ULONG _paratype(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position within the parameter list (first position is 1) of the array
parameter whose element is to be checked for type.

**...
**

The remaining arguments must be of the ULONG type and determine the
array element in a multidimensional array. An index is specified per
array dimension. The end of the array index list must be indicated by
incorporating a NULL as the last value in the list (if the first index
is NULL, the function works like _partype()).

#### Return
Returns the array element type. If *ulIndex* is referencing a
parameter that is not an array then XPP_ILLEGAL is returned.

#### Description
_paratype() in connection with _paralen() determines the structure and
size of multidimensional arrays. If the first array index of _paratype()
is NULL, the type of the parameter is returned. If indexes not equal to
NULL are passed, the parameter must be an array and the return value
describes the type of the specified element. In CA-Clipper, the function
_parinfa() is used to determine similar information, but it does not
support multidimensional arrays.

It should be noted that for some types more then one bit is masked in
the return value. Furthermore, the numeric value representing a type
may change in future Xbase++ versions. Because of these reasons the
return value should be tested with one of the macros defined in the
header file xpppar.h. The following table lists the macros and the
types for which the macro evaluates to true:

| Type checking macros |  |  |
|---|---|---|
| Macro | Type | Meaning |
| XPP_IS_UNDEF() | XPP_UNDEF | NIL |
| XPP_IS_CHAR() | XPP_CHARACTER or XPP_MEMO | Character string |
| XPP_IS_MEMO() | XPP_MEMO | Memo character string |
| XPP_IS_NUM() | XPP_NUMERIC or XPP_DOUBLE | Numeric |
| XPP_IS_FLOAT() | XPP_DOUBLE | Floating point |
| XPP_IS_LOGIC() | XPP_LOGICAL | Logical |
| XPP_IS_DATE() | XPP_DATE | Date |
| XPP_IS_ARRAY() | XPP_ARRAY | Array |
| XPP_IS_BLOCK() | XPP_BLOCK | Code block |
| XPP_IS_OBJECT() | XPP_OBJECT | Object |

**Note:**

Since the elements of an array in Xbase++ are permitted to have
different types, each element should be explicitly tested before its
value is accessed.

#### [Top]
```
/*
   Copies the first 10 characters of a character string in a two
   dimensional array
*/
#include <xpppar.h>

ULONG   num = 1;
ULONG   len;
CHAR    buffer[10];
                       /* Is the first parameter an array? */
if ( XPP_IS_ARRAY( _paratype(<pList>, num, 0) ) )
{
                       /* Is first element also an array? */
   if ( XPP_IS_ARRAY( _paratype(<pList>, num, 1, 0) ) )
   {
                       /* Is first element of the subarray a string? */
      if ( XPP_IS_CHAR( _paratype(<pList>, num, 1, 1, 0) ) )
      {
                       /* copy string */
         len = _parc(buffer, sizeof(buffer), <pList>, num, 1, 1, 0);
      }
   }
}
```

#### See also
_paralen()
 

_partype()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _parc()
Copies a character string parameter into the passed buffer.

```
ULONG _parc(CHAR* cBuffer, ULONG ulSize,
            XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**CHAR *pcBuffer
**

Pointer to the buffer into which the character string is to be copied. A
NULL character always terminates the character string.
**Note:**
Character strings in Xbase++ can also contain NULL characters.

**ULONG ulSize
**

Size of the passed buffer. The copied character string contains a
maximum of <ulSize>-1 characters.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter from which the character string is to
be copied (first position is 1).

**...
**

The remaining arguments must be of ULONG type and are considered only
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension in order to specify the element from
which the character string is to be copied.
**note:**
The end of an array index list must be indicated by incorporating a NULL
as the last value in the list.

#### Return
Returns the number of characters actually copied (maximum is the value
of <ulSize>). When the parameter or the indexed array element is not a
character string, NULL is returned and the buffer is not changed.

#### Description
_parc() makes it possible to access a character string which was passed
as a parameter from Xbase++. The caller must make a buffer available
into which the character string is copied. The character string is
truncated if the buffer is not large enough. In any case, a NULL
character is written into the buffer after the character string. The
return value indicates the number of characters actually copied (maximum
of <ulSize> - 1 characters).

To modify the data in a parameter, storc() is used. To avoid copying or
if the character strings are very long, an Xbase++ character string can
also be accessed directly through the container API.

**Note:**

A 'static' array should not be used for the buffer. Since Xbase++ can
use several threads internally, each function can be active in multiple
threads simultaneously. Because the length of character strings is
variable, it is also recommended that the buffer will be dynamically
allocated. The C functions malloc() and free() may be used, but it is
better to request the memory through the memory API since this better
prevents memory fragmentation.

#### [Top]
```
/*
   Copies the first 10 characters of a character string.
*/
#include <xpppar.h>

ULONG   len;
CHAR    buffer[10];
                                /* Is the second parameter a string? */
if ( XPP_IS_CHAR( _partype(<pList>, 2) ) )
{                               /* copy the string */
   len = _parc(buffer, sizeof(buffer), <pList>, 2);
}
```

#### See also
_parclen()
 

_partype()
 

_retc()
 

_retclen()
 

_storc()
 

_storclen()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _parclen()
Determines the length of a character string parameter.

```
ULONG _parclen(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which has the character string (first
parameter is 1).

**...
**

The remaining arguments must be of ULONG type and are only considered
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension in order to specify the element which
has the character string.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Returns the length of the character string. Character strings of NULL
length are possible. When the parameter or the indexed array element is
not a character string, NULL is also returned.

#### Description
_parclen() determines the length of a character string which was passed
as a parameter from Xbase++. NULL characters within the character string
are also counted. However, the terminating NULL character is not
counted. A buffer allocated for parc() should be one character longer
than the length returned from _parclen().

#### [Top]
```
/*
   Determines the length of a character string.
*/
#include <xpppar.h>

LONG   len;
                                /* Is second parameter 2 a string ? */
if ( XPP_IS_CHAR( _partype(<pList>, 2) ) )
{
   len = _parclen(<pList>, 2);  /* determines the length */
}
else
   len = -1;                    /* error: store illegal length */

```

#### See also
_parc()
 

_partype()
 

_retc()
 

_retclen()
 

_storc()
 

_storclen()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _pards()
Writes a date value as a character string into a passed buffer.

```
void _pards(CHAR cBuffer[8],
            XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**CHAR cBuffer[8]
**

Pointer to a buffer into which the date character string is to be
written. The character string is always 8 characters long. Note,
that it is not terminated with a NULL character.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter containing the date value (first
parameter is 1).

**...
**

The remaining arguments must be of ULONG type and are only considered
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension to specify the element which contains
the date.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
No return value.

#### Description
_pards() writes a date value which was passed as a parameter from
Xbase++, into a buffer as a character string in the format "YYYYMMDD".
The year is written with 4 digits, month and day with 2 digits, padded
with zero if needed (Example: 7/22/94 -> "19940722"). Please note that 
the character string is not terminated with a NULL character.

When the parameter or the indexed array element do not contain a date
value, the buffer is not changed. If the value is a NULL date, the
character string is filled with blank spaces.

**Note:**
A static' array should not be used for the buffer. Since Xbase++
supports multithreading, each function can be active in more than one
thread simultaneously.

#### [Top]
```
/*
   Outputs a formatted date value to stdout.
*/
#include <xpppar.h>
#include <stdio.h>

CHAR buffer[8];
                                /* Is parameter 3 a date? */
if ( XPP_IS_DATE( _partype(<pList>, 3) ) )
{
   _pards(buffer, <pList>, 3);
   printf("%.2s. day in the %.2s. month of the year %.4s .\n",
          &amp.buffer[6], &amp.buffer[4], buffer);
}
else
   printf("Error: Parameter 3 is not a date!\n");
```

#### See also
_retds()
 

_stords()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _parl()
Determines the value of a logical parameter.

```
BOOL _parl(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which contains the logical value (first
parameter is 1).

**...
**

The remaining arguments must be of ULONG type and are only considered
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension to select the element which has the
logical value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Returns TRUE (= 1) or FALSE (= 0). When the parameter does not contain a
logical value, FALSE is returned.

#### Description
_parl() is used to read a logical value from a parameter.

#### [Top]
```
/*
   Reads a logical value from a parameter.
*/
#include <xpppar.h>

BOOL logic;
                                /* Is parameter 4 a logical value ? */
if ( XPP_IS_LOGIC( _partype(<pList>, 4) ) )
{
   logic = _parl(<pList>, 4);   /* OK, read */
}
```

#### See also
_retl()
 

_storl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _parnd()
Returns the value of a numeric parameter as a floating point number.

```
DOUBLE _parnd(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which contains the numeric value (first
parameter is 1).

**...
**

The remaining arguments must be of ULONG type and are only considered
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension to specify the element which has the
numeric value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Returns a double value. When the parameter does not contain a numeric
value, NULL is returned.

#### Description
_parnd() is used to read a numeric value from a parameter.

#### [Top]
```
/*
   Reads a numeric value from a parameter.
*/
#include <xpppar.h>

double numDouble;
/* Is parameter 5 a numeric value? */
if ( XPP_IS_NUM( _partype(<pList>, 5) ) )
{
   numDouble = _parnd(<pList>, 5);
}
```

#### See also
_retnd()
 

_stornd()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _parnl()
Returns the integer value of a numeric parameter.

```
LONG _parnl(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which contains the numeric value (first
parameter is 1).

**...
**

The remaining arguments must be of ULONG type and are only considered
when the parameter <ulIndex> is an array. In this case, an index is
specified for each array dimension to select the element which has the
numeric value.
**Warning:**
The end of the list of array indexes must be indicated with a NULL
index.

#### Return
Returns the value of the numeric parameter as a LONG value. If the value
is not an integer, it is rounded.

#### Description
_parnl() is used to read a numeric value from a parameter.

**Note:**

The numeric type in Xbase++ can have values which can not be represented
in a LONG. No check for 'overflow' takes place. The return value is
undefined if the parameter's value is too large. For numeric type
parameters, the function _partype() returns additional information as to
whether the value has decimal places or is too large to be converted to
a LONG.

#### [Top]
```
/*
   Reads a numeric value as LONG from a parameter.
*/
#include <xpppar.h>

LONG numLong;
LONG type;

type = _partype(<pList>, 5);  /* determine the type of parameter 5 */

/* Is it numeric value and not double? */
if ( XPP_IS_NUM( type )  &&  ! XPP_IS_FLOAT( type) )
{
   numLong = _parnl(<pList>, 5);
}
```

#### See also
_partype()
 

_retnl()
 

_stornl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _partype()
Determines the type of a parameter or the number of parameters.

```
ULONG _partype(XppParamList pList, ULONG ulIndex);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter whose type is to be determined (first
parameter is one) or zero when the number of parameters is to be returned.

#### Return
When *ulIndex* is equal to NULL the number of parameters passed to
the actual function is returned. If *ulIndex* is not equal to NULL,
*_parType()* returns the type of the parameter and whether the
parameter was passed by reference.

#### Description
*_partype()* is used to determine the type of a parameter before its
value is accessed. (In CA-Clipper the function _parinfo() was used to do
this).

It should be noted that for some types more then one bit is masked in
the return value. Furthermore, the numeric value representing a type
may change in future Xbase++ versions. Because of these reasons the
return value should be tested with one of the macros defined in the
header file xpppar.h. The following table lists the macros and the
types for which the macro evaluates to true:

| Type checking macros |  |  |
|---|---|---|
| Macro | Type | Meaning |
| XPP_IS_UNDEF() | XPP_UNDEF | NIL |
| XPP_IS_CHAR() | XPP_CHARACTER or | Character string |
|  | XPP_MEMO |  |
| XPP_IS_MEMO() | XPP_MEMO | Memo character string |
| XPP_IS_NUM() | XPP_NUMERIC or | Numeric |
|  | XPP_DOUBLE |  |
| XPP_IS_FLOAT() | XPP_DOUBLE | Floating point |
| XPP_IS_LOGIC() | XPP_LOGICAL | Logical |
| XPP_IS_DATE() | XPP_DATE | Date |
| XPP_IS_ARRAY() | XPP_ARRAY | Array |
| XPP_IS_BLOCK() | XPP_BLOCK | Code block |
| XPP_IS_OBJECT() | XPP_OBJECT | Object |
| XPP_IS_REFPAR() |  | Parameter was passed |
|  |  | by reference |

#### [Top]
```
/*
   Test whether a parameter was passed by reference and change its
   value.
*/
#include <xpppar.h>

if ( XPP_IS_REFPAR( _partype(<pList>, 6) ) )
{
   _storc("This string is returned to Xbase++.",
          <pList>, 6);
}

/*
   get the number of parameters
*/
#define PCOUNT(paramList)   _partype(paramList, 0)

```

#### See also
_paratype()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _ret()
Sets the return value of the function to NIL.

```
BOOL _ret(XppParamList pList);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list for the function whose return
value is being set.

#### Return
Always returns TRUE.

#### Description
_ret() is used to return a NIL value to Xbase++. Calling this function
does not exit the function but merely sets the return value. After the 
call an access to other C-API functions except for *_conRelease()* is not 
allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should always be returned for procedures, which are
functions without return values.

#### [Top]
```
/*
   Sets NIL as the return value and terminates the function.
*/
#include <xpppar.h>

_ret(<pList>);
return;

```

#### See also
_stor()
 

_retc()
 

_retclen()
 

_retds()
 

_retl()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retc()
Returns a string as a character string to Xbase++.

```
BOOL _retc(XppParamList pList, CHAR *cString);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose return value
is being set.

**CHAR *cString
**

NULL terminated C string which is copied into the return container.

#### Return
If the string is copied successfully into the return container, the
function returns TRUE. If the return value is FALSE, not enough memory
is available for the string to be copied.

#### Description
_retc() is used to return a C string as a character string to Xbase++.
The string is copied up to the first NULL character. Calling this
function does not exit the actual function, but merely sets the return
value. After the call an access to other C-API functions except for *_conRelease()*
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Defines a string as a return value of a function (without exiting
   the function)
*/
#include <xpppar.h>

if (_retc(<pList>, "Default Return String") == FALSE)
   return;

if ( XPP_IS_NUM( _partype(<pList>, 1) ) )
   _retc(<pList>, "Numeric Value");

if ( XPP_IS_DATE( _partype(<pList>, 1) ) )
   _retc(<pList>, "Date Value");

```

#### See also
_storc()
 

_storclen()
 

_ret()
 

_retclen()
 

_retds()
 

_retl()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retclen()
Sets a character string with explicit length as a return value.

```
BOOL _retclen(XppParamList pList, CHAR *cBuffer, ULONG ulSize);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose return value
is being set.

**CHAR *cBuffer
**

Pointer to the string which is to be copied into the return container.

**ULONG ulSize
**

Length of the string which is to be copied.

#### Return
If the string is copied successfully, the function returns TRUE. If the
return value is FALSE, not enough memory is available for the string to
be copied.

#### Description
_retclen() is used to return a string which may contain NULL characters
as a character string to Xbase++. The string, including NULL characters,
is copied into the return container up to the specified length. Calling
this function does not exit the actual function, but merely sets the
return value. After the call an access to other C-API functions except for *_conRelease()*
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Reads data from a file and sets it as the return value of the
   function.
*/
#include <xpppar.h>
#include <stdio.h>

CHAR  buffer[1024];
ULONG len;

len = fread(<file>, buffer, 1024);
retclen(<pList>, buffer, len);

```

#### See also
_storc()
 

_storclen()
 

_retc()
 

_retc()
 

_retds()
 

_retl()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retds()
Returns a character string as a date value to Xbase++.

```
BOOL _retds(XppParamList pList, CHAR *cDate);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose return value
is being set.

**CHAR *cDate
**

Pointer to a string which represents a date in the form "YYYYMMDD".

#### Return
Always returns TRUE.

#### Description
_retds() is used to return a date value. The string must contain a date
in the format "YYYYMMDD",zero padded if needed. All additional
characters in the string are ignored. If the string can not be converted
into a valid date, the return value is set to a NULL date. Calling this
does not exit the actual function, but merely sets the return value. 
After the call an access to other C-API functions except for *_conRelease()*
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Returns the date 7/25/1994
*/
#include <xpppar.h>

retds(<pList>, "19940725");

```

#### See also
_stords()
 

_ret()
 

_retc()
 

_retclen()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retl()
Returns a logical value to Xbase++.

```
BOOL _retl(XppParamList pList, BOOL lValue);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose return value
is being set.

**BOOL lValue
**

Logical value which is to be returned (1 = TRUE, 0 = FALSE).

#### Return
Always returns TRUE.

#### Description
_retl() is used to return a logical value. Calling this function does
not exit the actual function, but merely sets the return value.
After the call an access to other C-API functions except for *_conRelease()*
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Return of a logical value.
*/
#include <xpppar.h>

retl(<pList>, TRUE);

```

#### See also
_retl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retnd()
Returns a floating point numeric value to Xbase++.

```
BOOL _retnd(XppParamList pList, double nFloatVal);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose
return value is being set.

**double nFloatVal
**

Numeric return value.

#### Return
Always returns TRUE.

#### Description
_retnd() is used to return a DOUBLE as a numeric value. Calling this
function does not exit the actual function, but merely sets the return
value. After the call an access to other C-API functions except for *_conRelease()*
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Returns a double value
*/
#include <xpppar.h>

retnd(<pList>, 19.940725);

```

#### See also
_stornd()
 

_stornl()
 

_ret()
 

_retc()
 

_retclen()
 

_retds()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _retnl()
Returns an integer numeric value to Xbase++.

```
BOOL _retnl(XppParamList pList, LONG nIntVal);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list of the function whose return value
is being set.

**LONG nIntVal
**

Numeric return value.

#### Return
Always returns TRUE.

#### Description
_retnl() is used to return an integer numeric value. Calling this
function does not exit the actual function, but merely sets the return
value. After the call an access to other C-API functions except for *_conRelease()* 
is not allowed anymore and the function should return immediately.

**Note:**
To insure correct operation, a return value has always to be set. In
Xbase++, NIL should be returned for procedures, which are functions
without return values.

#### [Top]
```
/*
   Returns a LONG value as a numeric value
*/
#include <xpppar.h>

_retnl(<pList>, 42);

```

#### See also
_stornd()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _stor()
Assigns the value NIL to a parameter.

```
BOOL _stor(XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the specified parameter
is an array. They must be of ULONG type. To select an element of the
array an index is specified for each array dimension. If the array value
itself should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Always returns TRUE.

#### Description
_stor() is used to set the value of a parameter to NIL. The new value is
only returned to Xbase++ when the parameter was passed by reference. But
further checks of the parameter from within the C function by the _par
functions show the new value regardless of how it was passed.

#### [Top]
```
/*
   Sets a parameter to NIL.
*/
#include <xpppar.h>

_stor(<pList>, 1, 0);

```

#### See also
_ret()
 

_partype()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _storc()
Assigns a character string as the new value of a parameter.

```
BOOL _storc(CHAR *cString,
            XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**CHAR *cString
**

NULL terminated C string which is copied into the parameter container.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the specified parameter
is an array. They must be of ULONG type. To select an element of the
array, an index is specified each array dimension. If the array value
itself should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
If the string could be copied successfully into the parameter, the
function returns TRUE. If the return value is FALSE, not enough memory
is available for the string to be copied.

#### Description
_storc() is used to assign a string as an Xbase++ character string to a
parameter. The string is copied up to the first NULL character. This is
normally used along with parameters passed by reference to return
multiple values to the calling function. However, the changed parameters
can also be checked again within the C function.

#### [Top]
```
/*
   Assigns a string to the second parameter
*/
#include <xpppar.h>

if ( XPP_IS_ARRAY( _partype(<pList>, 1) ) )
   /*
      To overwrite an array value a NULL index must be indicated for the
      array.
   */
   _storc("New Value", <pList>, 1, 0);
else
   /*
      Parameter is not an array, so the indication of a NULL index is
      unnecessary.
   */
   _storc("New Value", <pList>, 1);

```

#### See also
_storclen()
 

_retc()
 

_retclen()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _storclen()
Assigns a character string of explicit length to a parameter.

```
BOOL _storclen(CHAR *pBuffer, ULONG ulSize,
               XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**CHAR *pBuffer
**

Pointer to a string which is copied into the parameter.

**ULONG ulSize
**

Length of the string which is to be copied.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be modified (first
parameter is 1).

**...
**

The remaining arguments are only considered when the parameter is an
array. They must be of ULONG type. To select an element of the array an
index is specified for each array dimension. If the array value itself
should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
If the string is copied successfully, the function returns TRUE. If the
return value is FALSE, not enough memory is available for the string to
be copied.

#### Description
The function _storclen() is used to assign a string which may contain
NULL characters to a parameter. The string is copied up to the indicated
length including NULL characters. It can, therefore, be overwritten
after a call of the function. This function is normally used along with
parameters passed by reference to return multiple values to the calling
function. However, the changed parameters can also be accessed again
within the C function.

#### [Top]
```
/*
   Assigns a new value to the first three parameters.
*/
#include <xpppar.h>
#include <stdlib.h>

CHAR  buffer[80];
ULONG num;

for (num = 1; num < 3; num++)
{
   sprintf(buffer, "New value for parameter %d", num);
   storclen(buffer, strlen(buffer), <pList>, num, 0);
}

```

#### See also
_storc()
 

_retc()
 

_retclen()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _stords()
Assigns a character string as a date value to a parameter.

```
BOOL _stords(CHAR* cDate,
             XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**CHAR *cDate
**

Pointer to a string which represents a date in the form "YYYYMMDD".
Only the first 8 characters of the string will be regarded.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the parameter is an
array. They must be of ULONG type. To select an element of the array an
index is specified for each array dimension. If the array value itself
should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Always returns TRUE.

#### Description
_stords() is used to return a date value. The string must contain a zero
padded date in the form "YYYYMMDD". Any additional characters in the
string are ignored. If the string can not be converted into a valid
date, the parameter value is set to a NULL date.

This function is normally used along with parameters passed by reference
to return multiple values to the calling function. However, the changed
parameters can also be accessed again within the C function.

#### [Top]
```
/*
   Assigns a date to a parameter
*/
#include <xpppar.h>

stords("19940726", <pList>, 1, 0);

```

#### See also
_retds()
 

_pards()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _storl()
Assigns a logical value to a parameter.

```
BOOL _storl(BOOL lValue,
            XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**BOOL lValue
**

Logical value for the parameter (1 = TRUE, 0 = FALSE).

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the parameter is an
array. They must be of ULONG type. To select an element of the array an
index is specified for each array dimension. If the array value itself
should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Always returns TRUE.

#### Description
_storl() is used to assign a logical value to a parameter. This function
is normally used along with parameters passed by reference to return
multiple values to the calling function. However, the changed parameters
can also be accessed again within the C function.

#### [Top]
```
/*
   Setting a parameter to true.
*/
#include <xpppar.h>

storl(TRUE, <pList>, 1, 0);

```

#### See also
_retl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _stornd()
Assigns a floating point numeric value to a parameter.

```
BOOL _stornd(double nFloatVal,
             XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**double nFloatVal
**

Floating point value for the parameter.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the parameter is an
array. They must be of ULONG type. To select an element of the array an
index is specified for each array dimension. If the array value itself
should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Always returns TRUE.

#### Description
_stornd() is used to assign a numeric value to a parameter. This
function is normally used along with parameters passed by reference to
return multiple values to the calling function. However, the changed
parameters can also be accessed again within the C function.

#### [Top]
```
/*
   Assigns a double value to a parameter.
*/
#include <xpppar.h>

stornd(19.940725, <pList>, 3, 0);

```

#### See also
_stornl()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## _stornl()
Assigns an integer numeric value to a parameter.

```
BOOL _stornl(LONG nIntVal,
             XppParamList pList, ULONG ulIndex, ...);
```

#### Parameters

**ULONG nIntVal
**

Return value.

**XppParamList pList
**

Pointer to the Xbase++ parameter list, which is used to provide
access to the parameter.

**ULONG ulIndex
**

Position of the parameter which is to be changed (first parameter
is 1).

**...
**

The remaining arguments are only considered when the parameter is an
array. They must be of ULONG type. To select an element of the array an
index is specified for each array dimension. If the array value itself
should be replaced, NULL must be specified as the first value.
**Note:**
The end of the array index list must be indicated by incorporating a
NULL as the last value in the list.

#### Return
Always returns TRUE.

#### Description
_stornl() is used to assign an integer numeric value to a parameter.
This function is normally used along with parameters passed by reference
to return multiple values to the calling function. However, the changed
parameters can also be accessed again within the C function.

#### [Top]
```
/*
   Assigns a numeric value to parameter 1
*/
#include <xpppar.h>

stornl(42, <pList>, 1, 0);

```

#### See also
_stornd()
 

_retnd()
 

_retnl()

#### File info

**Include file**

xpppar.h

**Dynamic library**

XppRt1.dll

---

## The Xbase++ PreProcessor API

---

### PreProcessor API Overview
The Alaska Xbase++ PreProcessor API provides an interfaces
to use the Pre-Processor of the Xbase++ compiler package
in Xbase++ applications.

---

### Using the Xbase++ PreProcessor API
The Xbase++ PreProcessor API compromises of a set of DLL's, import
library files, the include file xpppp.ch as well as supplementary
files like sample source code. The functionality itself can be used
by function calls.

The include file xpppp.ch should be included into the .PRG-file.
The DLL aspapib.dll can be used either dynamically by calling
the functions by symbol or statically. In the latter case, add 
a request to the corresponding import library, aspapib.lib,
to the project file or to the source code using *#pragma library*.

The PreProcessor-API consists of two DLL's. The application usually
links to aspapib.lib. This DLL dynamically wraps the core functionality
of the PreProcessor found in aspapi.dll. This design makes it easy to
optionally deploy the Xbase++ PreProcessor to a customer site.

---

### Deploying the Xbase++ PreProcessor API
The application needs to be fitted with additional DLL's to
work properly. Theses are executable files providing the API:

| Runtime DLLs |  |
|---|---|
| Name | Source-Directory |
| aspapi.dll | <root>\RUNTIME |
| aspapib.dll | <root>\RUNTIME |

Both DLL's must be copied either into the directory of the
applications' EXE file, or to a directory pointed to by the
environment variable PATH. It is recommended to use the
same directory that is used for the Xbase++ runtime DLLs.

Please comply with the license agreement.

---

### PreProcessor API Reference

---

## PPGetMessage()
Returns the textual description of an error code

```
PPGetMessage( <nError> ) --> cMessage
```

#### Parameters

**<nError>
**

*<nError>* is the numerical error code returned by 
a function of the PreProcessor-API.

#### Return
The return value of PPGetMessage() is a character string.

#### Description
The function PPGetMessage() retrieves the textual description
of an error code caused by the PreProcessor-API. The error
texts are either specific errors of the PreProcessor-API (see xpppp.ch),
errors of the Xbase++-Runtime system (see error.ch) or
operating system errors.

#### Show error message [Top]
```
// This sample shows how to use PPGetMessage()
   #include "xpppp.ch"
   #pragma library("aspapib.lib")

   PROCEDURE Main
   LOCAL nError
   LOCAL cInput, cOutput

         nError := PreprocessorInstall("std.ch")
         IF nError != XPP_ERR_NONE
              ? PPGetMessage(nError)
              QUIT
         ENDIF
         // pass errornous #define
         cInput := "#define 1"
         nError := PreProcessLine(cInput, @cOutput)
         IF nError != XPP_ERR_NONE
              // print error
              ? cInput +": "+PPGetMessage(nError)
         ENDIF
         PreprocessorUninstall()
   RETURN
```

#### See also
PreProcessorInstall()
 

PreProcessLine()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## PPSplitLine()
Splits a multi-line into an array of single lines

```
PPSplitLine( <cLine> ) --> aMultipleLines
```

#### Parameters

**<cLine>
**

*<cLine>* is a character string.

#### Return
The return value of PPSplitLine() is a one-dimensional array
containing the splitted lines.

#### Description
Many PreProcessor *commands* or *translates* transform 
a simple command into a series of function calls, method calls or
even conditional statements spread over multiple lines. The function
PPSplitLine() parses the output string of the PreProcessor for line
breaks (marked by a semicolon) and puts them separated into elements
of an one-dimensional array. The function takes care of the semicolon
only outside of literals, such as string literals.

#### Break line into multiple lines [Top]
```
// This sample shows how to split
// one line containing multiple statements into
// separate lines
   #include "xpppp.ch"
   #pragma library("aspapib.lib")

   PROCEDURE Main
   LOCAL cMulti
   LOCAL aLines
   LOCAL cInput

         IF PreprocessorInstall("std.ch") != XPP_ERR_NONE
            QUIT
         ENDIF

         ? cInput := "SET INDEX TO ( cAppPath + cNtxName )"
         PreProcessLine(cInput, @cMulti)

         ? cMulti

         // cMulti should now contain:
         // "ordListClear() ;ordListAdd( ( cAppPath + cNtxName ) )"

         ? aLines := PPSplitLine(cMulti)
         /*
          * aLines now contains two elements:
          * aLines[1] => "ordListClear() "
          * aLines[2] => "ordListAdd( ( cAppPath + cNtxName ) )"
          */
         PreprocessorUninstall()
   RETURN
```

#### See also
PreProcessorInstall()
 

PreProcessLine()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## PreProcessFile()
Preprocess a whole file

```
PreProcessFile( <cInputFileName>, <cPPOName>) --> nErrNum
```

#### Parameters

**<cInputFileName>
**

The parameter *<cInputFileName>* is a character string containing
a file name. This file will be read in and translated.

**<cPPOName>
**

*<cPPOName>* is the file name of the target file. It is a character string.

#### Return
The return value of PreProcessFile() is a numerical value indicating
the success or error of the function. If no error occured,
the returned value is XPP_ERR_NONE.

#### Description
The function PreProcessFile() processes the contents of the file *<cInputFileName>*
and writes the translated output to a file named *<cPPOName>*. If the file 
*<cPPOName>* already exists it will be overwritten.

#### See also
PreProcessorInstall()
 

PreProcessLine()
 

PPGetMessage()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## PreProcessLine()
Preprocesses one line

```
PreProcessLine( <cInputLine>, <cOutputLine>, [<nOutLen>]) --> nErrNum
```

#### Parameters

**<cInputLine>
**

The parameter *<cInputLine>* is a character string to be
translated.

**<cOutputLine>
**

The parameter *<cOutputLine>* receives the translated output as
a character string. This parameter must be passed by reference.

**<nOutLen>
**

The parameter *<nOutLen>* tells how many byte are available in the 
output buffer. The default value for this optional parameter equals
to len(*<cOutputLine>*).

#### Return
The return value of PreProcessLine() is is a numerical value indicating
the success or error of the function. If no error occured,
the returned value is XPP_ERR_NONE.

#### Description
The function PreProcessLine() processes the input, using all previously
defined #commands, #translates or #defines. It can be used to define a new
command, translate or define constant or to apply the defined set of commands,
translates or defines to the input string. The output string will be empty
if the input string contains a definition, the translation of the input
otherwise.

#### Pre-process user input [Top]
```
// This sample shows how to use PreProcessLine()
// to execute user input
   #include "xpppp.ch"
   #pragma library("aspapib.lib")
   PROCEDURE Main(cInput)
   LOCAL nError
   LOCAL cOutput
   LOCAL aCmds
   LOCAL i

         // install PP
         nError := PreprocessorInstall("std.ch")
         IF nError != XPP_ERR_NONE
              ? PPGetMessage(nError)
              QUIT
         ENDIF
         // pre-process line
         cOutput := "" //space()
         nError := PreProcessLine(cInput, @cOutput)
         IF nError != XPP_ERR_NONE
              ? PPGetMessage(nError)
         ELSE
              ? cOutput
              // split translated line into array
              aCmds := PPSplitLine(cOutput)
              FOR i:=1 TO len(aCmds)
                  // sequentially execute the statements
                  &(aCmds[i])
              NEXT
         ENDIF
         // uninstall PP
         PreprocessorUninstall()
   RETURN
```

#### See also
PreProcessorInstall()
 

PreProcessFile()
 

PPGetMessage()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## PreprocessorInstall()
Installs the PreProcessor

```
PreProcessorInstall( [<cStdchFileName>] ) --> nErrNum
```

#### Parameters

**<cStdchFileName>
**

*<cStdchFileName>* determines the initial command file like 'std.ch'. 
All directories listed in the SET INCLUDE= environment variable are
searched. If not passed no command file is used.

#### Return
The return value of PreprocessorInstall() is is a numerical value indicating
the success or error of the function. If no error occured,
the returned value is XPP_ERR_NONE.
Error numbers are defined in xpppp.ch. To retrieve the error message, use
PPGetMessage().

#### Description
The function PreprocessorInstall() must be called before any other function of
the PreProcessor-API can be called. The passed parameter is the name of a
command file (ch-file) including default commands, translates or defines.
A typical command file is *std.ch*.
There is only one PreProcessor-API active at the same time for one 
application process, but it can be used shared among different threads.

#### See also
PreprocessorUninstall()
 

PreProcessLine()
 

PPGetMessage()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## PreprocessorUninstall()
Deinstalls the preprocessor

```
PreprocessorUninstall() --> nError
```

#### Return
The return value of PreprocessorUninstall() is is a numerical value indicating
the success or error of the function. If no error occured,
the returned value is XPP_ERR_NONE.

#### Description
Deinstalls the PreProcessor-API. Any call to functions of the API
is illegal afterwards, except to PreProcessorInstall() to reinstall the
API. The function is required to be able to reinstall the PreProcessor-API 
with a different default command file.

#### See also
PreProcessorInstall()
 

PreProcessLine()
 

PPGetMessage()

#### File info

**Include file**

xpppp.ch

**Static library**

aspapib.lib

**Dynamic library**

aspapib.dll

---

## The AES Crypto Extension for Xbase++

---

### AES Crypto Extension Overview
This chapter describes the fundamentals of the encryption technology
built into Xbase++.

About cryptology and AES

Simple encryption and decryption

Encryption and decryption of databases

Building secure applications

---

### About cryptology and AES
Encryption means ciphering data using a key to make
the data unusable to others. Decrypting ciphered data 
deciphers the so called cipher text using a key to reproduce
the original data. Encryption is not the same as encoding data,
because encoding data solely relies on the transformation algorithm.
In contrast, encryption relies on the key and the algorithm.
If encoding is used to veil data, the transformation algorithm merely is
the key to de-/cipher the data. This not only is very impractical because
it would be required to invent a new algorithm each time a new key is required,
but cannot be considered as secure, too. There is always a way
to reengeneer the algorithm. Using encryption, the algorithm can
be publicly available, because the level of security solely depends
on the key.

***General encryption/decryption scheme***

AES, or Advanced Encryption Standard, is the successor of the
Data Encryption Standard (DES). AES is a block code with possible
key lengths of 128, 192 or 256 bit. The block length can vary
between 16, 20, 24, 28 byte and 32 byte. Xbase++ currently works
with a fixed block length of 16 byte. AES is considered to be
thousands of times more secure than DES because the number
of possible keys is higher.

For details about AES, please refer to the AES documentation
published by NIST, standard code FIPS-197.
See the home page of AES: http://csrc.nist.gov/encryption/aes/

**Copyright notes**

The AES implementation used by Xbase++ is copyright by Dr. Brian Gladman.
Original copyright follows.

```
Copyright note:
 -------------------------------------------------------------------------
 Copyright (c) 2001, Dr Brian Gladman <brg@gladman.uk.net>, Worcester, UK.
 All rights reserved.

 TERMS

 Redistribution and use in source and binary forms, with or without
 modification, are permitted subject to the following conditions:

  1. Redistributions of source code must retain the above copyright
     notice, this list of conditions and the following disclaimer.

  2. Redistributions in binary form must reproduce the above copyright
     notice, this list of conditions and the following disclaimer in the
     documentation and/or other materials provided with the distribution.

  3. The copyright holder's name must not be used to endorse or promote
     any products derived from this software without his specific prior
     written permission.

 This software is provided 'as is' with no express or implied warranties
 of correctness or fitness for purpose.
 -------------------------------------------------------------------------
 Issue Date: 21/01/2002
```
The Secure Hash Algorithms, SHA-256, SHA-384 and SHA-512
used by Xbase++ is copyright by Mr. A.D. Gifford.
Original copyright follows.

```
/*
 * FILE:	sha2.c
 * AUTHOR:	Aaron D. Gifford <me@aarongifford.com>
 *
 * Copyright (c) 2000-2001, Aaron D. Gifford
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holder nor the names of contributors
 *    may be used to endorse or promote products derived from this software
 *    without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTOR(S) ``AS IS'' AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTOR(S) BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 * OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 * LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 * OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 * SUCH DAMAGE.
 */
```

---

### Simple encryption and decryption
Xbase++ provides a set of classes to manage encryption for
many kind of data, be it a simple character string, or a complete
file. The classes reflect several roles used in encryption:

| Xbase++ Cryptographic classes |  |  |
|---|---|---|
| Role | Xbase++ class | method |
| Key generator | SecureKey() | generate() |
| Key provider | SecureKey() |  |
| Crypto provider | AesCrypt() |  |
| Crypto user | CryptFile() CryptTable() |  |

To encrypt a string, for example, you need to provide a key. A key
can be generated by calling SecureKey():generate(), 
or manually supplied
either in binary form or hexadecimal notation. After the key is setup,
an instance of AesCrypt() is required to prepare 
for encryption and/or
decryption. Both directions are possible, but the application must know
about the encryption status of the data. The key object passed to
AesCrypt():new() is not stored inside of this instance. For security reasons,
The method oSecureKey:destroy() should be called right after supplying the key.
Assigning NIL to a variable holding an instance of SecureKey() won't
destroy the key immediately.

The CryptFile() class provides encryption/decryption at the level of files.
Please refer to CryptFile() for details.

---

### Encryption and decryption of databases
Xbase++ integrates encryption of data also into it's DatabaseEngines.
Currently, only tables managed by the FOXDBE can be encrypted.
To use encryption for a table, a key will be required again, and a
crypto provider. The CryptTable()class 
manages the configuration
of the DBE, using the supplied crypto provider instance (ie. of AesCrypt()).

A database is encrypted by openening the source table, setting up
the structure for the target table by calling oCryptTable:setupStruct(),
and enabling encryption for the target table by calling oCryptTable:enable().
Now, the records of the source table can be appended to the target table.
If an index is used, it must be created after enabling encryption.

If creating an encrypted table the method <oCryptTable:setupStruct()> is
essential. This is because most encryption provider require a specific
records size. In the context of the AES encryption provider the block size 
is 16 bytes leading to the fact that record-sizes have to be a multiple.of
16 bytes. The <oCryptTable:setupStruct()> is automatically adding a __FILL field to
the table structure to ensure that recsize matches this rule. In addition
a special __IV - initialization vector - field is added as the first
field in the table. By default the crypt provider fills that __IV with random
data to increase the level of security.

If an encrypted table is used without enabling encryption (ie. supplying
the key, essentially), garbled output will be read and can lead to
runtime errors, for example when reading memo fields. Writing will
lead to unrecoverable data loss, because even after the key is supplied 
the decryption will return senseless data.

**Notes for this release:**

The current implementation of table encryption does not encrypt header information,
and the only possible operation mode is CRYPT_OP_CTS.

The FOXDBE.DLL comes as a replacement DLL. Please make a backup copy of
the original FOXDBE.DLL.

Fields of type Memo are not yet encrypted.

AesCrypt() uses one block size of 16 byte.

---

### Building secure applications
The level of encryption-security solely depends
on the key. But is not only a matter of how the key is generated, or how
long the key is. It is almost more important how keys are used and
managed in the real world.

Imagine a simple address table that is used by multiple persons.
Each person needs a key to be able to use the address table. If every
person would use the same key, it would not be a real secret any longer.
In the worst case, if one of the person quits the job, the administrator
would need to reissue new keys, additionally decrypt the data using the
old key, and then encrypt the data using the new key.

A far better way to use encryption on database systems is the strict
separation of keys used to physically encrypt tables, these keys should 
be maintained by the application and are typically hidden to the user.
And keys/passwords to manage user authentification and restrict access 
to data and functionality based on users role and privileges. The database
tables used to store privileges and user roles should be encrypted with
a different key than the rest of the application tables.

Before developing secure applications, it is recommended to read a good
book about cryptology, like "Applied Cryptology" by Bruce Schneier,
published by Addison-Wesley and John Wiley & Sons.

---

### Class reference
This sections lists all Xbase++ classes which are part of
the Xbase++ Cryptographic API.

---

## AesCrypt()
Class function of the AesCrypt class

#### Return
The function AesCrypt() returns the class object of the AesCrypt class.

#### Description
The AesCrypt class provides the interface for AES encryption/decryption.
Its role is to provide a cryptographic implementation of AES, the
Advanced Encryption Standard as announced by NIST, effective May 26 2002.
Detailed information about AES encryption can be found in the corresponding Wikipedia article under
https://en.wikipedia.org/wiki/Advanced_Encryption_Standard

The class AesCrypt is derived from the class CryptProvider. This class is not yet
documented because it is an abstract, which cannot be instantiated.

AES uses the Rijndael algorithm to encrypt/decrypt data. It is a 
block code where the block size is always 128 bit. The key length
can be 128, 192 or 256 bit.

The AesCrypt() class supports AES encryption in the ECB (electronic code book), CBC (cipher block chaining) and CTS (CBC with cipher text stealing) modes.

In general, in ECB and CBC mode, the length of the message to be encrypted must be a multiple of the block length.
In CTS mode the length of the message must be at least 2 block.
In all modes, the :prepareBuffer() method can be used to extend the message to the correct length.

In ECB mode the encrypted message has the same length as the plaintext message.
In CBC and CTS modes, encryption requires an initialization vector that becomes part of the encrypted message.
Thus, in these modes (CBC and CTS), the encrypted message is longer than the original message by the IV.
For more information, see the documentation for the :new() method.

SecureKey():destroy() can be called right 
after setting the key object, either after *:new()* or *:setKey()*.

#### Class methods [Top]
|  | Creates an instance of the AesCrypt class. |
|---|---|

#### Methods [Top]
|  | Encrypts a buffer using a key. |
|---|---|
|  | Decrypts a previously encrypted buffer using a key. |
|  | Prepares a buffer for encryption. |
|  | Provides a key used for encryption or decryption. |

#### AesCrypt handling [Top]
```
// In this example, AesCrypt() is used
// to encrypt a single buffer

   #include "crypt.ch"

   PROCEDURE MAIN(cBuffer)
      LOCAL oAes
      LOCAL oKey
      LOCAL cResult

      // generate a key and print out
      oKey := SecureKey():generate()
      ? oKey:toString()

      // create AesCrypt()-instance using the key
      oAes := AesCrypt():new(oKey)

      // destroy key value
      oKey:destroy()

      // prepare input buffer length
      oAes:prepareBuffer(@cBuffer)

      // encrypt buffer
      cResult := oAes:encrypt(cBuffer)
      ? cResult

   RETURN
```

#### See also
SecureKey()

#### File info

**Include file**

crypt.ch

**Static library**

ASUED10.LIB

**Dynamic library**

ASUED10.DLL

---

## AesCrypt:decrypt()
Decrypts a previously encrypted buffer using a key.

```
:decrypt(<cEncryptedValue>) --> cOriginalValue
```

#### Parameters

**<cEncryptedValue>
**

The passed buffer <cEncryptedValue> is decrypted using the key <cKey> passed to the
:new() method.

#### Return
The decrypted buffer is returned.

#### Description
Decrypts an encrypted buffer. The key must be the same that was used 
to encrypt the buffer. If the key is invalid or the buffer contains
non-encrypted data, *:decrypt()* will return random data.

---

## AesCrypt:encrypt()
Encrypts a buffer using a key.

```
:encrypt(<cValue>) --> cEncryptedValue
```

#### Parameters

**<cValue>
**

The passed buffer <cValue> is encrypted using the key <cKey> passed to the
new() method.

#### Return
The encrypted buffer is returned.

#### Description
Encrypt a buffer.
The required length of the buffer depends on the encryption mode and can be adjusted with the :prepareBuffer() method.

---

## AesCrypt:new()
Creates an instance of the AesCrypt class.

```
AesCrypt():new([<cKey>|<oKey>], [<nMode>], [<cIV>]) --> oAesCrypt
```

#### Parameters

**<cKey>
**

The encryption buffer is prepared by passing the key. The key is
used to encrypt and decrypt the data. The length of the
key must be either 128, 192 or 256 bit. *<cKey>* is interpreted
as a binary character string. If this parameter is not passed, it must
later be set by calling :setKey().

**<oKey>
**

Alternativly, an object of the class SecureKey() can be passed as the key.
If this parameter is not passed, it must
later be set by calling :setKey().

**<nMode>
**

Sets the crypting operation mode. Possible values are CRYPT_OP_ECB, 
CRYPT_OP_CBC and CRYPT_OP_CTS.

| Operation modes |  |  |
|---|---|---|
| nMode | Operation mode name | Minimal result size |
| *) Default |  |  |
| CRYPT_OP_ECB *) | Electronic CodeBook | one block |
| CRYPT_OP_CBC | Cipher Block Chaining | two blocks |
| CRYPT_OP_CTS | CBC combined with cipher text stealing | two blocks |

For the modes CRYPT_OP_CBC and CRYPT_OP_CTS an initialization vector (IV) is required. By default (CRYPT_AUTO_LEADING_IV),
an initialization vector is generated automatically and encrypted. This IV is then contained in the first 16 bytes of the
encrypted message. For decryption, the encrypted IV is expected in the first 16 bytes of the encrypted message,
too. A sub-mode can optionally be specified for controlling the generation and placement of the IV by adding one of the
values from the following table. Hence, an *<nMode>* parameter of CRYPT_OP_CBC+CRYPT_AUTO_LEADING_IV
defines Cipher Block Chaining with a leading IV which is automatically generated.

| Operation sub-modes |  |
|---|---|
| nMode | Description |
| *) Default |  |
| CRYPT_AUTO_LEADING_IV *) | Automatically generated IV, precedes encrypted message. |
| CRYPT_AUTO_TRAILING_IV | Automatically generated IV, follows encrypted message. |
| CRYPT_CUSTOM_LEADING_IV | <cIV> parameter used, precedes encrypted message. |
| CRYPT_CUSTOM_TRAILING_IV | <cIV> parameter used, follows encrypted message. |

**CRYPT_AUTO_LEADING_IV:** The initialization vector is chosen automatically and randomly for encryption. After encryption, the IV is contained in the first 16 bytes of the encrypted message. For decryption the IV is expected in the first 16 bytes of the encrypted message.

**CRYPT_AUTO_TRAILING_IV:** The initialization vector is chosen automatically and randomly for the encryption. After encryption, the IV is contained in the last 16 bytes of the encrypted message. For decryption the IV is expected in the last 16 bytes of the encrypted message.

**CRYPT_CUSTOM_LEADING_IV:** For encryption the initialization vector is passed in the parameter *cIV* and is contained in the first 16 bytes of the encrypted message. For decryption the IV is expected in the first 16 bytes of the encrypted message.

**CRYPT_CUSTOM_TRAILING_IV:** For encryption the initialization vector is passed in the parameter *cIV* and is contained in the last 16 bytes of the encrypted message. For decryption the IV is expected in the last 16 bytes of the encrypted message.

**<cIV>
**

In the sub modes CRYPT_CUSTOM_LEADING_IV and CRYPT_CUSTOM_TRAILING_IV, an initialization vector must be passed in the parameter *<cIV>*.
The initialization vector is a binary string of 16 bytes (128 bits) length and is used for encryption in CRYPT_OP_CBC and CRYPT_OP_CTS modes.

#### Return
The class method *:new()* returns an AesCrypt object.

#### Description
If *:new()* is called with no parameters, the method *:setKey()* must
be called before the instance can be used to encrypt or decrypt data.

---

## AesCrypt:prepareBuffer()
Prepares a buffer for encryption.

```
:prepareBuffer(<cBuffer>[, cPadChar]) --> nLength
```

#### Parameters

**<cBuffer>
**

The buffer to be used for encryption. The variable holding the buffer
must be passed by reference, because the length might be modified.

**<cPadChar>
**

The character with which the buffer is padded up to the required length.
The default value of cPadChar is the space character Chr(32).

#### Return
The length of the buffer is returned.

#### Description
Because AES is a block code, the required buffer length depends on the operation mode and may require additional padding characters.
In ECB and CBS modes the buffer length is set to a multiple of a block.
In CTS mode, the buffer length is set to a minimum of two block lengths.

This method is called automatically by CryptFile() and CryptTable().

---

## AesCrypt:setKey()
Provides a key used for encryption or decryption.

```
:setKey([<cKey>|<oKey>]) --> lSuccess
```

#### Parameters

**<cKey>
**

The encryption buffer is prepared by passing the key. The key is
used to encrypt and to decrypt the data. The length of the
key must be either 128, 192 or 256 bit. *<cKey>* is interpreted
as a binary character string.

**<oKey>
**

Alternatively, an object of the class SecureKey() can be passed as the key.

#### Return
The method *:setKey()* returns .T. on succes, .F. otherwise.

#### Description
This method allows to set the key on an existent instance of the class AesCrypt.

---

## CryptFile()
Class function of the CryptFile() class

#### Return
The function CryptFile() returns the class object of the CryptFile class.

#### Description
The CryptFile class provides encryption and decryption of files,
such as text files. To encrypt a file, a crypt-provider object
and a key-object is required. The crypt-provider determines the algorithm
used for encryption, and the key-object provides the cipher key to be
used by the crypt-provider.

SecureKey():destroy() can be called right 
after encrypting or decrypting a file. The key value is required during that
operation.

#### Class methods [Top]
|  | Creates an instance of the CryptFile class. |
|---|---|

#### Instance variables [Top]
|  | Determines the buffer size for file encryption. |
|---|---|

#### Methods [Top]
|  | Encrypts a file. |
|---|---|
|  | Decrypts a file. |

#### Crypting a file [Top]
```
// In this example, a plain text file is encrypted using
// a supplied key

   #include "crypt.ch"

   PROCEDURE MAIN(cFile, cKey)
      LOCAL oAes
      LOCAL oFile
      LOCAL oKey

      // setup key object
      oKey := SecureKey():new()
      oKey:setStrKey(cKey)

      // use AES for encryption
      oAes := AesCrypt():new(oKey)
      oFile := CryptFile():new(oAes, oKey)

      // now encrypt file in two buffers
      oFile:bufferSize := FSize(cFile)/2
      oFile:encrypt(cFile, cFile+".enc")

      // destroy key
      oKey:destroy()
      ? cFile+".enc created"
   RETURN
```

#### See also
SecureKey()

#### File info

**Include file**

crypt.ch

**Static library**

ASUED10.LIB

**Dynamic library**

ASUED10.DLL

---

## CryptFile:bufferSize
Determines the buffer size for file encryption.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Numeric (32768) |

#### Description
The buffer size determines the number of bytes held in memory during encryption.
It influences the performance of the encryption as well as the level
of security, depending on the operation mode.

The default value is a buffer size of 32768 bytes. 
The instance variable *:bufferSize* can be changed before calling *:encrypt()*.

---

## CryptFile:decrypt()
Decrypts a file.

```
:decrypt(<cSourceFile>, [<cTargetFile>])  --> lSuccess
```

#### Parameters

**<cSourceFile>
**

The file name of the encrypted source file.

**<cTargetFile>
**

The file name of the target file. If this parameter is not passed,
the name of the target file is obtained from the file header of
the encrypted *<cSourceFile>*.

#### Return
If decryption was succesfull, .T. is returned. 
Otherwise .F. is returned, and the error code can be retrieved
by calling FError().

#### Description
The method *:decrypt()* can be used to decrypt a file. The file must
be encrypted by *CryptFile():encrypt()*. The method 
reads the header and the first data block first to validate the source file.
If the source file is recognized as a valid encrypted file, decryption
of the rest of the file is started. The target file will have the same
content and length as the original file, but might differ in the name and
timestamp.

---

## CryptFile:encrypt()
Encrypts a file.

```
:encrypt(<cSourceFile>, <cTargetFile>) --> lSuccess
```

#### Parameters

**<cSourceFile>
**

The file name of the source file.

**<cTargetFile>
**

The file name of the target file.

#### Return
If encryption was succesfull, .T. is returned. 
Otherwise .F. is returned, and the error code can be retrieved
by calling FError().

#### Description
The method *:encrypt()* is used to encrypt a file. The target file 
includes a 32-byte header containing the file encryption type and
version, the used file-i/o buffer length, the block size of the CryptProvider,
and the size of the following data block. The header is not encrypted.
The first data block is encrypted and contains the original file size,
the key used for encryption in a hashed form, and the name of the source file.
This information is used by *:decrypt()* to validate the correctness
of the decryption.

---

## CryptFile:new()
Creates an instance of the CryptFile class.

```
CryptFile():new([<oCryptProvider>], <oKey>) --> oCryptFile
```

#### Parameters

**<oCryptProvider>
**

An instance of a class derived from CryptProvider, such as AesCrypt().
This parameter is optional if the created instance is solely used to
decrypt files. In this case, the CryptProvider is determined using the
encrypted file header.

**<oKey>
**

An instance of the class SecureKey() or a class derived from SecureKey().

#### Return
The class method *:new()* returns a CryptFile object.

---

## CryptTable()
Class function of the CryptTable() class

#### Return
The function CryptTable() returns the class object of the CryptTable class.

#### Description
The CryptTable class manages encryption and decryption of database tables.
A database table is encrypted by specifying the encryption type
and which key to use. The key must be retained in a safe place and
is required to open the table after closing. It is also required to use
the same CryptProvider, of course.

Data is encrypted record-wise using the operation mode CBC/CTS by
default. This mode requires an additional field to store the initialization
vector (IV), which is a prerequisite for CBC. The IV is filled with
random data, and serves as the first block to be XOR'ed with the following
data block. This enhances the level of security for records containing
data with minor differences, such as customer numbers, timestamp fields etc.
It also prevents the record from being falsified by exchanging a block.

The method :setupStruct()
will adapt a given table structure to comply with the encryption mode.
If the length of the record is less than 1 block length, it will be extended.

SecureKey():destroy() can be called 
right after passing the key object.

#### Class methods [Top]
|  | Creates an instance of the CryptTable class. |
|---|---|

#### Instance variables [Top]
|  | Name of initialization vector field. |
|---|---|

#### Methods [Top]
|  | Enables automatic encryption/decryption of a table, opened in a workarea. |
|---|---|
|  | Disables automatic encryption/decryption of the attached workarea. |
|  | Set up a table structure to comply with the choosen encryption operation mode. |

#### Encrypting an uncrypted table [Top]
```
// Open a table and encrypt data

   #include "crypt.ch"

   PROCEDURE MAIN(cKey)
      LOCAL oKey
      LOCAL oCryptedDbf
      LOCAL aTarStruct

      // Load FOXCDX DatabaseEngine as it is required
      DbeLoad("FOXDBE")
      DbeLoad("CDXDBE")
      DbeBuild("FOXCDX","FOXDBE","CDXDBE")

      // use default key
      IF(cKey==NIL)
        cKey :=  "A5:25:11:DA:1C:5C:72:9A:C9:78:03:FD:65:DF:0A:32"
      ENDIF

      // setup secure key object
      oKey := SecureKey():new()
      oKey:setStrKey(cKey)

      // create a CryptTable()-instance
      oCryptedDbf := CryptTable():new(,oKey)

      // destroy key instance
      oKey:destroy()

      // open source table
      USE customer NEW VIA DBFNTX
      aTarStruct := oCryptedDbf:setupStruct(,"FOXCDX")

      // create and open new table
      DbCreate("crypted", aTarStruct)
      USE crypted NEW ALIAS secure

      // enable automatic encrypting/decrypting for workarea
      oCryptedDbf:enable()

      DO WHILE !customer->(eof())
          secure->(DbAppend())
          FOR i:= 1 TO customer->(Fcount())
              secure->(FieldPut(oCryptedDbf:fieldOffset+i, customer->(FieldGet(i))))
          NEXT
          customer->(dbskip())
      ENDDO
      // disable automatic encrypting/decrypting
      oCryptedDbf:disable()
      CLOSE ALL

   RETURN
```

#### Open a encrypted table [Top]
```
// Open a encrypted table using a given key

   #include "crypt.ch"

   PROCEDURE MAIN(cKey)
      LOCAL oKey
      LOCAL oCryptedDbf
      LOCAL aTarStruct

      // Load FOXCDX DatabaseEngine as it is required
      DbeLoad("FOXDBE")
      DbeLoad("CDXDBE")
      DbeBuild("FOXCDX","FOXDBE","CDXDBE")

      // use default key
      IF(cKey==NIL)
        cKey :=  "A5:25:11:DA:1C:5C:72:9A:C9:78:03:FD:65:DF:0A:32"
      ENDIF

      oKey := SecureKey():new()
      oKey:setStrKey(cKey)

      // create a CryptTable()-instance
      oCryptedDbf := CryptTable():new(,oKey)

      // destroy key instance
      oKey:destroy()

      // crypted tables are automatically detected
      USE crypted NEW ALIAS secure
      oCryptedDbf:enable()
      Browse()
      CLOSE ALL
   RETURN
```

#### Filling a new table using encryption [Top]
```
// In this example, a new table is filled with data
// using encryption

   #include "crypt.ch"

   PROCEDURE MAIN()
      LOCAL oKey
      LOCAL oCryptedDbf
      LOCAL aTarStruct

      oKey := SecureKey():generate()
      ? "Key:", oKey:toString(,":")

      // create a CryptTable()-instance
      oCryptedDbf := CryptTable():new(,oKey)

      // destroy key instance
      oKey:destroy()

      aTarStruct := oCryptedDbf:setupStruct({{"ID", "C", 4, 0}, {"NAME", "C", 20, 0}}
                                            ,"FOXCDX")

      DbCreate("crypted", aTarStruct)
      USE crypted NEW ALIAS secure

      // enable automatic encrypting/decrypting
      oCryptedDbf:enable()

      secure->(DbAppend())
      secure->id   := "0001"
      secure->name := "Valentina Titowa"
      secure->(DbAppend())
      secure->id   := "0002"
      secure->name := "Natalya Sayko"
      secure->(DbAppend())
      secure->id   := "0003"
      secure->name := "Leonid Menaker"

      // disable automatic encrypting/decrypting
      oCryptedDbf:disable()
      CLOSE ALL

   RETURN

   // Load FOXCDX DatabaseEngine as it is required
   PROCEDURE DBESYS
     DbeLoad("FOXDBE")
     DbeLoad("CDXDBE")
     DbeBuild("FOXCDX","FOXDBE","CDXDBE")
   RETURN
```

#### See also
AesCrypt()
 

SecureKey()

#### File info

**Include file**

crypt.ch

**Static library**

ASUED10.LIB

**Dynamic library**

ASUED10.DLL

---

## CryptTable:disable()
Disables automatic encryption/decryption of the attached workarea.

```
:disable() --> lSuccess
```

#### Return
Returns .T. on success.

#### Description
The method *:disable()* disables the automatic encryption/decryption
of data in the attached workarea. *:disable()* calls DbCommit() for
this workarea implicitly to ensure all data is written encrypted.
After calling disable, reading data will return encrypted data.

---

## CryptTable:enable()
Enables automatic encryption/decryption of a table, opened in a workarea.

```
:enable( [<nSelect>] ) --> lSuccess
```

#### Parameters

**<nSelect>
**

The number of a workarea. The default value is the return value of Select().

#### Return
Returns .T. on success, .F. otherwise.

#### Description
The method *:enable()* enables the automatic encryption/decryption
of data in the given workarea. Decryption takes place when reading a record,
and encryption takes place when writing a record.

This method must be called after opening a table, but before opening
indices for this workarea.

---

## CryptTable:ivFieldName
Name of initialization vector field.
| Attribute: | EXPORTED |
|---|---|
| Data type: | Character |

#### Description
The name of the field holding the initialization vector per record,
if in CRYPT_OP_CTS-mode. The default value is "__IV".

---

## CryptTable:new()
Creates an instance of the CryptTable class.

```
CryptTable():new([<oCryptProvider>], [<oKey>]) --> oCryptTable
```

#### Parameters

**<oCryptProvider>
**

An instance of a class derived from CryptProvider, such as AesCrypt().
Per default, the method will create an AesCrypt()-instance using
*<oKey>* and CRYPT_OP_CTS.

**<oKey>
**

An instance of a class derived from SecureKey().
If *<oCryptProvider>* is passed, this parameter is ignored.

#### Return
The class method *:new()* returns an CryptTable object.

---

## CryptTable:setupStruct()
Set up a table structure to comply with the choosen encryption operation
mode.

```
:setupStruct([<aSourceStruct>], [<cViaDbe>]) --> aTargetStruct
```

#### Parameters

**<aSourceStruct>
**

The structure of the table to be encrypted. The default value is the
return value of DbStruct().

**<cViaDbe>
**

Optionally, the name of the target DatabaseEngine can be passed. 
The default value is the return value of DbeSetDefault().

#### Return
The method returns the stucture of the target table as an array.

#### Description
The method *:setupStruct()* sets up the table structure for
a table to be encrypted. It will insert the IV-field if necessary,
and might extend the record length to meet the operation mode
criteria of the CryptProvider.

---

## SecureKey()
Class function of the SecureKey() class

#### Return
The function SecureKey() returns the class object of the SecureKey class.

#### Description
The class SecureKey acts as a key generator and a key provider.

Key generation is a very important aspect in secure environments.
The key is generated by a random generator and hashed by
a secure hashing algorithm.

#### Class methods [Top]
|  | Creates an instance of the SecureKey class. |
|---|---|
|  | Creates an instance of the SecureKey class holding a generated key. |
|  | Hash data with the SHA-256 algorithm. |

#### Methods [Top]
|  | Destroys the internal buffers holding the key. |
|---|---|
|  | Assign a key in hexadecimal notation to the object executing the method. |
|  | Converts the hexadecimal form of the key into a binary representation. |
|  | Converts the binary key to a hexadecimal notation. |

#### Generating a new key [Top]
```
// In this example, SecureKey() is used
// to generate a new key

   #include "crypt.ch"

   PROCEDURE MAIN
      LOCAL oKey

      // generate a key with 128 bit length
      oKey := SecureKey():generate(128)

      // print key in hexadecimal notation, using
      // a colon to separate groups of 2 characters
      // for better readability

      ? oKey:toString(,":")
   RETURN
```

#### See also
AesCrypt()
 

CryptFile()
 

CryptTable()

#### File info

**Include file**

crypt.ch

**Static library**

ASUED10.LIB

**Dynamic library**

ASUED10.DLL

---

## SecureKey:destroy()
Destroys the internal buffers holding the key.

```
:destroy() --> self
```

#### Return
This method returns the object executing the method.

#### Description
The class SecureKey holds a key used for encryption in 
clear form, that is, uncrypted and unscrambled. However, the required period 
of time to hold a readable
key in memory is usually very short. To make sure that the key is
not readable by anybody else call *:destroy()* immediately after 
the key was accepted by a key consumer, like AesCrypt().

---

## SecureKey:generate()
Creates an instance of the SecureKey class holding a generated
key.

```
SecureKey():generate([<nBitLen>])
```

#### Parameters

**<nBitLen>
**

This optional parameter determines the length of the key in bit.
The default value is 128. Values must be multiples of eight.

#### Return
The class method *:generate()* returns an SecureKey object.

#### Description
The level of security not only depends on the length of the key but also very much
quality of the key. For example, if a key length of 128 bit is choosen, all of thes
128 bits should be "used". It makes no sense to use a key like "hi" (or 0x68, 0x69) 
and to fill the remaining 108 bits with zero. It would be, of course, a valid 
element of the possible key set but is faster to crack, as soon as the true key 
length is detected.
This is referred to as the densitiy of information (also known as Entropy) of the key,
and it should be as high as possible.

Using generated keys rises the level of security because all bits of the key
will be used, and, of course, generated keys usually don't include
verbal words of a language.

---

## SecureKey:new()
Creates an instance of the SecureKey class.

```
SecureKey():new([<cKey>]) --> oSecureKey
```

#### Parameters

**<cKey>
**

This optional paramter is interpreted as a binary coded key.

#### Return
The class method *:new()* returns an instance of the SecureKey() class.

#### Description
The class method *:new()* creates an instance of the class *SecureKey()*.
If the optional paramter *<cKey>* is passed, the instance carries a key
value. The instance can be assigned a key value any time later. The key value
can be transformed from binary to hexadecimal (printable) and vice versa.

Instances of this class are used by classes like AesCrypt(), CryptFile() or
CryptTable().

The key value is held unscrambled. Most of the time, the key value is required
only for a short period of time, such as during the call to AesCrypt():new(<oKey>).
Under normal conditions, no Xbase++ program would be able to read values of
variables without knowing the variable itself, but for security reasons, the key
value should be destroyed as soon as possible by calling 
:destroy().

---

## SecureKey:setStrKey()
Assign a key in hexadecimal notation to the object executing the method.

```
:setStrKey(<cHexStr>) --> self
```

#### Parameters

**<cHexStr>
**

A cipher key string in hexadecimal notation, data type CHARACTER. The
length of the string divided by two multiplied by eight equals to the
key length in bit.

#### Return
This method returns the object executing the method.

#### Description
A cipher key can be given either in binary form or as hexadecimal
string, both of which must be of data type Character. The method *:setStrKey()*
accepts a string using hexadecimal characters, and separation characters
as produced by the method *:toString()*.

---

## SecureKey:sha256()
Hash data with the SHA-256 algorithm.

```
:sha256(<cBinData>) --> cHexString
```

#### Parameters

**<cBinData>
**

The data to be hashed, in binary form.

#### Return
The method returns a hash of *<cBinData>*
as a character string in hexadecimal notation.

#### Description
The *:sha256()* method is a one-way hash function. It is used
to veil data. It is a one-way function because it is not possible
to reconstruct the original data by converting the hash, but it is
possible to compare two hashes to decide if the two originals
were unequal.

---

## SecureKey:toBin()
Converts the hexadecimal form of the key into a binary
representation.

```
:toBin(<cHexStr>, [<cSeparator>]) --> cBinary
```

#### Parameters

**<cHexStr>
**

The key in hexadecimal notation. If the parameter is not passed, the current
key of the instance is returned as binary key.

**<cSeparator>
**

Optionally, the separator can be passed that was used when creating
the hexadecimal notation of the key. It must be a printable character
but not a character used by hexadecimal notation, such as 0..9/A..F.
By default, the method will recognize the first non-hexadecimal character
as the separating character.

#### Return
This method returns the binary form of a key.

#### Description
The method *:toBin()* can be used to return the binary form
of the current key or to convert another key given in hexadecimal
notation.

---

## SecureKey:toString()
Converts the binary key to a hexadecimal notation.

```
:toString([<cBin>], [<cSeparator>], [<nGroup>]) --> cHexString
```

#### Parameters

**<cBin>
**

The key in binary form. If the parameter is not passed, the current
key of the instance is used.

**<cSeparator>
**

Optionally, a separator can be placed between groups of characters
to make the string more easy to read. It must be a printable character
but not a character used by hexadecimal notation, such as 0..9/A..F.
By default, no separating characters are placed into the result.

**<nGroup>
**

This parameter determines the number of characters between 
the separation character. The default value is 2.
*<nGroup>* must be a numeric value greater than 1 and less 
than or equal to len(<cBin>/2).

#### Return
Returns a character string. The returned string is longer than the
binary representation of the key, depending on *<cSeparator>* and
*<nGroup>*.

#### Description
The method *:toString()* can be used to return a key in hexadecimal 
notation. Passing a cipher key to the designated user of the key is done
easier if the key can be passed in written formats rather than in electronic
formats only. To create a key using the hexadecimal notation, use
*:toBin()*.

---

### AES Function reference
This sections lists all Xbase++ functions which are part of
the Xbase++ Cryptographic API.

---

## IsCrypted()
Check if workarea is encrypted

```
IsCrypted() -->lYes
```

#### Return
The function returns .T. if the data of the current workarea
are encrypted.

#### Description
The function *IsCrypted()* is used to determine if the
data of the current workare are encrypted.

#### Check for encryption [Top]
```
   PROC ShowData
        IF IsCrypted()
           ? "Data is encrypted"
        ELSE
           ? "Data is not encrypted"
        ENDIF
   RETURN
```

#### See also
CryptTable()

#### File info

**Static library**

ASUED10.LIB

**Dynamic library**

ASUED10.DLL