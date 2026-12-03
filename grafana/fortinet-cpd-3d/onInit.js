/* Fortinet CPD 3D — chassis procedurais fiéis a FG-60F e FG-90G */
const html = htmlNode;
html.innerHTML = '<div id="fg3d-root" style="width:100%;height:100%;position:relative;overflow:hidden;background:#0b1220"><canvas id="fg3d-canvas"></canvas><div id="fg3d-hud"></div></div>';

const root = html.querySelector('#fg3d-root');
const canvas = html.querySelector('#fg3d-canvas');
const hud = html.querySelector('#fg3d-hud');
hud.style.cssText = 'position:absolute;inset:0;pointer-events:none;font-family:Inter,Segoe UI,sans-serif;';

const MODELS = {
  'SPO-CPD-FW01': { sku: '60F', site: 'SPO', label: 'FortiGate 60F' },
  'SPO-DCT-FW01': { sku: '60F', site: 'SPO-DCT', label: 'FortiGate 60F' },
  'BGP-CPD-FW01': { sku: '90G', site: 'BGP', label: 'FortiGate 90G' },
  'SCL-CPD-FW01': { sku: '90G', site: 'SCL', label: 'FortiGate 90G' },
};

const state = {
  scene: null, camera: null, renderer: null, group: null,
  devices: new Map(), selected: null, raf: 0, clock: 0,
  metrics: {},
};

function loadThree(cb) {
  if (window.THREE) return cb(window.THREE);
  const s = document.createElement('script');
  s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  s.onload = () => cb(window.THREE);
  s.onerror = () => {
    hud.innerHTML = '<div style="padding:16px;color:#f66">Falha ao carregar Three.js (CDN). Verifique saída à internet do Grafana.</div>';
  };
  document.head.appendChild(s);
}

function mat(color, opts) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.55, metalness: 0.08 }, opts || {}));
}

function box(w, h, d, m, x, y, z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x || 0, y || 0, z || 0);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function cyl(rTop, rBot, h, m, x, y, z, rx) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, 16), m);
  mesh.position.set(x || 0, y || 0, z || 0);
  if (rx) mesh.rotation.x = rx;
  return mesh;
}

function makeTextSprite(text, opts) {
  const o = Object.assign({ font: '600 42px Inter,Segoe UI,sans-serif', fill: '#1a1a1a', bg: null, w: 512, h: 128 }, opts || {});
  const c = document.createElement('canvas');
  c.width = o.w; c.height = o.h;
  const ctx = c.getContext('2d');
  if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, o.w, o.h); }
  ctx.fillStyle = o.fill;
  ctx.font = o.font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, o.w / 2, o.h / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.minFilter = THREE.LinearFilter;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
  sp.scale.set(o.scaleX || 1.1, o.scaleY || 0.28, 1);
  return sp;
}

function rj45(mBezel, mMetal, lit) {
  const g = new THREE.Group();
  g.add(box(0.118, 0.105, 0.095, mBezel, 0, 0, 0));
  g.add(box(0.092, 0.072, 0.05, mMetal, 0, -0.004, 0.028));
  const ledL = box(0.018, 0.012, 0.01, mat(lit ? 0x22c55e : 0x14532d, { emissive: lit ? 0x16a34a : 0x000000, emissiveIntensity: lit ? 0.9 : 0 }), -0.03, 0.04, 0.048);
  const ledR = box(0.018, 0.012, 0.01, mat(lit ? 0xf59e0b : 0x78350f, { emissive: lit ? 0xd97706 : 0x000000, emissiveIntensity: lit ? 0.7 : 0 }), 0.03, 0.04, 0.048);
  ledL.name = 'portLedL'; ledR.name = 'portLedR';
  g.add(ledL); g.add(ledR);
  return g;
}

function sfpCage(mMetal, mDark) {
  const g = new THREE.Group();
  g.add(box(0.16, 0.12, 0.22, mMetal, 0, 0, 0));
  g.add(box(0.12, 0.08, 0.18, mDark, 0, 0, 0.03));
  g.add(box(0.11, 0.01, 0.04, mat(0x111111), 0, 0.035, 0.08));
  return g;
}

function usbPort(m) {
  const g = new THREE.Group();
  g.add(box(0.12, 0.05, 0.08, m, 0, 0, 0));
  g.add(box(0.095, 0.03, 0.05, mat(0x111111), 0, 0, 0.02));
  return g;
}

function consolePort(m) {
  const g = new THREE.Group();
  g.add(box(0.1, 0.09, 0.08, m, 0, 0, 0));
  g.add(box(0.075, 0.06, 0.04, mat(0x333333), 0, 0, 0.025));
  return g;
}

function statusLed(color, on) {
  const m = mat(on ? color : 0x222222, { emissive: on ? color : 0x000000, emissiveIntensity: on ? 1.1 : 0, roughness: 0.25, metalness: 0.2 });
  const led = cyl(0.018, 0.018, 0.012, m, 0, 0, 0, Math.PI / 2);
  led.name = 'statusLed';
  return led;
}

function fortinetMark() {
  const g = new THREE.Group();
  const red = mat(0xe31c23, { roughness: 0.35, metalness: 0.15 });
  // chevron stylized (approximate Fortinet mark)
  const a = box(0.09, 0.02, 0.02, red, -0.05, 0.03, 0);
  a.rotation.z = 0.7;
  const b = box(0.09, 0.02, 0.02, red, 0.05, 0.03, 0);
  b.rotation.z = -0.7;
  const c = box(0.09, 0.02, 0.02, red, -0.05, -0.03, 0);
  c.rotation.z = -0.7;
  const d = box(0.09, 0.02, 0.02, red, 0.05, -0.03, 0);
  d.rotation.z = 0.7;
  g.add(a); g.add(b); g.add(c); g.add(d);
  return g;
}

function build60F(host, online) {
  const g = new THREE.Group();
  g.name = host;
  // real mm: 38.5 x 216 x 160 → scale /100
  const W = 2.16, H = 0.385, D = 1.60;
  const body = mat(0xf3f4f6, { roughness: 0.72 });
  const bodyDark = mat(0xe5e7eb, { roughness: 0.7 });
  const bezel = mat(0x374151);
  const metal = mat(0x9ca3af, { metalness: 0.55, roughness: 0.35 });
  const dark = mat(0x111827);

  g.add(box(W, H, D, body, 0, H / 2, 0));
  // slightly recessed top plate with logo area
  g.add(box(W * 0.96, 0.01, D * 0.92, bodyDark, 0, H + 0.005, 0));
  const topLogo = fortinetMark();
  topLogo.position.set(-0.55, H + 0.02, -0.15);
  topLogo.scale.set(1.4, 1.4, 1.4);
  topLogo.rotation.x = -Math.PI / 2;
  g.add(topLogo);

  // FRONT face (LED / branding) at +Z
  const frontY = H * 0.55;
  const frontZ = D / 2 + 0.001;
  const mark = fortinetMark();
  mark.position.set(-0.85, frontY, frontZ);
  mark.scale.set(0.85, 0.85, 0.85);
  g.add(mark);

  const modelLbl = makeTextSprite('FortiGate 60F', { fill: '#111827', scaleX: 0.95, scaleY: 0.2, font: '700 40px Inter,Segoe UI,sans-serif' });
  modelLbl.position.set(-0.25, frontY + 0.02, frontZ + 0.01);
  g.add(modelLbl);

  const leds = new THREE.Group();
  const pwr = statusLed(0x22c55e, online); pwr.position.set(0.55, frontY, frontZ + 0.01); leds.add(pwr);
  const sta = statusLed(0x22c55e, online); sta.position.set(0.65, frontY, frontZ + 0.01); leds.add(sta);
  const ha = statusLed(0xf59e0b, false); ha.position.set(0.75, frontY, frontZ + 0.01); leds.add(ha);
  g.add(leds);
  g.userData.pwr = pwr; g.userData.sta = sta; g.userData.ha = ha;

  // port LED strip on front
  for (let i = 0; i < 10; i++) {
    const strip = box(0.05, 0.012, 0.008, mat(online ? 0x22c55e : 0x14532d, { emissive: online ? 0x16a34a : 0x000, emissiveIntensity: online ? 0.6 : 0 }), -0.9 + i * 0.12, 0.08, frontZ + 0.01);
    g.add(strip);
  }

  // PORT face at -Z (rear on 60F desktop orientation used in racks/CPD often shown as "ports forward" — we show ports as primary interactive face by rotating group later)
  // Build ports on -Z and rotate device so ports face camera.
  const portZ = -D / 2 - 0.01;
  const ports = new THREE.Group();
  // USB + Console left
  const usb = usbPort(bezel); usb.position.set(-0.95, 0.16, portZ); ports.add(usb);
  const con = consolePort(bezel); con.position.set(-0.78, 0.16, portZ); ports.add(con);
  // WAN2 WAN1 DMZ | A B | 1 2 3 4 5
  const labels = ['WAN2', 'WAN1', 'DMZ', 'A', 'B', '1', '2', '3', '4', '5'];
  labels.forEach((lab, i) => {
    const p = rj45(bezel, metal, online && i < 4);
    p.position.set(-0.55 + i * 0.145, 0.15, portZ);
    p.userData.port = lab;
    ports.add(p);
  });
  g.add(ports);

  // side vents
  for (let i = 0; i < 8; i++) {
    g.add(box(0.02, 0.02, 0.18, dark, W / 2 - 0.01, 0.12 + (i % 2) * 0.08, -0.4 + Math.floor(i / 2) * 0.25));
    g.add(box(0.02, 0.02, 0.18, dark, -W / 2 + 0.01, 0.12 + (i % 2) * 0.08, -0.4 + Math.floor(i / 2) * 0.25));
  }

  // rubber feet
  const foot = mat(0x1f2937, { roughness: 0.9 });
  [[-0.9, -0.65], [0.9, -0.65], [-0.9, 0.65], [0.9, 0.65]].forEach(([x, z]) => {
    g.add(cyl(0.05, 0.05, 0.03, foot, x, 0.01, z));
  });

  // host label floating
  const hostSpr = makeTextSprite(host, { fill: '#e2e8f0', w: 640, h: 120, scaleX: 1.5, scaleY: 0.28, font: '700 44px Inter,Segoe UI,sans-serif' });
  hostSpr.position.set(0, H + 0.55, 0);
  hostSpr.name = 'hostLabel';
  g.add(hostSpr);

  const metricSpr = makeTextSprite('—', { fill: '#94a3b8', w: 700, h: 120, scaleX: 1.6, scaleY: 0.26, font: '500 36px Inter,Segoe UI,sans-serif' });
  metricSpr.position.set(0, H + 0.28, 0);
  metricSpr.name = 'metricLabel';
  g.add(metricSpr);

  g.userData.sku = '60F';
  g.userData.online = online;
  g.userData.metricSpr = metricSpr;
  // show ports toward camera
  g.rotation.y = Math.PI;
  return g;
}

function build90G(host, online) {
  const g = new THREE.Group();
  g.name = host;
  // real mm: 42 x 216 x 178
  const W = 2.16, H = 0.42, D = 1.78;
  const body = mat(0xf8fafc, { roughness: 0.7 });
  const bodyDark = mat(0xe2e8f0, { roughness: 0.68 });
  const bezel = mat(0x334155);
  const metal = mat(0xa8b0bb, { metalness: 0.6, roughness: 0.32 });
  const cage = mat(0x6b7280, { metalness: 0.7, roughness: 0.4 });
  const dark = mat(0x0f172a);

  g.add(box(W, H, D, body, 0, H / 2, 0));
  g.add(box(W * 0.96, 0.01, D * 0.92, bodyDark, 0, H + 0.005, 0));
  const topLogo = fortinetMark();
  topLogo.position.set(-0.55, H + 0.02, -0.2);
  topLogo.scale.set(1.5, 1.5, 1.5);
  topLogo.rotation.x = -Math.PI / 2;
  g.add(topLogo);

  // FRONT = port face for 90G (QSG)
  const z = D / 2 + 0.01;
  const mark = fortinetMark();
  mark.position.set(-0.95, 0.28, z);
  mark.scale.set(0.75, 0.75, 0.75);
  g.add(mark);

  const modelLbl = makeTextSprite('FortiGate 90G', { fill: '#0f172a', scaleX: 1.0, scaleY: 0.2, font: '700 40px Inter,Segoe UI,sans-serif' });
  modelLbl.position.set(-0.35, 0.3, z + 0.01);
  g.add(modelLbl);

  // LEDs: POWER STATUS HA BLE
  const pwr = statusLed(0x22c55e, online); pwr.position.set(0.45, 0.32, z + 0.01);
  const sta = statusLed(0x22c55e, online); sta.position.set(0.55, 0.32, z + 0.01);
  const ha = statusLed(0xf59e0b, false); ha.position.set(0.65, 0.32, z + 0.01);
  const ble = statusLed(0x3b82f6, false); ble.position.set(0.75, 0.32, z + 0.01);
  g.add(pwr); g.add(sta); g.add(ha); g.add(ble);
  g.userData.pwr = pwr; g.userData.sta = sta; g.userData.ha = ha; g.userData.ble = ble;

  // USB + Console
  const usb = usbPort(bezel); usb.position.set(-0.95, 0.14, z); g.add(usb);
  const con = consolePort(bezel); con.position.set(-0.78, 0.14, z); g.add(con);

  // Shared media: WAN1/WAN2 RJ45 + SFP+1/SFP+2
  const wan1 = rj45(bezel, metal, online); wan1.position.set(-0.52, 0.14, z); g.add(wan1);
  const wan2 = rj45(bezel, metal, online); wan2.position.set(-0.37, 0.14, z); g.add(wan2);
  const s1 = sfpCage(cage, dark); s1.position.set(-0.15, 0.14, z - 0.04); g.add(s1);
  const s2 = sfpCage(cage, dark); s2.position.set(0.05, 0.14, z - 0.04); g.add(s2);

  // Ports 1-6 + FortiLink A/B
  const labs = ['1', '2', '3', '4', '5', '6', 'A', 'B'];
  labs.forEach((lab, i) => {
    const p = rj45(bezel, metal, online && i < 3);
    p.position.set(0.28 + i * 0.145, 0.14, z);
    p.userData.port = lab;
    g.add(p);
  });

  // side vents denser
  for (let i = 0; i < 10; i++) {
    g.add(box(0.02, 0.02, 0.2, dark, W / 2 - 0.01, 0.14 + (i % 2) * 0.1, -0.55 + Math.floor(i / 2) * 0.22));
    g.add(box(0.02, 0.02, 0.2, dark, -W / 2 + 0.01, 0.14 + (i % 2) * 0.1, -0.55 + Math.floor(i / 2) * 0.22));
  }

  const foot = mat(0x1f2937, { roughness: 0.9 });
  [[-0.9, -0.7], [0.9, -0.7], [-0.9, 0.7], [0.9, 0.7]].forEach(([x, zz]) => {
    g.add(cyl(0.05, 0.05, 0.03, foot, x, 0.01, zz));
  });

  const hostSpr = makeTextSprite(host, { fill: '#e2e8f0', w: 640, h: 120, scaleX: 1.5, scaleY: 0.28, font: '700 44px Inter,Segoe UI,sans-serif' });
  hostSpr.position.set(0, H + 0.55, 0);
  g.add(hostSpr);

  const metricSpr = makeTextSprite('—', { fill: '#94a3b8', w: 700, h: 120, scaleX: 1.6, scaleY: 0.26, font: '500 36px Inter,Segoe UI,sans-serif' });
  metricSpr.position.set(0, H + 0.28, 0);
  g.add(metricSpr);

  g.userData.sku = '90G';
  g.userData.online = online;
  g.userData.metricSpr = metricSpr;
  return g;
}

function selectedHosts() {
  try {
    const v = getTemplateSrv().replace('$host');
    if (!v || v === '$host' || v === '' || v === 'All') return Object.keys(MODELS);
    return v.split(',').map((s) => s.trim()).filter(Boolean);
  } catch (e) {
    return Object.keys(MODELS);
  }
}

function setLed(mesh, color, on) {
  if (!mesh || !mesh.material) return;
  mesh.material.color.setHex(on ? color : 0x222222);
  mesh.material.emissive.setHex(on ? color : 0x000000);
  mesh.material.emissiveIntensity = on ? 1.1 : 0;
}

function updateMetricLabel(device, m) {
  const spr = device.userData.metricSpr;
  if (!spr) return;
  const online = m && m.icmp === 1;
  const cpu = m && m.cpu != null ? Number(m.cpu).toFixed(0) + '%' : '—';
  const mem = m && m.mem != null ? Number(m.mem).toFixed(0) + '%' : '—';
  const sess = m && m.sess != null ? Number(m.sess).toLocaleString('pt-BR') : '—';
  const text = online ? `CPU ${cpu}  ·  MEM ${mem}  ·  SESS ${sess}` : 'OFFLINE';
  const fill = online ? '#94a3b8' : '#f87171';
  const fresh = makeTextSprite(text, { fill, w: 900, h: 120, scaleX: 1.7, scaleY: 0.26, font: '500 34px Inter,Segoe UI,sans-serif' });
  fresh.position.copy(spr.position);
  fresh.name = 'metricLabel';
  device.remove(spr);
  spr.material.map.dispose();
  spr.material.dispose();
  device.add(fresh);
  device.userData.metricSpr = fresh;
  setLed(device.userData.pwr, 0x22c55e, online);
  setLed(device.userData.sta, online ? 0x22c55e : 0xef4444, true);
}

function layoutDevices(hosts) {
  while (state.group.children.length) state.group.remove(state.group.children[0]);
  state.devices.clear();
  const n = hosts.length;
  const spacing = n <= 2 ? 3.4 : 2.9;
  const start = -((n - 1) * spacing) / 2;
  hosts.forEach((host, i) => {
    const meta = MODELS[host] || { sku: '60F' };
    const m = state.metrics[host];
    const online = !m || m.icmp == null ? true : m.icmp === 1;
    const device = meta.sku === '90G' ? build90G(host, online) : build60F(host, online);
    device.position.x = start + i * spacing;
    device.position.y = 0;
    device.userData.host = host;
    if (m) updateMetricLabel(device, m);
    state.group.add(device);
    state.devices.set(host, device);
  });
}

function parseMetrics(dataObj) {
  const out = {};
  const series = (dataObj && dataObj.series) || [];
  series.forEach((s) => {
    const host = (s.name || '').split(' ')[0] || (s.fields && s.fields.find((f) => f.labels && f.labels.host) || {}).labels?.host;
    let hostName = host;
    const fields = s.fields || [];
    const valueField = fields.find((f) => f.type === 'number') || fields[1];
    const nameField = s.name || '';
    // legendFormat {{host}} or {{host}} - {{item}}
    const parts = nameField.split(' - ');
    if (parts.length >= 1) hostName = parts[0].trim();
    if (!hostName || !MODELS[hostName]) {
      // try labels
      const lab = fields.find((f) => f.labels && f.labels.host);
      if (lab) hostName = lab.labels.host;
    }
    if (!hostName) return;
    if (!out[hostName]) out[hostName] = {};
    const vals = valueField && valueField.values;
    const last = vals ? (vals.get ? vals.get(vals.length - 1) : vals[vals.length - 1]) : null;
    const itemHint = (parts[1] || nameField || '').toLowerCase();
    if (itemHint.includes('icmp ping') || (parts.length === 1 && nameField.includes('ping'))) out[hostName].icmp = last;
    else if (itemHint.includes('cpu')) out[hostName].cpu = last;
    else if (itemHint.includes('memory') || itemHint.includes('memória') || itemHint.includes('memoria')) out[hostName].mem = last;
    else if (itemHint.includes('session')) out[hostName].sess = last;
    else if (parts.length === 1) {
      // single-item series titled only with host — inspect refId via customProperties mapping not available; keep generic
    }
  });
  // Also walk fieldDisplayValues if present
  try {
    (htmlGraphics.fieldDisplayValues || []).forEach((fd) => {
      const title = (fd.display && fd.display.title) || fd.name || '';
      const hostName = Object.keys(MODELS).find((h) => title.indexOf(h) === 0 || title.includes(h));
      if (!hostName) return;
      if (!out[hostName]) out[hostName] = {};
      const v = fd.display && fd.display.numeric != null ? fd.display.numeric : null;
      const t = title.toLowerCase();
      if (t.includes('icmp ping') || t.endsWith('ping')) out[hostName].icmp = v;
      else if (t.includes('cpu')) out[hostName].cpu = v;
      else if (t.includes('memory') || t.includes('mem')) out[hostName].mem = v;
      else if (t.includes('session')) out[hostName].sess = v;
    });
  } catch (e) {}
  return out;
}

function fitCamera(n) {
  const dist = n <= 1 ? 4.2 : n <= 2 ? 5.5 : 7.2;
  state.camera.position.set(0, 2.2, dist);
  state.camera.lookAt(0, 0.35, 0);
}

function onResize() {
  const w = root.clientWidth || 800;
  const h = root.clientHeight || 420;
  state.camera.aspect = w / h;
  state.camera.updateProjectionMatrix();
  state.renderer.setSize(w, h, false);
}

function animate() {
  state.raf = requestAnimationFrame(animate);
  state.clock += 0.008;
  state.devices.forEach((d) => {
    d.rotation.y += Math.sin(state.clock + d.position.x) * 0.0008;
    d.position.y = Math.sin(state.clock * 1.3 + d.position.x) * 0.02;
  });
  state.renderer.render(state.scene, state.camera);
}

htmlNode.onpanelupdate = function () {
  state.metrics = parseMetrics(data);
  const hosts = selectedHosts().filter((h) => MODELS[h]);
  // update existing or relayout if host set changed
  const key = hosts.join('|');
  if (state._hostKey !== key) {
    state._hostKey = key;
    layoutDevices(hosts);
    fitCamera(hosts.length);
  } else {
    hosts.forEach((h) => {
      const d = state.devices.get(h);
      if (d && state.metrics[h]) updateMetricLabel(d, state.metrics[h]);
    });
  }
};

loadThree(function (THREE) {
  window.THREE = THREE;
  const w = root.clientWidth || 800;
  const h = root.clientHeight || 420;
  state.scene = new THREE.Scene();
  state.scene.background = new THREE.Color(0x0b1220);
  state.scene.fog = new THREE.Fog(0x0b1220, 8, 18);

  state.camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
  state.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  state.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  state.renderer.setSize(w, h, false);
  state.renderer.shadowMap.enabled = true;

  const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.85);
  state.scene.add(hemi);
  const key = new THREE.DirectionalLight(0xffffff, 0.95);
  key.position.set(3, 6, 4);
  key.castShadow = true;
  state.scene.add(key);
  const fill = new THREE.DirectionalLight(0x93c5fd, 0.35);
  fill.position.set(-4, 2, -2);
  state.scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(8, 48),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85, metalness: 0.2 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  state.scene.add(floor);

  const grid = new THREE.GridHelper(10, 20, 0x1e293b, 0x1e293b);
  grid.position.y = 0.002;
  state.scene.add(grid);

  state.group = new THREE.Group();
  state.scene.add(state.group);

  state.metrics = parseMetrics(data);
  const hosts = selectedHosts().filter((h) => MODELS[h]);
  state._hostKey = hosts.join('|');
  layoutDevices(hosts);
  fitCamera(hosts.length);

  // simple drag orbit
  let dragging = false, lx = 0, ly = 0;
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lx; const dy = e.clientY - ly;
    lx = e.clientX; ly = e.clientY;
    state.group.rotation.y += dx * 0.005;
    state.group.rotation.x = Math.max(-0.35, Math.min(0.45, state.group.rotation.x + dy * 0.004));
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    state.camera.position.z = Math.max(3.2, Math.min(12, state.camera.position.z + e.deltaY * 0.01));
  }, { passive: false });

  const ro = new ResizeObserver(onResize);
  ro.observe(root);
  animate();
});
