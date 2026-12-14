/**
 * Genera dashboard/index.html autocontenido con los 1,440 registros embebidos.
 * Diseñado siguiendo los principios de heydamir/unslop (CC BY 4.0):
 *   - Grilla estricta de 4px, rampa neutral Graphite Light, un solo acento (#1d4ed8)
 *   - Tipografía IBM Plex Sans + IBM Plex Mono (pesos 400-600, tabular-nums, sentence case)
 *   - Jerarquía visual centrada en el gráfico principal (2/3 del ancho) y tablas limpias
 *   - Funciona 100% offline en Brave / Edge / Chrome.
 */

const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname, '..');
const csvPath = path.join(baseDir, 'data', 'operaciones_consumo_masivo.csv');
const outDir = path.join(baseDir, 'dashboard');
fs.mkdirSync(outDir, { recursive: true });

const rawCsv = fs.readFileSync(csvPath, 'utf8').replace(/^\uFEFF/, '');
const lines = rawCsv.trim().split(/\r?\n/);
const headers = lines[0].split(',');
const numericFields = new Set([
  'Mes_Num', 'Unidades_Planificadas', 'Unidades_Producidas', 'Unidades_Vendidas',
  'Unidades_Merma', 'Precio_Unitario_USD', 'Costo_Unitario_USD', 'Ingresos_USD',
  'Costo_Total_USD', 'Margen_USD', 'Tiempo_Entrega_Horas', 'OTIF_Pct', 'Disponibilidad_Linea_Pct'
]);

const records = lines.slice(1).map((line) => {
  const vals = line.split(',');
  const obj = {};
  headers.forEach((h, i) => {
    obj[h] = numericFields.has(h) ? Number(vals[i]) : vals[i];
  });
  return obj;
});

const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Dashboard Ejecutivo — Operaciones de Consumo Masivo (202x)</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    /* Rampa neutral Graphite Light (unslop tokens) */
    --bg-page: #fafafa;
    --bg-card: #ffffff;
    --bg-raised: #f4f4f5;
    --hairline: rgba(23, 23, 23, 0.08);
    --hairline-strong: rgba(23, 23, 23, 0.14);

    /* Tres roles de texto */
    --text-primary: #171717;
    --text-secondary: #525252;
    --text-muted: #737373;

    /* Un solo acento de telemetría + semánticos moderados */
    --accent: #1d4ed8;
    --accent-soft: rgba(29, 78, 216, 0.10);
    --positive: #16a34a;
    --negative: #dc2626;
    --warning: #b45309;

    /* Grilla de 4px y radios anidados */
    --radius-sm: 6px;
    --radius-control: 8px;
    --radius-card: 12px;
    --radius-panel: 16px;

    /* Sombra neutral sutil */
    --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.04);

    /* Curva y duraciones de movimiento */
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --t-fast: 150ms;
    --t-enter: 360ms;

    --font-sans: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Consolas, monospace;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: var(--font-sans);
    background-color: var(--bg-page);
    color: var(--text-primary);
    font-size: 14px;
    line-height: 20px;
    -webkit-font-smoothing: antialiased;
  }

  /* Barra superior silenciosa (64px) */
  .topbar {
    background-color: var(--bg-card);
    border-bottom: 1px solid var(--hairline);
    position: sticky;
    top: 0;
    z-index: 20;
  }
  .topbar-inner {
    max-width: 1440px;
    margin: 0 auto;
    padding: 16px 32px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }
  .title-block h1 {
    font-size: 20px;
    line-height: 28px;
    font-weight: 500;
    color: var(--text-primary);
    letter-spacing: -0.01em;
  }
  .title-block p {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-secondary);
    margin-top: 2px;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .btn {
    height: 36px;
    padding: 0 16px;
    border-radius: var(--radius-control);
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    border: 1px solid var(--hairline-strong);
    background-color: var(--bg-raised);
    color: var(--text-primary);
    transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
  }
  .btn:hover {
    background-color: #e4e4e7;
    border-color: rgba(23, 23, 23, 0.20);
  }
  .btn:active { transform: scale(0.98); }
  .btn:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
  .btn-primary {
    background-color: var(--text-primary);
    border-color: var(--text-primary);
    color: #ffffff;
  }
  .btn-primary:hover {
    background-color: #262626;
    border-color: #262626;
  }
  .btn svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    stroke-width: 1.5;
    fill: none;
    flex-shrink: 0;
  }

  /* Contenedor principal (proporciones reales de app hasta 1440px) */
  .main {
    max-width: 1440px;
    margin: 0 auto;
    padding: 24px 32px 48px;
    animation: fadeRise var(--t-enter) var(--ease) both;
  }
  @keyframes fadeRise {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Barra de filtros */
  .filters-bar {
    background-color: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-card);
    padding: 16px 20px;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
    box-shadow: var(--shadow-sm);
  }
  .filter-field label {
    display: block;
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    color: var(--text-secondary);
    margin-bottom: 8px;
  }
  .filter-field select {
    width: 100%;
    height: 36px;
    padding: 0 12px;
    border-radius: var(--radius-control);
    border: 1px solid var(--hairline-strong);
    background-color: var(--bg-raised);
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 400;
    cursor: pointer;
    transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
  }
  .filter-field select:hover {
    background-color: #ededef;
  }
  .filter-field select:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  /* Tarjetas KPI: solo número, etiqueta y referencia */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }
  .kpi-card {
    background-color: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-card);
    padding: 20px;
    box-shadow: var(--shadow-sm);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 124px;
  }
  .kpi-label {
    font-size: 13px;
    line-height: 16px;
    font-weight: 400;
    color: var(--text-secondary);
  }
  .kpi-value {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 26px;
    line-height: 32px;
    font-weight: 500;
    color: var(--text-primary);
    margin: 12px 0 8px;
  }
  .kpi-value.accent {
    color: var(--accent);
  }
  .kpi-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  /* Detalle firma: punto de estado de telemetría (6px) */
  .status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    display: inline-block;
    flex-shrink: 0;
    background-color: var(--text-muted);
  }
  .status-dot.ok { background-color: var(--positive); }
  .status-dot.warn { background-color: var(--warning); }
  .status-dot.alert { background-color: var(--negative); }

  /* Sección de gráficos: jerarquía 2fr / 1fr */
  .primary-row {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    gap: 16px;
    margin-bottom: 24px;
  }
  .secondary-row {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    gap: 16px;
    margin-bottom: 24px;
  }

  .panel {
    background-color: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-panel);
    padding: 24px;
    box-shadow: var(--shadow-sm);
  }
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    margin-bottom: 4px;
  }
  .panel-title {
    font-size: 15px;
    line-height: 22px;
    font-weight: 500;
    color: var(--text-primary);
  }
  .panel-count {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
  }
  .panel-sub {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-muted);
    margin-bottom: 20px;
  }

  /* Leyenda del gráfico principal */
  .chart-legend {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
    margin-bottom: 12px;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-secondary);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .swatch-bar { width: 12px; height: 8px; border-radius: 2px; background-color: #d4d4d8; }
  .swatch-bar-accent { width: 12px; height: 8px; border-radius: 2px; background-color: var(--accent); }
  .swatch-line { width: 16px; height: 2px; background-color: var(--text-primary); }
  .swatch-target { width: 16px; height: 0; border-top: 1.5px dashed var(--positive); }

  .chart-wrap {
    position: relative;
    width: 100%;
  }
  .chart-tooltip {
    position: absolute;
    pointer-events: none;
    background-color: var(--text-primary);
    color: #ffffff;
    padding: 8px 12px;
    border-radius: var(--radius-control);
    font-size: 12px;
    line-height: 16px;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    opacity: 0;
    transform: translateY(4px);
    transition: opacity var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
    z-index: 10;
    white-space: nowrap;
  }
  .chart-tooltip.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Lista jerárquica de categorías (barras delgadas en escala neutral) */
  .cat-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .cat-row-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 8px;
    margin-bottom: 4px;
  }
  .cat-name {
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    color: var(--text-primary);
  }
  .cat-amount {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 13px;
    line-height: 20px;
    color: var(--text-primary);
  }
  .cat-meta {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
    margin-bottom: 8px;
  }
  .cat-bar-track {
    width: 100%;
    height: 6px;
    border-radius: 4px;
    background-color: var(--bg-raised);
    overflow: hidden;
  }
  .cat-bar-fill {
    height: 100%;
    border-radius: 4px;
    background-color: #a1a1aa;
  }
  .cat-bar-fill.lead {
    background-color: var(--accent);
  }

  /* Tablas limpias con estados claros */
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
    line-height: 20px;
  }
  th {
    text-align: left;
    padding: 8px 12px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    color: var(--text-muted);
    border-bottom: 1px solid var(--hairline-strong);
  }
  td {
    height: 40px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--hairline);
    color: var(--text-primary);
  }
  tbody tr {
    transition: background-color var(--t-fast) var(--ease);
  }
  tbody tr:hover {
    background-color: var(--bg-raised);
  }
  tbody tr:focus-within {
    outline: 2px solid var(--accent);
    outline-offset: -2px;
  }
  tbody tr:last-child td {
    border-bottom: none;
  }
  .num {
    text-align: right;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }
  .cell-status {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
  }
  .val-alert { color: var(--negative); font-weight: 500; }
  .val-warn { color: var(--warning); font-weight: 500; }
  .val-ok { color: var(--positive); }

  /* Bloque de hallazgos ejecutivos */
  .insights-panel {
    background-color: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-panel);
    padding: 24px;
    box-shadow: var(--shadow-sm);
  }
  .insights-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;
  }
  .insight-item {
    background-color: var(--bg-raised);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-card);
    padding: 16px;
  }
  .insight-head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    line-height: 20px;
    font-weight: 500;
    color: var(--text-primary);
    margin-bottom: 8px;
  }
  .insight-body {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-secondary);
  }
  .insight-body strong {
    font-weight: 500;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  /* Banner inferior */
  footer {
    max-width: 1440px;
    margin: 0 auto;
    padding: 20px 32px 32px;
    border-top: 1px solid var(--hairline);
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
  }

  /* Responsivo */
  @media (max-width: 1200px) {
    .kpi-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .primary-row, .secondary-row { grid-template-columns: 1fr; }
  }
  @media (max-width: 820px) {
    .topbar-inner, .main, footer { padding-left: 16px; padding-right: 16px; }
    .filters-bar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .insights-grid { grid-template-columns: 1fr; }
  }
  @media print {
    .topbar { position: static; }
    .actions, .filters-bar { display: none; }
    body { background: #ffffff; }
    .panel, .kpi-card, .insights-panel { box-shadow: none; break-inside: avoid; }
  }
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <div class="title-block">
      <h1>Dashboard Ejecutivo — Operaciones de Consumo Masivo (202x)</h1>
      <p>Análisis de producción, rentabilidad, merma y nivel de servicio logístico (OTIF)</p>
    </div>
    <div class="actions">
      <button class="btn" id="btnReset" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        <span>Restablecer</span>
      </button>
      <button class="btn btn-primary" type="button" onclick="window.print()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
        <span>Exportar PDF</span>
      </button>
    </div>
  </div>
</header>

<main class="main">
  <section class="filters-bar" aria-label="Filtros operativos">
    <div class="filter-field">
      <label for="fTrimestre">Trimestre</label>
      <select id="fTrimestre"><option value="ALL">Todos los trimestres</option></select>
    </div>
    <div class="filter-field">
      <label for="fRegion">Región</label>
      <select id="fRegion"><option value="ALL">Todas las regiones</option></select>
    </div>
    <div class="filter-field">
      <label for="fPlanta">Planta</label>
      <select id="fPlanta"><option value="ALL">Todas las plantas</option></select>
    </div>
    <div class="filter-field">
      <label for="fCategoria">Categoría</label>
      <select id="fCategoria"><option value="ALL">Todas las categorías</option></select>
    </div>
    <div class="filter-field">
      <label for="fCanal">Canal de venta</label>
      <select id="fCanal"><option value="ALL">Todos los canales</option></select>
    </div>
  </section>

  <section class="kpi-grid" id="kpiGrid" aria-label="Indicadores clave"></section>

  <section class="primary-row">
    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Evolución mensual de ingresos y nivel de servicio (OTIF)</h2>
        <span class="panel-count" id="recordCount"></span>
      </div>
      <p class="panel-sub">Ingresos mensuales comparados frente a la curva de entregas completas a tiempo</p>
      <div class="chart-legend">
        <span class="legend-item"><span class="swatch-bar"></span>Ingresos mensuales</span>
        <span class="legend-item"><span class="swatch-bar-accent"></span>Meses con alerta de merma o pico</span>
        <span class="legend-item"><span class="swatch-line"></span>OTIF (%)</span>
        <span class="legend-item"><span class="swatch-target"></span>Meta OTIF (90.0%)</span>
      </div>
      <div class="chart-wrap">
        <div id="monthlyChart"></div>
        <div class="chart-tooltip" id="chartTooltip" role="status" aria-live="polite"></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Participación por categoría</h2>
      </div>
      <p class="panel-sub">Ingresos, margen bruto y tasa de merma por línea</p>
      <div class="cat-list" id="categoryBars"></div>
    </div>
  </section>

  <section class="secondary-row">
    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Desempeño por planta</h2>
      </div>
      <p class="panel-sub">Comparativa de cumplimiento, merma, disponibilidad y servicio</p>
      <div id="plantTable"></div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <h2 class="panel-title">Incidencias operativas</h2>
      </div>
      <p class="panel-sub">Eventos registrados con impacto en merma, línea o despacho</p>
      <div id="incidentTable"></div>
    </div>
  </section>

  <section class="insights-panel" id="dynamicInsights" aria-label="Hallazgos ejecutivos"></section>
</main>

<footer>
  <span>Proyecto de Portafolio | Datos simulados realistas de consumo masivo (1,440 registros) · Compatible con Excel, SQL, Python/Notebook y Power BI</span>
  <span>Refinado con principios unslop (@heydamir, CC BY 4.0)</span>
</footer>

<script>
const RAW_DATA = ${JSON.stringify(records)};

const fmtUSD = (v) => '$' + Math.round(v).toLocaleString('en-US');
const fmtPct = (v) => v.toFixed(1) + '%';
const fmtInt = (v) => Math.round(v).toLocaleString('en-US');

const unique = (arr, key) => [...new Set(arr.map(r => r[key]))];
function populateSelect(id, values) {
  const sel = document.getElementById(id);
  values.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v;
    opt.textContent = v;
    sel.appendChild(opt);
  });
}

populateSelect('fTrimestre', ['Q1', 'Q2', 'Q3', 'Q4']);
populateSelect('fRegion', unique(RAW_DATA, 'Region'));
populateSelect('fPlanta', unique(RAW_DATA, 'Planta'));
populateSelect('fCategoria', unique(RAW_DATA, 'Categoria'));
populateSelect('fCanal', unique(RAW_DATA, 'Canal_Venta'));

function getFiltered() {
  const t = document.getElementById('fTrimestre').value;
  const r = document.getElementById('fRegion').value;
  const p = document.getElementById('fPlanta').value;
  const c = document.getElementById('fCategoria').value;
  const ch = document.getElementById('fCanal').value;
  return RAW_DATA.filter(d =>
    (t === 'ALL' || d.Trimestre === t) &&
    (r === 'ALL' || d.Region === r) &&
    (p === 'ALL' || d.Planta === p) &&
    (c === 'ALL' || d.Categoria === c) &&
    (ch === 'ALL' || d.Canal_Venta === ch)
  );
}

function summarize(rows) {
  const ing = rows.reduce((s, r) => s + r.Ingresos_USD, 0);
  const mar = rows.reduce((s, r) => s + r.Margen_USD, 0);
  const plan = rows.reduce((s, r) => s + r.Unidades_Planificadas, 0);
  const prod = rows.reduce((s, r) => s + r.Unidades_Producidas, 0);
  const merma = rows.reduce((s, r) => s + r.Unidades_Merma, 0);
  const otif = rows.length ? rows.reduce((s, r) => s + r.OTIF_Pct, 0) / rows.length : 0;
  const disp = rows.length ? rows.reduce((s, r) => s + r.Disponibilidad_Linea_Pct, 0) / rows.length : 0;
  const tiempo = rows.length ? rows.reduce((s, r) => s + r.Tiempo_Entrega_Horas, 0) / rows.length : 0;
  return {
    ing, mar,
    marPct: ing ? (mar / ing) * 100 : 0,
    cumplPct: plan ? (prod / plan) * 100 : 0,
    mermaPct: prod ? (merma / prod) * 100 : 0,
    mermaUnid: merma,
    otif, disp, tiempo
  };
}

function groupBy(rows, key) {
  const m = new Map();
  rows.forEach(r => {
    if (!m.has(r[key])) m.set(r[key], []);
    m.get(r[key]).push(r);
  });
  return [...m.entries()].map(([k, list]) => ({ key: k, count: list.length, ...summarize(list) }));
}

function renderKPIs(s, count) {
  const diffMargen = (s.marPct - 34.0);
  const diffCumpl = (s.cumplPct - 98.0);
  const diffMerma = (s.mermaPct - 2.5);
  const diffOtif = (s.otif - 90.0);
  const diffDisp = (s.disp - 90.0);

  const sign = (v, unit = 'pp') => (v >= 0 ? '+' : '') + v.toFixed(1) + ' ' + unit + ' vs meta';

  const cards = [
    {
      label: 'Ingresos totales',
      val: fmtUSD(s.ing),
      meta: fmtInt(count) + ' registros',
      dot: 'ok',
      accent: true
    },
    {
      label: 'Margen bruto',
      val: fmtPct(s.marPct),
      meta: sign(diffMargen),
      dot: s.marPct >= 34.0 ? 'ok' : 'warn'
    },
    {
      label: 'Cumplimiento de plan',
      val: fmtPct(s.cumplPct),
      meta: sign(diffCumpl),
      dot: s.cumplPct >= 98.0 ? 'ok' : 'warn'
    },
    {
      label: 'Tasa de merma',
      val: fmtPct(s.mermaPct),
      meta: sign(diffMerma),
      dot: s.mermaPct <= 2.5 ? 'ok' : (s.mermaPct <= 3.0 ? 'warn' : 'alert')
    },
    {
      label: 'OTIF promedio',
      val: fmtPct(s.otif),
      meta: sign(diffOtif),
      dot: s.otif >= 90.0 ? 'ok' : (s.otif >= 85.0 ? 'warn' : 'alert')
    },
    {
      label: 'Disponibilidad de línea',
      val: fmtPct(s.disp),
      meta: sign(diffDisp),
      dot: s.disp >= 90.0 ? 'ok' : (s.disp >= 86.0 ? 'warn' : 'alert')
    }
  ];

  document.getElementById('kpiGrid').innerHTML = cards.map(c => \`
    <article class="kpi-card">
      <div class="kpi-label">\${c.label}</div>
      <div class="kpi-value \${c.accent ? 'accent' : ''}">\${c.val}</div>
      <div class="kpi-meta">
        <span class="status-dot \${c.dot}"></span>
        <span>\${c.meta}</span>
      </div>
    </article>\`).join('');
}

function renderMonthlyChart(rows) {
  const monthsOrder = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  const grouped = new Map(groupBy(rows, 'Mes').map(g => [g.key, g]));
  const items = monthsOrder.filter(m => grouped.has(m)).map(m => ({ mes: m.slice(0, 3), ...grouped.get(m) }));
  const container = document.getElementById('monthlyChart');
  if (!items.length) {
    container.innerHTML = '<p style="color:#737373;padding:32px 0;">Sin datos para la combinación de filtros seleccionada</p>';
    return;
  }

  const W = 780, H = 300, padL = 56, padR = 48, padT = 20, padB = 36;
  const chartW = W - padL - padR, chartH = H - padT - padB;
  const maxIng = Math.max(...items.map(i => i.ing)) * 1.12;
  const minOtif = 78, maxOtif = 96;
  const step = chartW / items.length;
  const barW = Math.min(34, step * 0.54);

  const yIng = v => padT + chartH - (v / maxIng) * chartH;
  const yOtif = v => padT + chartH - ((Math.max(minOtif, Math.min(maxOtif, v)) - minOtif) / (maxOtif - minOtif)) * chartH;

  // Líneas de grilla horizontal silenciosas
  const gridSteps = [0, 0.25, 0.5, 0.75, 1];
  const gridSvg = gridSteps.map(f => {
    const y = padT + chartH * (1 - f);
    const val = Math.round((maxIng * f) / 1000);
    return \`
      <line x1="\${padL}" y1="\${y.toFixed(1)}" x2="\${W - padR}" y2="\${y.toFixed(1)}" stroke="rgba(23,23,23,0.07)" stroke-width="1" />
      <text x="\${padL - 10}" y="\${(y + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#737373">$\${val}k</text>\`;
  }).join('');

  // Etiquetas eje derecho OTIF
  const otifTicks = [80, 85, 90, 95].map(v => {
    const y = yOtif(v);
    return \`<text x="\${W - padR + 8}" y="\${(y + 4).toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="11" fill="#737373">\${v}%</text>\`;
  }).join('');

  const bars = items.map((d, idx) => {
    const x = padL + idx * step + (step - barW) / 2;
    const y = yIng(d.ing);
    const h = padT + chartH - y;
    const isHighlight = d.mermaPct > 2.8 || d.otif < 85.5;
    const fill = isHighlight ? '#1d4ed8' : '#d4d4d8';
    return \`
      <g class="chart-col" data-idx="\${idx}" style="cursor:pointer;">
        <rect x="\${x.toFixed(1)}" y="\${y.toFixed(1)}" width="\${barW.toFixed(1)}" height="\${h.toFixed(1)}" rx="4" fill="\${fill}" />
        <text x="\${(x + barW / 2).toFixed(1)}" y="\${H - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#525252">\${d.mes}</text>
      </g>\`;
  }).join('');

  // Curva suave OTIF
  const pts = items.map((d, idx) => ({
    x: padL + idx * step + step / 2,
    y: yOtif(d.otif)
  }));
  const linePath = pts.map((p, i) => (i === 0 ? \`M \${p.x.toFixed(1)} \${p.y.toFixed(1)}\` : \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`)).join(' ');

  const dots = pts.map((p, idx) => \`
    <circle cx="\${p.x.toFixed(1)}" cy="\${p.y.toFixed(1)}" r="3.5" fill="#171717" stroke="#ffffff" stroke-width="1.5" data-idx="\${idx}" class="chart-col" style="cursor:pointer;" />\`).join('');

  const metaY = yOtif(90).toFixed(1);

  container.innerHTML = \`
    <svg viewBox="0 0 \${W} \${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Gráfico mensual de ingresos y OTIF">
      \${gridSvg}
      \${otifTicks}
      <line x1="\${padL}" y1="\${metaY}" x2="\${W - padR}" y2="\${metaY}" stroke="#16a34a" stroke-dasharray="4 4" stroke-width="1.25" />
      \${bars}
      <path d="\${linePath}" fill="none" stroke="#171717" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      \${dots}
    </svg>\`;

  const tooltip = document.getElementById('chartTooltip');
  container.querySelectorAll('.chart-col').forEach(el => {
    el.addEventListener('mouseenter', (e) => {
      const d = items[Number(el.getAttribute('data-idx'))];
      tooltip.innerHTML = \`\${d.key} · \${fmtUSD(d.ing)} · OTIF \${fmtPct(d.otif)} · Merma \${fmtPct(d.mermaPct)}\`;
      tooltip.classList.add('visible');
    });
    el.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const left = Math.min(rect.width - 260, Math.max(8, e.clientX - rect.left + 12));
      const top = Math.max(4, e.clientY - rect.top - 40);
      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
    });
    el.addEventListener('mouseleave', () => tooltip.classList.remove('visible'));
  });
}

function renderCategories(rows) {
  const cats = groupBy(rows, 'Categoria').sort((a, b) => b.ing - a.ing);
  const totalIng = cats.reduce((s, c) => s + c.ing, 0) || 1;
  document.getElementById('categoryBars').innerHTML = cats.map((c, idx) => {
    const share = (c.ing / totalIng) * 100;
    const dot = c.mermaPct > 3.0 ? 'alert' : (c.mermaPct > 2.5 ? 'warn' : 'ok');
    return \`
      <div class="cat-row">
        <div class="cat-row-top">
          <span class="cat-name">\${c.key}</span>
          <span class="cat-amount">\${fmtUSD(c.ing)}</span>
        </div>
        <div class="cat-meta">
          <span>\${share.toFixed(1)}% participación · Margen \${fmtPct(c.marPct)}</span>
          <span style="display:inline-flex;align-items:center;gap:6px;"><span class="status-dot \${dot}"></span>Merma \${fmtPct(c.mermaPct)}</span>
        </div>
        <div class="cat-bar-track"><div class="cat-bar-fill \${idx === 0 ? 'lead' : ''}" style="width:\${share.toFixed(1)}%;"></div></div>
      </div>\`;
  }).join('');
}

function renderPlants(rows) {
  const plants = groupBy(rows, 'Planta').sort((a, b) => b.mermaPct - a.mermaPct);
  document.getElementById('plantTable').innerHTML = \`
    <table>
      <thead>
        <tr>
          <th>Planta</th>
          <th class="num">Ingresos</th>
          <th class="num">Cumpl.</th>
          <th class="num">Merma</th>
          <th class="num">Disp.</th>
          <th class="num">OTIF</th>
        </tr>
      </thead>
      <tbody>
        \${plants.map(p => {
          const mermaCls = p.mermaPct > 3.0 ? 'alert' : (p.mermaPct > 2.6 ? 'warn' : 'ok');
          const txtCls = p.mermaPct > 3.0 ? 'val-alert' : (p.mermaPct > 2.6 ? 'val-warn' : '');
          return \`
            <tr tabindex="0">
              <td>\${p.key}</td>
              <td class="num">\${fmtUSD(p.ing)}</td>
              <td class="num">\${fmtPct(p.cumplPct)}</td>
              <td class="num"><span class="cell-status \${txtCls}"><span class="status-dot \${mermaCls}"></span>\${fmtPct(p.mermaPct)}</span></td>
              <td class="num">\${fmtPct(p.disp)}</td>
              <td class="num">\${fmtPct(p.otif)}</td>
            </tr>\`;
        }).join('')}
      </tbody>
    </table>\`;
}

function renderIncidents(rows) {
  const inc = groupBy(rows.filter(r => r.Incidencia_Operativa !== 'Sin incidencia'), 'Incidencia_Operativa')
    .sort((a, b) => b.count - a.count);
  if (!inc.length) {
    document.getElementById('incidentTable').innerHTML = '<p style="color:#16a34a;padding:16px 0;">Sin incidencias registradas en este segmento</p>';
    return;
  }
  document.getElementById('incidentTable').innerHTML = \`
    <table>
      <thead>
        <tr>
          <th>Tipo de incidencia</th>
          <th class="num">Eventos</th>
          <th class="num">Merma</th>
          <th class="num">OTIF</th>
        </tr>
      </thead>
      <tbody>
        \${inc.map(i => {
          const dot = i.mermaPct > 4.0 ? 'alert' : 'warn';
          const cls = i.mermaPct > 4.0 ? 'val-alert' : 'val-warn';
          return \`
            <tr tabindex="0">
              <td>\${i.key}</td>
              <td class="num">\${fmtInt(i.count)}</td>
              <td class="num"><span class="cell-status \${cls}"><span class="status-dot \${dot}"></span>\${fmtPct(i.mermaPct)}</span></td>
              <td class="num">\${fmtPct(i.otif)}</td>
            </tr>\`;
        }).join('')}
      </tbody>
    </table>\`;
}

function renderInsights(rows, s) {
  const plants = groupBy(rows, 'Planta').sort((a, b) => b.mermaPct - a.mermaPct);
  const regs = groupBy(rows, 'Region').sort((a, b) => a.otif - b.otif);
  const cats = groupBy(rows, 'Categoria').sort((a, b) => b.marPct - a.marPct);
  const worstPlant = plants[0];
  const worstReg = regs[0];
  const topCat = cats[0];

  document.getElementById('dynamicInsights').innerHTML = \`
    <div class="panel-header">
      <h2 class="panel-title">Síntesis operativa del segmento activo</h2>
      <span class="panel-count">Entrega prom. \${s.tiempo.toFixed(1)} h</span>
    </div>
    <p class="panel-sub">Lectura automática de desviaciones prioritarias según los filtros seleccionados</p>
    <div class="insights-grid">
      \${worstPlant ? \`
        <div class="insight-item">
          <div class="insight-head"><span class="status-dot \${worstPlant.mermaPct > 3 ? 'alert' : 'warn'}"></span>Foco productivo prioritario</div>
          <p class="insight-body">\${worstPlant.key} registra la mayor tasa de merma (<strong>\${fmtPct(worstPlant.mermaPct)}</strong>) y disponibilidad de línea de <strong>\${fmtPct(worstPlant.disp)}</strong>.</p>
        </div>\` : ''}
      \${worstReg ? \`
        <div class="insight-item">
          <div class="insight-head"><span class="status-dot \${worstReg.otif < 85 ? 'alert' : 'warn'}"></span>Brecha de servicio logístico</div>
          <p class="insight-body">\${worstReg.key} presenta el menor OTIF (<strong>\${fmtPct(worstReg.otif)}</strong>) con tiempo de entrega promedio de <strong>\${worstReg.tiempo.toFixed(1)} h</strong>.</p>
        </div>\` : ''}
      \${topCat ? \`
        <div class="insight-item">
          <div class="insight-head"><span class="status-dot ok"></span>Palanca de rentabilidad</div>
          <p class="insight-body">\${topCat.key} lidera el margen bruto con <strong>\${fmtPct(topCat.marPct)}</strong>; reducir su merma actual (<strong>\${fmtPct(topCat.mermaPct)}</strong>) mejora directamente el resultado neto.</p>
        </div>\` : ''}
    </div>\`;
}

function update() {
  const rows = getFiltered();
  const s = summarize(rows);
  document.getElementById('recordCount').textContent = fmtInt(rows.length) + ' / ' + fmtInt(RAW_DATA.length) + ' registros';
  renderKPIs(s, rows.length);
  renderMonthlyChart(rows);
  renderCategories(rows);
  renderPlants(rows);
  renderIncidents(rows);
  renderInsights(rows, s);
}

['fTrimestre', 'fRegion', 'fPlanta', 'fCategoria', 'fCanal'].forEach(id => {
  document.getElementById(id).addEventListener('change', update);
});
document.getElementById('btnReset').addEventListener('click', () => {
  ['fTrimestre', 'fRegion', 'fPlanta', 'fCategoria', 'fCanal'].forEach(id => document.getElementById(id).value = 'ALL');
  update();
});

update();
</script>
</body>
</html>`;

const outPath = path.join(outDir, 'index.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log(`Dashboard HTML (unslop) generado (${(html.length / 1024).toFixed(1)} KB): ${outPath}`);
