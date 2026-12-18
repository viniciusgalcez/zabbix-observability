<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/update | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/api/reference/regexp/update> · Zabbix 8.0 · capturado em 2026-12-18

# regexp.update

### Description

`object regexp.update(object/array regularExpressions)`

This method allows you to update existing global regular expressions.

This method is only available to *Super admin* user types.
Permissions to call the method can be revoked in user role settings. See
[User
roles](../../../web_interface/frontend_sections/users/user_roles.md)
for more information.

### Parameters

`(object/array)` Regular expression properties to be updated.

The `regexpid` property must be defined for each object, all other
properties are optional. Only the passed properties will be updated, all
others will remain unchanged.

Additionally to the [standard properties](object.md#expressions),
the method accepts the following parameters.

| Parameter | [Type](../../reference_commentary.md#data-types) | Description |
| --- | --- | --- |
| expressions | array | [Expressions](object.md#expressions) options. |

### Return values

`(object)` Returns an object containing the IDs of the updated regular
expressions under the `regexpids` property.

### Examples

#### Updating global regular expression for file systems discovery.

[Request](../../../api.md#performing-requests):

```
{
    "jsonrpc": "2.0",
    "method": "regexp.update",
    "params": {
        "regexpid": "1",
        "name": "File systems for discovery",
        "description": "Global regular expression used to discover and identify file systems on the monitored host",
        "test_string": "",
        "expressions": [
            {
                "expression": "^(btrfs|ext2|ext3|ext4|reiser|xfs|ffs|ufs|jfs|jfs2|vxfs|hfs|apfs|refs|zfs)$",
                "expression_type": "3",
                "case_sensitive": "0"
            },
            {
                "expression": "^(ntfs|fat32|fat16)$",
                "expression_type": "3",
                "case_sensitive": "0"
            }
        ]
    },
    "id": 1
}
```

Response:

```
{
    "jsonrpc": "2.0",
    "result": {
        "regexpids": [
            "1"
        ]
    },
    "id": 1
}
```

### Source

CRegexp::update() in *ui/include/classes/api/services/CRegexp.php*.
