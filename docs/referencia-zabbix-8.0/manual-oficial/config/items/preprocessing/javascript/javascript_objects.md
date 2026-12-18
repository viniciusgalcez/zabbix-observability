<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing/javascript/javascript_objects | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing/javascript/javascript_objects> · Zabbix 8.0 · capturado em 2026-12-18

# Additional JavaScript objects

### Overview

This section describes Zabbix additions to the JavaScript language implemented with Duktape, and supported [global JavaScript functions](#global-javascript-functions).

Do not use undeclared assignments in preprocessing JavaScript, as they create implicit globals that may persist beyond the current execution.
Use `var` to declare local variables instead.
See also: [Known issues](../../../../installation/known_issues.md#preprocessing--global-variables-are-unsafe).

### Built-in objects

#### Zabbix

The Zabbix object provides interaction with the internal Zabbix functionality.

| Method | Description |
| --- | --- |
| `log(loglevel, message)` | Writes <message> into Zabbix log using <loglevel> log level (see configuration file DebugLevel parameter). |

Example:

```default
Zabbix.log(3, "this is a log entry written with 'Warning' log level")
```

You may use the following aliases:

| Alias | Alias to |
| --- | --- |
| console.log(object) | Zabbix.log(4, JSON.stringify(object)) |
| console.warn(object) | Zabbix.log(3, JSON.stringify(object)) |
| console.error(object) | Zabbix.log(2, JSON.stringify(object)) |

The total size of all logged messages is limited to 8 MB per script execution.

| Method | Description |
| --- | --- |
| `sleep(delay)` | Delay JavaScript execution by `delay` milliseconds. |

Example (delay execution by 15 seconds):

```default
Zabbix.sleep(15000)
```

#### HttpRequest

This object encapsulates a cURL handle, allowing simple HTTP requests to be made.
Errors are thrown as exceptions.

The initialization of multiple `HttpRequest` objects is limited to 10 per script execution.

To construct an `HttpRequest` object, use the `new HttpRequest(options)` syntax.
The optional `options` (JSON object) parameter specifies TLS certificate verification settings that apply to all requests sent with this object:

| Property | Type | Description |
| --- | --- | --- |
| `SSLVerifyPeer` | boolean | Verify that the web server certificate is signed by a trusted certificate authority (CA). The certificate is checked against the default CA certificates of the cURL library (normally, the system-wide CA store) on the host that runs the script; the `SSLCALocation` configuration parameter is not used. Defaults to false if omitted. |
| `SSLVerifyHost` | boolean | Verify that the Common Name field or the Subject Alternate Name field of the web server certificate matches the host name in the request URL. Defaults to false if omitted. |

Property names are case-sensitive, and other properties are ignored.
Property values are converted to boolean, so any non-empty string, including "false", enables the option; when using macro values or webhook parameters, compare them explicitly (for example, `SSLVerifyPeer: params.verify === 'true'`).
The settings cannot be changed after the object is created.
If certificate verification fails, the request method throws an error.

By default, `HttpRequest` does not verify the TLS certificate of the web server.
Without verification, the connection is still encrypted, but nothing guarantees that the server is the intended one, so the communication can be intercepted or altered by a man-in-the-middle attack.
It is strongly recommended to enable both `SSLVerifyPeer` and `SSLVerifyHost`.

Example:

```
var request = new HttpRequest({SSLVerifyPeer: true, SSLVerifyHost: true});
var response = request.get('https://example.com/api/status');
```

The following methods are supported with the `HttpRequest` object:

| Method | Description |
| --- | --- |
| `addHeader(value)` | Adds HTTP header field. This field is used for all following requests until cleared with the `clearHeader()` method. The total length of header fields that can be added to a single `HttpRequest` object is limited to 128 Kbytes (special characters and header names included). |
| `clearHeader()` | Clears HTTP header. If no header fields are set, `HttpRequest` will set Content-Type to application/json if the data being posted is JSON-formatted; text/plain otherwise. |
| `connect(url)` | Sends HTTP CONNECT request to the URL and returns the response. |
| `customRequest(method, url, data)` | Allows specifying any HTTP method in the first parameter. Sends the method request to the URL with optional *data* payload and returns the response. |
| `delete(url, data)` | Sends HTTP DELETE request to the URL with optional *data* payload and returns the response. |
| `getHeaders(<asArray>)` | Returns the object of received HTTP header fields. The `asArray` parameter may be set to "true" (e.g., `getHeaders(true)`), "false" or be undefined. If set to "true", the received HTTP header field values will be returned as arrays; this should be used to retrieve the field values of multiple same-name headers. If not set or set to "false", the received HTTP header field values will be returned as strings. |
| `get(url, data)` | Sends HTTP GET request to the URL with optional *data* payload and returns the response. |
| `head(url)` | Sends HTTP HEAD request to the URL and returns the response. |
| `options(url)` | Sends HTTP OPTIONS request to the URL and returns the response. |
| `patch(url, data)` | Sends HTTP PATCH request to the URL with optional *data* payload and returns the response. |
| `put(url, data)` | Sends HTTP PUT request to the URL with optional *data* payload and returns the response. |
| `post(url, data)` | Sends HTTP POST request to the URL with optional *data* payload and returns the response. |
| `getStatus()` | Returns the status code of the last HTTP request. |
| `setProxy(proxy)` | Sets HTTP proxy to "proxy" value. If this parameter is empty, then no proxy is used. |
| `setHttpAuth(bitmask, username, password)` | Sets enabled HTTP authentication methods (HTTPAUTH\_BASIC, HTTPAUTH\_DIGEST, HTTPAUTH\_NEGOTIATE, HTTPAUTH\_NTLM, HTTPAUTH\_NONE) in the 'bitmask' parameter. The HTTPAUTH\_NONE flag allows you to disable HTTP authentication. Examples: `request.setHttpAuth(HTTPAUTH_NTLM | HTTPAUTH_BASIC, username, password)` `request.setHttpAuth(HTTPAUTH_NONE)` |
| `trace(url, data)` | Sends HTTP TRACE request to the URL with optional *data* payload and returns the response. |

Example:

```
try {
    Zabbix.log(4, 'jira webhook script value='+value);

    var result = {
        'tags': {
            'endpoint': 'jira'
        }
    },
    params = JSON.parse(value),
    req = new HttpRequest({SSLVerifyPeer: true, SSLVerifyHost: true}),
    fields = {},
    resp;

    req.addHeader('Content-Type: application/json');
    req.addHeader('Authorization: Basic '+params.authentication);

    fields.summary = params.summary;
    fields.description = params.description;
    fields.project = {"key": params.project_key};
    fields.issuetype = {"id": params.issue_id};
    resp = req.post('https://jira.example.com/rest/api/2/issue/',
        JSON.stringify({"fields": fields})
    );

    if (req.getStatus() != 201) {
        throw 'Response code: '+req.getStatus();
    }

    resp = JSON.parse(resp);
    result.tags.issue_id = resp.id;
    result.tags.issue_key = resp.key;
} catch (error) {
    Zabbix.log(4, 'jira issue creation failed json : '+JSON.stringify({"fields": fields}));
    Zabbix.log(4, 'jira issue creation failed : '+error);

    result = {};
}

return JSON.stringify(result);
```

#### XML

The XML object allows the processing of XML data in the item and low-level discovery preprocessing and webhooks.

In order to use XML object, server/proxy must be compiled with libxml2 support.

| Method | Description |
| --- | --- |
| `XML.query(data, expression)` | Retrieves node content using XPath. Returns null if node is not found. **expression** - an XPath expression; **data** - XML data as a string. |
| `XML.toJson(data)` | Converts data in XML format to JSON. |
| `XML.fromJson(object)` | Converts data in JSON format to XML. |

Example:

*Input:*

```
<menu>
    <food type = "breakfast">
        <name>Chocolate</name>
        <price>$5.95</price>
        <description></description>
        <calories>650</calories>
    </food>
</menu>
```

*Output:*

```
{
    "menu": {
        "food": {
            "@type": "breakfast",
            "name": "Chocolate",
            "price": "$5.95",
            "description": null,
            "calories": "650"
        }
    }
}
```

##### Serialization rules

XML to JSON conversion will be processed according to the following rules (for JSON to XML conversions reversed rules are applied):

1. XML attributes will be converted to keys that have their names prepended with '@'.

Example:

*Input:*

```
<xml foo="FOO">
  <bar>
    <baz>BAZ</baz>
  </bar>
</xml>
```

*Output:*

```
{
  "xml": {
    "@foo": "FOO",
    "bar": {
      "baz": "BAZ"
    }
  }
}
```

2. Self-closing elements (<foo/>) will be converted as having 'null' value.

Example:

*Input:*

```
<xml>
  <foo/>
</xml>
```

*Output:*

```
{
  "xml": {
    "foo": null
  }
}
```

3. Empty attributes (with "" value) will be converted as having empty string ('') value.

Example:

*Input:*

```
<xml>
  <foo bar="" />
</xml>
```

*Output:*

```
{
  "xml": {
    "foo": {
      "@bar": ""
    }
  }
}
```

4. Multiple child nodes with the same element name will be converted to a single key that has an array of values as its value.

Example:

*Input:*

```
<xml>
  <foo>BAR</foo>
  <foo>BAZ</foo>
  <foo>QUX</foo>
</xml>
```

*Output:*

```
{
  "xml": {
    "foo": ["BAR", "BAZ", "QUX"]
  }
}
```

5. If a text element has no attributes and no children, it will be converted as a string.

Example:

*Input:*

```
<xml>
    <foo>BAZ</foo>
</xml>
```

*Output:*

```
{
  "xml": {
    "foo": "BAZ"
   }
}
```

6. If a text element has no children but has attributes, text content will be converted to an element with the key '#text' and content as a value; attributes will be converted as described in the serialization rule 1.

Example:

*Input:*

```
<xml>
  <foo bar="BAR">
    BAZ
  </foo>
</xml>
```

*Output:*

```
{
  "xml": {
    "foo": {
      "@bar": "BAR",
      "#text": "BAZ"
    }
  }
}
```

### Global JavaScript functions

Additional global JavaScript functions have been implemented with Duktape:

- `btoa(data)` - encodes the data to base64 string.
- `atob(base64_string)` - decodes base64 string as Uint8Array buffer.

```
try {
    b64 = btoa("test string");
    buffer = atob(b64);

    // Note that decoding logic depends on the data format of the buffer.
    decoded = String.fromCharCode.apply(this, [].slice.call(buffer));
} 
catch (error) {
    return {'error.name' : error.name, 'error.message' : error.message};
}
```

- `md5(data)` - calculates the MD5 hash of the data.
- `sha256(data)` - calculates the SHA256 hash of the data.
- `hmac('<hash type>',key,data)` - returns a HMAC hash as a hex-formatted string; `md5` and `sha256` are supported as the `hash type`; the `key` and `data` parameters support binary data.

  Examples:

  - `hmac('md5',key,data)`
  - `hmac('sha256',key,data)`
- `sign(hash,key,data)` - returns calculated signature (RSA signature with SHA-256) as a string, where:  
  **hash** - only `sha256` is allowed; otherwise, an error is thrown.  
  **key** - the private key.
  It should correspond to PKCS#1 or PKCS#8 standard.
  The key can be provided in different forms:

  - with spaces instead of newlines
  - with escaped or non-escaped `\n` instead of newlines
  - without any newlines as a single-line string
  - as a JSON-formatted string

  The key also can be loaded from a user macro/secret macro/vault.

  **data** - the data that will be signed.
  It can be a string (binary data also supported) or buffer (Uint8Array/ArrayBuffer).

  Example:

  - `sign('sha256',key,data)`

  OpenSSL or GnuTLS is used to calculate the signatures.
  If Zabbix was built without any of these encryption libraries, an error will be thrown ('missing OpenSSL or GnuTLS library').
