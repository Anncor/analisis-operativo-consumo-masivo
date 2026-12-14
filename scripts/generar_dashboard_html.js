/**
 * Genera dashboard/index.html autocontenido con los 1,440 registros embebidos.
 * Paleta clara luminosa con acentos variados y armónicos (Cobalt, Emerald, Indigo, Teal, Amber, Coral).
 * Funciona 100% offline en Brave / Edge / Chrome.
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
    /* Superficies claras y luminosas */
    --bg-page: #f4f7fb;
    --bg-card: #ffffff;
    --bg-raised: #f8fafc;
    --bg-hover: #f1f5f9;
    --border: #e2e8f0;
    --border-strong: #cbd5e1;

    /* Roles de texto */
    --text-primary: #0f172a;
    --text-secondary: #475569;
    --text-muted: #64748b;

    /* Paleta variada armónica */
    --cobalt: #2563eb;
    --cobalt-soft: #eff6ff;
    --emerald: #059669;
    --emerald-soft: #ecfdf5;
    --indigo: #4f46e5;
    --indigo-soft: #eef2ff;
    --teal: #0d9488;
    --teal-soft: #f0fdfa;
    --cyan: #0891b2;
    --cyan-soft: #ecfeff;
    --amber: #d97706;
    --amber-soft: #fffbeb;
    --orange: #ea580c;
    --coral: #e11d48;
    --coral-soft: #fff1f2;
    --violet: #7c3aed;

    /* Radios y sombras suaves */
    --radius-sm: 6px;
    --radius-control: 8px;
    --radius-card: 12px;
    --radius-panel: 16px;
    --shadow-card: 0 1px 3px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.03);

    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --t-fast: 150ms;
    --t-enter: 340ms;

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

  /* Barra superior clara con franja superior fina */
  .topbar {
    background-color: var(--bg-card);
    border-bottom: 1px solid var(--border);
    border-top: 3px solid var(--cobalt);
    position: sticky;
    top: 0;
    z-index: 20;
    box-shadow: 0 1px 4px rgba(15, 23, 42, 0.04);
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
    width: 38px;
    height: 38px;
    border-radius: 10px;
    background-color: var(--cobalt-soft);
    border: 1px solid #bfdbfe;
    display: grid;
    place-items: center;
    color: var(--cobalt);
    flex-shrink: 0;
  }
  .brand-mark svg {
    width: 20px;
    height: 20px;
    stroke: currentColor;
    stroke-width: 1.75;
    fill: none;
  }
  .title-block h1 {
    font-size: 20px;
    line-height: 28px;
    font-weight: 600;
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
    border: 1px solid var(--border-strong);
    background-color: var(--bg-card);
    color: var(--text-primary);
    transition: background-color var(--t-fast) var(--ease), border-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
  }
  .btn:hover {
    background-color: var(--bg-hover);
    border-color: #94a3b8;
  }
  .btn:active { transform: scale(0.98); }
  .btn:focus-visible {
    outline: 2px solid var(--cobalt);
    outline-offset: 2px;
  }
  .btn-primary {
    background-color: var(--cobalt);
    border-color: var(--cobalt);
    color: #ffffff;
  }
  .btn-primary:hover {
    background-color: #1d4ed8;
    border-color: #1d4ed8;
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
    border: 1px solid var(--border);
    border-radius: var(--radius-card);
    padding: 16px 20px;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
    box-shadow: var(--shadow-card);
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
    border: 1px solid var(--border-strong);
    background-color: var(--bg-raised);
    color: var(--text-primary);
    font-family: var(--font-sans);
    font-size: 13px;
    cursor: pointer;
    transition: border-color var(--t-fast) var(--ease), background-color var(--t-fast) var(--ease);
  }
  .filter-field select:hover {
    background-color: #ffffff;
    border-color: var(--cobalt);
  }
  .filter-field select:focus-visible {
    outline: 2px solid var(--cobalt);
    outline-offset: 2px;
  }

  /* Tarjetas KPI con paleta variada clara */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 24px;
  }
  .kpi-card {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    border-top: 3px solid var(--kpi-accent, var(--cobalt));
    border-radius: var(--radius-card);
    padding: 18px 20px 20px;
    box-shadow: var(--shadow-card);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 132px;
    transition: border-color var(--t-fast) var(--ease), transform var(--t-fast) var(--ease);
  }
  .kpi-card:hover {
    border-color: var(--border-strong);
    border-top-color: var(--kpi-accent, var(--cobalt));
  }
  .kpi-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .kpi-label {
    font-size: 13px;
    line-height: 16px;
    font-weight: 500;
    color: var(--text-secondary);
  }
  .kpi-icon {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background-color: var(--kpi-soft, var(--cobalt-soft));
    color: var(--kpi-accent, var(--cobalt));
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .kpi-icon svg {
    width: 15px;
    height: 15px;
    stroke: currentColor;
    stroke-width: 1.75;
    fill: none;
  }
  .kpi-value {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 25px;
    line-height: 32px;
    font-weight: 500;
    color: var(--text-primary);
    margin: 10px 0 8px;
  }
  .kpi-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 12px;
    line-height: 16px;
    color: var(--text-secondary);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    display: inline-block;
    flex-shrink: 0;
    background-color: var(--text-muted);
  }
  .status-dot.ok { background-color: var(--emerald); }
  .status-dot.warn { background-color: var(--amber); }
  .status-dot.alert { background-color: var(--coral); }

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
    border: 1px solid var(--border);
    border-radius: var(--radius-panel);
    padding: 24px;
    box-shadow: var(--shadow-card);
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
    font-weight: 600;
    color: var(--text-primary);
  }
  .panel-count {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 12px;
    line-height: 16px;
    color: var(--cobalt);
    background-color: var(--cobalt-soft);
    padding: 2px 8px;
    border-radius: var(--radius-sm);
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
  .swatch-bar { width: 12px; height: 8px; border-radius: 2px; background-color: #3b82f6; }
  .swatch-bar-accent { width: 12px; height: 8px; border-radius: 2px; background-color: #f97316; }
  .swatch-line { width: 16px; height: 2px; background-color: #4f46e5; }
  .swatch-target { width: 16px; height: 0; border-top: 1.5px dashed #059669; }

  .chart-wrap {
    position: relative;
    width: 100%;
  }
  .chart-tooltip {
    position: absolute;
    pointer-events: none;
    background-color: #0f172a;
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
    box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
  }
  .chart-tooltip.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Lista de categorías con colores variados por línea */
  .cat-list {
    display: flex;
    flex-direction: column;
    gap: 18px;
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
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .cat-swatch {
    width: 8px;
    height: 8px;
    border-radius: 3px;
    display: inline-block;
    flex-shrink: 0;
  }
  .cat-amount {
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
    font-size: 13px;
    line-height: 20px;
    font-weight: 500;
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
    height: 8px;
    border-radius: 4px;
    background-color: #eef2f7;
    overflow: hidden;
  }
  .cat-bar-fill {
    height: 100%;
    border-radius: 4px;
  }

  /* Tablas claras */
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
    background-color: var(--bg-raised);
    border-bottom: 1px solid var(--border-strong);
  }
  th:first-child { border-top-left-radius: var(--radius-control); }
  th:last-child { border-top-right-radius: var(--radius-control); }
  td {
    height: 40px;
    padding: 8px 12px;
    border-bottom: 1px solid var(--border);
    color: var(--text-primary);
  }
  tbody tr {
    transition: background-color var(--t-fast) var(--ease);
  }
  tbody tr:hover {
    background-color: #f8fafc;
  }
  tbody tr:focus-within {
    outline: 2px solid var(--cobalt);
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
  .tag {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 2px 8px;
    border-radius: var(--radius-sm);
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
  }
  .tag.ok { background-color: var(--emerald-soft); color: #047857; }
  .tag.warn { background-color: var(--amber-soft); color: #b45309; }
  .tag.alert { background-color: var(--coral-soft); color: #be123c; }

  /* Bloque de hallazgos ejecutivos con acentos diferenciados */
  .insights-panel {
    background-color: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-panel);
    padding: 24px;
    box-shadow: var(--shadow-card);
  }
  .insights-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-top: 16px;
  }
  .insight-item {
    border: 1px solid var(--border);
    border-left: 4px solid var(--item-accent, var(--cobalt));
    background-color: var(--item-bg, var(--bg-raised));
    border-radius: var(--radius-card);
    padding: 16px;
  }
  .insight-head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    line-height: 20px;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 6px;
  }
  .insight-body {
    font-size: 13px;
    line-height: 20px;
    color: var(--text-secondary);
  }
  .insight-body strong {
    font-weight: 600;
    color: var(--text-primary);
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }

  /* Banner inferior */
  footer {
    max-width: 1440px;
    margin: 0 auto;
    padding: 20px 32px 32px;
    border-top: 1px solid var(--border);
    font-size: 12px;
    line-height: 16px;
    color: var(--text-muted);
  }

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
    .topbar { position: static; box-shadow: none; }
    .actions, .filters-bar { display: none; }
    body { background: #ffffff; }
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
      accent: '#2563eb',
      soft: '#eff6ff',
      icon: '<path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'
    },
    {
      label: 'Margen bruto',
      val: fmtPct(s.marPct),
      meta: sign(s.marPct - 34.0),
      dot: s.marPct >= 34.0 ? 'ok' : 'warn',
      accent: '#059669',
      soft: '#ecfdf5',
      icon: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>'
    },
    {
      label: 'Cumplimiento plan',
      val: fmtPct(s.cumplPct),
      meta: sign(s.cumplPct - 98.0),
      dot: s.cumplPct >= 98.0 ? 'ok' : 'warn',
      accent: '#4f46e5',
      soft: '#eef2ff',
      icon: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/>'
    },
    {
      label: 'Tasa de merma',
      val: fmtPct(s.mermaPct),
      meta: sign(s.mermaPct - 2.5),
      dot: s.mermaPct <= 2.5 ? 'ok' : (s.mermaPct <= 3.0 ? 'warn' : 'alert'),
      accent: '#e11d48',
      soft: '#fff1f2',
      icon: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
    },
    {
      label: 'OTIF promedio',
      val: fmtPct(s.otif),
      meta: sign(s.otif - 90.0),
      dot: s.otif >= 90.0 ? 'ok' : (s.otif >= 85.0 ? 'warn' : 'alert'),
      accent: '#d97706',
      soft: '#fffbeb',
      icon: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>'
    },
    {
      label: 'Disp. de línea',
      val: fmtPct(s.disp),
      meta: sign(s.disp - 90.0),
      dot: s.disp >= 90.0 ? 'ok' : (s.disp >= 86.0 ? 'warn' : 'alert'),
      accent: '#0891b2',
      soft: '#ecfeff',
      icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>'
    }
  ];

  document.getElementById('kpiGrid').innerHTML = cards.map(c => \`
    <article class="kpi-card" style="--kpi-accent:\${c.accent};--kpi-soft:\${c.soft};">
      <div class="kpi-top">
        <div class="kpi-label">\${c.label}</div>
        <div class="kpi-icon" aria-hidden="true"><svg viewBox="0 0 24 24">\${c.icon}</svg></div>
      </div>
      <div class="kpi-value">\${c.val}</div>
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
    container.innerHTML = '<p style="color:#64748b;padding:32px 0;">Sin datos para la combinación de filtros seleccionada</p>';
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
      <line x1="\${padL}" y1="\${y.toFixed(1)}" x2="\${W - padR}" y2="\${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1" />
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
    const fill = isHighlight ? '#f97316' : '#3b82f6';
    const op = isHighlight ? '0.92' : '0.82';
    return \`
      <g class="chart-col" data-idx="\${idx}" style="cursor:pointer;">
        <rect x="\${x.toFixed(1)}" y="\${y.toFixed(1)}" width="\${barW.toFixed(1)}" height="\${h.toFixed(1)}" rx="4" fill="\${fill}" opacity="\${op}" />
        <text x="\${(x + barW / 2).toFixed(1)}" y="\${H - 12}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="11" fill="#475569">\${d.mes}</text>
      </g>\`;
  }).join('');

  const pts = items.map((d, idx) => ({
    x: padL + idx * step + step / 2,
    y: yOtif(d.otif)
  }));
  const linePath = pts.map((p, i) => (i === 0 ? \`M \${p.x.toFixed(1)} \${p.y.toFixed(1)}\` : \`L \${p.x.toFixed(1)} \${p.y.toFixed(1)}\`)).join(' ');

  const dots = pts.map((p, idx) => \`
    <circle cx="\${p.x.toFixed(1)}" cy="\${p.y.toFixed(1)}" r="4" fill="#4f46e5" stroke="#ffffff" stroke-width="2" data-idx="\${idx}" class="chart-col" style="cursor:pointer;" />\`).join('');

  const metaY = yOtif(90).toFixed(1);

  container.innerHTML = \`
    <svg viewBox="0 0 \${W} \${H}" style="width:100%;height:auto;display:block;" role="img" aria-label="Gráfico mensual de ingresos y OTIF">
      \${gridSvg}
      \${otifTicks}
      <line x1="\${padL}" y1="\${metaY}" x2="\${W - padR}" y2="\${metaY}" stroke="#059669" stroke-dasharray="4 4" stroke-width="1.5" />
      \${bars}
      <path d="\${linePath}" fill="none" stroke="#4f46e5" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round" />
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
  const catColors = ['#2563eb', '#0d9488', '#7c3aed', '#ea580c'];
  document.getElementById('categoryBars').innerHTML = cats.map((c, idx) => {
    const share = (c.ing / totalIng) * 100;
    const dot = c.mermaPct > 3.0 ? 'alert' : (c.mermaPct > 2.5 ? 'warn' : 'ok');
    const color = catColors[idx % catColors.length];
    return \`
      <div class="cat-row">
        <div class="cat-row-top">
          <span class="cat-name"><span class="cat-swatch" style="background-color:\${color};"></span>\${c.key}</span>
          <span class="cat-amount">\${fmtUSD(c.ing)}</span>
        </div>
        <div class="cat-meta">
          <span>\${share.toFixed(1)}% participación · Margen \${fmtPct(c.marPct)}</span>
          <span style="display:inline-flex;align-items:center;gap:6px;"><span class="status-dot \${dot}"></span>Merma \${fmtPct(c.mermaPct)}</span>
        </div>
        <div class="cat-bar-track"><div class="cat-bar-fill" style="width:\${share.toFixed(1)}%;background-color:\${color};"></div></div>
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
          const cls = p.mermaPct > 3.0 ? 'alert' : (p.mermaPct > 2.6 ? 'warn' : 'ok');
          return \`
            <tr tabindex="0">
              <td><strong>\${p.key}</strong></td>
              <td class="num">\${fmtUSD(p.ing)}</td>
              <td class="num">\${fmtPct(p.cumplPct)}</td>
              <td class="num"><span class="tag \${cls}"><span class="status-dot \${cls}"></span>\${fmtPct(p.mermaPct)}</span></td>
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
    document.getElementById('incidentTable').innerHTML = '<p style="color:#059669;padding:16px 0;font-weight:500;">Sin incidencias registradas en este segmento</p>';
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
          const cls = i.mermaPct > 4.0 ? 'alert' : 'warn';
          return \`
            <tr tabindex="0">
              <td>\${i.key}</td>
              <td class="num">\${fmtInt(i.count)}</td>
              <td class="num"><span class="tag \${cls}"><span class="status-dot \${cls}"></span>\${fmtPct(i.mermaPct)}</span></td>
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
        <div class="insight-item" style="--item-accent:#e11d48;--item-bg:#fff8f8;">
          <div class="insight-head"><span class="status-dot \${worstPlant.mermaPct > 3 ? 'alert' : 'warn'}"></span>Foco productivo prioritario</div>
          <p class="insight-body">\${worstPlant.key} registra la mayor tasa de merma (<strong>\${fmtPct(worstPlant.mermaPct)}</strong>) y disponibilidad de línea de <strong>\${fmtPct(worstPlant.disp)}</strong>.</p>
        </div>\` : ''}
      \${worstReg ? \`
        <div class="insight-item" style="--item-accent:#d97706;--item-bg:#fffdf5;">
          <div class="insight-head"><span class="status-dot \${worstReg.otif < 85 ? 'alert' : 'warn'}"></span>Brecha de servicio logístico</div>
          <p class="insight-body">\${worstReg.key} presenta el menor OTIF (<strong>\${fmtPct(worstReg.otif)}</strong>) con tiempo de entrega promedio de <strong>\${worstReg.tiempo.toFixed(1)} h</strong>.</p>
        </div>\` : ''}
      \${topCat ? \`
        <div class="insight-item" style="--item-accent:#059669;--item-bg:#f4fdf9;">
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
console.log(`Dashboard HTML (Claro multicolor ejecutivo) generado (${(html.length / 1024).toFixed(1)} KB): ${outPath}`);
