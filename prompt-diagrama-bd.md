# 🗄️ PROMPT DE DESARROLLO — Diagrama de Flujo de Base de Datos
## Proyecto: TIP MD — BahiaMotorsDW · Arquitectura de Datos

---

## 🎯 OBJETIVO GENERAL

Construir una página web interactiva (`diagrama.html`) que represente
visualmente la **arquitectura completa de la base de datos BahiaMotorsDW**
y el **flujo de datos** desde SQL Server hasta el dashboard del usuario final.

El entregable debe funcionar como página estática sin dependencias de servidor
adicionales. Debe compartir el design system (`style.css`) del dashboard
principal y ser navegable desde `index.html`.

---

## 🗂️ ESTRUCTURA DE ARCHIVOS

```
/honda/
│
├── diagrama.html        ← Página del diagrama (ENTREGABLE PRINCIPAL)
├── style.css            ← Design system compartido (ya existe)
├── index.html           ← Dashboard principal (ya existe)
│
└── (sin archivos de datos adicionales — el diagrama es estático)
```

---

## 🎨 IDENTIDAD VISUAL (OBLIGATORIO — no cambiar valores)

| Token            | Valor hex                                    | Uso en el diagrama               |
|------------------|----------------------------------------------|----------------------------------|
| Honda Red        | `#C40000`                                    | Nodos Fact, flechas, acento PKs  |
| Bahía Azul       | `#003366`                                    | Nodos DB Server, cabeceras       |
| Gris corporativo | `#808080`                                    | Conectores, texto secundario     |
| Azul dimension   | `#3b82f6`                                    | Nodos Dim, FKs                   |
| Verde CSV        | `#16a34a`                                    | Nodos de exportación CSV         |
| Amarillo SP      | `#d97706`                                    | Nodos Stored Procedures          |
| Violeta Frontend | `#9333ea`                                    | Nodos de librerías JS            |
| Degradado header | `linear-gradient(135deg, #003366, #C40000)`  | Header sticky                    |

**Tipografías:** `Roboto` (títulos/valores) y `Open Sans` (texto) — Google Fonts.
**Íconos:** FontAwesome 6 Free.
**Sin frameworks CSS externos** — solo CSS propio.

---

## 📐 ESTRUCTURA HTML — `diagrama.html`

### 1. `<header>` — Sticky, idéntico al de `index.html`
- Logo `BAHÍA MOTORS` + tag `Honda Red Edition`
- Nav con dos enlaces: `Dashboard (index.html)` y `Diagrama BD (diagrama.html · activo)`
- Badge de estado: `"Arquitectura"` (sin indicador Live)

### 2. Sistema de pestañas — 3 tabs

```
[ Flujo de Datos ]  [ Esquema Relacional ]  [ Stored Procedures ]
```

Cada tab activa/oculta su panel sin recarga de página.
Tab activo: borde inferior `#C40000`, texto `#C40000`.
Tab inactivo: texto gris, hover azul.

### 3. Tab 1 — `"Flujo de Datos"`

Diagrama vertical de **7 capas** conectadas con flechas descendentes.
Cada capa tiene:
- **Etiqueta de capa** en mayúsculas pequeñas con línea decorativa a la derecha
- **Nodos** en `display: flex; gap: 1rem` (se adaptan a 1 columna en mobile)
- **Conector entre capas**: zona de 36px de alto con flecha circular central

#### Capas y nodos:

| # | Etiqueta | Nodos | Estilo nodo |
|---|----------|-------|-------------|
| 1 | Motor de Base de Datos | `SQL Server · BahiaMotorsDW` (1 nodo ancho completo) | Fondo `#003366`, texto blanco, ícono `fa-database` 2.5rem, pills con "6 Tablas / 3 SPs / Star Schema" |
| 2 | Tablas del Data Warehouse | `DimFecha`, `DimSucursal`, `DimVendedor`, `DimCampaña`, `FactVentas`, `FactCampañas` | Fondo `#eff6ff` borde `#bfdbfe` para Dim; Fondo `#fee2e2` borde `#fca5a5` para Fact |
| 3 | Stored Procedures | `sp_consolidar_ventas_region`, `sp_reporte_ventas_vendedor`, `sp_calcular_roi_campañas` | Fondo `#fefce8` borde `#fde68a`, ícono `fa-gear`, muestra JOIN fuente en texto pequeño |
| 4 | Exportación CSV | `ventas_region.csv`, `ventas_vendedor.csv`, `roi_campanas.csv` | Fondo `#f0fdf4` borde `#86efac`, ícono `fa-file-csv` grande, lista de columnas como chips |
| 5 | Librerías Frontend | `D3.js v7`, `Chart.js v4`, `FontAwesome 6` | Fondo `#fdf4ff` borde `#d8b4fe`, íconos representativos por librería |
| 6 | Componentes Dashboard | `KPI Cards`, `Gráfico Barras`, `Gráfico Líneas`, `Gráfico Donut`, `Tabla Campañas` | Fondo `#fff7ed` borde `#fed7aa`, ícono por tipo de componente |
| 7 | Usuario Final | `Navegador Web` (1 nodo ancho completo) | Fondo `#f8fafc` borde `#e2e8f0`, ícono `fa-globe` |

#### Conectores entre capas:
- Zona de 36px de altura entre cada par de capas
- Línea vertical centrada con degradado `#e2e8f0 → #C40000 → #e2e8f0`
- Círculo central de 28px, borde `2px solid #C40000`, ícono `fa-chevron-down` en rojo
- Sombra sutil `box-shadow: 0 2px 6px rgba(196,0,0,.2)`

### 4. Tab 2 — `"Esquema Relacional (Star Schema)"`

Visualización del modelo **Star Schema** de `BahiaMotorsDW`.

#### Leyenda (arriba del diagrama):
```
● Fact Table  ● Dimension Table  ● PK — Clave Primaria  ● FK — Clave Foránea  ● Atributo
```

#### Layout con CSS Grid — `grid-template-areas`:
```
". dim-fecha . dim-suc ."
"dim-vend . fact-ventas . dim-camp"
". . fact-camp . ."
```
`grid-template-columns: 1fr .2fr 1.1fr .2fr 1fr`

Las áreas vacías (`.`) son las "líneas de relación" visuales — se dibujan
con un `<svg>` superpuesto en `position: absolute` sobre el grid.

#### Tablas del esquema:

**`DimFecha`** (Dimension · azul)
```
PK  id_fecha       INT
    fecha          DATE
    año            INT
    mes            INT
    trimestre      INT
    periodo        VARCHAR(10)
```

**`DimSucursal`** (Dimension · azul)
```
PK  id_sucursal      INT
    nombre_sucursal  VARCHAR(80)
    region           VARCHAR(40)
    ciudad           VARCHAR(60)
    zona_geografica  VARCHAR(20)
```

**`DimVendedor`** (Dimension · azul)
```
PK  id_vendedor    INT
FK  id_sucursal    INT
    nombre         VARCHAR(60)
    apellido       VARCHAR(60)
    meta_mensual   DECIMAL(12,2)
    activo         BIT
```

**`DimCampaña`** (Dimension · azul)
```
PK  id_campaña     INT
    nombre_campaña VARCHAR(100)
    tipo           VARCHAR(30)
    canal          VARCHAR(30)
    fecha_inicio   DATE
    fecha_fin      DATE
```

**`FactVentas`** (Fact · rojo · centro del star)
```
PK  id_venta       BIGINT
FK  id_fecha       INT     → DimFecha
FK  id_sucursal    INT     → DimSucursal
FK  id_vendedor    INT     → DimVendedor
    monto          DECIMAL(12,2)
    unidades       INT
    tipo_venta     VARCHAR(20)
```

**`FactCampañas`** (Fact · rojo)
```
PK  id_registro    BIGINT
FK  id_campaña     INT     → DimCampaña
FK  id_fecha       INT     → DimFecha
    inversion      DECIMAL(12,2)
    retorno        DECIMAL(12,2)
    impresiones    INT
```

#### Cabeceras de tabla:
- **Fact**: fondo `#C40000`, texto blanco, ícono `fa-receipt` / `fa-chart-pie`
- **Dim**: fondo `#3b82f6`, texto blanco, ícono correspondiente

#### Sección de Relaciones (debajo del grid):
Lista de 6 relaciones en grid de 2 columnas:
```
[N:1]  FactVentas.id_fecha      →  DimFecha.id_fecha
[N:1]  FactVentas.id_sucursal   →  DimSucursal.id_sucursal
[N:1]  FactVentas.id_vendedor   →  DimVendedor.id_vendedor
[N:1]  DimVendedor.id_sucursal  →  DimSucursal.id_sucursal
[N:1]  FactCampañas.id_campaña  →  DimCampaña.id_campaña
[N:1]  FactCampañas.id_fecha    →  DimFecha.id_fecha
```

### 5. Tab 3 — `"Stored Procedures"`

#### Tarjetas de SP (3 cards, grid responsive):
Cada card muestra:
- **Cabecera**: `fondo #fefce8`, nombre del SP en monospace, ícono `fa-gear`
- **Cuerpo**: pasos numerados con círculos azul oscuro `#003366`

**`sp_consolidar_ventas_region`**:
1. JOIN `FactVentas` con `DimSucursal` por `id_sucursal`
2. JOIN con `DimFecha` filtrando por `@periodo`
3. `GROUP BY nombre_sucursal` → `SUM(monto)`, `SUM(unidades)`
4. Retorna: `nombre_sucursal, total_ventas, unidades, periodo`
5. Exportar como `ventas_region.csv` en VS Code → mssql

**`sp_reporte_ventas_vendedor`**:
1. JOIN `FactVentas` con `DimVendedor` por `id_vendedor`
2. JOIN con `DimFecha` extrayendo `año` y `mes`
3. `GROUP BY vendedor, periodo` → `SUM(monto)`
4. Calcular `cumplimiento_pct = (total_ventas / meta) * 100`
5. Retorna: `vendedor, periodo, total_ventas, meta, cumplimiento_pct`

**`sp_calcular_roi_campañas`**:
1. JOIN `FactCampañas` con `DimCampaña` por `id_campaña`
2. JOIN con `DimFecha` agrupando por `@periodo`
3. `SUM(inversion)`, `SUM(retorno)` por campaña
4. Calcular `roi_porcentaje = ((retorno - inversion) / inversion) * 100`
5. Retorna: `campaña, inversion_total, retorno_total, roi_porcentaje, periodo`

#### Bloque SQL de referencia (debajo de los cards):
Fondo `#1e293b` (dark), syntax highlighting con colores:
- Comentarios: `#94a3b8`
- Keywords (`EXEC`, `USE`): `#60a5fa`
- Parámetros (`@periodo`): `#fbbf24`
- Strings/valores: `#4ade80`

```sql
-- :connect TU-SERVIDOR-SQL
USE BahiaMotorsDW;
GO

-- 1. Ventas por región (→ ventas_region.csv)
EXEC sp_consolidar_ventas_region @periodo = '2025-Q1';
GO

-- 2. Ventas por vendedor (→ ventas_vendedor.csv)
EXEC sp_reporte_ventas_vendedor @año = 2025;
GO

-- 3. ROI de campañas (→ roi_campanas.csv)
EXEC sp_calcular_roi_campañas @periodo = '2025-Q1';
GO
```

### 6. `<footer>`
- Fondo `#1a1a2e`, texto `#70708a`
- `"© 2025 Bahía Motors · Diagrama de Arquitectura BahiaMotorsDW"`
- Enlace `"Ver Dashboard"` a la derecha

---

## ⚙️ LÓGICA JS — Solo tab switching (inline en `diagrama.html`)

```javascript
function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-panel')
    .forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.dtab-btn')
    .forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  btn.classList.add('active');
}
```

**No se requiere D3.js ni Chart.js** en esta página.
**No se cargan CSVs** — todos los datos son estáticos en el HTML.

---

## 🎨 ESTILOS CSS CLAVE

### Nodos del diagrama de flujo:

```css
/* Base de todos los nodos */
.fnode {
  border-radius: 8px;
  padding: .85rem 1.1rem;
  transition: .2s ease;
}
.fnode:hover { transform: translateY(-3px); box-shadow: 0 6px 20px rgba(0,0,0,.12); }

/* Nodo SQL Server */
.fnode--db {
  background: linear-gradient(135deg, #003366, #0a4a8a);
  color: #fff; flex: 1; display: flex; align-items: center; gap: 1.25rem;
}

/* Nodo tabla Dimensión */
.fnode--table-dim { background: #eff6ff; border: 1.5px solid #bfdbfe; color: #1e3a5f; }

/* Nodo tabla Hecho */
.fnode--table-fact { background: #fff1f2; border: 1.5px solid #fca5a5; color: #7f1d1d; }

/* Nodo Stored Procedure */
.fnode--sp { background: #fefce8; border: 1.5px solid #fde68a; color: #78350f; }

/* Nodo CSV */
.fnode--csv { background: #f0fdf4; border: 1.5px solid #86efac; color: #14532d; }

/* Nodo librería frontend */
.fnode--lib { background: #fdf4ff; border: 1.5px solid #d8b4fe; color: #581c87; }

/* Nodo componente dashboard */
.fnode--vis { background: #fff7ed; border: 1.5px solid #fed7aa; color: #7c2d12; }

/* Nodo usuario final */
.fnode--user { background: #f8fafc; border: 1.5px solid #e2e8f0; }
```

### Conector de capas:

```css
.flow-connector-zone {
  display: flex; justify-content: center; align-items: center; height: 36px;
  position: relative;
}
.flow-connector-zone::before {
  content: ''; position: absolute; top: 0; bottom: 0; left: 50%;
  width: 2px;
  background: linear-gradient(to bottom, #e2e8f0, #C40000 50%, #e2e8f0);
  opacity: .5;
}
.arrow-down {
  width: 28px; height: 28px;
  background: #fff; border: 2px solid #C40000; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  color: #C40000; font-size: .75rem; position: relative; z-index: 1;
  box-shadow: 0 2px 6px rgba(196,0,0,.2);
}
```

### Tabla ER:

```css
.er-table-head--fact { background: #C40000; color: #fff; }
.er-table-head--dim  { background: #3b82f6; color: #fff; }
.er-key--pk { background: #fee2e2; color: #C40000; }
.er-key--fk { background: #dbeafe; color: #1d4ed8; }
.er-fname   { font-family: monospace; }
.er-ftype   { font-family: monospace; font-size: .65rem; color: #94a3b8; margin-left: auto; }
```

---

## 📱 RESPONSIVE

```css
/* Desktop: flujo horizontal, star schema grid completo */
@media (min-width: 901px) {
  .flow-nodes { flex-direction: row; }
  .er-star    { grid-template-columns: 1fr .2fr 1.1fr .2fr 1fr; }
}

/* Tablet: 2 columnas en star schema */
@media (max-width: 900px) {
  .er-star { grid-template-areas: none; grid-template-columns: 1fr 1fr; }
}

/* Móvil: todo en 1 columna */
@media (max-width: 600px) {
  .flow-nodes { flex-direction: column; }
  .er-star    { grid-template-columns: 1fr; }
  header      { height: 56px; }
}
```

---

## 📊 MODELO COMPLETO DE LA BD — Referencia

### Descripción del Star Schema

```
                    ┌─────────────┐
                    │  DimFecha   │
                    │  PK:id_fecha│
                    └──────┬──────┘
                           │ FK
          ┌────────────────┼────────────────┐
          │                │                │
  ┌───────┴──────┐  ┌──────┴──────┐  ┌─────┴────────┐
  │ DimVendedor  │  │  FactVentas │  │ DimSucursal  │
  │ PK:id_vend   ├──┤ FK:id_vend  ├──┤ PK:id_suc    │
  │ FK:id_suc    │  │ FK:id_fecha │  └──────────────┘
  └──────────────┘  │ FK:id_suc   │
                    │ monto,units │
                    └─────────────┘

  ┌──────────────┐  ┌─────────────┐
  │  DimCampaña  │  │FactCampañas │
  │ PK:id_camp   ├──┤ FK:id_camp  │
  └──────────────┘  │ FK:id_fecha │
                    │ inv, retorno│
                    └─────────────┘
```

### Flujo de datos completo

```
SQL Server: BahiaMotorsDW
  │
  ├── DimFecha + DimSucursal + DimVendedor + FactVentas
  │        │
  │        ├─→ sp_consolidar_ventas_region  ──→ ventas_region.csv   ──→ renderBarras()
  │        └─→ sp_reporte_ventas_vendedor   ──→ ventas_vendedor.csv ──→ renderLineas() + renderCumplimiento()
  │
  └── DimCampaña + DimFecha + FactCampañas
           │
           └─→ sp_calcular_roi_campañas     ──→ roi_campanas.csv    ──→ llenarKPIs() + renderDonut() + renderTablaCampanas()
```

---

## ✅ CRITERIOS DE VALIDACIÓN

Al abrir `diagrama.html` con servidor local:

- [ ] Los 3 tabs son clickeables y muestran/ocultan su panel correctamente
- [ ] Tab "Flujo de Datos": 7 capas visibles de arriba a abajo con conectores
- [ ] Cada nodo tiene ícono, título y descripción legibles
- [ ] Tab "Esquema Relacional": las 6 tablas muestran campos con tipo de dato
- [ ] Los tags `PK` (rojo) y `FK` (azul) son visualmente distinguibles
- [ ] Tab "Stored Procedures": pasos numerados + bloque SQL con colores
- [ ] El diagrama es responsive: en mobile los nodos se apilan verticalmente
- [ ] Los colores coinciden exactamente con `#C40000` y `#003366`
- [ ] El header es sticky y la navegación lleva de vuelta a `index.html`
- [ ] No hay errores en la consola del navegador

---

## 🚫 RESTRICCIONES

- **No usar** Chart.js ni D3.js en esta página — el diagrama es HTML/CSS puro
- **No usar** frameworks CSS (Bootstrap u otros)
- **No usar** `var` en JavaScript — solo `const` y `let`
- **No usar** inline styles en el HTML — toda regla CSS va en `style.css` o `<style>` interno
- **No usar** imágenes externas — todos los íconos son FontAwesome
- El diagrama debe funcionar **sin conexión a internet** excepto CDNs (Google Fonts, FA)
- **No hardcodear** rutas absolutas — siempre rutas relativas

---

## 🔗 NAVEGACIÓN ENTRE PÁGINAS

```
index.html  ←──────────────────────────────────────→  diagrama.html
   Header nav: "Diagrama BD"                         Header nav: "Dashboard"
   Footer link: "Ver Diagrama BD"                    Footer link: "Ver Dashboard"
```

Ambas páginas deben poder abrirse directamente desde el servidor local sin depender de la otra.
