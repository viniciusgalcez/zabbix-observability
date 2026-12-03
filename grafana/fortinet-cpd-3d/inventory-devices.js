/**
 * Inventario fisico Capricornio — modelos e portas reais (Zabbix visible name).
 * CBS350-48P-4X: 48x 1G PoE+ (gi1/0/1-48) + 4x 10G SFP+ (te1/0/1-4)
 * CBS350-24P-4X: 24x 1G PoE+ (gi1/0/1-24) + 4x 10G SFP+ (te1/0/1-4)
 * C1300-48P-4X:  48x 1G PoE+ + 4x 10G SFP+ (Catalyst 1300)
 * FortiGate 90G: USB, CON, WAN1/2 (shared SFP+1/2), 1-6, A, B
 * FortiGate 60F: USB, CON, WAN1/2, DMZ, A, B, 1-5
 * FortiGate 40F: USB, CON, WAN, A, 1-3
 */

const FIREWALLS = [
  {
    host: "BGP-CPD-FW01",
    model: "FortiGate 90G",
    sku: "FG-90G",
    site: "Braganca Paulista · CPD",
    family: "90g",
  },
  {
    host: "SCL-CPD-FW01",
    model: "FortiGate 90G",
    sku: "FG-90G",
    site: "Sao Carlos · CPD",
    family: "90g",
  },
  {
    host: "SPO-CPD-FW01",
    model: "FortiGate 60F",
    sku: "FG-60F",
    site: "Sao Paulo · CPD",
    family: "60f",
  },
  {
    host: "DEN-CPD-FW01",
    model: "FortiGate 40F",
    sku: "FG-40F",
    site: "Denim City · CPD",
    family: "40f",
  },
];

const SWITCHES = [
  // BGP
  { host: "BGP-ACA-SW01", model: "CBS350-48P-4X", site: "Braganca · Acabamento", ge: 48 },
  { host: "BGP-ADM-SW01", model: "CBS350-48P-4X", site: "Braganca · Administrativo", ge: 48 },
  { host: "BGP-CPD-SW01", model: "CBS350-48P-4X", site: "Braganca · CPD", ge: 48 },
  { host: "BGP-CPD-SW02", model: "CBS350-48P-4X", site: "Braganca · CPD", ge: 48 },
  { host: "BGP-EXP-SW01", model: "CBS350-48P-4X", site: "Braganca · Expedicao", ge: 48 },
  { host: "BGP-EXP-SW02", model: "CBS350-24P-4X", site: "Braganca · Expedicao Nova", ge: 24 },
  { host: "BGP-EXP-SW03", model: "C1300-48P-4X", site: "Braganca · Expedicao Nova", ge: 48 },
  { host: "BGP-POR-SW01", model: "CBS350-24P-4X", site: "Braganca · Portaria", ge: 24 },
  { host: "BGP-REV-SW01", model: "CBS350-24P-4X", site: "Braganca · Revisao", ge: 24 },
  { host: "BGP-TEC-SW01", model: "CBS350-48P-4X", site: "Braganca · Tecelagem", ge: 48 },
  { host: "BGP-TEC-SW02", model: "CBS350-48P-4X", site: "Braganca · Tecelagem", ge: 48 },
  { host: "BGP-TEC-SW03", model: "CBS350-48P-4X", site: "Braganca · Tecelagem", ge: 48 },
  { host: "BGP-TEC-SW04", model: "CBS350-48P-4X", site: "Braganca · Tecelagem", ge: 48 },
  // SCL
  { host: "SCL-ACA-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Acabamento", ge: 48 },
  { host: "SCL-ALM-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Almoxarifado", ge: 48 },
  { host: "SCL-CLD-SW01", model: "CBS350-24P-4X", site: "Sao Carlos · Caldeira", ge: 24 },
  { host: "SCL-CPD-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · CPD", ge: 48 },
  { host: "SCL-CPD-SW02", model: "CBS350-48P-4X", site: "Sao Carlos · CPD", ge: 48 },
  { host: "SCL-DRH-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · RH", ge: 48 },
  { host: "SCL-EXP-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Expedicao", ge: 48 },
  { host: "SCL-MAN-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Manutencao", ge: 48 },
  { host: "SCL-TEC1-SW01", model: "CBS350-24P-4X", site: "Sao Carlos · Tecelagem 1", ge: 24 },
  { host: "SCL-TEC1-SW02", model: "CBS350-48P-4X", site: "Sao Carlos · Tecelagem 1", ge: 48 },
  { host: "SCL-TEC1-SW03", model: "CBS350-24P-4X", site: "Sao Carlos · Tecelagem 1", ge: 24 },
  { host: "SCL-TEC1-SW04", model: "CBS350-48P-4X", site: "Sao Carlos · Tecelagem 1", ge: 48 },
  { host: "SCL-TEC2-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Tecelagem 2", ge: 48 },
  { host: "SCL-TEC2-SW02", model: "CBS350-24P-4X", site: "Sao Carlos · Tecelagem 2", ge: 24 },
  { host: "SCL-TIN-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Tingimento", ge: 48 },
  { host: "SCL-TIN-SW02", model: "CBS350-48P-4X", site: "Sao Carlos · Tingimento", ge: 48 },
  { host: "SCL-URD-SW01", model: "CBS350-48P-4X", site: "Sao Carlos · Urdicao", ge: 48 },
  // SPO
  { host: "SPO-CPD-SW01", model: "CBS350-48P-4X", site: "Sao Paulo · CPD", ge: 48 },
];

module.exports = { FIREWALLS, SWITCHES };
