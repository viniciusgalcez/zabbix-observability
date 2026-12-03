const fs = require("fs");
const path = require("path");

const BASE = __dirname;
const onInit = fs.readFileSync(path.join(BASE, "onInit.js"), "utf8");
const onRender = fs.readFileSync(path.join(BASE, "onRender.js"), "utf8");
const css = fs.readFileSync(path.join(BASE, "panel.css"), "utf8");
const html = '<div id="fg3d-mount"></div>';

const DS = { type: "alexanderzobnin-zabbix-datasource", uid: "PA67C5EADE9207728" };

function zabbixTarget(refId, item, legend) {
  return {
    refId,
    datasource: DS,
    queryType: "0",
    group: { filter: "/.*/" },
    host: { filter: "$host" },
    application: { filter: "" },
    itemTag: { filter: "" },
    item: { filter: item },
    macro: { filter: "" },
    proxy: { filter: "" },
    textFilter: "",
    evaltype: "0",
    functions: [],
    options: {
      showDisabledItems: false,
      skipEmptyValues: false,
      disableDataAlignment: false,
      useZabbixValueMapping: false,
      useTrends: "default",
      count: false,
      legendFormat: legend,
    },
    resultFormat: "time_series",
    schema: 12,
    table: { skipEmptyValues: false },
    tags: { filter: "" },
    trigger: { filter: "" },
    countTriggersBy: "",
  };
}

function statPanel(id, title, item, x, opts = {}) {
  const defaults = {
    color: opts.fixed
      ? { fixedColor: opts.fixed, mode: "fixed" }
      : { mode: "thresholds" },
    thresholds: opts.thresholds || {
      mode: "absolute",
      steps: [{ color: "green", value: null }],
    },
  };
  if (opts.unit) defaults.unit = opts.unit;
  if (opts.unit === "percent") {
    defaults.min = 0;
    defaults.max = 100;
  }
  if (opts.mappings) defaults.mappings = opts.mappings;
  return {
    id,
    type: "stat",
    title,
    description: opts.desc || "",
    gridPos: { h: 4, w: 4, x, y: 17 },
    datasource: DS,
    pluginVersion: "13.0.1",
    targets: [zabbixTarget("A", item, "{{host}}")],
    fieldConfig: { defaults, overrides: [] },
    options: {
      colorMode: "background",
      graphMode: opts.graph || "none",
      justifyMode: "center",
      orientation: "auto",
      reduceOptions: { calcs: ["lastNotNull"], fields: "", values: false },
      textMode: "value",
      wideLayout: true,
    },
  };
}

const dash = {
  uid: "fortinet-cpd-fw-3d",
  title: "Fortinet — Firewalls CPD 3D",
  description:
    "Chassis 3D fiéis aos modelos reais: SPO 60F · BGP/SCL 90G. Dados via Zabbix.",
  tags: ["fortinet", "firewall", "zabbix", "rede", "3d"],
  timezone: "browser",
  editable: true,
  graphTooltip: 1,
  schemaVersion: 42,
  version: 0,
  refresh: "30s",
  time: { from: "now-1h", to: "now" },
  timepicker: { refresh_intervals: ["10s", "30s", "1m", "5m"] },
  fiscalYearStartMonth: 0,
  liveNow: true,
  annotations: {
    list: [
      {
        builtIn: 1,
        datasource: { type: "grafana", uid: "-- Grafana --" },
        enable: true,
        hide: true,
        iconColor: "rgba(0, 211, 255, 1)",
        name: "Annotations & Alerts",
        type: "dashboard",
      },
    ],
  },
  links: [
    {
      title: "Dashboard operacional (2D)",
      type: "link",
      url: "/d/fortinet-cpd-fw/fortinet-firewalls-cpd",
      icon: "dashboard",
      tooltip: "Abrir Fortinet — Firewalls CPD",
      asDropdown: false,
      includeVars: true,
      keepTime: true,
      targetBlank: false,
    },
  ],
  templating: {
    list: [
      {
        name: "host",
        label: "Firewall",
        type: "custom",
        query: "BGP-CPD-FW01,SCL-CPD-FW01,SPO-CPD-FW01,SPO-DCT-FW01",
        includeAll: true,
        multi: true,
        allowCustomValue: true,
        current: { text: ["All"], value: ["$__all"] },
        options: [
          { selected: false, text: "BGP-CPD-FW01", value: "BGP-CPD-FW01" },
          { selected: false, text: "SCL-CPD-FW01", value: "SCL-CPD-FW01" },
          { selected: false, text: "SPO-CPD-FW01", value: "SPO-CPD-FW01" },
          { selected: false, text: "SPO-DCT-FW01", value: "SPO-DCT-FW01" },
        ],
        hide: 0,
        skipUrlSync: false,
      },
    ],
  },
  panels: [
    {
      id: 1,
      type: "gapit-htmlgraphics-panel",
      title: "Chassis FortiGate — 60F / 90G",
      description:
        "SPO-CPD/SPO-DCT = FG-60F · BGP-CPD/SCL-CPD = FG-90G. Arraste para orbitar, scroll para zoom.",
      gridPos: { h: 16, w: 24, x: 0, y: 0 },
      datasource: DS,
      targets: [
        zabbixTarget("A", "ICMP ping", "{{host}} - ICMP ping"),
        zabbixTarget("B", "CPU utilization", "{{host}} - CPU utilization"),
        zabbixTarget("C", "Memory utilization", "{{host}} - Memory utilization"),
        zabbixTarget("D", "IPv4 Active sessions", "{{host}} - IPv4 Active sessions"),
      ],
      options: {
        calcsMutation: "standard",
        reduceOptions: { calcs: ["lastNotNull"] },
        SVGBaseFix: true,
        add100Percentage: true,
        centerAlignContent: false,
        overflow: "hidden",
        useGrafanaScrollbar: false,
        rootCSS: "",
        css,
        html,
        renderOnMount: true,
        onRender,
        panelupdateOnMount: true,
        dynamicHtmlGraphics: true,
        dynamicData: true,
        dynamicFieldDisplayValues: true,
        dynamicProps: true,
        onInitOnResize: true,
        onInit,
        codeData: JSON.stringify({
          models: {
            "SPO-CPD-FW01": "60F",
            "SPO-DCT-FW01": "60F",
            "BGP-CPD-FW01": "90G",
            "SCL-CPD-FW01": "90G",
          },
        }),
        importedPanelOptions: "",
      },
      fieldConfig: { defaults: {}, overrides: [] },
    },
    {
      id: 10,
      type: "row",
      title: "KPIs",
      gridPos: { h: 1, w: 24, x: 0, y: 16 },
      collapsed: false,
      panels: [],
    },
    statPanel(2, "Disponibilidade (ICMP)", "ICMP ping", 0, {
      desc: "1 = Online | 0 = Offline",
      mappings: [
        {
          type: "value",
          options: {
            0: { color: "red", index: 1, text: "Offline" },
            1: { color: "green", index: 0, text: "Online" },
          },
        },
      ],
      thresholds: {
        mode: "absolute",
        steps: [
          { color: "red", value: null },
          { color: "green", value: 1 },
        ],
      },
    }),
    statPanel(3, "CPU", "CPU utilization", 4, {
      unit: "percent",
      graph: "area",
      thresholds: {
        mode: "absolute",
        steps: [
          { color: "green", value: null },
          { color: "yellow", value: 70 },
          { color: "red", value: 90 },
        ],
      },
    }),
    statPanel(4, "Memória", "Memory utilization", 8, {
      unit: "percent",
      graph: "area",
      thresholds: {
        mode: "absolute",
        steps: [
          { color: "green", value: null },
          { color: "yellow", value: 75 },
          { color: "red", value: 90 },
        ],
      },
    }),
    statPanel(5, "Sessões IPv4", "IPv4 Active sessions", 12, {
      unit: "short",
      graph: "area",
      fixed: "#3274D9",
    }),
    statPanel(6, "Túneis IPsec", "Active IPsec VPN tunnels", 16, {
      unit: "short",
      fixed: "#5794F2",
    }),
    statPanel(7, "Latência ICMP", "ICMP response time", 20, {
      unit: "ms",
      thresholds: {
        mode: "absolute",
        steps: [
          { color: "green", value: null },
          { color: "yellow", value: 100 },
          { color: "red", value: 500 },
        ],
      },
    }),
  ],
};

const out = path.join(BASE, "dashboard.json");
fs.writeFileSync(out, JSON.stringify(dash, null, 2), "utf8");
console.log(`wrote ${out} (${fs.statSync(out).size} bytes)`);
