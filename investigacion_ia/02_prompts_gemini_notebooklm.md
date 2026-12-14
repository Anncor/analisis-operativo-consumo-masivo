# Flujo de Trabajo y Prompts Exactos — Google NotebookLM & Google Gemini

Esta guía documenta cómo integrar **Google NotebookLM** y **Google Gemini** dentro del flujo de investigación y análisis de datos del proyecto (requisito explícito de la vacante de Empresas Polar).

---

## Parte A: Uso de Google NotebookLM (Investigación y Síntesis con Citas)

1. Entra en [notebooklm.google.com](https://notebooklm.google.com/) con tu cuenta de Google.
2. Crea un nuevo cuaderno llamado: `Investigacion Operativa - Consumo Masivo 2025`.
3. Sube estas **3 fuentes** de la carpeta del proyecto:
   - `investigacion_ia/01_dossier_investigacion_sector.md`
   - `investigacion_ia/03_informe_ejecutivo_hallazgos.md`
   - `data/resumen_analisis.json` *(puedes cambiarle extensión a `.txt` si NotebookLM pide texto plano)*

### Prompts recomendados en NotebookLM:
- **Prompt 1 (Validación contra benchmarks):**
  > "Con base únicamente en las fuentes cargadas, construye una tabla comparativa entre los KPIs reales de nuestra operación 2025 (Merma, OTIF, Disponibilidad y Cumplimiento de Plan) y los benchmarks del sector. Indica qué plantas o regiones están fuera de rango y cita las fuentes exactas."
- **Prompt 2 (Análisis de causa raíz):**
  > "Explica la relación entre las paradas no programadas de empaque en Planta Maracaibo durante el Q3, la tasa de merma de 5.45% y la caída del cumplimiento del plan a 83.56%. ¿Qué palanca de mantenimiento preventivo del dossier aplica mejor y qué impacto estimado tendría?"
- **Prompt 3 (Preparación para entrevista técnica):**
  > "Genera 6 preguntas difíciles que un gerente de Operaciones o Mejora Continua de una empresa de alimentos y bebidas podría hacerme sobre este proyecto en una entrevista de pasantía, junto con respuestas concisas respaldadas por los datos del cuaderno."

*(Extra de NotebookLM: Puedes usar la opción **Resumen de audio / Audio Overview** o **Guía de estudio** para repasar verbalmente los números antes de la entrevista).*

---

## Parte B: Uso de Google Gemini (Análisis de Anomalías y Comunicación Ejecutiva)

1. Entra en [gemini.google.com](https://gemini.google.com/).
2. Adjunta `data/operaciones_consumo_masivo.csv` (o pega el contenido de `data/resumen_analisis.json`).

### Prompts recomendados en Google Gemini:
- **Prompt 1 (Detección rápida de anomalías):**
  > "Actúa como analista de operaciones de consumo masivo. Revisa este dataset de 1,440 registros y detecta los 3 principales cuellos de botella por planta, trimestre y categoría. Cuantifica el impacto en ingresos o unidades perdidas por merma y sugiere 3 acciones concretas priorizadas por esfuerzo vs. impacto."
- **Prompt 2 (Generación de guion para presentación en PowerPoint):**
  > "Convierte los hallazgos de este análisis en una estructura de 5 diapositivas ejecutivas para PowerPoint (Título orientado a la acción, máximo 3 bullets con cifras por lámina y recomendación final). Audiencia: Gerencia de Operaciones."
- **Prompt 3 (Verificación de fórmulas DAX / Excel):**
  > "Tengo una tabla llamada Datos_Operativos con columnas Unidades_Planificadas, Unidades_Producidas, Unidades_Merma, Ingresos_USD y Margen_USD. Valida si mis medidas DAX de Tasa de Merma %, Cumplimiento de Plan % y Margen Bruto % manejan correctamente divisiones por cero y filtros por trimestre."

---

## Por qué esto suma puntos en Empresas Polar
Demuestra que **no usas la IA solo para redactar texto genérico**, sino con criterio de ingeniería:
- **NotebookLM** para investigación documental trazable (sin alucinaciones, con citas verificables).
- **Gemini** para exploración rápida, validación de fórmulas (Excel/DAX/Python) y síntesis ejecutiva.
- **Excel / Power BI / SQL / Python** como fuente única de verdad cuantitativa.
