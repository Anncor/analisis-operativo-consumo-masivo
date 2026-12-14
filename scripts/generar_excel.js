/**
 * Genera excel/Dashboard_Consumo_Masivo.xlsx (OOXML 100% válido, sin dependencias externas)
 * Incluye 3 hojas:
 *   1) Dashboard_Ejecutivo (KPIs y tablas resumen con FÓRMULAS REALES de Excel: SUM, SUMIF, AVERAGEIF, COUNTIF)
 *   2) Datos_Operativos (1,440 registros listos para Tablas Dinámicas y Power BI Desktop)
 *   3) Diccionario_KPIs (definiciones, fórmulas y metas operativas)
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const baseDir = path.resolve(__dirname, '..');
const csvPath = path.join(baseDir, 'data', 'operaciones_consumo_masivo.csv');
const outDir = path.join(baseDir, 'excel');
fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, 'Dashboard_Consumo_Masivo.xlsx');

// Leer CSV
const rawCsv = fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '');
const lines = rawCsv.trim().split(/\r?\n/);
const headers = lines[0].split(',');
const dataRows = lines.slice(1).map((line) => line.split(','));
const lastDataRow = dataRows.length + 1; // fila 1441

// Utilidades XML / Excel
function escXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(idx0) {
  let s = '';
  let n = idx0 + 1;
  while (n > 0) {
    const rem = (n - 1) % 26;
    s = String.fromCharCode(65 + rem) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function strCell(ref, val, style = 0) {
  return `<c r="${ref}" t="inlineStr" s="${style}"><is><t>${escXml(val)}</t></is></c>`;
}

function numCell(ref, val, style = 0) {
  return `<c r="${ref}" s="${style}"><v>${val}</v></c>`;
}

function formulaCell(ref, formula, style = 0) {
  return `<c r="${ref}" s="${style}"><f>${escXml(formula)}</f></c>`;
}

// =========================================================================
// HOJA 1: Dashboard_Ejecutivo (con fórmulas dinámicas referenciando Datos_Operativos)
// Columnas en Datos_Operativos:
// A=ID, B=Fecha, C=Mes_Num, D=Mes, E=Trimestre, F=Region, G=Planta, H=Categoria,
// I=Producto, J=Canal_Venta, K=Unid_Plan, L=Unid_Prod, M=Unid_Vend, N=Unid_Merma,
// O=Precio, P=Costo_Unit, Q=Ingresos_USD, R=Costo_Total_USD, S=Margen_USD,
// T=Tiempo_Entrega_Horas, U=OTIF_Pct, V=Disponibilidad_Linea_Pct, W=Incidencia_Operativa
// =========================================================================
const d = 'Datos_Operativos';
const R = lastDataRow;
const dashRows = [];

function addRow(rowNum, cells, height) {
  const ht = height ? ` ht="${height}" customHeight="1"` : '';
  dashRows.push(`<row r="${rowNum}"${ht}>${cells.join('')}</row>`);
}

// Título banner
addRow(1, [
  strCell('A1', 'Dashboard Ejecutivo — Operaciones de Consumo Masivo (202x)', 1),
  strCell('B1', '', 1), strCell('C1', '', 1), strCell('D1', '', 1),
  strCell('E1', '', 1), strCell('F1', '', 1), strCell('G1', '', 1), strCell('H1', '', 1)
], 28);
addRow(2, [
  strCell('A2', 'Fórmulas dinámicas conectadas a Datos_Operativos (1,440 registros)', 2),
  strCell('B2', '', 2), strCell('C2', '', 2), strCell('D2', '', 2),
  strCell('E2', '', 2), strCell('F2', '', 2), strCell('G2', '', 2), strCell('H2', '', 2)
], 20);

// Sección 1: KPIs Globales
addRow(4, [
  strCell('A4', 'KPI GLOBAL', 3),
  strCell('B4', 'VALOR ANUAL', 3),
  strCell('C4', 'META / REFERENCIA', 3),
  strCell('D4', 'ESTADO', 3),
  strCell('E4', 'KPI OPERATIVO', 3),
  strCell('F4', 'VALOR ANUAL', 3),
  strCell('G4', 'META / REFERENCIA', 3),
  strCell('H4', 'ESTADO', 3)
], 22);

addRow(5, [
  strCell('A5', 'Ingresos Totales (USD)', 4),
  formulaCell('B5', `SUM(${d}!Q2:Q${R})`, 5),
  strCell('C5', 'Monitoreo anual', 4),
  strCell('D5', 'Base 2025', 4),
  strCell('E5', 'Cumplimiento de Plan (%)', 4),
  formulaCell('F5', `SUM(${d}!L2:L${R})/SUM(${d}!K2:K${R})`, 6),
  numCell('G5', 0.98, 6),
  formulaCell('H5', 'IF(F5>=G5,"Cumple","Atencion")', 4)
], 20);

addRow(6, [
  strCell('A6', 'Margen Bruto (USD)', 4),
  formulaCell('B6', `SUM(${d}!S2:S${R})`, 5),
  strCell('C6', 'Rentabilidad directa', 4),
  strCell('D6', 'Saludable', 4),
  strCell('E6', 'Tasa de Merma (%)', 4),
  formulaCell('F6', `SUM(${d}!N2:N${R})/SUM(${d}!L2:L${R})`, 6),
  numCell('G6', 0.025, 6),
  formulaCell('H6', 'IF(F6<=G6,"Cumple","Alerta")', 4)
], 20);

addRow(7, [
  strCell('A7', 'Margen Bruto (%)', 4),
  formulaCell('B7', `B6/B5`, 6),
  numCell('C7', 0.34, 6),
  formulaCell('D7', 'IF(B7>=C7,"Cumple","Revisar")', 4),
  strCell('E7', 'OTIF Promedio (%)', 4),
  formulaCell('F7', `AVERAGE(${d}!U2:U${R})/100`, 6),
  numCell('G7', 0.90, 6),
  formulaCell('H7', 'IF(F7>=G7,"Cumple","Alerta")', 4)
], 20);

addRow(8, [
  strCell('A8', 'Unidades Vendidas', 4),
  formulaCell('B8', `SUM(${d}!M2:M${R})`, 7),
  strCell('C8', 'Volumen colocado', 4),
  strCell('D8', 'Activo', 4),
  strCell('E8', 'Disponibilidad de Linea (%)', 4),
  formulaCell('F8', `AVERAGE(${d}!V2:V${R})/100`, 6),
  numCell('G8', 0.90, 6),
  formulaCell('H8', 'IF(F8>=G8,"Cumple","Alerta")', 4)
], 20);

// Sección 2: Desempeño por Planta
addRow(10, [
  strCell('A10', 'RESUMEN POR PLANTA', 3),
  strCell('B10', 'INGRESOS (USD)', 3),
  strCell('C10', 'MARGEN (%)', 3),
  strCell('D10', 'CUMPL. PLAN (%)', 3),
  strCell('E10', 'MERMA (%)', 3),
  strCell('F10', 'DISP. LINEA (%)', 3),
  strCell('G10', 'OTIF (%)', 3),
  strCell('H10', 'TIEMPO ENTREGA (h)', 3)
], 22);

const plantas = ['Planta Caracas', 'Planta Valencia', 'Planta Maracaibo', 'Planta Oriente'];
plantas.forEach((p, idx) => {
  const r = 11 + idx;
  addRow(r, [
    strCell(`A${r}`, p, 4),
    formulaCell(`B${r}`, `SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$Q$2:$Q$${R})`, 5),
    formulaCell(`C${r}`, `SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$S$2:$S$${R})/B${r}`, 6),
    formulaCell(`D${r}`, `SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$L$2:$L$${R})/SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$K$2:$K$${R})`, 6),
    formulaCell(`E${r}`, `SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$N$2:$N$${R})/SUMIF(${d}!$G$2:$G$${R},A${r},${d}!$L$2:$L$${R})`, 6),
    formulaCell(`F${r}`, `AVERAGEIF(${d}!$G$2:$G$${R},A${r},${d}!$V$2:$V$${R})/100`, 6),
    formulaCell(`G${r}`, `AVERAGEIF(${d}!$G$2:$G$${R},A${r},${d}!$U$2:$U$${R})/100`, 6),
    formulaCell(`H${r}`, `AVERAGEIF(${d}!$G$2:$G$${R},A${r},${d}!$T$2:$T$${R})`, 8)
  ], 19);
});

// Sección 3: Resumen por Categoría
addRow(16, [
  strCell('A16', 'RESUMEN POR CATEGORIA', 3),
  strCell('B16', 'INGRESOS (USD)', 3),
  strCell('C16', 'MARGEN (USD)', 3),
  strCell('D16', 'MARGEN (%)', 3),
  strCell('E16', 'UNID. VENDIDAS', 3),
  strCell('F16', 'UNID. MERMA', 3),
  strCell('G16', 'MERMA (%)', 3),
  strCell('H16', '% PARTICIP. INGRESOS', 3)
], 22);

const categorias = ['Alimentos Basicos', 'Bebidas No Alcoholicas', 'Untables y Condimentos', 'Snacks y Cereales'];
categorias.forEach((c, idx) => {
  const r = 17 + idx;
  addRow(r, [
    strCell(`A${r}`, c, 4),
    formulaCell(`B${r}`, `SUMIF(${d}!$H$2:$H$${R},A${r},${d}!$Q$2:$Q$${R})`, 5),
    formulaCell(`C${r}`, `SUMIF(${d}!$H$2:$H$${R},A${r},${d}!$S$2:$S$${R})`, 5),
    formulaCell(`D${r}`, `C${r}/B${r}`, 6),
    formulaCell(`E${r}`, `SUMIF(${d}!$H$2:$H$${R},A${r},${d}!$M$2:$M$${R})`, 7),
    formulaCell(`F${r}`, `SUMIF(${d}!$H$2:$H$${R},A${r},${d}!$N$2:$N$${R})`, 7),
    formulaCell(`G${r}`, `F${r}/SUMIF(${d}!$H$2:$H$${R},A${r},${d}!$L$2:$L$${R})`, 6),
    formulaCell(`H${r}`, `B${r}/$B$5`, 6)
  ], 19);
});

// Sección 4: Resumen por Región (Logística y Servicio)
addRow(22, [
  strCell('A22', 'RESUMEN POR REGION', 3),
  strCell('B22', 'INGRESOS (USD)', 3),
  strCell('C22', 'MARGEN (%)', 3),
  strCell('D22', 'CUMPL. PLAN (%)', 3),
  strCell('E22', 'MERMA (%)', 3),
  strCell('F22', 'OTIF (%)', 3),
  strCell('G22', 'TIEMPO ENTREGA (h)', 3),
  strCell('H22', 'ALERTA LOGISTICA', 3)
], 22);

const regiones = ['Gran Caracas', 'Centro', 'Occidente', 'Oriente', 'Los Andes'];
regiones.forEach((reg, idx) => {
  const r = 23 + idx;
  addRow(r, [
    strCell(`A${r}`, reg, 4),
    formulaCell(`B${r}`, `SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$Q$2:$Q$${R})`, 5),
    formulaCell(`C${r}`, `SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$S$2:$S$${R})/B${r}`, 6),
    formulaCell(`D${r}`, `SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$L$2:$L$${R})/SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$K$2:$K$${R})`, 6),
    formulaCell(`E${r}`, `SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$N$2:$N$${R})/SUMIF(${d}!$F$2:$F$${R},A${r},${d}!$L$2:$L$${R})`, 6),
    formulaCell(`F${r}`, `AVERAGEIF(${d}!$F$2:$F$${R},A${r},${d}!$U$2:$U$${R})/100`, 6),
    formulaCell(`G${r}`, `AVERAGEIF(${d}!$F$2:$F$${R},A${r},${d}!$T$2:$T$${R})`, 8),
    formulaCell(`H${r}`, `IF(F${r}<0.85,"Prioridad Alta",IF(F${r}<0.90,"Monitorear","Optimo"))`, 4)
  ], 19);
});

// Sección 5: Evolución Mensual
addRow(29, [
  strCell('A29', 'EVOLUCION MENSUAL', 3),
  strCell('B29', 'INGRESOS (USD)', 3),
  strCell('C29', 'MARGEN (USD)', 3),
  strCell('D29', 'CUMPL. PLAN (%)', 3),
  strCell('E29', 'MERMA (%)', 3),
  strCell('F29', 'OTIF (%)', 3),
  strCell('G29', 'DISP. LINEA (%)', 3),
  strCell('H29', 'TIEMPO ENTREGA (h)', 3)
], 22);

const mesesNom = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
mesesNom.forEach((m, idx) => {
  const r = 30 + idx;
  addRow(r, [
    strCell(`A${r}`, m, 4),
    formulaCell(`B${r}`, `SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$Q$2:$Q$${R})`, 5),
    formulaCell(`C${r}`, `SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$S$2:$S$${R})`, 5),
    formulaCell(`D${r}`, `SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$L$2:$L$${R})/SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$K$2:$K$${R})`, 6),
    formulaCell(`E${r}`, `SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$N$2:$N$${R})/SUMIF(${d}!$D$2:$D$${R},A${r},${d}!$L$2:$L$${R})`, 6),
    formulaCell(`F${r}`, `AVERAGEIF(${d}!$D$2:$D$${R},A${r},${d}!$U$2:$U$${R})/100`, 6),
    formulaCell(`G${r}`, `AVERAGEIF(${d}!$D$2:$D$${R},A${r},${d}!$V$2:$V$${R})/100`, 6),
    formulaCell(`H${r}`, `AVERAGEIF(${d}!$D$2:$D$${R},A${r},${d}!$T$2:$T$${R})`, 8)
  ], 19);
});

const sheet1Xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews><sheetView tabSelected="1" workbookViewId="0"><pane ySplit="2" topLeftCell="A3" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>
    <col min="1" max="1" width="28" customWidth="1"/>
    <col min="2" max="2" width="18" customWidth="1"/>
    <col min="3" max="3" width="19" customWidth="1"/>
    <col min="4" max="4" width="18" customWidth="1"/>
    <col min="5" max="5" width="26" customWidth="1"/>
    <col min="6" max="6" width="17" customWidth="1"/>
    <col min="7" max="7" width="19" customWidth="1"/>
    <col min="8" max="8" width="22" customWidth="1"/>
  </cols>
  <sheetData>${dashRows.join('')}</sheetData>
  <mergeCells count="2">
    <mergeCell ref="A1:H1"/>
    <mergeCell ref="A2:H2"/>
  </mergeCells>
</worksheet>`;

// =========================================================================
// HOJA 2: Datos_Operativos (1,440 registros)
// =========================================================================
const numericCols = new Set([2, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]);
const sheet2Rows = [];
sheet2Rows.push(
  `<row r="1" ht="22" customHeight="1">${headers
    .map((h, i) => strCell(`${colLetter(i)}1`, h, 3))
    .join('')}</row>`
);

dataRows.forEach((row, rIdx) => {
  const excelRow = rIdx + 2;
  const cells = row.map((val, cIdx) => {
    const ref = `${colLetter(cIdx)}${excelRow}`;
    if (numericCols.has(cIdx)) {
      let style = 7;
      if (cIdx >= 14 && cIdx <= 18) style = 5; // USD
      else if (cIdx >= 19 && cIdx <= 21) style = 8; // decimal
      return numCell(ref, Number(val), style);
    }
    return strCell(ref, val, 0);
  });
  sheet2Rows.push(`<row r="${excelRow}">${cells.join('')}</row>`);
});

const sheet2Xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>
  <cols>
    <col min="1" max="1" width="13" customWidth="1"/>
    <col min="2" max="2" width="13" customWidth="1"/>
    <col min="3" max="5" width="13" customWidth="1"/>
    <col min="6" max="10" width="24" customWidth="1"/>
    <col min="11" max="22" width="18" customWidth="1"/>
    <col min="23" max="23" width="34" customWidth="1"/>
  </cols>
  <sheetData>${sheet2Rows.join('')}</sheetData>
  <autoFilter ref="A1:W${lastDataRow}"/>
</worksheet>`;

// =========================================================================
// HOJA 3: Diccionario_KPIs
// =========================================================================
const kpiDict = [
  ['KPI / Indicador', 'Formula de Calculo', 'Meta Operativa', 'Interpretacion de Negocio'],
  ['Ingresos Totales (USD)', 'SUM(Unidades_Vendidas * Precio_Unitario)', 'Crecimiento sostenido', 'Facturacion bruta por region, planta, categoria y canal.'],
  ['Margen Bruto (%)', 'SUM(Margen_USD) / SUM(Ingresos_USD)', '>= 34.0%', 'Rentabilidad directa tras descontar costos de produccion.'],
  ['Cumplimiento de Plan (%)', 'SUM(Unidades_Producidas) / SUM(Unidades_Planificadas)', '>= 98.0%', 'Capacidad de planta para ejecutar el programa maestro de produccion.'],
  ['Tasa de Merma (%)', 'SUM(Unidades_Merma) / SUM(Unidades_Producidas)', '<= 2.5%', 'Porcentaje de desperdicio/rotura/rechazo de calidad en manufactura.'],
  ['OTIF (On-Time In-Full %)', 'Promedio de pedidos entregados completos y a tiempo', '>= 90.0%', 'Indicador estandar de nivel de servicio logistico al cliente.'],
  ['Disponibilidad de Linea (%)', 'Tiempo operativo efectivo / Tiempo planificado de linea', '>= 90.0%', 'Confiabilidad de equipos y efecto de paradas no programadas.'],
  ['Tiempo de Entrega (Horas)', 'Promedio de horas desde orden de despacho hasta entrega', '<= 20.0 h', 'Velocidad de distribucion y eficiencia de rutas regionales.']
];

const sheet3Rows = kpiDict.map((r, i) => {
  const rowNum = i + 1;
  const st = i === 0 ? 3 : 4;
  return `<row r="${rowNum}" ht="${i === 0 ? 22 : 20}" customHeight="1">${r
    .map((val, c) => strCell(`${colLetter(c)}${rowNum}`, val, st))
    .join('')}</row>`;
});

const sheet3Xml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <cols>
    <col min="1" max="1" width="28" customWidth="1"/>
    <col min="2" max="2" width="46" customWidth="1"/>
    <col min="3" max="3" width="22" customWidth="1"/>
    <col min="4" max="4" width="58" customWidth="1"/>
  </cols>
  <sheetData>${sheet3Rows.join('')}</sheetData>
</worksheet>`;

// =========================================================================
// Estilos OOXML
// 0: Normal
// 1: Banner Título (Navy fill, White bold 14pt)
// 2: Subtítulo (Light blue-gray fill, Navy italic 10pt)
// 3: Table Header (Dark Navy fill, White bold 10pt)
// 4: Cell bordered text
// 5: Currency USD bordered ($#,##0.00)
// 6: Percentage bordered (0.00%)
// 7: Integer bordered (#,##0)
// 8: Decimal bordered (0.00)
// =========================================================================
const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="4">
    <numFmt numFmtId="164" formatCode="$#,##0.00"/>
    <numFmt numFmtId="165" formatCode="0.00%"/>
    <numFmt numFmtId="166" formatCode="#,##0"/>
    <numFmt numFmtId="167" formatCode="0.00"/>
  </numFmts>
  <fonts count="4">
    <font><sz val="10"/><color rgb="FF1E293B"/><name val="Calibri"/></font>
    <font><b/><sz val="13"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
    <font><i/><sz val="10"/><color rgb="FF1E3A5F"/><name val="Calibri"/></font>
    <font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>
  </fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF0F2C59"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2E8F0"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FF1D4ED8"/></patternFill></fill>
  </fills>
  <borders count="2">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FFCBD5E1"/></left>
      <right style="thin"><color rgb="FFCBD5E1"/></right>
      <top style="thin"><color rgb="FFCBD5E1"/></top>
      <bottom style="thin"><color rgb="FFCBD5E1"/></bottom>
      <diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="9">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
    <xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left"/></xf>
    <xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="left"/></xf>
    <xf numFmtId="0" fontId="3" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="center"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
    <xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
    <xf numFmtId="167" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>
  </cellXfs>
</styleSheet>`;

const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/worksheets/sheet3.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;

const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;

const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>
    <sheet name="Dashboard_Ejecutivo" sheetId="1" r:id="rId1"/>
    <sheet name="Datos_Operativos" sheetId="2" r:id="rId2"/>
    <sheet name="Diccionario_KPIs" sheetId="3" r:id="rId3"/>
  </sheets>
</workbook>`;

const workbookRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet3.xml"/>
  <Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

// Empaquetador ZIP estándar (Store/Deflate con CRC32) en Node.js puro
const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let j = 0; j < 8; j++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const dataBuf = Buffer.from(entry.content, 'utf8');
    const compBuf = zlib.deflateRawSync(dataBuf);
    const crc = crc32(dataBuf);

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8); // deflate
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(compBuf.length, 18);
    local.writeUInt32LE(dataBuf.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    localParts.push(local, compBuf);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(compBuf.length, 20);
    central.writeUInt32LE(dataBuf.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    centralParts.push(central);
    offset += local.length + compBuf.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralBuf, eocd]);
}

const zipBuffer = buildZip([
  { name: '[Content_Types].xml', content: contentTypesXml },
  { name: '_rels/.rels', content: relsXml },
  { name: 'xl/workbook.xml', content: workbookXml },
  { name: 'xl/_rels/workbook.xml.rels', content: workbookRelsXml },
  { name: 'xl/styles.xml', content: stylesXml },
  { name: 'xl/worksheets/sheet1.xml', content: sheet1Xml },
  { name: 'xl/worksheets/sheet2.xml', content: sheet2Xml },
  { name: 'xl/worksheets/sheet3.xml', content: sheet3Xml }
]);

fs.writeFileSync(outPath, zipBuffer);
console.log(`Excel generado correctamente (${(zipBuffer.length / 1024).toFixed(1)} KB): ${outPath}`);
