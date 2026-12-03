/**
 * Dashboard dois racks CPD Braganca: esquema CSS 19" + foto/hotspots + ICMP.
 * node build_racks_dashboard.js
 */
const fs = require("fs");
const path = require("path");
const { tipCard, tipCss } = require("../fortinet-cpd-3d/tip-helpers");

const BASE = __dirname;
const IMG = path.join(BASE, "img");
const DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };
const inv = JSON.parse(fs.readFileSync(path.join(BASE, "inventory-racks.json"), "utf8"));

function dataUri(file) {
  const p = path.join(IMG, file);
  if (!fs.existsSync(p)) return "";
  return `data:image/jpeg;base64,${fs.readFileSync(p).toString("base64")}`;
}

function tip(meta) {
  return tipCard(meta);
}

function roleLabel(role) {
  return (
    {
      fw: "Firewall",
      sw: "Switch",
      srv: "Servidor",
      nas: "Storage/NAS",
      ups: "UPS",
      cable: "Cable mgmt",
      blank: "Vazio / filler",
    }[role] || role
  );
}

function unitTip(rack, u) {
  const title = u.host || u.model || "Slot";
  const fields = [
    { label: "Rack", value: rack.name },
    { label: "U", value: u.uHeight > 1 ? `${u.uStart}-${u.uStart - u.uHeight + 1}` : String(u.uStart) },
    { label: "Altura", value: `${u.uHeight}U` },
    { label: "Role", value: roleLabel(u.role) },
    { label: "Modelo", value: u.model || "-" },
    { label: "Host", value: u.host || "-" },
  ];
  if (u.idrac) fields.push({ label: "iDRAC", value: u.idrac });
  if (u.link) fields.push({ label: "Frontal", value: u.link });
  return tip({
    title,
    state: u.host ? "UP" : "",
    fields,
    note: u.host
      ? "Draft de posicao U — corrigir em inventory-racks.json se necessario."
      : "Slot sem host Zabbix mapeado (revisar).",
  });
}

function floorTip(item) {
  const fields = [
    { label: "Posicao", value: "Chao entre os racks (fora do 19\")" },
    { label: "Tipo", value: roleLabel(item.role) },
    { label: "Modelo", value: item.model || "-" },
    { label: "Host", value: item.host || "-" },
    { label: "Temp CPD", value: item.metrics?.tempCpd ? "Sensor APC externo (KPI acima)" : "-" },
    { label: "KPIs", value: "Carga · bateria · autonomia · tensao" },
  ];
  return tip({
    title: item.host || item.label || "Floor",
    state: item.host ? "UP" : "",
    fields,
    note: item.note || "Equipamento fora do rack 19\".",
  });
}

function floorGear(item) {
  const name = item.host || item.label || item.model || "UPS";
  return `<span class="gear gear-ups floor-ups"><span class="g-lcd"></span><span class="g-lab">${name}</span><span class="g-led on"></span></span>`;
}

/** Mini frontal generico por role (fiel ao tipo de equipamento, sem foto) */
function gearFace(u) {
  const name = u.host || u.model || "";
  const short = name.length > 18 ? name.slice(0, 16) + "…" : name;
  switch (u.role) {
    case "fw":
      return `<span class="gear gear-fw"><span class="g-brand"><i></i>FG</span><span class="g-ports"><b></b><b></b><b class="up"></b><b class="up"></b><b class="up"></b><b></b></span><span class="g-lab">${short}</span><span class="g-led on"></span></span>`;
    case "sw":
      return `<span class="gear gear-sw"><span class="g-brand cisco"></span><span class="g-ports dense"><b class="up"></b><b class="up"></b><b></b><b class="up"></b><b></b><b></b><b class="up"></b><b></b><b class="sfp"></b><b class="sfp up"></b></span><span class="g-lab">${short}</span><span class="g-led on"></span></span>`;
    case "srv":
      return `<span class="gear gear-srv"><span class="g-mesh"></span><span class="g-lab">${short}</span><span class="g-led on"></span></span>`;
    case "nas":
      return `<span class="gear gear-nas"><span class="g-bays"><i></i><i></i><i></i><i></i></span><span class="g-lab">${short}</span><span class="g-led on"></span></span>`;
    case "ups":
      return `<span class="gear gear-ups"><span class="g-lcd"></span><span class="g-lab">${short}</span><span class="g-led on"></span></span>`;
    case "cable":
      return `<span class="gear gear-cable"><span class="g-brush"></span><span class="g-lab">${short || "Cable mgmt"}</span></span>`;
    default:
      return `<span class="gear gear-blank"><span class="g-lab">${short || "Blank"}</span></span>`;
  }
}

function cssSlot(rack, u, tipId) {
  const topPct = ((rack.heightU - u.uStart) / rack.heightU) * 100;
  const hPct = (u.uHeight / rack.heightU) * 100;
  const href = u.link
    ? `href="${u.link}"`
    : u.host
      ? `href="/d/capri-topo-logica"`
      : "";
  const tag = u.link || u.host ? "a" : "div";
  return {
    html: `<${tag} class="rk-slot role-${u.role} u${u.uHeight}" data-tip="${tipId}" style="top:${topPct}%;height:${hPct}%" ${href} tabindex="0">${gearFace(u)}</${tag}>`,
    tip: `<div class="rk-tip-slot" data-tip="${tipId}">${unitTip(rack, u)}</div>`,
  };
}

function buildRackCab(rack, tipSeqRef, tipRules) {
  const slots = [];
  const tips = [];
  for (const u of rack.units) {
    if (u.role === "blank" && !u.host && u.uHeight >= 10) continue;
    const id = `c${++tipSeqRef.n}`;
    tipRules.push(
      `.rk-css:has(.rk-slot[data-tip="${id}"]:hover) .rk-tip-slot[data-tip="${id}"],.rk-css:has(.rk-slot[data-tip="${id}"]:focus) .rk-tip-slot[data-tip="${id}"]{display:block}`
    );
    const s = cssSlot(rack, u, id);
    slots.push(s.html);
    tips.push(s.tip);
  }
  const uLabels = [];
  for (let u = rack.heightU; u >= 1; u -= 2) {
    const top = ((rack.heightU - u) / rack.heightU) * 100;
    uLabels.push(`<span class="rk-u" style="top:${top}%">${u}</span>`);
  }
  return {
    html: `<div class="rk-cab" data-rack="${rack.id}">
    <div class="rk-cab-head">${rack.name}</div>
    <div class="rk-cab-body">
      <div class="rk-rail left">${uLabels.join("")}</div>
      <div class="rk-bay">${slots.join("")}</div>
      <div class="rk-rail right"></div>
    </div>
    <div class="rk-cab-foot">${rack.description || ""}</div>
  </div>`,
    tips,
  };
}

function buildFloorMid(tipSeqRef, tipRules) {
  const items = inv.floor || [];
  if (!items.length) return { html: "", tips: [] };
  const tips = [];
  const blocks = items.map((item) => {
    const id = `c${++tipSeqRef.n}`;
    tipRules.push(
      `.rk-css:has(.rk-floor-gear[data-tip="${id}"]:hover) .rk-tip-slot[data-tip="${id}"],.rk-css:has(.rk-floor-gear[data-tip="${id}"]:focus) .rk-tip-slot[data-tip="${id}"]{display:block}`
    );
    tips.push(`<div class="rk-tip-slot" data-tip="${id}">${floorTip(item)}</div>`);
    const model = item.model || "APC UPS";
    return `<div class="rk-floor-gear" data-tip="${id}" tabindex="0">
      ${floorGear(item)}
      <span class="rk-floor-cap">${item.label || "Nobreak"}</span>
      <span class="rk-floor-host">${item.host || ""}</span>
      <span class="rk-floor-model">${model}</span>
      <span class="rk-floor-sub">fora do rack 19"</span>
      <span class="rk-floor-hint">Sensor ambiente = temp CPD · KPIs live na faixa acima</span>
    </div>`;
  });
  return {
    html: `<div class="rk-floor">
    <div class="rk-floor-head">Chao · entre racks</div>
    <div class="rk-floor-body">${blocks.join("")}</div>
  </div>`,
    tips,
  };
}

function buildCssPanel() {
  const tipSeqRef = { n: 0 };
  const tipRules = [];
  const racks = inv.racks || [];
  const left = racks[0] ? buildRackCab(racks[0], tipSeqRef, tipRules) : { html: "", tips: [] };
  const mid = buildFloorMid(tipSeqRef, tipRules);
  const right = racks[1] ? buildRackCab(racks[1], tipSeqRef, tipRules) : { html: "", tips: [] };
  const allTips = [...left.tips, ...mid.tips, ...right.tips];
  const racksHtml = `${left.html}${mid.html}${right.html}`;

  const gearCss = `
  .gear{display:flex;align-items:center;gap:6px;width:100%;height:100%;padding:2px 6px;box-sizing:border-box;min-height:0}
  .g-lab{font-size:9px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;letter-spacing:.01em}
  .g-led{width:6px;height:6px;border-radius:50%;background:#52525b;flex:0 0 auto}
  .g-led.on{background:#22c55e;box-shadow:0 0 5px #22c55e}
  .g-brand{font-size:8px;font-weight:800;display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;color:#fecaca}
  .g-brand i{width:8px;height:8px;background:#e31c23;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
  .g-brand.cisco{width:10px;height:10px;background:#049fd9;border-radius:1px}
  .g-ports{display:flex;gap:2px;align-items:center;flex:0 0 auto}
  .g-ports b{display:block;width:7px;height:9px;background:#171717;border:1px solid #404040;border-radius:1px;position:relative}
  .g-ports b:before,.g-ports b:after{content:"";position:absolute;top:1px;width:2px;height:2px;background:#3f3f46}
  .g-ports b:before{left:1px}.g-ports b:after{right:1px}
  .g-ports b.up:before{background:#22c55e}.g-ports b.up:after{background:#f59e0b}
  .g-ports b.sfp{width:9px;height:10px;background:#334155}
  .g-ports.dense b{width:5px;height:8px}
  .g-mesh{flex:0 0 42%;height:70%;min-height:8px;border-radius:2px;background:
    radial-gradient(circle at 20% 40%,#a1a1aa 1.2px,transparent 1.4px) 0 0/6px 6px,
    radial-gradient(circle at 70% 60%,#71717a 1px,transparent 1.2px) 0 0/5px 5px,
    linear-gradient(180deg,#52525b,#27272a);border:1px solid #18181b;box-shadow:inset 0 1px 0 rgba(255,255,255,.15)}
  .g-bays{display:flex;gap:2px;flex:0 0 auto}
  .g-bays i{width:10px;height:70%;min-height:8px;background:linear-gradient(180deg,#1e1b4b,#0f172a);border:1px solid #4338ca;border-radius:1px;display:block}
  .g-lcd{width:28px;height:60%;min-height:7px;background:linear-gradient(180deg,#14532d,#052e16);border:1px solid #166534;border-radius:1px;box-shadow:inset 0 0 4px #22c55e;flex:0 0 auto}
  .g-brush{flex:1;height:55%;background:repeating-linear-gradient(90deg,#27272a 0 3px,#18181b 3px 6px);border-radius:2px;border:1px solid #3f3f46;opacity:.9}
  .gear-fw{background:linear-gradient(180deg,#f8fafc,#e2e8f0);color:#111827;border-radius:2px}
  .gear-fw .g-lab{color:#1f2937}
  .gear-sw{background:linear-gradient(180deg,#d4d4d8,#a1a1aa 45%,#71717a);color:#111;border-radius:2px}
  .gear-sw .g-lab{color:#18181b}
  .gear-srv{background:linear-gradient(180deg,#3f3f46,#18181b);color:#e4e4e7;border-radius:2px}
  .gear-nas{background:linear-gradient(180deg,#312e81,#1e1b4b);color:#e0e7ff;border-radius:2px}
  .gear-ups{background:linear-gradient(180deg,#44403c,#1c1917);color:#fef3c7;border-radius:2px}
  .gear-cable{background:#18181b;border:1px dashed #52525b;border-radius:2px;color:#a1a1aa}
  .gear-blank{background:#27272a;opacity:.55;border-radius:2px;color:#71717a}
  `;

  const css = `<style>
  .rk-css{position:relative;padding:10px 8px 120px;font-family:Segoe UI,system-ui,sans-serif;color:#e2e8f0;overflow:visible}
  .rk-grid{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:stretch}
  .rk-cab{width:min(420px,42vw);background:linear-gradient(180deg,#18181b,#09090b);border:2px solid #3f3f46;border-radius:8px;padding:10px;box-shadow:0 12px 28px rgba(0,0,0,.45);position:relative}
  .rk-cab-head{font-weight:800;font-size:14px;margin-bottom:8px;color:#f8fafc}
  .rk-cab-foot{margin-top:8px;font-size:11px;color:#94a3b8;line-height:1.35}
  .rk-cab-body{display:flex;gap:4px;height:620px;background:#0c0c0e;border:1px solid #52525b;border-radius:4px;padding:4px;position:relative}
  .rk-rail{width:22px;position:relative;background:repeating-linear-gradient(180deg,#27272a 0 6px,#18181b 6px 12px);border-radius:2px}
  .rk-u{position:absolute;left:0;right:0;font-size:8px;color:#a1a1aa;text-align:center;transform:translateY(-50%)}
  .rk-bay{flex:1;position:relative;background:linear-gradient(90deg,#141417,#1c1c1f 50%,#141417);border:1px solid #27272a}
  .rk-slot{position:absolute;left:2%;right:2%;box-sizing:border-box;border:1px solid #3f3f46;border-radius:3px;text-decoration:none;color:inherit;cursor:help;overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.4)}
  .rk-slot:hover,.rk-slot:focus{outline:none;box-shadow:0 0 0 2px #38bdf8;z-index:3}
  .rk-floor{width:180px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:10px 8px 20px;background:linear-gradient(180deg,#0f172a,#020617);border:1px dashed #64748b;border-radius:8px;position:relative;min-height:620px;box-sizing:border-box}
  .rk-floor-head{font-size:11px;font-weight:800;color:#94a3b8;text-align:center;margin-bottom:auto;letter-spacing:.03em;text-transform:uppercase}
  .rk-floor-body{width:100%;display:flex;flex-direction:column;gap:10px;align-items:center}
  .rk-floor-gear{width:100%;cursor:help;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 6px;border-radius:6px;border:1px solid transparent}
  .rk-floor-gear:hover,.rk-floor-gear:focus{outline:none;border-color:#38bdf8;box-shadow:0 0 0 1px rgba(56,189,248,.35)}
  .rk-floor-gear .gear{flex-direction:column;height:auto;min-height:120px;padding:12px 8px;border-radius:6px;justify-content:center;width:100px}
  .rk-floor-gear .g-lcd{width:52px;height:30px}
  .rk-floor-gear .g-lab{white-space:normal;text-align:center;font-size:9px;line-height:1.25;overflow:visible;text-overflow:unset}
  .rk-floor-cap{font-size:12px;font-weight:800;color:#fef3c7}
  .rk-floor-host{font-size:10px;font-weight:700;color:#e2e8f0;font-family:ui-monospace,Consolas,monospace;text-align:center;word-break:break-all}
  .rk-floor-model{font-size:10px;color:#cbd5e1;text-align:center}
  .rk-floor-sub{font-size:10px;color:#94a3b8}
  .rk-floor-hint{font-size:9px;color:#64748b;text-align:center;line-height:1.35;padding:0 2px}
  .rk-tip-slot{display:none;position:absolute;left:12px;right:12px;bottom:10px;z-index:80}
  .rk-tip-slot .dev-tip{display:block;position:relative;left:auto;right:auto;bottom:auto;width:100%}
  ${tipRules.join("\n  ")}
  .rk-css:has(.rk-slot:hover) .dock-idle,.rk-css:has(.rk-slot:focus) .dock-idle,.rk-css:has(.rk-floor-gear:hover) .dock-idle,.rk-css:has(.rk-floor-gear:focus) .dock-idle{visibility:hidden}
  .dock-idle{position:absolute;left:12px;right:12px;bottom:10px;background:#0f172a;border:1px dashed #64748b;border-radius:8px;padding:10px 14px;font-size:12px;color:#94a3b8;z-index:1}
  .rk-legend{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px;font-size:11px;color:#94a3b8}
  .rk-legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:middle}
  .rk-legend .fw{background:#e2e8f0;border:1px solid #94a3b8}.rk-legend .sw{background:#a1a1aa}.rk-legend .srv{background:#3f3f46}.rk-legend .nas{background:#312e81}.rk-legend .ups{background:#44403c}
  ${gearCss}
  ${tipCss}
</style>`;

  return `${css}<div class="rk-css"><div class="rk-grid">${racksHtml}</div>
  ${allTips.join("")}
  <div class="rk-legend"><span><i class="fw"></i>FW</span><span><i class="sw"></i>SW</span><span><i class="srv"></i>SRV</span><span><i class="nas"></i>NAS/QNAP</span><span><i class="ups"></i>UPS (chao)</span><span>Rack A rede · Rack B servidores · nobreak no meio</span></div>
  <div class="dock-idle">Passe o mouse em um equipamento — host, U, role e link para frontal</div></div>`;
}

/** Segunda vista: lista vertical com equipamentos genericos maiores (sem foto) */
function buildPhotoPanel() {
  let tipSeq = 0;
  const tipRules = [];
  const allTips = [];
  const rackCols = (inv.racks || []).map((rack) => {
    const rows = [];
    for (const u of rack.units) {
      if (u.role === "blank" && !u.host && u.uHeight >= 10) continue;
      const id = `d${++tipSeq}`;
      tipRules.push(
        `.rk-detail:has(.rk-drow[data-tip="${id}"]:hover) .rk-tip-slot[data-tip="${id}"],.rk-detail:has(.rk-drow[data-tip="${id}"]:focus) .rk-tip-slot[data-tip="${id}"]{display:block}`
      );
      const href = u.link ? `href="${u.link}"` : u.host ? `href="/d/capri-topo-logica"` : "";
      const tag = u.link || u.host ? "a" : "div";
      const uTxt = u.uHeight > 1 ? `U${u.uStart}-${u.uStart - u.uHeight + 1}` : `U${u.uStart}`;
      rows.push(
        `<${tag} class="rk-drow role-${u.role}" data-tip="${id}" ${href} tabindex="0"><span class="rk-du">${uTxt}</span>${gearFace(u)}</${tag}>`
      );
      allTips.push(`<div class="rk-tip-slot" data-tip="${id}">${unitTip(rack, u)}</div>`);
    }
    return `<div class="rk-detail-col">
      <div class="rk-detail-head">${rack.name}</div>
      <div class="rk-detail-stack">${rows.join("")}</div>
      <div class="rk-detail-note">${rack.description || ""}</div>
    </div>`;
  });

  const floorItems = inv.floor || [];
  const floorCol = floorItems.length
    ? (() => {
        const rows = floorItems.map((item) => {
          const id = `d${++tipSeq}`;
          tipRules.push(
            `.rk-detail:has(.rk-drow[data-tip="${id}"]:hover) .rk-tip-slot[data-tip="${id}"],.rk-detail:has(.rk-drow[data-tip="${id}"]:focus) .rk-tip-slot[data-tip="${id}"]{display:block}`
          );
          allTips.push(`<div class="rk-tip-slot" data-tip="${id}">${floorTip(item)}</div>`);
          return `<div class="rk-drow role-ups" data-tip="${id}" tabindex="0"><span class="rk-du">CHAO</span>${floorGear(item)}</div>`;
        });
        const ups = floorItems[0] || {};
        return `<div class="rk-detail-col rk-detail-floor">
      <div class="rk-detail-head">Chao · entre racks</div>
      <div class="rk-detail-stack">${rows.join("")}</div>
      <div class="rk-detail-note">${ups.host || "UPS"} · ${ups.model || ""} · sensor ambiente = temp CPD · KPIs live na faixa acima</div>
    </div>`;
      })()
    : "";

  const cols = [rackCols[0] || "", floorCol, rackCols[1] || ""].join("");

  const css = `<style>
  .rk-detail{position:relative;padding:10px 8px 120px;font-family:Segoe UI,system-ui,sans-serif;color:#e2e8f0;overflow:visible}
  .rk-detail-grid{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;align-items:flex-start}
  .rk-detail-col{width:min(420px,42vw);background:#0f172a;border:1px solid #334155;border-radius:10px;padding:10px;position:relative}
  .rk-detail-floor{width:200px;border-style:dashed}
  .rk-detail-floor .g-lab{white-space:normal;overflow:visible;text-overflow:unset;font-size:9px;line-height:1.25}
  .rk-detail-head{font-weight:800;font-size:14px;margin-bottom:8px}
  .rk-detail-stack{display:flex;flex-direction:column;gap:4px;background:#020617;border:1px solid #1e293b;border-radius:6px;padding:8px}
  .rk-drow{display:flex;align-items:center;gap:8px;min-height:28px;padding:3px 4px;border-radius:4px;text-decoration:none;color:inherit;cursor:help;border:1px solid transparent}
  .rk-drow:hover,.rk-drow:focus{outline:none;border-color:#38bdf8;box-shadow:0 0 0 1px rgba(56,189,248,.4)}
  .rk-du{font-size:9px;font-weight:700;color:#64748b;width:52px;flex:0 0 auto;font-family:ui-monospace,Consolas,monospace}
  .rk-drow .gear{min-height:22px;border-radius:3px}
  .rk-detail-note{margin-top:8px;font-size:11px;color:#94a3b8}
  .rk-tip-slot{display:none;position:absolute;left:12px;right:12px;bottom:10px;z-index:80}
  .rk-tip-slot .dev-tip{display:block;position:relative;left:auto;right:auto;bottom:auto;width:100%}
  ${tipRules.join("\n  ")}
  .rk-detail:has(.rk-drow:hover) .dock-idle,.rk-detail:has(.rk-drow:focus) .dock-idle{visibility:hidden}
  .dock-idle{position:absolute;left:12px;right:12px;bottom:10px;background:#0f172a;border:1px dashed #64748b;border-radius:8px;padding:10px 14px;font-size:12px;color:#94a3b8;z-index:1}
  .g-brand{font-size:8px;font-weight:800;display:inline-flex;align-items:center;gap:3px;flex:0 0 auto;color:#fecaca}
  .g-brand i{width:8px;height:8px;background:#e31c23;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
  .g-brand.cisco{width:10px;height:10px;background:#049fd9;border-radius:1px}
  .g-ports{display:flex;gap:2px;align-items:center;flex:0 0 auto}
  .g-ports b{display:block;width:7px;height:9px;background:#171717;border:1px solid #404040;border-radius:1px;position:relative}
  .g-ports b:before,.g-ports b:after{content:"";position:absolute;top:1px;width:2px;height:2px;background:#3f3f46}
  .g-ports b:before{left:1px}.g-ports b:after{right:1px}
  .g-ports b.up:before{background:#22c55e}.g-ports b.up:after{background:#f59e0b}
  .g-ports b.sfp{width:9px;height:10px;background:#334155}
  .g-ports.dense b{width:5px;height:8px}
  .g-lab{font-size:10px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
  .g-led{width:6px;height:6px;border-radius:50%;background:#52525b;flex:0 0 auto}
  .g-led.on{background:#22c55e;box-shadow:0 0 5px #22c55e}
  .gear{display:flex;align-items:center;gap:6px;width:100%;padding:4px 8px;box-sizing:border-box}
  .g-mesh{flex:0 0 38%;height:16px;border-radius:2px;background:radial-gradient(circle at 20% 40%,#a1a1aa 1.2px,transparent 1.4px) 0 0/6px 6px,linear-gradient(180deg,#52525b,#27272a);border:1px solid #18181b}
  .g-bays{display:flex;gap:2px;flex:0 0 auto}
  .g-bays i{width:12px;height:14px;background:linear-gradient(180deg,#1e1b4b,#0f172a);border:1px solid #4338ca;border-radius:1px;display:block}
  .g-lcd{width:32px;height:14px;background:linear-gradient(180deg,#14532d,#052e16);border:1px solid #166534;border-radius:1px;flex:0 0 auto}
  .g-brush{flex:1;height:12px;background:repeating-linear-gradient(90deg,#27272a 0 3px,#18181b 3px 6px);border-radius:2px;border:1px solid #3f3f46}
  .gear-fw{background:linear-gradient(180deg,#f8fafc,#e2e8f0);color:#111827}
  .gear-sw{background:linear-gradient(180deg,#d4d4d8,#a1a1aa);color:#18181b}
  .gear-srv{background:linear-gradient(180deg,#3f3f46,#18181b);color:#e4e4e7}
  .gear-nas{background:linear-gradient(180deg,#312e81,#1e1b4b);color:#e0e7ff}
  .gear-ups{background:linear-gradient(180deg,#44403c,#1c1917);color:#fef3c7}
  .gear-cable{background:#18181b;border:1px dashed #52525b;color:#a1a1aa}
  .gear-blank{background:#27272a;opacity:.55;color:#71717a}
  ${tipCss}
</style>`;

  return `${css}<div class="rk-detail"><div class="rk-detail-grid">${cols}</div>
  ${allTips.join("")}
  <div class="dock-idle">Hover no equipamento generico — mesmo inventario do rack</div></div>`;
}

function zbxTarget(hostFilter, itemFilter) {
  return {
    refId: "A",
    datasource: DS,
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

const physicalHosts = [
  ...new Set([
    ...inv.racks.flatMap((r) => r.units.map((u) => u.host).filter(Boolean)),
    ...(inv.floor || []).map((f) => f.host).filter(Boolean),
  ]),
];

const upsFloor = (inv.floor || []).find((f) => f.role === "ups") || inv.floor?.[0] || {};
const upsHost = upsFloor.host || "BGP-CPD-UPS01";
const upsMetrics = upsFloor.metrics || {
  tempCpd: "Port 1 Temp 1: Temperature sensor",
  load: "Output load",
  battery: "Battery capacity",
  runtime: "Battery runtime remaining",
  vin: "Input voltage",
  battTemp: "Battery temperature",
};

function escRe(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function upsStat(id, title, x, y, w, itemName, unit, thresholds) {
  const steps = thresholds || [
    { color: "green", value: null },
    { color: "yellow", value: 80 },
    { color: "red", value: 90 },
  ];
  // Host: regex sem $ final cobre host tecnico e nome visivel "BGP-CPD-UPS01 (APC...)".
  // Item: regex ancorada evita match em "1.1: Battery temperature" etc.
  const hostFilter = `/${escRe(upsHost)}/`;
  const itemFilter = `/^${escRe(itemName)}$/`;
  return {
    id,
    type: "stat",
    title,
    gridPos: { h: 4, w, x, y },
    datasource: DS,
    targets: [zbxTarget(hostFilter, itemFilter)],
    fieldConfig: {
      defaults: {
        unit: unit || "none",
        thresholds: { mode: "absolute", steps },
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

const cssHtml = buildCssPanel();
const photoHtml = buildPhotoPanel();

fs.writeFileSync(path.join(BASE, "panel-css.html"), cssHtml, "utf8");
fs.writeFileSync(path.join(BASE, "panel-photo.html"), photoHtml, "utf8");

const kpiY = 0;
const mapY = 5;
const listY = 27;

const dashboard = {
  uid: "bgp-cpd-racks",
  title: "BGP CPD - Dois racks (CSS + foto)",
  description:
    "Rack A switches · Rack B servidores/QNAP · nobreak no chao · temp CPD (sensor APC no UPS).",
  tags: ["bgp", "cpd", "rack", "zabbix", "rede"],
  timezone: "browser",
  editable: true,
  graphTooltip: 1,
  schemaVersion: 42,
  version: 2,
  refresh: "30s",
  time: { from: "now-1h", to: "now" },
  timepicker: { refresh_intervals: ["10s", "30s", "1m", "5m"] },
  fiscalYearStartMonth: 0,
  liveNow: true,
  annotations: { list: [] },
  links: [
    { title: "Mapa logico Capri", type: "link", url: "/d/capri-topo-logica", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
    { title: "FortiGate frontal", type: "link", url: "/d/fortinet-cpd-fw-3d", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
    { title: "Switches frontal", type: "link", url: "/d/cisco-sw-frontal", icon: "dashboard", asDropdown: false, includeVars: false, keepTime: true, targetBlank: false },
  ],
  templating: { list: [] },
  panels: [
    {
      id: 20,
      type: "row",
      title: "Ambiente CPD / Nobreak",
      gridPos: { h: 1, w: 24, x: 0, y: kpiY },
      collapsed: false,
    },
    upsStat(21, "Temp CPD", 0, kpiY + 1, 4, upsMetrics.tempCpd, "celsius", [
      { color: "blue", value: null },
      { color: "green", value: 18 },
      { color: "yellow", value: 27 },
      { color: "red", value: 30 },
    ]),
    upsStat(22, "Carga UPS", 4, kpiY + 1, 4, upsMetrics.load, "percent", [
      { color: "green", value: null },
      { color: "yellow", value: 70 },
      { color: "red", value: 85 },
    ]),
    upsStat(23, "Bateria", 8, kpiY + 1, 4, upsMetrics.battery, "percent", [
      { color: "red", value: null },
      { color: "yellow", value: 50 },
      { color: "green", value: 80 },
    ]),
    upsStat(24, "Autonomia", 12, kpiY + 1, 4, upsMetrics.runtime, "s", [
      { color: "red", value: null },
      { color: "yellow", value: 600 },
      { color: "green", value: 1800 },
    ]),
    upsStat(25, "Tensao entrada", 16, kpiY + 1, 4, upsMetrics.vin, "volt", [
      { color: "red", value: null },
      { color: "yellow", value: 200 },
      { color: "green", value: 210 },
      { color: "yellow", value: 240 },
      { color: "red", value: 250 },
    ]),
    upsStat(26, "Temp bateria", 20, kpiY + 1, 4, upsMetrics.battTemp, "celsius", [
      { color: "blue", value: null },
      { color: "green", value: 15 },
      { color: "yellow", value: 30 },
      { color: "red", value: 35 },
    ]),
    {
      id: 1,
      type: "text",
      title: "Esquema CSS - dois racks 19\"",
      description: "Hover nos slots. FW/SW linkam para frontais. Temp CPD = sensor APC no UPS.",
      gridPos: { h: 22, w: 24, x: 0, y: mapY },
      options: { mode: "html", content: cssHtml },
    },
    {
      id: 2,
      type: "text",
      title: "Lista detalhada - equipamentos genericos",
      description: "Mesmo inventario em lista U; FW/SW/SRV/NAS/UPS em CSS (sem foto).",
      gridPos: { h: 22, w: 24, x: 0, y: listY },
      options: { mode: "html", content: photoHtml },
    },
  ],
};

fs.writeFileSync(path.join(BASE, "dashboard.json"), JSON.stringify(dashboard, null, 2));
fs.writeFileSync(
  path.join(BASE, "api_payload.json"),
  JSON.stringify({
    dashboard,
    folderUid: "dfl6r1z00syyof",
    overwrite: true,
    message: "Remove ICMP inventory; keep temp CPD + UPS KPIs",
  })
);

console.log(
  "racks ok",
  "hosts",
  physicalHosts.length,
  "payload",
  fs.statSync(path.join(BASE, "api_payload.json")).size,
  "css",
  fs.statSync(path.join(BASE, "panel-css.html")).size,
  "photo",
  fs.statSync(path.join(BASE, "panel-photo.html")).size
);
