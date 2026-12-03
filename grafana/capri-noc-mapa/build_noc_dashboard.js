/**
 * Capri NOC TV — enterprise piano black, ao vivo (ICMP 10s + UI live).
 * node build_noc_dashboard.js
 */
const fs = require("fs");
const path = require("path");

const BASE = __dirname;
const DS_ZBX = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };
const DS_PG = { type: "grafana-postgresql-datasource", uid: "afqzzjtc6y7eoc" };
const inv = JSON.parse(fs.readFileSync(path.join(BASE, "sites.json"), "utf8"));
const snapPath = path.join(BASE, "problems-snapshot.json");
const snap = fs.existsSync(snapPath)
  ? JSON.parse(fs.readFileSync(snapPath, "utf8"))
  : { problems: [], updatedAt: null };

const ZBX_UI = "https://zabbix.capricornio.corp.br";
const SEV = {
  0: { label: "Not classified", bg: "#6B7280" },
  1: { label: "Information", bg: "#3B82F6" },
  2: { label: "Warning", bg: "#EAB308" },
  3: { label: "Average", bg: "#F97316" },
  4: { label: "High", bg: "#EF4444" },
  5: { label: "Disaster", bg: "#991B1B" },
};

function escRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function escHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function sqlStr(s) {
  return String(s).replace(/'/g, "''");
}
function dashLink(title, url, blank) {
  return {
    title,
    type: "link",
    url,
    icon: blank ? "external link" : "dashboard",
    asDropdown: false,
    includeVars: false,
    keepTime: true,
    targetBlank: !!blank,
  };
}

function zbxTarget(hostFilter, itemFilter, refId) {
  return {
    refId: refId || "A",
    datasource: DS_ZBX,
    schema: 12,
    queryType: "0",
    group: { filter: "/.*/" },
    host: { filter: hostFilter },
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
      legendFormat: "{{host}}: {{item}}",
    },
    resultFormat: "time_series",
  };
}

function siteStat(id, title, x, y, w, host, item, unit, thresholds) {
  const mappings =
    item === "ICMP ping"
      ? [
          {
            type: "value",
            options: {
              "0": { text: "DOWN", color: "#EF4444" },
              "1": { text: "UP", color: "#22C55E" },
            },
          },
        ]
      : undefined;
  return {
    id,
    type: "stat",
    title,
    gridPos: { h: 3, w, x, y },
    transparent: true,
    datasource: DS_ZBX,
    targets: [zbxTarget(`/${escRe(host)}/`, `/^${escRe(item)}$/`)],
    fieldConfig: {
      defaults: {
        unit: unit || "none",
        thresholds: { mode: "absolute", steps: thresholds },
        mappings,
        color: { mode: "thresholds" },
      },
      overrides: [],
    },
    options: {
      reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false },
      colorMode: "value",
      graphMode: "none",
      textMode: "value_and_name",
      justifyMode: "center",
      text: { titleSize: 11, valueSize: 22 },
    },
  };
}

function durationLabel(clock) {
  const sec = Math.max(0, Math.floor(Date.now() / 1000 - Number(clock)));
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  return `${m}m ${s}s`;
}

function timeLabel(clock) {
  try {
    return new Date(Number(clock) * 1000).toLocaleString("pt-BR", { hour12: false });
  } catch {
    return String(clock);
  }
}

function buildThemeCss() {
  return `<style id="capri-noc-theme">
html,body,.grafana-app,.main-view,.page-dashboard,.dashboard-container,
.dashboard-scroll,.react-grid-layout,[class*="page-content"],
[class*="DashboardPage"],[class*="scrollbar-view"]{background:#000!important}
.react-grid-item>div,.panel-container,[class*="panel-container"],[data-viz-panel-key],section[data-panelid]{
  border-radius:14px!important;overflow:hidden!important}
.panel-container,[class*="PanelContainer"],.react-grid-item .panel,div[data-panelid]{
  background:#0A0A0A!important;border:1px solid #1A1A1A!important;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.03)!important}
[class*="panel-title"],[class*="PanelHeader"],.panel-title{background:transparent!important;border:none!important}
[class*="panel-content"],.panel-content{background:#0A0A0A!important}
footer,[class*="sidemenu"],[class*="submenu"],.sidemenu{background:#000!important;border-color:#1A1A1A!important}
.panel-loading,[class*="LoadingIndicator"],[class*="panel-loading"]{display:none!important;opacity:0!important}
.react-grid-item,.panel-content,[class*="panel-content"]{transition:none!important;animation:none!important}
</style>`;
}

function buildHeaderHtml() {
  const nProb = (snap.problems || []).length;
  return `${buildThemeCss()}<style>
.hdr{box-sizing:border-box;width:100%;height:100%;margin:0;padding:0 18px;display:flex;align-items:center;justify-content:space-between;
  background:linear-gradient(90deg,#000 0%,#0A0A0A 50%,#000 100%);color:#F5F5F5;font-family:"Segoe UI",Arial,Helvetica,sans-serif;
  border-radius:14px;border:1px solid #1A1A1A}
.hdr *{box-sizing:border-box}
.left{display:flex;align-items:center;gap:14px}
.brand{font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#CC3366;font-weight:700}
.title{font-size:18px;font-weight:600;letter-spacing:-.01em}
.live{display:inline-flex;align-items:center;gap:7px;padding:4px 10px;border-radius:999px;border:1px solid #1F1F1F;background:#111;font-size:10px;letter-spacing:.14em;font-weight:700}
.live i{width:7px;height:7px;border-radius:50%;background:#22C55E;box-shadow:0 0 0 0 rgba(34,197,94,.7);animation:pulse 1.6s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(34,197,94,.55)}70%{box-shadow:0 0 0 8px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}
.right{display:flex;align-items:center;gap:18px;font-variant-numeric:tabular-nums;color:#9A9A9A;font-size:12px}
.right strong{color:#F5F5F5;font-weight:600}
.clock{font-family:Consolas,"Courier New",monospace;font-size:20px;color:#F5F5F5;font-weight:700;letter-spacing:.04em}
</style>
<div class="hdr">
  <div class="left">
    <span class="brand">Capricórnio</span>
    <span class="title">NOC · Problemas</span>
    <span class="live"><i></i>AO VIVO</span>
  </div>
  <div class="right">
    <span><strong>${inv.sites.length}</strong> sites</span>
    <span><strong id="noc-prob-n">${nProb}</strong> problemas</span>
    <span>${escHtml(inv.region)}</span>
    <span class="clock" id="noc-clock">--:--:--</span>
  </div>
</div>
<script>
(function(){
  function tick(){
    var el=document.getElementById('noc-clock');
    if(!el) return;
    el.textContent=new Date().toLocaleTimeString('pt-BR',{hour12:false});
  }
  tick(); setInterval(tick,1000);
})();
</script>`;
}

function buildListHtml() {
  const sitesMeta = inv.sites.map((s) => ({
    code: s.short,
    fw: s.fw,
    color: s.color,
  }));

  const rows = inv.sites
    .map((s) => {
      const linkLab = { topo: "Topologia", fw: "Firewall", sw: "Switch", racks: "Racks" };
      const links = Object.entries(s.links || {})
        .map(([k, href]) => `<a href="${escHtml(href)}">${linkLab[k] || k}</a>`)
        .join('<span class="sep">·</span>');
      return `<div class="loc-row" data-code="${escHtml(s.short)}">
        <div class="c"><span class="dot" style="background:${s.color};box-shadow:0 0 10px ${s.color}66"></span>${escHtml(s.short)}</div>
        <div class="meta"><div class="n">${escHtml(s.name)}</div><div class="a">${escHtml(s.fw)}</div></div>
        <div class="up" data-up>—</div>
        <div class="rtt" data-rtt>—</div>
        <div class="ln">${links}</div>
      </div>`;
    })
    .join("");

  return `${buildThemeCss()}<style>
#capri-loc{box-sizing:border-box;width:100%;height:100%;margin:0;padding:0;background:#0A0A0A;color:#F2F2F2;font-family:"Segoe UI",Arial,Helvetica,sans-serif;display:flex;flex-direction:column;overflow:hidden;border-radius:12px;border:1px solid #1A1A1A}
#capri-loc *{box-sizing:border-box}
#capri-loc .loc-h{padding:12px 14px;border-bottom:1px solid #1A1A1A;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#8A8A8A;display:flex;justify-content:space-between;align-items:center}
#capri-loc .loc-h .tag{color:#22C55E;font-size:9px;letter-spacing:.12em}
#capri-loc .loc-cols,#capri-loc .loc-row{display:grid;grid-template-columns:52px minmax(110px,1.2fr) 56px 78px minmax(90px,1fr);gap:8px;align-items:center;padding:0 14px;width:100%}
#capri-loc .loc-cols{padding-top:8px;padding-bottom:8px;border-bottom:1px solid #1A1A1A;font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#666}
#capri-loc .loc-row{padding-top:11px;padding-bottom:11px;border-bottom:1px solid #141414;font-size:12px}
#capri-loc .loc-row:last-child{border-bottom:none}
#capri-loc .loc-row:hover{background:#111}
#capri-loc .c{font-family:Consolas,"Courier New",monospace;font-weight:700;font-size:11px;white-space:nowrap}
#capri-loc .c .dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px;vertical-align:middle}
#capri-loc .n{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#capri-loc .a{font-size:10px;color:#8A8A8A;margin-top:2px;font-family:Consolas,"Courier New",monospace;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#capri-loc .up{font-weight:700;font-size:15px;letter-spacing:.04em}
#capri-loc .up.is-up{color:#22C55E}
#capri-loc .up.is-down{color:#EF4444}
#capri-loc .rtt{font-family:Consolas,"Courier New",monospace;font-size:14px;color:#A3A3A3;font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:600}
#capri-loc .rtt.ok{color:#22C55E}
#capri-loc .rtt.warn{color:#EAB308}
#capri-loc .rtt.bad{color:#EF4444}
#capri-loc .ln{font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
#capri-loc .ln a{color:#F2F2F2;text-decoration:none;border-bottom:1px solid transparent}
#capri-loc .ln a:hover{border-bottom-color:#CC3366;color:#fff}
#capri-loc .sep{color:#555;margin:0 4px}
</style>
<div id="capri-loc">
  <div class="loc-h"><span>Localidades</span><span class="tag">● AO VIVO</span></div>
  <div class="loc-cols"><div>Site</div><div>Local / FW</div><div>UP</div><div>RTT</div><div>Links</div></div>
  ${rows}
</div>
<script>
(function(){
  var SITES = ${JSON.stringify(sitesMeta)};
  var DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };

  function escRe(s){ return String(s).replace(/[.*+?^$()|[\\]\\\\]/g, "\\\\$&"); }

  function zbxQuery(host, item, refId){
    return {
      refId: refId,
      datasource: DS,
      schema: 12,
      queryType: "0",
      group: { filter: "/.*/" },
      host: { filter: "/" + escRe(host) + "/" },
      application: { filter: "" },
      item: { filter: "/^" + escRe(item) + "$/" },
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
        legendFormat: "{{host}}"
      },
      resultFormat: "time_series"
    };
  }

  function lastNumber(frame){
    try {
      var fields = frame.schema.fields || [];
      var values = frame.data.values || [];
      var idx = -1;
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].type === "number" && fields[i].name !== "Time") { idx = i; break; }
      }
      if (idx < 0) {
        for (var j = fields.length - 1; j >= 0; j--) {
          if (fields[j].type === "number") { idx = j; break; }
        }
      }
      if (idx < 0) return null;
      var arr = values[idx] || [];
      for (var k = arr.length - 1; k >= 0; k--) {
        if (arr[k] !== null && arr[k] !== undefined && !isNaN(arr[k])) return Number(arr[k]);
      }
    } catch (e) {}
    return null;
  }

  function fmtRtt(sec){
    if (sec === null || sec === undefined || isNaN(sec)) return "—";
    if (sec < 0.001) return (sec * 1e6).toFixed(0) + " µs";
    if (sec < 1) return (sec * 1000).toFixed(2) + " ms";
    return sec.toFixed(2) + " s";
  }

  function rttClass(sec){
    if (sec === null || isNaN(sec)) return "";
    if (sec >= 0.12) return "bad";
    if (sec >= 0.05) return "warn";
    return "ok";
  }

  function apply(code, ping, rtt){
    var row = document.querySelector('#capri-loc .loc-row[data-code="' + code + '"]');
    if (!row) return;
    var upEl = row.querySelector("[data-up]");
    var rttEl = row.querySelector("[data-rtt]");
    if (upEl) {
      if (ping === 1) { upEl.textContent = "UP"; upEl.className = "up is-up"; }
      else if (ping === 0) { upEl.textContent = "DOWN"; upEl.className = "up is-down"; }
      else { upEl.textContent = "—"; upEl.className = "up"; }
    }
    if (rttEl) {
      rttEl.textContent = fmtRtt(rtt);
      rttEl.className = "rtt " + rttClass(rtt);
    }
  }

  async function refresh(){
    var queries = [];
    SITES.forEach(function(s, i){
      queries.push(zbxQuery(s.fw, "ICMP ping", "P" + i));
      queries.push(zbxQuery(s.fw, "ICMP response time", "R" + i));
    });
    try {
      var res = await fetch("/api/ds/query", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ queries: queries, from: "now-15m", to: "now" })
      });
      var json = await res.json();
      var results = json.results || {};
      SITES.forEach(function(s, i){
        var pingFrame = (results["P" + i] && results["P" + i].frames && results["P" + i].frames[0]) || null;
        var rttFrame = (results["R" + i] && results["R" + i].frames && results["R" + i].frames[0]) || null;
        apply(s.code, lastNumber(pingFrame), lastNumber(rttFrame));
      });
    } catch (e) {}
  }

  refresh();
  setInterval(refresh, 10000);
})();
</script>`;
}

function buildProblemsHtml() {
  const problems = (snap.problems || [])
    .slice()
    .sort((a, b) => Number(b.severity) - Number(a.severity) || Number(b.clock) - Number(a.clock));

  const rows = problems
    .map((p) => {
      const sev = SEV[Number(p.severity)] || SEV[0];
      const pulse = Number(p.severity) >= 4 ? " is-high" : "";
      return `<div class="pr-row${pulse}">
        <div class="c-time">${escHtml(timeLabel(p.clock))}</div>
        <div class="c-host" title="${escHtml(p.host)}">${escHtml(p.host)}</div>
        <div class="c-prob"><span class="pill" style="border-color:${sev.bg};background:${sev.bg}22">${escHtml(p.name)}</span></div>
        <div class="c-sev"><span class="sev" style="background:${sev.bg}">${escHtml(sev.label)}</span></div>
        <div class="c-dur" data-clock="${escHtml(String(p.clock))}">${escHtml(durationLabel(p.clock))}</div>
      </div>`;
    })
    .join("");

  const empty = `<div class="pr-empty">Nenhum problema Warning+</div>`;

  return `${buildThemeCss()}<style>
#capri-pr{box-sizing:border-box;width:100%;height:100%;margin:0;padding:0;background:#0A0A0A;color:#F2F2F2;font-family:"Segoe UI",Arial,Helvetica,sans-serif;display:flex;flex-direction:column;overflow:hidden;border-radius:12px;border:1px solid #1A1A1A}
#capri-pr *{box-sizing:border-box}
#capri-pr .pr-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #1A1A1A;font-size:18px;color:#8A8A8A;flex:0 0 auto}
#capri-pr .pr-bar b{color:#F2F2F2;font-weight:700}
#capri-pr .pr-bar a{color:#CC3366;text-decoration:none;white-space:nowrap}
#capri-pr .pr-bar .live{color:#22C55E;font-weight:700;letter-spacing:.08em;font-size:16px}
#capri-pr .pr-scroll{flex:1 1 auto;overflow:auto;width:100%}
#capri-pr .pr-head,#capri-pr .pr-row{display:grid;grid-template-columns:minmax(168px,16%) minmax(240px,26%) minmax(220px,1fr) minmax(110px,12%) minmax(130px,14%);width:100%;align-items:center;column-gap:10px;padding:0 16px}
#capri-pr .pr-head{padding-top:12px;padding-bottom:12px;border-bottom:1px solid #1A1A1A;position:sticky;top:0;background:#0A0A0A;z-index:1}
#capri-pr .pr-head > div{font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:#8A8A8A;font-weight:700}
#capri-pr .pr-row{padding-top:14px;padding-bottom:14px;border-bottom:1px solid #141414;font-size:20px;min-height:64px}
#capri-pr .pr-row.is-high{animation:capriRowFlash 2.8s ease-in-out infinite}
@keyframes capriRowFlash{0%,100%{background:transparent}50%{background:rgba(239,68,68,.08)}}
#capri-pr .c-time{color:#8A8A8A;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:18px}
#capri-pr .c-host{font-family:Consolas,"Courier New",monospace;font-size:22px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#capri-pr .c-prob{min-width:0}
#capri-pr .pill{display:block;padding:8px 12px;border-radius:8px;border:1px solid;font-weight:600;font-size:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#fff}
#capri-pr .c-sev{min-width:0}
#capri-pr .sev{display:inline-block;padding:5px 10px;border-radius:999px;font-size:15px;font-weight:700;text-transform:uppercase;color:#000}
#capri-pr .c-dur{color:#C8C8C8;font-family:Consolas,"Courier New",monospace;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
#capri-pr .pr-empty{text-align:center;color:#8A8A8A;padding:28px;font-size:20px}
</style>
<div id="capri-pr">
  <div class="pr-bar">
    <div><b>Problemas Warning / High / Disaster</b> · <span id="capri-pr-n">${problems.length}</span> abertos · <span class="live" id="capri-pr-live">LISTA LIVE</span></div>
    <div><a href="${ZBX_UI}/zabbix.php?action=problem.view" target="_blank" rel="noopener">abrir no Zabbix ↗</a></div>
  </div>
  <div class="pr-scroll">
    <div class="pr-head">
      <div>Time</div>
      <div>Host</div>
      <div>Problem</div>
      <div>Severity</div>
      <div>Duration</div>
    </div>
    <div id="capri-pr-body">${rows || empty}</div>
  </div>
</div>
<script>
(function(){
  var DS = "/api/datasources/uid/PA67C5EADE9207728/resources/zabbix-api";
  var SEV = {
    0:{label:"Not classified",bg:"#6B7280"},
    1:{label:"Information",bg:"#3B82F6"},
    2:{label:"Warning",bg:"#EAB308"},
    3:{label:"Average",bg:"#F97316"},
    4:{label:"High",bg:"#EF4444"},
    5:{label:"Disaster",bg:"#991B1B"}
  };
  var sig = "";
  var inflight = false;
  if(window.__capriPrScroll){
    clearInterval(window.__capriPrScroll);
    window.__capriPrScroll = 0;
  }
  var phase = "pause-top";
  var pauseUntil = 0;

  function fmt(sec){
    sec=Math.max(0,Math.floor(sec));
    var d=Math.floor(sec/86400), h=Math.floor((sec%86400)/3600), m=Math.floor((sec%3600)/60), s=sec%60;
    if(d>0) return d+'d '+h+'h '+m+'m';
    if(h>0) return h+'h '+m+'m '+s+'s';
    return m+'m '+s+'s';
  }
  function esc(s){
    return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  }
  function timeLabel(clock){
    try { return new Date(Number(clock)*1000).toLocaleString("pt-BR",{hour12:false}); }
    catch(e){ return String(clock); }
  }
  function tick(){
    document.querySelectorAll('#capri-pr .c-dur[data-clock]').forEach(function(el){
      var c=Number(el.getAttribute('data-clock'));
      if(!c) return;
      el.textContent=fmt(Date.now()/1000 - c);
    });
  }
  function scrollTick(){
    var el = document.querySelector("#capri-pr .pr-scroll");
    if(!el) return;
    if(el.scrollHeight <= el.clientHeight + 4){
      el.scrollTop = 0;
      phase = "pause-top";
      pauseUntil = 0;
      return;
    }
    var now = Date.now();
    if(phase === "pause-top" || phase === "pause-end"){
      if(pauseUntil === 0) pauseUntil = now + 2500;
      if(now < pauseUntil) return;
      if(phase === "pause-end"){
        el.scrollTop = 0;
        phase = "pause-top";
        pauseUntil = now + 2500;
        return;
      }
      phase = "down";
    }
    if(phase === "down"){
      var max = el.scrollHeight - el.clientHeight;
      if(el.scrollTop + 1 >= max){
        el.scrollTop = max;
        phase = "pause-end";
        pauseUntil = now + 2500;
      } else {
        el.scrollTop += 1;
      }
    }
  }
  function paint(list){
    var body = document.getElementById("capri-pr-body");
    if(!body) return;
    var key = list.map(function(p){ return p.eventid+"|"+p.severity+"|"+p.name+"|"+p.host; }).join("~");
    if(key === sig) return;
    sig = key;
    if(!list.length){
      body.innerHTML = '<div class="pr-empty">Nenhum problema Warning+</div>';
    } else {
      body.innerHTML = list.map(function(p){
        var sev = SEV[Number(p.severity)] || SEV[0];
        var pulse = Number(p.severity) >= 4 ? " is-high" : "";
        return '<div class="pr-row'+pulse+'">'
          + '<div class="c-time">'+esc(timeLabel(p.clock))+'</div>'
          + '<div class="c-host" title="'+esc(p.host)+'">'+esc(p.host)+'</div>'
          + '<div class="c-prob"><span class="pill" style="border-color:'+sev.bg+';background:'+sev.bg+'22">'+esc(p.name)+'</span></div>'
          + '<div class="c-sev"><span class="sev" style="background:'+sev.bg+'">'+esc(sev.label)+'</span></div>'
          + '<div class="c-dur" data-clock="'+esc(String(p.clock))+'">'+esc(fmt(Date.now()/1000 - Number(p.clock)))+'</div>'
          + '</div>';
      }).join("");
    }
    var sc = document.querySelector("#capri-pr .pr-scroll");
    if(sc) sc.scrollTop = 0;
    phase = "pause-top";
    pauseUntil = Date.now() + 2500;
    var n = document.getElementById("capri-pr-n");
    if(n) n.textContent = String(list.length);
    var hn = document.getElementById("noc-prob-n");
    if(hn) hn.textContent = String(list.length);
    tick();
  }
  async function zbx(method, params, id){
    var res = await fetch(DS, {
      method: "POST",
      credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", method: method, params: params, id: id })
    });
    if(!res.ok) throw new Error("http "+res.status);
    var json = await res.json();
    if(json.error) throw new Error(json.error.message || "zabbix");
    return json.result || [];
  }
  async function refresh(){
    if(inflight || !document.getElementById("capri-pr-body")) return;
    inflight = true;
    var live = document.getElementById("capri-pr-live");
    try {
      var baseParams = {
        output: ["triggerid","description","priority","lastchange","status","value"],
        selectHosts: ["name","status"],
        min_severity: 2,
        expandDescription: true,
        sortfield: "lastchange",
        sortorder: "DESC",
        limit: 200
      };
      var triggers;
      try {
        triggers = await zbx("trigger.get", Object.assign({}, baseParams, { monitored: true, only_true: true }), 1);
      } catch (err) {
        triggers = await zbx("trigger.get", baseParams, 4);
      }
      if (!triggers || !triggers.length) {
        triggers = await zbx("trigger.get", baseParams, 5);
      }
      var allowed = {};
      triggers.forEach(function(t){
        var host = (t.hosts && t.hosts[0]) || null;
        var sev = Number(t.priority);
        if(!host || String(host.status) !== "0") return;
        if(String(t.status) !== "0" || String(t.value) !== "1") return;
        if(sev !== 2 && sev !== 4 && sev !== 5) return;
        allowed[String(t.triggerid)] = {
          host: host.name,
          name: t.description || "",
          severity: sev,
          clock: Number(t.lastchange) || 0
        };
      });
      var ids = Object.keys(allowed);
      var nameByTrigger = {};
      if(ids.length){
        var problems = await zbx("problem.get", {
          output: ["eventid","name","severity","clock","objectid"],
          objectids: ids,
          severities: [2,4,5],
          recent: false,
          suppressed: false,
          sortfield: ["eventid"],
          sortorder: "DESC",
          limit: 100
        }, 2);
        problems.forEach(function(p){
          var id = String(p.objectid);
          if(!allowed[id] || nameByTrigger[id]) return;
          nameByTrigger[id] = { eventid: p.eventid, name: p.name, clock: Number(p.clock) || allowed[id].clock, severity: Number(p.severity) };
        });
      }
      var list = ids.map(function(id){
        var base = allowed[id];
        var ev = nameByTrigger[id] || {};
        return {
          eventid: ev.eventid || id,
          host: base.host,
          name: ev.name || base.name,
          severity: ev.severity || base.severity,
          clock: ev.clock || base.clock
        };
      }).sort(function(a,b){
        return b.severity - a.severity || b.clock - a.clock;
      });
      paint(list);
      if(live){ live.textContent = "LISTA LIVE"; live.style.color = "#22C55E"; }
    } catch (e) {
      if(live){ live.textContent = "LISTA STALE"; live.style.color = "#EAB308"; }
    } finally {
      inflight = false;
    }
  }
  if(window.__capriPrScroll){
    clearInterval(window.__capriPrScroll);
    window.__capriPrScroll = 0;
  }
  window.__capriPrScroll = setInterval(scrollTick, 30);
  tick();
  setInterval(tick, 1000);
  refresh();
  setInterval(refresh, 60000);
})();
</script>`;
}

function geomapPanel(id, x, y, w, h) {
  const lats = inv.sites.map((s) => s.lat);
  const lngs = inv.sites.map((s) => s.lng);
  const lat = (Math.min(...lats) + Math.max(...lats)) / 2;
  const lon = (Math.min(...lngs) + Math.max(...lngs)) / 2;

  const targets = inv.sites.map((s, i) => ({
    refId: String.fromCharCode(65 + i),
    datasource: DS_PG,
    editorMode: "code",
    format: "table",
    rawQuery: true,
    rawSql: `SELECT ${s.lat}::float8 AS latitude, ${s.lng}::float8 AS longitude, '${sqlStr(s.short)}' AS name, '${sqlStr(s.name)}' AS title`,
  }));

  const layers = inv.sites.map((s, i) => ({
    type: "markers",
    name: s.short,
    tooltip: true,
    filterData: { id: "byRefId", options: String.fromCharCode(65 + i) },
    location: { mode: "coords", latitude: "latitude", longitude: "longitude" },
    config: {
      style: {
        size: { fixed: 17, min: 12, max: 22 },
        color: { fixed: s.color },
        opacity: 1,
        symbol: { mode: "fixed", fixed: "img/icons/marker/circle.svg" },
        textConfig: {
          fontSize: 12,
          offsetX: 0,
          offsetY: 16,
          textAlign: "center",
          textBaseline: "top",
          text: { mode: "field", field: "name", fixed: "" },
        },
        rotation: { fixed: 0, mode: "mod", min: -360, max: 360 },
      },
    },
  }));

  return {
    id,
    type: "geomap",
    title: "Mapa · filiais",
    description: "Pins coloridos por localidade — coords reais",
    gridPos: { h, w, x, y },
    transparent: true,
    datasource: DS_PG,
    targets,
    options: {
      view: { id: "fit", allLayers: true, padding: 70, lat, lon, zoom: 8 },
      controls: {
        showZoom: true,
        mouseWheelZoom: true,
        showAttribution: true,
        showScale: false,
        showMeasure: false,
        showDebug: false,
      },
      tooltip: { mode: "details" },
      basemap: {
        type: "carto",
        name: "Carto Dark",
        config: { theme: "dark", showLabels: true },
      },
      layers,
    },
    fieldConfig: { defaults: { custom: {} }, overrides: [] },
  };
}

function pctLabel(up, down, tot) {
  if (!(tot > 0)) return "—";
  if (!(down > 0)) return "100%";
  let raw = Math.round((up / tot) * 1000) / 10;
  if (raw >= 100) raw = 99.9;
  const text = Number.isInteger(raw) ? String(raw) : raw.toFixed(1).replace(".", ",");
  return text + "%";
}

function arcGeometry(up, down, tot) {
  const C = 2 * Math.PI * 46;
  const upLen = tot > 0 ? (up / tot) * C : 0;
  const downLen = tot > 0 ? (down / tot) * C : 0;
  return {
    C,
    pct: pctLabel(up, down, tot),
    upDash: `${upLen.toFixed(2)} ${C.toFixed(2)}`,
    downDash: `${downLen.toFixed(2)} ${C.toFixed(2)}`,
    downOff: (-upLen).toFixed(2),
  };
}

function buildAvailabilityChartHtml(opts) {
  const id = opts.id;
  const title = opts.title;
  const subtitle = opts.subtitle;
  const accent = opts.accent || "#CC3366";
  const metricLabel = opts.metricLabel || "Total";
  const liveLabel = opts.liveLabel || "AO VIVO";
  const queries = opts.queries || [];
  const refreshMs = opts.refreshMs || 180000;
  const seed = opts.seed || { up: 0, down: 0, tot: 0 };
  const g = arcGeometry(seed.up || 0, seed.down || 0, seed.tot || 0);

  return `${buildThemeCss()}<style>
#${id}{box-sizing:border-box;width:100%;height:100%;margin:0;padding:14px;background:#0A0A0A;color:#F2F2F2;font-family:"Segoe UI",Arial,Helvetica,sans-serif;display:flex;flex-direction:column;border-radius:12px;border:1px solid #1A1A1A;overflow:hidden}
#${id} *{box-sizing:border-box}
#${id} .ch-h{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#8A8A8A;margin-bottom:4px}
#${id} .ch-t{font-size:16px;font-weight:700;margin:0 0 2px}
#${id} .ch-s{font-size:11px;color:#666;margin-bottom:12px}
#${id} .ch-body{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;min-height:0}
#${id} .donut-wrap{position:relative;width:min(100%,220px);aspect-ratio:1}
#${id} svg{width:100%;height:100%;display:block}
#${id} .center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
#${id} .center .pct{font-size:28px;font-weight:800;letter-spacing:-.02em}
#${id} .center .lbl{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#8A8A8A;margin-top:2px}
#${id} .legend{width:100%;display:flex;flex-direction:column;gap:8px;padding:0 4px}
#${id} .leg{display:flex;justify-content:space-between;align-items:center;font-size:12px}
#${id} .leg .l{display:flex;align-items:center;gap:8px;color:#C8C8C8}
#${id} .leg i{width:9px;height:9px;border-radius:50%;display:inline-block}
#${id} .leg .v{font-family:Consolas,"Courier New",monospace;font-weight:700;font-variant-numeric:tabular-nums}
#${id} .live{font-size:9px;letter-spacing:.12em;color:#22C55E;text-align:center;margin-top:auto}
</style>
<div id="${id}">
  <div class="ch-h">Indisponibilidade</div>
  <div class="ch-t">${escHtml(title)}</div>
  <div class="ch-s">${escHtml(subtitle)}</div>
  <div class="ch-body">
    <div class="donut-wrap">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="46" fill="none" stroke="#1A1A1A" stroke-width="12"/>
        <circle id="${id}-arc-up" cx="60" cy="60" r="46" fill="none" stroke="#22C55E" stroke-width="12"
          stroke-linecap="round" stroke-dasharray="${g.upDash}" stroke-dashoffset="0" transform="rotate(-90 60 60)"/>
        <circle id="${id}-arc-down" cx="60" cy="60" r="46" fill="none" stroke="${accent}" stroke-width="12"
          stroke-linecap="butt" stroke-dasharray="${g.downDash}" stroke-dashoffset="${g.downOff}" transform="rotate(-90 60 60)"/>
      </svg>
      <div class="center">
        <div class="pct" id="${id}-pct">${escHtml(g.pct)}</div>
        <div class="lbl">disponível</div>
      </div>
    </div>
    <div class="legend">
      <div class="leg"><span class="l"><i style="background:#22C55E"></i>Disponíveis</span><span class="v" id="${id}-up">${seed.up || 0}</span></div>
      <div class="leg"><span class="l"><i style="background:${accent}"></i>Indisponíveis</span><span class="v" id="${id}-down">${seed.down || 0}</span></div>
      <div class="leg"><span class="l"><i style="background:#4B5563"></i>${escHtml(metricLabel)}</span><span class="v" id="${id}-tot">${seed.tot || 0}</span></div>
    </div>
  </div>
  <div class="live">● ${escHtml(liveLabel)}</div>
</div>
<script>
(function(){
  try {
    var u = new URL(location.href);
    if (u.searchParams.has("refresh")) {
      u.searchParams.delete("refresh");
      location.replace(u.toString());
      return;
    }
  } catch (e) {}

  var DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };
  var QUERIES = ${JSON.stringify(queries)};
  var SEED = ${JSON.stringify({ up: seed.up || 0, down: seed.down || 0, tot: seed.tot || 0 })};
  var C = 2 * Math.PI * 46;
  var id = ${JSON.stringify(id)};
  var CACHE_KEY = "capri-noc-av-" + id;
  var REFRESH_MS = ${Number(refreshMs)};
  var gkey = "__capriAv_" + id;
  if (window[gkey]) {
    try { window[gkey].stop(); } catch (e) {}
  }

  function lastOfFrame(frame){
    try {
      var fields = frame.schema.fields || [];
      var values = frame.data.values || [];
      var idx = -1;
      for (var i = 0; i < fields.length; i++) {
        if (fields[i].type === "number" && fields[i].name !== "Time") { idx = i; break; }
      }
      if (idx < 0) return null;
      var arr = values[idx] || [];
      for (var k = arr.length - 1; k >= 0; k--) {
        if (arr[k] !== null && arr[k] !== undefined && !isNaN(arr[k])) return Number(arr[k]);
      }
    } catch (e) {}
    return null;
  }

  function classify(mode, v){
    if (v === null || v === undefined || isNaN(v)) return null;
    if (mode === "failed") {
      if (v === 0) return "up";
      if (v > 0) return "down";
      return null;
    }
    if (v === 1) return "up";
    if (v === 0) return "down";
    return null;
  }

  function setArc(el, len, offset){
    if (!el) return;
    el.setAttribute("stroke-dasharray", len.toFixed(2) + " " + C.toFixed(2));
    el.setAttribute("stroke-dashoffset", (-offset).toFixed(2));
  }

  var state = { up: SEED.up, down: SEED.down, tot: SEED.tot, key: SEED.up + "|" + SEED.down + "|" + SEED.tot, inflight: false, timer: null, alive: true };

  function paint(up, down, tot, persist){
    if (!(tot > 0)) return;
    if (state.tot > 0 && !(tot > 0)) return;
    var key = up + "|" + down + "|" + tot;
    if (key === state.key) return;
    var pctEl = document.getElementById(id + "-pct");
    var upEl = document.getElementById(id + "-up");
    var downEl = document.getElementById(id + "-down");
    var totEl = document.getElementById(id + "-tot");
    var arcUp = document.getElementById(id + "-arc-up");
    var arcDown = document.getElementById(id + "-arc-down");
    if (!pctEl || !upEl || !downEl || !totEl) return;
    state.key = key;
    state.up = up; state.down = down; state.tot = tot;
    var pctText = "—";
    if (tot > 0 && !(down > 0)) pctText = "100%";
    else if (tot > 0) {
      var raw = Math.round((up / tot) * 1000) / 10;
      if (raw >= 100) raw = 99.9;
      pctText = (raw % 1 === 0 ? String(raw) : raw.toFixed(1).replace(".", ",")) + "%";
    }
    var upLen = (up / tot) * C;
    var downLen = (down / tot) * C;
    pctEl.textContent = pctText;
    upEl.textContent = String(up);
    downEl.textContent = String(down);
    totEl.textContent = String(tot);
    setArc(arcUp, upLen, 0);
    setArc(arcDown, downLen, upLen);
    if (persist && tot > 0) {
      try { localStorage.setItem(CACHE_KEY, JSON.stringify({ up: up, down: down, tot: tot, ts: Date.now() })); } catch (e) {}
    }
  }

  function readCache(){
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (c && c.tot > 0) return c;
    } catch (e) {}
    return null;
  }

  function mkQuery(q, refId){
    return {
      refId: refId,
      datasource: DS,
      schema: 12,
      queryType: "0",
      group: { filter: q.group },
      host: { filter: "/.*/" },
      application: { filter: "" },
      item: { filter: q.item },
      itemTag: { filter: "" },
      proxy: { filter: "" },
      trigger: { filter: "" },
      tags: { filter: "" },
      macro: { filter: "" },
      textFilter: "",
      mode: 0,
      functions: [],
      maxDataPoints: 2,
      intervalMs: 60000,
      options: {
        showDisabledItems: false,
        skipEmptyValues: false,
        disableDataAlignment: false,
        useTrends: "false",
        useZabbixValueMapping: false,
        count: false,
        legendFormat: "{{host}}"
      },
      resultFormat: "time_series"
    };
  }

  async function refresh(){
    if (!state.alive || state.inflight) return;
    if (!document.getElementById(id + "-pct")) return;
    state.inflight = true;
    try {
      var body = {
        queries: QUERIES.map(function(q, i){ return mkQuery(q, String.fromCharCode(65 + i)); }),
        from: "now-5m",
        to: "now"
      };
      var res = await fetch("/api/ds/query", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) return;
      var json = await res.json();
      var up = 0, down = 0, ok = true;
      QUERIES.forEach(function(q, i){
        var ref = String.fromCharCode(65 + i);
        var block = json.results && json.results[ref];
        if (!block || block.error) { ok = false; return; }
        (block.frames || []).forEach(function(f){
          var cls = classify(q.mode, lastOfFrame(f));
          if (cls === "up") up++;
          else if (cls === "down") down++;
        });
      });
      var tot = up + down;
      // Nunca zera a tela: só pinta se veio dado válido
      if (ok && tot > 0) paint(up, down, tot, true);
    } catch (e) {
    } finally {
      state.inflight = false;
    }
  }

  if (!(SEED.tot > 0)) {
    var cached = readCache();
    if (cached && cached.tot > 0) paint(cached.up, cached.down, cached.tot, false);
  }

  // Atualiza em silêncio; sem remount do Grafana (refresh do dashboard fica desligado)
  state.timer = setInterval(refresh, REFRESH_MS);

  window[gkey] = {
    alive: true,
    timer: state.timer,
    stop: function(){
      state.alive = false;
      if (state.timer) clearInterval(state.timer);
      if (this.timer) clearInterval(this.timer);
      state.timer = null;
      this.timer = null;
    }
  };
})();
</script>`;
}

const EQUIP_GROUPS =
  "/Firewalls/|Switches Cisco/|Access Points|NAS QNAP/|iDRAC Dell/|Impressoras/|UPS/|Equipamentos Especiais/";
const APP_WEB_GROUPS =
  "/Monitoramento Web|Systêxtil ERP|GLPI|Arquivei|Portal de OS|Paytrack|Plusoft|Projuris|SinergyRH|Fact|Make|Deps|NodeRed|Grafana|Microsoft 365|Dimep|EAS|Picanol|NDD Print|Lansweeper/";
const APP_SRV_GROUPS =
  "/Servidores Linux/|Servidores Windows/|Hyper-V/|Active Directory/";

const seedPath = path.join(BASE, "availability-seed.json");
const seed = fs.existsSync(seedPath)
  ? JSON.parse(fs.readFileSync(seedPath, "utf8"))
  : { equip: { up: 0, down: 0, tot: 0 }, apps: { up: 0, down: 0, tot: 0 } };

const headerHtml = buildHeaderHtml();
const problemsHtml = buildProblemsHtml();
const equipHtml = buildAvailabilityChartHtml({
  id: "capri-eq",
  title: "Hosts e equipamentos",
  subtitle: "FW · SW · AP · NAS · iDRAC · UPS · impressoras",
  metricLabel: "Total ICMP",
  liveLabel: "AO VIVO · ICMP",
  accent: "#EF4444",
  refreshMs: 180000,
  seed: seed.equip || { up: 0, down: 0, tot: 0 },
  queries: [{ group: EQUIP_GROUPS, item: "/^ICMP ping$/", mode: "icmp" }],
});
const appsHtml = buildAvailabilityChartHtml({
  id: "capri-app",
  title: "Aplicações e servidores",
  subtitle: "Web scenarios · agent · ERP · AD · Hyper-V",
  metricLabel: "Total checks",
  liveLabel: "AO VIVO · WEB + AGENT",
  accent: "#F59E0B",
  refreshMs: 180000,
  seed: seed.apps || { up: 0, down: 0, tot: 0 },
  queries: [
    { group: APP_WEB_GROUPS, item: "/^Failed step of scenario/", mode: "failed" },
    { group: APP_SRV_GROUPS, item: "/^Zabbix agent ping$/", mode: "icmp" },
  ],
});

fs.writeFileSync(path.join(BASE, "panel-header.html"), headerHtml, "utf8");
fs.writeFileSync(path.join(BASE, "panel-problems.html"), problemsHtml, "utf8");
fs.writeFileSync(path.join(BASE, "panel-equip.html"), equipHtml, "utf8");
fs.writeFileSync(path.join(BASE, "panel-apps.html"), appsHtml, "utf8");

// header 2 + (charts + problems) 22 = 24
const headH = 2;
const bodyH = 22;

const panels = [
  {
    id: 90,
    type: "text",
    title: "",
    gridPos: { h: headH, w: 24, x: 0, y: 0 },
    transparent: true,
    options: { mode: "html", content: headerHtml },
  },
  {
    id: 60,
    type: "text",
    title: "",
    description: "Indisponibilidade hosts/equipamentos (ICMP ao vivo)",
    gridPos: { h: bodyH, w: 5, x: 0, y: headH },
    transparent: true,
    options: { mode: "html", content: equipHtml },
  },
  {
    id: 51,
    type: "text",
    title: "",
    description: "Problemas Warning+ ao vivo (problem.get 60s)",
    gridPos: { h: bodyH, w: 14, x: 5, y: headH },
    transparent: true,
    options: { mode: "html", content: problemsHtml },
  },
  {
    id: 61,
    type: "text",
    title: "",
    description: "Indisponibilidade apps (web failed + agent ping)",
    gridPos: { h: bodyH, w: 5, x: 19, y: headH },
    transparent: true,
    options: { mode: "html", content: appsHtml },
  },
];

const dashboard = {
  uid: "capri-noc-mapa",
  title: "Capri NOC - Problemas",
  description: "TV NOC — problemas + indisponibilidade equipamentos/apps",
  tags: ["capri", "noc", "problemas", "zabbix", "tv"],
  timezone: "browser",
  editable: true,
  graphTooltip: 0,
  schemaVersion: 42,
  version: 29,
  // CRÍTICO: refresh do Grafana remonta painéis Text e faz os donuts piscarem.
  // Atualização dos donuts é só via JS (180s), sem remount.
  refresh: "",
  time: { from: "now-6h", to: "now" },
  timepicker: { refresh_intervals: ["1m", "5m", "180s"], hidden: true },
  fiscalYearStartMonth: 0,
  liveNow: false,
  annotations: { list: [] },
  links: [
    dashLink("Mapa logico", "/d/capri-topo-logica"),
    dashLink("Firewalls frontal", "/d/fortinet-cpd-fw-3d"),
    dashLink("Switches frontal", "/d/cisco-sw-frontal"),
    dashLink("Racks CPD BGP", "/d/bgp-cpd-racks"),
    dashLink("Problemas Zabbix", ZBX_UI + "/zabbix.php?action=problem.view", true),
  ],
  templating: { list: [] },
  panels,
};

const payload = {
  dashboard,
  folderUid: "dfl6r1z00syyof",
  overwrite: true,
  message: "NOC v29: porcentagem não arredonda para 100% com host indisponível",
};

fs.writeFileSync(path.join(BASE, "dashboard.json"), JSON.stringify(dashboard, null, 2));
fs.writeFileSync(path.join(BASE, "api_payload.json"), JSON.stringify(payload));

console.log(
  JSON.stringify({
    uid: dashboard.uid,
    version: 29,
    layout: "header+equip|problems|apps",
    seed,
    problems: (snap.problems || []).length,
  })
);
