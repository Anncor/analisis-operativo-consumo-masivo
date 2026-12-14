# Guía Paso a Paso para Replicar el Dashboard en Power BI Desktop (con DAX)

Si descargas **Power BI Desktop** (gratis desde Microsoft Store o `powerbi.microsoft.com`), puedes importar el libro de Excel que ya generamos y crear el tablero oficial `.pbix` en menos de 20 minutos.

---

## Paso 1: Cargar los datos
1. Abre **Power BI Desktop**.
2. Haz clic en **Obtener datos → Libro de Excel**.
3. Selecciona `excel/Dashboard_Consumo_Masivo.xlsx`.
4. En el Navegador, marca **únicamente** la hoja `Datos_Operativos` y haz clic en **Transformar datos** (abre Power Query).
5. Verifica tipos de datos en Power Query:
   - `Fecha`: Tipo Fecha
   - `Ingresos_USD`, `Costo_Total_USD`, `Margen_USD`, `Precio_Unitario_USD`, `Costo_Unitario_USD`: Número decimal
   - `Unidades_*`: Número entero
   - `OTIF_Pct`, `Disponibilidad_Linea_Pct`, `Tiempo_Entrega_Horas`: Número decimal
6. Haz clic en **Cerrar y aplicar**.

---

## Paso 2: Crear tabla de medidas DAX (`Medidas_KPI`)
En Power BI: **Inicio → Especificar datos** → nómbrala `Medidas_KPI` → **Cargar**. Luego crea cada medida haciendo clic derecho sobre `Medidas_KPI` → **Nueva medida**:

```dax
Ingresos Totales = SUM(Datos_Operativos[Ingresos_USD])

Margen Total = SUM(Datos_Operativos[Margen_USD])

Margen Bruto % = DIVIDE([Margen Total], [Ingresos Totales], 0)

Cumplimiento Plan % =
DIVIDE(
    SUM(Datos_Operativos[Unidades_Producidas]),
    SUM(Datos_Operativos[Unidades_Planificadas]),
    0
)

Tasa de Merma % =
DIVIDE(
    SUM(Datos_Operativos[Unidades_Merma]),
    SUM(Datos_Operativos[Unidades_Producidas]),
    0
)

OTIF Promedio % = AVERAGE(Datos_Operativos[OTIF_Pct]) / 100

Disponibilidad Linea % = AVERAGE(Datos_Operativos[Disponibilidad_Linea_Pct]) / 100

Tiempo Entrega Promedio (h) = AVERAGE(Datos_Operativos[Tiempo_Entrega_Horas])

Eventos con Incidencia =
CALCULATE(
    COUNTROWS(Datos_Operativos),
    Datos_Operativos[Incidencia_Operativa] <> "Sin incidencia"
)
```

*(Aplica formato de porcentaje `%` con 2 decimales a las medidas de porcentaje y `$` a las de moneda).*

---

## Paso 3: Ordenar el mes cronológicamente
1. Ve a la vista de **Datos**, selecciona la columna `Mes` en `Datos_Operativos`.
2. En el menú superior **Herramientas de columnas → Ordenar por columna → `Mes_Num`**.
*(Esto evita que Power BI ordene los meses alfabéticamente como Abril, Agosto, Diciembre...)*

---

## Paso 4: Diseño visual de 1 página (Layout Ejecutivo)
1. **Encabezado superior:** Título *"Análisis Operativo — Consumo Masivo 2025"* + Segmentadores (Slicers) en formato lista desplegable para `Trimestre`, `Region`, `Planta` y `Categoria`.
2. **Fila superior (5 Tarjetas KPI):**
   - `Ingresos Totales`
   - `Margen Bruto %`
   - `Cumplimiento Plan %`
   - `Tasa de Merma %`
   - `OTIF Promedio %`
3. **Fila central (2 Gráficos principales):**
   - *Izquierda (Gráfico de columnas agrupadas y líneas):* Eje X = `Mes`, Eje Y columnas = `Ingresos Totales`, Eje Y línea = `OTIF Promedio %`.
   - *Derecha (Gráfico de barras horizontales):* Eje Y = `Categoria`, Eje X = `Ingresos Totales`, Información sobre herramientas (Tooltips) = `Margen Bruto %` y `Tasa de Merma %`.
4. **Fila inferior (2 Tablas con formato condicional):**
   - *Izquierda:* Matriz por `Planta` mostrando `Cumplimiento Plan %`, `Tasa de Merma %` (formato condicional rojo > 3%), `Disponibilidad Linea %` y `OTIF Promedio %`.
   - *Derecha:* Gráfico de barras por `Incidencia_Operativa` (filtrando `<> "Sin incidencia"`) con `Eventos con Incidencia`.

---

## Paso 5: Capturas para LinkedIn y GitHub
- Guarda el archivo como `powerbi/Dashboard_Consumo_Masivo.pbix`.
- Toma 2 capturas nítidas (vista general + vista filtrada en `Q3` y `Planta Maracaibo` mostrando la anomalía de merma).
- Súbelas a la sección **Proyectos** y **Destacados** de tu LinkedIn.
