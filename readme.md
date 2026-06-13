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