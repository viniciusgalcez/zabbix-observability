/**
 * Gera o dashboard Grafana uid=capri-topo-logica.
 * Árvore: WAN, firewall, switch de CPD e cartões de área.
 * SPO-DCT fica só na localidade Denim City.
 */
const fs = require("fs");
const path = require("path");
const { FIREWALLS, SWITCHES } = require("../fortinet-cpd-3d/inventory-devices");

let ANTENNAS = {};
let areaLabel = (code) => code;
let antennaTotal = () => 0;
try {
  const antennas = require("./antennas");
  ANTENNAS = antennas.ANTENNAS || {};
  areaLabel = antennas.areaLabel || areaLabel;
  antennaTotal = antennas.antennaTotal || antennaTotal;
} catch (_) {
  ANTENNAS = {};
}

const BASE = __dirname;
const ZBX = "http://172.17.2.51";
const FW_DASH = "/d/fortinet-cpd-fw-3d";
const SW_DASH = "/d/cisco-sw-frontal";
const CARD = 188;
const GAP = 12;
const COLS = 5;
const WIFI = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="#2EC4B6" d="M8 11.2a1.35 1.35 0 1 1 0 2.7 1.35 1.35 0 0 1 0-2.7zM4.05 9.15a5.6 5.6 0 0 1 7.9 0l-1.15 1.2a3.9 3.9 0 0 0-5.6 0l-1.15-1.2zM1.7 6.7a8.7 8.7 0 0 1 12.6 0L13.15 7.9a7 7 0 0 0-10.3 0L1.7 6.7z"/></svg>';

const SITES = [
  { code: "BGP", name: "Bragança Paulista", mapId: 8, match: (host) => host.startsWith("BGP-") },
  { code: "SCL", name: "São Carlos", mapId: 7, match: (host) => host.startsWith("SCL-") },
  { code: "SPO", name: "São Paulo", mapId: 9, match: (host) => host.startsWith("SPO-") && !host.includes("-DCT-") },
  { code: "DCT", name: "Denim City", mapId: null, match: (host) => host.startsWith("DEN-") || host.includes("-DCT-") },
];

const FW_IF = {
  "BGP-CPD-FW01": ["ISP1_CROSSCNT", "ISP2_VIVO", "AGGR_LAN → BGP-CPD-SW01"],
  "SCL-CPD-FW01": ["ISP1_VIVO", "ISP2_ALGAR", "AGGR_LAN → SCL-CPD-SW01"],
  "SPO-CPD-FW01": ["ISP1_VIVO", "ISP2_ALGAR", "AGGR_LAN → SPO-CPD-SW01"],
  "DEN-CPD-FW01": ["wan (ISP1-FLEXUS)", "lan3 (ISP2-ALGAR)"],
};

function remoteIfFromAlias(alias) {
  const match = String(alias || "").match(/-\s*((?:(?:gi|te|ge|po)\d+(?:\/\d+){0,2}(?:-\d+)?(?:\s*,\s*)?)+)/i);
  return match ? match[1].replace(/\s*,\s*/g, ", ").trim() : "";
}

function expandIfList(text) {
  const out = [];
  String(text || "").split(",").forEach((part) => {
    const token = part.trim();
    if (!token) return;
    const range = token.match(/^([a-z]+)(\d+)\/(\d+)\/(\d+)-(\d+)$/i);
    if (range) {
      const [, pref, a, b, start, end] = range;
      const from = Number(start);
      const to = Number(end);
      for (let n = Math.min(from, to); n <= Math.max(from, to); n++) {
        out.push((pref + a + "/" + b + "/" + n).toLowerCase());
      }
      return;
    }
    out.push(token.toLowerCase());
  });
  return out;
}

function loadUplinks() {
  const raw = JSON.parse(fs.readFileSync(path.join(__dirname, "uplinks.json"), "utf8"));
  Object.values(raw).forEach((ports) => {
    Object.values(ports).forEach((info) => {
      const remote = remoteIfFromAlias(info.alias);
      if (remote) info.peerIf = remote;
    });
  });
  Object.entries(raw).forEach(([host, ports]) => {
    const lagRemotes = new Set();
    Object.entries(ports).forEach(([ifName, info]) => {
      if (!/^po\d+$/i.test(ifName)) return;
      expandIfList(info.peerIf).forEach((name) => lagRemotes.add(info.peer + "|" + name));
    });
    if (!lagRemotes.size) return;
    Object.keys(ports).forEach((ifName) => {
      if (/^po\d+$/i.test(ifName)) return;
      const info = ports[ifName];
      const covered = expandIfList(info.peerIf).every((name) => lagRemotes.has(info.peer + "|" + name));
      if (covered && info.peer) delete ports[ifName];
    });
  });
  return raw;
}

const UPLINKS = loadUplinks();

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function areaOf(host) {
  const match = String(host).match(/^[A-Z]{3}-([A-Z0-9]+)-SW\d+$/);
  return match ? match[1] : "OUTROS";
}

function knownEdges(hostSet) {
  const edges = [];
  for (const host of hostSet) {
    const ports = UPLINKS[host] || {};
    for (const [fromIf, info] of Object.entries(ports)) {
      if (!info) continue;
      edges.push({
        from: host,
        fromIf,
        to: info.peer || info.alias,
        toIf: info.peerIf || "",
        kind: info.kind || "uplink",
      });
    }
  }
  const claimed = {};
  edges.forEach((edge) => {
    if (!edge.toIf) return;
    const key = edge.to + "|" + edge.toIf;
    claimed[key] = (claimed[key] || 0) + 1;
  });
  edges.forEach((edge) => {
    edge.conflict = Boolean(edge.toIf && claimed[edge.to + "|" + edge.toIf] > 1);
  });
  edges.sort((a, b) => a.from.localeCompare(b.from) || a.fromIf.localeCompare(b.fromIf));
  return edges;
}

function siteModel(spec) {
  const fw = FIREWALLS.filter((item) => spec.match(item.host));
  const sw = SWITCHES.filter((item) => spec.match(item.host));
  const hosts = new Set([...fw.map((item) => item.host), ...sw.map((item) => item.host)]);
  const antennas = ANTENNAS[spec.code] || {};
  const areas = {};
  sw.filter((item) => areaOf(item.host) !== "CPD").forEach((item) => {
    const key = areaOf(item.host);
    if (!areas[key]) areas[key] = [];
    areas[key].push(item);
  });
  Object.keys(antennas).forEach((key) => {
    if (key !== "CPD" && !areas[key]) areas[key] = [];
  });
  Object.values(areas).forEach((list) => list.sort((a, b) => a.host.localeCompare(b.host)));
  return {
    code: spec.code,
    name: spec.name,
    mapId: spec.mapId,
    fw,
    swCpd: sw.filter((item) => areaOf(item.host) === "CPD").sort((a, b) => a.host.localeCompare(b.host)),
    areas,
    antennas,
    edges: knownEdges(hosts),
    nodes: fw.length + sw.length,
    antennaCount: Object.values(antennas).reduce((sum, n) => sum + n, 0),
  };
}

function nodeHref(host) {
  const dash = host.includes("-FW") ? FW_DASH : SW_DASH;
  return dash + "?var-host=" + encodeURIComponent(host);
}

function antennaRow(count) {
  if (!count) return "";
  const dots = Array.from({ length: Math.min(count, 7) }, () => "<i></i>").join("");
  return '<p class="aps">' + WIFI + dots + "<b>" + count + "</b></p>";
}

function fwCard(item) {
  return '<a class="card fw" href="' + esc(nodeHref(item.host)) + '"><em>FIREWALL</em><strong>' + esc(item.host) + "</strong><small>" + esc(item.model) + "</small></a>";
}

function swCard(item) {
  return '<a class="card sw" href="' + esc(nodeHref(item.host)) + '"><em>CPD</em><strong>' + esc(item.host) + "</strong><small>" + esc(item.model) + "</small></a>";
}

function areaCard(site, name) {
  const list = site.areas[name] || [];
  const count = site.antennas[name] || 0;
  let body = "";
  let meta = "";
  if (list.length) {
    meta = '<span class="badge">' + list.length + " SW</span>";
    body = '<div class="swstack">' + list.map((item) =>
      '<a class="swline" href="' + esc(nodeHref(item.host)) + '" title="' + esc(item.model) + '"><strong>' + esc(item.host) + "</strong><small>" + esc(item.model.replace(/^CBS350-|^C1300-/, "")) + "</small></a>"
    ).join("") + "</div>";
  } else if (site.swCpd.length) {
    meta = '<span class="badge soft">via CPD</span>';
    body = '<p class="via">Antenas no switch do CPD</p>';
  }
  return '<article class="card area' + (list.length ? "" : " ap-only") + '"><header><b>' + esc(areaLabel(name)) + "</b><i>" + esc(name) + "</i></header>" + meta + body + antennaRow(count) + "</article>";
}

function cardRow(cards, cardW) {
  if (!cards.length) return "";
  const width = cardW || CARD;
  const many = cards.length > 1;
  const rail = many ? '<i class="rail" style="left:' + (width / 2) + "px;width:" + ((cards.length - 1) * (width + GAP)) + 'px"></i>' : "";
  return '<div class="row' + (many ? "" : " single") + '" style="--card:' + width + 'px">' + rail + cards.map((card) => '<div class="kid" style="width:' + width + 'px">' + card + "</div>").join("") + "</div>";
}

function deviceTier(cards) {
  const row = cardRow(cards);
  if (!row) return "";
  return '<div class="tier"><div class="v"></div>' + row + "</div>";
}

function areaShelf(names, site) {
  if (!names.length) return "";
  const width = names.length > 6 ? 156 : CARD;
  const cards = names.map((name) => areaCard(site, name));
  // Uma fileira só: a linha horizontal liga todos os cartões no mesmo barramento.
  return cardRow(cards, width);
}

function areaBlock(site) {
  const names = Object.keys(site.areas).sort((a, b) => areaLabel(a).localeCompare(areaLabel(b), "pt"));
  if (!names.length) return "";
  const withSw = names.filter((name) => (site.areas[name] || []).length);
  const apOnly = names.filter((name) => !(site.areas[name] || []).length);
  let html = '<div class="tier areas"><div class="v"></div>';
  if (withSw.length) {
    html += '<div class="band"><div class="band-t">Áreas com switch</div>' + areaShelf(withSw, site) + "</div>";
  }
  if (apOnly.length) {
    html += '<div class="v"></div><div class="band soft"><div class="band-t">Antenas no CPD</div>' + areaShelf(apOnly, site) + "</div>";
  }
  return html + "</div>";
}

function renderSite(site) {
  const rows = site.edges.map((edge) => {
    const flag = edge.conflict ? " · porta remota repetida" : "";
    return "<tr><td>" + esc(edge.from) + '</td><td class="mono">' + esc(edge.fromIf) + "</td><td>→</td><td>" + esc(edge.to) + '</td><td class="mono">' + esc(edge.toIf || "—") + '</td><td><span class="tag ' + edge.kind + '">' + esc(edge.kind + flag) + "</span></td></tr>";
  }).join("");
  const fwRows = (FW_IF[site.fw[0] && site.fw[0].host] || []).map((line) => {
    const parts = String(line).split(/\s*→\s*/);
    if (parts.length === 2) {
      return "<tr><td>" + esc(site.fw[0].host) + '</td><td class="mono">—</td><td>→</td><td>' + esc(parts[1]) + '</td><td class="mono">—</td><td><span class="tag uplink">lan</span></td></tr>';
    }
    return "<tr><td>" + esc(site.fw[0].host) + '</td><td class="mono">' + esc(parts[0]) + "</td><td>→</td><td>WAN / ISP</td><td class=\"mono\">—</td><td><span class=\"tag uplink\">wan</span></td></tr>";
  }).join("");
  const table = '<div class="links"><div class="links-t">Interfaces e uplinks — alias SNMP</div><table><thead><tr><th>De</th><th>Porta</th><th></th><th>Para</th><th>Porta remota</th><th>Tipo</th></tr></thead><tbody>' +
    (fwRows + rows || '<tr><td colspan="6">Nenhum uplink catalogado neste site.</td></tr>') +
    "</tbody></table></div>";
  const withSw = Object.keys(site.areas).filter((name) => (site.areas[name] || []).length).length;
  const apOnly = Object.keys(site.areas).length - withSw;
  const head = '<header class="site-bar"><div><b>' + esc(site.code) + "</b><h2>" + esc(site.name) + "</h2>" +
    "<p>" + site.fw.length + " firewall · " + site.swCpd.length + " SW CPD · " + withSw + " áreas com switch · " + apOnly + " áreas só AP · " + site.antennaCount + " antenas · " + site.edges.length + " uplinks</p></div>" +
    (site.mapId ? '<a href="' + esc(ZBX + "/zabbix.php?action=map.view&sysmapid=" + site.mapId) + '" target="_blank" rel="noopener">Mapa Zabbix</a>' : "") +
    "</header>";
  return '<section class="site" data-site="' + site.code + '">' + head + '<div class="tree"><div class="wan"><b>WAN</b><span>Internet · ISP</span></div>' +
    deviceTier(site.fw.map(fwCard)) +
    deviceTier(site.swCpd.map(swCard)) +
    areaBlock(site) +
    "</div>" + table + "</section>";
}

const css = [
  ".topo{font-family:Segoe UI,Inter,system-ui,sans-serif;color:#E8EEF9}",
  ".site{display:none}",
  '.site[data-site="${site}"]{display:block}',
  ".site-bar{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;margin-bottom:12px;padding:0 4px}",
  ".site-bar b{color:#CC3366;font-size:11px;letter-spacing:.08em}",
  ".site-bar h2{margin:2px 0 4px;font-size:20px}",
  ".site-bar p{margin:0;color:#8B9BB4;font-size:12px}",
  ".site-bar a{color:#E8EEF9;border:1px solid #2E5DA6;background:#10192B;border-radius:8px;padding:7px 12px;font-size:12px;font-weight:700;text-decoration:none}",
  ".tree{background:radial-gradient(1100px 420px at 50% 0%, rgba(4,159,217,.10), transparent 62%), #070E1C;border:1px solid #1E2C48;border-radius:16px;padding:24px 14px 28px;display:flex;flex-direction:column;align-items:center;overflow-x:auto}",
  ".wan{border:1.5px dashed #049FD9;border-radius:999px;padding:10px 28px 11px;text-align:center;background:rgba(4,159,217,.06);min-width:148px}",
  ".wan b{display:block;color:#049FD9;font-size:13px;font-weight:800;letter-spacing:.06em}",
  ".wan span{color:#7ec8ea;font-size:12px}",
  ".tier{display:flex;flex-direction:column;align-items:center;width:100%}",
  ".v{width:2px;height:18px;background:#2A6CB5}",
  ".v.short{height:12px}",
  ".band{width:100%;display:flex;flex-direction:column;align-items:center}",
  ".band.soft .card.area{border-style:dashed;background:#0B1528}",
  ".band-t{align-self:flex-start;margin:0 0 8px 8px;color:#7ec8ea;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase}",
  ".row{position:relative;display:flex;gap:" + GAP + "px;padding-top:16px;align-items:stretch}",
  ".row.single{padding-top:0}",
  ".rail{position:absolute;top:0;height:2px;background:#2A6CB5}",
  ".kid{position:relative;display:flex}",
  '.row:not(.single) .kid::before{content:"";position:absolute;top:-16px;left:50%;width:2px;height:16px;background:#2A6CB5;transform:translateX(-1px)}',
  ".card{box-sizing:border-box;display:block;width:100%;border-radius:12px;background:#10192B;text-decoration:none;color:#E8EEF9;text-align:center}",
  ".card.fw{border:2px solid #EE3124;box-shadow:0 0 0 1px rgba(238,49,36,.28), 0 0 22px rgba(238,49,36,.16);padding:12px 12px 14px}",
  ".card.fw em{color:#EE3124;font-style:normal;font-size:11px;font-weight:800;letter-spacing:.08em}",
  ".card.sw{border:1.5px solid #049FD9;box-shadow:0 0 18px rgba(4,159,217,.12);padding:12px 12px 14px}",
  ".card.sw em{color:#049FD9;font-style:normal;font-size:11px;font-weight:800;letter-spacing:.08em}",
  ".card strong{display:block;margin-top:4px;color:#E8EEF9;font-size:13px;font-weight:700}",
  ".card small{display:block;margin-top:3px;color:#8B9BB4;font-size:11px}",
  ".card.area{text-align:left;background:#0E1A33;border:1px solid #2E5DA6;padding:10px 11px 11px;min-height:100%;display:flex;flex-direction:column}",
  ".card.area header{display:flex;justify-content:space-between;gap:8px;align-items:baseline}",
  ".card.area header b{color:#E8EEF9;font-size:13px}",
  ".card.area header i{color:#6d7f9e;font-style:normal;font-size:11px}",
  ".badge{display:inline-block;margin-top:6px;padding:2px 7px;border-radius:999px;background:#12325a;color:#7ec8ea;font-size:10px;font-weight:800;letter-spacing:.04em;width:fit-content}",
  ".badge.soft{background:#152033;color:#8B9BB4}",
  ".via{margin:8px 0 0;color:#8B9BB4;font-size:11px;line-height:1.35}",
  ".swstack{margin-top:6px;display:flex;flex-direction:column;gap:4px}",
  ".swline{display:flex;justify-content:space-between;gap:8px;align-items:baseline;text-decoration:none;color:inherit;padding:4px 0;border-top:1px solid rgba(46,93,166,.35)}",
  ".swline:first-child{border-top:0;padding-top:0}",
  ".swline strong{font-size:11px;margin:0}",
  ".swline small{font-size:10px;margin:0;white-space:nowrap}",
  ".aps{display:flex;align-items:center;gap:4px;margin:8px 0 0;color:#2EC4B6;margin-top:auto;padding-top:8px}",
  ".aps i{width:6px;height:6px;border-radius:50%;background:#2EC4B6;display:inline-block}",
  ".aps b{margin-left:4px;font-size:12px;font-weight:700;color:#9adfd6}",
  ".links{margin-top:14px;background:#070E1C;border:1px solid #1E2C48;border-radius:12px;padding:12px 14px 8px}",
  ".links-t{font-size:12px;font-weight:700;margin-bottom:6px}",
  "table{width:100%;border-collapse:collapse;font-size:12px}",
  "th,td{padding:6px 8px;border-bottom:1px solid #1E2C48;text-align:left}",
  "th{color:#8B9BB4;font-size:10px;text-transform:uppercase}",
  ".mono{font-family:Consolas,monospace;color:#7ec8ea}",
  ".tag{font-size:10px;font-weight:700;border-radius:999px;padding:2px 7px}",
  ".tag.uplink{background:#0c4a6e;color:#e0f2fe}",
  ".tag.peer{background:#4a044e;color:#fae8ff}",
  ".tag.lan,.tag.wan{background:#0c4a6e;color:#e0f2fe}",
].join("\n");

function dashLink(title, url, external) {
  return {
    title,
    type: "link",
    url,
    icon: external ? "external link" : "dashboard",
    asDropdown: false,
    includeVars: false,
    keepTime: true,
    targetBlank: external,
  };
}

const models = SITES.map(siteModel);
const html = "<style>" + css + '</style><div class="topo">' + models.map(renderSite).join("") + "</div>";

if (!html.includes('.site[data-site="${site}"]')) {
  throw new Error("seletor da variavel site ausente");
}

const counts = {};
models.forEach((site) => {
  counts[site.code] = {
    nodes: site.nodes,
    fw: site.fw.length,
    sw: site.nodes - site.fw.length,
    edges: site.edges.length,
  };
});

const dashboard = {
  uid: "capri-topo-logica",
  title: "Capri - Mapa lógico por localidade",
  description: "Um site por vez: BGP, SCL, SPO e Denim City (DEN-CPD-FW01).",
  tags: ["capri", "topologia", "rede", "zabbix"],
  timezone: "browser",
  editable: true,
  graphTooltip: 0,
  schemaVersion: 42,
  version: 1,
  refresh: "",
  time: { from: "now-6h", to: "now" },
  fiscalYearStartMonth: 0,
  liveNow: false,
  annotations: { list: [] },
  links: [
    dashLink("Mapa Zabbix BGP", ZBX + "/zabbix.php?action=map.view&sysmapid=8", true),
    dashLink("Mapa Zabbix SCL", ZBX + "/zabbix.php?action=map.view&sysmapid=7", true),
    dashLink("Mapa Zabbix SPO", ZBX + "/zabbix.php?action=map.view&sysmapid=9", true),
    dashLink("Frontal firewall", FW_DASH, false),
    dashLink("Frontal switches", SW_DASH, false),
  ],
  templating: {
    list: [
      {
        name: "site",
        label: "Localidade",
        type: "custom",
        query: "BGP,SCL,SPO,DCT",
        includeAll: false,
        multi: false,
        allowCustomValue: false,
        current: { selected: true, text: "BGP - Bragança", value: "BGP" },
        options: [
          { selected: true, text: "BGP - Bragança", value: "BGP" },
          { selected: false, text: "SCL - São Carlos", value: "SCL" },
          { selected: false, text: "SPO - São Paulo", value: "SPO" },
          { selected: false, text: "DCT - Denim City", value: "DCT" },
        ],
        hide: 0,
        skipUrlSync: false,
      },
    ],
  },
  panels: [
    {
      id: 1,
      type: "text",
      title: "Mapa lógico - ${site}",
      description: "BGP, SCL, São Paulo ou Denim City (DEN-CPD-FW01).",
      gridPos: { h: 56, w: 24, x: 0, y: 0 },
      options: { mode: "html", content: html },
    },
  ],
};

const payload = {
  dashboard,
  folderUid: "dfl6r1z00syyof",
  overwrite: true,
  message: "Mapa logico Capri por localidade BGP/SCL/SPO",
};

if (dashboard.templating.list[0].includeAll !== false || dashboard.templating.list[0].multi !== false) {
  throw new Error("variavel site precisa ser um valor por vez, sem All");
}

fs.writeFileSync(path.join(BASE, "panel.html"), html, "utf8");
fs.writeFileSync(path.join(BASE, "dashboard.json"), JSON.stringify(dashboard, null, 2));
fs.writeFileSync(path.join(BASE, "api_payload.json"), JSON.stringify(payload));
fs.writeFileSync(path.join(BASE, "counts.json"), JSON.stringify(counts, null, 2));
console.log(JSON.stringify(counts));
console.log(path.join(BASE, "api_payload.json"));
