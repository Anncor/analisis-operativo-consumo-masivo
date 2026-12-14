/**
 * Genera dashboard/index.html autocontenido con los 1,440 registros embebidos.
 * Paleta ejecutiva Midnight Ink + Teal (#14b8a6) & Warm Amber (#f59e0b)
 * Funciona 100% offline en Brave / Edge / Chrome (con modo claro automático al imprimir PDF).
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
    /* Paleta Midnight Ink + Teal & Amber */
    --bg-deep: #090d16;
    --bg-page: #0d1320;
    --bg-card: #131b2c;
    --bg-raised: #1a2438;
    --bg-hover: #212e47;
    --hairline: rgba(226, 232, 240, 0.08);
    --hairline-strong: rgba(226, 232, 240, 0.15);

    /* Tres roles de texto */
    --text-primary: #f1f5f9;
    --text-secondary: #94a3b8;
    --text-muted: #64748b;

    /* Acentos de telemetría (Teal principal + Amber para alertas/curva) */
    --accent: #14b8a6;
    --accent-bright: #2dd4bf;
    --accent-dim: rgba(20, 184, 166, 0.14);
    --amber: #f59e0b;
    --amber-soft: rgba(245, 158, 11, 0.16);
    --positive: #34d399;
    --negative: #f87171;
    --warning: #fbbf24;

    /* Grilla de 4px y radios anidados */
    --radius-sm: 6px;
    --radius-control: 8px;
    --radius-card: 12px;
    --radius-panel: 16px;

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

  /* Barra superior */
  .topbar {
    background-color: var(--bg-deep);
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
  .brand-wrap {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .brand-mark {
    width: 36px;
    height: 36px;
    border-radius: var(--radius-control);
    background-color: var(--accent-dim);
    border: 1px solid rgba(20, 184, 166, 0.28);
    display: grid;
    place-items: center;
    color: var(--accent-bright);
    flex-shrink: 0;
  }
  .brand-mark svg {
    width: 18px;
    height: 18px;
    stroke: currentColor;
    stroke-width: 1.75;
    fill: none;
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
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
    transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
  }
  .btn:hover {
    background-color: var(--bg-hover);
    border-color: rgba(226, 232, 240, 0.24);
  }
  .btn:active { transform: scale(0.98); }
  .btn:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 2px;
  }
  .btn-primary {
    background-color: var(--accent);
    border-color: var(--accent);
    color: #042f2e;
    font-weight: 600;
  }
  .btn-primary:hover {
    background-color: var(--accent-bright);
    border-color: var(--accent-bright);
  }
  .btn svg {
    width: 16px;
    height: 16px;
    stroke: currentColor;
    stroke-width: 1.5;
    fill: none;
    flex-shrink: 0;
  }

  /* Contenedor principal */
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
    background-color: var(--bg-hover);
    border-color: rgba(45, 212, 191, 0.35);
  }
  .filter-field select:focus-visible {
    outline: 2px solid var(--accent-bright);
    outline-offset: 2px;
  }

  /* Tarjetas KPI */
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
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 124px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
    transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
  }
  .kpi-card:hover {
    border-color: var(--hairline-strong);
  }
  .kpi-card.featured {
    border-color: rgba(20, 184, 166, 0.32);
    background-color: #132231;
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
    color: var(--accent-bright);
  }
  .kpi-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  /* Punto de estado */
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
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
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
    color: var(--accent-bright);
  }
  .panel-sub {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-secondary);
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
  .swatch-bar { width: 12px; height: 8px; border-radius: 2px; background-color: #14b8a6; opacity: 0.72; }
  .swatch-bar-accent { width: 12px; height: 8px; border-radius: 2px; background-color: #f59e0b; }
  .swatch-line { width: 16px; height: 2px; background-color: #f8fafc; }
  .swatch-target { width: 16px; height: 0; border-top: 1.5px dashed #34d399; }

  .chart-wrap {
    position: relative;
    width: 100%;
  }
  .chart-tooltip {
    position: absolute;
    pointer-events: none;
    background-color: var(--bg-deep);
    border: 1px solid var(--hairline-strong);
    color: var(--text-primary);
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

  /* Lista jerárquica de categorías */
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
    color: var(--text-secondary);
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
    background-color: #334155;
  }
  .cat-bar-fill.lead {
    background-color: var(--accent);
  }
  .cat-bar-fill.warn-bar {
    background-color: var(--amber);
  }

  /* Tablas */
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
    color: var(--text-secondary);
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
    outline: 2px solid var(--accent-bright);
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

  /* Bloque de hallazgos ejecutivos */
  .insights-panel {
    background-color: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-panel);
    padding: 24px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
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

  /* Modo limpio para impresión / Exportar PDF */
  @media print {
    :root {
      --bg-deep: #ffffff;
      --bg-page: #ffffff;
      --bg-card: #ffffff;
      --bg-raised: #f8fafc;
      --text-primary: #0f172a;
      --text-secondary: #475569;
      --text-muted: #64748b;
      --hairline: rgba(15, 23, 42, 0.12);
      --hairline-strong: rgba(15, 23, 42, 0.20);
      --accent-bright: #0f766e;
    }
    .topbar { position: static; }
    .actions, .filters-bar { display: none; }
    .panel, .kpi-card, .insights-panel { break-inside: avoid; box-shadow: none; }
  }
</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-inner">
    <div class="brand-wrap">
      <div class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 15l4-4 4 3 5-7"/></svg>
      </div>
      <div class="title-block">
        <h1>Dashboard Ejecutivo — Operaciones de Consumo Masivo (202x)</h1>
        <p>Análisis de producción, rentabilidad, merma y nivel de servicio logístico (OTIF)</p>
      </div>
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
  const sign = (v, unit = 'pp') => (v >= 0 ? '+' : '') + v.toFixed(1) + ' ' + unit + ' vs meta';

  const cards = [
    {
      label: 'Ingresos totales',
      val: fmtUSD(s.ing),
      meta: fmtInt(count) + ' registros',
      dot: 'ok',
      featured: true
    },
    {
      label: 'Margen bruto',
      val: fmtPct(s.marPct),
      meta: sign(s.marPct - 34.0),
      dot: s.marPct >= 34.0 ? 'ok' : 'warn'
    },
    {
      label: 'Cumplimiento de plan',
      val: fmtPct(s.cumplPct),
      meta: sign(s.cumplPct - 98.0),
      dot: s.cumplPct >= 98.0 ? 'ok' : 'warn'
    },
    {
      label: 'Tasa de merma',
      val: fmtPct(s.mermaPct),
      meta: sign(s.mermaPct - 2.5),
      dot: s.mermaPct <= 2.5 ? 'ok' : (s.mermaPct <= 3.0 ? 'warn' : 'alert')
    },
    {
      label: 'OTIF promedio',
      val: fmtPct(s.otif),
      meta: sign(s.otif - 90.0),
      dot: s.otif >= 90.0 ? 'ok' : (s.otif >= 85.0 ? 'warn' : 'alert')
    },
    {
      label: 'Disponibilidad de línea',
      val: fmtPct(s.disp),
      meta: sign(s.disp - 90.0),
      dot: s.disp >= 90.0 ? 'ok' : (s.disp >= 86.0 ? 'warn' : 'alert')
    }
  ];

  document.getElementById('kpiGrid').innerHTML = cards.map(c => \`
    <article class="kpi-card \${c.featured ? 'featured' : ''}">
      <div class="kpi-label">\${c.label}</div>
      <div class="kpi-value \${c.featured ? 'accent' : ''}">\${c.val}</div>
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
    container.innerHTML = '<p style="color:#94a3b8;padding:32px 0;">Sin datos para la combinación de filtros seleccionada</p>';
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

  const gridSteps = [0, 0.25, 0.5, 0.75, 1];
  const gridSvg = gridSteps.map(f => {
    const y = padT + chartH * (1 - f);
    const val = Math.round((maxIng * f) / 1000);
    return \`
      <line x1="\${padL}" y1="\${y.toFixed(1)}" x2="\${W - padR}" y2="\${y.toFixed(1)}" stroke="rgba(226,232,240,0.08)" stroke-width="1" />
      <text x="\${padL - 10}" y="\${(y + 4).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="11" fill="#64748b">$\${val}k</text>\`;
  }).join('');

  const otifTicks = [80, 85, 90, 95].map(v => {
    const y = yOtif(v);
    return \`<text x="\${W - padR + 8}" y="\${(y + 4).toFixed(1)}" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="11" fill="#64748b">\${v}%</text>\`;
  }).join('');

  const bars = items.map((d, idx) => {
    const x = padL + idx * step + (step - barW) / 2;
    const y = yIng(d.ing);
    const h = padT + chartH - y;
    const isHighlight = d.mermaPct > 2.8 || d.otif < 85.5;
    const fill = isHighlight ? '#f59e0b' : '#14b8a6';
    const op = isHighlight ? '0.92' : '0.68';
    return \`
      <g class="chart-col" data-idx="\${idx}" style="cursor:pointer;">
        <rect x="\${x.toFixed(1)}" y="\${y.toFixed(1)}" width="\${barW.toFixed(1)}" height="\${h.toFixed(1)}" rx="4" fill="\${fill}" opacity="\${op}" />
        <text x="\${(x + barW / 2).toFixed(1)}" y="\${H - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#94a3b8">\${d.mes}</text>
      </g>\`;
  }).join('');

  const pts = items.map((d, idx) => ({
    x: padL + idx * step + step / 2,
    y: yOtif(d.otif)
  }));
  const linePath = pts.map((p, i) => (i === 0 ? \`M \${p.x.toFixed(1)} \${p.y.toFixed(1)}\` : \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`)).join(' ');

  const dots = pts.map((p, idx) => \`
    <circle cx="\${p.x.toFixed(1)}" cy="\${p.y.toFixed(1)}" r="3.5" fill="#f8fafc" stroke="#0d1320" stroke-width="1.5" data-idx="\${idx}" class="chart-col" style="cursor:pointer;" />\`).join('');

  const metaY = yOtif(90).toFixed(1);

  container.innerHTML = \`
    <svg viewBox="0 0 \${W} \${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Gráfico mensual de ingresos y OTIF">
      \${gridSvg}
      \${otifTicks}
      <line x1="\${padL}" y1="\${metaY}" x2="\${W - padR}" y2="\${metaY}" stroke="#34d399" stroke-dasharray="4 4" stroke-width="1.25" />
      \${bars}
      <path d="\${linePath}" fill="none" stroke="#f8fafc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" />
      \${dots}
    </svg>\`;

  const tooltip = document.getElementById('chartTooltip');
  container.querySelectorAll('.chart-col').forEach(el => {
    el.addEventListener('mouseenter', () => {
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
    const barCls = idx === 0 ? 'lead' : (c.mermaPct > 3.0 ? 'warn-bar' : '');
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
        <div class="cat-bar-track"><div class="cat-bar-fill \${barCls}" style="width:\${share.toFixed(1)}%;"></div></div>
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
    document.getElementById('incidentTable').innerHTML = '<p style="color:#34d399;padding:16px 0;">Sin incidencias registradas en este segmento</p>';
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
console.log(`Dashboard HTML (Midnight Ink + Teal & Amber) generado (${(html.length / 1024).toFixed(1)} KB): ${outPath}`);
