#!/usr/bin/env python3
"""Assemble fortinet-cpd-fw-3d dashboard JSON."""
import json
from pathlib import Path

BASE = Path(__file__).resolve().parent
on_init = (BASE / "onInit.js").read_text(encoding="utf-8")
on_render = (BASE / "onRender.js").read_text(encoding="utf-8")
css = (BASE / "panel.css").read_text(encoding="utf-8")
html = '<div id="fg3d-mount"></div>'

DS = {"type": "alexanderzobnin-zabbix-datasource", "uid": "PA67C5EADE9207728"}


def zabbix_target(ref_id: str, item: str, legend: str) -> dict:
    return {
        "refId": ref_id,
        "datasource": DS,
        "queryType": "0",
        "group": {"filter": "/.*/"},
        "host": {"filter": "$host"},
        "application": {"filter": ""},
        "itemTag": {"filter": ""},
        "item": {"filter": item},
        "macro": {"filter": ""},
        "proxy": {"filter": ""},
        "textFilter": "",
        "evaltype": "0",
        "functions": [],
        "options": {
            "showDisabledItems": False,
            "skipEmptyValues": False,
            "disableDataAlignment": False,
            "useZabbixValueMapping": False,
            "useTrends": "default",
            "count": False,
            "legendFormat": legend,
        },
        "resultFormat": "time_series",
        "schema": 12,
        "table": {"skipEmptyValues": False},
        "tags": {"filter": ""},
        "trigger": {"filter": ""},
        "countTriggersBy": "",
    }


def stat_panel(pid, title, item, x, unit=None, mappings=None, thresholds=None, graph="none", fixed=None, desc=None):
    defaults = {
        "color": {"mode": "thresholds"} if not fixed else {"fixedColor": fixed, "mode": "fixed"},
        "thresholds": thresholds
        or {"mode": "absolute", "steps": [{"color": "green", "value": None}]},
    }
    if unit:
        defaults["unit"] = unit
    if unit == "percent":
        defaults["min"] = 0
        defaults["max"] = 100
    if mappings:
        defaults["mappings"] = mappings
    return {
        "id": pid,
        "type": "stat",
        "title": title,
        "description": desc or "",
        "gridPos": {"h": 4, "w": 4, "x": x, "y": 17},
        "datasource": DS,
        "pluginVersion": "13.0.1",
        "targets": [zabbix_target("A", item, "{{host}}")],
        "fieldConfig": {"defaults": defaults, "overrides": []},
        "options": {
            "colorMode": "background",
            "graphMode": graph,
            "justifyMode": "center",
            "orientation": "auto",
            "reduceOptions": {"calcs": ["lastNotNull"], "fields": "", "values": False},
            "textMode": "value",
            "wideLayout": True,
        },
    }


dash = {
    "uid": "fortinet-cpd-fw-3d",
    "title": "Fortinet — Firewalls CPD 3D",
    "description": "Chassis 3D fiéis aos modelos reais: SPO 60F · BGP/SCL 90G. Dados via Zabbix.",
    "tags": ["fortinet", "firewall", "zabbix", "rede", "3d"],
    "timezone": "browser",
    "editable": True,
    "graphTooltip": 1,
    "schemaVersion": 42,
    "version": 0,
    "refresh": "30s",
    "time": {"from": "now-1h", "to": "now"},
    "timepicker": {"refresh_intervals": ["10s", "30s", "1m", "5m"]},
    "fiscalYearStartMonth": 0,
    "liveNow": True,
    "annotations": {
        "list": [
            {
                "builtIn": 1,
                "datasource": {"type": "grafana", "uid": "-- Grafana --"},
                "enable": True,
                "hide": True,
                "iconColor": "rgba(0, 211, 255, 1)",
                "name": "Annotations & Alerts",
                "type": "dashboard",
            }
        ]
    },
    "links": [
        {
            "title": "Dashboard operacional (2D)",
            "type": "link",
            "url": "/d/fortinet-cpd-fw/fortinet-firewalls-cpd",
            "icon": "dashboard",
            "tooltip": "Abrir Fortinet — Firewalls CPD",
            "asDropdown": False,
            "includeVars": True,
            "keepTime": True,
            "targetBlank": False,
        }
    ],
    "templating": {
        "list": [
            {
                "name": "host",
                "label": "Firewall",
                "type": "custom",
                "query": "BGP-CPD-FW01,SCL-CPD-FW01,SPO-CPD-FW01,SPO-DCT-FW01",
                "includeAll": True,
                "multi": True,
                "allowCustomValue": True,
                "current": {"text": ["All"], "value": ["$__all"]},
                "options": [
                    {"selected": False, "text": "BGP-CPD-FW01", "value": "BGP-CPD-FW01"},
                    {"selected": False, "text": "SCL-CPD-FW01", "value": "SCL-CPD-FW01"},
                    {"selected": False, "text": "SPO-CPD-FW01", "value": "SPO-CPD-FW01"},
                    {"selected": False, "text": "SPO-DCT-FW01", "value": "SPO-DCT-FW01"},
                ],
                "hide": 0,
                "skipUrlSync": False,
            }
        ]
    },
    "panels": [
        {
            "id": 1,
            "type": "gapit-htmlgraphics-panel",
            "title": "Chassis FortiGate — 60F / 90G",
            "description": "SPO-CPD/SPO-DCT = FG-60F · BGP-CPD/SCL-CPD = FG-90G. Arraste para orbitar, scroll para zoom.",
            "gridPos": {"h": 16, "w": 24, "x": 0, "y": 0},
            "datasource": DS,
            "targets": [
                zabbix_target("A", "ICMP ping", "{{host}} - ICMP ping"),
                zabbix_target("B", "CPU utilization", "{{host}} - CPU utilization"),
                zabbix_target("C", "Memory utilization", "{{host}} - Memory utilization"),
                zabbix_target("D", "IPv4 Active sessions", "{{host}} - IPv4 Active sessions"),
            ],
            "options": {
                "calcsMutation": "standard",
                "reduceOptions": {"calcs": ["lastNotNull"]},
                "SVGBaseFix": True,
                "add100Percentage": True,
                "centerAlignContent": False,
                "overflow": "hidden",
                "useGrafanaScrollbar": False,
                "rootCSS": "",
                "css": css,
                "html": html,
                "renderOnMount": True,
                "onRender": on_render,
                "panelupdateOnMount": True,
                "dynamicHtmlGraphics": True,
                "dynamicData": True,
                "dynamicFieldDisplayValues": True,
                "dynamicProps": True,
                "onInitOnResize": True,
                "onInit": on_init,
                "codeData": json.dumps(
                    {
                        "models": {
                            "SPO-CPD-FW01": "60F",
                            "SPO-DCT-FW01": "60F",
                            "BGP-CPD-FW01": "90G",
                            "SCL-CPD-FW01": "90G",
                        }
                    }
                ),
                "importedPanelOptions": "",
            },
            "fieldConfig": {"defaults": {}, "overrides": []},
        },
        {
            "id": 10,
            "type": "row",
            "title": "KPIs",
            "gridPos": {"h": 1, "w": 24, "x": 0, "y": 16},
            "collapsed": False,
            "panels": [],
        },
        stat_panel(
            2,
            "Disponibilidade (ICMP)",
            "ICMP ping",
            0,
            mappings=[
                {
                    "type": "value",
                    "options": {
                        "0": {"color": "red", "index": 1, "text": "Offline"},
                        "1": {"color": "green", "index": 0, "text": "Online"},
                    },
                }
            ],
            thresholds={
                "mode": "absolute",
                "steps": [{"color": "red", "value": None}, {"color": "green", "value": 1}],
            },
            desc="1 = Online | 0 = Offline",
        ),
        stat_panel(
            3,
            "CPU",
            "CPU utilization",
            4,
            unit="percent",
            graph="area",
            thresholds={
                "mode": "absolute",
                "steps": [
                    {"color": "green", "value": None},
                    {"color": "yellow", "value": 70},
                    {"color": "red", "value": 90},
                ],
            },
        ),
        stat_panel(
            4,
            "Memória",
            "Memory utilization",
            8,
            unit="percent",
            graph="area",
            thresholds={
                "mode": "absolute",
                "steps": [
                    {"color": "green", "value": None},
                    {"color": "yellow", "value": 75},
                    {"color": "red", "value": 90},
                ],
            },
        ),
        stat_panel(
            5,
            "Sessões IPv4",
            "IPv4 Active sessions",
            12,
            unit="short",
            graph="area",
            fixed="#3274D9",
        ),
        stat_panel(
            6,
            "Túneis IPsec",
            "Active IPsec VPN tunnels",
            16,
            unit="short",
            fixed="#5794F2",
        ),
        stat_panel(
            7,
            "Latência ICMP",
            "ICMP response time",
            20,
            unit="ms",
            thresholds={
                "mode": "absolute",
                "steps": [
                    {"color": "green", "value": None},
                    {"color": "yellow", "value": 100},
                    {"color": "red", "value": 500},
                ],
            },
        ),
    ],
}

out = BASE / "dashboard.json"
out.write_text(json.dumps(dash, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"wrote {out} ({out.stat().st_size} bytes)")
