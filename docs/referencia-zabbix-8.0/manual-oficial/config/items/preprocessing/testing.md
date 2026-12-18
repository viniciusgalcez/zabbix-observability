<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing/testing | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/items/preprocessing/testing> · Zabbix 8.0 · capturado em 2026-12-18

# Preprocessing testing

### Testing

Testing preprocessing steps is useful to make sure that complex
preprocessing pipelines yield the results that are expected from them,
without waiting for the item value to be received and preprocessed.

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/test_item_steps.png)

It is possible to test:

- against a hypothetical value
- against a real value from a host

Each preprocessing step can be tested individually as well as all steps
can be tested together. When you click the *Test* or *Test all steps*
button respectively in the Actions block, a testing window is opened.

##### Testing hypothetical value

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/test_item_p.png)

| Parameter | Description |
| --- | --- |
| *Get value from host* | If you want to test a hypothetical value, leave this checkbox unmarked. See also: [Testing real value](#testing-real-value). |
| *Value* | Enter the input value to test. Clicking in the parameter field or on the view/edit button  will open a text area window for entering the value or code block. |
| *Not supported* | Mark this checkbox to test an unsupported value. This option is useful to test the *Check for not supported value* preprocessing step. |
| *Error* | Enter the error text. This field is enabled when *Get value from host* is unchecked, but *Not supported* is checked. If *Get value from host* is checked, this field gets filled with the actual error message (read-only) from the host. |
| *Time* | Time of the input value is displayed: `now` (read-only). |
| *Previous value* | Enter a previous input value to compare to. Only for *Change* and *Throttling* preprocessing steps. |
| *Previous time* | Enter the previous input value time to compare to. Only for *Change* and *Throttling* preprocessing steps. The default value is based on the 'Update interval' field value of the item (if '1m', then this field is filled with `now-1m`). If nothing is specified or the user has no access to the host, the default is `now-30s`. |
| *Macros* | If any macros are used, they are listed along with their values. The values are editable for testing purposes, but the changes will only be saved within the testing context. |
| *End of line sequence* | Select the end of line sequence for multiline input values: **LF** - LF (line feed) sequence **CRLF** - CRLF (carriage-return line-feed) sequence. |
| *Preprocessing steps* | Preprocessing steps are listed; the testing result is displayed for each step after the *Test* button is clicked. Test results are truncated to a maximum size of 512KB when sent to the frontend. Test results can be copied (not more than the truncated 512KB). If a result is truncated, a warning icon is displayed. The warning description is displayed on mouseover. Note that data larger than 512KB is still processed fully by Zabbix server. If the step failed in testing, an error icon is displayed. The error description is displayed on mouseover. In case "Custom on fail" is specified for the step and that action is performed, a new line appears right after the preprocessing test step row, showing what action was done and what outcome it produced (error or value). |
| *Result* | The final result of testing preprocessing steps is displayed in all cases when all steps are tested together (when you click the *Test all steps* button). The type of conversion to the value type of the item is also displayed, for example, `Result converted to Numeric (unsigned)`. Test results are truncated to a maximum size of 512KB when sent to the frontend. The final result can be copied (not more than the truncated 512KB). If a result is truncated, a warning icon is displayed. The warning description is displayed on mouseover. Note that data larger than 512KB is still processed fully by Zabbix server. |

Click *Test* to see the result after each preprocessing step.

Test values are stored between test sessions for either individual steps
or all steps, allowing the user to change preprocessing steps or item
configuration and then return to the testing window without having to
re-enter information. Values are lost on a page refresh though.

The testing is done by Zabbix server. The frontend sends a corresponding
request to the server and waits for the result. The request contains the
input value and preprocessing steps (with expanded user macros). For
*Change* and *Throttling* steps, an optional previous value and time can
be specified. The server responds with results for each preprocessing
step.

All technical errors or input validation errors are displayed in the
error box at the top of the testing window.

##### Testing real value

To test preprocessing against a real value:

- Mark the *Get value from host* checkbox
- Enter or verify host parameters (host address, port, proxy name/no
  proxy) and item-specific details (such as SNMPv2 community or SNMPv3
  security credentials). These fields are context-aware:
  - The values are pre-filled when possible, i.e., for items
    requiring an agent, by taking the information from the selected
    agent interface of the host
  - The values have to be filled manually for template items
  - Plain-text macro values are resolved
  - Where the field value (or part of the value) is a secret or
    Vault macro, the field will be empty and has to be filled out manually. If any
    item parameter contains a secret macro value, the following
    warning message is displayed: "Item contains user-defined macros
    with secret values. Values of these macros should be entered
    manually."
  - The fields are disabled when not needed in the context of the
    item type (e.g., the host address and the proxy fields are
    disabled for calculated items)
- Click *Get value and test* to test the preprocessing

![](https://www.zabbix.com/documentation/current/assets/en/manual/config/items/test_item_p2.png)

If you have specified a value mapping in the [item configuration form](../item.md#configuration) (the *Show value* field), the item test dialog will show another line after the final result, named *Result with value map applied*.

Parameters that are specific to getting a real value from a host:

| Parameter | Description |
| --- | --- |
| *Get value from host* | Mark this checkbox to get a real value from the host. |
| *Host address* | Enter the host address. This field is automatically filled by the address of the item host interface. |
| *Port* | Enter the host port. This field is automatically filled by the port of item host interface. |
| *Additional fields for SNMP interfaces (SNMP version, SNMP community, Context name, etc.)* | See [Configuring SNMP monitoring](../itemtypes/snmp.md#step-2) for additional details on configuring an SNMP interface (v1, v2 and v3). These fields are automatically filled from the item host interface. |
| *Proxy* | Specify the proxy if the host is monitored by a proxy. This field is automatically filled by the proxy of the host (if any). |
| *Value* | Value retrieved from the host. Clicking in the parameter field or on the view/edit button  will open a text area window of the value or code block. Values are truncated to a maximum size of 512KB and only in the frontend. If a result is truncated, a warning icon is displayed. The warning description is displayed on mouseover. Note that data larger than 512KB is still processed fully by Zabbix server. |

For the rest of the parameters, see [Testing hypothetical
value](#testing-hypothetical-value) above.
