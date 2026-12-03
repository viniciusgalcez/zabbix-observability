/**
 * Inventario porta <-> itens Zabbix (SW/FW ancla).
 * Le dumps MCP em agent-tools e cruza com chassis + uplinks.json.
 * Uso: node build_port_inventory.js
 */
const fs = require("fs");
const path = require("path");

const BASE = __dirname;
const AGENT_TOOLS = path.join(
  process.env.USERPROFILE || "",
  ".grok",
  "agent-host-daemon",
  "projects",
  "unrooted-3af90744-d2ad-42f2-8278-389bea5359ce",
  "agent-tools"
);
const UPLINKS = path.join(BASE, "..", "capri-topo-logica", "uplinks.json");
const NEIGHBORS = path.join(BASE, "neighbors-uplinks.json");

const HOSTS = {
  "BGP-CPD-SW01": {
    hostid: "10790",
    role: "sw",
    model: "CBS350-48P-4X",
    chassis: { ge: 48, teUnits: [1, 2, 3], tePerUnit: 4 },
    dumps: {
      oper: "a1ca09ab-f582-4efe-bec8-507ad2fff550.txt",
      bitsIn: "4aa6e74a-30d5-4494-a40c-0301e7f19df9.txt",
      bitsOut: "183f224f-6c22-4fd4-8780-ba8c1152ae88.txt",
      speed: "a077c9f1-382d-4238-aceb-f54a9b2da5b9.txt",
      duplex: "0e596bcb-bd5f-4951-bda4-642c69798a1c.txt",
      errors: "14a367a9-0163-4092-8db6-33f3c40072d5.txt",
    },
  },
  "BGP-ACA-SW01": {
    hostid: "10732",
    role: "sw",
    model: "CBS350-48P-4X",
    chassis: { ge: 48, teUnits: [1], tePerUnit: 4 },
    dumps: {
      oper: "2b089673-5cfb-45f0-bc61-4b820481a544.txt",
      bitsIn: "4140d11d-0a34-459d-a772-90a85cfbea4b.txt",
      bitsOut: "4cd4f102-ba28-4881-b5e3-83e31b7c9388.txt",
      speed: "79bb24ba-40d6-458d-a88a-97d640a6bb69.txt",
      duplex: "be31a9da-4e53-49ee-88cd-8d80f2e4e621.txt",
    },
  },
  "BGP-CPD-FW01": {
    hostid: "10741",
    role: "fw",
    model: "FG-90G",
    family: "90g",
    chassisPorts: [
      "USB",
      "CON",
      "wan1",
      "wan2",
      "x1",
      "x2",
      "port1",
      "port2",
      "port3",
      "port4",
      "port5",
      "port6",
      "portA",
      "portB",
    ],
    dumps: {
      oper: "3ded076f-59f0-4857-ba54-41a17565b81b.txt",
      bitsIn: "32250a9a-9742-443e-aa58-24d2aebd6903.txt",
      bitsOut: "dcdf1cf1-0fbd-4e3e-9b32-affa7fa8f621.txt",
      speed: "5ca054eb-b631-4e3e-bff0-2181a7efcc27.txt",
      errors: "2d97c066-3c95-4744-b21b-cb3a81fd55eb.txt",
    },
  },
  "DEN-CPD-FW01": {
    hostid: "11174",
    role: "fw",
    model: "FG-40F",
    family: "40f",
    chassisPorts: ["USB", "CON", "wan", "portA", "port1", "port2", "port3"],
    dumps: {
      oper: "aabfb1b2-77e6-4f3d-a5fa-16d05b828acd.txt",
      bitsIn: "05c4e043-dc60-41d6-b1b9-2d21fbf7ca01.txt",
      bitsOut: "2bb8e900-e7af-4474-8e8e-696f77101ff8.txt",
      speed: "48315672-1ff8-4b08-8ef3-64051c6ac369.txt",
      errors: "b89543e7-f508-485a-b917-3af9b1e82588.txt",
    },
  },
};

const METRIC_FROM_NAME = [
  [/Operational status$/i, "operStatus"],
  [/Bits received$/i, "bitsIn"],
  [/Bits sent$/i, "bitsOut"],
  [/: Speed$/i, "speed"],
  [/Duplex status$/i, "duplex"],
  [/Inbound packets with errors$/i, "errIn"],
  [/Outbound packets with errors$/i, "errOut"],
  [/Inbound packets discarded$/i, "discIn"],
  [/Outbound packets discarded$/i, "discOut"],
  [/Interface type$/i, "ifType"],
];

function parseDump(file) {
  const full = path.join(AGENT_TOOLS, file);
  if (!fs.existsSync(full)) {
    console.warn("missing dump", file);
    return [];
  }
  let raw = fs.readFileSync(full, "utf8");
  // Skip MCP disclaimer: find real JSON array of objects
  const idx = raw.search(/\r?\n\[\r?\n\s*\{/);
  if (idx < 0) {
    const idx2 = raw.indexOf("\n[");
    if (idx2 < 0) {
      console.warn("no json array", file);
      return [];
    }
    raw = raw.slice(idx2 + 1);
  } else {
    raw = raw.slice(idx).replace(/^\r?\n/, "");
  }
  try {
    const data = JSON.parse(raw);
    return data.filter((x) => x && x.name && !x._truncated);
  } catch (e) {
    const lastBrace = raw.lastIndexOf("}");
    const fixed = raw.slice(0, lastBrace + 1) + "\n]";
    try {
      return JSON.parse(fixed).filter((x) => x && x.name && !x._truncated);
    } catch (e2) {
      console.warn("parse fail", file, e2.message);
      return [];
    }
  }
}

/** Interface gi1/0/2(ALIAS): Metric -> { ifName, alias, metric } */
function parseItemName(name) {
  const m = name.match(/^Interface\s+([^\s(]+)(?:\(([^)]*)\))?:\s*(.+)$/i);
  if (!m) return null;
  let metric = null;
  for (const [re, key] of METRIC_FROM_NAME) {
    if (re.test(name) || re.test(m[3])) {
      metric = key;
      break;
    }
  }
  if (!metric) {
    const t = m[3].trim();
    if (/Bits received/i.test(t)) metric = "bitsIn";
    else if (/Bits sent/i.test(t)) metric = "bitsOut";
    else if (/Operational status/i.test(t)) metric = "operStatus";
    else if (/^Speed$/i.test(t)) metric = "speed";
    else if (/Duplex/i.test(t)) metric = "duplex";
    else if (/Inbound.*errors/i.test(t)) metric = "errIn";
    else if (/Outbound.*errors/i.test(t)) metric = "errOut";
    else if (/Inbound.*discard/i.test(t)) metric = "discIn";
    else if (/Outbound.*discard/i.test(t)) metric = "discOut";
    else metric = "other";
  }
  return {
    ifName: m[1],
    alias: (m[2] || "").trim() || null,
    metric,
    itemName: name,
  };
}

function loadJsonSafe(p) {
  if (!fs.existsSync(p)) return {};
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function chassisPortList(cfg) {
  if (cfg.role === "sw") {
    const ports = [];
    for (let i = 1; i <= cfg.chassis.ge; i++) ports.push(`gi1/0/${i}`);
    for (const u of cfg.chassis.teUnits) {
      for (let i = 1; i <= cfg.chassis.tePerUnit; i++) ports.push(`te${u}/0/${i}`);
    }
    return ports;
  }
  return cfg.chassisPorts.slice();
}

function classify(port, metrics, aliasInfo, role) {
  const has = (k) => !!metrics[k];
  const catalogOnly = ["USB", "CON"].includes(port);
  const usableInTip = [];
  const usableInTable = [];
  const unavailable = [];

  if (aliasInfo) {
    usableInTip.push("alias", "peer", "peerIf", "kind");
  } else if (metrics._alias) {
    usableInTip.push("aliasFromSnmp");
  }

  // catalog always for physical chassis
  usableInTip.push("tipoCatalogo", "mediaCatalogo", "velocidadeCatalogo", "poeCatalogo");

  if (has("operStatus")) {
    usableInTable.push("operStatus");
    usableInTip.push("operStatusHint"); // only if we later bind; for now table
  }
  if (has("speed")) usableInTable.push("speed");
  if (has("bitsIn") || has("bitsOut")) {
    if (has("bitsIn")) usableInTable.push("bitsIn");
    if (has("bitsOut")) usableInTable.push("bitsOut");
  }
  if (has("duplex")) usableInTable.push("duplex");
  if (has("errIn") || has("errOut")) usableInTable.push("errors");
  if (has("discIn") || has("discOut")) usableInTable.push("discards");

  if (catalogOnly) {
    return {
      usableInTip: ["tipoCatalogo", "mediaCatalogo"],
      usableInTable: [],
      unavailable: ["operStatus", "speed", "bits", "poeLive", "lldp"],
      note: "Porta mgmt fisica — sem IF-MIB no Zabbix",
    };
  }

  if (!has("operStatus") && !has("bitsIn") && !has("speed")) {
    unavailable.push("operStatus", "speed", "bits", "duplex");
  }
  unavailable.push("poeLive", "lldp");

  return { usableInTip, usableInTable, unavailable };
}

function normalizeFwIf(name) {
  // chassis tip titles vs zabbix names
  const map = {
    WAN1: "wan1",
    WAN2: "wan2",
    WAN: "wan",
    "SFP+1": "x1",
    "SFP+2": "x2",
    A: "a",
    B: "b",
    portA: "a",
    portB: "b",
  };
  if (map[name]) return [name, map[name]];
  return [name, name.toLowerCase()];
}

function buildHostInventory(host, cfg, uplinks, neighbors) {
  const byIf = {};
  for (const [metricKey, file] of Object.entries(cfg.dumps)) {
    for (const item of parseDump(file)) {
      const p = parseItemName(item.name);
      if (!p) continue;
      if (!byIf[p.ifName]) {
        byIf[p.ifName] = {
          ifName: p.ifName,
          snmpAlias: null,
          metrics: {},
          keys: {},
        };
      }
      if (p.alias) byIf[p.ifName].snmpAlias = p.alias;
      byIf[p.ifName].metrics[p.metric] = true;
      byIf[p.ifName].keys[p.metric] = item.key_;
      byIf[p.ifName]._alias = p.alias;
    }
  }

  const uplinkMap = uplinks[host] || neighbors[host] || {};
  const chassisPorts = chassisPortList(cfg);
  const rows = [];

  // Chassis physical ports
  for (const port of chassisPorts) {
    let ifEntry = byIf[port];
    let matchName = port;
    if (!ifEntry && cfg.role === "fw") {
      const [, alt] = normalizeFwIf(port);
      if (byIf[alt]) {
        ifEntry = byIf[alt];
        matchName = alt;
      }
      // DEN: tip portA -> a; tip wan -> wan
      if (!ifEntry && port === "portA" && byIf.a) {
        ifEntry = byIf.a;
        matchName = "a";
      }
      if (!ifEntry && /^port(\d+)$/i.test(port)) {
        const n = RegExp.$1;
        if (byIf[`port${n}`]) {
          ifEntry = byIf[`port${n}`];
          matchName = `port${n}`;
        } else if (byIf[`lan${n}`]) {
          ifEntry = byIf[`lan${n}`];
          matchName = `lan${n}`;
        }
      }
    }
    const aliasInfo = uplinkMap[port] || uplinkMap[matchName] || null;
    const metrics = ifEntry ? ifEntry.metrics : {};
    if (ifEntry && ifEntry.snmpAlias) metrics._alias = ifEntry.snmpAlias;
    const cls = classify(port, metrics, aliasInfo, cfg.role);

    rows.push({
      host,
      role: cfg.role,
      model: cfg.model,
      scope: "chassis",
      ifName: port,
      zabbixIfName: ifEntry ? matchName : null,
      alias: (aliasInfo && aliasInfo.alias) || (ifEntry && ifEntry.snmpAlias) || null,
      peer: (aliasInfo && aliasInfo.peer) || null,
      peerIf: (aliasInfo && aliasInfo.peerIf) || null,
      kind: (aliasInfo && aliasInfo.kind) || null,
      metrics: ifEntry ? Object.keys(ifEntry.metrics).filter((k) => k !== "_alias" && k !== "other") : [],
      usableInTip: cls.usableInTip,
      usableInTable: cls.usableInTable,
      unavailable: cls.unavailable,
      note: cls.note || null,
      inZabbix: !!ifEntry,
    });
  }

  // Extra Zabbix interfaces not on chassis (LAG, VLAN, VPN, stack ports beyond tip)
  for (const [ifName, entry] of Object.entries(byIf)) {
    if (rows.some((r) => r.zabbixIfName === ifName || r.ifName === ifName)) continue;
    const aliasInfo = uplinkMap[ifName] || null;
    const cls = classify(ifName, entry.metrics, aliasInfo, cfg.role);
    const isPhysical =
      /^(gi|te|Po|wan|lan|port|dmz|a|b|x)\d?/i.test(ifName) &&
      !/^Vlan/i.test(ifName) &&
      !/^VPN/i.test(ifName) &&
      !/^ssl\./i.test(ifName);
    rows.push({
      host,
      role: cfg.role,
      model: cfg.model,
      scope: isPhysical ? "zabbix-physical-extra" : "zabbix-logical",
      ifName,
      zabbixIfName: ifName,
      alias: (aliasInfo && aliasInfo.alias) || entry.snmpAlias || null,
      peer: (aliasInfo && aliasInfo.peer) || null,
      peerIf: (aliasInfo && aliasInfo.peerIf) || null,
      kind: (aliasInfo && aliasInfo.kind) || null,
      metrics: Object.keys(entry.metrics).filter((k) => k !== "_alias" && k !== "other"),
      usableInTip: isPhysical ? cls.usableInTip : ["aliasFromSnmp"],
      usableInTable: cls.usableInTable.length ? cls.usableInTable : Object.keys(entry.metrics).filter((k) => k !== "other"),
      unavailable: ["poeLive", "lldp"],
      note: isPhysical
        ? "Presente no Zabbix mas fora do layout tip atual (stack/LAG/extra)"
        : "Interface logica — tabela live, nao porta do chassis",
      inZabbix: true,
    });
  }

  rows.sort((a, b) => {
    const order = { chassis: 0, "zabbix-physical-extra": 1, "zabbix-logical": 2 };
    return (order[a.scope] - order[b.scope]) || a.ifName.localeCompare(b.ifName, undefined, { numeric: true });
  });

  return {
    host,
    hostid: cfg.hostid,
    role: cfg.role,
    model: cfg.model,
    summary: {
      chassisPorts: rows.filter((r) => r.scope === "chassis").length,
      chassisInZabbix: rows.filter((r) => r.scope === "chassis" && r.inZabbix).length,
      chassisWithOper: rows.filter((r) => r.scope === "chassis" && r.metrics.includes("operStatus")).length,
      chassisWithAlias: rows.filter((r) => r.scope === "chassis" && r.alias).length,
      extraPhysical: rows.filter((r) => r.scope === "zabbix-physical-extra").length,
      logical: rows.filter((r) => r.scope === "zabbix-logical").length,
      totalIfInZabbix: Object.keys(byIf).length,
    },
    ports: rows,
  };
}

function mdEscape(s) {
  if (s == null) return "";
  return String(s).replace(/\|/g, "\\|");
}

function toMarkdown(inventory) {
  const lines = [];
  lines.push("# Inventario de informacoes nas portas (SW e FW)");
  lines.push("");
  lines.push(`Gerado em ${new Date().toISOString()} — fonte Zabbix IF-MIB + uplinks.json + neighbors-uplinks.json.`);
  lines.push("");
  lines.push("## Resumo por host");
  lines.push("");
  lines.push("| Host | Role | Modelo | Chassis | No Zabbix | Com OperStatus | Com alias | Extra fisicas | Logicas |");
  lines.push("|---|---|---|---:|---:|---:|---:|---:|---:|");
  for (const h of inventory.hosts) {
    const s = h.summary;
    lines.push(
      `| ${h.host} | ${h.role} | ${h.model} | ${s.chassisPorts} | ${s.chassisInZabbix} | ${s.chassisWithOper} | ${s.chassisWithAlias} | ${s.extraPhysical} | ${s.logical} |`
    );
  }
  lines.push("");
  lines.push("## O que da para trazer");
  lines.push("");
  lines.push("### Tip (hover chassis) — sem nova coleta");
  lines.push("");
  lines.push("- Catalogo fisico: tipo, media, velocidade nominal, PoE catalogado, shared media (FG-90G)");
  lines.push("- Alias / vizinho / kind / peerIf a partir de `uplinks.json` e alias SNMP no nome do item");
  lines.push("- LAG (PoN): membros e destino no texto do alias SNMP");
  lines.push("");
  lines.push("### Tabela live Grafana (host `$host`) — itens ja existem");
  lines.push("");
  lines.push("| Campo | Filtro Zabbix tipico | SW | FW |");
  lines.push("|---|---|---|---|");
  lines.push("| Operational status | `/^Interface .*Operational status$/` | sim (ifs descobertas) | sim |");
  lines.push("| Speed | `/^Interface .*: Speed$/` | sim | sim |");
  lines.push("| Bits received/sent | `/^Interface .*Bits (received|sent)$/` | sim | sim |");
  lines.push("| Errors / discards | `packets with errors` / `discarded` | sim | sim |");
  lines.push("| Duplex | `Duplex status` | sim | nao (amostra) |");
  lines.push("");
  lines.push("### Indisponivel agora");
  lines.push("");
  lines.push("- PoE live (Watts) — zero itens nos hosts amostrados");
  lines.push("- LLDP/CDP live — zero itens");
  lines.push("- LED do chassis ligado a ifOperStatus — painel Text/HTML nao consulta Zabbix por porta");
  lines.push("- ifOperStatus em **todas** as portas gi — so nas descobertas (muitas com alias; vazias ficam sem dado)");
  lines.push("");
  lines.push("## Proximo passo UI (fixado)");
  lines.push("");
  lines.push("1. Enriquecer tips SW/FW com **Vizinho / Alias / LAG** do JSON + alias SNMP.");
  lines.push("2. Adicionar painel **Tabela de interfaces** nos dashboards frontais com filtro `Interface .* (Operational status|Speed|Bits received|Bits sent|errors)` e host `$host`.");
  lines.push("3. Nao pintar LED com estado inventado; tip `state` so muda quando houver OperStatus mapeado para aquela ifName.");
  lines.push("");

  for (const h of inventory.hosts) {
    lines.push(`## ${h.host} (${h.model})`);
    lines.push("");
    lines.push(
      `hostid=${h.hostid} · ifs Zabbix=${h.summary.totalIfInZabbix} · chassis no Zabbix=${h.summary.chassisInZabbix}/${h.summary.chassisPorts}`
    );
    lines.push("");
    lines.push("### Portas do chassis");
    lines.push("");
    lines.push("| ifName | zabbixIf | alias | metrics | tip | tabela | no Zabbix |");
    lines.push("|---|---|---|---|---|---|---|");
    for (const p of h.ports.filter((x) => x.scope === "chassis")) {
      lines.push(
        `| ${mdEscape(p.ifName)} | ${mdEscape(p.zabbixIfName || "-")} | ${mdEscape(p.alias || "-")} | ${mdEscape(p.metrics.join(", ") || "-")} | ${mdEscape(p.usableInTip.slice(0, 4).join(", "))} | ${mdEscape(p.usableInTable.join(", ") || "-")} | ${p.inZabbix ? "sim" : "nao"} |`
      );
    }
    const extras = h.ports.filter((x) => x.scope !== "chassis");
    if (extras.length) {
      lines.push("");
      lines.push("### Interfaces extras no Zabbix (amostra / lista)");
      lines.push("");
      lines.push("| ifName | scope | alias | metrics |");
      lines.push("|---|---|---|---|");
      for (const p of extras) {
        lines.push(
          `| ${mdEscape(p.ifName)} | ${p.scope} | ${mdEscape(p.alias || "-")} | ${mdEscape(p.metrics.join(", ") || "-")} |`
        );
      }
    }
    lines.push("");
  }

  lines.push("## Mapeamento chassis FW vs nomes Zabbix");
  lines.push("");
  lines.push("| Familia | Tip chassis | Nome Zabbix observado |");
  lines.push("|---|---|---|");
  lines.push("| FG-90G (BGP-CPD-FW01) | WAN1/WAN2 tip | Sem wan1/wan2 no Zabbix — usar AGGR_WAN / ISP* / BGPISP* na tabela |");
  lines.push("| FG-90G | SFP+1/x1 | x1 presente; x2 ausente na amostra |");
  lines.push("| FG-90G | port1-6, A/B | port1/port2 + a(HA-01)/b(HA-02); port3-6 sem item |");
  lines.push("| FG-40F (DEN-CPD-FW01) | WAN | wan(ISP1-FLEXUS_200MBPS) |");
  lines.push("| FG-40F | port1-3 | lan1(LAN-CORP), lan2(WLAN-CORP), lan3(ISP2-ALGAR_300MBPS) |");
  lines.push("| FG-40F | portA | a(GERENCIA_LOCAL) |");
  lines.push("");
  lines.push("## Mapeamento chassis SW");
  lines.push("");
  lines.push("- Tip atual desenha `gi1/0/1..N` + `te1/0/1..4`.");
  lines.push("- CPD stack (BGP-CPD-SW01) tem tambem `te2/0/*`, `te3/0/*`, `Po*` no Zabbix — tip nao mostra units 2/3; entram como extra fisica / tabela.");
  lines.push("- Alias SNMP no nome do item e a melhor fonte de vizinho por porta (ex. `gi1/0/2(BGP-QUA-AP01)`).");
  lines.push("");

  return lines.join("\n");
}

function main() {
  const uplinks = loadJsonSafe(UPLINKS);
  const neighbors = loadJsonSafe(NEIGHBORS);
  const hosts = [];
  for (const [host, cfg] of Object.entries(HOSTS)) {
    hosts.push(buildHostInventory(host, cfg, uplinks, neighbors));
  }
  const inventory = {
    generatedAt: new Date().toISOString(),
    sources: {
      zabbixDumps: AGENT_TOOLS,
      uplinks: UPLINKS,
      neighbors: NEIGHBORS,
    },
    unavailableGlobally: ["poeLive", "lldpCdp", "ledBoundToOperStatusInHtmlPanel"],
    nextUiStep: {
      tipEnrich: ["alias", "peer", "peerIf", "kind", "lagFromSnmpAlias"],
      addTablePanel: {
        filter: "/^Interface .*((Operational status)|(Speed)|(Bits received)|(Bits sent)|(packets with errors))$/",
        host: "$host",
        group: "/.*/",
        schema: 12,
      },
      doNot: ["inventOperStatusOnLed", "paintDownAsUp"],
    },
    hosts,
  };

  const outJson = path.join(BASE, "port-info-inventory.json");
  const outMd = path.join(BASE, "port-info-inventory.md");
  fs.writeFileSync(outJson, JSON.stringify(inventory, null, 2));
  fs.writeFileSync(outMd, toMarkdown(inventory));
  console.log("wrote", outJson);
  console.log("wrote", outMd);
  for (const h of hosts) {
    console.log(
      h.host,
      "chassis",
      h.summary.chassisInZabbix + "/" + h.summary.chassisPorts,
      "oper",
      h.summary.chassisWithOper,
      "extra",
      h.summary.extraPhysical,
      "logical",
      h.summary.logical
    );
  }
}

main();
