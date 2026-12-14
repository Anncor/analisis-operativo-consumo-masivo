# Informe Ejecutivo de Hallazgos Operativos y Comerciales (2025)
**Proyecto:** Análisis de Datos, Dashboards e Investigación Operativa — Consumo Masivo  
**Autor:** Miguel Angel Orozco Aristigueta (Ingeniería en Sistemas — USM)  
**Alcance:** 1,440 registros operativos | 12 meses (Ene–Dic 2025) | 4 Plantas | 5 Regiones | 4 Categorías | 3 Canales

---

## 1. Resumen Ejecutivo
Durante el ejercicio analizado (2025), la operación alcanzó **USD 2,772,522.19** en ingresos totales y **USD 955,305.82** en margen bruto (**34.46%**, superando la meta de 34.0%). Sin embargo, el desempeño operativo presentó tres brechas accionables frente a los estándares del sector:

- **Tasa de Merma Global:** **2.75%** (35,551 unidades perdidas) frente a la meta de **<= 2.50%**.
- **Nivel de Servicio Logístico (OTIF):** **86.58%** frente a la meta de **>= 90.0%**.
- **Disponibilidad de Línea:** **88.17%** frente a la meta de **>= 90.0%**.
- **Cumplimiento del Plan de Producción:** **97.57%** (meta **>= 98.0%**).

El análisis cruzado por planta, región, trimestre e incidencias permitió aislar las causas raíz exactas y cuantificar un plan de acción enfocado en tres frentes prioritarios.

---

## 2. Hallazgos Principales Basados en Datos

### Hallazgo 1: Cuello de botella crítico en Planta Maracaibo durante Q3 (Jul–Sep)
- **Evidencia:** *Planta Maracaibo* registró la peor tasa de merma anual (**3.45%** vs. 2.57%–2.62% en las demás plantas), el menor cumplimiento de plan (**95.23%**) y la menor disponibilidad de línea (**82.50%** vs. **91.57%** en Planta Caracas).
- **Causa raíz identificada:** En el análisis de Pareto de incidencias, los **36 eventos de "Parada no programada - Empaque"** concentrados en Q3 provocaron una merma promedio de **5.45%**, desplomaron la disponibilidad de línea a **74.57%** y bajaron el cumplimiento de plan a **83.56%**. Adicionalmente, **19 eventos de fluctuación eléctrica / mantenimiento** redujeron el margen de esos lotes a **28.12%**.

### Hallazgo 2: Brecha logística en Los Andes y saturación en pico navideño (Diciembre)
- **Evidencia regional:** La región *Los Andes* (abastecida desde Planta Valencia) presenta excelente ejecución en planta (cumplimiento **98.01%**, merma **2.59%**), pero su tiempo de entrega promedio alcanza **31.93 horas** (más del doble que *Gran Caracas* con **14.41 horas**), arrastrando el OTIF a **81.21%**. Los **97 eventos de retraso logístico de ruta** promedian **36.52 horas** de entrega.
- **Evidencia estacional:** *Diciembre* representa el máximo de ingresos del año (**USD 282,751.60**, +39% frente a enero), pero el OTIF nacional cae a su punto más bajo del año (**84.70%**) y el tiempo de entrega sube a **26.20 horas**.

### Hallazgo 3: Oportunidad de rentabilidad directa por reducción de merma en categorías clave
- **Categorías:** *Bebidas No Alcohólicas* aporta el **36.0%** de los ingresos (**USD 998,955.49**; margen **35.22%**), pero presenta merma de **3.28%** (11,380 unidades). *Snacks y Cereales* es la categoría más rentable (**39.47%** de margen), pero tiene la merma más alta (**3.32%**, 8,867 unidades).
- **Canales:** *Abastos y Detal* lidera en margen bruto (**36.80%**) frente a *Supermercados* (**34.28%**) y *Distribuidores Mayoristas* (**30.22%**).

---

## 3. Plan de Recomendaciones Priorizado

| Prioridad | Iniciativa | Foco | Impacto Esperado |
| :--- | :--- | :--- | :--- |
| **1 (Inmediata)** | Programa de mantenimiento preventivo y stock de repuestos críticos en estaciones de empaque antes del Q3 + respaldo eléctrico. | Planta Maracaibo (Bebidas y Snacks) | Reducir paradas no programadas en 35–40%, bajar merma de planta de 3.45% a <=2.6% y recuperar ~3,000+ unidades vendibles. |
| **2 (Corto plazo)** | Esquema de *cross-docking* regional y pre-posicionamiento de inventario en noviembre para absorber el pico de diciembre. | Ruta Valencia → Los Andes y pico Q4 | Reducir tiempo de entrega en Los Andes de 31.9 h a <24 h y elevar el OTIF global hacia >=90%. |
| **3 (Continua)** | Tablero automatizado de seguimiento semanal (Excel/Power BI + alertas SQL/Python) con síntesis mensual asistida por Gemini/NotebookLM. | Gerencia de Operaciones y Logística | Visibilidad diaria de desviaciones de merma (>3%) y reducción >60% en horas de consolidación manual de reportes. |

---

## 4. Cómo llevar este informe a Word y PowerPoint (5 Láminas)
1. **Lámina 1 (Portada):** Título, contexto y KPIs globales (USD 2.77M ingresos, 34.46% margen, 2.75% merma, 86.58% OTIF).
2. **Lámina 2 (Diagnóstico Productivo):** Captura de tabla por planta + foco en Planta Maracaibo (Q3, merma 5.45% en paradas de empaque).
3. **Lámina 3 (Diagnóstico Logístico):** Gráfico mensual Ingresos vs. OTIF + brecha en Los Andes (31.9 h) y pico de diciembre.
4. **Lámina 4 (Rentabilidad vs. Merma):** Comparativa de categorías (Bebidas y Snacks concentran 57% de la merma total).
5. **Lámina 5 (Hoja de Ruta):** Las 3 iniciativas priorizadas de la tabla anterior.
