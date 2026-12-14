# Dashboard Ejecutivo — Operaciones de Consumo Masivo (202x)

Proyecto integral de análisis de datos, diseño de dashboards, investigación operativa y productividad con IA aplicado a una operación multirregional de alimentos y bebidas (12 meses, 4 plantas, 5 regiones, 4 categorías, 1,440 registros).

**Autor:** Miguel Angel Orozco Aristigueta  
**Contacto:** angellorozco418@gmail.com | [LinkedIn](https://www.linkedin.com/in/orozcomiguel)

---

## Estructura del Proyecto

```text
proyecto-analisis-consumo-masivo/
├── data/
│   ├── operaciones_consumo_masivo.csv           # Dataset limpio (1,440 registros operativos)
│   └── resumen_analisis.json                    # KPIs y agregaciones validadas
├── dashboard/
│   └── index.html                               # Dashboard interactivo offline (tema Midnight Ink + Teal & Amber)
├── excel/
│   └── Dashboard_Consumo_Masivo.xlsx            # Libro Excel con fórmulas dinámicas + tabla para Power BI
├── notebooks/
│   └── analisis_operativo_consumo_masivo.ipynb  # Notebook Python (Google Colab / Jupyter)
├── sql/
│   └── consultas_kpi.sql                        # Consultas SQL (PostgreSQL) para KPIs y Pareto de incidencias
├── powerbi/
│   └── GUIA_POWER_BI_Y_DAX.md                   # Medidas DAX y guía paso a paso para Power BI Desktop
├── investigacion_ia/
│   ├── 01_dossier_investigacion_sector.md       # Documento fuente para Google NotebookLM
│   ├── 02_prompts_gemini_notebooklm.md          # Flujo y prompts para NotebookLM y Gemini
│   └── 03_informe_ejecutivo_hallazgos.md        # Informe ejecutivo listo para Word y PowerPoint
└── scripts/
    ├── generar_datos.js                         # Generador reproducible del dataset
    ├── generar_excel.js                         # Generador del libro Excel con fórmulas
    └── generar_dashboard_html.js                # Generador del dashboard interactivo HTML
```

---

## KPIs Principales Obtenidos
- **Ingresos Totales:** $2,772,522 | **Margen Bruto:** 34.5% ($955,306)
- **Cumplimiento del Plan:** 97.6% | **Tasa de Merma:** 2.8% (meta <= 2.5%)
- **OTIF Promedio:** 86.6% (meta >= 90.0%) | **Disponibilidad de Línea:** 88.2% (meta >= 90.0%)

## Hallazgos Clave
1. **Planta Maracaibo (Q3):** Concentra 36 paradas no programadas de empaque (merma promedio 5.5%, disponibilidad 74.6%).
2. **Ruta Los Andes y Pico Q4:** Tiempos de entrega de 31.9 h en Los Andes (OTIF 81.2%) y caída de OTIF nacional a 84.7% en diciembre por pico estacional de demanda.
3. **Rentabilidad vs. Merma:** *Snacks y Cereales* (39.5% margen, 3.3% merma) y *Bebidas No Alcohólicas* (35.2% margen, 3.3% merma) representan la mayor oportunidad directa de recuperación de margen.

## Cómo Ejecutarlo
1. **Dashboard Interactivo:** Abre `dashboard/index.html` en tu navegador (funciona offline con filtros dinámicos).
2. **Excel:** Abre `excel/Dashboard_Consumo_Masivo.xlsx` para ver el tablero con fórmulas dinámicas (`SUMIF`, `AVERAGEIF`, `IF`) y la tabla `Datos_Operativos`.
3. **Power BI:** Sigue `powerbi/GUIA_POWER_BI_Y_DAX.md` importando el archivo de Excel.
4. **Notebook (Python):** Sube `notebooks/analisis_operativo_consumo_masivo.ipynb` y `data/operaciones_consumo_masivo.csv` a Google Colab.
5. **Investigación con IA:** Sube los documentos de `investigacion_ia/` a Google NotebookLM y utiliza los prompts documentados.

## Créditos de Diseño
La interfaz del dashboard interactivo fue auditada y refinada siguiendo los principios de [unslop](https://github.com/heydamir/unslop) por Damir Sokolovsky ([@heydamir](https://x.com/heydamir)), bajo licencia CC BY 4.0.
