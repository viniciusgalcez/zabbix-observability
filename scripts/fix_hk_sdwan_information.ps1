# fix_hk_sdwan_information.ps1
# Corrige severidade dos triggers HK SD-WAN para Information (priority=1)
# nos firewalls BGP, SCL, SPO, BRA, FIA, DEN.
#
# Fluxo:
#   1. Busca triggers HK por descricao via API (evita varrer todos os LLD)
#   2. Atualiza os que a API permite (triggers nao-discovered)
#   3. Para triggers "discovered" (LLD): UPDATE direto no PostgreSQL
#   4. Recarrega config cache do Zabbix server

param(
    [string]$ZabbixToken = $env:CAPRI_ZBX_API_TOKEN,
    [string]$ZabbixAPI   = "https://172.17.2.51/api_jsonrpc.php",
    [string]$DBHost      = "172.17.2.52",
    [string]$DBName      = "zabbix"
)

[Net.ServicePointManager]::ServerCertificateValidationCallback = {$true}
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$headers = @{Authorization="Bearer $ZabbixToken"}
$FW_IDS  = @("10724","10741","10758","11171","11173","11174")
$PMAP    = @{"0"="Not class.";"1"="Information";"2"="Warning";"3"="Average";"4"="High";"5"="Disaster"}

function zbx($method, $params) {
    $body = @{jsonrpc="2.0";method=$method;params=$params;id=1} | ConvertTo-Json -Depth 10 -Compress
    $r = Invoke-RestMethod -Uri $ZabbixAPI -Method Post -Body $body -ContentType "application/json" -Headers $headers
    if ($r.error) { throw "API error: $($r.error.data)" }
    return $r.result
}

# 1. Buscar triggers HK por descricao
Write-Host "=== 1. Triggers HK nos firewalls ==="
$allHk = @()
foreach ($term in @("health-check", "perda elevada", "health-check morto")) {
    $page = zbx "trigger.get" @{
        output = @("triggerid","description","priority","flags")
        selectHosts = @("host")
        hostids = $FW_IDS
        search = @{description=$term}
        searchCaseSensitive = $false
        limit = 500
    }
    $allHk += $page
}
$allHk    = $allHk | Sort-Object triggerid -Unique
$pendentes = $allHk | Where-Object { $_.priority -ne "1" }
Write-Host "Total HK: $($allHk.Count) | Ja Information: $(($allHk | Where-Object { $_.priority -eq '1' }).Count) | Pendentes: $($pendentes.Count)"

# 2. Atualizar via API (triggers nao-discovered aceitam trigger.update)
Write-Host "`n=== 2. Atualizando via API ==="
$apiOk = 0; $apiErr = @()
foreach ($t in $pendentes) {
    try {
        zbx "trigger.update" @{triggerid=$t.triggerid; priority=1} | Out-Null
        $apiOk++
    } catch {
        $apiErr += $t.triggerid
    }
}
Write-Host "  API: $apiOk ok | $($apiErr.Count) bloqueados (discovered)"

# 3. Triggers blocked = UPDATE direto no PostgreSQL
if ($apiErr.Count -gt 0) {
    Write-Host "`n=== 3. UPDATE direto no PostgreSQL ($($apiErr.Count) triggers) ==="
    $ids = $apiErr -join ","
    $sql = "UPDATE triggers SET priority = 1 WHERE triggerid IN ($ids); SELECT COUNT(*) AS corrigidos FROM triggers WHERE triggerid IN ($ids) AND priority = 1;"
    Write-Host "  SQL: $sql"
    Write-Host ""
    Write-Host "  Execute no servidor PostgreSQL (172.17.2.52):"
    Write-Host "    sudo -u postgres psql -d $DBName -c `"$sql`""
    Write-Host ""
    Write-Host "  E depois no servidor Zabbix (172.17.2.51):"
    Write-Host "    zabbix_server -R config_cache_reload"
}

# 4. Verificacao final via API
Write-Host "`n=== 4. Verificacao final ==="
$final = @()
foreach ($term in @("health-check","perda elevada","health-check morto")) {
    $f = zbx "trigger.get" @{output=@("triggerid","priority"); hostids=$FW_IDS; search=@{description=$term}; limit=500}
    $final += $f
}
$final = $final | Sort-Object triggerid -Unique
$distrib = $final | Group-Object priority | Sort-Object Name
foreach ($g in $distrib) {
    $status = if ($g.Name -eq "1") { "[OK]" } else { "[ERRO]" }
    Write-Host "  $status prio=$($g.Name) ($($PMAP[$g.Name])): $($g.Count)"
}
