const fs = require("fs");
const path = require("path");
const BASE = __dirname;

const scene = `var MODELS = {
  'SPO-CPD-FW01': '60F',
  'SPO-DCT-FW01': '60F',
  'BGP-CPD-FW01': '90G',
  'SCL-CPD-FW01': '90G'
};
var hostVar = new URLSearchParams(location.search).get('hosts') || '';
var hosts;
if (!hostVar || hostVar === '' || hostVar === 'All') {
  hosts = Object.keys(MODELS);
} else {
  hosts = hostVar.split(',').map(function (s) { return s.trim(); }).filter(function (h) { return MODELS[h]; });
  if (!hosts.length) hosts = Object.keys(MODELS);
}

var root = document.getElementById('fg3d-root');
var canvas = document.getElementById('fg3d-canvas');
var hud = document.getElementById('fg3d-hud');
if (typeof THREE === 'undefined') {
  hud.style.color = '#f87171';
  hud.textContent = 'Three.js nao carregou (three.min.js).';
} else {
  hud.textContent = 'SPO/SPO-DCT = 60F · BGP/SCL = 90G · arraste para orbitar';
  function mat(color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.55, metalness: 0.08 }, opts || {}));
  }
  function box(w, h, d, m, x, y, z) {
    var mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
    mesh.position.set(x || 0, y || 0, z || 0);
    return mesh;
  }
  function cyl(r, h, m, x, y, z, rx) {
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), m);
    mesh.position.set(x || 0, y || 0, z || 0);
    if (rx) mesh.rotation.x = rx;
    return mesh;
  }
  function sprite(text, fill, sx, sy) {
    var c = document.createElement('canvas');
    c.width = 700; c.height = 128;
    var ctx = c.getContext('2d');
    ctx.fillStyle = fill || '#e2e8f0';
    ctx.font = '700 40px Inter,Segoe UI,sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 350, 64);
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true }));
    sp.scale.set(sx || 1.5, sy || 0.28, 1);
    return sp;
  }
  function mark() {
    var g = new THREE.Group();
    var red = mat(0xe31c23, { roughness: 0.35, metalness: 0.15 });
    [[-0.05, 0.03, 0.7], [0.05, 0.03, -0.7], [-0.05, -0.03, -0.7], [0.05, -0.03, 0.7]].forEach(function (p) {
      var b = box(0.09, 0.02, 0.02, red, p[0], p[1], 0);
      b.rotation.z = p[2];
      g.add(b);
    });
    return g;
  }
  function rj45(bezel, metal, lit) {
    var g = new THREE.Group();
    g.add(box(0.118, 0.105, 0.095, bezel));
    g.add(box(0.092, 0.072, 0.05, metal, 0, -0.004, 0.028));
    g.add(box(0.018, 0.012, 0.01, mat(lit ? 0x22c55e : 0x14532d, { emissive: lit ? 0x16a34a : 0, emissiveIntensity: lit ? 0.9 : 0 }), -0.03, 0.04, 0.048));
    g.add(box(0.018, 0.012, 0.01, mat(lit ? 0xf59e0b : 0x78350f, { emissive: lit ? 0xd97706 : 0, emissiveIntensity: lit ? 0.7 : 0 }), 0.03, 0.04, 0.048));
    return g;
  }
  function sfp(cage, dark) {
    var g = new THREE.Group();
    g.add(box(0.16, 0.12, 0.22, cage));
    g.add(box(0.12, 0.08, 0.18, dark, 0, 0, 0.03));
    return g;
  }
  function build60F(host) {
    var g = new THREE.Group();
    var W = 2.16, H = 0.385, D = 1.60;
    var body = mat(0xf3f4f6, { roughness: 0.72 });
    var bezel = mat(0x374151);
    var metal = mat(0x9ca3af, { metalness: 0.55, roughness: 0.35 });
    var dark = mat(0x111827);
    g.add(box(W, H, D, body, 0, H / 2, 0));
    g.add(box(W * 0.96, 0.01, D * 0.92, mat(0xe5e7eb), 0, H + 0.005, 0));
    var top = mark(); top.position.set(-0.55, H + 0.02, -0.15); top.scale.setScalar(1.4); top.rotation.x = -Math.PI / 2; g.add(top);
    var frontZ = D / 2 + 0.001, frontY = H * 0.55;
    var m1 = mark(); m1.position.set(-0.85, frontY, frontZ); m1.scale.setScalar(0.85); g.add(m1);
    var lbl = sprite('FortiGate 60F', '#111827', 0.95, 0.2); lbl.position.set(-0.2, frontY, frontZ + 0.02); g.add(lbl);
    [0.55, 0.65, 0.75].forEach(function (x, i) {
      g.add(cyl(0.018, 0.012, mat(i < 2 ? 0x22c55e : 0xf59e0b, { emissive: i < 2 ? 0x22c55e : 0xf59e0b, emissiveIntensity: 1 }), x, frontY, frontZ + 0.01, Math.PI / 2));
    });
    var portZ = -D / 2 - 0.01;
    for (var i = 0; i < 10; i++) {
      var p = rj45(bezel, metal, i < 4);
      p.position.set(-0.55 + i * 0.145, 0.15, portZ);
      g.add(p);
    }
    g.add(box(0.12, 0.05, 0.08, bezel, -0.95, 0.16, portZ));
    g.add(box(0.1, 0.09, 0.08, bezel, -0.78, 0.16, portZ));
    for (var v = 0; v < 8; v++) {
      g.add(box(0.02, 0.02, 0.18, dark, W / 2 - 0.01, 0.12 + (v % 2) * 0.08, -0.4 + Math.floor(v / 2) * 0.25));
      g.add(box(0.02, 0.02, 0.18, dark, -W / 2 + 0.01, 0.12 + (v % 2) * 0.08, -0.4 + Math.floor(v / 2) * 0.25));
    }
    [[-0.9, -0.65], [0.9, -0.65], [-0.9, 0.65], [0.9, 0.65]].forEach(function (f) {
      g.add(cyl(0.05, 0.03, mat(0x1f2937, { roughness: 0.9 }), f[0], 0.01, f[1]));
    });
    var hs = sprite(host, '#e2e8f0', 1.5, 0.28); hs.position.set(0, H + 0.55, 0); g.add(hs);
    var ms = sprite('FG-60F', '#94a3b8', 1.2, 0.24); ms.position.set(0, H + 0.28, 0); g.add(ms);
    g.rotation.y = Math.PI;
    return g;
  }
  function build90G(host) {
    var g = new THREE.Group();
    var W = 2.16, H = 0.42, D = 1.78;
    var body = mat(0xf8fafc, { roughness: 0.7 });
    var bezel = mat(0x334155);
    var metal = mat(0xa8b0bb, { metalness: 0.6, roughness: 0.32 });
    var cage = mat(0x6b7280, { metalness: 0.7, roughness: 0.4 });
    var dark = mat(0x0f172a);
    g.add(box(W, H, D, body, 0, H / 2, 0));
    g.add(box(W * 0.96, 0.01, D * 0.92, mat(0xe2e8f0), 0, H + 0.005, 0));
    var top = mark(); top.position.set(-0.55, H + 0.02, -0.2); top.scale.setScalar(1.5); top.rotation.x = -Math.PI / 2; g.add(top);
    var z = D / 2 + 0.01;
    var m1 = mark(); m1.position.set(-0.95, 0.28, z); m1.scale.setScalar(0.75); g.add(m1);
    var lbl = sprite('FortiGate 90G', '#0f172a', 1.0, 0.2); lbl.position.set(-0.3, 0.3, z + 0.02); g.add(lbl);
    [0.45, 0.55, 0.65, 0.75].forEach(function (x, i) {
      var col = i === 3 ? 0x3b82f6 : (i === 2 ? 0xf59e0b : 0x22c55e);
      g.add(cyl(0.018, 0.012, mat(col, { emissive: col, emissiveIntensity: 1 }), x, 0.32, z + 0.01, Math.PI / 2));
    });
    g.add(box(0.12, 0.05, 0.08, bezel, -0.95, 0.14, z));
    g.add(box(0.1, 0.09, 0.08, bezel, -0.78, 0.14, z));
    var w1 = rj45(bezel, metal, true); w1.position.set(-0.52, 0.14, z); g.add(w1);
    var w2 = rj45(bezel, metal, true); w2.position.set(-0.37, 0.14, z); g.add(w2);
    var s1 = sfp(cage, dark); s1.position.set(-0.15, 0.14, z - 0.04); g.add(s1);
    var s2 = sfp(cage, dark); s2.position.set(0.05, 0.14, z - 0.04); g.add(s2);
    for (var i = 0; i < 8; i++) {
      var p = rj45(bezel, metal, i < 3);
      p.position.set(0.28 + i * 0.145, 0.14, z);
      g.add(p);
    }
    for (var v = 0; v < 10; v++) {
      g.add(box(0.02, 0.02, 0.2, dark, W / 2 - 0.01, 0.14 + (v % 2) * 0.1, -0.55 + Math.floor(v / 2) * 0.22));
      g.add(box(0.02, 0.02, 0.2, dark, -W / 2 + 0.01, 0.14 + (v % 2) * 0.1, -0.55 + Math.floor(v / 2) * 0.22));
    }
    [[-0.9, -0.7], [0.9, -0.7], [-0.9, 0.7], [0.9, 0.7]].forEach(function (f) {
      g.add(cyl(0.05, 0.03, mat(0x1f2937, { roughness: 0.9 }), f[0], 0.01, f[1]));
    });
    var hs = sprite(host, '#e2e8f0', 1.5, 0.28); hs.position.set(0, H + 0.55, 0); g.add(hs);
    var ms = sprite('FG-90G', '#94a3b8', 1.2, 0.24); ms.position.set(0, H + 0.28, 0); g.add(ms);
    return g;
  }

  var w = root.clientWidth || 900, h = root.clientHeight || 620;
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);
  scene.fog = new THREE.Fog(0x0b1220, 8, 18);
  var camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 50);
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.85));
  var key = new THREE.DirectionalLight(0xffffff, 0.95); key.position.set(3, 6, 4); scene.add(key);
  var fill = new THREE.DirectionalLight(0x93c5fd, 0.35); fill.position.set(-4, 2, -2); scene.add(fill);
  var floor = new THREE.Mesh(new THREE.CircleGeometry(8, 48), new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85, metalness: 0.2 }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  var grid = new THREE.GridHelper(10, 20, 0x1e293b, 0x1e293b); grid.position.y = 0.002; scene.add(grid);
  var group = new THREE.Group(); scene.add(group);

  var spacing = hosts.length <= 2 ? 3.4 : 2.9;
  var start = -((hosts.length - 1) * spacing) / 2;
  hosts.forEach(function (host, i) {
    var d = MODELS[host] === '90G' ? build90G(host) : build60F(host);
    d.position.x = start + i * spacing;
    group.add(d);
  });
  camera.position.set(0, 2.2, hosts.length <= 1 ? 4.2 : hosts.length <= 2 ? 5.5 : 7.2);
  camera.lookAt(0, 0.35, 0);

  var dragging = false, lx = 0, ly = 0, clock = 0;
  canvas.style.touchAction = 'none';
  canvas.addEventListener('pointerdown', function (e) { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointerup', function () { dragging = false; });
  canvas.addEventListener('pointermove', function (e) {
    if (!dragging) return;
    group.rotation.y += (e.clientX - lx) * 0.005;
    group.rotation.x = Math.max(-0.35, Math.min(0.45, group.rotation.x + (e.clientY - ly) * 0.004));
    lx = e.clientX; ly = e.clientY;
  });
  canvas.addEventListener('wheel', function (e) {
    e.preventDefault();
    camera.position.z = Math.max(3.2, Math.min(12, camera.position.z + e.deltaY * 0.01));
  }, { passive: false });

  function frame() {
    requestAnimationFrame(frame);
    clock += 0.008;
    group.children.forEach(function (d) {
      d.position.y = Math.sin(clock * 1.3 + d.position.x) * 0.02;
    });
    renderer.render(scene, camera);
  }
  frame();
  window.addEventListener('resize', function () {
    var ww = root.clientWidth || 900, hh = root.clientHeight || 620;
    camera.aspect = ww / hh; camera.updateProjectionMatrix();
    renderer.setSize(ww, hh, false);
  });
}
`;

const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Fortinet CPD 3D</title>
  <style>
    html, body { margin: 0; height: 100%; background: #0b1220; overflow: hidden; }
    #fg3d-root { width: 100%; height: 100%; position: relative; }
    #fg3d-canvas { width: 100%; height: 100%; display: block; }
    #fg3d-hud { position: absolute; left: 12px; top: 10px; color: #94a3b8; font: 12px/1.4 Inter, Segoe UI, sans-serif; pointer-events: none; }
  </style>
  <script src="./three.min.js"></script>
</head>
<body>
  <div id="fg3d-root">
    <canvas id="fg3d-canvas"></canvas>
    <div id="fg3d-hud">Carregando chassis 3D…</div>
  </div>
  <script>
${scene}
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(BASE, "fortinet-cpd-3d.html"), html, "utf8");

const panelContent =
  '<iframe src="/public/custom/fortinet-cpd-3d.html?hosts=${host}" style="width:100%;height:620px;border:0;background:#0b1220;border-radius:4px" loading="eager" referrerpolicy="no-referrer-when-downgrade"></iframe>';

const dash = JSON.parse(fs.readFileSync(path.join(BASE, "dashboard.json"), "utf8"));
dash.panels[0].type = "text";
dash.panels[0].options = { mode: "html", content: panelContent };
dash.panels[0].description =
  "Iframe same-origin /public/custom — SPO/SPO-DCT=60F · BGP/SCL=90G";
fs.writeFileSync(path.join(BASE, "dashboard.json"), JSON.stringify(dash, null, 2));
fs.writeFileSync(
  path.join(BASE, "api_payload.json"),
  JSON.stringify({
    dashboard: dash,
    folderUid: "dfl6r1z00syyof",
    overwrite: true,
    message: "3D via iframe same-origin (bypass CSP)",
  })
);
fs.writeFileSync(path.join(BASE, "panel.html"), panelContent, "utf8");
console.log("standalone", fs.statSync(path.join(BASE, "fortinet-cpd-3d.html")).size);
console.log("payload", fs.statSync(path.join(BASE, "api_payload.json")).size);
