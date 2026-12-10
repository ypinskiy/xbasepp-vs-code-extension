# ot4xb

---

| ChangeLog |  |
|---|---|
| Build 001.002.119 (Changes from Build 001.002.109) New PRG Functions: GethOT4XB() TrimZ() PeekDouble() PokeDouble() DwByteRev() WHLByteRev() cDw2Hex() nHex2Dw() cW2Hex() nHex2W() cByte2Hex() nHex2Byte() UuidCreate() UuidCreateStr() UuidFromString() UuidToString() PackFloat32() UnPackFloat32() nFpCall() ndFpCall() qwFpCall() nFpGetLastError() nGetProcAddress() New Classes: CLASS UnicodeDynStr() Build 001.002.109 New PRG Functions: lDwBitOnOff() // Also wrapped for use in PRGs some comon memory pointer functions // avaliable also at C/C++ level : _BSET() _BMOVE() _BDUP() _BCOPYWITHTABLE() _BCOPY() _BCOPYF() _BCMP() _BSCAN() _XSTRCPY() _XXSTRCPY() _XSTCCPY() _XSTRNCPY() _XSTRCAT() _XSTPCHR() _XSTPBLK() _XSTRLEN() _XSTRDUP() _XSTRAT() Build 001.002.108 New PRG Functions: GetNumFormat() SetNumFormat() GwstSkipBytes() GwstGetOffset() GwstSetOffset() GwstAlignNextMember() Array2pSzz() GetHKernel32() GetHUser32() GetHShell32() nAndNot() TrimQuotes() lIsWin9x() lIsXp() New Xbase Commands: PROPERTY <name> IS MASK <mask> OF <var> [READONLY] PROPERTY <name> IS CONSTANT <val> GWSTBACK Build 001.002.103 * xbrt1request.hpp : FIXED: Early REQUESTs for some xpprt1.dll break XppGui Apps using XbpCrt ( only in Xb 1.9 RC2 ) |
|---|

---

| Structure Definition Commands |  |
|---|---|
| BEGIN STRUCTURE <ClassName> [EXTENDING <SuperClass> ] MEMBER BOOL <memberName> MEMBER BYTE <memberName> MEMBER WORD <memberName> MEMBER DWORD <memberName> MEMBER DWORD64 <memberName> MEMBER DOUBLE <memberName> MEMBER FLOAT <memberName> MEMBER BINSTR <memberName> SIZE <nSize> MEMBER SZSTR <memberName> SIZE <nSize> MEMBER DYNSZ <memberName> MEMBER LPXBASE <memberName> MEMBER @ <memberClass> <memberName> END STRUCTURE Auxiliar commands: GWSTBACK PROPERTY <name> IS MASK <mask> OF <var> [READONLY] PROPERTY <name> IS CONSTANT <val> Auxiliar functions: GwstAlignNextMember() GwstGetOffset() GwstSetOffset() GwstSkipBytes() |
|---|

---

| BEGIN STRUCTURE - Command |  |
|---|---|
| BEGIN STRUCTURE <ClassName> [EXTENDING <SuperClass> ] MEMBER ... ... END STRUCTURE <ClassName> Name of the structure class being defined. <SuperClass> Name of the parent structure class. |
|---|

---

| BEGIN UNION - Command |  |
|---|---|
| BEGIN STRUCTURE <ClassName> [EXTENDING <SuperClass> ] BEGIN UNION MEMBER <TYPE> AAA MEMBER <TYPE> BBB MEMBER <TYPE> CCC END UNION ... END STRUCTURE Description: Members within BEGIN UNION .... END UNION commands will start at the same memory address and will take the size of the biger of the members inside the union. Union clauses cannot be nested inside the same structure declaration, but child members inside union can have also unions inside. |
|---|

---

| MEMBER BOOL |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE ... END STRUCTURE commands. Syntax: MEMBER BOOL <memberName> <memberName> Name of the structure member. Description: At binary level stores a BOOL value (4 Bytes) from/to Xbase++ LOGICAL value. |
|---|

---

| MEMBER BYTE |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER BYTE <memberName> <memberName> Name of the structure member. Description: At binary level stores a BYTE value from/to Xbase++ NUMERIC value. All values will be represented as positive at Xbase++ level. If you want to see the negative representation on values >= 0x80 you can use the function ExtendSign8(). |
|---|

---

| MEMBER WORD |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER WORD <memberName> <memberName> Name of the structure member. Description: At binary level stores a WORD (2 Bytes) value from/to Xbase++ NUMERIC value. All values will be represented as positive at Xbase++ level. If you want to see the negative representation on values >= 0x8000 you can use the function ExtendSign16(). Synonims: MEMBER SHORT <memberName> MEMBER INT16 <memberName> |
|---|

---

| MEMBER DWORD |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER DWORD <memberName> Description: At binary level stores a LONG (4 Bytes) value from/to Xbase++ NUMERIC value. To preserve the internal storage as 32 bit integers values >= 0x80000000 will be represented always as negative at Xbase++ level you can use the function Long2Double() . Synonims: MEMBER ULONG <memberName> MEMBER LONG <memberName> MEMBER UINT <memberName> MEMBER INT <memberName> MEMBER INT32 <memberName> MEMBER LPARAM <memberName> MEMBER WPARAM <memberName> MEMBER POINTER <memberName> MEMBER POINTER32 <memberName> MEMBER HANDLE <memberName> MEMBER HWND <memberName> MEMBER HDC <memberName> MEMBER LPSTR <memberName> <memberName> Name of the structure member. |
|---|

---

| MEMBER DWORD64 |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER DWORD64 <memberName> <memberName> Name of the structure member. Description: At binary level stores a 64bit integer (8 Bytes) value from/to Xbase++ CHARACTER[8] value. You can assign also a Xbase++ numeric value. |
|---|

---

| MEMBER DOUBLE |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER DOUBLE <memberName> <memberName> Name of the structure member. Description: At binary level stores a 64bit (8 bytes) floating point value from/to Xbase++ NUMERIC value. |
|---|

---

| MEMBER FLOAT |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER FLOAT <memberName> <memberName> Name of the structure member. stores a 32bit (8 bytes) floating point value from/to Xbase++ NUMERIC value. |
|---|

---

| MEMBER BINSTR |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER BINSTR <memberName> SIZE <nSize> <memberName> Name of the structure member. <nSize> Reserved size from the structure in bytes. Description: Store a binary string up to <nSize> characters and truncate the rest if longer or pad with \0 if shorter. Return a <nSize> characters string. |
|---|

---

| MEMBER SZSTR |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER SZSTR <memberName> SIZE <nSize> <memberName> Name of the structure member. <nSize> Reserved size in bytes. Description: Store a zero terminated string up to <nSize> characters including the trailing \0. Return up the first \0 character. |
|---|

---

| MEMBER DYNSZ |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER DYNSZ <memberName> <memberName> Name of the structure member. Description: Allocate a buffer with a provided string including always a trailing \0 and store the pointer into the structure. Return a character string up to the first \0. Asigning NIL will release the allocated memory. Remarks: Buffer will not be released automatically. You will assign NIL explicitly after use this kind of members or you app will consume heap memory. |
|---|

---

| MEMBER PXBASEVAR |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER PXBASEVAR <memberName> <memberName> Name of the structure member. Description: Store and retrieve a Xbase++ value into a Xbase+ container (4 bytes). Asigning NIL will release the allocated Container. Remarks: Buffer will not be released automatically. You will assign NIL explicitly after use this kind of members or you app will consume memory. |
|---|

---

| MEMBER @ |  |
|---|---|
| This command add a new member of the structure and only have sense inside BEGIN STRUCTURE .. END STRUCTURE commands. Syntax: MEMBER @ <memberClass> <memberName> <memberClass> Class name of the child member. <memberName> Name of the structure member. Description: <memberClass> will be the class name of another gwst structure. Using this command you can create nested structures of any depth level. |
|---|

---

| GWSTBACK |  |
|---|---|
| This command rest the size of the last defined member. This can be usefull to create INLINE unions Syntax: GWSTBACK Example: MEMBER DYNSZ cSrc GWSTBACK MEMBER LPSTR pSrc ..... END STRUCTURE ... o:cSrc := "This is a String" ? o:pSrc // Return the memory pointer of cSrc |
|---|

---

| PROPERTY <name> IS MASK <mask> OF <var> [READONLY] |  |
|---|---|
| Create an ACCESS/ASSIGN member of a CLASS or STRUCTURE that allow set/get flags from a numeric member using a logical value. PROPERTY <name> IS MASK <mask> OF <var> [READONLY] <name> Name of the property <mask> integer constant containing the bits to set or get <var> Numeric member of the same STRUCTURE or CLASS acting as a container for the flags. |
|---|

---

| PROPERTY <name> IS CONSTANT <val> |  |
|---|---|
| Create an ACCESS member of a CLASS or STRUCTURE returning a fix value. PROPERTY <name> IS CONSTANT <val> <name> Constant name <val> Value of the constant |
|---|

---

| gwst() - CLASS |  |
|---|---|
| Base class for structure implementation. Class Methods ::New([oParent],[nShift]) oParent and nShift params are used to allow child nested structures. Instance Methods ::_gwst_([oParent],[nShift]) -> Self If you need to redefine the ::init() method of a gwst()subclass you must call the method ::_gwst_() inside ::init() instead of the :init() method of the parent class. ::_alloc_([lCopy = .T.],[@pMem]) -> Self Alloc heap memory for the structure. If lCopy not .F. the existing character buffer will be dumped to the new allocated memory. You can retrieve the memory pointer if you provide the second parameter by reference. ::_free_([lCopy = .T.]) -> Self Release previously allocated heap memory for the structure. If lCopy not .F. the content of the memory will dumped to an internal character buffer. ::_link_(pMemory,[lCopy = .T.]) -> Self Attach a structure to an existing memory pointer. If lCopy not .F. the content of the internal character buffer will be dumped to the attached memory. ::_unlink_([lCopy = .T.]) -> Self Detach a structure from previously attached memory pointer.If lCopy not .F. the content of the memory pointer will dumped to an internal character buffer. ::_zeromemory_() -> Self Initialize the struct buffer with zeros. ::_sizeof_([cMember]) -> nSize Return the size of a member. With no params return the size of the structure. ::_addressof_([cMember]) -> nAddress Return the memory address of a member. With no params return the memory address of the structure. Working with internal character buffer this method will return always NIL except betwen ::_lock_() ::_unlock_() calls. ::_lock_([@nLen]) -> pMemory Return a memory pointer for the structure, allocating heap memory when needed. Every ::_lock_() call must be paired with a corresponding ::_unlock_(). ::_unlock_() Decrease the lock counter and release the temporary heap memory if needed. Vars: :_m__pt_ Can store the memory address, the character buffer or a reference to the parent object if is a child structure. |
|---|

---

| TGXbStack() |  |
|---|---|
| The TGXbStack() class allow to implement sync/async stacks or queues and also can be used as a semaphore to serialize the acces to the resources. Class Methods: ::New( lSyncMode = .F. ) Create a new instance of the TGXbStack()class. If lSyncMode is .T. a critical section object will be used to serialize all method calls. Instance Methods: ::Destroy() -> NIL Release all allocated resources for this object. The ::Destroy() method need to be explicitly called. ::Tos() -> uItem Return the item at the Top Of Stack. ::Tail() -> uItem Return the base of the stack. ::Pop() -> uItem Remove the item at the Top Of Stack and return it. ::Push(<uItem>) -> nItemCount Add a new item at the Top Of Stack ::Add(<uItem>) -> nItemCount Add a New Item at the Stack Base ::Count() -> nItemCount Return the number of items ::SEval(<bEval> , @<uCargo>) -> NIL ::SEval() -> aItems Eval a codeblock {\|uItem,uCargo\| ... } for every item from the top to the base of the stack. If no parameters return an array with all the items in the same order. ::QEval(<bEval> , @<uCargo>) -> NIL ::QEval() -> aItems Eval a codeblock {\|uItem,uCargo\| ... } for every item from the base to the top of the stack. If no parameters return an array with all the items in the same order. ::Lock() -> NIL If the object was created with the SyncMode flag wait until own the critical section rights. There are no internal counter for the ::Lock() / ::Unlock() operations so cannot be safe to use nested. ::UnLock() Unlock the critical section rights. |
|---|

---

| UnicodeDynStr() |  |
|---|---|
| · | You can assign the pointer manually with this member, but having the following restrictions: |
|---|---|

| · | When ::cStr := NIL , pointer will be detached to the object, but not released. |
|---|---|

| · | If the string is not DOUBLE ZERO TERMINATED ::cStr and ::wStr will result into a internal exception. |
|---|---|

---

| ot4xb() |  |
|---|---|
| Return the current version and revision of ot4xb.dll Syntax: ot4xb() -> cVersionStr |
|---|

---

| _xGrab() |  |
|---|---|
| Allocate memory from the ot4xb common heap. Syntax: _xGrab(<nBytes>) -> <hPointer> _xGrab(<cSrc>, @<nGetSize>) -> <hPointer> Parameters: <nBytes> Number of bytes to alloc. Memory will be filled with Chr(0) <cSrc> If a string is provided as the first parameter, this function will alloc (Len(<cSrc>)+1) bytes and copy the content of <cSrc> to the new created memory buffer. <nGetSize> If the first parameter is a string this parameter will retrieve the length of the provided string.Must be passed by reference. Return Value: Pointer of the new allocated memory buffer. Remarks: All the memory pointers allocated with _xGrab() must be released only with _xFree(), _xGrab() memory will be automatically released at the end of the instance. _xGrab() is the preferred method to allocate memory. |
|---|

---

| _xFree() |  |
|---|---|
| Release a memory pointer previously allocated with _xgrab() Syntax: _xFree(<hPointer>) _xFree(<hPointer>,@<cVar>,<nSize>) Parameters: <hPointer> Memory pointer to release. Use this function only with pointers obtained with _xGrab() <cVar> Optionally you can retrieve <nSize> bytes of the memory buffer before release it into a character variable if provided by reference. <nSize> Number of bytes to store into @<cVar>. If this parameter is ommited <cVar> will contain an empty string. Return Value: This function always return NIL Remarks: Use this function only to release pointers obtained with _xGrab(). Attempts to release memory pointers obtained with other methods can result into an internal exception. |
|---|

---

| _pGrab() |  |
|---|---|
| Allocate memory from the process heap. Syntax: _pGrab(<nBytes>) -> <hPointer> _pGrab(<cSrc>, @<nGetSize>) -> <hPointer> Parameters: <nBytes> Number of bytes to alloc. Memory will be filled with Chr(0) <cSrc> If a string is provided as the first parameter, this function will alloc (Len(<cSrc>)+1) bytes and copy the content of <cSrc> to the new created memory buffer. <nGetSize> If the first parameter is a string this parameter will retrieve the length of the provided string.Must be passed by reference. Return Value: Pointer of the new allocated memory buffer. Remarks: All the memory pointers allocated with _pGrab() must be released only with _pFree(), _pGrab() memory will be automatically released at the end of the instance. |
|---|

---

| _pFree() |  |
|---|---|
| Release a memory pointer previously allocated with _pgrab() Syntax: _pFree(<hPointer>) _pFree(<hPointer>,@<cVar>,<nSize>) Parameters: <hPointer> Memory pointer to release. Use this function only with pointers obtained with _pGrab() <cVar> Optionally you can retrieve <nSize> bytes of the memory buffer before release it into a character variable if provided by reference. <nSize> Number of bytes to store into @<cVar>. If this parameter is ommited <cVar> will contain an empty string. Return Value: This function always return NIL Remarks: Use this function only to release pointers obtained with _pGrab(). Attempts to release memory pointers obtained with other methods can result into an internal exception. |
|---|

---

| _vGrab() |  |
|---|---|
| Allocate virtual memory. Syntax: _vGrab(<nBytes>) -> <hPointer> _vGrab(<cSrc>, @<nGetSize>) -> <hPointer> Parameters: <nBytes> Number of bytes to alloc. Memory will be filled with Chr(0) <cSrc> If a string is provided as the first parameter, this function will alloc (Len(<cSrc>)+1) bytes and copy the content of <cSrc> to the new created memory buffer. <nGetSize> If the first parameter is a string this parameter will retrieve the length of the provided string.Must be passed by reference. Return Value: Pointer of the new allocated memory buffer. Remarks: All the memory pointers allocated with _vGrab() must be released only with _vFree(). _vGrab() memory NOT be automatically released at the end of the instance. _vGrab() allow you to manage virtual memory easily, for special needs probably you will use directly the Windows API virtual memory functions. |
|---|

---

| _vFree() |  |
|---|---|
| Release a memory pointer previously allocated with _vgrab() Syntax: _vFree(<hPointer>) _vFree(<hPointer>,@<cVar>,<nSize>) Parameters: <hPointer> Memory pointer to release. Use this function only with pointers obtained with _vGrab() <cVar> Optionally you can retrieve <nSize> bytes of the memory buffer before release it into a character variable if provided by reference. <nSize> Number of bytes to store into @<cVar>. If this parameter is ommited <cVar> will contain an empty string. Return Value: This function always return NIL Remarks: Use this function only to release pointers obtained with _vGrab(). Attempts to release memory pointers obtained with other methods can result into an internal exception. |
|---|

---

| _BSET() |  |
|---|---|
| Fill nBytes of the pStr buffer with the ch value. ch can be a numeric with the character code or if a string the first byte. Syntax: _BSET(pStr, ch , nBytes) -> pStr |
|---|

---

| _BMOVE() |  |
|---|---|
| Copy nBytes from pSrc buffer to pDest ussing an intermedite buffer so it's save to use it with overlaped memory pointers. Syntax: _BMOVE(pDest, pSrc , nBytes) -> pDest |
|---|

---

| _BDUP() |  |
|---|---|
| Clone a memory buffer of nBytes using _xgrab() to allocate it . Syntax: _BDUP(pSrc , nBytes) -> pNewBuffer |
|---|

---

| _BCOPYWITHTABLE() |  |
|---|---|
| Copy nBytes from pSrc to pDest using a mapping character table. pTable can be a character string of at least 256 chars of size or also a pointer to a buffer ( also with at least 256 of size). Syntax: _BCOPYWITHTABLE(pDest, pSrc , nBytes, pTable) -> pDest |
|---|

---

| _BCOPY() |  |
|---|---|
| Copy nBytes from pSrc buffer to pDest directly. This function is not designed to be used with overlaped memory pointers. If memory pointers can be overlaped, better to use _BMOVE() instead. Syntax: _BCOPY(pDest, pSrc , nBytes) -> pDest |
|---|

---

| _BCOPYF() |  |
|---|---|
| Copy the minimum value betwen nSrcSize and nDstSize bytes from pSrc to pDest memory pointers. Syntax: _BCOPYF(pDest, pSrc , nDstSize, nSrcSize) -> NIL |
|---|

---

| _BCMP() |  |
|---|---|
| Compare nBytes of the content of p1 and p2 memory buffers. Returns zero if the strings are identical. Returns a positive value if the string pointed to by p1 is greater than that pointed to by p2. Returns a negative value if the string pointed to by p1 is less than that pointed to by p2. Syntax: _BCMP(p1,p2 , nBytes) -> nResult |
|---|

---

| _BSCAN() |  |
|---|---|
| Return the position of the first ocurrence of the BYTE ch whithin the buffer pStr. nPos will be < nBytes if ch is found. Syntax: _BSCAN(pStr,nBytes,ch) -> nPos |
|---|

---

| _XSTRCPY() |  |
|---|---|
| Copy a NULL terminated string pointed to by pSrc to pDest memory location. Syntax: _XSTRCPY(pDest,pSrc) -> pDest |
|---|

---

| _XXSTRCPY() |  |
|---|---|
| Copy a NULL terminated string pointed to by pSrc to pDest memory location. _XXSTRCPY() will return ( pDst + nBytesCopied ) Syntax: _XXSTRCPY( pDest, pSrc) -> pNEWDest |
|---|

---

| _XSTCCPY() |  |
|---|---|
| Copy a NULL terminated string pointed to by pSrc to pDest memory location stopping at nMax bytes if NULL not found before. Syntax: _XSTCCPY(pDest, pSrc, nMax) -> nBytesCopied |
|---|

---

| _XSTRNCPY() |  |
|---|---|
| Copy a NULL terminated string pointed to by pSrc to pDest memory location stopping at nMax bytes if NULL not found before. If bytes copied are less than nMax fill the rest of pDest with NULLs up to nMax bytes. Syntax: _XSTRNCPY( pDest, pSrc, nMax) -> pDest |
|---|

---

| _XSTRCAT() |  |
|---|---|
| Append the string pointed to by pSrc to pDest . Assuming both strings are NULL terminated. Syntax: _XSTRCAT( pDest, pSrc ) -> pDest |
|---|

---

| _XSTPCHR() |  |
|---|---|
| Return the memory pointer of the first occurence of the character ch whithin the NULL terminated pStr. Return 0 if NULL is found before ch. Syntax: _XSTPCHR( pStr , ch ) -> pStrAt |
|---|

---

| _XSTPBLK() |  |
|---|---|
| Return the memory pointer of the first occurence of the characters TAB,SPACE, CR or LF whithin the NULL terminated pStr. Return 0 if NULL is found before TAB,SPACE, CR or LF Syntax: _XSTPBLK(pStr) -> pStrAt |
|---|

---

| _XSTRLEN() |  |
|---|---|
| Count the characters of pStr up to the first NULL Syntax: _XSTRLEN(pStr) -> nLen |
|---|

---

| _XSTRDUP() |  |
|---|---|
| Clone a zero terminated string using _xgrab() to allocate it . Syntax: _XSTRDUP(pStr ) -> pNewStr |
|---|

---

| _XSTRAT() |  |
|---|---|
| Return the position of the first ocurrence of pKey within the string pointed to by pStr. Syntax: _XSTRAT(pKey , nKeyLen, pStr, nStrLen ) -> nAt |
|---|

---

| PeekStr() |  |
|---|---|
| · | <cStr> Substring extracted from the memory buffer. |
|---|---|

| · | <nSize> Number of bytes stored in the 3rd parameter. |
|---|---|

| · | <aStr> Array with the substrings extracted from the memory buffer. |
|---|---|

---

| PokeStr() |  |
|---|---|
| Store one or more substrings into the memory buffer pointed by <pMem> starting at position <nShift>. Syntax: PokeStr(<pMem>,[[@]<nShift>],<cStr>) -> <nBytes> PokeStr(<pMem>,[[@]<nShift>],<aStr>) -> <nBytes> Parameters: <pMem> Base pointer to the memory buffer. <nShift> Zero based starting position within <pMem>. Is this parameter is passed by reference will be increased with the number of bytes stored, to reuse it in subsequent calls to Peek...() functions. <cStr> String to write into memory. <aStr> Array with the strings to write into memory. Return Value: Number of bytes written. |
|---|

---

| PeekByte() |  |
|---|---|
| · | <nByteValue> Numeric value of the BYTE pointed by <pMem> + <nShift> |
|---|---|

| · | <aBytes> Array of <nItems> elements containing the retrieved BYTEs. |
|---|---|

---

| PokeByte() |  |
|---|---|
| Retrieve the value of one or more BYTEs from the memory buffer pointed by <pMem> starting at the position <nShift>. Syntax: PokeByte(<pMem>,[[@]<nShift>],<nValue>,...) -> <nBytesWriten> PokeByte(<pMem>,[[@]<nShift>],<aValues>) -> <nBytesWritten> Parameters: <pMem> Base pointer to the memory buffer. <nShift> Zero based starting position within <pMem>. Is this parameter is passed by reference will be increased with the number of bytes retrieved, to reuse it in subsequent calls to Peek...() functions. <nValue>, ... Numeric BYTE value to write at <pMem>+<nShift>. You can provide more parameters to write multiple BYTES in a single call. <aValues> Array of numeric BYTE values to write at <pMem>+<nShift> and subsequent positions. Return Value: Number of written bytes. |
|---|

---

| PeekWord() |  |
|---|---|
| · | <nWordValue> Numeric value of the WORD pointed by <pMem> + <nShift> |
|---|---|

| · | <aWords> Array of <nItems> elements containing the retrieved WORDs. |
|---|---|

---

| PokeWord() |  |
|---|---|
| Retrieve the value of one or more WORDs from the memory buffer pointed by <pMem> starting at the position <nShift>. Syntax: PokeWord(<pMem>,[[@]<nShift>],<nValue>,...) -> <nBytesWriten> PokeWord(<pMem>,[[@]<nShift>],<aValues>) -> <nBytesWritten> Parameters: <pMem> Base pointer to the memory buffer. <nShift> Zero based starting position within <pMem>. Is this parameter is passed by reference will be increased with the number of bytes retrieved, to reuse it in subsequent calls to Peek...() functions. <nValue>, ... Numeric WORD value to write at <pMem>+<nShift>. You can provide more parameters to write multiple WORDs within a single call. <aValues> Array of numeric WORD values to write at <pMem>+<nShift> and subsequent positions. Return Value: Number of written bytes. |
|---|

---

| PeekDWord() |  |
|---|---|
| · | <nValue> Numeric value of the DWORD pointed by <pMem> + <nShift> |
|---|---|

| · | <aBytes> Array of <nItems> elements containing the retrieved DWORDs. |
|---|---|

---

| PokeDWord() |  |
|---|---|
| Retrieve the value of one or more DWORDs from the memory buffer pointed by <pMem> starting at the position <nShift>. Syntax: PokeDWord(<pMem>,[[@]<nShift>],<nValue>,...) -> <nBytesWriten> PokeDWord(<pMem>,[[@]<nShift>],<aValues>) -> <nBytesWritten> Parameters: <pMem> Base pointer to the memory buffer. <nShift> Zero based starting position within <pMem>. Is this parameter is passed by reference will be increased with the number of bytes retrieved, to reuse it in subsequent calls to Peek...() functions. <nValue>, ... Numeric DWORD value to write at <pMem>+<nShift>. You can provide more parameters to write multiple DWORDs in a single call. <aValues> Array of numeric DWORD values to write at <pMem>+<nShift> and subsequent positions. Return Value: Number of written bytes. |
|---|

---

| PeekDouble() |  |
|---|---|
| · | <nValue> Numeric value of the double pointed by <pMem> + <nShift> |
|---|---|

| · | <aBytes> Array of <nItems> elements containing the retrieved doubles. |
|---|---|

---

| PokeDouble() |  |
|---|---|
| Retrieve the value of one or more DWORDs from the memory buffer pointed by <pMem> starting at the position <nShift>. Syntax: PokeDouble(<pMem>,[[@]<nShift>],<ndValue>,...) -> <nBytesWriten> PokeDouble(<pMem>,[[@]<nShift>],<aValues>) -> <nBytesWritten> Parameters: <pMem> Base pointer to the memory buffer. <nShift> Zero based starting position within <pMem>. Is this parameter is passed by reference will be increased with the number of bytes retrieved, to reuse it in subsequent calls to Peek...() functions. <nValue>, ... Float64 value to write at <pMem>+<nShift>. You can provide more parameters to write multiple doubles in a single call. <aValues> Array of numeric double values to write at <pMem>+<nShift> and subsequent positions. Return Value: Number of written bytes. |
|---|

---

| nOr() |  |
|---|---|
| Performs a bitwise OR ( \| ) operation betwen two or more 32 bit integers. Syntax: nOr( <nInt1> , ..., <nIntN> ) |
|---|

---

| nXOr() |  |
|---|---|
| Performs a bitwise XOR (^) operation betwen two or more 32 bit integers. Syntax: nXOr( <nInt> , ... ) |
|---|

---

| nNot() |  |
|---|---|
| Invert all the bits of a 32 bit integer value. (~) Syntax: nNot(<nInt>) |
|---|

---

| nAnd() |  |
|---|---|
| Performs a bitwise AND (&) operation betwen two or more 32 bit integers. Syntax: nAnd( <n1> , <n2> , ... ) |
|---|

---

| nAndNot() |  |
|---|---|
| Switch off bits of <n1> matching <n2> and <nN> masks. Syntax: nAndNot( <n1> , <n2> , ... ) |
|---|

---

| lAnd() |  |
|---|---|
| Perform a bitwise AND (&) test betwen two or more 32bit integers and return .T. if the result is nonzero. Syntax: lAnd( <n1> , <n2> , .... ) Precedence: (((n1 & n2) & n3) & nN) |
|---|

---

| nLShift() |  |
|---|---|
| Shifts nBits to the Left from a 32 bit numeric value. (<<) Syntax: nLShift( <nInt> , <nPositions> ) |
|---|

---

| nRShift() |  |
|---|---|
| Shifts nBits to the Right from a 32 bit numeric value. (>>) Syntax: nRShift( <nInt> , <nPositions> ) |
|---|

---

| nLRot() |  |
|---|---|
| Rotate to the left n bits from a 32bit numeric value. Syntax: nLRot(<nInt> , <nPositions> ) |
|---|

---

| nRRot() |  |
|---|---|
| Rotate the bits of a 32bits numeric value by n positions to the Right. Syntax: nRRot(<nInt> , <nPositions> ) |
|---|

---

| nLRotWord() |  |
|---|---|
| Rotate the bits of a WORD numeric value by n positions to the Left. Syntax: nLRotWord(<nWord> , <nPositions> ) Parameters: <nWord> Numeric integer value. Only the low word of the value will be significant. <nPositions> Number of positions to rotate the bits of <nWord> Return Value: Numeric value resulting of the WORD conversion and Left rotation. |
|---|

---

| nLRotByte() |  |
|---|---|
| Rotate the bits of a BYTE numeric value by n positions to the Left. Syntax: nLRotByte(<nByte> , <nPositions> ) Parameters: <nByte> Numeric integer value. Only the first BYTE will be significant. <nPositions> Number of positions to rotate the bits of <nByte> Return Value: Numeric value resulting of the BYTE conversion and Left rotation. |
|---|

---

| nRRotWord() |  |
|---|---|
| Rotate the bits of a WORD numeric value by n positions to the Right. Syntax: nRRotWord(<nWord> , <nPositions> ) Parameters: <nWord> Numeric integer value. Only the low word of th value will be significant. <nPositions> Number of positions to rotate the bits of <nWord> Return Value: Numeric value resulting of the WORD conversion and Right rotation. |
|---|

---

| nRRotByte() |  |
|---|---|
| Rotate the bits of a BYTE numeric value by n positions to the Right. Syntax: nRRotByte(<nByte> , <nPositions> ) Parameters: <nByte> Numeric integer value. Only the first BYTE will be significant. <nPositions> Number of positions to rotate the bits of <nByte> Return Value: Numeric value resulting of the BYTE conversion and Right rotation. |
|---|

---

| lDwBitOnOff() |  |
|---|---|
| Get and optionally change the state of a bit from a 32 bit integer. First bit is 1 and last 32. Syntax: lDwBitOnOff( @<nNum> , <nBit> [,<lOnOff>]) -> lOnOff |
|---|

---

| GetCommandLine() |  |
|---|---|
| Return the command line string for the current process. Syntax: GetCommandLine() -> cCommandLineString |
|---|

---

| cAppPath() |  |
|---|---|
| Return the path for the current EXE file. Syntax: cAppPath() -> cAppPath |
|---|

---

| cAppDir() |  |
|---|---|
| Return the directory for the current EXE file. Syntax: cAppDir() -> cAppDir |
|---|

---

| lMakePath() |  |
|---|---|
| Check a full path and try to create all non existing nodes. Syntax: lMakePath( <cPath> ) -> lOk Parameters: <cPath> String with the complete path name to check or create. Return Value: Return .T. if all path components exist or succesfully created. |
|---|

---

| cCreateTmpFile() |  |
|---|---|
| Creates a empty temporary file. Syntax: cCreateTmpFile([<cPath>],[<cPrefix>]) -> lOk Params: <cPath> Directory path for the temporary file. By default the result of cGetTmpPath() will be used. <cPrefix> Prefix for the filename. Default "tmp". |
|---|

---

| cGetTmpPath() |  |
|---|---|
| Return the path of the directory designated by the system for temporary files. Syntax: cGetTmpPath() -> cTmpPath |
|---|

---

| nGetDriveType() |  |
|---|---|
| The nGetDriveType() function determines whether a disk drive is a removable, fixed, CD-ROM, RAM disk, or network drive. Syntax: nGetDriveType(<cRootPath>) -> nDriveType Parameters: <cRootPath> String that specifies the root directory of the disk to return information about. A trailing backslash is required. Return Value: One of the following values: DRIVE_UNKNOWN 0 DRIVE_NO_ROOT_DIR 1 DRIVE_REMOVABLE 2 DRIVE_FIXED 3 DRIVE_REMOTE 4 DRIVE_CDROM 5 DRIVE_RAMDISK 6 |
|---|

---

| lChDir() |  |
|---|---|
| Changes the current directory for the current process. Syntax: lChDir(<cDir>) -> lOk |
|---|

---

| cDrives() |  |
|---|---|
| Return a string containing the letters of all drives in the system. Syntax: cDrives() -> cStrDrives Example: ? cDrives() // "ACD" |
|---|

---

| aDrives() |  |
|---|---|
| Return an array containing the roots of all drives in the system. Syntax: aDrives() -> aDrives Example: ? aDrives() // {"A:\","C:\","D:\"} |
|---|

---

| cGetShortFileName() |  |
|---|---|
| Get the short path form of the specified filename. Syntax: cGetShortFileName(<cFileName>) -> cFileName_8_3 |
|---|

---

| GetDriveInfo() |  |
|---|---|
| Return a _TDriveInfo_() object with the info of the specified drive. Syntax: GetDriveInfo(<cRoot>) -> oInfo Parameters: <cRoot> A string that contains the root directory of the volume to be described. A trailing backslash is required. For example, you would specify \\MyServer\MyShare as \\MyServer\MyShare\, or the C drive as "C:\". Return Value: Object of the class _TDriveInfo_() with the following properties: oInfo:cRoot Root of the described volume. oInfo:cLabel Label of the described volume. oInfo:nSerial Serial number of the described volume. oInfo:nMaxCompLen Maximum length of a file name component supported by a specified file system. A file name component is the portion of a file name between backslashes. oInfo:cFileSystem Name of the file system such as the FAT file system or the NTFS file system. oInfo:nDriveType One of the following values: DRIVE_UNKNOWN 0 DRIVE_NO_ROOT_DIR 1 DRIVE_REMOVABLE 2 DRIVE_FIXED 3 DRIVE_REMOTE 4 DRIVE_CDROM 5 DRIVE_RAMDISK 6 oInfo:lNamedStreams .T. if the file system supports named streams. oInfo:lReadOnlyVolume .T. if the specified volume is read-only. Windows 2000/NT and Windows Me/98/95: Always .F. oInfo:lObjectIds .T. if the file system supports object identifiers. oInfo:lReparsePoints .T. if the file system supports re-parse points. oInfo:lSupportsSparseFiles .T. if the file system supports sparse files. oInfo:lVolumeQuotas .T. if the file system supports disk quotas. oInfo:lCaseIsPreserved .T. if the file system preserves the case of file names when it places a name on disk. oInfo:lCaseSensitive .T. if the file system supports case-sensitive file names. oInfo:lFileCompression .T. if the file system supports file-based compression. oInfo:lFileEncryption .T. if the file system supports the Encrypted File System oInfo:lPersistentAcls .T. if the file system preserves and enforces access control lists (ACL). For example, the NTFS file system preserves and enforces ACLs, and the FAT file system does not. oInfo:lUnicodeStoredOnDisk .T. if the file system supports Unicode in file names as they appear on disk. oInfo:lVolIsCompressed .T. if the specified volume is a compressed volume; for example, a DoubleSpace volume. |
|---|

---

| lIsDir() |  |
|---|---|
| Check if a path exist and is a directory. Syntax: lIsDir(<cPath>) -> lExistAndIsDirectory |
|---|

---

| GetWinDir() |  |
|---|---|
| Return the Windows directory. Syntax: GetWinDir() |
|---|

---

| GetSysDir() |  |
|---|---|
| Return the Windows System directory. Syntax: GetSysDir() |
|---|

---

| cPathCombine() |  |
|---|---|
| Combine 2 or more path components to create a full path string adding or removing the corresponding backslashes when required. Syntax: cPathCombine(<cStr1>, ... , <cStrN> ) -> cPathStr |
|---|

---

| cPathDefExt() |  |
|---|---|
| Put a default extension on a path string if not have any. Syntax: cPathDefExt(<cPath>,<cDefaultExt>) -> cPathWithExt |
|---|

---

| cPathBuildRoot() |  |
|---|---|
| Get the drive root from a path or a drive letter or number. Syntax: cPathBuildRoot(cnDrive) -> cRoot |
|---|

---

| aSplitPath() |  |
|---|---|
| Return an array with the path components of the provided path string. Syntax: aSplitPath( <cPath> ) -> aPathComponents |
|---|

---

| cPathCanonicalize() |  |
|---|---|
| Replace ..\ and .\ from a path string, removing the corresponding path components. The root part of the path will not be removed. Syntax: cPathCanonicalize( <cPath> ) -> cTransformedPath |
|---|

---

| cPathGetExt() |  |
|---|---|
| Return the extension of a path string. Syntax: cPathExt( <cPath> ) -> cExtension |
|---|

---

| cPathRemoveExt() |  |
|---|---|
| Remove the extension component from a path string. Syntax: cPathRemoveExt(<cPath>) -> cPathWithoutExt |
|---|

---

| cPathGetFilename() |  |
|---|---|
| Return the filename component from a path string. Syntax: cPathGetFilename(<cPath> ) -> cFileName |
|---|

---

| cPathRemoveBackslash() |  |
|---|---|
| Removes the trailing backslash from a given path. Syntax: cPathRemoveBackslash( <cPath> ) -> cPath |
|---|

---

| cPathAddBackslash() |  |
|---|---|
| Adds a backslash to the end of a string to create the correct syntax for a path. If the source path already has a trailing backslash, no backslash will be added. Syntax: cPathAddBackslash( <cPath> ) -> cPath |
|---|

---

| cPathGetPath() |  |
|---|---|
| Remove the filename component from a path string. Syntax: cPathGetPath( <cPath> ) -> cPathWithoutFilename |
|---|

---

| cPathGetRoot() |  |
|---|---|
| Return the root component from a path string. Syntax: cPathGetRoot( <cPath> ) -> cRoot |
|---|

---

| cPathRemoveRoot() |  |
|---|---|
| Remove the root component from a path string. Syntax: cPathRemoveRoot( <cPath> ) -> cPathWithoutRoot |
|---|

---

| DwFix() |  |
|---|---|
| Creates a 32 bit number from the high and low 16 bit parts preventing the automatic conversion to double on values >= 0x80000000. Syntax: DwFix( <nHiWord> , <nLoWord> ) -> nDwNumber |
|---|

---

| DwMinus() |  |
|---|---|
| Changes the sing of a 32 bit integer. Syntax: DwMinus( <nNumber> ) -> nNegativeNumber |
|---|

---

| ExtendSign8() |  |
|---|---|
| Return the negative representation of 8 bit numbers >= 0x80 Syntax: ExtendSign8(<nByteVal>) -> nSignedInt32 |
|---|

---

| ExtendSign16() |  |
|---|---|
| Return the negative representation of 16 bit numbers >= 0x8000 Syntax: ExtendSign16(<nWordVal>) -> nSignedInt32 |
|---|

---

| Unsigned8() |  |
|---|---|
| Truncate a value to 8 bits. Syntax: Unsigned8(<nValue> ) -> n8BitValue |
|---|

---

| Unsigned16() |  |
|---|---|
| Truncate a value to 16 bits. Syntax: Unsigned16(<nValue> ) -> n16BitValue |
|---|

---

| Unsigned32() |  |
|---|---|
| Convert integer values >= 0x80000000 to double to get represented as positive values. Syntax: Unsigned32(<nValue> ) -> nFloatDoubleValue |
|---|

---

| Long2Double() |  |
|---|---|
| Convert integer values to float double. Syntax: Long2Double(<nValue> ) -> nFloatDoubleValue |
|---|

---

| Double2Long() |  |
|---|---|
| Convert float double values to int32 values. Syntax: Double2Long(<nValue> ) -> nInt32Value Remarks: This conversion can produce data lost. |
|---|

---

| LoWord() |  |
|---|---|
| Get the Low word of a 32 bit value. Syntax: LoWord( <n32BitNum> ) -> nLowWord |
|---|

---

| HiWord() |  |
|---|---|
| Get the High word of a 32 bit value. Syntax: HiWord( <n32BitNum> ) -> nHighWord |
|---|

---

| LoByte() |  |
|---|---|
| Get the Low byte of a 16 bit value. Syntax: LoByte( <n16BitNum> ) -> nLowByte |
|---|

---

| HiByte() |  |
|---|---|
| Get the High byte of a 16 bit value. Syntax: HiByte( <n16BitNum> ) -> nHiByte |
|---|

---

| MakeWord() |  |
|---|---|
| Make a 16 bit number from the 2 low and high byte components. Syntax: MakeWord( <nLoByte> , <nHiByte> ) -> nWordValue |
|---|

---

| MakeLong() |  |
|---|---|
| Make a 32 bit number from the 2 low and high word components. Syntax: MakeLong( <nLoWord> , <nHiWord> ) -> nLongValue |
|---|

---

| MakeLParam() |  |
|---|---|
| Creates a value for use as an lParam parameter in a message. Syntax: MakeLParam( <nLoWord> , <nHiWord> ) -> nLParam |
|---|

---

| MakeLResult() |  |
|---|---|
| Creates a value for use as a return value from a window procedure. Syntax: MakeLResult( <nLoWord> , <nHiWord> ) -> nLResult |
|---|

---

| Get_X_LParam() |  |
|---|---|
| Retrieves the signed x-coordinate from the given LPARAM value. Syntax: Get_X_LParam(<nLParam>) -> nXValue |
|---|

---

| Get_Y_LParam() |  |
|---|---|
| Retrieves the signed y-coordinate from the given LPARAM value. Syntax: Get_Y_LParam(<nLParam>) -> nYValue |
|---|

---

| LongLong2Double() |  |
|---|---|
| Convert a 64 bit number ( stored as a 8 byte character string ) into a double value and optionally inform if a data lost was succed in the conversion process. Syntax: LonLong2Double( <c64BitValue> , [@<lDataLost>] ) -> nDoubleValue |
|---|

---

| Double2LongLong() |  |
|---|---|
| Convert a double value into a 64 bit number ( stored as a 8 byte character string ) Syntax: Double2LongLong( <nDoubleValue> ) -> c64BitValue |
|---|

---

| ULongLong2Double() |  |
|---|---|
| Convert a unsigned 64 bit number ( stored as a 8 byte character string ) into a double value and optionally inform if a data lost was succed in the conversion process. Syntax: ULonLong2Double( <c64BitValue> , [@<lDataLost>] ) -> nDoubleValue |
|---|

---

| Double2ULongLong() |  |
|---|---|
| Convert a double value into a 64 bit number ( stored as a 8 byte character string ) Syntax: Double2ULongLong( <nDoubleValue> ) -> c64BitValue |
|---|

---

| GetNumFormat() |  |
|---|---|
| Retrieves the decimal and integer places stored in the internal format of a Xbase++ number Syntax: GetNumFormat(@nNum,@ii,@dd) -> nNum |
|---|

---

| SetNumFormat() |  |
|---|---|
| Changes the decimal and integer places stored in the internal format of a Xbase++ number Syntax: SetNumFormat(@nNum,ii,dd) -> nNum |
|---|

---

| DwByteRev() |  |
|---|---|
| Invert bytes on a DWORD numeric value in the form "0123" -> "3210" Syntax: DwByteRev( nDw ) -> nRevDw |
|---|

---

| WHLByteRev() |  |
|---|---|
| Invert bytes of the 2 WORD parts of a DWORD numeric value in the form "0123" -> "1032" Syntax: WLHByteRev( nDw ) -> nRevWRevW |
|---|

---

| PackFloat32() |  |
|---|---|
| Store a numeric value as a 32 bit float inside a LONG value. Syntax: PackFloat32(nNumber) -> nPackedNum Remarks: The resulting value is intended only to be passed as a parameter to a C/C++ function and must not be manipulated withing the PRGs. |
|---|

---

| UnPackFloat32() |  |
|---|---|
| Return a numeric value from a 32 bit float packed as LONG value. This can be usefull to convert values retrieved from a C/C++ function that return a float 32 value. Syntax: UnPackFloat32(nPackedNum) -> nNumber |
|---|

---

| Tokenize() |  |
|---|---|
| Split a string based on a given delimiter and return an array with the tokens. Syntax: Tokenize( <cStr> , [<cDelim>] ) -> aTokens Parameters: <cStr> String containing the tokens to extract. <cDelim> String with the delimiter characters. ";" by default. Return Value: Array with the extracted tokens. |
|---|

---

| NoComment() |  |
|---|---|
| Remove from // to the end of a line and /* to */ comment blocks from a string. Syntax: NoComment( <cStr> ) -> cStrWithoutComments |
|---|

---

| nCrc32() |  |
|---|---|
| Return the CRC32 of a given string. Syntax: nCrc32(nCRC32,cBuffer,[nLen],[[@]nStart]) -> nCRC32 Parameters: <nCRC32> Previous CRC32, use 0 to start a new string.Provide this parameter by reference to retrieve the new CRC32. <cBuffer> String to calculate the CRC32. <nLen> Number of characters to process. By default the length of the string. <nStart> 1 based position of the first character to process. Default 1. You can provide this parameter by reference to get the next position after the calculation. |
|---|

---

| Chrr() |  |
|---|---|
| Build a string from a given sequence of character numbers and a repetition factor. Syntax: Chrr( <nChr1>, ... , <nChrN>,<nRepeat>) -> cStr Parameters: <nChr1>, ... , <nChrN> Secuence of at least 1 character number. <nRepeat> Repetition Factor. If more than 1 parameter is provided the last will be taked as the repetition factor. Example: ? Chrr(65,3) // "AAA" ? Chrr(13,10,2) // CRLF + CRLF |
|---|

---

| TrimQuotes() |  |
|---|---|
| Remove double quotes from the beginning and end of the provided string. Syntax: TrimQuotes( <cStr>) -> cStrWithoutDoubleQuotes |
|---|

---

| lStrBitSet() |  |
|---|---|
| Check the status of a single bit from a character string and optionally set a new value. Syntax: lStrBitSet(@<cStr>,<nBitPos>,[<lNewSetting>]) -> lOldSetting Parameters: <cStr> Binary string with the bits to check or set. If <lNewSetting> is provided this parameter must be passed by reference. <nBitPos> 1 based position of the bit to check or set. <lNewSetting> Logical.If this parameter is provided the <nBitPos> bit will be switched on or off depending on the <lNewSetting> value. Return Value: Return the previous state of <nBitPos> |
|---|

---

| lpStrBitSet() |  |
|---|---|
| Check the status of a single bit from a string pointer and optionally set a new value. Syntax: lpStrBitSet(<pStr>,<nBitPos>,[<lNewSetting>],[<nLen>]) -> lOldSetting Parameters: <cStr> Memory pointer to a string with the bits to check or set. <nBitPos> 1 based position of the bit to check or set. <lNewSetting> Logical.If this parameter is provided the <nBitPos> bit will be switched on or off depending on the <lNewSetting> value. <nLen> Length of the string in bytes. If this parameter is not provided the bounds of the string will not be tested and an invalid <nBitPos> value can result into a internal exception. Return Value: Return the previous state of <nBitPos> |
|---|

---

| cStrBitNot() |  |
|---|---|
| Invert the bits of a character string. Syntax: cStrBitNot( @<cStr> ) -> cStr |
|---|

---

| pStrBitNot() |  |
|---|---|
| Invert the bits of a character string. Syntax: pStrBitNot( <pStr> , <nLen> ) -> pStr Parameters: <pStr> Memory pointer to the character string. <nLen> Length of the string pointed by <pStr> Return Value: Pointer to the string. |
|---|

---

| cStrBitOr() |  |
|---|---|
| Perform a bitwise OR operation within the BYTES of 2 provided strings. Syntax: cStrBitOr( <cStr> , <cStr2> , [lRotate = .F.] ) -> cStrOrStr2 Parameters: <cStr> Source string. If this parameter is provided by reference the result of the OR operation will be stored also in <cStr>. <cStr2> Operand string. <lRotate> Optional parameter. If the size of <cStr2> is smaller than the size of <cStr> and this parameter is set to .T. the bits of <cStr2> will be used in a loop up to the end of <cStr> |
|---|

---

| pStrBitOr() |  |
|---|---|
| Perform a bitwise OR operation within the BYTES of 2 provided strings. Syntax: pStrBitOR(<pStr>,<nStrLen>,<pStr2>,<nStr2Len>,<lRotate>) -> pStr Parameters: <pStr> Memory pointer to the source string. <nStrLen> Size in bytes of the source string. <pStr2> Memory pointer to the operand string. <nStr2Len> Size in bytes of the operand string. <lRotate> Optional parameter. If <nStrLen> is smaller than <nStr2Len> and this parameter is set to .T. the bytes of <pStr2> will be used to transform the source string in a loop up to <nStrLen>. |
|---|

---

| cStrBitXOr() |  |
|---|---|
| Perform a bitwise XOR operation within the BYTES of 2 provided strings. Syntax: cStrBitXOr( <cStr> , <cStr2> , [lRotate = .F.] ) -> cStrXOrStr2 Parameters: <cStr> Source string. If this parameter is provided by reference the result of the OR operation will be stored also in <cStr>. <cStr2> Operand string. <lRotate> Optional parameter. If the size of <cStr2> is smaller than the size of <cStr> and this parameter is set to .T. the bits of <cStr2> will be used in a loop up to the end of <cStr> |
|---|

---

| pStrBitXOr() |  |
|---|---|
| Perform a bitwise XOR operation within the BYTES of 2 provided strings. Syntax: pStrBitXOR(<pStr>,<nStrLen>,<pStr2>,<nStr2Len>,<lRotate>) -> pStr Parameters: <pStr> Memory pointer to the source string. <nStrLen> Size in bytes of the source string. <pStr2> Memory pointer to the operand string. <nStr2Len> Size in bytes of the operand string. <lRotate> Optional parameter. If <nStrLen> is smaller than <nStr2Len> and this parameter is set to .T. the bytes of <pStr2> will be used to transform the source string in a loop up to <nStrLen>. |
|---|

---

| cStrBitAnd() |  |
|---|---|
| Perform a bitwise AND operation within the BYTES of 2 provided strings. Syntax: cStrBitXOr( <cStr> , <cStr2> , [lRotate = .F.] ) -> cStrXOrStr2 Parameters: <cStr> Source string. If this parameter is provided by reference the result of the OR operation will be stored also in <cStr>. <cStr2> Operand string. <lRotate> Optional parameter. If the size of <cStr2> is smaller than the size of <cStr> and this parameter is set to .T. the bits of <cStr2> will be used in a loop up to the end of <cStr> |
|---|

---

| pStrBitAnd() |  |
|---|---|
| Perform a bitwise AND operation within the BYTES of 2 provided strings. Syntax: pStrBitAnd(<pStr>,<nStrLen>,<pStr2>,<nStr2Len>,<lRotate>) -> pStr Parameters: <pStr> Memory pointer to the source string. <nStrLen> Size in bytes of the source string. <pStr2> Memory pointer to the operand string. <nStr2Len> Size in bytes of the operand string. <lRotate> Optional parameter. If <nStrLen> is smaller than <nStr2Len> and this parameter is set to .T. the bytes of <pStr2> will be used to transform the source string in a loop up to <nStrLen>. |
|---|

---

| aStrBits() |  |
|---|---|
| Collect into an array the ON bits 1 based positions. Syntax: aStrBits(<cStr>) -> aBitPositions |
|---|

---

| nStrBitCount() |  |
|---|---|
| Return the count of bits ON from a given string. Syntax: nStrBitCount( <cStr> ) -> nBits |
|---|

---

| cSzAnsi2Wide() |  |
|---|---|
| Translate an ANSI string to Unicode. Syntax: cSzAnsi2Wide( <cAnsiStr> ) -> cUnicodeStr |
|---|

---

| cSzWide2Ansi() |  |
|---|---|
| Translate a Unicode String to Ansi. Syntax: cSzWide2Ansi( <cUnicodeStr> ) -> cAnsiStr |
|---|

---

| pSzz2Array() |  |
|---|---|
| Split a \0 delimited and \0\0 terminated string pointer and return an array with the items. Syntax: pSzz2Array(<pStr>) -> aItems Parameters: <pStr> Memory pointer to the string.The items are separated with a Chr(0) and Chr(0)+Chr(0) at the end of the string. Return Value: Array with the items extracted from the provided string. |
|---|

---

| Array2pSzz() |  |
|---|---|
| Alloc _xgrab() memory and build a \0 delimited and \0\0 terminated string pointer from an array of string items. Syntax: Array2pSzz(<aItems>) -> pSzZ Parameters: <aItems> Unidimensional array containing string items. Return Value: Memory pointer of the new string. |
|---|

---

| TrimZ() |  |
|---|---|
| Trim the provided string up to the first Chr(0) found. Syntax: TrimZ(cStr) -> cTrimmedStr |
|---|

---

| XbTlsAlloc() |  |
|---|---|
| Alloc a new Thread Local Index Syntax: XbTlsAlloc() -> hTlsIndex Return Value: Handle of the new created TLS index or NIL if out of indexes. |
|---|

---

| XbTlsFree() |  |
|---|---|
| Release a Thread Local Storage Index. Syntax: XbTlsFree(<hTls>) -> lOk |
|---|

---

| XbTlsSetValue() |  |
|---|---|
| Replace the content of a TLS index for the current thread. Syntax: XbTlsSetValue( <hTls> , <uValue> ) -> lOk |
|---|

---

| XbTlsGetValue() |  |
|---|---|
| Get the content of a TLS index for the current thread. Syntax: XbTlsGetValue( <hTls> ) -> uValue |
|---|

---

| TlsStackTop() |  |
|---|---|
| Get the Top item of the ot4xb Thread Local Stack. Syntax: TlsStackTop() -> uValue |
|---|

---

| TlsStackPush() |  |
|---|---|
| Push a new item at the top of the ot4xb Thread Local Stack Syntax: TlsStackPush(<uItem>) -> NIL |
|---|

---

| TlsStackPop() |  |
|---|---|
| Get and remove the top item ( if any) from the ot4xb Thread Local Stack Syntax: TlsStackPop() -> uValue |
|---|

---

| TlsStackCount() |  |
|---|---|
| Count the items in the ot4xb Thread Local Stack. Syntax: TlsStackCount() -> nItems |
|---|

---

| lCallFuncPa() |  |
|---|---|
| Call to a Xbase++ function with an array of parameters, if the symbol exist at runtime, and return .F. if fail. Syntax: lCallFuncPA(<cFuncName>,<aParams>,@<xResult> ) -> lOk Parameters: <cFuncName> String containing the name of the Xbase++ function to call. <aParams> Array with the parameters to supply to the called function. <xResult> If the function call succed this parameter will retrieve the return value of the call. This parameter will need to be passed by reference. Return Value: .T. if success or .F. if not available to complete the call. |
|---|

---

| lCallMethodPa() |  |
|---|---|
| Call to an exported method of an Xbase++ object with an array of parameters and return .F. if fails. Syntax: lCallMethodPA(<oObject>,<cMetName>,<aParams>,@<xResult> ) -> lOk Parameters: <oObject> String containing the name of the Xbase++ function to call. <cMetName> String containing the name of the method to call. <aParams> Array with the parameters to be suplied to the called method. <xResult> If the method call succed this parameter will retrieve the return value of the call. This parameter will need to be passed by reference. Return Value: .T. if success or .F. if not available to complete the call. |
|---|

---

| CallFunction() |  |
|---|---|
| Call to an Xbase++ function if the symbol exist at runtime. Syntax: CallFunction(<cFuncName>,<params,...> ) -> xResult Parameters: <cFuncName> String containing the name of the Xbase++ function to call. <params,...> Parameters suplied to the called function. Return Value: Return value of the called function. If the called function not available at runtime CallFunction() simply will return NIL instead of raise an error. Remarks: The only advantadge of use this function over a macro call it's only the avoid of raise an error if the function not available at runtime, but the tests reveals that a low complexity macro call sometimes is a bit faster that acces a function with CallFunction() |
|---|

---

| lObjGetMember() |  |
|---|---|
| Retrieves an exported instance var of an Xbase++ object. Syntax: lObjGetMember(<oObj>,<cMemName>,@<xValue>) -> lOK Parameters: <oObj> Object containing the exported member var to retrieve. <cMemName> String containing the name of the member to retrieve. <xValue> Reference parameter to store the value of the member. Return Value: .F. if the member not exist in <oObj> or not exported. |
|---|

---

| lObjSetMember() |  |
|---|---|
| Changes the value of an exported instance var of an Xbase++ object. Syntax: lObjSetMember(<oObj>,<cMemName>,<xValue>) -> lOK Parameters: <oObj> Object containing the exported member var to change. <cMemName> String containing the name of the member to change. <xValue> New value to store into the member var. Return Value: .F. if the member not exist in <oObj> or assign not exported. |
|---|

---

| _Var2Con() |  |
|---|---|
| Get a ContainerHandle from a Xbase++ value. Syntax: _Var2Con( <uValue> ) -> hContainer |
|---|

---

| _Con2Var() |  |
|---|---|
| Get a Xbase++ value from a ContainerHandle. Syntax: _Con2Var( <hContainer> ) -> uValue |
|---|

---

| _conRelease() |  |
|---|---|
| Release a ContainerHandle. Syntax: _conRelease( <hContainer> ) -> uValue |
|---|

---

| AppInstance() |  |
|---|---|
| Return the module handle of the current process. Syntax: AppInstance() -> hInstance |
|---|

---

| GetHKernel32() |  |
|---|---|
| Return the module handle of the kernel32.dll. Syntax: GetHKernel32() -> hKernel32 |
|---|

---

| GetHUser32() |  |
|---|---|
| Return the module handle of the user32.dll. Syntax: GetHUser32() -> hUser32 |
|---|

---

| GetHShell32() |  |
|---|---|
| Return the module handle of the shell32.dll. Syntax: GetHShell32() -> hShell32 Note: ot4xb.dll not depend on shell32.dll but the handle is loaded on the first request and automatically free in the ot4xb exit procedure. |
|---|

---

| GetHOt4xb() |  |
|---|---|
| Return the module handle of the ot4xb.dll Syntax: GetHOt4xb() -> hOt4xb |
|---|

---

| nFpCall() |  |
|---|---|
| · | If the function returns a 32 bit float value you must convert it using UnPackFloat32() |
|---|---|

| · | To get 64 bit integer values use the specialiced function qwFpCall() instead of this one. |
|---|---|

| · | To get 64 bit float values use the specialiced function ndFpCall() instead of this one. |
|---|---|

Calling conventions:

This function support CDECL and STDCALL calling conventions. The calling convention is detected on the fly and the stack are restored according with the right calling convention.

FASTCALL and THISCALL are not supported by this function.

Parameter type conversion:

<Xbase++ LOGICAL by value>

The value of the parameter will be passed as BOOL to the called function.

<Xbase++ LOGICAL by reference>

A reference pointer to this parameter will be passed as BOOL* to the called function and updated when the function return.

<Xbase++ NUMERIC by value>

The value of the parameter will be passed as LONG to the called function. Decimal values will be truncated. You can call also parameters prototyped as shorter values like WORD , __int16 , BYTE or CHAR because CDECL and STDCALL pass the values in 32 bit packs, so the high part will be ignored in this cases.

<Xbase++ NUMERIC by reference>

A reference pointer to this parameter will be passed as LONG* to the called function and updated when the function return. If you call parameters prototyped as pointer to shorter values like WORD* , __int16* , BYTE* or CHAR* you will need to adjust the result manually after the call using functions LoWord() or LoByte()

<Xbase++ CHARACTER by value>

The value of the parameter will be passed as a READ-ONLY BUFFER ( LPCSTR ) to the called function.

<Xbase++ CHARACTER by reference>

The value of the parameter will be passed as a READ-WRITE BUFFER ( LPSTR ) to the called function.

Providing 64 bit integer parameters:

NIL + <Xbase++ CHARACTER by value>

This a special case used to provide __int64 values to the called function. In this case the string MUST have 8 BYTES corresponding to the binary reprentation of the 64 bit integer. You can convert numeric double values to a 64 bit binary integers using the function Double2LongLong()

NIL + <Xbase++ CHARACTER by reference>

Same as above but the value will be passed as __int64* and the result will be writed back after the functions returns.

Providing float double values:

NIL + <Xbase++ NUMERIC by value>

This a special case used to provide float double values to the called function.

NIL + <Xbase++ NUMERIC by reference>

Same as above but the value will be passed as double* and the result will be writed back after the functions returns.

Providing 32 bit float values:

You can provide 32 bit float values packed as Xbase++ numeric values with the function PackFloat32() or pointer to 32 bit float passing them by reference.

OT4XB Extended pointers:

OT4XB allow you to provide pointers to structures in an easy way using arrays and objects.

<Xbase++ ARRAY of NUMERICs>

If you provide an Xbase++ array of numeric values will be passed to the called function as buffer containing an array of int32 values. If passed by reference the buffer values will be written back to your array.

<OT4XB GWST OBJECTs >

If you provide a GWST subclass instance like created with structure commands the pointer to the struture will be provided to the called function.

---

| ndFpCall() |  |
|---|---|
| Call a STDCALL or CDECL function returning a 64 bit floating point value from a provided function pointer, converting the parameters as required. Syntax: ndFpCall( <fp> , params ... ) -> n64BitFloatResult See nFpCall() for details about params |
|---|

---

| qwFpCall() |  |
|---|---|
| Call a STDCALL or CDECL function returning a 64 bit integer value from a provided function pointer, converting the parameters as required. Syntax: qwFpCall( <fp> , params ... ) -> n64BitInt See nFpCall() for details about params |
|---|

---

| nFpGetLastError() |  |
|---|---|
| Return the winapi LastError() value for the latest *fpCall() execution on the same thread Syntax: nFpGetLastError() -> nErrCode |
|---|

---

| nGetProcAddress() |  |
|---|---|
| Return the function pointer of an exported function from the specified DLL or 0 if not found. Syntax: nGetProcAddress( hDll , cFuncName ) -> fp |
|---|

---

| lIsWin9x() |  |
|---|---|
| Return .T. if running on Win95,Win98, or Me OS. Syntax: lIsWin9x() -> lIsWin9x |
|---|

---

| lIsXp() |  |
|---|---|
| Return .T. if running on a XP / Win2K3 OS. Syntax: lIsXp() -> lIsXp |
|---|

---

| GwstSkipBytes() |  |
|---|---|
| This a structure definition auxiliar function that allow to reserve extra internal space in the defined struture. GwstSkipBytes(nBytes) |
|---|

---

| GwstGetOffset() |  |
|---|---|
| This a structure definition auxiliar function that retrieves the current size of the defined structure. GwstGetOffset()-> nNextMemberOffet |
|---|

---

| GwstSetOffset() |  |
|---|---|
| This a structure definition auxiliar function that allow change the size of the defined structure. GwstSetOffset(nNewStructSize) |
|---|

---

| GwstAlignNextMember() |  |
|---|---|
| This a structure definition auxiliar function that adjust the size of the defined structure to nBytes boundary. GwstAlignNextMember(nBytes) |
|---|

---

| cHex2Bin() |  |
|---|---|
| Build a binary string from a hexadecimal string. Syntax: cHex2Bin( <cHexStr> ) -> cBinStr |
|---|

---

| cBin2Hex() |  |
|---|---|
| Build a Hexadecimal string from a binary string. Syntax: cBin2Hex(<cBinStr>) -> cHexStr |
|---|

---

| cDw2Hex() |  |
|---|---|
| Convert a DWORD numeric value into a hexadecimal string. Syntax: cDw2Hex(nDw) -> cHex |
|---|

---

| nHex2Dw() |  |
|---|---|
| Convert a hexadecimal string to a numeric DWORD value. Syntax: nHex2Dw( cHex ) -> nDw |
|---|

---

| cW2Hex() |  |
|---|---|
| Convert a WORD numeric value into a hexadecimal string Syntax: cW2Hex( nW ) -> cHex |
|---|

---

| nHex2W() |  |
|---|---|
| Convert a hexadecimal string into a WORD numeric value. Syntax: nHex2W( cHex ) -> nW |
|---|

---

| cByte2Hex() |  |
|---|---|
| Convert a numeric BYTE value into a hexadecimal string. Syntax: cByte2Hex( nByte ) -> cHex |
|---|

---

| nHex2Byte() |  |
|---|---|
| Convert a hexadecimal string into a BYTE numeric value. Syntax: nHex2Byte( cHex ) -> nByte |
|---|

---

| UuidCreate() |  |
|---|---|
| Create a new UUID and return it as a binary string. Syntax: UuidCreate() -> cBinUuid |
|---|

---

| UuidCreateStr() |  |
|---|---|
| Create a new UUID and return it as a human readable string. Syntax: UuidCreateStr() -> cStrUuid |
|---|

---

| UuidFromString() |  |
|---|---|
| Convert a human readable UUID string into a binary UUID Syntax: UuidFromString( cStrUuid ) -> cBinUuid |
|---|

---

| UuidToString() |  |
|---|---|
| Convert a binary UUID string into an human readable one. Syntax: UuidToString( cBinUuid ) -> cStrUuid |
|---|