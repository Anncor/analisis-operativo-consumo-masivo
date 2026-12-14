-- ============================================================================
-- Proyecto: Análisis Operativo y KPIs de Consumo Masivo (Alimentos y Bebidas)
-- Autor: Miguel Angel Orozco Aristigueta
-- Motor compatible: PostgreSQL / SQL estándar (Supabase / DuckDB / SQLite)
-- ============================================================================

-- 1. Creación de la tabla operativa
CREATE TABLE IF NOT EXISTS operaciones_consumo_masivo (
    id_registro               VARCHAR(16) PRIMARY KEY,
    fecha                     DATE NOT NULL,
    mes_num                   INT NOT NULL,
    mes                       VARCHAR(20) NOT NULL,
    trimestre                 VARCHAR(4) NOT NULL,
    region                    VARCHAR(40) NOT NULL,
    planta                    VARCHAR(40) NOT NULL,
    categoria                 VARCHAR(50) NOT NULL,
    producto                  VARCHAR(80) NOT NULL,
    canal_venta               VARCHAR(50) NOT NULL,
    unidades_planificadas     INT NOT NULL,
    unidades_producidas       INT NOT NULL,
    unidades_vendidas         INT NOT NULL,
    unidades_merma            INT NOT NULL,
    precio_unitario_usd       NUMERIC(10,2) NOT NULL,
    costo_unitario_usd        NUMERIC(10,2) NOT NULL,
    ingresos_usd              NUMERIC(12,2) NOT NULL,
    costo_total_usd           NUMERIC(12,2) NOT NULL,
    margen_usd                NUMERIC(12,2) NOT NULL,
    tiempo_entrega_horas      NUMERIC(6,2) NOT NULL,
    otif_pct                  NUMERIC(5,2) NOT NULL,
    disponibilidad_linea_pct  NUMERIC(5,2) NOT NULL,
    incidencia_operativa      VARCHAR(80) NOT NULL
);

-- 2. KPIs Globales del Período
SELECT
    COUNT(*)                                                          AS total_registros,
    ROUND(SUM(ingresos_usd), 2)                                       AS ingresos_totales_usd,
    ROUND(SUM(margen_usd), 2)                                         AS margen_total_usd,
    ROUND(SUM(margen_usd) / NULLIF(SUM(ingresos_usd), 0) * 100, 2)    AS margen_bruto_pct,
    ROUND(SUM(unidades_producidas)::NUMERIC / NULLIF(SUM(unidades_planificadas), 0) * 100, 2) AS cumplimiento_plan_pct,
    ROUND(SUM(unidades_merma)::NUMERIC / NULLIF(SUM(unidades_producidas), 0) * 100, 2)        AS tasa_merma_pct,
    ROUND(AVG(otif_pct), 2)                                           AS otif_promedio_pct,
    ROUND(AVG(disponibilidad_linea_pct), 2)                           AS disponibilidad_promedio_pct,
    ROUND(AVG(tiempo_entrega_horas), 2)                               AS tiempo_entrega_promedio_h
FROM operaciones_consumo_masivo;

-- 3. Comparativa de Desempeño por Planta (Detección de Cuellos de Botella)
SELECT
    planta,
    ROUND(SUM(ingresos_usd), 2)                                       AS ingresos_usd,
    ROUND(SUM(margen_usd) / NULLIF(SUM(ingresos_usd), 0) * 100, 2)    AS margen_pct,
    ROUND(SUM(unidades_producidas)::NUMERIC / NULLIF(SUM(unidades_planificadas), 0) * 100, 2) AS cumplimiento_plan_pct,
    ROUND(SUM(unidades_merma)::NUMERIC / NULLIF(SUM(unidades_producidas), 0) * 100, 2)        AS merma_pct,
    ROUND(AVG(disponibilidad_linea_pct), 2)                           AS disponibilidad_pct,
    ROUND(AVG(otif_pct), 2)                                           AS otif_pct,
    ROUND(AVG(tiempo_entrega_horas), 2)                               AS tiempo_entrega_h
FROM operaciones_consumo_masivo
GROUP BY planta
ORDER BY merma_pct DESC;

-- 4. Evolución Mensual y Estacionalidad (Pico Q4 y Anomalía Q3)
SELECT
    mes_num,
    mes,
    trimestre,
    ROUND(SUM(ingresos_usd), 2)                                       AS ingresos_usd,
    ROUND(SUM(margen_usd), 2)                                         AS margen_usd,
    ROUND(SUM(unidades_merma)::NUMERIC / NULLIF(SUM(unidades_producidas), 0) * 100, 2) AS merma_pct,
    ROUND(AVG(otif_pct), 2)                                           AS otif_pct,
    ROUND(AVG(tiempo_entrega_horas), 2)                               AS tiempo_entrega_h
FROM operaciones_consumo_masivo
GROUP BY mes_num, mes, trimestre
ORDER BY mes_num;

-- 5. Análisis de Rentabilidad vs. Merma por Categoría
SELECT
    categoria,
    SUM(unidades_vendidas)                                            AS unidades_vendidas,
    SUM(unidades_merma)                                               AS unidades_merma,
    ROUND(SUM(ingresos_usd), 2)                                       AS ingresos_usd,
    ROUND(SUM(margen_usd) / NULLIF(SUM(ingresos_usd), 0) * 100, 2)    AS margen_pct,
    ROUND(SUM(unidades_merma)::NUMERIC / NULLIF(SUM(unidades_producidas), 0) * 100, 2) AS merma_pct
FROM operaciones_consumo_masivo
GROUP BY categoria
ORDER BY ingresos_usd DESC;

-- 6. Pareto de Incidencias Operativas (Impacto en Merma, OTIF y Disponibilidad)
SELECT
    incidencia_operativa,
    COUNT(*)                                                          AS eventos,
    ROUND(SUM(unidades_merma)::NUMERIC / NULLIF(SUM(unidades_producidas), 0) * 100, 2) AS merma_pct,
    ROUND(AVG(disponibilidad_linea_pct), 2)                           AS disponibilidad_pct,
    ROUND(AVG(otif_pct), 2)                                           AS otif_pct,
    ROUND(AVG(tiempo_entrega_horas), 2)                               AS tiempo_entrega_h
FROM operaciones_consumo_masivo
WHERE incidencia_operativa <> 'Sin incidencia'
GROUP BY incidencia_operativa
ORDER BY eventos DESC;
