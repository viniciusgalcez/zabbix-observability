/** Contagem de APs Aruba por site/area (inventario Zabbix). */
const ANTENNAS = {
  // ENF-AP sobe na Portaria (BGP-POR-SW01); PCP-AP sobe no Acabamento (BGP-ACA-SW01).
  BGP: { ACA: 2, ADM: 4, EXP: 39, MAN: 1, POR: 1, QUA: 2, REV: 2, TEC: 8, TRN: 2 },
  SCL: { ACA: 4, ADM: 4, ALM: 1, DRH: 1, EAS: 1, EXP: 1, MAN: 2, PCP: 1, REV: 2, TEC1: 3, TEC2: 1, TIN: 10, TRN: 1, URD: 5, Tenda: 2, Trancoso: 1 },
  SPO: { ADM: 5, Adonis: 1, Cipo: 1, Guga: 1, Teca: 1 },
  DCT: { DCT: 1 },
};

const AREA_LABEL = {
  ACA: "Acabamento",
  ADM: "Administrativo",
  ALM: "Almoxarifado",
  CLD: "Caldeira",
  CPD: "CPD",
  DCT: "Denim City",
  DRH: "RH",
  EAS: "EAS",
  ENF: "Enfermaria",
  EXP: "Expedicao",
  MAN: "Manutencao",
  PCP: "PCP",
  POR: "Portaria",
  QUA: "Qualidade",
  REV: "Revisao",
  TEC: "Tecelagem",
  TEC1: "Tecelagem 1",
  TEC2: "Tecelagem 2",
  TIN: "Tingimento",
  TRN: "Treinamento",
  URD: "Urdicao",
};

function areaLabel(code) {
  return AREA_LABEL[code] || code;
}

function antennaTotal(site) {
  const g = ANTENNAS[site] || {};
  return Object.values(g).reduce((a, b) => a + b, 0);
}

module.exports = { ANTENNAS, areaLabel, antennaTotal };
