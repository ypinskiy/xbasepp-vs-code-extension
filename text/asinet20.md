# asinet20

---

## TCP/IP Sockets
Functions that provide a complete interface to the Windows sockets. They
are used for inter process communication via TCP/IP.

---

## SocketAccept()
Waits until a connection is present.

```
SocketAccept( <nServerSocket>, ;
              [@<nError>]      ) --> nSocket
```

#### Parameters

**<nServerSocket>
**

This is a numeric socket descriptor previously created with SocketNew()
or SocketCreate().

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns a socket descriptor for an incoming connection.

#### Description
The function SocketAccept() is used by a server process for accepting
client requests. Before connections can be accepted, a socket must listen
to incoming requests which is achieved with the SocketListen() function.
When a client connects to the server, SocketAccept() returns
a new socket descriptor which can be used for data exchange with the
client process. The original socket *<nServerSocket>* remains open
and may accept new client connections. If there is no client request, the
server process is blocked until a client connects to the server, unless
the server socket is in nonblocking mode.

#### See also
SocketCreate()
 

SocketListen()
 

SocketNew()
 

SocketSend()
 

SocketSetBlockingMode()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketBind()
Associates a local address with a socket.

```
SocketBind( <nSocket>         , ;
            [<nAddressFamily>], ;
            <xLocalAddress    , ;
            <nPort>           , ;
            [@<nError>]         ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor previously created with SocketNew()
or SocketCreate().

**<nAddressFamily>
**

This parameter specifies the adress family to which the socket belongs to.
Windows only supports the #define constant AF_INET as value, which is
the default.

**<xLocalAddress>
**

The local address can be specified either as a numeric address in
network byte order, or as a character string. The latter can be coded
as the DNS name of the computer or as IP address in form of a
dotted octet string.

**<nPort>
**

This is the numeric port number on the local computer to bind the socket
to. When the numeric value 0 is passed in the parameter *<nPort>*, the socket
is bound to a port from the dynamic port range. In this case, the number
of the bound port can be retrieved using the function 
SocketGetSockName().

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) if the socket is bound successfully,
otherwise .F. (false) is returned.

#### Description
A socket is created without a name. Unless a name is bound to a socket,
there is no way for other processes to reference it and, as a consequence,
no data may be received on it. SocketBind() binds an unconnected stream or
datagram socket to a name so that the local part of a socket association
is defined.

#### See also
SocketCreate()
 

SocketNew()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketCatMark()
Determines whether or not all out-of-band data is read.

```
SocketCatMark( <nSocket> ) --> lYesNo
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

#### Return
The function returns .T. (true) when there is no out-of-band data
waiting to be read, otherwise .F. (false) is returned.

#### Description
Out-of-band data may be transmitted separately from regular data packets.
If the function returns .T. (true), the next call to SocketRecv() or
SocketRecvFrom() performed on the socket will retrieve some or all of
the data marked as "out-of-band".

#### See also
SocketRecv()
 

SocketRecvFrom()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketClose()
Closes an open socket.

```
SocketClose( <nSocket> , ;
             [@<nError>] ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is the numeric socket descriptor of the socket to close.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) if the socket is closed successfully,
otherwise .F. (false) is returned.

#### Description
This function closes a socket and releases all related resources, thus
making it unusable for re-opening. It is recommended to call
SocketShutdown() prior to closing a socket so that pending send/receive
operations can be completed (graceful instead of abortive close).

#### See also
SocketCreate()
 

SocketNew()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketConnect()
Connects a socket to a peer.

```
SocketConnect( <nSocket>         , ;
               [<nAddressFamily>], ;
               <xRemoteAddress>  , ;
               <nPort>           , ;
               [@<nError>]         ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor previously created with SocketNew().

**<nAddressFamily>
**

This parameter specifies the adress family to which the socket belongs to.
Windows only supports #define constant AF_INET as value, which is the
default.

**<xRemoteAddress>
**

The remote address can be specified either as a numeric address in
network byte order, or as a character string. The latter can be coded
as the DNS name of the computer running the remote process, or as the IP
address in form of a dotted octet string.

**<nPort>
**

This is the numeric port number on the local computer to bind the socket
to.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) if the socket is successfully connected,
otherwise .F. (false) is returned.

#### Description
This function establishes a connection to a remote process or computer.
The parameter *<nSocket>* specifies a local, unconnected datagram or
stream socket. If the socket is not bound, the operating system
assigns unique values to it, and then marks the socket as bound.
When the connection is successful, data can be sent or received via this
socket.

#### See also
SocketAccept()
 

SocketNew()
 

SocketOpen()
 

SocketShutdown()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketCount()
Determines the amount of data that can be read from a socket.

```
SocketCount( <nSocket> ) --> nBytesAvailable
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor.

#### Return
The function returns a numeric value indicating the number of bytes that
can be read atomically from a socket.

#### See also
SocketGetMessage()
 

SocketRecv()
 

SocketRecvFrom()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketCreate()
Creates a new socket and binds it to a given port.

```
SocketCreate( [<nSocketType>]  , ;
              <nPort>          , ;
              [<cLocalAddress>], ;
              [<lReuseAddress>], ;
              [@<nError>]        ) --> nSocket
```

#### Parameters

**<nSocketType>
**

Constants from the file SOCKET.CH must be used for this parameter:

| Type of socket to create |  |
|---|---|
| Constant | Description |
| *) default |  |
| SOCK_STREAM *) | TCP stream socket |
| SOCK_DGRAM | UDP datagram socket |

**<nPort>
**

This is the numeric port number on the local computer to bind the socket
to. When the numeric value 0 is passed in the parameter *<nPort>*, the socket
is bound to a port from the dynamic port range. In this case, the number
of the bound port can be retrieved using the function 
SocketGetSockName().

**<cLocalAddress>
**

The local address is specified with a character string containing
the host name or its IP address in dotted octet notation. If the
application does not care what address is assigned to the socket, it may
not provide this parameter. In this case the #define constant INADDR_ANY
is used for *<cLocalAddress>*.

**<lReuseAddress>
**

The default value for this parameter is .F. (false). When it is set to
.T. (true) the socket may reuse the local address if it is already used
by another socket.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns a numeric socket descriptor on success. If a socket
cannot be created, the value of the #define constant INVALID_SOCKET is 
returned.

#### Description
This function is used on the server side of a communication channel. It
creates a socket and binds it to the specified address and port, which is
equivalent to calling SocketNew() and SocketBind(). The bound socket is
then used to listen to or to accept incoming communication requests.

#### See also
SocketAccept()
 

SocketBind()
 

SocketListen()
 

SocketNew()
 

SocketSend()
 

SocketRecv()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFD_CLR()
Removes a socket descriptor from a set of descriptors.

```
SocketFD_CLR( <nSocket>, <nFDSet> ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor to be removed from a descriptor set.

**<nFDSet>
**

The numeric handle of a descriptor set previously created with
SocketFDSetNew() must be passed for this parameter.

#### Return
The function returns .T. (true) when the socket could be removed from
the descriptor set, otherwise .F. (false) is returned.

#### See also
SocketFDSetNew()
 

SocketFD_SET()
 

SocketFD_ZERO()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFD_ISSET()
Checks if a socket belongs to a descriptor set.

```
SocketFD_ISSET( <nSocket>, <nFDSet> ) --> lISSET
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor.

**<nFDSet>
**

The numeric handle of a descriptor set previously created with
SocketFDSetNew() must be passed for this parameter.

#### Return
The function returns .T. (true) if the socket is a member of the
descriptor set, otherwise .F. (false) is returned.

#### See also
SocketFDSetNew()
 

SocketFD_SET()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFD_SET()
Adds a socket descriptor to a set of descriptors.

```
SocketFD_SET( <nSocket>, <nFDSet> ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor to be added to a descriptor set.

**<nFDSet>
**

The numeric handle of a descriptor set previously created with
SocketFDSetNew() must be passed for this parameter.

#### Return
The function returns .T. (true) when the socket could be added to
the descriptor set, otherwise .F. (false) is returned.

#### Description
The function adds a socket descriptor to an existing descriptor set.

#### See also
SocketFD_CLR()
 

SocketFDSetNew()
 

SocketSelect()
 

SocketFD_ZERO()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFD_ZERO()
Resets an existing descriptor set to its initial state.

```
SocketFD_ZERO( <nFDSet>, [@<nError>] ) --> lSuccess
```

#### Parameters

**<nFDSet>
**

The numeric handle of a descriptor set previously created with
SocketFDSetNew() must be passed for this parameter.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) when the descriptor set could be reset,
otherwise .F. (false) is returned.

#### Description
The function removes all sockets form a descriptor set so that an empty
set is available, being in the same state as if it were created with
SocketFDSetNew().

#### See also
SocketFD_CLR()
 

SocketFDSetNew()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFDSetDelete()
Deletes a set of socket descriptors.

```
SocketFDSetDelete( <nFDSet> ) --> lSuccess
```

#### Parameters

**<nFDSet>
**

The numeric handle of a descriptor set previously created with
SocketFDSetNew() must be passed for this parameter.

#### Return
The function returns .T. (true) when the descriptor set could be deleted,
otherwise .F. (false) is returned.

#### Description
This function releases all memory resources allocated for a
descriptor set. It is called when a set is no longer needed in a program.

#### See also
SocketFD_CLR()
 

SocketFDSetNew()
 

SocketFD_ZERO()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketFDSetNew()
Creates a new descriptor set for sockets.

```
SocketFDSetNew( [@<nError>] ) --> nFDSet
```

#### Parameters

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function renurns a numeric handle for the new descriptor set or 0 in
case of an error.

#### Description
If an application uses multiple sockets (multiplexing I/O requests), it
may group the sockets in descriptor sets. A descriptor set is similar
to an array holding multiple sockets, but is identified via a numeric handle
returned from SocketFDSetNew(). This handle must be used for all SocketFD..()
functions. Once a new descriptor set is created, sockets are added to it
using the function SocketFD_SET(). The readiness of individual sockets
contained in the descriptor set to read/write messages is then checked with
the SocketSelect() function.

When a descriptor set is no longer needed in an application, its resources
must be released by calling the SocketFDSetDelete() function.

#### See also
SocketCreate()
 

SocketNew()
 

SocketFD_CLR()
 

SocketFD_SET()
 

SocketFDSetDelete()
 

SocketSelect()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetHandle()
Access the operating system handle of a socket.

```
SocketGetHandle( <nSocket> ) --> nHandle
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

#### Return
The function returns the numeric operating system socket
handle.

#### Description
TBD

#### See also
SocketCreate()
 

SocketNew()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetHostByAddr()
Retrieves host information using an IP address.

```
SocketGetHostByAddr( <cIPAddr>|<nIPAddr>, ;
                     [@<nError>]          ) --> aHostInfo|NIL
```

#### Parameters

**<cIPAddr>
**

The IP address of a host can be specified as a character string using
dottet octet notation ("111.112.113.114").

**<nIPAddr>
**

Alternatively, a numeric value can be passed for the first parameter.
It is the numeric IP address in network byte order.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing host information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the host array:

| Constants for the host array |  |
|---|---|
| Constant | Description |
| HOSTINFO_CNAME | Character string containing the host name |
| HOSTINFO_ALIAS | One-dimensional array holding the alias names of the host. If no alias names exist, the array is empty. |
| HOSTINFO_NTYPE | Numeric value indicating address family. (always AF_INET for Windows sockets) |
| HOSTINFO_NLEN | Number of bytes required to encode the numeric IP address. |
| HOSTINFO_ADDR | One-dimensional array holding the numeric IP addresses of the host in network byte order. |

#### See also
SocketGetHostByName()
 

SocketGetHostName()
 

SocketGetPeerName()
 

SocketInetNToA()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetHostByName()
Retrieves host information from a host name.

```
SocketGetHostByName( <cHostName>, ;
                     [@<nError>] ) --> aHostInfo|NIL
```

#### Parameters

**<cHostName>
**

The name of a host is specified as a character string.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing host information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the host array:

| Constants for the host array |  |
|---|---|
| Constant | Description |
| HOSTINFO_CNAME | Character string containing the host name |
| HOSTINFO_ALIAS | One-dimensional array holding the alias names of the host. If no alias names exist, the array is empty. |
| HOSTINFO_NTYPE | Numeric value indicating address family. (always AF_INET for Windows sockets) |
| HOSTINFO_NLEN | Number of bytes required to encode the numeric IP address. |
| HOSTINFO_ADDR | One-dimensional array holding the numeric IP addresses of the host in network byte order. |

#### See also
SocketGetHostByAddr()
 

SocketGetHostName()
 

SocketGetPeerName()
 

SocketInetNToA()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetHostName()
Retrieves the default host name for the local computer.

```
SocketGetHostName( [@<nError>] ) --> cHostName
```

#### Parameters

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns the default name of the local computer as character
string, or a null string ("") when an error occurs.

#### See also
SocketGetHostByAddr()
 

SocketGetHostByName()
 

SocketGetPeerName()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetLastError()
Retrieves the error code for the last operation that failed.

```
SocketGetLastError() --> nErrorCode
```

#### Return
The function returns a numeric error code.
#define constants beginning with WSAE are available in the file SOCKET.CH
to identify an error condition. The value 0 means: no error occurred.

#### Description
This function can be used to obtain the error code of the last sockets
operation that failed in the current thread.

#### See also
SocketGetMessage()
 

SocketPutMessage()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetMessage()
Retrieves a message from a socket.

```
SocketGetMessage( <nSocket>  , ;
                  @<nCommand>, ;
                  @<cMessage>  ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket of type SOCK_STREAM.
Datagram sockets and sockets in non-blocking mode cannot be used with this
function.

**<nCommand>
**

If this parameter is passed by reference, it gets assigned the numeric
*<nCommand>* value specified with SocketPutMessage().

**<cMessage>
**

This parameter must be passed by reference. It gets assigned the value
of *<cMessage>* specified with SocketPutMessage().

#### Return
The function returns .T. (true) if the message is received successfully, otherwise
.F. (false) is returned.

#### Description
SocketGetMessage() is a "high-level" socket function that is used
in conjunction with SocketPutMessage(). Both functions process a combination
of a numeric value *<nCommand>* and a message string *<cMessage>*
which represents the payload data of a message. The *<nCommand>* parameter
can then be used to identify a function to process received data. The
value of *<nCommand>* is user-defined.

For security reasons, the function SocketGetMessage() cannot handle messages
larger than 128 MB. The function returns the value .F. (false) in this case.
This restriction was increased from 32MB to 128MB with Xbase++ version 2.00.2196.

**Note:** Do not mix SocketPutMessage()/SocketGetMessage() calls with
SocketSend()/SocketRecv().

#### See also
SocketPutMessage()
 

SocketRecv()
 

SocketSend()
 

SocketSetBlockingMode()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetOption()
Retrieves a socket option.

```
SocketGetOption( <nSocket>, ;
                 <nOption>, ;
                 @<xValue>  ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<nOption>
**

The socket option for which to retrieve the current value is identified with
a #define constant from SOCKET.CH:

| Constants for socket options |  |
|---|---|
| Constant | Option |
| SO_ACCEPTCONN | Checks if socket is in listening mode. |
| SO_BROADCAST | Checks if transmission of broadcast messages is allowed on the socket. |
| SO_DEBUG | Checks if record debugging information is on or off. |
| SO_DONTLINGER | Checks if socket blocks on close when there is pending data. This option is equivalent with the first element of the SO_LINGER array set to .F. |
| SO_DONTROUTE | Checks if routing is enabled. |
| SO_KEEPALIVE | Checks if keepalives are sent. |
| SO_LINGER | Linger on close if unsent data is present. |
| SO_OOBINLINE | Checks if out-of-band data is received in the normal data stream. |
| SO_RCVBUF | Specifies buffer size for receive oerations. |
| SO_REUSEADDR | checks if socket may be bound to an address which is already in use. |
| SO_SNDBUF | Specifies buffer size for send operations. |
| TC_NODELAY | Checks if the Nagle algorithm for sends is enabled. |

**<xValue>
**

This parameter must be passed by reference. It gets assigned the current
value of the option specified with *<nOption>*.

| Values for socket options |  |
|---|---|
| <nOption> | Value assigned to <xValue> |
| SO_ACCEPTCONN | .T. if socket is in listening mode, .F. otherwise. |
| SO_BROADCAST | .T. if socket can send broadcast messages, .F. otherwise. |
| SO_DEBUG | .T. if debugging information is recorded, .F. otherwise. |
| SO_DONTLINGER | .T. if pending data is discarded on close, .F. otherwise. |
| SO_KEEPALIVE | .T. if keepalives are sent, .F. otherwise. |
| SO_LINGER | 2-element array of linger parameters: {lOnOff, nTimeOut}. |
| SO_OOBINLINE | .T. if out-of-band data is included in regular data stream, .F. otherwise. |
| SO_RCVBUF | Numeric buffer size for receive operations. |
| SO_REUSEADDR | .T. if local address reusage is enabled, .F. otherwise. |
| SO_SNDBUF | Numeric buffer size for send operations. |
| SO_TYPE | Numeric value indicating type of socket (SOCK_STREAM or SOCK_DGRAM). |

#### Return
The function returns .T. (true) when the value of the specified option
is successfully retrieved, otherwise .F. (false) is returned.

#### Description
SocketGetOption() retrieves the current value for a socket option
associated with a socket of any type, in any state, and stores the
result in the parameter *<xValue>*.

#### See also
SocketSetBlockingMode()
 

SocketSetOption()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetPeerName()
Retrieves peer information connected to the socket.

```
SocketGetPeerName( <nSocket> , ;
                   [@<nError>] ) --> aInetAddr|NIL
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing IP address information of the peer,
or NIL on failure. The following #define constants are available in the
file SOCKET.CH to access the individual elements of the IP address array:

| Constants for the IP address array |  |
|---|---|
| Constant | Description |
| IPADDR_ADDR | Numeric IP address in network byte order. |
| IPADDR_FAMILY | Address family (Windows sockets support only AF_INET). |
| IPADDR_PORT | Number of port the socket is associated with. |

#### See also
SocketGetHostByName()
 

SocketGetHostName()
 

SocketGetSockName()
 

SocketInetNToA()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetProtoByName()
Retrieves protocol information from a protocol name.

```
SocketGetProtoByName( <cProtocolName>, ;
                      [@<nError>]      ) --> aProtocolInfo|NIL
```

#### Parameters

**<cProtoName>
**

A character string containing the name of the protocol.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing protocol information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the protocol array:

| Constants for the protocol array |  |
|---|---|
| Constant | Description |
| PROTINFO_ALIAS | One-dimensional array holding character strings with the alias names of a protocol. |
| PROTINFO_CNAME | The default protocol name as character string. |
| PROTINFO_NUMBER | Numeric identifier for the protocol. |

#### See also
SocketGetHostByName()
 

SocketGetProtoByNumber()
 

SocketGetServByName()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetProtoByNumber()
Retrieves protocol information from a protocol number.

```
SocketGetProtoByNumber( <nProtocolNumber>, ;
                        [@<nError>]        ) --> aProtocolInfo|NIL
```

#### Parameters

**<nProtoNumber>
**

This is the numeric protocol identifier in host byte order.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing protocol information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the protocol array:

| Constants for the protocol array |  |
|---|---|
| Constant | Description |
| PROTINFO_ALIAS | One-dimensional array holding character strings with the alias names of a protocol. |
| PROTINFO_CNAME | The default protocol name as character string. |
| PROTINFO_NUMBER | Numeric identifier for the protocol. |

#### See also
SocketGetHostByName()
 

SocketGetProtoByName()
 

SocketGetServByName()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetServByName()
Retrieves internet service information from a service name and protocol.

```
SocketGetServByName( <cServiceName>  , ;
                     [<cProtocolName>] ) --> aServiceInfo|NIL
```

#### Parameters

**<cServiceName>
**

A character string containing the name of the internet service.

**<cProtocolName>
**

A character string containing the name of a protocol. If this parameter
is omitted, information of the first internet service is returned where
*<cServiceName>* matches the name of the service or one of its alias
names.

#### Return
The function returns an array containing service information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the service array:

| Constants for the service array |  |
|---|---|
| Constant | Description |
| SERVINFO_ALIAS | One-dimensional array holding character strings with the alias names of a service. |
| SERVINFO_CNAME | The service name as character string |
| SERVINFO_CPROT | The name of the underlying protocol used for the service. |
| SERVINFO_NPORT | The port number at which the service is available in network byte order. |

#### See also
SocketGetHostByName()
 

SocketGetProtoByName()
 

SocketGetServByPort()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetServByPort()
Retrieves service information from a port number and protocol.

```
SocketGetServByPort( <nPort>         , ;
                     [<cProtocolName>] ) --> aServiceInfo|NIL
```

#### Parameters

**<nPort>
**

This is the port number in network byte order at which the service
is available.

**<cProtocolName>
**

A character string containaing a protocol name can be specified optionally.
If this parameter is omitted, the function returns information about the
first service where the port number matches.

#### Return
The function returns an array containing service information, or NIL on failure.
The following #define constants are available in the file SOCKET.CH to
access the individual elements of the service array:

| Constants for the service array |  |
|---|---|
| Constant | Description |
| SERVINFO_ALIAS | One-dimensional array holding character strings with the alias names of a service. |
| SERVINFO_CNAME | The service name as character string |
| SERVINFO_CPROT | The name of the underlying protocol used for the service. |
| SERVINFO_NPORT | The port number at which the service is available in network byte order. |

#### See also
SocketGetHostByName()
 

SocketGetProtoByName()
 

SocketGetServByName()
 

SocketHtoN()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketGetSockName()
Returns the current name of the specified socket.

```
SocketGetSockName( <nSocket>  , ;
                   [@<nError>] ) --> aInetAddr|NIL

```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns an array containing IP address information of the 
local socket, or NIL on failure. The following #define constants are
available in the file SOCKET.CH to access the individual elements of the
IP address array:

| Constants for the IP address array |  |
|---|---|
| Constant | Description |
| IPADDR_ADDR | Numeric IP address in network byte order. |
| IPADDR_FAMILY | Address family (Windows sockets support only AF_INET). |
| IPADDR_PORT | Number of port the socket is associated with. |

#### See also
SocketGetHostByName()
 

SocketGetHostName()
 

SocketGetPeerName()
 

SocketInetNToA()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketHtoN()
Converts a numeric value from host byte order to TCP/IP network byte order.

```
SocketHtoN( <nHostValue> ) --> nNetworkValue
```

#### Parameters

**<nHostValue>
**

Numeric value in host byte order to convert to network byte order.

#### Return
The function returns a numeric value in TCP/IP network byte order.

#### See also
SocketGetHostByName()
 

SocketGetProtoByName()
 

SocketGetServByName()
 

SocketInetNToA()
 

SocketNtoH()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketInetAddr()
Converts an internet address formatted as dotted octet string to a numeric IP address.

```
SocketInetAddr( <cIPAddress> ) --> nIPAddress
```

#### Parameters

**<cIPAddress>
**

This is a character string representing a internet address
in dottet octet notation ("111.112.113.114")

#### Return
The function returns a numeric internet address in network byte order.
If the passed string does not comply with the dotted octet notation,
the returned value is equivalent to INADDR_NONE. The passed string is
not valid when a portion of "a.b.c.d" is missing or when one of the
four numbers encoded in the string lies outside the range of 0 and 255.

#### See also
SocketGetHostByAddr()
 

SocketInetNtoA()
 

SocketNtoH()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketInetNtoA()
Converts a numeric internet address in network byte order to a dotted octet string.

```
SocketInetNtoA( <nIPAddr> ) --> cIPAddr|NIL
```

#### Parameters

**<nIPAddr>
**

This is a numeric internet address in network byte order.

#### Return
The function returns a character string containing the internet address
in dottet octet notation ("111.112.113.114"), or NIL in case of an error.

#### See also
SocketInetAddr()
 

SocketNtoH()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketListen()
Establishes a socket to listen for an incoming connection.

```
SocketListen( <nServerSocket>, ;
              [<nBackLog>]   , ;
              [@<nError>]      ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor previously created with SocketNew()
or SocketCreate().

**<nBackLog>
**

*<nBackLog>* specifies the maximum number of outstanding connections
which may be queued awaiting acceptance by the server process. The
default value is 5.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) when the socket entered the listening state,
otherwise .F. (false) is returned.

#### Description
This function is used on the server side of a communication channel. It
turns a socket into listening mode so that it can accept incoming
communication requests from client stations. The function SocketAccept()
must then be called by the server process to respond to SocketConnect()
calls ocurring in client processes. SocketConnect() puts a connection
request into the queue on the server side where is is retrieved from with
SocketAccept().

#### See also
SocketAccept()
 

SocketConnect()
 

SocketCreate()
 

SocketNew()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketNegotiateSSL()
Upgrade a socket connection to an SSL connection.

```
SocketNegotiateSSL( <nSocket> ) --> lSuccess
```

#### Parameters

**<nSocket>
**

A numeric socket descriptor identifying a connected socket.

#### Return
The logical value true (.T.) when the SSL negotiation is successful,
otherwise false (.F.) is returned.

#### Description
The function *SocketNegotiateSSL()* is used for negotiating the Secure Socket
Layer (SSL) protocol for the connection represented by a specified socket 
descriptor. *SocketNegotiateSSL()* needs to be called right after the TCP/IP
connection is established as follows:

- Server: Right after accepting a client connection via SocketAccept()

- Client: Right after connecting to the server via SocketConnect()

Note that *<nSocket>* needs to be a TCP stream socket. SSL connections for UDP
datagram sockets are not supported.

**Note:** Prior to calling *SocketNegotiateSSL()*, a SSL certificate must be selected for the 
current thread via CertificateSelect() .

#### See also
SocketConnect()
 

SocketCreate()
 

SocketNew()
 

CertificateSelect()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketNew()
Creates a new, unbound socket.

```
SocketNew( [<nAddressFamily>], ;
           [<nSocketType>]   , ;
           [<nProtocol>]     , ;
           [@<nError>]         ) --> nSocket
```

#### Parameters

**<nAddressFamily>
**

This parameter specifies the adress family to which the socket belongs to.
Windows only supports the #define constant AF_INET as value, which is
the default.

**<nSocketType>
**

Constants from the file SOCKET.CH must be used for this parameter:

| Type of socket to create |  |
|---|---|
| Constant | Description |
| *) default |  |
| SOCK_STREAM *) | TCP stream socket |
| SOCK_DGRAM | UDP datagram socket |

**<nProtocol>
**

Optionally, the protocol to be used for communication can be specified
with this parameter. Most Windows sockets applications, however, will
use the value 0 for this parameter. Other values can be obtained with
the SocketGetProtoBy..() functions.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns a new socket descriptor on success, or the value of
INVALID_SOCKET on error.

#### Description
The function allocates resources for a new, unbound socket of a
given type and prepares it for the specified protocol. If a
protocol is not defined, the default for the specified socket type
is used. When the socket is created for connection-oriented communication
(i.e. SOCK_STREAM), it must be in connected state before any data can
be transferred on it with SocketSend() or SocketRecv(). A connection to
another socket is created with SocketConnect(). The connection must be
interrupted with SocketClose() when the communication is complete.

#### See also
SocketClose()
 

SocketConnect()
 

SocketCreate()
 

SocketRecv()
 

SocketSend()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketNToH()
Converts a numeric value from TCP/IP network order to host byte order.

```
SocketNToH( <nNetworkValue> ) --> nHostValue
```

#### Parameters

**<nNetwork>
**

Numeric value in network byte order to convert to host byte order.

#### Return
The function returns a numeric value in host byte order. If the
parameter was already in host byte order, an unchanged value is returned.

#### See also
SocketGetHostByName()
 

SocketGetProtoByName()
 

SocketGetServByName()
 

SocketInetNToA()
 

SocketHtoN()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketOpen()
Creates a bound socket and connects it to a remote process.

```
SocketOpen( [<nSocketType>] , ;
            <cRemoteAddress>, ;
            <nPort>         , ;
            [@<nError>]       ) --> nSocket
```

#### Parameters

**<nSocketType>
**

Constants from the file SOCKET.CH must be used for this parameter:

| Type of socket to create |  |
|---|---|
| Constant | Description |
| *) default |  |
| SOCK_STREAM *) | TCP stream socket |
| SOCK_DGRAM | UDP datagram socket |

**<cRemoteAddress>
**

The remote address is specified with a character string containing
the DNS name of the remote station or its IP address in dotted octet
notation.

**<nPort>
**

This is the numeric port number on the local computer to bind the socket
to.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
On success the function returns the numeric socket value, otherwise a
numeric 0 is returned.

#### Description
SocketOpen() is called on the client side of a communication channel.
The function creates a new socket, binds it to the specified address and
port, and establishes a connection to a remote process. This is equivalent
to calling the functions SocketNew() and SocketConnect(). When the
connection is successful, data can be sent or received via this socket.

#### See also
SocketConnect()
 

SocketCreate()
 

SocketNew()
 

SocketSend()
 

SocketRecv()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketPutMessage()
Sends a message to a remote socket.

```
SocketPutMessage( <nSocket>  , ;
                  <nCommand> , ;
                  [<cMessage>] ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket of type SOCK_STREAM.
Datagram sockets and sockets in non-blocking mode cannot be used with this
function.

**<nCommand>
**

A user-defined integer value must be passed for this parameter.

**<cMessage>
**

This is a character string representing the payload data of the message.

#### Return
The function returns .T. (true) if the message is sent successfully, otherwise
.F. (false) is returned.

#### Description
SocketPutMessage() is a "high-level" socket function that is used
in conjunction with SocketGetMessage(). Both functions process a combination
of a numeric value *<nCommand>* and a message string *<cMessage>*
which represents the payload data of a message. The *<nCommand>* parameter
is used to identify the type of the sent message, or to call an
appropriate function in the remote process which analyzes the message data.
The value of *<nCommand>* is user-defined.

**Note:** Do not mix SocketPutMessage()/SocketGetMessage() calls with
SocketSend()/SocketRecv().

#### See also
SocketGetMessage()
 

SocketRecv()
 

SocketSend()
 

SocketSetBlockingMode()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketRecv()
Receives data from a connected socket.

```
SocketRecv( <nSocket>  , ;
            @<cBuffer> , ;
            [<nLength>], ;
            [<nFlag>]  , ;
            [@<nError>]  ) --> nBytesRead
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a connected socket.

**<cBuffer>
**

A character string serving as buffer for the incoming data must be
passed by reference.

**<nLength>
**

Optionally, the number of bytes to read can be specified. This
parameter defaults to *Len(<cBuffer>)*.

**<nFlag>
**

#define constants from the file SOCKET.CH are used for this parameter. It
specifies the way in which the call is made.

| Constants for data retrieval |  |
|---|---|
| Constant | Description |
| *) default |  |
| MSG_NORMAL *) | Copy incoming data to <cBuffer> and remove copied data from the input queue. |
| MSG_PEEK | Copy incoming data to <cBuffer> and leave the data in the input queue. |
| MSG_OOB | Process out-of-band data. |

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
Returns the number of bytes read from the input queue or 0 in case of
a failure.

#### Description
This function receives data on a connected datagram or stream socket and
copies it into a buffer that must be passed by reference. The number of
bytes read from the input queue is returned. If no data is available,
the function blocks waiting for a message to arrive, unless the socket
is in nonblocking mode. When a datagram is received that is too long to
fit into the buffer, excess data is discarded.

#### See also
SocketAccept()
 

SocketCatMark()
 

SocketRecvFrom()
 

SocketRecvStr()
 

SocketSelect()
 

SocketSend()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketRecvFrom()
Receives a datagram and stores the sender's address.

```
SocketRecvFrom( <nSocket>     , ;
                @<cBuffer>    , ;
                [<nLength>]   , ;
                [<nFlag>]     , ;
                [@<aFromAddr>], ;
                [@<nError>]     ) --> nBytesWritten
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a bound but unconnected
socket.

**<cBuffer>
**

A character string serving as buffer for the incoming data must be
passed by reference.

**<nLength>
**

Optionally, the number of bytes to read can be specified. This
parameter defaults to *Len(<cBuffer>)*.

**<nFlag>
**

#define constants from the file SOCKET.CH are used for this parameter. It
specifies the way in which the call is made.

| Constants for data retrieval |  |
|---|---|
| Constant | Description |
| *) default |  |
| MSG_NORMAL *) | Copy incoming data to <cBuffer> and remove copied data from the input queue. |
| MSG_PEEK | Copy incoming data to <cBuffer> and leave the data in the input queue. |
| MSG_OOB | Process out-of-band data. |

**<aFromAddr>
**

If passed by reference, an array containing IP address information of the
sender of the datagram is assigned to *<aFromAddr>*. The following #define
constants are available in the file SOCKET.CH to access the individual
array elements:

| Constants for the IP address array |  |
|---|---|
| Constant | Description |
| IPADDR_ADDR | Numeric IP address in network byte order. |
| IPADDR_FAMILY | Address family (Windows sockets support only AF_INET). |
| IPADDR_PORT | Number of port the socket is associated with. |

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
Returns the number of bytes read from the input queue or 0 in case of
a failure.

#### Description
This function is typically used to receive datagrams on unconnected
sockets. However, the function can be called on any datagram socket,
be it connected or unconnected. SocketRecvFrom() copies incoming data
into a buffer and may be used to obtain a datagram sender's address
data. The number of bytes read from the input queue is returned. When
a datagram is received that is too long to fit into the buffer, excess
data is discarded. If no datagram is available, the function blocks
waiting for a message to arrive, unless the socket is in nonblocking mode.

#### See also
SocketRecv()
 

SocketRecvStr()
 

SocketSelect()
 

SocketSend()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketRecvStr()
Reads data from a connected socket.

```
SocketRecvStr( <nSocket> , ;
               <nLength> , ;
               [@<nError>] ) --> cData
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a connected socket.

**<nLength>
**

The number of bytes to read must be specified with this parameter.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns a character string containing the received data.
A null string ("") is returned on error.

#### Description
The function reads *<nLength>* bytes from a connected socket, removes
them from the input queue and returns the data as a character string. If
less than *<nLength>* bytes are available, the function blocks waiting
for the remainding bytes to arrive, unless the socket is in nonblocking
mode.

#### See also
SocketRecv()
 

SocketRecvFrom()
 

SocketSelect()
 

SocketSend()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketSelect()
Determines the status of one or more sockets and waits, if necessary.

```
SocketSelect( [<nReadFD>]  , ;
              [<nWriteFD>] , ;
              [<nExceptFD>], ;
              [<aTimeOut>] , ;
              [@<nError>]    ) --> nNumberOfSockets
```

#### Parameters

**<nReadFD>
**

Numeric handle of a descriptor set of sockets to be checked for readability.

**<nWriteFD>
**

Numeric handle of a descriptor set of sockets to be checked for writability.

**<nExceptFD>
**

Numeric handle of a descriptor set of sockets to be checked for exceptions.

**<aTimeOut> := { nSeconds, nMicroSeconds }
**

The maximum time for the function to wait can be specified as an array
with two elements. The first element is an integer number specifying the
seconds, and the second element specifies a timeout period in microseconds.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns the total number of sockets that are ready and
contained in the descriptor sets, or zero if the time limit expired.
When an error occurs, a value of SOCKET_ERROR is returned.

#### Description
This function monitors activity on groups of sockets to see if any
sockets are ready for reading or writing, or if exceptional messages are
pending (out-of-band data). Sockets are grouped by descriptor sets
whose handles must be provided as parameters.

The parameter *<nReadFD>* identifies those sockets of the descriptor
set which are to be checked for readability. Readability is given
under the following conditions:

1. When a socket is listening to incoming connections and a connection is
pending, SocketAccept() will complete without blocking.

2. If data is available for reading (includes OOB data if SO_OOBINLINE is
enabled), the functions SocketRecv...() are guaranteed not to block.

3. Connection has been closed, reset or terminated. In this case SocketRecv()
will not block, but no data will be read.

The parameter *<nWriteFD>* identifies the sockets to be checked
for writability.

1. If a nonblocking socket is connecting, writability
means that SocketConnect() successfully completed.

2. If the socket is not in the process of connecting, writability means
that the functions SocketSend...() can be called successfully.

The presence of out-of-band data or any exceptional error conditions
is checked for the sockets identified by *<nExceptFD>*. This
applies to:

1. SocketConnect() failed.

2. Out-of-band data is available for reading (only if SO_OOBINLINE is
disabled).

#### See also
SocketFDSetNew()
 

SocketRecv()
 

SocketSend()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketSend()
Sends data to a connected socket.

```
SocketSend( <nSocket>  , ;
            <cBuffer>  , ;
            [<nLength>], ;
            [<nFlag>]  , ;
            [@<nError>]  ) --> nBytesWritten
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a connected socket.

**<cBuffer>
**

This is a character string holding the data to send.

**<nLength>
**

Optionally, the number of bytes to send can be specified. This
parameter defaults to *Len(<cBuffer>)*.

**<nFlag>
**

#define constants from the file SOCKET.CH are used for this parameter. It
specifies the way in which the call is made.

| Constants for sending data. |  |
|---|---|
| Constant | Description |
| *) default |  |
| MSG_NORMAL *) | Sends regular data |
| MSG_DONTROUTE | Specifies that the data should not be subject to routing. |
| MSG_OOB | Sends out-of-band data (SOCK_STREAM only) |

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns the number of bytes written to socket, or 0 in case
of an error.

#### Description
SocketSend() is used on connected datagram or stream sockets to write
outgoing data on a socket. For datagram sockets, care must be taken not
to exceed the maximum IP packet size of the underlying subnets. Excess
data will be discarded.

#### See also
SocketConnect()
 

SocketCatMark()
 

SocketRecvFrom()
 

SocketRecvStr()
 

SocketSelect()
 

SocketSendTo()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketSendTo()
Sends data to a specific destination.

```
SocketSendTo( <nSocket>  , ;
              <cBuffer>  , ;
              [<nLength>], ;
              [<nFlag>]  , ;
              [<aToAddr>], ;
              [@<nError>]  ) --> nBytesWritten
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<cBuffer>
**

This is a character string holding the data to send.

**<nLength>
**

Optionally, the number of bytes to send can be specified. This
parameter defaults to *Len(<cBuffer>)*.

**<nFlag>
**

#define constants from the file SOCKET.CH are used for this parameter. It
specifies the way in which the call is made.

| Constants for sending data. |  |
|---|---|
| Constant | Description |
| *) default |  |
| MSG_NORMAL *) | Sends regular data |
| MSG_DONTROUTE | Specifies that the data should not be subject to routing. |
| MSG_OOB | Sends out-of-band data (SOCK_STREAM only) |

**<aToAddr>
**

Optionally, an array containing IP address information of the
recipient of the data can be specified. This array can be retrieved
via SocketGetPeerName(), or the array assigned to the reference parameter
*<aFromAddr>* of the function SocketRecvFrom() can be used to respond
to a sender of a message.

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns the number of bytes written to socket.

#### Description
This function is typically used to send datagrams on unconnected
sockets to a recipient. However, the function can be called on any
datagram socket, be it connected or unconnected. If the socket is
unbound, unique values are assigned to the local association by the
operating system, and the socket is then marked as bound. Note that
the successful completion of a SocketSendTo() does not indicate that
the data was successfully delivered.

To send to a broadcast address, an application must have called
SocketSetOption() with SO_BROADCAST enabled. Otherwise, SocketSendTo()
will fail on broadcast messages.

#### See also
SocketGetPeerName()
 

SocketRecvFrom()
 

SocketSelect()
 

SocketSend()
 

SocketSetOption()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketSetBlockingMode()
Enables or disables the blocking mode.

```
SocketSetBlockingMode( <nSocket>, ;
                       <lOnOff>   ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<lOnOff>
**

The value .T. (true) enables blocking mode and .F. (false) disables it.

#### Return
The function returns .T. (true) if the blocking mode is set successfully,
otherwise .F. is returned.

#### Description
When blocking mode is enabled, which is the default when a socket is
created, the process executing SocketAccept() or sending/receiving
data waits until the operation is complete.

#### See also
SocketAccept()
 

SocketRecv()
 

SocketGetOption()
 

SocketSetOption()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketSetOption()
Sets a socket option.

```
SocketSetOption( <nSocket>, ;
                 <nOption>, ;
                 <xValue>   ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<nOption>
**

The socket option for which to set a new value is identified with
a #define constant from SOCKET.CH:

| Constants for socket options |  |
|---|---|
| Constant | Option |
| SO_BROADCAST | Allow transmission of broadcast messages on the socket. |
| SO_DEBUG | Record debugging information. |
| SO_DONTLINGER | Do not block close waiting for unsent data to be sent. |
| SO_DONTROUTE | Do not route: send directly to interface. |
| SO_KEEPALIVE | Send keepalives. |
| SO_LINGER | Linger on close if unsent data is present. |
| SO_OOBINLINE | Receive out-of-band data in the normal data stream. |
| SO_RCVBUF | Specify buffer size for receives. |
| SO_REUSEADDR | Allow the socket to be bound to an address which is already in use. |
| SO_SNDBUF | Specify buffer size for sends. |

**<xValue>
**

This parameter holds the new value for the socket option specified with
*<nOption>*.

| Values for socket options |  |
|---|---|
| <nOption> | Value assigned to <xValue> |
| SO_BROADCAST | Logical value to enable/disable broadcast messages. |
| SO_DEBUG | Logical value to set debug info recording on or off. |
| SO_DONTLINGER | Logical value to enable/disable wait for unsent messages. |
| SO_KEEPALIVE | Logical value to enable/diable sending of keepalives |
| SO_LINGER | Array of linger parameters: { lOnOff, nTimeout } |
| SO_OOBINLINE | Logical value to enable/disable inline OOB data. |
| SO_RCVBUF | Numeric buffer size for receives. |
| SO_REUSEADDR | Logical value to enable/disable address reusage. |
| SO_SNDBUF | Numeric Buffer size for sends. |

#### Return
The function returns .T. (true) when the value of the specified option
is successfully set, otherwise .F. (false) is returned.

#### Description
SocketSetOption() sets the current value for a socket option associated
with a socket of any type, in any state.

#### See also
SocketGetOption()
 

SocketSetBlockingMode()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## SocketShutdown()
Disables data transfer on a socket.

```
SocketShutdown( <nSocket>  , ;
                <nHow>     , ;
                [@<nError>]  ) --> lSuccess
```

#### Parameters

**<nSocket>
**

This is a numeric socket descriptor identifying a socket.

**<nHow>
**

#define constants from the file SOCKET.CH are used for this parameter. It
specifies the operation that is disabled on the socket.

| Constants for shut down operations |  |
|---|---|
| Constant | Description |
| SD_RECEIVE | Disables receives |
| SD_SEND | Disables sends |
| SD_BOTH | Disables any data transfer |

**<nError>
**

If this parameter is passed by reference to the function, it gets assigned
a numeric error code when the function fails. #define constants beginning
with WSAE are available in the file SOCKET.CH to identify an error
condition.

#### Return
The function returns .T. (true) when the shut down operation is successful,
otherwise .F. (false) is returned.

#### Description
SocketShutdown() is used on all types of sockets to disable transmission
of incoming or outgoing data, or both. Note that SocketShutdown() does not
close the socket. Call function SocketClose() to close a socket.

#### See also
SocketAccept()
 

SocketClose()
 

SocketOpen()

#### File info

**Include file**

socket.ch

**Static library**

xpprt1.lib

**Dynamic library**

xpprt1.dll

---

## E-Mail exchange (POP3/SMTP)
Usefull classes for managing E-Mail exchange.

---

## MailAddress()
Class function of the MailAddress class.

#### Return
The function returns the class object of the MailAddress class.

#### Description
Instances of the MailAddress class take care of the various formatting
rules for e-mail addresses. For example, all following addresses are
valid e-mail addresses of the same person:

```
John Doe <jd@mail.com>
"John Doe" <jd@mail.com>
jd@mail.com (The good guy)
JD@mail.com
```
Therefore, the definition of sender and recipient addresses of an e-mail
is done using MailAddress objects.

#### Class methods [Top]
|  | Creates an instance of the MailAddress class. |
|---|---|

#### Instance methods [Top]
|  | Retrieves the e-mail address as character string. |
|---|---|

#### Defining sender and recipient of an e-mail [Top]
```
// The example is a code snippet that demonstrates the
// context where MailAddress objects are used. See the
// MIMEMessage() class for a comprehensive example.

   oMail      := MIMEMessage():new()
   oSender    := MailAddress():new( "John <jd@mail.com>", .T. )
   oRecipient := MailAddress():new( "JaneDoe@shop.com ( lovely wive )" )

   oMail:setFrom( oSender )
   oMail:addRecipient( oRecipient )

   ? oSender:getString()       ->     "jd@mail.com"
   ? oRecipient:getString()    ->     "JaneDoe@shop.com ( lovely wive )"

```

#### See also
MIMEMessage()

#### File info

**Static library**

AsiNet10.lib

**Dynamic library**

AsiNet10.dll

---

## MailAddress:getString()
Retrieves the e-mail address as character string.

```
:getString() --> cEMailAddress
```

#### Return
The method returns the charcater string containing the e-mail address.

#### Description
Get the string of the MailAddress object. If .T. has been passed as second parameter
of the init() method, then a parsed string will be returned.

---

## MailAddress:new()
Creates an instance of the MailAddress class.

```
:new( <cEMailAddr>, [<lConvert>] ) --> oMailAddress
```

#### Parameters

**<cEMailAddr>
**

*<cEMailAddr>* is a character string containing an e-mail address.

**lConvert [<lConvert>]
**

*<lConvert>* is a logical indicating in which form ::getString() will return
the e-mail address. Please keep in mind that ::getString() is called implicit
from the MIMEMessage object, when a e-mail is sent to the smtp server.

#### Return
Returns new instance of class MailAddress.

---

## MIMEContent()
Class function of the MIMEContent class.

#### Subclass
MIMEMessage()

#### Return
Returns the class object of the MIMEContent class.

#### Description
The MIMEContent class provides services for inspecting the contents of an
e-mail when it is retrieved from a POP3 server via a POP3Client object.
Therefore, MIMEContent objects are usually not created via the *:new()*
method but are retrieved from a MIMEMessage object that represents
the retrieved e-mail message. The general programming pattern for this
is as follows:

```
oMIMEMessage := oPOP3Client:getMessage( nIndex )
aContent     := oMIMEMessage:getContent()

FOR i:=1 TO Len( aContent )
   oContent := aContent[i]

   <examine data of oContent>
NEXT
```
The contents of a simple e-mail message contain simply the character
string of the e-mail body, plus the content-type and the
content-transfer-encoding used to encode the text. However, an e-mail
may be comprised of multiple parts containing not only the text but also
file attachments, for example. An e-mail is then transferred as a multi-part
message, and each part may also contain multi-part content. Therefore,
the contents of an e-mail message is always returned as an array of
MIMEContent objects which must be inspected individually in order to
obtain all parts of an e-mail message.

In case of multi-part messages, a content can be one of three types.
If it contains binary information to be attached to the e-mail,
then the contents is usually added as mixed type. An example for
a binary attachment is an image or a file.

If the content type of an e-mail is "text/html", the html part may 
reference images that can be added as a related content type.

In case the content of an e-mail is of type "text/html", a content of
type "text/plain" can be added as alternative content. This way, the
mail can also be read by e-mail readers that cannot display html pages.

#### Instance variable [Top]
|  | Unique character string |
|---|---|

#### Class methods [Top]
|  | Create a MIMEContent object from a binary character string. |
|---|---|
|  | Create a MIMEContent object from an ASCII character string. |
|  | Create a MIMEContent object from a file. |

#### Methods for composing multipart content [Top]
|  | Attach MIMEContent object as alternative content |
|---|---|
|  | Attach MIMEContent object as mixed content |
|  | Attach MIMEContent object as related content |

#### Methods for examining e-mail contents [Top]
|  | Retrieves the contents of a single part when it has multi-part content. |
|---|---|
|  | Retrieves the content transfer encoding of a single part. |
|  | Retrieves the content type of a single part. |
|  | Retrieves the original file name of a single part. |
|  | Retrieves the message body of a single part. |
|  | Tests whether the message in a single part is converted automatically. |
|  | Determines if a single part is comprised of multiple content parts. |
|  | Specifies the charset of a single part. |

#### Examining multi-part messages [Top]
```
// This example demonstrates how to program a recursive
// routine for inspecting multi-part e-mails.

   #include "asinet.ch"

   #define CRLF  Chr(13)+Chr(10)

   #pragma library("ASINET10.LIB")

   //
   //
   // Usage: <cPopServer>  Your mailserver ( "example.domain.de" )
   //        <cUsername>   Username for authentification
   //        <cPasswor>    Password for authentification
   //
   PROCEDURE main( cPopServer, cUsername, cPassword )
      LOCAL oPop3, nCount, i, oMail, aContent

      // Check Parameter
      IF PCount() < 3
        ? "Error: Parameter missing"
        ? "Usage:", AppName(), "popserver username password"
        WAIT
        QUIT
      ENDIF

      //
      // Create connection to the Pop server
      //
      oPop3 := POP3Client():new( cPopServer, NIL    , ;
                                 cUsername,  cPassword , ;
                                 LogWriter():new(), 2   )
      IF .NOT. oPOP3:connect()
         ? "Unable to establish connection to:", cPopServer
         QUIT
      ENDIF

      //
      // Iterate all messages and dump the contents
      //

      nCount := oPOP3:getNumberOfNewMessages()
      FOR i:=1 TO nCount
         // Obtain MIMEMessage object for e-mail
         oMail := oPOP3:getMessage( i )
         aContent := oMail:getContent()
         GetAllContent( aContent )
      NEXT

   RETURN

   //
   // Printout: content-type
   //           content-transfer-encoding
   //           filename if any
   //           message body
   //
   // In case  the MIMEContent is a file attachment
   // then write the file to drive
   //
   PROCEDURE GetAllContent( aContent )
      LOCAL oContent, i, nLen, nHandle
      LOCAL cType, cEncoding, cFilename, cBody

      nLen := Len( aContent )

      FOR i:=1 TO nLen
         oContent := aContent[i]

         // In case the content is a multipart message the
         // content contains an array of other MIMEContent
         // objects. So call this function recursive
         IF oContent:isMultiPart()
            GetAllContent( oContent:getContent() )
            LOOP
         ENDIF

         //
         // Printout parts of the message
         //

         cType     := oContent:getContentType()
         cEncoding := oContent:getContentTransferEncoding()
         cFilename := oContent:getFileName()
         cBody     := oContent:getMessage()

         ? "Content-Type:", cType
         ? "Content-Transfer-Encoding:", cEncoding

         IF .NOT. Empty( cFilename )
            ? "Attached file:", cFilename

            // Create local copy of file
            nHandle := FCreate( cFilename )
            FWrite( nHandle, cBody )
            Fclose( nHandle )
         ENDIF

         // parts of type text/xxx can be viewed directly
         IF "text/" $ Lower( cType )
            ? "Content:", cBody
         ENDIF

         ? "End-Part"
      NEXT
   RETURN

   //
   // User-defined CLASS FOR log-data processing
   //
   CLASS LogWriter
      EXPORTED:
      INLINE METHOD write( cLogData )
         ? cLogData
      RETURN
   ENDCLASS
```

#### See also
MIMEMessage()
 

POP3Client()

#### File info

**Static library**

asinet10.lib

**Dynamic library**

asinet10.dll

---

## MIMEContent:attachAlternative()
Attach MIMEContent object as alternative content

```
:attachAlternative( <oMIMEContent> ) --> lSuccess
```

#### Parameters

**<oMIMEContent>
**

*<oMIMEContent>* is an object of the class MIMEContent
or an object of a class that is derived from MIMEContent.

#### Return
The method :attachAlternative() returns .T. (true), if the object that
is passed as a parameter was successfully attached. In case of an error, 
.F. (false) is returned.

#### Description
In order to attach an object of class MIMEContent to another object
of the same class, :attachAlternative() can be used. Calling this
method automatically transforms a single-part content to a
multi-part content, if required.

With :attachAlternative(), it is possible to compose e-mails with
alternative content. When sending html e-mails, for example, a
text version of the html content can be attached using this method. Thus,
the e-mail can also be viewed by clients that cannot display
html pages. Please refer to the sample section of the
MIMEMessage
class function for an example.

---

## MIMEContent:attachMixed()
Attach MIMEContent object as mixed content

```
:attachMixed( <oMIMEContent> ) --> lSuccess
```

#### Parameters

**<oMIMEContent>
**

*<oMIMEContent>* is an object of the class MIMEContent
or an object of a class that is derived from MIMEContent.

#### Return
The method :attachMixed() returns .T. (true) if the object that
is passed as a parameter was successfully attached. In case of
an error, .F. (false) is returned.

#### Description
In order to attach an object of class MIMEContent to another object
of the same class, :attachMixed() can be used. Calling this
method automatically transforms a single-part content to a
multi-part content, if required.

With :attachMixed(), it is possible to compose multi-part messages
with mixed content. Ordinary e-mails with file attachments are
a good example for this type of message.

For an example on how to use :attachMixed(), please refer to the
:encodeBase64() sample code.

---

## MIMEContent:attachRelated()
Attach MIMEContent object as related content

```
:attachRelated( <oMIMEContent> [,<cID>] ) --> lSuccess
```

#### Parameters

**<oMIMEContent>
**

*<oMIMEContent>* is an object of the class MIMEContent
or an object of a class that is derived from MIMEContent.

**<cID>
**

*<cID>* is a character string specifying the identifier via which
the content is referenced.

#### Return
The method :attachRelated() returns .T. (true) if the object that
is passed as a parameter was successfully attached. In case of an
error, .F. (false) is returned.

#### Description
In order to attach an object of class MIMEContent to another object
of the same class, :attachRelated() can be used. Calling this
method automatically transforms a single-part content to a
multi-part content, if required.

With :attachRelated(), it is possible to compose multi-part messages
with related content. In order to compose html mails with embedded images,
the image data must be attached as related content. Please refer to the 
sample section of the MIMEMessage
class function for an example.

In case an identifier is passed in parameter *<cID>*, an additional
name/value-pair is added as new header field to the MimeContent
object. The name is set to *"Content-ID"*, and the value is the
cID passed. The content is referenced with this identifier.

---

## MIMEContent:createFromFile()
Create a MIMEContent object from a file.

```
:createFromFile( <cFileName> ) --> oMIMEContent | NIL
```

#### Parameters

**<cFileName>
**

*<cFileName>* specifies the name of the file that is used to
create an object of the class MIMEContent.

#### Return
The class method :createFromFile() creates and returns an instance of
the class MIMEContent. If an error occurs, NIL is returned. This may occur
when the file cannot be loaded.

#### Description
The class method :createFromFile can be used to create an object of
the class MIMEContent. The object returned by this method contains
the content of the file that is passed in parameter *<cFileName>*.

When *<cFileName>* is read from disk, its contents will be automatically
encoded either as quoted-printable or base64, depending on the filename 
suffix.

If more control over how the content is encoded is needed, one of the methods
:encodeBase64 or
:encodeQuotedPrintable
can be used.

In the MIMEMessage sample section, an example
can be found where these methods are used to create a html e-mail.

---

## MIMEContent:encodeBase64()
Create a MIMEContent object from a binary character string.

```
:encodeBase64( <cContent>, <cContentType> ) --> oMIMEContent
```

#### Parameters

**<cContent>
**

*<cContent>* is a character string from which the MIMEContent
object will be created.

**<cContentType>
**

*<cContentType>* is a character string specifying the content-type
of the MIMEContent object.

#### Return
The class method :encodeBase64() returns an instance of the
class MIMEContent.

#### Description
The class method :encodeBase64() can be used to create an object of the
class MIMEContent. Hereby, the content is passed as the first parameter 
and will be automatically base64-encoded.

The content-type that is passed as the second parameter can be used
to specify the type of contents. After sending the content via
e-mail for example, this information can be used to determine 
by which application the content can be displayed.

A common usage pattern for method :encodeBase64() is to overload 
MIMEMessage in order to attach all files base64-encoded:

```
   #include "fileio.ch"
   #include "asinet.ch"

   // Implement overloaded MimeMessage class
   CLASS MyMIMEMessage FROM MIMEMessage
     EXPORTED
       METHOD attachFile
   ENDCLASS

   //
   // Overload method :attachFile().
   // This implementation always encodes using base64.
   // Alos, this method accepts the encoding-type.
   //
   METHOD MyMIMEMessage:attachFile( cFileName, cType )
     LOCAL nH, nBytes, nLen, cBuffer

     // Read the file if possible
     IF ! FILE( cFileName )
        RETURN .F.
     ENDIF

     // Load the file
     nH := FOpen( cFileName )
     IF 0 != FError()
       RETURN .F.
     ENDIF

     // Request buffer of required size
     nBytes := FSize( nH )
     cBuffer := Space( nBytes )

     // Read the file
     nLen := FRead( nH, @cBuffer, nBytes )

     // Close File
     FClose( nH )

     IF nLen != nBytes
       RETURN .F.
     ENDIF

     // Attach buffer contents mixed
     ::MIMEContent:attachMixed( MIMEContent():encodeBase64( cBuffer, ;
                                                            cType ) )
   RETURN .T.

   //
   // Usage of class derived from MIMEMessage
   //
   PROCEDUR main()
     LOCAL oMime

     oMime := MyMIMEMessage():new()
     oMime:setMessage( "Hallo" )

     // attach file with own method that encodes solely base64
     oMime:attachFile( "project.xpj", "text/plain" )
   RETURN

```

---

## MIMEContent:encodeQuotedPrintable()
Create a MIMEContent object from an ASCII character string.

```
:encodeQuotedPrintable( <cContent>, <cContentType> ) --> oMIMEContent
```

#### Parameters

**<cContent>
**

*<cContent>* is a character string from which the MIMEContent
object will be created.

**<cContentType>
**

*<cContentType>* is a character string specifying the content-type
of the MIMEContent object.

#### Return
The class method :encodeQuotedPrintable() returns an instance of the
class MIMEContent.

#### Description
The class method :encodeQuotedPrintable() can be used to create an object
of the class MIMEContent. Hereby, the content is passed as the first parameter
and will be automatically encoded as quoted-printable. For an example, please
refere to the html e-mail sample of the
MIMEMessage class documentation.

The content-type that is passed as the second parameter can be used
to specify the type of contents. After sending the content via
e-mail, for example, this information can be used to determine 
by which application the content can be displayed.

---

## MIMEContent:getContent()
Retrieves the contents of a single part when it has multi-part content.

```
:getContent() --> aContent
```

#### Return
The method returns an array containing MIMEContent objects when a single
part consists of multiple parts.

#### Description
This method must be called to retrieve multi-part content when
the *:isMultiPart()* method returns .T. (true). In all other cases,
the contents of a MIMEContent object is its message body which is retrieved
by the method *:getMessage()*.

---

## MIMEContent:getContentTransferEncoding()
Retrieves the content transfer encoding of a single part.

```
:getContentTransferEncoding() --> cContentTransferEncoding
```

#### Return
The method returns a character string describing the content transfer
encoding of a single part of an e-mail.

#### Description
E-mails are transferred encoded on the Internet. The name of the
encoding algorithm used for a single part of the e-mail can be retrieved
with this method.

---

## MIMEContent:getContentType()
Retrieves the content type of a single part.

```
:getContentType() --> cContentType
```

#### Return
The method returns a character string describing the content type
of a single part of an e-mail.

---

## MIMEContent:getFileName()
Retrieves the original file name of a single part.

```
:getFileName() --> cFileName | NIL
```

#### Return
The method returns a character string containing the original file name
of a single part of an e-mail, or NIL if there is no file name.

#### Description
When files are transferred as e-mail attachments, the original file names
can be retrieved with this method. The file contents are then obtained
from a MIMEContent object with its *:getMessage()* method. This way,
an attached file can be stored locally under its original file name.

---

## MIMEContent:getMessage()
Retrieves the message body of a single part.

```
:getMessage() --> cMessage
```

#### Return
The method returns the message body of a content part as character string.

#### Description
The message body of a content part can be plain text or binary information
originating from file attachments, for example. This can be determined
via the content type of a part. If the method *:getFileName*() returns
a file name, *:getMessage()* returns the contents of the attached file.

When returning text content, the returned character string is automatically 
converted to the character set used by the application (ANSI or OEM). This
automatic conversion is performed only if the content uses a compatible
charset.

| Automatic characterset conversion |  |
|---|---|
| Content charset | Return value |
| Charset corresponding to system locale, eg. "Windows-1252" | ANSI or OEM string depending on SET CHARSET setting |
| UTF-8 | ANSI or OEM string depending on SET CHARSET setting |
| ISO or other charset | Raw data/no conversion |

The method :isConverting can be used to check
if the content part uses a compatible charset and is converted by *:getMessage()*. 
To disable the automatic conversion, use the method 
:setCharset().

---

## MIMEContent:isConverting()
Tests whether the message in a single part is converted automatically.

```
:isConverting() --> lIsConverting
```

#### Return
The method returns .T. (true) when the message is automatically converted from and to the
application's charset.

#### Description
The method *:isConverting()* tests whether a message uses a compatible enconding.
This is the case when the charset is "utf-8" or if the charset matches the system locale.
With a compatible charset, the message content is converted automatically when accessing its
content via the methods :getMessage() and
MIMEMessage:setMessage(). If automatic conversion is 
disabled using the method :setCharset(), *:isConverting()*
returns .F. (false).

---

## MIMEContent:isMultiPart()
Determines if a single part is comprised of multiple content parts.

```
:isMultiPart() --> lIsMultipart
```

#### Return
The method returns .T. (true) when the content contains multiple content
parts, otherwise .F. (false) is returned.

#### Description
Each single part of a multi-part e-mail may contain again multiple parts.
If this is the case, the contents of an e-mail must be examined recursively
in order to obtain all information sent with the e-mail message.

---

## MIMEContent:setCharset()
Specifies the charset of a single part.

```
:setCharset( [<cCharset>} ) --> cOldCharset
```

#### Parameters

**<cCharset>
**

The optional character string *<cCharset>* specifies the charset of the content.
Typical charsets used in conjunction with MIME content are Windows or ISO charsets,
such as "Windows-1251", "ISO-8859-1" or "utf-8".

#### Return
The method returns the previous charset setting.

#### Description
This method can be used to specify the charset of the content of a message part. 
The charset has implications when setting or accessing the content using the
methods MimeMessage:setMessage() and
:getMessage(). Both methods 
perform automatic conversions from and to the character set used by the application
under specific conditions.

To disable these automatic conversions, pass an empty string ("") in the 
*<cCharset>* parameter. This must be done prior to assigning or accessing the content.

---

## MIMEContent:uniqueString
Unique character string
| Attribute: | EXPORTED \| READONLY |
|---|---|
| Data type: | Character (unique character string) |

#### Description
:uniqueString contains a unique character string guaranteed to be
unique at all times.

This instance variable can be useful for generating unique identifiers
for combining several MIMEContent objects to a related multi-part 
message. :uniqueString is also used internally for seperating the content 
of multipart messages.

For an example, please refer to the HTMLMAIL sample in the ASINET sample 
directory.

---

## MIMEMessage()
Class function of the MIMEMessage class

#### Superclass
MIMEContent()

#### Return
The function returns the class object of the MIMEMessage class.

#### Description
Instances of the MIMEMessage class encapsulate the complexities of the
Multipurpose Internet Mail Extensions, a specification for formatting
non-ASCII messages so that they can be sent over the Internet.
MIMEMessage objects are used to retrieve e-mail messages
in conjunction with a POP3Client() object, or to
send e-mails with a SMTPClient() object. This means
that MIMEMessage objects are of no use on their own, but help
a programmer to create and/or examine MIME e-mail messages
in a comfortable way.

A MIMEMessage object takes care of all elements of an e-mail,
that is, sender, recipients, headers, content and file attachments.
Therefore, a MIMEMessage object plays a central role for
sending/receiving e-mails with Xbase++ applications.

The MIMEMessage class does not feature specific interfaces for accessing every header
field which may be used in an e-mail message. However, the methods 
:getHeader()
and :addHeader() provide a generalized way
for reading and writing arbitrary header values, and can be used in cases where
no specific interface exists.

The following code snippet illustrates accessing the recipient of a message,
the recipient of a carbon copy ("Cc"), and the recipient of a blind copy ("Bcc")
of the same message:

```
oMimeMessage := MimeMessage():new()

oMimeMessage:addRecipient( MailAddress():new( "user1@mail.com" ) )
oMimeMessage:addHeader( "Cc", "user2@mail.com" )
oMimeMessage:addHeader( "Bcc", "user3@mail.com" )

? oMimeMessage:getHeader( "To" )
? oMimeMessage:getHeader( "Cc" )
? oMimeMessage:getHeader( "Bcc" )
```
The maintenance of different (mime) parts of an e-mail is the task of 
the subclass MIMEContent().

The class MailAddress() is used for stting the recipient with the method 
:addRecipient() and for determining the sender
with the method :getFrom().

#### Class methods [Top]
|  | Creates an instance of the MIMEMessage class. |
|---|---|
|  | Creates an instance of the MIMEMessage class from a string. |

#### Methods for retrieving e-mails [Top]
Methods in this group are mainly used to examine the contents of an
e-mail that is retrieved via oPOP3Client:getMessage(). This method
returns a MIMEMessage object containing the different parts of an
e-mail.

|  | Retrieves the contents of all header fields. |
|---|---|
|  | Extracts the contents. |
|  | Retrieves the content transfer encoding. |
|  | Retrieves the content type. |
|  | Retrieves the creation date. |
|  | Retrieves the "From:" header. |
|  | Retrieves the contents of a header field. |
|  | Retrieves the "Subject:" line. |

#### Methods for sending e-mails [Top]
Methods in this group are usually called when an e-mail message is assembled
in an Xbase++ application. The mail is then sent to a mail server via
a SMTPClient object and its *:send()* method.

|  | Adds a header field. |
|---|---|
|  | Adds a "To:" header. |
|  | Attaches a file. |
|  | Deletes a header field. |
|  | Deletes a recipient. |
|  | Sets the contents of all header fields. |
|  | Defines the content transfer encoding. |
|  | Defines the content type. |
|  | Configures the sending of Delivery Service Notification e-mails |
|  | Defines the "From:" header. |
|  | Assigns the text body. |
|  | Defines the "Subject:" header. |

#### Using a MIMEMessage object for sending an e-mail [Top]
```
// The example demonstrates how to assemble an e-mail
// and send it via an SMTPCLient object to the recipient

   #include "asinet.ch"

   #define CRLF  Chr(13)+Chr(10)

   //
   // Usage: <cEmailAdr>   Email address for both, the sender and recepient
   //        <cMailServer> Your mailserver ( "example.domain.de" )
   //        <cUsername>   In case your mailserver requires authentification
   //                      the username can be passed
   //        <cPasswor>    Password for authentification
   //
   PROCEDURE main( cEmailAdr, cMailServer, cUsername, cPassword )
      LOCAL oSmtp, oMail, oSender, cText, oRecipient

      // This will be the message text
      cText      := "Happy Birthday to Jane" + CRLF + CRLF
      cText      += "Cheers" + CRLF
      cText      += "  John" + CRLF

      // create the MIMEMessage, the sender and the
      // recipient object
      oMail      := MIMEMessage():new()
      oSender    := MailAddress():new( cEmailAdr )
      oRecipient := MailAddress():new( cEmailAdr )

      //
      // Assemble the e-mail
      //
      // Set contact information
      oMail:setFrom     ( oSender     )
      oMail:addRecipient( oRecipient  )
      oMail:addHeader   ( "Reply-To", cEmailAdr )

      // Set message contents
      oMail:setSubject  ( "Greetings" )
      oMail:setMessage  ( cText       )

      //
      // Connect to smtp server and send the mail
      //
      oSmtp := SMTPClient():new( cMailServer )
      IF oSmtp:connect( cUsername, cPassword )

         oSmtp:send( oMail )
         oSmtp:disconnect()
         ? "Message sent"
      ELSE
         ? "Unable to connect to mail server"
      ENDIF

   RETURN
```

#### Using a MIMEMessage object for sending an html e-mail [Top]
```
// The example demonstrates how to generate an e-mail from an html page.
// Hereby the MimeMessage object is created by using class methods
// from its baseclass MimeContent. Additionally a bitmap is added
// to the mail as related content.

   #include "asinet.ch"

   //
   // This sample demonstrates the creation of an html mail.
   //
   // Usage: <cEmailAdr>   Email address for both, the sender and recepient
   //        <cMailServer> Your mailserver ( "example.domain.de" )
   //        <cUsername>   In case your mailserver requires authentification
   //                      the username can be passed
   //        <cPasswor>    Password for authentification
   //
   PROCEDURE main( cEmailAdr, cMailServer, cUsername, cPassword )
       LOCAL oMe, oMail, oServer, oBitmapCont
       LOCAL cID

       //
       // For connecting to related content we need the same string
       // in the html content as link and as header info in the
       // related content
       //
       cID := MimeContent():new():uniqueString

       //
       // Parameter checking
       //
       IF PCount() < 2
          ? "Usage:"
          ? AppName(), "cEmailAdr cMailServer [cUsername] [cPassword]"
          WAIT
          QUIT
       ENDIF

       //
       // One MAILAddress object for sender and recepient
       //
       oMe := MAILAddress():new( cEmailAdr )

       //
       // Prepare MIMEMessage object.
       //
       // Create the MIMEMessage object QuotedPrintable encoded.
       // EncodeQuotedPrintable is a class method of MIMEContent.
       // The background image will be connected to the html page
       // by parameter cID
       //
       oMail := MIMEMessage():encodeQuotedPrintable( getHtml(cEmailAdr, cID), ;
                                                     "text/html" )

       oMail:setFrom( oMe )
       oMail:addRecipient( oMe )
       oMail:setSubject( "Asinet Html mail docu sample" )

       // Create the MIMEContent object containing the bitmap
       oBitmapCont := getBitmapCont()

       //
       // Attach the Content that contains the bitmap
       // Note that the same ID is required as in the html string.
       // (see function getBitmapCont() below)
       //
       IF ! Empty( oBitmapCont )
          oMail:attachRelated( oBitmapCont, cID )
       ENDIF

       //
       // Create SMTPClient. Then connect to Server and send message.
       //
       oServer := SMTPClient():new( cMailServer )
       IF ! oServer:connect( cUsername, cPassword )
          ? "Unable to connect to mail server"
          WAIT
          QUIT
       ENDIF

       oServer:send( oMail )
       oServer:disconnect()

       ? "Message sent!"
       ? "Check account", cEmailAdr, "for new mail"
       wait

   RETURN

   //
   // Helper method for creating a MimeContent object
   // from a bitmap
   //
   FUNCTION getBitmapCont()
      LOCAL cXppResource, oContent, nPos

      //
      // Extract bitmap resource path from environment
      // variable
      //
      cXppResource := Lower( GetEnv( "XppResource" ) )
      IF 0 == ( nPos := At( "resource", cXppResource ) )
         ? "XppResource Environment variable not set:"
         ? "  Background image can not be loaded"
         RETURN NIL
      ENDIF
      // len( "resource" ) + 1 == 7
      cXppResource := SubStr( cXppResource, 1, nPos + 7 )
      cXppResource += "\bitmap\keybd1.bmp"

      //
      // Create content from file
      //
      oContent := MimeContent():createFromFile( cXppResource )

   RETURN oContent

   //
   // Helper for returning a Html page
   //
   FUNCTION getHtml( cMail, cID )
      LOCAL cStr := ""
      cStr += '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN">'
      //
      // Here we use a link to the embedded picture
      //
      cStr += '<html>'
      cStr += '  <head></head>'
      cStr += '  <body background="cid:' + cID + '"'
      cStr += '    <h1>'
      cStr += '       Hallo from <br>'+cMail+'!'
      cStr += '    <h1>'
      cStr += '  </body>'
      cStr += '</html>'
   RETURN cStr
```

#### Using a MIMEMessage object for retrieving an e-mail [Top]
```
// The example outlines the steps required for retrieving
// an e-mail and examining its contents. The first mail
// stored in a mailbox is retrieved, header fields are displayed
// and file attachments are written to local files.

   #include "asinet.ch"

   PROCEDURE Main()
      LOCAL nHandle, i, cText, aContent
      LOCAL oPop3, oMail, oSender, oContent

      LOCAL cFile     := NIL
      LOCAL cServer   := "mail"
      LOCAL cUserName := "JohnDoe"
      LOCAL cPassword := "Lancelot"

      oPop3 := POP3Client():new( cServer  , NIL      , ;
                                 cUserName, cPassWord  )

      IF .NOT. oPOP3:connect()
         ? "Unable to establish connection to:", cServer
         WAIT
         QUIT
      ENDIF

      // receive the first message from the Pop server and
      // extract the sender and an array with all MIMEContent
      // objects
      oMail    := oPOP3:getMessage(1)
      oSender  := oMail:getFrom()
      aContent := oMail:getContent()

      ? "   From:", oSender:getString()
      ? "Subject:", oMail:getSubject()

      FOR i:=1 TO Len( aContent )
         oContent := aContent[i]

         IF oContent:isMultiPart()
            ? "Multi-part contents must be extracted recursively"
            LOOP
         ENDIF

         cText := oContent:getMessage()

         DO CASE
         CASE "text/" $ Lower( oContent:getContentType() )

            // This is printable content
            ? "Content:", cText

         CASE .NOT. Empty( cFile := oContent:getFileName() )

            // This is a file attachment
            nHandle := FCreate( cFile )
            FWrite( nHandle, cText, Len( cText ) )
            FClose( nHandle )
            ? "Attachment written to:", cFile

         ENDCASE
      NEXT

      // Remove the first message from the Pop server
      oPop3:deleteMessage(1)
      oPop3:disconnect()

      WAIT
   RETURN
```

---

## MIMEMessage:addHeader()
Adds a header field.

```
:addHeader( <cName>, <xValue> ) --> NIL
```

#### Parameters

**<cName>
**

This parameter is a character string describing the name of the header field
to add to the e-mail.

**<xValue>
**

This value is a character string of an object which is added to the header.
If this parameter is an object, it must have a method :getString()

#### Return
The return value is NIL.

#### Description
The method *:addHeader()* provides a generalized way for adding header
fields to an e-mail. It can be used for adding headers for which no 
specific add method exists in the MIMEMessage class. Examples for such headers
are the reply address, the carbon copy address or the blind copy address
fields:

```
oMimeMessage:addHeader( "Reply-To", "user1@mail.com" )
oMimeMessage:addHeader( "Cc"      , "user2@mail.com" )
oMimeMessage:addHeader( "Bcc"     , "user3@mail.com" )
```
**Note:** If *<cName>* is "From", "Date", "Subject", "Content-Type" or
"Content-Transfer-Encoding", the header field is added only if it doesn't
exist. Otherwise, the existing header value is replaced with the value
specified in *<xValue>*. This is because these header fields may be 
defined only once in an e-mail message.

---

## MIMEMessage:addRecipient()
Adds a "To:" header.

```
:addRecipient( <oMailAddress> ) --> lSuccess
```

#### Parameters

**<oMailAddress>
**

This parameter must receive a MailAddress object indicating a recipient
of the mail message.

#### Return
The method returns .T. (true) if the MailAddress object could be added and
.F. (false) otherwise.

#### Description
Recipients are defined in "To:" headers of an e-mail and can be added
to a MIMEMessage object using MailAddress objects. The latter manage
e-mail address strings. Multiple recipients of an e-mail are defined
by calling the *:addRecipient()* method multiple times, passing
different MailAddress objects to it.

---

## MIMEMessage:attachFile()
Attaches a file.

```
:attachFile( <cFileName> ) --> lSuccess
```

#### Parameters

**<cFileName>
**

*<cFileName>* is a character string containing the name of the file
to be attached to the e-mail message. The file must be visible to the
application executing the method. If it does not reside in the current
directory, *<cFileName>* must include proper path information.

Calling this method automatically transforms the e-mail into a
multi-part message. Internally, this method uses the method *:attachMixed()*
of base class MimeContent to attach the file after it has been
loaded.

#### Return
The method returns .T. (true) if the file exists and could be attached 
to the message. Otherwise, it returns .F. (false).

#### Description
This method can be used to attach files to an e-mail message that are not
part of the textual content of the message. This mainly applies to
files containing binary data, such as compressed ZIP archives or image
files.

---

## MIMEMessage:createFromString()
Creates an instance of the MIMEMessage class from a string.

```
:createFromString( <cString> ) --> oMimeMessage
```

#### Parameters

**<cString>
**

The parameter *cString* is a character string that is to be
transformed to an instance of the class *MimeMessage*.

#### Return
The method returns an instance of the MIMEMessage class.

#### Description
The method *:createFromString()* can be used to create an instance of the
class MIMEMessage from a character string. The character string can be is 
retrieved via a POP3Client instance and its method
:getMessageString():

```
   ...
   // Retrieve the first e-mail from the e-mail server as character string
   cMimeMessageString := oPop3Client:getMessageString(1)

   // Transform the string to an instance of the class MIMEMessage
   oMimeMessage := MimeMessage():createFromString( cMimeMessageString )
   ...
```
This method is also usefull to process MIMEContent() objects
that contain an e-mail. Whether an e-mail is contained in a MimeContent
object can be examined via it's content type:

```
   ...
   cContentType := oMimeContent:getContentType()
   IF "message/rfc822" $ Lower(cContentType)
      oMimeMessage := MimeMessage():createFromString( oMimeContent:getMessage() )
   ENDIF
   ...
```

---

## MIMEMessage:delHeader()
Deletes a header field.

```
:delHeader( <cName> ) --> lSuccess
```

#### Parameters

**<cName>
**

This parameter is a character string describing the name of the e-mail's
header field to delete.

#### Return
The method returns .T. (true) if the specified header field exists and
could be deleted, otherwise the return value is .F. (false).

---

## MIMEMessage:delRecipient()
Deletes a recipient.

```
:delRecipient( <cEMailAddr> ) --> lSuccess
```

#### Parameters

**<cEMailAddr>
**

*<cEMailAddr>* is a character string containing the e-mail address
of the recipient to delete.

#### Return
The method returns .T. (true) if the specified e-mail address exists in
the list of recipients and could be deleted, otherwise .F. (false).

---

## MIMEMessage:getAllHeaders()
Retrieves the contents of all header fields.

```
:getAllHeaders() --> aHeader
```

#### Return
The method returns a two column array holding the names and values of
the header fields of the e-mail message. The first column of the 
array contains the names of the header fields. The second column 
contains the field values. If no header fields are defined for the
message, return is an empty array.

#### Description
This method can be used to obtain the contents of all header fields of an
e-mail message.

---

## MIMEMessage:getContent()
Extracts the contents.

```
:getContent() --> aContent
```

#### Return
The method returns a one-dimensional array of MIMEContent objects that
represent the contents of the e-mail message. If an e-mail consists only
of header fields (e.g. "From:" and "Subject:"), an empty array is returned.

#### Description
The contents of e-mails consist of one or multiple parts. Each part is
represented by one MIMEContent() object, i.e. the returned array
has one or more elements when an e-mail has content. For example, the
textual content is one part of an e-mail while attached files are different
parts of the same mail.

---

## MIMEMessage:getContentTransferEncoding()
Retrieves the content transfer encoding.

```
:getContentTransferEncoding() --> cEncoding
```

#### Return
The method returns a character string describing the content transfer
encoding of the e-mail.

#### Description
E-mails are transferred encoded on the Internet. The name of the
encoding algorithm used for the e-mail can be retrieved with this method.
Examples are "7bit" or "base64".

---

## MIMEMessage:getContentType()
Retrieves the content type.

```
:getContentType() --> cContentType
```

#### Return
The method returns a character string describing the content type
of the e-mail.

#### Description
Since an e-mail may not only contain ASCII text but may be written in
different character sets or may even be comprised of multiple parts including
file attachments, the content type of an e-mail can be obtained by this
method. Examples for content types are "text/plain" or "multipart/mixed".

---

## MIMEMessage:getDate()
Retrieves the creation date.

```
:getDate() --> dDate
```

#### Return
The method returns a date value with the creation date of the e-mail.

#### Description
The information of the "Date:" header contains the date and time when
the email was created. The method *:getDate()* can be used
to retrieve the date component from this header value.

---

## MIMEMessage:getFrom()
Retrieves the "From:" header.

```
:getFrom() --> oMailAddress|NIL
```

#### Return
The method returns a MailAddress object or NIL if the "From:" header is not
specified in the e-mail.

#### Description
The information of the "From:" header contains address information of the
sender of the e-mail. This information is returned in form of a MailAddress
object. The method oMailAddress:getString() must be called in turn, to
obtain the sender's e-mail address as a character string.

---

## MIMEMessage:getHeader()
Retrieves the contents of a header field.

```
:getHeader( <cName> ) --> cContent|NIL
```

#### Parameters

**<cName>
**

This parameter is a character string describing the name of the e-mail's
header field to retrieve.

#### Return
The method returns the contents of an arbitrary header field of an e-mail
message or NIL, when the specified header field does not exist.

#### Description
This method provides a generalized way for obtaining the contents of a header
field of an e-mail message. It can be used for accessing header fields for which 
no specific get method exists in the MIMEMessage class. Examples for such 
headers are listed for the :addHeader()
method.

---

## MIMEMessage:getSubject()
Retrieves the "Subject:" line.

```
:getSubject() --> cSubject
```

#### Return
The method returns a character string holding data contained in the
subject line of an e-mail.

---

## MIMEMessage:new()
Creates an instance of the MIMEMessage class.

```
:new() --> oMimeMessage
```

#### Return
The method returns an instance of the MIMEMessage class.

#### Description
The creation of a MIMEMessage object is required for sending e-mails
with a SMTPClient object to a mail server. The retrieval of e-mails
is achieved via a POP3Client object and its *:getMessage()* method.
This method returns a MIMEMessage object that can be used to examine
a retrieved e-mail.

---

## MIMEMessage:setAllHeaders()
Sets the contents of all header fields.

```
:setAllHeaders( <aHeader> ) --> aOldHeader
```

#### Parameters

**<aHeader> := {{ <cName>, <cContents> } }
**

A two column array must be passed for this parameter. It holds character
strings defining the names and contents of all header fields of an e-mail.

#### Return
The method returns a two column array holding the names and contents of
all previous header fields of an e-mail.

#### Description
This method can be used to define the contents of all header fields of an
e-mail message within one method call. The first column of the passed array
contains the names of the header fields and the second column their contents.
Please take into consideration, that this call will erase all headers which
are already set.

---

## MIMEMessage:setContentTransferEncoding()
Defines the content transfer encoding.

```
:setContentTransferEncoding( <cContentTransferEncoding> ) --> lSuccess
```

#### Parameters

**<cContentTransferEncoding>
**

This parameter is a character string describing the content transfer
encoding of the e-mail message.

#### Return
The method returns .T. (true) if the new content transfer encoding could be
set, otherwise .F. (false).

---

## MIMEMessage:setContentType()
Defines the content type.

```
:setContentType( <cContentType> ) --> lSuccess
```

#### Parameters

**<cContentType>
**

This parameter is a character string describing the content type
of the e-mail message.

#### Return
Returns .T. (TRUE) if the new contenttype could be set.

---

## MIMEMessage:setDeliveryNotification()
Configures the sending of Delivery Service Notification e-mails

```
:setDeliveryNotification( aNotify [, cRef] ) --> self
```

#### Parameters

**<aNotify>
**

The parameter *<aNotify>* is an array whose elements specify the events for which
delivery status notifications are created.

The following table describes the possible values which can be passed in the elements of
the array:

| Value | Description |
|---|---|
| "failure" | Send a DSN when mail delivery fails |
| "delay" | Send DSNs when mail delivery is delayed |
| "success" | Send DSN when mail delivery succeeds |
| "never" | Do not send any DSN |

The option "never" can only be used exclusively. If *<aNotify>*
contains other elements besides "never", "never" is ignored.

**<cRef>
**

The optional parameter *<cRef>* is a character string which specifies how
the original e-mail is referenced in the delivery status notifications.
The following values can be used with this parameter:

| Value | Description |
|---|---|
| "full" | The notifications contain the complete original e-mail |
| "headers" | Only the headers of the original e-mail are included |

#### Description
On the way to the recipient of an e-mail, the Mail Transfer Agents or Mail
Delivery Agents involved can send back so-called delivery status notifications
(DSNs) to the sender. These notifications are delivered as separate e-mails to 
the sender's inbox. DSNs can be generated if the transmission is successful, 
delayed or failed. The parameter *<aNotify>* can be used to specify for which of 
these events a DSN shall be sent. Alternatively, the sending of delivery status 
notifications can be switched off.

A DSN contains an attachment to refer to the original e-mail. The parameter *<cRef>*
can be used to determine whether this attachment contains the complete original e-mail
or only its headers.

The method *:setDeliveryNotification()* generates a runtime error if incorrect
parameters are passed.

This shows various examples for requesting Delivery Status Notifications:

```
// Suppress the transmission of DSN e-mails:
oMimeMessage:setDeliveryNotification( {"never"} )

// Request for DSN e-mails in case of delayed or failed delivery:
oMimeMessage:setDeliveryNotification( {"failure", "delay"} )

// Request for a DSN e-mail containing the complete original e-mail in case of successful delivery:
oMimeMessage:setDeliveryNotification( {"success"}, "full"} )
```
**Note:** Adhering to the configuration set via *:setDeliveryNotification()* 
is not mandatory for a Mail Transfer Agent or Mail Delivery Agent. Often, DSN's are 
implicitly switched off to avoid the overhead caused by SPAM mails.

---

## MIMEMessage:setFrom()
Defines the "From:" header.

```
:setFrom( <oMailAddress> ) --> oOldFrom
```

#### Parameters

**<oMailAddress>
**

This parameter must receive a MailAddress object indicating the sender
of the mail message.

#### Return
The method returns the old MailAddress object.

#### Description
The sender of an e-mail must be defined in form of a MailAddress object
that knows the sender's e-mail address.

---

## MIMEMessage:setMessage()
Assigns the text body.

```
:setMessage( <cText> ) --> lSuccess
```

#### Parameters

**<cText>
**

The parameter is a character string containing the textual information
of an e-mail.

#### Return
The method returns .T. (true) if the text could be assigned and
.F. (false) otherwise.

#### Description
The textual content of an e-mail must be passed as a formatted character
string including carriage return/line feed characters (Chr(13)+Chr(10)),
unless text formatting is left to the mail reader.

*:setMessage()* can perform an automatic conversion of the textual content
to the character set used with the MIME message. This character set is 
selected using the method
MimeContent:setCharset(). The behavior 
of *:setMessage()* regarding the conversion is as follows:

| Automatic character set conversion |  |
|---|---|
| Charset set via :setCharset() | Behavior |
| Charset corresponding to system locale, eg. "Windows-1252" | Automatic conversion to selected charset if application uses SET CHARSET OEM |
| UTF-8 | Automatic conversion from application charset to UTF-8 |
| ISO or other charset | No conversion |
| No charset specified | System locale (Windows charset) is used, automatic conversion if applicaction uses SET CHARSET OEM |

This automatic conversion can be disabled. See the method 
MIMEContent:setCharset() for further information.

---

## MIMEMessage:setSubject()
Defines the "Subject:" header.

```
:setSubject( <cSubject> ) --> lSuccess
```

#### Parameters

**<cSubject>
**

The parameter is a character string containing the subject line
of an e-mail.

#### Return
The method returns .T. (true) if the subject line could be defined and
.F. (false) otherwise.

---

## POP3Client()
Class function of the POP3Client class.

#### Return
The function returns the class object of the POP3Client class.

#### Description
Instances of the POP3Client class are used to access a POP3 server using
the Post Office Protocol Version 3. This communication protocol is used
to retrieve e-mail messages from a mail server.

A POP3Client connects via the TCP/IP network protocol 
to an e-mail server and then negotiates the parameters 
for retrieving messages. This so-called POP3 handshake is performed
when the method :connect(). is executed.

By default, e-mails are transferred unencrypted as human-readable data. 
However, the POP3Client class also supports establishing connections where all 
communication is encrypted via a Secure Socket Layer (SSL). See the method
:new() for more details on setting up secure
connections.

#### Class methods [Top]
|  | Creates an instance of the POP3Client class. |
|---|---|

#### Methods for retrieving e-mails [Top]
|  | Connects to the POP3 server. |
|---|---|
|  | Checks if a connection is established |
|  | Deletes an e-mail message on the POP3 server. |
|  | Disconnects from the POP3 server. |
|  | Retrieves an e-mail message from the POP3 server. |
|  | Retrieves an e-mail message from the POP3 server as a character string. |
|  | Returns the number of messages available in the mail account. |
|  | Unmark all messages which are marked as deleted. |
|  | Retrieve the number of bytes on the POP3 server. |
|  | Retrieves the identifiers and message numbers of all messages on the POP3 server. |
|  | Retrieves the sizes and message numbers of all messages on the POP3 server. |
|  | Configures secure communication with the server. |
|  | Set the timeout value for communication with the POP3 server. |
|  | Get the timeout value for communication with the POP3 server. |
|  | Return the Header of a Message. |
|  | Return the Header of a Message. |
|  | Set a code block for progress evaluation |
|  | Returns the numeric value of the last error |

#### Retrieving e-mails via SSL [Top]
```
// The example explains how to access a POP3 server
// for e-mail retrieval. The pending e-mails are
// retrieved from a mailbox in the FOR..NEXT loop.
// Limited e-mail data is then displayed, i.e. the
// e-mail of the sender ("From:" header) and the
// subject line ("Subject:" header) are listed.
// Refer to the classes MIMEContent(), MailAddress()
// and MIMEMessage() for additional examples.

   #pragma library("asinet10.lib")

   PROCEDURE Main
      LOCAL oLog
      LOCAL oPOP3, i, nCount
      LOCAL oMail, oSender, cSubject

      oLog := LogWriter():new()

      // Connect to the Windows Live POP3 server.
      // Port number 995 implies a secure SSL
      // connection. Use standard port 110 for
      // unencrypted communication and for servers
      // which do not support SSL.
      oPop3 := POP3Client():new( "pop3.live.com", 995         , ;
                                 "panthera.roseus@hotmail.com", ;
                                 "0924LargeCat"               , ;
                                 oLog, 2 )
      IF .NOT. oPOP3:connect()
         ? "Unable to establish connection"
         QUIT
      ENDIF

      nCount := oPOP3:getNumberOfNewMessages()

      FOR i := 1 TO nCount
         // Obtain MIMEMessage object for e-mail
         oMail := oPOP3:getMessage( i )

         // Obtain MailAddress object of sender
         oSender := oMail:getFrom()
         IF .NOT. Empty( oSender )
            ? "From:", oSender:getString()
         ELSE
            ? "Unknown sender"
         ENDIF

         // Subject line of e-mail
         cSubject := oMail:getSubject()
         IF .NOT. Empty( cSubject )
            ? "Subject:", cSubject
         ELSE
            ? "Unknown subject"
         ENDIF

      NEXT

      oPOP3:disconnect()
   RETURN

   /*
    * User-defined class for log-data processing
    */
   CLASS LogWriter
      EXPORTED:
      INLINE METHOD write( cLogData )
         ? cLogData
      RETURN
   ENDCLASS
```

#### See also
FTPClient()
 

MailAddress()
 

MIMEContent()
 

MIMEMessage()
 

SMTPClient()

#### File info

**Static library**

asinet10.lib

**Dynamic library**

asinet10.dll

---

## POP3Client:connect()
Connects to the POP3 server.

```
:connect() --> lSuccess
```

#### Return
The method returns .T. (true) when a connection to the POP3 server is
successfully established, otherwise .F. (false) is returned.

#### Description
This method establishes a connection to the POP3 server for which a POP3Client 
object is created. A connection may fail if the object was instantiated with
invalid parameters, if the POP3 server does not respond, or if the user
authentication fails. When the connection is successful, e-mail messages
can be retrieved from the server using the *:getMessage()*
method.

---

## POP3Client:deleteMessage()
Deletes an e-mail message on the POP3 server.

```
:deleteMessage( <nMsgIndex> ) --> lSuccess
```

#### Parameters

**<nMsgIndex>
**

This parameter is the numeric index, or ordinal position, of the e-mail
message to be deleted on the POP3 server. Its range extends from 1 to the
return value of *:getNumberOfNewMessages()*.

#### Return
The method returns .T. (true) if the e-mail message could be deleted on
the server, otherwise .F. (false) is returned.

#### Description
The method marks the e-mail message as deleted on the POP3 server. Any call
to this method can be taken back with a call to *:undeleteMessage()*
as long as the connection to the server is not yet disconnected.

---

## POP3Client:disconnect()
Disconnects from the POP3 server.

```
:disconnect() --> lSuccess
```

#### Return
The method returns .T. (true) when an open connection could be terminated,
otherwise .F. (false) is returned.

#### Description
This method must be called to disconnect from a POP3 server once a
connection has been successfully established. After *:disconnect()*, a new
connection can be created with *:connect()*.

---

## POP3Client:getLastError()
Returns the numeric value of the last error

```
:getLastError() --> nErrorCode
```

#### Return
:getLastError() returns a numeric error code of the operating system level.
If no error occurred, the return value is 0.

#### Description
This method is used to retrieve the numeric code of the last error
that occurred while communicating with the POP3 server. This typically is
a socket error code. #define constants for typical socket errors are available in
the file SOCKET.CH.

Use the function
DosErrorMessage()
to retrieve a textual description of the error code.

---

## POP3Client:getMessage()
Retrieves an e-mail message from the POP3 server.

```
:getMessage( <nMsgIndex> ) --> oMIMEMessage|NIL
```

#### Parameters

**<nMsgIndex>
**

This parameter is the numeric index, or ordinal position, of the e-mail
message to be retrieved from the POP3 server. Its range extends from 1 to the
return value of 
:getNumberOfNewMessages().

#### Return
The method returns a MIMEMessage object or NIL, if there is no message
at the specified index position.

#### Description
This method retrieves an e-mail message from the POP3 server in the form of
a MIMEMessage() object. This object, in turn, holds all
parts of the e-mail and must be queried to obtain header data and
contents of the e-mail.

---

## POP3Client:getMessageHeader()
Return the Header of a Message.

```
:getMessageHeader( <nMsgIndex>, [<nLines>] ) --> oMIMEMessage
```

#### Parameters

**<nMsgIndex>
**

The Index of the message to be retrieved.

**<nLines>
**

How many lines of the content to be retrieved. If this argument is
missing, then no lines of the message content are retrieved.

#### Return
An Instance of the MIMEMessage class.

#### Description
For some circumstances it is not neccessary to retrieve the whole message.
With this method, only the Header is read from the POP3 server. So
you can decide what to do without reading the whole message.

---

## POP3Client:getMessageHeaderString()
Return the Header of a Message.

```
:getMessageHeaderString( <nMsgIndex>, [<nLines>] ) --> cMessage
```

#### Parameters

**<nMsgIndex>
**

The Index of the message to be retrieved.

**<nLines>
**

How many lines of the content to be retrieved. If this argument is
missing, then no lines of the message content are retrieved.

#### Return
The Header of the Message + nLines of the message body as a string.

#### Description
This method works like :getMessageHeader(). But it returns a character
string instead of a oMIMEMessage object.

---

## POP3Client:getMessageIdentifier()
Retrieves the identifiers and message numbers of all messages on the POP3 server.

```
:getMessageIdentifier() --> aId
```

#### Return
The return value is an array containing an element for each message on the server.
Each of these elements is a two dimensional array, where the first element is the 
numeric value representing the number of the message. The second element is a
character string containing the unique identifier.
 { {nNum1,cID1} [,{nNum2,cID2}] }
The first element (message number) can be used as the nMsgIndex parameter in the methods 
:getMessage(), :deleteMessage(), :getMessageString(), :getMessageHeader() and 
:getMessageHeaderString(). 
If there are no available messages an empty array is returned.

#### Description
On the POP3 server, each message has a unique identifier string. These IDs may be
retrieved with this method. If a message is left on the server after a connection ends, 
its message number may be different during the next connection, but the unique ID 
string never changes. If a particular message needs to be accessed again in a later 
connection, its ID string can be stored and used later to search for it in this array
to find its current message number. 
Note: A call to *:deleteMessage()* or *:undeleteMessage()* invalidates
the result of this method.

---

## POP3Client:getMessageSize()
Retrieves the sizes and message numbers of all messages on the POP3 server.

```
:getMessageSize() --> aSize
```

#### Return
The return value is an array containing an element for each message on the server.
Each of these elements is a two dimensional array, where the first element is the 
number of the message and the second element is the size of the message in bytes.
 { {nNum1,nSize1} [,{nNum2,nSize2}] }

The first element (message number) can be used as the nMsgIndex parameter in the methods 
:getMessage(), :deleteMessage(), :getMessageString(), :getMessageHeader() and 
:getMessageHeaderString(). 
If there are no available messages an empty array is returned.

#### Description
The size of each message on the POP3 server may be queried with this
method.
Note: A call to *:deleteMessage()* or *:undeleteMessage()* invalidates
the result of this method.

---

## POP3Client:getMessageString()
Retrieves an e-mail message from the POP3 server as a character string.

```
:getMessageString( <nMsgIndex> ) --> cMimeMessage|NIL
```

#### Parameters

**<nMsgIndex>
**

This parameter is the numeric index, or ordinal position, of the e-mail
message to be retrieved from the POP3 server. Its range extends from 1 to the
return value of
:getNumberOfNewMessages().

#### Return
The method returns a character string, or NIL if there is no message
at the specified index position.

#### Description
This method behaves the same way as
:getMessage(). Instead of an
instance of the class MIMEMessage(), a character string is returned.

---

## POP3Client:getNumberOfNewMessages()
Returns the number of messages available in the mail account.

```
:getNumberOfNewMessages() --> nMsgCount
```

#### Return
The method returns the number of available messages in a mail account.

#### Description
This method is usually called immediately after *:connect()* is
executed and a connection to the POP3 server is established. The
return value of *:getNumberOfNewMessages()* is the number of
messages residing in a user's mailbox on the server which are either
not deleted or have arrived since the last connection.

---

## POP3Client:getTimeout()
Get the timeout value for communication with the POP3 server.

```
:getTimeout() --> nTimeout
```

#### Return
The timeout value in seconds.

#### Description
This method returns the timeout value for communication with the POP3
server.
Please take into consideration that this will not be the maximum time
for any method call of this class. A method call from the POP3Client to
a POP3 server may consist of several steps and the timeout is valid for
each step.

---

## POP3Client:getTotalMessageSize()
Retrieve the number of bytes on the POP3 server.

```
:getTotalMessageSize() --> nSize
```

#### Return
Returns the number of bytes in the mailbox, the sum of the sizes
of all messages available.

#### Description
Queries the POP3 Server on the size of all messages in the mailbox.

---

## POP3Client:isConnected()
Checks if a connection is established

```
:isConnected() --> lConnected
```

#### Return
This method returns .T. (true) if a connection to a server exists,
otherwise it returns .F. (false).

#### Description
This method is useful to check whether a connection to a server
is established.

---

## POP3Client:new()
Creates an instance of the POP3Client class.

```
POP3Client():new( <cPOP3Server> , ;
                  [<nPort>]     , ;
                  <cUserName>   , ;
                  <cPassWord>   , ;
                  [<oLogWriter>], ;
                  [<nLogLevel>]   ) --> oPOP3Client
```

#### Parameters

**<cPOP3Server>
**

This parameter is a character string containing the DNS name or the IP address
of the POP3 server to which the client wants to connect. For example:

```
mail.alaska-software.com    DNS name
199.288.377.466             IP address in dotted octet notation
```

**<nPort>
**

*<nPort>* is a numeric parameter indicating the port number to be used
for client and server communication. If no value is passed in this parameter,
the port defaults to POP3 standard port 110. The following table lists the
port numbers and their meaning when connecting to POP3 servers:

| Port numbers for connecting to POP3 servers |  |
|---|---|
| Port Number: | Description |
| *) Default value used for <nPort> |  |
| 110 *) | POP3 standard port. Communication is unencrypted. |
| 995 | Encrypted SSL connection (POP3S), can only be used with POP3 servers which support SSL. |

**<cUserName>
**

A character string holding a user name known by the POP3 server must be
passed as third parameter. The string is case insensitive.

**<cPassWord>
**

The password for the user's mail account must be passed as character string.
This string is case sensitive.

**<oLogWriter>
**

Optionally, a user-defined object can be passed for *<oLogWriter>*.
This object must have the method *:write()*. This method is called
from a POP3Client object each time the mail server passes character strings
containing additional information to the client. When the client wants to
log this information, the corresponding data can be processed in
the *oLogWriter:write()* method.

**<nLogLevel>
**

The numeric values 0, 1 or 2 may be passed for *<nLogLevel>*. They
define the level of log information routed to the *<oLogWriter>*
object.

| Log information levels |  |
|---|---|
| <nLogLevel> | Description |
| 0 | Only errors are reported. |
| 1 | Errors and warnings are reported. |
| 2 | All communication with the mail server is reported. |

#### Return
The method returns an instance of the POP3Client class.

#### Description
The method *:new()* creates a new POP3Client object. The parameters passed when
calling *:new()* define operations performed later by the POP3 client object.

The *<nPort>* parameter has special meaning in terms of how communication 
occurs between the POP3 server and the client. By default, unencrypted communication 
is used via the POP3 standard port 110. If port 995 is used, however, the client 
performs an SSL negotiation right after connecting to the server. This 
is known as POP3S.

If the server waits on non-standard ports for incoming connections then the method
:setConnectionSecurity() can be used to force
the type of communication.

A prerequisite for successfully using the POP3Client class is that the
user name and password of the mail account hosted on the POP3 server
are known. A connection to a POP3 server fails without proper authentication.

---

## POP3Client:setConnectionSecurity()
Configures secure communication with the server.

```
:setConnectionSecurity( <cSecurity> ) --> lSuccess
```

#### Parameters

**<cSecurity>
**

The parameter *<cSecurity>* is a character string which determines how
secure communication occurs between the POP3 server and the client.
Valid security specifiers are "tls" and "none".

#### Return
The return value is .T. (true) if the connection security can be configured
and .F. (false) in case of an error.

#### Description
With the method *:setConnectionSecurity()*, an encrypted connection to
the POP3 server can be requested. This is done by assigning the
string "tls" to the *<cSecurity>* parameter, in which case an SSL negotiation
occurs right after the connection to the server. If the string "none" is
assigned to *<cSecurity>*, SSL is not used and all communication is
unencrypted.

**Note:** By default, the connection security is determined by the port
specified when calling the method :new().
This default can be overridden with the method *:setConnectionSecurity()*,
for example, for using SSL with non-standard ports.

---

## POP3Client:setProgressBlock()
Set a code block for progress evaluation

```
:setProgressBlock( <bProgress> ) --> lSuccess
```

#### Parameters

**<bProgress>
**

The code block to be evaluated when receiving e-mails.

#### Return
The method returns .T. (true) when the code block was successfully
assigned, or .F. (false) in case of a failure.

#### Description
The code block passed to this method gets evaluated when data is
received from the Pop3 server. Generally, the code block looks
like this:

```
   {|nReceived, nTotal, oSelf| ShowProgress(nReceived, nTotal, oSelf)}
```
*nReceived* is the number of bytes already received from the Pop3
server. *nTotal* is the number of bytes that is expected to be
received. The parameter *oSelf* is the object that is evaluating
the code block.

---

## POP3Client:setTimeout()
Set the timeout value for communication with the POP3 server.

```
:setTimeout( <nTimeout> ) --> nOldTimeout
```

#### Parameters

**<nTimeout>
**

The timeout value in seconds.

#### Return
The old timeout value.

#### Description
Set the timeout value for the communication with the POP3 server. Please
take into consideration that this will not be the maximum time for any
method call of this class. A method call from the POP3Client to a
POP3 server may consist of several steps and the timeout is valid for
each step.

---

## POP3Client:undeleteMessage()
Unmark all messages which are marked as deleted.

```
:undeleteMessage() --> lSuccess
```

#### Return
The method returns .T. (true) if the messages could be unmarked,
otherwise .F. (false) is returned.

#### Description
This method is an undo for all calls to *:deleteMessage( <nMsgIndex> )*
(while this method name suggests a single undelete, all messages marked for 
deletion are unmarked). The POP3 server does not actually delete 
the messages until the connection is dropped, so any deletes can be unmarked 
during the connection time.

Note: This method invalidates all results which are obtained by preceding
calls to *:getMessageIdentifier()*, *:getMessageSize()*,
*:getTotalMessageSize()* or *:getNumberOfNewMessages()*.

---

## SMTPClient()
Class function of the SMTPClient class.

#### Return
Returns the class object of the SMTPClient class.

#### Description
Instances of the SMTPClient class are used to access an SMTP server via
the Simple Mail Transfer Protocol (SMTP). This communication protocol is used
for sending e-mail messages to a Mail Transport Agent (MTA). An SMTPClient 
connects via the TCP/IP network protocol to an
e-mail server and then negotiates the parameters for sending messages.
This so-called SMTP handshake is performed when the method 
:connect() is executed.

By default, e-mails are sent unencrypted as human-readable data. However, 
the SMTPClient class also supports establishing connections where all 
communication is encrypted via a Secure Socket Layer (SSL). See the method
:new() for more details on setting up secure
connections.

#### Class methods [Top]
|  | Creates an instance of the SMTPClient class. |
|---|---|

#### Methods for sending e-mails [Top]
|  | Connects to the SMTP server. |
|---|---|
|  | Disconnects from the SMTP server. |
|  | Checks if a connection is established |
|  | Sends an e-mail message to the SMTP server. |
|  | Sets the method for authenticating the user. |
|  | Configures secure communication with the server. |
|  | Sets a code block for progress evaluation |

#### Sending an e-mail via SSL [Top]
```
// This example outlines the steps required for
// sending an e-mail to an SMTP server. The e-mail
// is assembled using MailAddress objects and a
// MIMEMessage object. The latter is passed to the
// SMTPClient object which sends the e-mail to the
// server. The server response is logged in a user
// defined class.

   #pragma library("ASINET10.LIB")

   #define CRLF  Chr(13)+Chr(10)

   PROCEDURE Main
      LOCAL oLog       := LogWriter():new()

      // Connect to the Windows Live SMTP server. Port number
      // 587 implies a secure SSL connection. Use standard
      // port 25 for unencrypted communication and for
      // servers which do not support SSL.
      //
      LOCAL oSmtp      := SMTPClient():new( "smtp.live.com", 587,,;
                                            oLog, 2 )

      LOCAL oSender    := MailAddress():new( "panthera.roseus@hotmail.com" )
      LOCAL oRecipient := MailAddress():new( "panthera.roseus@hotmail.com" )
      LOCAL oMail      := MIMEMessage():new()
      LOCAL cText

      cText := "Happy Birthday to Jane" + CRLF + CRLF
      cText += "Cheers" + CRLF
      cText += "  Roseus" + CRLF

      oMail:setFrom     ( oSender     )
      oMail:setSubject  ( "Greetings" )
      oMail:setMessage  ( cText       )
      oMail:addRecipient( oRecipient  )

      IF oSmtp:connect( "panthera.roseus@hotmail.com", "0924LargeCat" )
         IF oSmtp:send( oMail )
            ? "Message sent"
         ELSE
            ? "Unable to deliver message"
         ENDIF

         oSmtp:disconnect()
      ELSE
         ? "Unable to connect to mail server"
      ENDIF
   RETURN

   /*
    * User-defined class for log-data processing
    */
   CLASS LogWriter
      EXPORTED:
      INLINE METHOD write( cLogData )
         ? cLogData
      RETURN
   ENDCLASS
```

#### See also
FTPClient()
 

MIMEMessage()
 

POP3Client()

#### File info

**Static library**

asinet10.lib

**Dynamic library**

asinet10.dll

---

## SMTPClient:connect()
Connects to the SMTP server.

```
:connect( [<cUsername>], [<cPassword>] ) --> lSuccess
```

#### Parameters

**<cUsername>
**

*<cUsername>* is an optional character string specifying the
name of the user to be authenticated.

**<cPassword>
**

*<cPassword>* is a character string specifying an optional password.
If a user name is passed in *<cUserName>*, this 
parameter becomes mandatory.

#### Return
The method returns .T. (true) when a connection to the SMTP server is
successfully established, otherwise .F. (false) is returned.

#### Description
This method establishes a connection to the SMTP server for which an SMTPClient object
is created. A connection may fail if the object was instantiated with
invalid parameters or if the SMTP server does not respond. When the
connection is successful, e-mail messages can be sent to the server using
the *:send()* method.

In case the SMTP server requires authentication, the username and password
must be specified when calling the *:connect()* method.
The same is true if the port number specified to the 
:new() method implies an SSL connection.
In this case, the parameters *<cUsername>* and *<cPassword>* become mandatory.

---

## SMTPClient:disconnect()
Disconnects from the SMTP server.

```
:disconnect() --> lSuccess
```

#### Return
The method returns .T. (true) when an open connection can be terminated,
otherwise .F. (false) is returned.

#### Description
This method must be called to disconnect from an SMTP server once a
connection has been successfully established. After *:disconnect()*, a new
connection can be created with *:connect()*.

---

## SMTPClient:isConnected()
Checks if a connection is established

```
:isConnected() --> lConnected
```

#### Return
This method returns .T. (true) if a connection to a server exists,
otherwise it returns .F. (false).

#### Description
This method is useful to check whether a connection to a server
is established.

---

## SMTPClient:new()
Creates an instance of the SMTPClient class.

```
:new( <cSmtpServer> , ;
      [<nPort>]     , ;
      [<cFromHost>] , ;
      [<oLogWriter>], ;
      [<nLogLevel>]   ) --> oSMTPClient
```

#### Parameters

**<cSmtpServer>
**

This parameter is a character string containing the DNS name or the IP address
of the SMTP server the client wants to connect to. For example:

```
mail.alaska-software.com    DNS name
199.288.377.466             IP address in dotted octet notation
```

**<nPort>
**

*<nPort>* is a numeric parameter indicating the port number to be used
for client and server communication. If no value is passed in this parameter,
the port defaults to SMTP standard port 25. The following table lists the
port numbers and their meaning when connecting to SMTP servers:

| Port numbers for connecting to SMTP servers |  |
|---|---|
| Port Number: | Description |
| *) Default value used for <nPort> |  |
| 25 *) | SMTP standard port. Communication is unencrypted. |
| 465 | Encrypted SSL connection (SMTPS), can only be used with SMTP servers which support SSL. |
| 587 | Encrypted Transport Layer Security (TLS) connection which is "upgraded" to using SSL encryption, if supported. Can be used with both SSL and non-SSL SMTP servers. |

**<cFromHost>
**

This is the character string containing the domain name of the client. It
is used in the initial communication sequence (the HELO command) and
identifies the client for the server. If the parameter is omitted,
"nowhere.com" is used as the default client domain name.

**Note:**
When *cFromHost* does not match with the senders e-mail address,
some receiving mailserver might reject the mail as spam.

**<oLogWriter>
**

Optionally, a user-defined object can be passed for *<oLogWriter>*.
This object must have the method *:write()*. This method is called
from an SMTPClient object each time the mail server passes character strings
containing additional information to the client. When the client wants to
log this information, the corresponding data can be processed in
the *oLogWriter:write()* method.

**<nLogLevel>
**

The numerisc values 0, 1 or 2 may be passed for *<nLogLevel>*. They
define the level of log-information routed to the *<oLogWriter>*
object.

| Log information levels |  |
|---|---|
| <nLogLevel> | Description |
| 0 | Only errors are reported. |
| 1 | Errors and warnings are reported. |
| 2 | All communication with the mail server is reported. |

#### Return
The method returns an instance of the SMTPClient class.

#### Description
The method *:new()* creates a new SMTPClient object. The parameters passed when
calling *:new()* define basic parameters for operations performed later by
the SMTP client object.

The *<nPort>* parameter has special meaning in terms of how communication 
occurs between the SMTP server and the client. By default, 
unencrypted communication is used via the SMTP standard port 25. However, if 
port 465 is specified via the *<nPort>* parameter, the client implicitly 
performs an SSL negotiation right after connecting to the server. This is 
also known as SMTPS or TLS. If port 587 is used, the client performs an initial 
SMTP (human readable) handshake before starting SSL negotiation. In the context 
of SMTP this is known as STARTTLS.

If the server waits on non-standard ports for incoming connections then the method
:setConnectionSecurity() can be used to force
the type of communication.

Consult the information supplied by your e-mail provider to find out what 
type of connection is supported by the e-mail server.

---

## SMTPClient:send()
Sends an e-mail message to the SMTP server.

```
:send( <o>, [<oFromAddress>] ) --> lSuccess
```

#### Parameters

**<oMIMEMessage>
**

This is a MIMEMessage object containing all information that belongs to an
e-mail message.

**oFromAddress [<oFromAddress>]
**

This is a MailAddress object which is used when FROM is sent to the SMTP server.

#### Return
The method returns .T. (true) when an e-mail is successfully transferred to the
SMTP server, otherwise .F. (false) is returned.

#### Description
The method accepts a MIMEMessage() object, assembles an
e-mail message from data provided by this object, and transfers the result
to the SMTP server.

---

## SMTPClient:setAuthentication()
Sets the method for authenticating the user.

```
:setAuthentication( <cAuthentication> ) --> lSuccess
```

#### Parameters

**<cAuthentication>
**

The parameter *<cAuthentication>* is a character string which
specifies the method used for authenticating the user. This must be
set to the string "login" or "plain".

#### Return
The method returns .T. (true) when the authentication method can be set or
.F. (false) in case of failure.

#### Description
By calling the method *:setAuthentication()*, the method for passing the
credentials to the server for user authentication can be selected. The
SMTPClient class currently supports the PLAIN and LOGIN methods. See the
method :connect() for details on how to
specify the credentials of the SMTP user.

---

## SMTPClient:setConnectionSecurity()
Configures secure communication with the server.

```
:setConnectionSecurity( <cSecurity> ) --> lSuccess
```

#### Parameters

**<cSecurity>
**

The parameter *<cSecurity>* is a character string which determines how
secure communication occurs between the SMTP server and the client.
Valid security specifiers are "tls", "starttls" and "none".

#### Return
The return value is .T. (true) if the connection security can be configured
and .F. (false) in case of an error.

#### Description
With the method *:setConnectionSecurity()*, an encrypted connection to
the SMTP server can be requested. This requires an SSL negotiation to be
performed after connecting, which can be achieved in several ways.
With the "tls" method, SSL negotiation occurs right after the connection to
the server. With "starttls", the negotiation occurs after an initial SMTP
handshake which is human readable and hence less secure. If the string "none"
is assigned to the *<cSecurity>* parameter, SSL is not used and all
communication is unencrypted.

**Note:** By default, the connection security is determined by the port
specified when calling the method :new().
This default can be overridden with the method *:setConnectionSecurity()*,
for example, for using SSL with non-standard ports.

---

## SMTPClient:setProgressBlock()
Sets a code block for progress evaluation

```
:setProgressBlock( <bProgress> ) --> lSuccess
```

#### Parameters

**<bProgress>
**

The code block to be evaluated when sending e-mails.

#### Return
The method returns .T. (true) when the code block was successfully
assigned, or .F. (false) in case of a failure.

#### Description
The code block passed to this method gets evaluated after data was
sent to the SMTP server. Generally, the code block looks
like this:

```
   {|nSent, nTotal, oSelf| ShowProgress(nSent, nTotal, oSelf)}
```
*nSent* is the number of bytes that have already been sent to the SMTP
server. *nTotal* is the total size of the e-mail in bytes.
The parameter *oSelf* is the object that is evaluating the code block.

---

## Hypertext Transfer Protocol (HTTP)
A function to send HTTP requests to Web Servers.

---

## LoadFromUrl()
Loads a document from a Web server.

The function is **deprecated**. Use the
HttpClient()
class instead.

**Example:** cResult := HttpClient():new( "http://www.alaska-software.com" ):send()

```
LoadFromUrl( <cURL>        , ;
            [<nPortNumber>], ;
            [<nProtocol>]  , ;
            [<cProxyUrl>]  , ;
            [<acByPass> ]  , ;
            [<cMethod>]    , ;
            [<cPostString>], ;
            [<cCookie>],     ;
            [<cAcceptType>], ;
            [@<nStatus>],     ;
            [<bcUserFunc>] ) --> cWebContent | NIL
```

#### Parameters

**<cURL>
**

The URL of the document to be loaded. It is a character
string that must be formatted in the following way:

```
   [<protocol>://][<username>:<password>@][www.]destination[:<port>][/<target>]
```
All elements of the string are optional except the destination.
All elements are taken into consideration when the HTTP connection is
established. However, some of them may be overridden if other parameters
are passed to the function.

**<nPortNumber>
**

This is a numeric value that optionally specifies the port to be used
for the connection. Two #define constants exist in the file ASINET.CH
which specifiy default port numbers:

| Default ports |  |
|---|---|
| Constant | Description |
| INTERNET_DEFAULT_HTTP_PORT | Used for the HTTP protocol (non-secure communication) |
| INTERNET_DEFAULT_HTTPS_PORT | Used for the HTTPS protocol (secure communication) |

The parameter defaults to the default port of the specified protocol.
If *<nPortNumber>* is passed to the function, it overrides the port number
encoded in *<cURL>*.

**<nProtocol>
**

One of the following #define constants listed in ASINET.CH can be used
for this parameter:

| Communication protocols |  |
|---|---|
| Constant | Description |
| *) default, unless the protocol is specified in <cURL> |  |
| INTERNET_COMMUNICATION_PUBLIC *) | Selects the HTTP protocol (non-secure communication) |
| INTERNET_COMMUNICATION_SECURE | Selects the HTTPS protocol (secure communication) |

**<cProxyUrl>
**

This optional parameter is a character string containing the name or the
IP address of the proxy server to be used for the Internet connection. The
default is taken from the operating system's TCP/IP configuration.

Optionally the port at which the proxy server is listening can be
specified, for example:

*<company.proxy:81>*

This will result in a http request perfomed via the proxy *company.proxy*
which is listening at port *81*

**<acByPass>
**

If a proxy server is specified with *<cProxyUrl>*, all Internet connections
are routed via this proxy by default. To bypass the proxy server for certain
requests, an array of character strings can be specified with
*<acByPass>*. They contain the IP adresses or names of the servers to be
accessed directly without routing a request via the proxy server.

**<cMethod>
**

When *<cURL>* is a Cgi encoded string, LoadFromUrl() acts as if a
HTML form is submitted from a Web browser to a HTTP server. The parameter
*<cMethod>* then specifies how the form is submitted. This is equivalent
to the Method attribute of the Html <form> tag and can be set to "GET" or
"POST". The default is "GET".

**Note:** if *<cMethod>* is set to "POST", the parameter
*<cPostString>* becomes mandatory.

**<cPostString>
**

This parameter is a Cgi encoded String representing the HTML Form to be
submitted via the method "POST". It can be created with the GetCgiString()
function or must be formatted according to Cgi specifications using
this pattern:

```
   Name1=Value1&Name2=Value2&Name3=Value3
```

**<cCookie>
**

If a Cookie is to be sent to the http server as part of the request, 
the Cookie must be specified in the optional parameter *<cCookie>*.
The Cookie is a character string which must have the notation
"cCookieName=cCookieValue".
The left side of the equal sign represents the Cookie name,
the right side is the Cookie value. If *cCookie* is an
empty string, no Cookie will be send with the request.

If the *<cCookie>* parameter is passed by reference when calling
*LoadFromUrl()*, the parameter contains the Cookie sent by the 
web server when the function returns. If no Cookie is sent,
*cCookie* contains the empty string.

**<cAcceptType>
**

**TBD**

<nStatus>**
**

If this parameter was passed by reference it contains the status value
sent from the web server with the response.

**<bcUserFunc>
**

<bcUserFunc> is either a code block or a character string containing the name of
a user-defined function.
If a function name is specified, the function may not be declared STATIC,
but if a code block is specified, it can contain a call to a STATIC FUNCTION. 
The codeblock/function is triggered after a part of the response has
been received from the web server. Three parameters are passed to the codeblock or
user define function:

1

The total number of characters that the web server will send as response to
the request. If the parameter is equal -1 then the total number of characters
is not known.

2

The number of characters that have already been received from the web server.

3

A character string containing the chunk that was currently received from
the web server.

#### Return
The function returns the contents of an URL as character string. If the
TCP/IP connection fails, the return value is NIL.

#### Description
This function is used to load the contents of an URL using the HTTP or
HTTPS protocol. The latter provides for a secure data exchange between
client and HTTP server since data transferred via TCP/IP connections
is encrypted. Calling the function with *<cURL>* as the sole
parameter is sufficient in most cases. Special situations, like routing
a request via a proxy server or submitting a HTML form, are covered by the
remaining parameters.

The return value NIL indicates a connection failure which can have
several reasons: The URL does not exist, illegal parameters are passed,
the HTTP server is offline or there is no TCP/IP connection at all. If
there is no TCP/IP connection but the computer is configured for a
dial-up connection via modem, the operating system will open the dial-up
dialog to establish a connection.

#### Simply retrieve the html content of the web page [Top]
```
   #pragma Library( "Asinet10.lib" )

   PROCEDURE Main()

      ? LoadFromUrl( "http://www.alaska-software.com" )

   RETURN
```

#### See also
GetCgiString()

#### File info

**Include file**

ASINET.CH

**Static library**

ASINET10.LIB

**Dynamic library**

ASINET10.DLL

---

## SetLoadFromUrlIdentification()
Set the identification string used by the function LoadFromUrl.

```
SetLoadFromUrlIdentification( [<cNewId>] ) --> cOldId
```

#### Parameters

**<cNewId>
**

The identification used when loading a web page with the function
LoadFromUrl().

#### Return
The function returns the character string used to identify the client when a web page
is loaded with the function *LoadFromUrl()*. If a new identification was set with the 
parameter *<cNewId>* the function returns the old identification.

#### Description
When a connection is established to a web server with the function
LoadFromUrl() then the client is sending an identification
string. This way the web server is able to negotiate the client's capabilities.

In normal case the identification string is used by the web server to return a web
page that can be seamlessly rendered by the client. If the web server can not deliver
a web page then a notification may be returned that no suitable web page is available.

The function *SetLoadFromUrlIdentification()* can be used to masquerade the web
request and thus mimic any client.

By default following identification string is used:

```
   "Mozilla/4.7+[ja]+(WinNT;+I)"
```

#### See also
LoadFromUrl()

#### File info

**Include file**

ASINET.CH

**Static library**

ASINET10.LIB

**Dynamic library**

ASINET10.DLL

---

## File Transfer Protocol (FTP)
A class that encapsulates the FTP protocol.

---

## FTPClient()
Class function of the FTPClient class

#### Return
The function returns the class object of the FTPClient class.

#### Description
Instances of the FTPClient class are used to access an FTP server via the
File Transfer Protocol. This communication protocol allows for exchanging
the contents of arbitrary files between a client computer and a remote
server in the Internet. A prerequisite for successfully using the
FTPClient class is that Username and Password for accessing an FTP server
are known. A connection to an FTP server fails without proper
authentication.

**Note:** Operations such as getting a file or changing the current 
directory can only be performed sequentially per session. Consequently,
the corresponding methods are SYNC methods and hence are serialized between
threads. If concurrent operations against the same FTP server are required in
an application, a new connection must be initiated from another thread using
a separate FTPClient object.

#### Class methods [Top]
|  | Creates an instance of the FTPClient class. |
|---|---|

#### Connection [Top]
|  | Connects to the FTP server. |
|---|---|
|  | Disconnects from the FTP server. |

#### File management [Top]
|  | Removes a file from the FTP server. |
|---|---|
|  | Retrieves the contents of a file located on the FTP server. |
|  | Download a file from the FTP server. |
|  | Writes a character string into a file on the FTP server. |
|  | Upload a file to the FTP server. |
|  | Set the mode with which the transfer is performed. |

#### Directory management [Top]
|  | Create a directory on the FTP server. |
|---|---|
|  | Determine or change the current directory on the FTP server. |
|  | Fills an array with information about the files in a specified path. |
|  | Remove a directory on the FTP server. |

#### Uploading and Downloading files [Top]
```
// The example demonstrates the programming pattern
// for uploading or downloading files to/from
// an FTP server.

   #pragma Library( "ASINet10.lib" )

   PROCEDURE Main

      LOCAL cFtpServer := "my_ftpserver.com"
      LOCAL cUserName  := "my_Username"
      LOCAL cPassword  := "my_password"
      LOCAL oFtp, cContents

      oFtp := FTPClient():new( cFtpServer, cUserName, cPassWord )

      IF .NOT. oFtp:connect()
         ? "Unable to establish connection to:" , cFtpServer
         QUIT
      ENDIF

      cContents := Memoread( "c:\filename.txt" )

      // Uploading file contents
      IF .NOT. oFtp:put( "ftp_dir\filename.txt", cContents )
         ? "Unable to transfer file contents"
      ELSE
         // Downloading file contents
         ? oFtp:get( "ftp_dir\filename.txt" )
      ENDIF

      oFtp:disconnect()

   RETURN

```

#### See also
POP3Client()
 

SMTPClient()

#### File info

**Static library**

ASINet10.lib

**Dynamic library**

ASINet10.dll

---

## FTPClient:connect()
Connects to the FTP server.

```
:connect( [<nMode>] ) --> lSuccess
```

#### Parameters

**<nMode>
**

This parameter controls how the connection is performed.
One #define constant from the ASINET.CH file must be used:

| Constant | Description |
|---|---|
| *) default |  |
| FTP_CONNECT_ACTIVE_MODE (*) | In active mode the server connects the data channel to the client |
| FTP_CONNECT_PASSIVE_MODE | In passive mode the client connects the data channel to the server |

#### Return
The method returns .T. (true) when a connection to the FTP server is
successfully established, otherwise .F. (false) is returned.

#### Description
This method establishes a connection to the FTP server an FTPClient object
is created for. A connection may fail if the object was instantiated with
invalid parameters, if the FTP server does not respond or if the user
authentication fails. When the connection is successful, files can be
exchanged between server and client using the *:getFile()* or *:putFile()*
methods.

**Note:** For the FTP protocol, two communication channels are required:
the command channel and the data channel.
The *<nMode>* parameter can optionally be used to set the method of
how the data channel is connected. In active mode (FTP_CONNECT_ACTIVE_MODE),
the server connects the data channel to the client. This implies that the
client firewall must allow inbound connections to all ports > 1023.
In passive mode (FTP_CONNECT_PASSIVE_MODE), it is the client that connects
the data channel to a certain port specified by the server. Since the default
firewall setup under Windows allows all outbound traffic, passive mode works
without additional firewall setup/configuration.

---

## FTPClient:createDir()
Create a directory on the FTP server.

```
:createDir( <cDirName> ) --> lSuccess
```

#### Parameters

**<cDirName>
**

The parameter is a character string with the name of the directory to be
created on the FTP server. *<cDirName>* must include the directory name
plus path information specified relative to the current directory on
the server. Alternatively, the path may be specified as an absolute
path.

#### Return
The method returns .T. (true) when the directory could be created on the
FTP server, otherwise .F. (false) is returned.

#### Description
The method *:createDir()* creates the specified directory on the FTP
server.

---

## FTPClient:curDir()
Determine or change the current directory on the FTP server.

```
:curDir( [<cCurrrentDir>] ) --> cOldCurrentDir
```

#### Parameters

**<cCurrentDir>
**

The parameter is a character string with the name of the directory to be
set as the new current directory on the FTP server. *<cCurrentDir>* 
must include the directory name plus path information specified relative 
to the current directory on the server. Alternatively, the path may 
be specified as an absolute path. If *<cCurrentDir>* is not specified, the
FTP server's current directory is not changed.

#### Return
The method returns the previous current directory. In case of an 
error the return is the empty string ("").

#### Description
The method *:curDir()* can be used for changing or determining the 
current directory on the FTP server. All operations on the remote
filesystem which do not have a path specified use the current directory 
as the default directory.

---

## FTPClient:delete()
Removes a file from the FTP server.

```
:delete( <cFilename> ) --> lSuccess
```

#### Parameters

**<cFilename>
**

The parameter is a character string holding the name of the file to be
removed from the FTP server. *<cFilename>* must include the file name
plus path information specified relative to the current 
directory on the server. Alternatively, the path may be specified 
as an absolute path.

#### Return
The method returns .T. (true) if the file could be removed from the server,
otherwise .F. (false) is returned.

#### Description
The method is used to remove a file from an FTP server. When a connection
to the FTP server does not exist, it is established. The file is then
deleted on the server if the user has the rights required for this
operation.

---

## FTPClient:directory()
Fills an array with information about the files in a specified path.

```
:directory( [<cDirectory>], [<cAttribute>] ) --> aDirectory
```

#### Parameters

**<cDirectory>
**

*<cDirectory>* is a character string specifying the drive, path and
file from which file information is read into an array. A file mask can
be defined by using "wildcards" (* or ?) as part of the file name. If no
*<cDirectory>* is specified, "*" is used, and all file information in
the current path is read.

**<cAttribute>
**

The argument *<cAttribute>* is a string which can be used to extend
the files placed in the array based on their file attributes.
*<cAttribute>* may specify one or more of the following characters:
"D","H","S". The meaning of the
valid characters for *<cAttribute>* is as follows:

| File attributes for directory |  |  |
|---|---|---|
| Attribute | Meaning | Description |
| D | Directory | directories are also listed |
| H | Hidden | hidden files are also listed |
| S | System | system files are also listed |

#### Return
The return value of the *:directory()* method is a two dimensional 
array containing information about one of the files specified by 
*<cDirectory>* in each subarray. The array columns can be 
identified using symbolic constants defined in the Header file 
"Directry.ch". The contents of each array column are given in the 
following table:

| Columns in the return array |  |  |
|---|---|---|
| Constant | Contents | data type |
| F_NAME | file name | C |
| F_SIZE | size of the file | N |
| F_WRITE_DATE | date of last update | D |
| F_WRITE_TIME | time of last update | C |
| F_ATTR | file attribute | C |
| F_EA_SIZE | size of the extended file attributes | N |
| F_CREATION_DATE | date of creation | D |
| F_CREATION_TIME | time of creation | C |
| F_ACCESS_DATE | date of last opening | D |
| F_ACCESS_TIME | time of last opening | C |

When *<cDirectory>* contains an invalid path or file specification,
or no matching files are found, an empty array ({}) is returned. If
information on a file cannot be provided by the remote filesystem, 
the corresponding array element is empty.

#### Description
The method *:directory()* provides file information about all
or a specific type of files in the specified path on the FTP server.

---

## FTPClient:disconnect()
Disconnects from the FTP server.

```
:disconnect() --> lSuccess
```

#### Return
The method returns .T. (true) when an open connection could be terminated,
otherwise .F. (false) is returned.

#### Description
This method must be called to disconnect from an FTP server after a
connection was successfully established. After *:disconnect()*, a new
connection can be created with *:connect()*.

---

## FTPClient:get()
Retrieves the contents of a file located on the FTP server.

```
:get( <cFilename> ) --> cContents | NIL
```

#### Parameters

**<cFilename>
**

The parameter is a character string holding the name of the file whose
contents should be retrieved from the FTP server. *<cFilename>* must
include the file name plus path information relative to the current 
directory on the server. Alternatively, the path may be specified 
as an absolute path.

#### Return
The method returns the contents of the specified file as a character string
or NIL when the operation fails.

#### Description
This method downloads the contents of a file located on the FTP server to
the client computer. When a connection to the FTP server does not exist,
an attempt to establish a connection is made. The file contents is then
transferred to the client. Note that the method does not create
a local copy of the file, only the file contents is retrieved. If required,
the contents must explicitly be written to a local file.

---

## FTPClient:getFile()
Download a file from the FTP server.

```
:getFile( <cSourceFileName>, [<cTargetFileName>], [<bProgressBlock>] ) --> lSuccess
```

#### Parameters

**<cSourceFileName>
**

The parameter is a character string with the name of the file to be
downloaded from the FTP server. *<cSourceFileName>* must include 
the filename plus path information specified relative to the current 
directory on the server. Alternatively, the path may be specified 
as an absolute path.

**<cTargetFileName>
**

*<cTargetFileName>* is a character string which specifies the
file to be created on the local drive. The parameter must include 
the filename plus path information specified relative to the current 
directory. Alternatively, the path may be specified as an absolute 
path. *<cTargetName>* is optional and defaults to the filename
portion of the path assigned to *<cSourceFileName>*.

**<bProgressBlock>
**

The optional parameter *<bProgressBlock>* is a code block which
is evaluated while the file is downloaded from the FTP server.
The code block can be used for monitoring or visualizing the progress 
of the file transfer. The code block is evaluated with the following
parameters:

```
{|nRead, nTotal, oSelf| ... }
```
The first parameter *<nRead>* is the number of bytes already 
transferred from the server. The second parameter *<nTotal>* indicates 
the total number of bytes to download. *<oSelf>* is the FtpClient object 
which is downloading the file.

#### Return
The method returns .T. (true) when the file could be downloaded from
the FTP server, otherwise .F. (false) is returned.

#### Description
The method *:getFile()* transfers a file from the FTP server to
the local drive. When a connection to the FTP server does not exist,
an attempt to establish a connection is made. The file is 
then transferred to the client. If the local file specified in 
*<cTargetFileName>* already exists, it is overwritten. *:getFile()* 
can transfer files of arbitrary size.

---

## FTPClient:new()
Creates an instance of the FTPClient class.

```
:new( <cFtpServer> , ;
      <cUsername>  , ;
      <cPassword>  , ;
      [<cProxyUrl>] , ;
      [<nPort>]]        ) --> oFTPClient
```

#### Parameters

**<cFtpServer>
**

The parameter is a character string containing the DNS name or the IP
address of the FTP server to communicate with. Additionally a port
may be added seperated by a colon. For example:

```
ftp.alaska-software.com:21     DNS name
199.288.377.466:21             IP address in dotted octet notation
```

**<cUsername>
**

A character string holding a user name known by the FTP server must be
passed as second parameter. The string is case insensitive.

**<cPassword>
**

The password of the user must be passed as character string. This string
is case sensitive.

**<cProxyUrl>
**

When the FTP server is only accesible via a proxy server, the name or IP
address of the proxy server can be specified as a character string.

**<nPort>
**

This parameter specifies the port to which the FTPClient tries to connect to.
The parameter *nPort* is overwriting the port number passed with the
parameter *cFTPServer*

#### Return
The method returns an instance of the FTPClient class.

---

## FTPClient:put()
Writes a character string into a file on the FTP server.

```
:put( <cFilename>, <cContents> ) --> lSuccess
```

#### Parameters

**<cFilename>
**

The parameter is a character string holding the name of the file to be
created on the FTP server. *<cFilename>* must
include the file name plus path information relative to the current 
directory. Alternatively, the path may be specified as an absolute 
path.

**<cContents>
**

This is a character string holding the data to be written to
*<cFilename>*.

#### Return
The method returns .T. (true) when the file could be created on the
FTP server, otherwise .F. (false) is returned.

#### Description
This method uploads a character string from a client computer to an FTP
server and stores it in a file on the server. The string may contain textual
or binary data. When a connection to the FTP server does not exist,
an attempt to establish a connection is made. The string is then
transferred to the server and written into the file *<cFilename>*.
An existing file will be overwritten.

---

## FTPClient:putFile()
Upload a file to the FTP server.

```
:putFile( <cSourceFileName>, [<cTargetFileName>], [<bProgressBlock>] ) --> lSuccess
```

#### Parameters

**<cSourceFileName>
**

The parameter is a character string with the name of the file to be
uploaded to the FTP server. *<cSourceFileName>* must include 
the filename plus path information specified relative to the current 
directory on the local drive. Alternatively, the path may be specified 
as an absolute path.

**<cTargetFileName>
**

*<cTargetFileName>* is a character string which specifies the
file to be created on the FTP server. The parameter must include 
the filename plus path information specified relative to the current 
directory. Alternatively, the path may be specified as an absolute 
path. *<cTargetName>* is 
optional and defaults to the filename portion of the path assigned 
to *<cSourceFileName>*.

**<bProgressBlock>
**

The optional parameter *<bProgressBlock>* is a code block which is
evaluated while the file is uploaded to the FTP server.
The code block can be used for monitoring or visualizing the progress 
of the file transfer. The code block is evaluated with the following
parameters:

```
{|nSent, nTotal, oSelf| ... }
```
The first parameter *<nSent>* is the number of bytes already uploaded
to the server. The second parameter *<nTotal>* indicates the number
of bytes to upload and is equal to the file size of *<cSourceFileName>*.
*<oSelf>* is the FtpClient object which is uploading the file.

#### Return
The method returns .T. (true) when the file could be uploaded to
the FTP server, otherwise .F. (false) is returned.

#### Description
The method *:putFile()* transfers a file from a local drive 
to the FTP server. When a connection to the FTP server does not exist,
an attempt to establish a connection is made. The file is 
then transferred to the FTP server. *:putFile()* can transfer files 
of arbitrary size.

---

## FTPClient:removeDir()
Remove a directory on the FTP server.

```
:removeDir( <cPath> ) --> lSuccess
```

#### Parameters

**<cPath>
**

The parameter is a character string with the name of the directory to be
removed on the FTP server. *<cDirName>* must include the directory name
plus path information specified relative to the current directory on
the server. Alternatively, the path may be specified as an absolute
path.

#### Return
The method returns .T. (true) when the directory could be removed on the
FTP server, otherwise .F. (false) is returned.

#### Description
The method *:removeDir()* removes the specified directory on the FTP
server.

---

## FTPClient:setTransferMode()
Set the mode with which the transfer is performed.

```
:setTransferMode( <nMode> ) --> self
```

#### Parameters

**<nMode>
**

This parameter controls how the transaction is performed.
One #define constant from the ASINET.CH file must be used:

| Constant | Description |
|---|---|
| *) default |  |
| FTP_TRANSFER_TYPE_ASCII | Transfers the file using FTP ASCII, Type A, transfer method. Control and formatting data is converted to local equivalents |
| FTP_TRANSFER_TYPE_BINARY | Transfers the file using FTP Image, Type I, transfer method. The file is transferred exactly as it exists with no changes. This is the default transfer method. |
| FTP_TRANSFER_TYPE_UNKNOWN *) | File is transferred in binary mode |

#### Return
This method returns the object of the class.

#### Description
With this method the transfer mode, with which the transfer is performed,
may be set. Basically there are two techniques for this. In binary mode each
byte is transferred exactly as it is. This mode is used for transferring data
which must not be changed in any way. The ascii mode is used for transferring
textual data where formatting characters may be changed to local settings.

---

## Misc
Some utility functions.

---

## FromBase64()
Decodes a base64 encoded string.

The function is **deprecated.** Use the function
Base642Bin()
instead.

```
FromBase64( <cString> ) --> cDecodedString
```

#### See also
ToBase64()
 

ToQP()
 

FromQP()
 

UUEncode()
 

UUDecode()

---

## FromQP()
Decodes a "quoted-printable" encoded string.

The function is **deprecated.** Use the function
QP2Bin()
instead.

```
FromQP( <cString> ) --> cDecodedString
```

#### See also
ToBase64()
 

FromBase64()
 

ToQP()
 

UUEncode()
 

UUDecode()

---

## GetCgiString()
Retrieve a cgi string from a HtmlFormElement object

```
GetCgiString( <oHtmlFormElement> ) --> cCgiString
```

#### Parameters

**<oHtmlFormElement>
**

This is the form element from which the cgi string is retrieved.

#### Return
The extracted cgi string.

#### Description
The method returns a Cgi encoded string containing a list of all valid
name/value attributes of HTML elements that are embedded in the
<form>..</form> tags. This string is needed when using the method "POST"
with the function LoadFromUrl.

The validation rules for including the attribute
contents of embedded controls in the result string are as follows:

The control must have a valid name.

The control must not be disabled.

The first submit button having the Value attribute set is recognized.
If there are more submit buttons with a value, they are ignored.

A checkbox control must have the value "ON".

A radiobutton must have the value "ON".

A select control is included when it has a valid Name attribute set. The
value of a select element is a comma separated list of all option elements
within the select control which have the attribute "SELECTED" set.

File controls are not supported.

Object controls are not supported.

A reset button is never included in the result string.

All hidden input elements which have a valid Name and Value attribute
are included in the result string.

#### See also
LoadFromUrl()

#### File info

**Static library**

ASINET10.LIB

**Dynamic library**

ASINET10.DLL

---

## ToBase64()
Converts a string to a base64 encoded string.

The function is **deprecated.** Use the function
Bin2Base64()
instead.

```
ToBase64( <cString> ) --> cEncodedString
```

#### See also
FromBase64()
 

ToQP()
 

FromQP()
 

UUEncode()
 

UUDecode()

---

## ToQP()
Transforms the passed string to a "quoted-printable" encoded string.

The function is **deprecated.** Use the function
Bin2QP()
instead.

```
ToQP( <cString> ) --> cEncodedString
```

#### See also
ToBase64()
 

FromBase64()
 

FromQP()
 

UUEncode()
 

UUDecode()

---

## UUDecode()
Decodes a string which is uuencoded.

The function is **deprecated.** Use the function
UUE2Bin()
instead.

```
UUDecode( <cString> ) --> cDecodedString
```

#### See also
ToBase64()
 

FromBase64()
 

ToQP()
 

FromQP()
 

UUEncode()

---

## UUEncode()
Transforms a string to a "uuencoded" string.

The function is **deprecated.** Use the function
Bin2UUE()
instead.

```
UUEncode( <cString> ) --> cEncodedString
```

#### See also
ToBase64()
 

FromBase64()
 

ToQP()
 

FromQP()
 

UUDecode()