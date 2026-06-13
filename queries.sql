-- ============================================================
-- BahiaMotorsDW — Script de referencia para exportar CSVs
-- VS Code + extensión mssql de Microsoft
-- ============================================================
-- USO:
--   1. Ctrl+Shift+P → "MS SQL: Connect" → ingresar credenciales
--   2. Abrir este archivo → F5 para ejecutar sección activa
--   3. Panel resultados → ícono guardar → "Save as CSV"
--   4. Guardar en /honda/data/ con el nombre exacto indicado
-- ============================================================

-- :connect TU-SERVIDOR-SQL
USE BahiaMotorsDW;
GO

-- ── 1. VENTAS POR REGIÓN ─────────────────────────────────────
-- Guardar como: data/ventas_region.csv
EXEC sp_consolidar_ventas_region @periodo = '2025-Q1';
GO

-- ── 2. VENTAS POR VENDEDOR ───────────────────────────────────
-- Guardar como: data/ventas_vendedor.csv
EXEC sp_reporte_ventas_vendedor @año = 2025;
GO

-- ── 3. ROI DE CAMPAÑAS ───────────────────────────────────────
-- Guardar como: data/roi_campanas.csv
EXEC sp_calcular_roi_campañas @periodo = '2025-Q1';
GO

-- ── VERIFICACIÓN RÁPIDA ──────────────────────────────────────
-- Confirmar que las tablas tienen datos antes de exportar:

SELECT TOP 5 * FROM FactVentas   ORDER BY id_venta DESC;
SELECT TOP 5 * FROM FactCampañas ORDER BY id_registro DESC;
SELECT * FROM DimSucursal;
SELECT * FROM DimVendedor WHERE activo = 1;
SELECT * FROM DimCampaña;
GO
