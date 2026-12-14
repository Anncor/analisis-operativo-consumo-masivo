/**
 * Generador determinístico de dataset operativo de Consumo Masivo (Alimentos y Bebidas)
 * Crea data/operaciones_consumo_masivo.csv (1,440 registros - 12 meses de operación)
 * y data/resumen_analisis.json con todos los KPIs y hallazgos calculados.
 */

const fs = require('fs');
const path = require('path');

const baseDir = path.resolve(__dirname, '..');
const dataDir = path.join(baseDir, 'data');
fs.mkdirSync(dataDir, { recursive: true });

// PRNG determinístico (Mulberry32) para resultados 100% reproducibles
function createRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = createRng(20250418);

function randRange(min, max) {
  return min + (max - min) * rand();
}

const meses = [
  { num: 1, nombre: 'Enero', trim: 'Q1', estacionalidad: 0.92 },
  { num: 2, nombre: 'Febrero', trim: 'Q1', estacionalidad: 0.95 },
  { num: 3, nombre: 'Marzo', trim: 'Q1', estacionalidad: 1.01 },
  { num: 4, nombre: 'Abril', trim: 'Q2', estacionalidad: 0.98 },
  { num: 5, nombre: 'Mayo', trim: 'Q2', estacionalidad: 1.03 },
  { num: 6, nombre: 'Junio', trim: 'Q2', estacionalidad: 1.00 },
  { num: 7, nombre: 'Julio', trim: 'Q3', estacionalidad: 1.06 },
  { num: 8, nombre: 'Agosto', trim: 'Q3', estacionalidad: 1.08 },
  { num: 9, nombre: 'Septiembre', trim: 'Q3', estacionalidad: 1.02 },
  { num: 10, nombre: 'Octubre', trim: 'Q4', estacionalidad: 1.07 },
  { num: 11, nombre: 'Noviembre', trim: 'Q4', estacionalidad: 1.15 },
  { num: 12, nombre: 'Diciembre', trim: 'Q4', estacionalidad: 1.28 }
];

const regiones = [
  { nombre: 'Gran Caracas', planta: 'Planta Caracas', peso: 1.32, tiempoBase: 14, otifBase: 93.5, dispBase: 91.2 },
  { nombre: 'Centro', planta: 'Planta Valencia', peso: 1.12, tiempoBase: 18, otifBase: 91.0, dispBase: 89.5 },
  { nombre: 'Occidente', planta: 'Planta Maracaibo', peso: 0.96, tiempoBase: 26, otifBase: 83.2, dispBase: 84.1 }, // Cuello de botella intencional para análisis
  { nombre: 'Oriente', planta: 'Planta Oriente', peso: 0.85, tiempoBase: 23, otifBase: 86.8, dispBase: 87.6 },
  { nombre: 'Los Andes', planta: 'Planta Valencia', peso: 0.72, tiempoBase: 31, otifBase: 81.5, dispBase: 88.8 } // Reto logístico de distancia
];

const productos = [
  { categoria: 'Alimentos Basicos', producto: 'Harina Precocida 1kg', precio: 1.45, costo: 0.96, baseUnid: 4200, mermaBase: 0.018 },
  { categoria: 'Alimentos Basicos', producto: 'Pasta Enriquecida 1kg', precio: 1.75, costo: 1.18, baseUnid: 2900, mermaBase: 0.021 },
  { categoria: 'Bebidas No Alcoholicas', producto: 'Malta 250ml (Pack 6)', precio: 4.20, costo: 2.55, baseUnid: 2600, mermaBase: 0.029 },
  { categoria: 'Bebidas No Alcoholicas', producto: 'Bebida Refrescante 1.5L', precio: 2.10, costo: 1.28, baseUnid: 3100, mermaBase: 0.032 },
  { categoria: 'Untables y Condimentos', producto: 'Margarina 500g', precio: 2.65, costo: 1.62, baseUnid: 2100, mermaBase: 0.025 },
  { categoria: 'Untables y Condimentos', producto: 'Mayonesa 445g', precio: 3.40, costo: 2.10, baseUnid: 1850, mermaBase: 0.027 },
  { categoria: 'Snacks y Cereales', producto: 'Avena en Hojuelas 400g', precio: 1.95, costo: 1.14, baseUnid: 1950, mermaBase: 0.022 },
  { categoria: 'Snacks y Cereales', producto: 'Snack de Maiz 150g', precio: 1.60, costo: 0.88, baseUnid: 2400, mermaBase: 0.038 }
];

const canales = [
  { nombre: 'Supermercados', factor: 0.44, precioMult: 1.00 },
  { nombre: 'Abastos y Detal', factor: 0.36, precioMult: 1.04 },
  { nombre: 'Distribuidores Mayoristas', factor: 0.20, precioMult: 0.94 }
];

const rows = [];
let id = 1;

for (const mes of meses) {
  for (const reg of regiones) {
    for (const prod of productos) {
      for (const canal of canales) {
        const dia = Math.min(28, 3 + ((id * 7) % 25));
        const fecha = `2025-${String(mes.num).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;

        // Anomalía realista de operación: Planta Maracaibo tuvo fallas de empaque/energía en Jul-Sep en Bebidas y Snacks
        const crisisOccidente = reg.planta === 'Planta Maracaibo' && mes.num >= 7 && mes.num <= 9;
        const crisisBebidas = crisisOccidente && (prod.categoria === 'Bebidas No Alcoholicas' || prod.categoria === 'Snacks y Cereales');

        const plan = Math.round(
          prod.baseUnid * reg.peso * canal.factor * mes.estacionalidad * randRange(0.92, 1.09)
        );

        let factorCumplimiento = randRange(0.93, 1.03);
        if (crisisBebidas) factorCumplimiento = randRange(0.79, 0.88);
        else if (crisisOccidente) factorCumplimiento = randRange(0.86, 0.94);

        const producidas = Math.round(plan * factorCumplimiento);

        let tasaMerma = prod.mermaBase * randRange(0.75, 1.25);
        if (crisisBebidas) tasaMerma *= 1.85;
        else if (reg.planta === 'Planta Maracaibo') tasaMerma *= 1.25;

        const merma = Math.max(1, Math.round(producidas * tasaMerma));
        const disponiblesVenta = Math.max(0, producidas - merma);
        const vendidas = Math.round(disponiblesVenta * randRange(0.94, 0.995));

        const precioUnit = Number((prod.precio * canal.precioMult).toFixed(2));
        const costoUnit = Number((prod.costo * (crisisOccidente ? 1.05 : 1.0)).toFixed(2));
        const ingresos = Number((vendidas * precioUnit).toFixed(2));
        const costoTotal = Number((producidas * costoUnit).toFixed(2));
        const margen = Number((ingresos - costoTotal).toFixed(2));

        let tiempoEntrega = reg.tiempoBase * randRange(0.82, 1.22);
        if (mes.num === 12) tiempoEntrega *= 1.12; // pico navideño
        if (crisisOccidente) tiempoEntrega *= 1.18;
        tiempoEntrega = Number(tiempoEntrega.toFixed(1));

        let otif = reg.otifBase + randRange(-3.5, 3.2);
        if (mes.num === 12) otif -= 2.5;
        if (crisisOccidente) otif -= 6.5;
        otif = Number(Math.max(65, Math.min(99.5, otif)).toFixed(1));

        let dispLinea = reg.dispBase + randRange(-3.0, 3.5);
        if (crisisBebidas) dispLinea -= 9.0;
        else if (crisisOccidente) dispLinea -= 4.5;
        dispLinea = Number(Math.max(68, Math.min(98.5, dispLinea)).toFixed(1));

        let incidencia = 'Sin incidencia';
        if (crisisBebidas) incidencia = 'Parada no programada - Empaque';
        else if (crisisOccidente && rand() < 0.55) incidencia = 'Fluctuacion electrica / Mantenimiento';
        else if (reg.nombre === 'Los Andes' && tiempoEntrega > 34) incidencia = 'Retraso logistico de ruta';
        else if (merma / producidas > 0.042) incidencia = 'Desviacion de calidad / Merma alta';
        else if (otif < 85) incidencia = 'Retraso de despacho';

        rows.push({
          ID_Registro: `OP-${String(id).padStart(4, '0')}`,
          Fecha: fecha,
          Mes_Num: mes.num,
          Mes: mes.nombre,
          Trimestre: mes.trim,
          Region: reg.nombre,
          Planta: reg.planta,
          Categoria: prod.categoria,
          Producto: prod.producto,
          Canal_Venta: canal.nombre,
          Unidades_Planificadas: plan,
          Unidades_Producidas: producidas,
          Unidades_Vendidas: vendidas,
          Unidades_Merma: merma,
          Precio_Unitario_USD: precioUnit,
          Costo_Unitario_USD: costoUnit,
          Ingresos_USD: ingresos,
          Costo_Total_USD: costoTotal,
          Margen_USD: margen,
          Tiempo_Entrega_Horas: tiempoEntrega,
          OTIF_Pct: otif,
          Disponibilidad_Linea_Pct: dispLinea,
          Incidencia_Operativa: incidencia
        });
        id++;
      }
    }
  }
}

// Escribir CSV con BOM UTF-8 para que Excel lo abra con acentos perfectos
const headers = Object.keys(rows[0]);
const csvLines = [
  headers.join(','),
  ...rows.map((r) =>
    headers
      .map((h) => {
        const val = r[h];
        if (typeof val === 'string' && (val.includes(',') || val.includes('"'))) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val;
      })
      .join(',')
  )
];
const csvPath = path.join(dataDir, 'operaciones_consumo_masivo.csv');
fs.writeFileSync(csvPath, '\uFEFF' + csvLines.join('\r\n'), 'utf8');

// Calcular resumen agregado para verificación y para el dashboard/informe
function aggregateBy(items, key) {
  const map = new Map();
  for (const r of items) {
    const k = r[key];
    if (!map.has(k)) {
      map.set(k, {
        key: k,
        registros: 0,
        plan: 0,
        producidas: 0,
        vendidas: 0,
        merma: 0,
        ingresos: 0,
        costo: 0,
        margen: 0,
        otifSum: 0,
        dispSum: 0,
        tiempoSum: 0
      });
    }
    const acc = map.get(k);
    acc.registros++;
    acc.plan += r.Unidades_Planificadas;
    acc.producidas += r.Unidades_Producidas;
    acc.vendidas += r.Unidades_Vendidas;
    acc.merma += r.Unidades_Merma;
    acc.ingresos += r.Ingresos_USD;
    acc.costo += r.Costo_Total_USD;
    acc.margen += r.Margen_USD;
    acc.otifSum += r.OTIF_Pct;
    acc.dispSum += r.Disponibilidad_Linea_Pct;
    acc.tiempoSum += r.Tiempo_Entrega_Horas;
  }
  return Array.from(map.values()).map((a) => ({
    nombre: a.key,
    registros: a.registros,
    unidades_plan: a.plan,
    unidades_prod: a.producidas,
    unidades_vend: a.vendidas,
    unidades_merma: a.merma,
    ingresos_usd: Number(a.ingresos.toFixed(2)),
    costo_usd: Number(a.costo.toFixed(2)),
    margen_usd: Number(a.margen.toFixed(2)),
    margen_pct: Number(((a.margen / a.ingresos) * 100).toFixed(2)),
    cumplimiento_plan_pct: Number(((a.producidas / a.plan) * 100).toFixed(2)),
    merma_pct: Number(((a.merma / a.producidas) * 100).toFixed(2)),
    otif_pct: Number((a.otifSum / a.registros).toFixed(2)),
    disponibilidad_pct: Number((a.dispSum / a.registros).toFixed(2)),
    tiempo_entrega_h: Number((a.tiempoSum / a.registros).toFixed(2))
  }));
}

const totalPlan = rows.reduce((s, r) => s + r.Unidades_Planificadas, 0);
const totalProd = rows.reduce((s, r) => s + r.Unidades_Producidas, 0);
const totalVend = rows.reduce((s, r) => s + r.Unidades_Vendidas, 0);
const totalMerma = rows.reduce((s, r) => s + r.Unidades_Merma, 0);
const totalIngresos = rows.reduce((s, r) => s + r.Ingresos_USD, 0);
const totalCosto = rows.reduce((s, r) => s + r.Costo_Total_USD, 0);
const totalMargen = rows.reduce((s, r) => s + r.Margen_USD, 0);
const avgOtif = rows.reduce((s, r) => s + r.OTIF_Pct, 0) / rows.length;
const avgDisp = rows.reduce((s, r) => s + r.Disponibilidad_Linea_Pct, 0) / rows.length;
const avgTiempo = rows.reduce((s, r) => s + r.Tiempo_Entrega_Horas, 0) / rows.length;

const resumen = {
  total_registros: rows.length,
  periodo: 'Enero 2025 - Diciembre 2025',
  kpis_globales: {
    ingresos_usd: Number(totalIngresos.toFixed(2)),
    costo_usd: Number(totalCosto.toFixed(2)),
    margen_usd: Number(totalMargen.toFixed(2)),
    margen_pct: Number(((totalMargen / totalIngresos) * 100).toFixed(2)),
    unidades_planificadas: totalPlan,
    unidades_producidas: totalProd,
    unidades_vendidas: totalVend,
    unidades_merma: totalMerma,
    cumplimiento_plan_pct: Number(((totalProd / totalPlan) * 100).toFixed(2)),
    merma_pct: Number(((totalMerma / totalProd) * 100).toFixed(2)),
    otif_pct: Number(avgOtif.toFixed(2)),
    disponibilidad_linea_pct: Number(avgDisp.toFixed(2)),
    tiempo_entrega_promedio_h: Number(avgTiempo.toFixed(2))
  },
  por_mes: aggregateBy(rows, 'Mes'),
  por_categoria: aggregateBy(rows, 'Categoria'),
  por_region: aggregateBy(rows, 'Region'),
  por_planta: aggregateBy(rows, 'Planta'),
  por_canal: aggregateBy(rows, 'Canal_Venta'),
  por_incidencia: aggregateBy(rows, 'Incidencia_Operativa')
};

fs.writeFileSync(
  path.join(dataDir, 'resumen_analisis.json'),
  JSON.stringify(resumen, null, 2),
  'utf8'
);

console.log(`Generado correctamente: ${rows.length} registros en ${csvPath}`);
console.log('KPIs Globales:', JSON.stringify(resumen.kpis_globales, null, 2));
