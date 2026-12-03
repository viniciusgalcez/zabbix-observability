/** Dock de detalhe estruturado para chassis FW/SW/racks */

function tipFields(fields) {
  return (fields || [])
    .filter((f) => f && f.value !== undefined && f.value !== "")
    .map(
      (f) =>
        `<span class="tip-cell"><span class="tip-k">${f.label}</span><span class="tip-v">${f.value}</span></span>`
    )
    .join("");
}

function tipCard(meta) {
  if (!meta || typeof meta !== "object") return "";
  const { title, state, fields, note } = meta;
  const st = state
    ? `<span class="tip-state ${state === "UP" ? "up" : "down"}">${state}</span>`
    : "";
  return `<div class="dev-tip"><div class="tip-head"><span class="tip-title">${title || ""}</span>${st}</div><div class="tip-grid">${tipFields(fields)}</div>${
    note ? `<div class="tip-note">${note}</div>` : ""
  }</div>`;
}

const tipCss = `
  .dev-tip{display:none;position:absolute;left:12px;right:12px;bottom:10px;width:auto;max-width:none;box-sizing:border-box;background:#0f172a;color:#e2e8f0;border:1px solid #38bdf8;border-radius:8px;padding:12px 14px;box-shadow:0 8px 20px rgba(0,0,0,.35);z-index:80;text-align:left;pointer-events:none;overflow:visible}
  .tip-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px}
  .tip-title{font-size:13px;font-weight:700;color:#38bdf8;font-family:ui-monospace,Consolas,monospace}
  .tip-state{font-size:10px;font-weight:700;padding:2px 8px;border-radius:999px;border:1px solid;flex:0 0 auto}
  .tip-state.up{background:#14532d;color:#86efac;border-color:#166534}
  .tip-state.down{background:#374151;color:#d1d5db;border-color:#4b5563}
  .tip-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 14px;align-items:start}
  .tip-cell{display:flex;flex-direction:column;gap:3px;min-width:0;overflow:hidden}
  .tip-k{display:block;font-size:10px;color:#94a3b8;font-weight:700;text-transform:uppercase;letter-spacing:.04em;line-height:1.2}
  .tip-v{display:block;font-size:12px;color:#e2e8f0;font-weight:600;line-height:1.35;word-break:break-word;overflow-wrap:anywhere;white-space:normal}
  .tip-note{display:block;margin-top:10px;font-size:11px;color:#94a3b8;line-height:1.4;white-space:normal}
  .dock-idle{position:absolute;left:12px;right:12px;bottom:10px;background:#f8fafc;border:1px dashed #94a3b8;border-radius:8px;padding:10px 14px;font-size:12px;color:#64748b;z-index:1}
  @media (max-width:900px){.tip-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:560px){.tip-grid{grid-template-columns:1fr}}
`;

module.exports = { tipCard, tipCss, tipFields };
