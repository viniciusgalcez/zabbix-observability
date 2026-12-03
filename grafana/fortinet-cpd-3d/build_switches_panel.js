const fs = require("fs");
const path = require("path");
const { SWITCHES } = require("./inventory-devices");
const { tipCard, tipCss } = require("./tip-helpers");

const BASE = __dirname;
const OUT = path.join(BASE, "..", "cisco-sw-frontal");
const DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };
fs.mkdirSync(OUT, { recursive: true });

function tip(meta) {
  return tipCard(meta);
}

let _tipSeq = 0;
const _tipRules = [];
const _tipSlots = [];
const allTipRules = [];

function resetTips() {
  _tipSeq = 0;
  _tipRules.length = 0;
  _tipSlots.length = 0;
}

function bindTip(meta) {
  const id = `t${++_tipSeq}`;
  _tipRules.push(
    `.sw-chassis:has([data-tip="${id}"]:hover) .sw-tip-slot[data-tip="${id}"],.sw-chassis:has([data-tip="${id}"]:focus) .sw-tip-slot[data-tip="${id}"]{display:block}`
  );
  _tipSlots.push(`<div class="sw-tip-slot" data-tip="${id}">${tip(meta)}</div>`);
  return id;
}

function gePort(n, upHint) {
  const up = upHint ? " up" : "";
  const ifName = `gi1/0/${n}`;
  const id = bindTip({
    title: ifName,
    state: upHint ? "UP" : "DOWN",
    fields: [
      { label: "SNMP", value: `GigabitEthernet1/0/${n}` },
      { label: "Tipo", value: "Acesso PoE+" },
      { label: "Media", value: "RJ45" },
      { label: "Velocidade", value: "1G" },
      { label: "PoE", value: "Sim (PoE+)" },
      { label: "Funcao", value: "Access / endpoint" },
    ],
    note: "Porta de acesso CBS/C1300 - alimenta AP/telefone/camera via PoE+.",
  });
  return `<div class="sw-port ge${up}" tabindex="0" data-tip="${id}"><div class="jack"><span class="led L"></span><span class="led R"></span><span class="mouth"></span></div><div class="name">${n}</div></div>`;
}

function tePort(n, upHint) {
  const up = upHint ? " up" : "";
  const ifName = `te1/0/${n}`;
  const id = bindTip({
    title: ifName,
    state: upHint ? "UP" : "DOWN",
    fields: [
      { label: "SNMP", value: `TenGigabitEthernet1/0/${n}` },
      { label: "Tipo", value: "Uplink" },
      { label: "Media", value: "SFP+" },
      { label: "Velocidade", value: "10G" },
      { label: "PoE", value: "Nao" },
      { label: "Funcao", value: "Uplink / stack / CPD" },
    ],
    note: "Uplink 10G - tipicamente fibra ou DAC para CPD / peer switch.",
  });
  return `<div class="sw-port te${up}" tabindex="0" data-tip="${id}"><div class="cage"><span class="bay"></span></div><div class="name">te${n}</div></div>`;
}

function led(name, on, meta) {
  const id = bindTip(meta);
  return `<div class="sw-led ${on ? "on" : "off"}" tabindex="0" data-tip="${id}"><i></i><span>${name}</span></div>`;
}

function chassis(sw) {
  resetTips();
  const half = sw.ge / 2;
  const top = [];
  const bot = [];
  for (let i = 1; i <= half; i++) top.push(gePort(i, i <= 8));
  for (let i = half + 1; i <= sw.ge; i++) bot.push(gePort(i, i <= half + 4));
  const group = (arr) => {
    const out = [];
    arr.forEach((p, idx) => {
      if (idx > 0 && idx % 12 === 0) out.push(`<div class="sw-sep"></div>`);
      out.push(p);
    });
    return out.join("");
  };
  const uplinks = [1, 2, 3, 4].map((n) => tePort(n, n <= 2)).join("");
  const brand = sw.model.startsWith("C1300") ? "Cisco Catalyst 1300" : "Cisco Business 350";
  const leds = `
            ${led("SYS", true, { title: "SYS", state: "UP", fields: [{ label: "Tipo", value: "System LED" }, { label: "Significado", value: "Equipamento ligado" }, { label: "Cor", value: "Verde = OK" }] })}
            ${led("RPS", false, { title: "RPS", state: "DOWN", fields: [{ label: "Tipo", value: "Redundant PSU" }, { label: "Estado", value: "Sem RPS" }, { label: "Cor", value: "Off" }], note: "Acende se fonte redundante estiver presente." })}
            ${led("PoE", true, { title: "PoE", state: "UP", fields: [{ label: "Tipo", value: "Power over Ethernet" }, { label: "Budget", value: "Ativo" }, { label: "Portas", value: `gi1/0/1-${sw.ge}` }], note: "PoE+ nas portas de acesso." })}`;
  allTipRules.push(..._tipRules);
  return `
  <div class="sw-card" data-host="${sw.host}">
    <div class="sw-head">
      <div>
        <div class="sw-title">${sw.host}</div>
        <div class="sw-sub">${sw.model} · ${sw.site}</div>
      </div>
      <div class="sw-badge">ONLINE</div>
    </div>
    <div class="sw-chassis">
      <div class="sw-bezel">
        <div class="sw-screw tl"></div><div class="sw-screw tr"></div>
        <div class="sw-toprow">
          <div class="sw-brand"><span class="sw-mark"></span><span class="sw-brand-txt">${brand}<small>${sw.model}</small></span></div>
          <div class="sw-leds">${leds}</div>
        </div>
        <div class="sw-face">
          <div class="sw-bank">
            <div class="sw-rowlabel">gi1/0/1 – gi1/0/${half}</div>
            <div class="sw-row">${group(top)}</div>
            <div class="sw-rowlabel">gi1/0/${half + 1} – gi1/0/${sw.ge}</div>
            <div class="sw-row">${group(bot)}</div>
          </div>
          <div class="sw-uplink-wrap">
            <div class="sw-rowlabel">SFP+ 10G</div>
            <div class="sw-row uplink">${uplinks}</div>
          </div>
        </div>
        <div class="sw-screw bl"></div><div class="sw-screw br"></div>
      </div>
      ${_tipSlots.join("")}
      <div class="sw-cap">${sw.model}: ${sw.ge}x 1G PoE+ (gi1/0/1-${sw.ge}) + 4x 10G SFP+ (te1/0/1-4)</div>
      <div class="dock-idle">Passe o mouse em uma porta/LED — SNMP, tipo, media, velocidade, PoE e funcao</div>
    </div>
    <div class="sw-legend">
      <span><i class="dot up"></i> Link UP (exemplo)</span>
      <span><i class="dot down"></i> Down</span>
      <span><i class="dot te"></i> SFP+ 10G</span>
      <span class="hint">frontal 1U estilo CBS/C1300</span>
    </div>
  </div>`;
}

const css = `<style>
  .sw-wrap{display:block;padding:8px 4px 12px;font-family:Segoe UI,system-ui,sans-serif;color:#e2e8f0;overflow:visible}
  .sw-card{display:none;width:100%;max-width:1180px;margin:0 auto;background:linear-gradient(180deg,#0f172a,#020617);border:1px solid #1e293b;border-radius:12px;padding:16px;box-shadow:0 8px 24px rgba(0,0,0,.4);overflow:visible}
  .sw-card[data-host="\${host}"]{display:block}
  .sw-head{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;gap:8px}
  .sw-title{font-weight:700;font-size:16px}
  .sw-sub{color:#94a3b8;font-size:12px;margin-top:2px}
  .sw-badge{font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;background:#14532d;color:#86efac;border:1px solid #166534}
  .sw-chassis{position:relative;padding:0 0 150px;overflow:visible}
  .sw-bezel{position:relative;background:linear-gradient(180deg,#d4d4d8 0%,#a1a1aa 42%,#71717a 100%);color:#111827;border-radius:6px;padding:14px 18px 16px;border:1px solid #52525b;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 0 rgba(0,0,0,.18),0 6px 18px rgba(0,0,0,.35)}
  .sw-screw{position:absolute;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#e5e5e5,#737373 55%,#404040);box-shadow:inset 0 0 0 1px #27272a}
  .sw-screw.tl{top:8px;left:8px}.sw-screw.tr{top:8px;right:8px}.sw-screw.bl{bottom:8px;left:8px}.sw-screw.br{bottom:8px;right:8px}
  .sw-toprow{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap;padding:0 8px}
  .sw-brand{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13px}
  .sw-brand-txt{display:flex;flex-direction:column;line-height:1.15}
  .sw-brand-txt small{font-weight:600;font-size:10px;color:#3f3f46}
  .sw-mark{width:18px;height:18px;background:#049fd9;border-radius:2px;box-shadow:0 0 0 1px #0369a1}
  .sw-leds{display:flex;gap:12px;padding:4px 8px;background:rgba(0,0,0,.08);border-radius:4px;border:1px solid rgba(0,0,0,.12)}
  .sw-led{position:static;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:9px;color:#3f3f46;font-weight:700;cursor:help}
  .sw-led i{width:9px;height:9px;border-radius:50%;background:#57534e;display:block;border:1px solid #292524}
  .sw-led.on i{background:#22c55e;box-shadow:0 0 7px #22c55e}
  .sw-face{display:flex;gap:12px;align-items:stretch;flex-wrap:wrap}
  .sw-bank{flex:1 1 640px;min-width:0;background:linear-gradient(180deg,#3f3f46,#27272a);border-radius:4px;padding:8px 10px 10px;border:1px solid #18181b;box-shadow:inset 0 2px 4px rgba(0,0,0,.45)}
  .sw-rowlabel{font-size:9px;font-weight:700;color:#a1a1aa;margin:6px 0 4px;letter-spacing:.04em;text-transform:uppercase}
  .sw-row{display:flex;flex-wrap:wrap;gap:2px;align-items:flex-end}
  .sw-row.uplink{gap:6px}
  .sw-sep{width:2px;align-self:stretch;background:linear-gradient(180deg,#71717a,#3f3f46);margin:0 4px;border-radius:1px}
  .sw-port{position:static;width:26px;text-align:center;cursor:help}
  .sw-port.te{width:46px}
  .sw-port:hover,.sw-port:focus,.sw-led:hover,.sw-led:focus{outline:none}
  .sw-port:hover .jack,.sw-port:focus .jack,.sw-port:hover .cage,.sw-port:focus .cage{box-shadow:0 0 0 2px #38bdf8}
  .sw-port .jack{position:relative;height:22px;background:linear-gradient(180deg,#52525b,#18181b);border-radius:2px;border:1px solid #09090b;padding:3px 2px 2px}
  .sw-port .jack .led{position:absolute;top:2px;width:4px;height:4px;border-radius:1px;background:#3f3f46}
  .sw-port .jack .led.L{left:3px}.sw-port .jack .led.R{right:3px}
  .sw-port.up .jack .led.L{background:#22c55e;box-shadow:0 0 3px #22c55e}
  .sw-port.up .jack .led.R{background:#f59e0b;box-shadow:0 0 3px #f59e0b}
  .sw-port .jack .mouth{display:block;margin-top:5px;height:10px;background:#020617;border-radius:1px;border:1px solid #27272a;box-shadow:inset 0 1px 2px #000}
  .sw-port .cage{height:28px;background:linear-gradient(180deg,#64748b,#1e293b);border-radius:3px;border:1px solid #0f172a;padding:4px 3px;box-shadow:inset 0 1px 0 rgba(255,255,255,.15)}
  .sw-port .cage .bay{display:block;height:100%;background:linear-gradient(180deg,#0f172a,#020617);border-radius:2px;border:1px solid #334155;box-shadow:inset 0 2px 4px #000}
  .sw-port.up .cage .bay{box-shadow:inset 0 0 0 1px #22c55e,inset 0 2px 4px #000}
  .sw-port .name{font-size:8px;font-weight:700;color:#e4e4e7;line-height:1.2;margin-top:2px}
  .sw-tip-slot{display:none;position:absolute;left:12px;right:12px;bottom:8px;z-index:80}
  .sw-tip-slot .dev-tip{display:block;position:relative;left:auto;right:auto;bottom:auto;width:100%}
  .sw-chassis:has(.sw-port:hover) .dock-idle,.sw-chassis:has(.sw-port:focus) .dock-idle,.sw-chassis:has(.sw-led:hover) .dock-idle,.sw-chassis:has(.sw-led:focus) .dock-idle{visibility:hidden}
  .sw-cap{margin-top:10px;font-size:11px;color:#94a3b8;font-weight:600}
  .sw-legend{display:flex;gap:14px;margin-top:12px;color:#94a3b8;font-size:11px;flex-wrap:wrap}
  .sw-legend span{display:inline-flex;align-items:center;gap:5px}
  .sw-legend .hint{margin-left:auto;color:#64748b;font-style:italic}
  .dot{width:8px;height:8px;border-radius:50%;display:inline-block}
  .dot.up{background:#22c55e}.dot.down{background:#6b7280}.dot.te{background:#38bdf8}
  .sw-uplink-wrap{flex:0 0 auto;min-width:210px;background:linear-gradient(180deg,#334155,#1e293b);border-radius:4px;padding:8px 10px 10px;border:1px solid #0f172a;box-shadow:inset 0 2px 4px rgba(0,0,0,.4)}
  .sw-uplink-wrap .sw-rowlabel{color:#94a3b8}
  ${tipCss}
</style>`;

const cardsHtml = SWITCHES.map(chassis).join("");
const uniqueTipRules = [...new Set(allTipRules)];
const panelHtml = `${css.replace(
  "</style>",
  `${uniqueTipRules.join("")}</style>`
)}<div class="sw-wrap">${cardsHtml}</div>`.replace(/\\\$\{host\}/g, "${host}");

function zbxTarget(itemFilter, legend) {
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
      legendFormat: legend || "",
    },
    resultFormat: "time_series",
  };
}

const hostQuery = SWITCHES.map((s) => s.host).join(",");
const kpiY = 19;
const dashboard = {
  uid: "cisco-sw-frontal",
  title: "Cisco - Switches (frontal)",
  description:
    "Chassis fiel CBS350/C1300 + detalhe por porta (SNMP/tipo/PoE) + metricas Zabbix. Um switch por vez.",
  tags: ["cisco", "switch", "zabbix", "rede", "frontal"],
  timezone: "browser",
  editable: true,
  graphTooltip: 1,
  schemaVersion: 42,
  version: 1,
  refresh: "30s",
  time: { from: "now-1h", to: "now" },
  timepicker: { refresh_intervals: ["10s", "30s", "1m", "5m"] },
  fiscalYearStartMonth: 0,
  liveNow: true,
  annotations: { list: [] },
  links: [
    { title: "Mapa lógico Capri", type: "link", url: "/d/capri-topo-logica", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
    { title: "Switches operacional", type: "link", url: "/d/capri-switches", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
    { title: "FortiGate frontal", type: "link", url: "/d/fortinet-cpd-fw-3d", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
  ],
  templating: {
    list: [
      {
        name: "host",
        label: "Switch",
        type: "custom",
        query: hostQuery,
        includeAll: false,
        multi: false,
        allowCustomValue: false,
        current: { selected: true, text: SWITCHES[0].host, value: SWITCHES[0].host },
        options: SWITCHES.map((s, i) => ({
          selected: i === 0,
          text: `${s.host} (${s.model})`,
          value: s.host,
        })),
        hide: 0,
        skipUrlSync: false,
      },
    ],
  },
  panels: [
    {
      id: 1,
      type: "text",
      title: "Chassis Cisco - detalhe por interface",
      description: "Hover: SNMP gi/te, tipo, media, velocidade, PoE e funcao.",
      gridPos: { h: 19, w: 24, x: 0, y: 0 },
      options: { mode: "html", content: panelHtml },
      transparent: false,
    },
    { id: 10, type: "row", title: "KPIs do host", gridPos: { h: 1, w: 24, x: 0, y: kpiY }, collapsed: false },
    {
      id: 2,
      type: "stat",
      title: "SNMP availability",
      gridPos: { h: 4, w: 6, x: 0, y: kpiY + 1 },
      datasource: DS,
      targets: [zbxTarget("/^SNMP agent availability$/")],
      fieldConfig: { defaults: { mappings: [{ type: "value", options: { 1: { text: "UP", color: "green" }, 2: { text: "DOWN", color: "red" } } }], thresholds: { mode: "absolute", steps: [{ color: "green", value: null }] } }, overrides: [] },
      options: { reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false }, colorMode: "background", graphMode: "none", textMode: "auto" },
    },
    {
      id: 3,
      type: "stat",
      title: "Latencia ICMP",
      gridPos: { h: 4, w: 6, x: 6, y: kpiY + 1 },
      datasource: DS,
      targets: [zbxTarget("/^ICMP response time$/")],
      fieldConfig: { defaults: { unit: "s" }, overrides: [] },
      options: { reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false }, colorMode: "value", graphMode: "area", textMode: "auto" },
    },
    {
      id: 4,
      type: "stat",
      title: "ICMP loss",
      gridPos: { h: 4, w: 6, x: 12, y: kpiY + 1 },
      datasource: DS,
      targets: [zbxTarget("/^ICMP loss$/")],
      fieldConfig: { defaults: { unit: "percent" }, overrides: [] },
      options: { reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false }, colorMode: "value", graphMode: "area", textMode: "auto" },
    },
    {
      id: 5,
      type: "stat",
      title: "ICMP ping",
      gridPos: { h: 4, w: 6, x: 18, y: kpiY + 1 },
      datasource: DS,
      targets: [zbxTarget("/^ICMP ping$/")],
      fieldConfig: { defaults: { mappings: [{ type: "value", options: { 1: { text: "UP", color: "green" }, 0: { text: "DOWN", color: "red" } } }] }, overrides: [] },
      options: { reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false }, colorMode: "background", graphMode: "none", textMode: "auto" },
    },
    { id: 20, type: "row", title: "Trafego de interfaces (Zabbix)", gridPos: { h: 1, w: 24, x: 0, y: kpiY + 5 }, collapsed: false },
    {
      id: 21,
      type: "timeseries",
      title: "Bits received (interfaces)",
      gridPos: { h: 9, w: 12, x: 0, y: kpiY + 6 },
      datasource: DS,
      targets: [zbxTarget("/^Interface .*Bits received$/", "{{item}}")],
      fieldConfig: { defaults: { unit: "bps", custom: { drawStyle: "line", fillOpacity: 10, showPoints: "never" } }, overrides: [] },
      options: { legend: { displayMode: "list", placement: "bottom", showLegend: true, calcs: ["lastNotNull"] }, tooltip: { mode: "multi" } },
    },
    {
      id: 22,
      type: "timeseries",
      title: "Bits sent (interfaces)",
      gridPos: { h: 9, w: 12, x: 12, y: kpiY + 6 },
      datasource: DS,
      targets: [zbxTarget("/^Interface .*Bits sent$/", "{{item}}")],
      fieldConfig: { defaults: { unit: "bps", custom: { drawStyle: "line", fillOpacity: 10, showPoints: "never" } }, overrides: [] },
      options: { legend: { displayMode: "list", placement: "bottom", showLegend: true, calcs: ["lastNotNull"] }, tooltip: { mode: "multi" } },
    },
    {
      id: 23,
      type: "timeseries",
      title: "Operational status (interfaces)",
      gridPos: { h: 8, w: 24, x: 0, y: kpiY + 15 },
      datasource: DS,
      targets: [zbxTarget("/^Interface .*Operational status$/", "{{item}}")],
      fieldConfig: {
        defaults: {
          mappings: [
            { type: "value", options: { 1: { text: "up", color: "green" }, 2: { text: "down", color: "red" } } },
          ],
          custom: { drawStyle: "line", showPoints: "never", fillOpacity: 0 },
        },
        overrides: [],
      },
      options: { legend: { displayMode: "list", placement: "bottom", showLegend: true }, tooltip: { mode: "multi" } },
    },
  ],
};

fs.writeFileSync(path.join(OUT, "panel.html"), panelHtml, "utf8");
fs.writeFileSync(path.join(OUT, "dashboard.json"), JSON.stringify(dashboard, null, 2));
fs.writeFileSync(
  path.join(OUT, "api_payload.json"),
  JSON.stringify({
    dashboard,
    folderUid: "dfl6r1z00syyof",
    overwrite: true,
    message: "SW chassis 1U realista CSS + tips + KPIs Zabbix",
  })
);
console.log("switches", SWITCHES.length, "payload", fs.statSync(path.join(OUT, "api_payload.json")).size);
