/**
 * FortiGate frontal: chassis CSS generico mas fiel ao equipamento real
 * (layout de portas igual ao FG-90G / 60F / 40F).
 */
const fs = require("fs");
const path = require("path");
const { FIREWALLS } = require("./inventory-devices");
const { tipCard, tipCss } = require("./tip-helpers");

const BASE = __dirname;
const IMG = path.join(BASE, "img");
const DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };

function dataUri(file) {
  const p = path.join(IMG, file);
  if (!fs.existsSync(p)) return "";
  const buf = fs.readFileSync(p);
  const mime = path.extname(file).toLowerCase() === ".png" ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const thumbs = {
  "90g": dataUri("fg-90g-thumb.jpg") || dataUri("fg-90g-face.jpg") || dataUri("fg-90g.jpg"),
  "60f": dataUri("fg-60f-thumb.jpg") || dataUri("fg-60f.jpg"),
  "40f": dataUri("fg-40f-thumb.jpg") || dataUri("fg-40f.jpg"),
};

function tip(meta) {
  return tipCard(meta);
}

function ifMeta({ title, state, tipo, media, speed, role, poe, shared, note }) {
  return {
    title,
    state,
    fields: [
      { label: "Tipo", value: tipo },
      { label: "Media", value: media },
      { label: "Velocidade", value: speed },
      { label: "Funcao", value: role },
      { label: "PoE", value: poe || "Nao" },
      { label: "Shared", value: shared || "-" },
    ],
    note,
  };
}

let _tipSeq = 0;
const _tipRules = [];
const _tipSlots = [];

function resetTips() {
  _tipSeq = 0;
  _tipRules.length = 0;
  _tipSlots.length = 0;
}

function bindTip(meta) {
  const id = `t${++_tipSeq}`;
  _tipRules.push(
    `.fg-chassis:has([data-tip="${id}"]:hover) .fg-tip-slot[data-tip="${id}"],.fg-chassis:has([data-tip="${id}"]:focus) .fg-tip-slot[data-tip="${id}"]{display:block}`
  );
  _tipSlots.push(`<div class="fg-tip-slot" data-tip="${id}">${tip(meta)}</div>`);
  return id;
}

function portBtn(label, cls, meta) {
  const id = bindTip(meta);
  return `<button type="button" class="fg-p ${cls || ""}" tabindex="0" data-tip="${id}" aria-label="${meta.title || label}"><span class="fg-p-jack"><i class="L"></i><i class="R"></i></span><span class="fg-p-name">${label}</span></button>`;
}

function sfpBtn(label, cls, meta) {
  const id = bindTip(meta);
  return `<button type="button" class="fg-p sfp ${cls || ""}" tabindex="0" data-tip="${id}" aria-label="${meta.title || label}"><span class="fg-p-cage"></span><span class="fg-p-name">${label}</span></button>`;
}

function ledBtn(label, on, meta) {
  const id = bindTip(meta);
  return `<button type="button" class="fg-l ${on ? "on" : "off"}" tabindex="0" data-tip="${id}" aria-label="${meta.title || label}"><i></i><span>${label}</span></button>`;
}

const META = {
  pwr: { title: "POWER", state: "UP", fields: [{ label: "Tipo", value: "LED sistema" }, { label: "Significado", value: "PSU OK" }, { label: "Cor", value: "Verde = energizado" }] },
  status: { title: "STATUS", state: "UP", fields: [{ label: "Tipo", value: "LED FortiOS" }, { label: "Significado", value: "Sistema normal" }] },
  ha: { title: "HA", state: "DOWN", fields: [{ label: "Tipo", value: "High Availability" }, { label: "Estado", value: "Standalone" }] },
  ble: { title: "BLE", state: "DOWN", fields: [{ label: "Tipo", value: "Bluetooth LE" }, { label: "Uso", value: "FortiExplorer" }] },
  usb: ifMeta({ title: "USB", state: "DOWN", tipo: "Mgmt", media: "USB-A 3.0", speed: "-", role: "FortiExplorer / storage", note: "Nao e porta de dados." }),
  con: ifMeta({ title: "CONSOLE", state: "DOWN", tipo: "Mgmt", media: "RJ45 serial", speed: "9600 8N1", role: "CLI out-of-band" }),
  wan1: ifMeta({ title: "wan1", state: "UP", tipo: "WAN", media: "RJ45", speed: "10/5/2.5/1G", role: "Uplink WAN principal", shared: "SFP+1", note: "Shared media com SFP+1." }),
  wan2: ifMeta({ title: "wan2", state: "UP", tipo: "WAN", media: "RJ45", speed: "10/5/2.5/1G", role: "Uplink WAN secundario", shared: "SFP+2" }),
  wan: ifMeta({ title: "wan", state: "UP", tipo: "WAN", media: "RJ45", speed: "1G", role: "Uplink WAN" }),
  sfp1: ifMeta({ title: "x1 / SFP+1", state: "UP", tipo: "WAN fiber", media: "SFP+", speed: "10G", role: "Uplink fibra/DAC", shared: "wan1" }),
  sfp2: ifMeta({ title: "x2 / SFP+2", state: "DOWN", tipo: "WAN fiber", media: "SFP+", speed: "10G", role: "Uplink fibra/DAC", shared: "wan2" }),
  dmz: ifMeta({ title: "dmz", state: "UP", tipo: "DMZ", media: "RJ45", speed: "1G", role: "Zona DMZ" }),
  portA: ifMeta({ title: "portA", state: "UP", tipo: "FortiLink", media: "RJ45", speed: "1G", role: "FortiLink A" }),
  portB: ifMeta({ title: "portB", state: "UP", tipo: "FortiLink", media: "RJ45", speed: "1G", role: "FortiLink B" }),
  p1: ifMeta({ title: "port1", state: "UP", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
  p2: ifMeta({ title: "port2", state: "UP", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
  p3: ifMeta({ title: "port3", state: "UP", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
  p4: ifMeta({ title: "port4", state: "DOWN", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
  p5: ifMeta({ title: "port5", state: "DOWN", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
  p6: ifMeta({ title: "port6", state: "DOWN", tipo: "LAN", media: "RJ45", speed: "1G", role: "LAN" }),
};

function buildFace(family) {
  resetTips();
  let body = "";
  let caption = "";
  if (family === "90g") {
    caption = "FG-90G generico fiel — CON/USB · SFP+ · WAN · 1/3/5/A · 2/4/6/B";
    body = `
      <div class="fg-face-css face-90g">
        <div class="fg-face-brand"><span class="fg-diamond"></span><div><b>FORTINET</b><small>FortiGate 90G</small></div></div>
        <div class="fg-face-leds">
          ${ledBtn("BLE", false, META.ble)}
          ${ledBtn("HA", false, META.ha)}
          ${ledBtn("POWER", true, META.pwr)}
          ${ledBtn("STATUS", true, META.status)}
        </div>
        <div class="fg-stack">
          ${portBtn("CON", "mgmt", META.con)}
          ${portBtn("USB", "mgmt usb", META.usb)}
        </div>
        <div class="fg-shared">
          <div class="fg-stack">
            ${sfpBtn("SFP+1", "up", META.sfp1)}
            ${sfpBtn("SFP+2", "", META.sfp2)}
          </div>
          <div class="fg-stack">
            ${portBtn("WAN1", "up", META.wan1)}
            ${portBtn("WAN2", "up", META.wan2)}
          </div>
          <span class="fg-shared-tag">shared</span>
        </div>
        <div class="fg-block8">
          <div class="fg-row">
            ${portBtn("1", "up", META.p1)}
            ${portBtn("3", "up", META.p3)}
            ${portBtn("5", "", META.p5)}
            ${portBtn("A", "up", META.portA)}
          </div>
          <div class="fg-row">
            ${portBtn("2", "up", META.p2)}
            ${portBtn("4", "", META.p4)}
            ${portBtn("6", "", META.p6)}
            ${portBtn("B", "up", META.portB)}
          </div>
        </div>
        <div class="fg-ant" title="Antenna"></div>
      </div>`;
  } else if (family === "60f") {
    caption = "FG-60F generico fiel — USB · CON · WAN2 · WAN1 · DMZ · B · A · 5..1";
    body = `
      <div class="fg-face-css face-60f">
        <div class="fg-face-brand"><span class="fg-diamond"></span><div><b>FORTINET</b><small>FortiGate 60F</small></div></div>
        <div class="fg-face-leds">
          ${ledBtn("HA", false, META.ha)}
          ${ledBtn("POWER", true, META.pwr)}
          ${ledBtn("STATUS", true, META.status)}
        </div>
        <div class="fg-row flat">
          ${portBtn("USB", "mgmt usb", META.usb)}
          ${portBtn("CON", "mgmt", META.con)}
          ${portBtn("WAN2", "up", META.wan2)}
          ${portBtn("WAN1", "up", META.wan1)}
          ${portBtn("DMZ", "up", META.dmz)}
          ${portBtn("B", "up", META.portB)}
          ${portBtn("A", "up", META.portA)}
          ${portBtn("5", "", META.p5)}
          ${portBtn("4", "", META.p4)}
          ${portBtn("3", "up", META.p3)}
          ${portBtn("2", "up", META.p2)}
          ${portBtn("1", "up", META.p1)}
        </div>
      </div>`;
  } else {
    caption = "FG-40F generico fiel — USB · CON · WAN · A · 3 · 2 · 1";
    body = `
      <div class="fg-face-css face-40f">
        <div class="fg-face-brand"><span class="fg-diamond"></span><div><b>FORTINET</b><small>FortiGate 40F</small></div></div>
        <div class="fg-face-leds">
          ${ledBtn("HA", false, META.ha)}
          ${ledBtn("POWER", true, META.pwr)}
          ${ledBtn("STATUS", true, META.status)}
        </div>
        <div class="fg-row flat">
          ${portBtn("USB", "mgmt usb", META.usb)}
          ${portBtn("CON", "mgmt", META.con)}
          ${portBtn("WAN", "up", META.wan)}
          ${portBtn("A", "up", META.portA)}
          ${portBtn("3", "up", META.p3)}
          ${portBtn("2", "up", META.p2)}
          ${portBtn("1", "up", META.p1)}
        </div>
      </div>`;
  }
  return {
    caption,
    body,
    tips: _tipSlots.join(""),
    rules: _tipRules.slice(),
  };
}

const allTipRules = [];

function card(fw) {
  const F = buildFace(fw.family);
  allTipRules.push(...F.rules);
  const thumb = thumbs[fw.family] || "";
  return `
  <div class="fg-card" data-host="${fw.host}">
    <div class="fg-head">
      <div class="fg-head-left">
        ${thumb ? `<img class="fg-thumb" src="${thumb}" alt="${fw.model}"/>` : ""}
        <div>
          <div class="fg-title">${fw.host}</div>
          <div class="fg-sub">${fw.sku} · ${fw.model} · ${fw.site}</div>
        </div>
      </div>
      <div class="fg-badge">ONLINE</div>
    </div>
    <div class="fg-chassis">
      ${F.body}
      ${F.tips}
      <div class="fg-cap">${F.caption}</div>
      <div class="dock-idle">Passe o mouse em porta/LED — tipo, media, velocidade, funcao</div>
    </div>
    <div class="fg-legend">
      <span><i class="dot up"></i> Hint UP</span>
      <span><i class="dot down"></i> Down / mgmt</span>
      <span class="hint">CSS generico fiel ao frontal real</span>
    </div>
  </div>`;
}

const css = `<style>
  .fg-wrap{display:block;padding:8px 4px 12px;font-family:Segoe UI,system-ui,sans-serif;color:#e2e8f0;overflow:visible}
  .fg-card{display:none;width:100%;max-width:1040px;margin:0 auto;background:linear-gradient(180deg,#111827,#0b1220);border:1px solid #1f2937;border-radius:12px;padding:16px;box-shadow:0 8px 24px rgba(0,0,0,.35);overflow:visible}
  .fg-card[data-host="\${host}"]{display:block}
  .fg-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;gap:8px}
  .fg-head-left{display:flex;align-items:center;gap:12px;min-width:0}
  .fg-thumb{width:72px;height:46px;object-fit:cover;border-radius:6px;border:1px solid #334155;flex:0 0 auto}
  .fg-title{font-weight:700;font-size:16px}
  .fg-sub{color:#94a3b8;font-size:12px;margin-top:2px}
  .fg-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;background:#14532d;color:#86efac;border:1px solid #166534}
  .fg-chassis{position:relative;padding:12px 12px 150px;overflow:visible}
  .fg-face-css{display:flex;align-items:flex-end;gap:10px;flex-wrap:wrap;background:linear-gradient(180deg,#f8fafc,#e2e8f0 55%,#cbd5e1);color:#111827;border-radius:10px;padding:16px 18px 18px;border:1px solid #94a3b8;box-shadow:inset 0 1px 0 #fff,0 8px 20px rgba(0,0,0,.25)}
  .fg-face-brand{display:flex;align-items:center;gap:8px;margin-right:6px;align-self:center}
  .fg-face-brand b{display:block;font-size:13px;letter-spacing:.04em}
  .fg-face-brand small{display:block;font-size:10px;color:#64748b;font-weight:600}
  .fg-diamond{width:16px;height:16px;background:#e31c23;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
  .fg-face-leds{display:flex;flex-direction:column;gap:6px;padding:4px 6px;background:rgba(0,0,0,.04);border-radius:4px;border:1px solid rgba(0,0,0,.08)}
  .fg-l{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:8px;font-weight:700;color:#475569;background:transparent;border:0;cursor:help;padding:0}
  .fg-l i{width:8px;height:8px;border-radius:50%;background:#94a3b8;display:block;border:1px solid #64748b}
  .fg-l.on i{background:#22c55e;box-shadow:0 0 7px #22c55e;border-color:#16a34a}
  .fg-stack{display:flex;flex-direction:column;gap:6px}
  .fg-shared{position:relative;display:flex;gap:8px;padding:8px 8px 14px;border:1px dashed #94a3b8;border-radius:6px}
  .fg-shared-tag{position:absolute;bottom:2px;left:50%;transform:translateX(-50%);font-size:8px;font-weight:700;color:#64748b;letter-spacing:.06em;text-transform:uppercase}
  .fg-block8{display:flex;flex-direction:column;gap:6px;padding:6px;background:rgba(15,23,42,.06);border-radius:6px;border:1px solid #cbd5e1}
  .fg-row{display:flex;gap:6px;align-items:flex-end}
  .fg-row.flat{flex-wrap:wrap}
  .fg-p{width:44px;background:transparent;border:0;padding:0;cursor:help;text-align:center;color:#0f172a}
  .fg-p:hover,.fg-p:focus,.fg-l:hover,.fg-l:focus{outline:none}
  .fg-p:hover .fg-p-jack,.fg-p:focus .fg-p-jack,.fg-p:hover .fg-p-cage,.fg-p:focus .fg-p-cage{box-shadow:0 0 0 2px #38bdf8}
  .fg-p-jack{position:relative;display:block;height:26px;background:linear-gradient(180deg,#57534e,#1c1917);border-radius:2px;border:1px solid #0c0a09;padding:3px 2px 2px}
  .fg-p-jack i{position:absolute;top:2px;width:5px;height:5px;border-radius:1px;background:#44403c}
  .fg-p-jack i.L{left:3px}.fg-p-jack i.R{right:3px}
  .fg-p.up .fg-p-jack i.L{background:#22c55e;box-shadow:0 0 4px #22c55e}
  .fg-p.up .fg-p-jack i.R{background:#f59e0b;box-shadow:0 0 4px #f59e0b}
  .fg-p-jack:after{content:"";display:block;margin-top:6px;height:11px;background:#020617;border-radius:1px;border:1px solid #292524;box-shadow:inset 0 1px 2px #000}
  .fg-p.usb .fg-p-jack{background:linear-gradient(180deg,#1d4ed8,#1e3a8a);height:22px}
  .fg-p.usb .fg-p-jack:after{background:#1e40af;margin-top:4px;height:10px}
  .fg-p-cage{display:block;height:28px;background:linear-gradient(180deg,#78716c,#292524);border-radius:3px;border:1px solid #0c0a09;box-shadow:inset 0 0 0 4px #0c0a09}
  .fg-p.up .fg-p-cage{box-shadow:inset 0 0 0 4px #0c0a09,0 0 0 1px #22c55e}
  .fg-p-name{display:block;font-size:8px;font-weight:800;margin-top:3px;color:#334155;letter-spacing:.02em}
  .fg-p.sfp{width:48px}
  .fg-p.mgmt{width:40px}
  .fg-ant{width:18px;height:18px;border-radius:50%;border:2px solid #a8a29e;background:radial-gradient(circle at 35% 30%,#fef3c7,#b45309);align-self:center;margin-left:4px}
  .fg-tip-slot{display:none;position:absolute;left:12px;right:12px;bottom:10px;z-index:80}
  .fg-tip-slot .dev-tip{display:block;position:relative;left:auto;right:auto;bottom:auto;width:100%}
  .fg-chassis:has(.fg-p:hover) .dock-idle,.fg-chassis:has(.fg-p:focus) .dock-idle,.fg-chassis:has(.fg-l:hover) .dock-idle,.fg-chassis:has(.fg-l:focus) .dock-idle{visibility:hidden}
  .fg-cap{margin-top:10px;font-size:11px;color:#94a3b8}
  .fg-legend{display:flex;gap:14px;margin-top:12px;color:#94a3b8;font-size:11px;flex-wrap:wrap}
  .fg-legend span{display:inline-flex;align-items:center;gap:5px}
  .fg-legend .hint{margin-left:auto;color:#64748b;font-style:italic}
  .dot{width:8px;height:8px;border-radius:50%;display:inline-block}
  .dot.up{background:#22c55e}.dot.down{background:#6b7280}
  ${tipCss}
</style>`;

const cardsHtml = FIREWALLS.map(card).join("");
const uniqueTipRules = [...new Set(allTipRules)];
const panelHtml = `${css.replace(
  "</style>",
  `${uniqueTipRules.join("")}</style>`
)}<div class="fg-wrap">${cardsHtml}</div>`.replace(/\\\$\{host\}/g, "${host}");

function zbxTarget(itemFilter) {
  return {
    refId: "A",
    datasource: DS,
    schema: 12,
    queryType: "0",
    group: { filter: "/.*/" },
    host: { filter: "$host" },
    application: { filter: "" },
    item: { filter: itemFilter },
    itemTag: { filter: "" },
    proxy: { filter: "" },
    trigger: { filter: "" },
    tags: { filter: "" },
    macro: { filter: "" },
    textFilter: "",
    mode: 0,
    functions: [],
    options: {
      showDisabledItems: false,
      skipEmptyValues: false,
      disableDataAlignment: false,
      useTrends: "default",
      useZabbixValueMapping: false,
      count: false,
      legendFormat: "{{item}}",
    },
    resultFormat: "time_series",
  };
}

function statPanel(id, title, x, y, w, itemFilter, unit) {
  return {
    id,
    type: "stat",
    title,
    gridPos: { h: 4, w, x, y },
    datasource: DS,
    targets: [zbxTarget(itemFilter)],
    fieldConfig: {
      defaults: {
        unit: unit || "none",
        thresholds: { mode: "absolute", steps: [{ color: "green", value: null }, { color: "red", value: 80 }] },
      },
      overrides: [],
    },
    options: {
      reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false },
      colorMode: "value",
      graphMode: "area",
      textMode: "auto",
    },
  };
}

function timeseriesPanel(id, title, y, itemFilter, unit) {
  return {
    id,
    type: "timeseries",
    title,
    gridPos: { h: 8, w: 12, x: 0, y },
    datasource: DS,
    targets: [zbxTarget(itemFilter)],
    fieldConfig: {
      defaults: {
        unit: unit || "bps",
        custom: { drawStyle: "line", lineInterpolation: "smooth", fillOpacity: 15, showPoints: "never" },
      },
      overrides: [],
    },
    options: { legend: { displayMode: "list", placement: "bottom", showLegend: true }, tooltip: { mode: "multi" } },
  };
}

fs.writeFileSync(path.join(BASE, "panel.html"), panelHtml, "utf8");

const dash = JSON.parse(fs.readFileSync(path.join(BASE, "dashboard.json"), "utf8"));
dash.title = "Fortinet - Firewalls CPD (frontal)";
dash.description = "Chassis CSS generico fiel ao frontal real + trafego Zabbix.";
dash.uid = dash.uid || "fortinet-cpd-fw-3d";
const hostVar = dash.templating.list.find((v) => v.name === "host");
if (hostVar) {
  hostVar.includeAll = false;
  hostVar.multi = false;
  hostVar.allowCustomValue = false;
  hostVar.query = FIREWALLS.map((f) => f.host).join(",");
  hostVar.current = { selected: true, text: FIREWALLS[0].host, value: FIREWALLS[0].host };
  hostVar.options = FIREWALLS.map((f, i) => ({
    selected: i === 0,
    text: f.host + (f.site ? " - " + f.site.split("·")[0].trim() : ""),
    value: f.host,
  }));
}

const chassis = {
  id: 1,
  type: "text",
  title: "Chassis FortiGate - CSS fiel ao real",
  description: "Layout de portas igual ao equipamento; hover com detalhe.",
  gridPos: { h: 16, w: 24, x: 0, y: 0 },
  options: { mode: "html", content: panelHtml },
};

const kpiY = 16;
dash.panels = [
  chassis,
  { id: 10, type: "row", title: "KPIs do host", gridPos: { h: 1, w: 24, x: 0, y: kpiY }, collapsed: false },
  statPanel(2, "Disponibilidade (ICMP)", 0, kpiY + 1, 4, "ICMP ping"),
  statPanel(3, "CPU", 4, kpiY + 1, 4, "CPU utilization", "percent"),
  statPanel(4, "Memoria", 8, kpiY + 1, 4, "Memory utilization", "percent"),
  statPanel(5, "Sessoes IPv4", 12, kpiY + 1, 4, "IPv4 Active sessions"),
  statPanel(6, "Tuneis IPsec", 16, kpiY + 1, 4, "Active IPsec VPN tunnels"),
  statPanel(7, "Latencia ICMP", 20, kpiY + 1, 4, "ICMP response time", "s"),
  { id: 30, type: "row", title: "Trafego de interfaces (Zabbix)", gridPos: { h: 1, w: 24, x: 0, y: kpiY + 5 }, collapsed: false },
  { ...timeseriesPanel(31, "Trafego recebido (WAN/LAN)", kpiY + 6, "/Interface (AGGR_WAN|AGGR_LAN|wan|lan1|lan3).*Bits received/", "bps"), gridPos: { h: 8, w: 12, x: 0, y: kpiY + 6 } },
  { ...timeseriesPanel(32, "Trafego enviado (WAN/LAN)", kpiY + 6, "/Interface (AGGR_WAN|AGGR_LAN|wan|lan1|lan3).*Bits sent/", "bps"), gridPos: { h: 8, w: 12, x: 12, y: kpiY + 6 } },
];

dash.links = [
  { title: "Mapa logico Capri", type: "link", url: "/d/capri-topo-logica", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
  { title: "Racks CPD BGP", type: "link", url: "/d/bgp-cpd-racks", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
  { title: "Switches Cisco (frontal)", type: "link", url: "/d/cisco-sw-frontal", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
];

fs.writeFileSync(path.join(BASE, "dashboard.json"), JSON.stringify(dash, null, 2));
fs.writeFileSync(
  path.join(BASE, "api_payload.json"),
  JSON.stringify({ dashboard: dash, folderUid: "dfl6r1z00syyof", overwrite: true, message: "fix tip dock: tip fora do botao + grid tip-k/tip-v" })
);
console.log("fw ok", fs.statSync(path.join(BASE, "api_payload.json")).size);
