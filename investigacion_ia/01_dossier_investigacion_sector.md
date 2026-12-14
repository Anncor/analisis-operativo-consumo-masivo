# Dossier de Investigación Operativa — Industria de Consumo Masivo (Alimentos y Bebidas)

> **Propósito:** Documento fuente estructurado para cargar en **Google NotebookLM** junto con `03_informe_ejecutivo_hallazgos.md` y el resumen de datos del proyecto, demostrando metodología de investigación aplicada y validación de benchmarks industriales.

---

## 1. Contexto del Sector de Consumo Masivo (FMCG)
Las empresas de consumo masivo de alimentos y bebidas operan con altos volúmenes, márgenes ajustados en categorías básicas y exigencias críticas de continuidad operativa y disponibilidad en punto de venta. A diferencia de industrias de fabricación bajo pedido, en consumo masivo la competitividad depende de cuatro palancas simultáneas:

1. **Confiabilidad de manufactura (Disponibilidad de Línea y OEE):** Las paradas no programadas —especialmente en líneas de empaque y envasado— generan tanto pérdida de volumen como desperdicio de material en proceso (merma).
2. **Control de Merma y Calidad:** En líneas de alimentos secos (harinas, pastas) el estándar de merma controlada se ubica entre **1.5% y 2.2%**, mientras que en bebidas envasadas y snacks extruidos suele tolerarse hasta **2.5%–2.8%**. Superar el **3.0%** indica desviaciones mecánicas, de calibración o inestabilidad energética.
3. **Nivel de Servicio Logístico (OTIF — On-Time In-Full):** Mide el porcentaje de pedidos entregados completos y dentro de la ventana acordada. El estándar de excelencia regional en distribución masiva es **>= 90%**. Caídas por debajo de **85%** aumentan quiebres de stock en anaquel y pérdida de cuota frente a competidores.
4. **Mix de Portafolio y Canales:** Los alimentos básicos impulsan tráfico y volumen, mientras que bebidas, untables y snacks aportan mayor margen porcentual. En canales, el comercio tradicional (abastos/detal) suele rendir mejor margen unitario que mayoristas, pero exige mayor capilaridad logística.

---

## 2. Retos Operativos Comunes en Operaciones Multirregionales
- **Asimetría de infraestructura y mantenimiento:** Plantas alejadas del núcleo administrativo suelen enfrentar tiempos más largos de reposición de repuestos críticos (selladoras, etiquetadoras, sensores de llenado) y mayor exposición a fluctuaciones eléctricas, elevando las paradas no programadas en picos de calor o alta demanda.
- **Rutas de larga distancia (ej. Centro → Los Andes):** Abastecer regiones distantes desde una planta central encarece el flete y eleva el tiempo de entrega por encima de 30 horas, deteriorando el OTIF incluso cuando la planta cumple el 98% del plan de producción.
- **Picos estacionales (Q4 / Noviembre–Diciembre):** El salto de demanda del +15% al +30% en temporada decembrina tensiona la flota de distribución y los almacenes de producto terminado si no se ejecuta pre-posicionamiento de inventario en octubre/noviembre.

---

## 3. Palancas Probadas de Mejora Continua (Ingeniería Industrial + Datos + IA)
1. **Mantenimiento Preventivo Basado en Condición (CBM):** Sustituir el mantenimiento reactivo en estaciones de empaque críticas mediante alertas tempranas de desviación de merma y micro-paradas registradas diariamente. Impacto típico: reducción de paradas no programadas entre **25% y 40%** en 2 trimestres.
2. **Cross-Docking y Centros de Distribución Satélite:** Establecer puntos de transferencia rápida para rutas largas (>24 h) reduce tiempos de entrega entre **20% y 35%** y eleva el OTIF por encima del **88%–90%**.
3. **Automatización de Reportes y Analítica con IA:** Reemplazar consolidaciones manuales de hojas de cálculo por pipelines automatizados (SQL/Python + Power BI) y síntesis asistida por IA (Gemini / NotebookLM) reduce en más de **60%** el tiempo de preparación de comités operativos semanales, liberando al equipo para resolver causas raíz.

---

## 4. Referencias Metodológicas Aplicadas
- Estándar **SCOR (Supply Chain Operations Reference)** para definición de OTIF y tiempos de ciclo de despacho.
- Estándar **TPM (Total Productive Maintenance)** para análisis de disponibilidad de línea y paradas no programadas.
- Metodología **Pareto (80/20)** para priorización de incidencias operativas por impacto financiero y de volumen.
