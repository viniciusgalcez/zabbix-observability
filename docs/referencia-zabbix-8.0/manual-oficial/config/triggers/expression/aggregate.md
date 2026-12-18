<!-- Fonte: https://www.zabbix.com/documentation/current/en/manual/config/triggers/expression/aggregate | Zabbix 8.0 | capturado em 2026-12-18 -->
> Fonte oficial: <https://www.zabbix.com/documentation/current/en/manual/config/triggers/expression/aggregate> · Zabbix 8.0 · capturado em 2026-12-18

# Aggregate functions

Except where stated otherwise, all functions listed here are supported in:

- [Trigger expressions](../expression.md)
- [Calculated item formulas](../../items/itemtypes/calculated.md)
- [Expression macros](../../macros/expression_macros.md)

Aggregate functions can work with either:

- history of items, for example, `min(/host/key,1h)`
- [foreach functions](aggregate/foreach.md) as
  the only parameter, for example, `min(last_foreach(/*/key))` (only in calculated item formulas; to use in triggers reference the calculated item by its key)

The functions are listed without additional information. Click the function to see the full details.

| Function | Description |
| --- | --- |
| [avg](#avg) | The average value of an item within the defined evaluation period. |
| [bucket\_percentile](#bucket-percentile) | Calculates the percentile from the buckets of a histogram. |
| [count](#count) | The count of values in an array returned by a foreach function. |
| [histogram\_quantile](#histogram-quantile) | Calculates the Ï-quantile from the buckets of a histogram. |
| [item\_count](#item-count) | The count of existing items in configuration that match the filter criteria. |
| [kurtosis](#kurtosis) | The "tailedness" of the probability distribution in collected values within the defined evaluation period. |
| [mad](#mad) | The median absolute deviation in collected values within the defined evaluation period. |
| [max](#max) | The highest value of an item within the defined evaluation period. |
| [min](#min) | The lowest value of an item within the defined evaluation period. |
| [skewness](#skewness) | The asymmetry of the probability distribution in collected values within the defined evaluation period. |
| [stddevpop](#stddevpop) | The population standard deviation in collected values within the defined evaluation period. |
| [stddevsamp](#stddevsamp) | The sample standard deviation in collected values within the defined evaluation period. |
| [sum](#sum) | The sum of collected values within the defined evaluation period. |
| [sumofsquares](#sumofsquares) | The sum of squares in collected values within the defined evaluation period. |
| [varpop](#varpop) | The population variance of collected values within the defined evaluation period. |
| [varsamp](#varsamp) | The sample variance of collected values within the defined evaluation period. |

#### Common parameters

- `/host/key` is a common mandatory first parameter for the functions referencing the host item history.
- `(sec|#num)<:time shift>` is a common second parameter for the functions referencing the host item history, where:
  - **sec** - maximum [evaluation period](../expression.md#time-period) in seconds (time [suffixes](../../../appendix/suffixes.md) can be used).
  - **#num** - maximum [evaluation range](../expression.md#time-period) in latest collected values (if preceded by a hash mark).
  - **time shift** (optional) allows the evaluation point to be moved back in time.
    See [more details](../expression.md#time-shift) on specifying time shift.

### Function details

Some general notes on function parameters:

- Function parameters are separated by a comma
- Optional function parameters (or parameter parts) are indicated by
  `<` `>`
- Function-specific parameters are described with each function
- `/host/key` and `(sec|#num)<:time shift>` parameters must never be
  quoted

##### avg(/host/key,(sec|#num)<:time shift>)

The average value of an item within the defined evaluation period.  
Supported value types: *Float*, *Integer*.  
Supported [foreach functions](aggregate/foreach.md): *avg\_foreach*, *count\_foreach*, *exists\_foreach*, *last\_foreach*, *max\_foreach*, *min\_foreach*, *sum\_foreach*.

Parameters: see [common parameters](#common-parameters).

Time shift is useful when there is a need to compare the current average value with the average value some time ago.

Examples:

```default
avg(/host/key,1h) #calculate the average value for the last hour until now
avg(/host/key,#5) #calculate the average value of the five latest values
avg(/host/key,1h:now-1d) #calculate the average value for an hour from 25 hours ago to 24 hours ago from now
avg(last_foreach(/*/system.cpu.load[,avg1]?[group="MySQL Servers"])) #calculate the average processor load for all MySQL servers
avg(/host/proc.num,5m)>300 #trigger if the average number of processes in the last 5 minutes has been above 300
```

##### bucket\_percentile(item filter,time period,percentage)

Calculates the percentile from the buckets of a histogram.

Parameters:

- **item filter** - see [item filter](aggregate/foreach.md#item-filter-syntax);
- **time period** - see [time period](aggregate/foreach.md#time-period);
- **percentage** - percentage (0-100).

Comments:

- Supported only in calculated items;
- This function is an alias for `histogram_quantile(percentage/100, bucket_rate_foreach(item filter, time period, 1))`.

Examples:

```default
bucket_percentile(/*/http_request_duration_seconds_bucket[*],5m,95) #calculate the 95th percentile response time over 5 minutes
bucket_percentile(/*/apiserver_request_duration_seconds_bucket[*],10m,99) #calculate the 99th percentile API latency
```

##### count(func\_foreach(item filter,<time period>),<operator>,<pattern>)

The count of values in an array returned by a foreach function.  
Supported [foreach functions](aggregate/foreach.md): *avg\_foreach*, *count\_foreach*, *exists\_foreach*, *last\_foreach*, *max\_foreach*, *min\_foreach*, *sum\_foreach*.

Parameters:

- **func\_foreach** - foreach function for which the number of returned values should be counted. See [foreach functions](aggregate/foreach.md) for details. Note that count\_foreach and bucket\_rate\_foreach support [additional parameters](aggregate/foreach.md#additional-parameters).
- **item filter** - see [item filter](aggregate/foreach.md#item-filter-syntax);
- **time period** - see [time period](aggregate/foreach.md#time-period);
- **operator** (must be double-quoted). Supported `operators`:  
  *eq* - equal  
  *ne* - not equal  
  *gt* - greater  
  *ge* - greater or equal  
  *lt* - less  
  *le* - less or equal  
  *like* - matches if contains pattern (case-sensitive)  
  *bitand* - bitwise AND  
  *regexp* - case-sensitive match of the regular expression given in `pattern`  
  *iregexp* - case-insensitive match of the regular expression given in `pattern`
- **pattern** - the required pattern (string arguments must be double-quoted); supported if *operator* is specified in the third parameter.

Comments:

- Using **count()** with a history-related foreach function (max\_foreach, avg\_foreach, etc.) may lead to performance implications, whereas using **exists\_foreach()**, which works only with configuration data, will not have such effect.
- Optional parameters *operator* or *pattern* can't be left empty after a comma, only fully omitted.
- With *bitand* as the third parameter, the fourth `pattern` parameter can be specified as two numbers, separated by '/': **number\_to\_compare\_with/mask**. count() calculates "bitwise AND" from the value and the *mask* and compares the result to *number\_to\_compare\_with*. If the result of "bitwise AND" is equal to *number\_to\_compare\_with*, the value is counted.  
  If *number\_to\_compare\_with* and *mask* are equal, only the *mask* need be specified (without '/').
- With *regexp* or *iregexp* as the third parameter, the fourth `pattern` parameter can be an ordinary or [global](../../regular_expressions.md#global-regular-expressions) (starting with '@') regular expression. In case of global regular expressions case sensitivity is inherited from global regular expression settings. For the purpose of regexp matching, float values will always be represented with 4 decimal digits after '.'. Also note that for large numbers difference in decimal (stored in database) and binary (used by Zabbix server) representation may affect the 4th decimal digit.

Examples:

```default
count(max_foreach(/*/net.if.in[*],1h)) #calculate the number of net.if.in items that received data in the last hour until now
count(last_foreach(/*/vfs.fs.size[*,pused]),"gt",95) #calculate the number of file systems with over 95% of disk space used
```

##### histogram\_quantile(quantile,bucket1,value1,bucket2,value2,...)

Calculates the Ï-quantile from the buckets of a histogram.  
Supported [foreach function](aggregate/foreach.md): *bucket\_rate\_foreach*.

Parameters:

- **quantile** - 0 â¤ Ï â¤ 1;
- **bucketN, valueN** - manually entered pairs (>=2) of parameters or the response of [bucket\_rate\_foreach](aggregate/foreach.md).

Comments:

- Supported only in calculated items;
- Functionally corresponds to '[histogram\_quantile](https://prometheus.io/docs/prometheus/latest/querying/functions/#histogram-quantile)' of PromQL;
- Returns -1 if values of the last 'Infinity' bucket (*"+inf"*) are equal to 0.

Examples:

```default
histogram_quantile(0.75,1.0,last(/host/rate_bucket[1.0]),"+Inf",last(/host/rate_bucket[Inf]))
histogram_quantile(0.5,bucket_rate_foreach(//item_key,30s))
```

##### item\_count(item filter)

The count of existing items in configuration that match the filter criteria.  
Supported value type: *Integer*.

Parameter:

- **item filter** - criteria for item selection, allows referencing by host group, host, item key, and tags. Wildcards are supported. See [item filter](aggregate/foreach.md#item-filter-syntax) for more details.

Comments:

- Supported only in calculated items;
- Works as an alias for the *count(exists\_foreach(item\_filter))* function.

Examples:

```default
item_count(/*/agent.ping?[group="Host group 1"]) #calculate the number of hosts with the agent.ping item in "Host group 1"
```

##### kurtosis(/host/key,(sec|#num)<:time shift>)

The "tailedness" of the probability distribution in collected values within the defined evaluation period. See also: [Kurtosis](https://en.wikipedia.org/wiki/Kurtosis).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
kurtosis(/host/system.cpu.util[,user],5m)>5 #trigger on sharp spikes of CPU utilization over 5 minutes
```

##### mad(/host/key,(sec|#num)<:time shift>)

The median absolute deviation in collected values within the defined evaluation period. See also: [Median absolute deviation](https://en.wikipedia.org/wiki/Median_absolute_deviation).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
last(/host/system.cpu.util[,user])>avg(/host/system.cpu.util[,user],1h)+3*mad(/host/system.cpu.util[,user],1h) #trigger if the last CPU utilization value is statistically significant
```

##### max(/host/key,(sec|#num)<:time shift>)

The highest value of an item within the defined evaluation period.  
Supported value types: *Float*, *Integer*.  
Supported [foreach functions](aggregate/foreach.md): *avg\_foreach*, *count\_foreach*, *exists\_foreach*, *last\_foreach*, *max\_foreach*, *min\_foreach*, *sum\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
max(/host/key,1h) - min(/host/key,1h) #calculate the difference between the maximum and minimum values within the last hour until now (the delta of values)
max(last_foreach(/*/vfs.fs.size[*,pused]?[group="Linux servers"])) #return the highest disk usage across all Linux servers
```

##### min(/host/key,(sec|#num)<:time shift>)

The lowest value of an item within the defined evaluation period.  
Supported value types: *Float*, *Integer*.  
Supported [foreach functions](aggregate/foreach.md): *avg\_foreach*, *count\_foreach*, *exists\_foreach*, *last\_foreach*, *max\_foreach*, *min\_foreach*, *sum\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
max(/host/key,1h) - min(/host/key,1h) #calculate the difference between the maximum and minimum values within the last hour until now (the delta of values)
min(last_foreach(/*/vfs.file.contents["/sys/class/net/enp0s3/operstate"]?[group="Linux servers"])) #return the minimum operational state for any interface across all Linux servers
```

##### skewness(/host/key,(sec|#num)<:time shift>)

The asymmetry of the probability distribution in collected values within the defined evaluation period. See also: [Skewness](https://en.wikipedia.org/wiki/Skewness).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
skewness(/host/vm.memory.size[used],5m)<-20 #trigger on sudden negative drops indicating crashes/restarts
```

##### stddevpop(/host/key,(sec|#num)<:time shift>)

The population standard deviation in collected values within the defined evaluation period. See also: [Standard deviation](https://en.wikipedia.org/wiki/Standard_deviation).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
stddevpop(/host/system.cpu.util[,user],10m)>7 #trigger if CPU usage fluctuates heavily (population standard deviation is above 7 over 10 minutes)
```

##### stddevsamp(/host/key,(sec|#num)<:time shift>)

The sample standard deviation in collected values within the defined evaluation period. See also: [Standard deviation](https://en.wikipedia.org/wiki/Standard_deviation).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

At least two data values are required for this function to work.

Examples:

```default
stddevsamp(/host/system.cpu.util[,user],10m)>7 #trigger if CPU usage fluctuates heavily (sample standard deviation is above 7 over 10 minutes)
```

##### sum(/host/key,(sec|#num)<:time shift>)

The sum of collected values within the defined evaluation period.  
Supported value types: *Float*, *Integer*.  
Supported [foreach functions](aggregate/foreach.md): *avg\_foreach*, *count\_foreach*, *exists\_foreach*, *last\_foreach*, *max\_foreach*, *min\_foreach*, *sum\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
sum(last_foreach(/*/net.if.in[*]?[group="Linux servers"])) #calculate the total incoming network traffic for all Linux servers
sum(last_foreach(/*/vfs.fs.size[/,total]?[group="MySQL Servers"])) #calculate the total disk space for all MySQL servers
sum(last_foreach(/*/net.dns[*,*,*])) #calculate the total number of successful DNS checks
```

##### sumofsquares(/host/key,(sec|#num)<:time shift>)

The sum of squares in collected values within the defined evaluation period.  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
sumofsquares(/host/calculated.net.if.rate,1m) #the sum of squares for the network traffic rate (incoming vs outgoing)
sumofsquares(last_foreach(/*/net.if.in[*]?[group="Linux servers"])) #the sum of squares for latest incoming network traffic values across all Linux servers
```

##### varpop(/host/key,(sec|#num)<:time shift>)

The population variance of collected values within the defined evaluation period. See also: [Variance](https://en.wikipedia.org/wiki/Variance).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

Examples:

```default
varpop(/host/system.cpu.util[,user],10m)>50 #trigger if CPU usage fluctuates heavily (variance is above 50 over 10 minutes)
```

##### varsamp(/host/key,(sec|#num)<:time shift>)

The sample variance of collected values within the defined evaluation period. See also: [Variance](https://en.wikipedia.org/wiki/Variance).  
Supported value types: *Float*, *Integer*.  
Supported [foreach function](aggregate/foreach.md): *last\_foreach*.

Parameters: see [common parameters](#common-parameters).

At least two data values are required for this function to work.

Examples:

```default
varsamp(/host/system.cpu.util[,user],10m)>50 #trigger if CPU usage fluctuates heavily (sample variance is above 50 over 10 minutes)
```

See [all supported functions](../expression.md#functions).
