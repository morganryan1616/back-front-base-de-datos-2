# 🏎️ PROMPT DE DESARROLLO — Showcase Bahía Motors + Honda Red
## Proyecto: TIP MD — Etapa 2: Dashboard de Inteligencia de Datos

---

## 🎯 OBJETIVO GENERAL

Construir un dashboard web estático e interactivo que consuma datos
exportados desde SQL Server (via extensión `mssql` de VS Code) y los
visualice con branding corporativo Bahía Motors / Honda.

El entregable final debe funcionar **sin servidor adicional** —
solo con `http-server` o Live Server de VS Code (o equivalente).

---

## 🗂️ ESTRUCTURA DE ARCHIVOS A CREAR

```
/showcase-bahia-motors/
│
├── index.html               ← Dashboard principal (autocontenido)
├── style.css                ← Branding + responsive
├── script.js                ← Carga CSV + inicializa gráficos
│
├── data/
│   ├── ventas_region.csv    ← Exportado desde sp_consolidar_ventas_region
│   ├── ventas_vendedor.csv  ← Exportado desde sp_reporte_ventas_vendedor
│   └── roi_campanas.csv     ← Exportado desde sp_calcular_roi_campañas
│
└── README.md                ← Instrucciones de integración VS Code + mssql
```

---

## 🎨 IDENTIDAD VISUAL (OBLIGATORIO — no cambiar valores)

| Token           | Valor hex   | Uso                              |
|-----------------|-------------|----------------------------------|
| Honda Red       | `#C40000`   | Acentos primarios, CTAs, bordes  |
| Bahía Azul      | `#003366`   | Fondos secundarios, headers      |
| Gris corporativo| `#808080`   | Detalles neutros, textos suaves  |
| Degradado header| `linear-gradient(135deg, #003366, #C40000)` | Headers y cards destacados |
| Blanco          | `#FFFFFF`   | Fondo de contenido               |

**Tipografías:** `Roboto` y `Open Sans` — cargar desde Google Fonts.
**Íconos:** FontAwesome 6 Free (`fas`, `far`).

### Variables CSS a declarar en `:root`:
```css
:root {
  --honda-red:    #C40000;
  --bahia-azul:   #003366;
  --gris-corp:    #808080;
  --grad-header:  linear-gradient(135deg, #003366, #C40000);
  --font-primary: 'Roboto', sans-serif;
  --font-secondary: 'Open Sans', sans-serif;
}
```

---

## 📐 ESTRUCTURA HTML — `index.html`

### 1. `<header>` — Banda corporativa
- Logo ficticio izquierda: texto estilizado "BAHÍA MOTORS" en blanco
  sobre `var(--grad-header)`.
- Subtítulo derecha: `"Inteligencia de Datos · Honda Red Edition"`.
- Altura aprox. 70px, padding horizontal 2rem.

### 2. Sección KPI — 3 cards horizontales (datos de `roi_campanas.csv`)

Cada card contiene:
- Ícono FontAwesome (grande, color `--honda-red`)
- Valor numérico grande (`font-size: 2rem`, `font-weight: 800`)
- Etiqueta descriptiva pequeña (`font-size: 0.75rem`, mayúsculas)
- Borde izquierdo de 4px en `--honda-red`
- Fondo blanco, sombra sutil (`box-shadow: 0 2px 8px rgba(0,0,0,0.08)`)

Cards:
| Card | Ícono FA       | Fuente CSV       | Campo sugerido  |
|------|----------------|------------------|-----------------|
| ROI Total de Campañas | `fa-chart-line` | `roi_campanas.csv` | `roi_porcentaje` |
| Inversión Total       | `fa-dollar-sign`| `roi_campanas.csv` | `inversion_total`|
| Retorno Generado      | `fa-trophy`     | `roi_campanas.csv` | `retorno_total`  |

### 3. Sección de gráficos — 2 columnas en desktop, 1 en móvil

**Gráfico A — Barras: Ventas por Región**
- `canvas id="chartRegion"`
- Fuente: `ventas_region.csv`
- Columnas esperadas: `nombre_sucursal`, `total_ventas`
- Colores de barras: alternar `#C40000`, `#003366`, `#808080`
- Título del card: `"Ventas Consolidadas por Región"`

**Gráfico B — Líneas: Evolución de Ventas por Vendedor**
- `canvas id="chartVendedor"`
- Fuente: `ventas_vendedor.csv`
- Columnas esperadas: `periodo` (mes o trimestre), `vendedor`, `total_ventas`
- Si hay múltiples vendedores → un dataset por vendedor, colores del
  array `['#C40000','#003366','#808080','#1a5276','#922b21']`
- Título del card: `"Evolución de Ventas por Vendedor"`

### 4. Sección "Storytelling Visual" (debajo de gráficos)
Bloque de texto con fondo `--bahia-azul`, texto blanco, padding 3rem.
Contenido fijo:

```
Mensaje principal (H2, blanco):
"Bahía Motors optimiza sus ventas y campañas con inteligencia de datos"

Tres beneficios en flex/grid (ícono + título + descripción):
⚡ Rapidez       — Consultas en tiempo real desde SQL Server
🎯 Precisión     — Datos confiables directamente desde procedimientos almacenados
🤖 Automatización — CSV generados automáticamente, gráficos actualizados al instante
```

### 5. `<footer>`
- Fondo `#1a1a2e`, texto gris claro.
- `"© 2025 Bahía Motors · Powered by SQL Server + Chart.js"`

---

## ⚙️ LÓGICA JS — `script.js`

### Dependencias (CDN — cargar antes del script):
```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<script src="https://d3js.org/d3.v7.min.js"></script>
```

### Flujo de inicialización:
```
DOMContentLoaded
  ├─ cargarROI()       → d3.csv('data/roi_campanas.csv')  → llenarKPIs()
  ├─ cargarRegion()    → d3.csv('data/ventas_region.csv') → renderBarras()
  └─ cargarVendedor()  → d3.csv('data/ventas_vendedor.csv')→ renderLineas()
```

### Función `llenarKPIs(data)`:
- Toma la primera fila del CSV (o suma según lógica)
- Actualiza los 3 elementos `#kpi-roi`, `#kpi-inversion`, `#kpi-retorno`
- Formato moneda: `new Intl.NumberFormat('es-PA', {style:'currency', currency:'USD'})`

### Función `renderBarras(data)`:
```javascript
new Chart(document.getElementById('chartRegion'), {
  type: 'bar',
  data: {
    labels: data.map(r => r.nombre_sucursal),
    datasets: [{
      label: 'Ventas por Región (USD)',
      data: data.map(r => +r.total_ventas),
      backgroundColor: data.map((_, i) =>
        ['#C40000','#003366','#808080'][i % 3]
      )
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});
```

### Función `renderLineas(data)`:
- Agrupar por `vendedor` con `d3.group(data, d => d.vendedor)`
- Un dataset por vendedor
- `type: 'line'`, `tension: 0.4`, `fill: false`

### Manejo de error de carga CSV:
```javascript
d3.csv('data/ventas_region.csv')
  .then(data => renderBarras(data))
  .catch(() => {
    document.getElementById('chartRegion').parentElement
      .innerHTML = '<p class="text-muted text-center py-4">' +
        '<i class="fas fa-exclamation-triangle me-2"></i>' +
        'CSV no encontrado. Exporta el SP desde VS Code.</p>';
  });
```

---

## 📊 DATOS CSV — Esquemas esperados

### `ventas_region.csv`
```
nombre_sucursal,total_ventas,unidades,periodo
Sucursal Norte,125000.00,48,2025-Q1
Sucursal Sur,98500.00,37,2025-Q1
...
```

### `ventas_vendedor.csv`
```
vendedor,periodo,total_ventas,meta,cumplimiento_pct
Juan Pérez,2025-01,32000.00,30000.00,106.7
María López,2025-01,28500.00,30000.00,95.0
...
```

### `roi_campanas.csv`
```
campaña,inversion_total,retorno_total,roi_porcentaje,periodo
Campaña Digital Q1,15000.00,42000.00,180.0,2025-Q1
Campaña Radio Q1,8000.00,19200.00,140.0,2025-Q1
...
```

> Si los SPs reales devuelven columnas con nombres distintos,
> ajustar los `r.nombre_columna` en `script.js` para que coincidan.

---

## 🗄️ INTEGRACIÓN SQL SERVER (VS Code + extensión mssql)

### Pasos en VS Code:

1. Instalar extensión: **SQL Server (mssql)** de Microsoft
2. Conectar al servidor:
   ```
   Ctrl+Shift+P → MS SQL: Connect → ingresar credenciales
   ```
3. Abrir un archivo `.sql` y ejecutar cada SP:
   ```sql
   USE BahiaMotorsDW;
   EXEC sp_consolidar_ventas_region;
   ```
4. En el panel de resultados → clic en el ícono de guardar →
   **Save as CSV** → guardar en `/showcase-bahia-motors/data/`

### Script de referencia (`queries.sql`):
```sql
-- Conexión
-- :connect tu-servidor-sql

USE BahiaMotorsDW;
GO

-- 1. Ventas por región
EXEC sp_consolidar_ventas_region;
GO

-- 2. Ventas por vendedor (mensual/trimestral)
EXEC sp_reporte_ventas_vendedor;
GO

-- 3. ROI de campañas
EXEC sp_calcular_roi_campañas;
GO
```

---

## 📱 RESPONSIVE

```css
/* Desktop: 2 gráficos lado a lado, 3 KPIs en fila */
@media (min-width: 992px) {
  .kpi-grid    { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
  .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
}

/* Tablet */
@media (max-width: 991px) {
  .kpi-grid    { grid-template-columns: 1fr 1fr; }
  .charts-grid { grid-template-columns: 1fr; }
}

/* Móvil */
@media (max-width: 576px) {
  .kpi-grid { grid-template-columns: 1fr; }
  header h1 { font-size: 1.1rem; }
}
```

---

## 📋 `README.md` — Contenido mínimo requerido

```markdown
# Showcase Bahía Motors — Dashboard de Ventas y ROI

## Requisitos
- VS Code con extensión **mssql** instalada
- Acceso a SQL Server con la BD `BahiaMotorsDW`
- Node.js (para `http-server`)

## Pasos
1. Conectar VS Code a SQL Server
2. Ejecutar `queries.sql` y exportar cada resultado como CSV en `/data/`
3. Iniciar servidor local:
   npx http-server . -p 3000 -o
4. Abrir http://localhost:3000

## Notas
- Los archivos CSV deben mantener exactamente los nombres indicados.
- Si los SPs tienen columnas distintas, editar los mapeos en `script.js`.
```

---

## ✅ CRITERIOS DE VALIDACIÓN

Al abrir `index.html` con servidor local:

- [ ] Los 3 cards de KPI muestran valores numéricos (no "—" ni undefined)
- [ ] El gráfico de barras renderiza sin errores de consola
- [ ] El gráfico de líneas renderiza con al menos 1 dataset
- [ ] Los colores coinciden con `#C40000` y `#003366`
- [ ] El mensaje de marketing es visible y legible en mobile
- [ ] Si un CSV no existe, se muestra mensaje de error amigable (no crash)
- [ ] No hay rutas absolutas hardcodeadas — todo usa rutas relativas

---

## 🚫 RESTRICCIONES

- No usar frameworks CSS externos (Bootstrap u otros) — solo `style.css` propio
- No usar `fetch()` sin servidor local (protocolo `file://` bloquea CORS);
  siempre correr con `http-server` o Live Server
- No usar `var` en JavaScript — solo `const` y `let`
- No inline-styles en HTML — toda regla va en `style.css`
