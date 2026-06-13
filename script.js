'use strict';

const COLORS = ['#C40000', '#003366', '#808080', '#1a5276', '#922b21'];

const fmt = {
  currency: new Intl.NumberFormat('es-PA', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }),
  decimal:  new Intl.NumberFormat('es-PA', { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
};

/* ── Timestamp ── */
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('last-updated');
  if (el) el.textContent = new Date().toLocaleTimeString('es-PA');
});

/* ── Error helper ── */
function showError(wrapId, msg) {
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;
  wrap.innerHTML =
    `<div class="error-msg">` +
    `<i class="fas fa-triangle-exclamation"></i>${msg}</div>`;
}

/* ═══════════════════════════════
   KPIs — roi_campanas.csv
═══════════════════════════════ */
function llenarKPIs(data) {
  let totalInversion = 0;
  let totalRetorno   = 0;

  data.forEach(row => {
    totalInversion += +(row.inversion_total) || 0;
    totalRetorno   += +(row.retorno_total)   || 0;
  });

  const roi = totalInversion > 0
    ? ((totalRetorno - totalInversion) / totalInversion) * 100
    : 0;

  animateValue('kpi-roi',       roi,            v => fmt.decimal.format(v) + '%');
  animateValue('kpi-inversion', totalInversion, v => fmt.currency.format(v));
  animateValue('kpi-retorno',   totalRetorno,   v => fmt.currency.format(v));
}

function animateValue(id, target, formatter) {
  const el = document.getElementById(id);
  if (!el) return;
  const duration = 900;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = formatter(target * ease);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ═══════════════════════════════
   Tabla campañas
═══════════════════════════════ */
function renderTablaCampanas(data) {
  const tbody = document.getElementById('tbody-campanas');
  if (!tbody) return;

  tbody.innerHTML = data.map(row => {
    const roi = +(row.roi_porcentaje) || 0;
    const pillClass = roi >= 160 ? 'roi-pill--high' : roi >= 120 ? 'roi-pill--med' : 'roi-pill--low';
    const estado    = roi >= 160 ? 'Excelente' : roi >= 120 ? 'Bueno' : 'Regular';
    return `<tr>
      <td>${row.campaña}</td>
      <td>${row.periodo}</td>
      <td class="num">${fmt.currency.format(+(row.inversion_total))}</td>
      <td class="num">${fmt.currency.format(+(row.retorno_total))}</td>
      <td class="num">${fmt.decimal.format(roi)}%</td>
      <td><span class="roi-pill ${pillClass}">${estado}</span></td>
    </tr>`;
  }).join('');
}

/* ═══════════════════════════════
   Donut — ROI por campaña
═══════════════════════════════ */
function renderDonut(data) {
  const ctx = document.getElementById('chartDonut');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: data.map(r => r.campaña),
      datasets: [{
        data: data.map(r => +(r.retorno_total)),
        backgroundColor: COLORS,
        borderWidth: 2,
        borderColor: '#fff',
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12, padding: 10 } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${fmt.currency.format(ctx.parsed)}`,
          }
        }
      }
    }
  });
}

/* ═══════════════════════════════
   Barras — Ventas por región
═══════════════════════════════ */
function renderBarras(data) {
  const ctx = document.getElementById('chartRegion');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: data.map(r => r.nombre_sucursal),
      datasets: [{
        label: 'Ventas (USD)',
        data: data.map(r => +(r.total_ventas)),
        backgroundColor: data.map((_, i) => COLORS[i % COLORS.length]),
        borderRadius: 5,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#f1f5f9' },
          ticks: { callback: v => fmt.currency.format(v), font: { size: 11 } }
        },
        x: { grid: { display: false } }
      }
    }
  });
}

/* ═══════════════════════════════
   Líneas — Ventas por vendedor
═══════════════════════════════ */
function renderLineas(data) {
  const ctx = document.getElementById('chartVendedor');
  if (!ctx) return;

  const grouped = d3.group(data, d => d.vendedor);
  const periodos = [...new Set(data.map(d => d.periodo))].sort();

  const datasets = [...grouped.entries()].map(([vendedor, rows], i) => {
    const byPeriodo = new Map(rows.map(r => [r.periodo, +(r.total_ventas)]));
    return {
      label: vendedor,
      data: periodos.map(p => byPeriodo.get(p) ?? null),
      borderColor: COLORS[i % COLORS.length],
      backgroundColor: COLORS[i % COLORS.length] + '22',
      tension: 0.4,
      fill: true,
      pointRadius: 5,
      pointHoverRadius: 7,
    };
  });

  new Chart(ctx, {
    type: 'line',
    data: { labels: periodos, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'bottom', labels: { font: { size: 11 }, boxWidth: 12, padding: 12 } },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ${fmt.currency.format(ctx.parsed.y)}` }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#f1f5f9' },
          ticks: { callback: v => fmt.currency.format(v), font: { size: 11 } }
        },
        x: { grid: { display: false } }
      }
    }
  });
}

/* ═══════════════════════════════
   Cumplimiento vendedores
═══════════════════════════════ */
function renderCumplimiento(data) {
  const wrap = document.getElementById('cumplimiento-wrap');
  if (!wrap) return;

  const byVendedor = new Map();
  data.forEach(row => {
    const v = row.vendedor;
    if (!byVendedor.has(v)) byVendedor.set(v, []);
    byVendedor.get(v).push(+(row.cumplimiento_pct) || 0);
  });

  const vendedores = [...byVendedor.entries()].map(([nombre, pcts]) => ({
    nombre,
    avg: pcts.reduce((a, b) => a + b, 0) / pcts.length,
  })).sort((a, b) => b.avg - a.avg);

  wrap.innerHTML = vendedores.map(v => {
    const pct   = Math.min(v.avg, 150);
    const clamp = Math.min(pct, 100);
    const fillClass = v.avg >= 105 ? 'cumpl-bar-fill--hi' : v.avg >= 95 ? 'cumpl-bar-fill--ok' : '';
    return `<div class="cumpl-row">
      <span class="cumpl-name">${v.nombre}</span>
      <div class="cumpl-bar-bg">
        <div class="cumpl-bar-fill ${fillClass}" style="width:${clamp}%"></div>
      </div>
      <span class="cumpl-pct">${fmt.decimal.format(v.avg)}%</span>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════
   Loaders
═══════════════════════════════ */
function cargarROI() {
  d3.csv('data/roi_campanas.csv')
    .then(data => {
      llenarKPIs(data);
      renderDonut(data);
      renderTablaCampanas(data);
    })
    .catch(() => {
      ['kpi-roi', 'kpi-inversion', 'kpi-retorno'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = 'N/D';
      });
      showError('wrap-donut', 'CSV roi_campanas.csv no encontrado.');
      const tbody = document.getElementById('tbody-campanas');
      if (tbody) tbody.innerHTML =
        '<tr><td colspan="6" class="loading-row">CSV no disponible</td></tr>';
    });
}

function cargarRegion() {
  d3.csv('data/ventas_region.csv')
    .then(data => renderBarras(data))
    .catch(() => showError('wrap-region',
      'CSV ventas_region.csv no encontrado. Exporta sp_consolidar_ventas_region desde VS Code.'));
}

function cargarVendedor() {
  d3.csv('data/ventas_vendedor.csv')
    .then(data => {
      renderLineas(data);
      renderCumplimiento(data);
    })
    .catch(() => {
      showError('wrap-vendedor',
        'CSV ventas_vendedor.csv no encontrado. Exporta sp_reporte_ventas_vendedor desde VS Code.');
      const wrap = document.getElementById('cumplimiento-wrap');
      if (wrap) wrap.innerHTML =
        '<div class="error-msg"><i class="fas fa-triangle-exclamation"></i>Datos no disponibles</div>';
    });
}

document.addEventListener('DOMContentLoaded', () => {
  cargarROI();
  cargarRegion();
  cargarVendedor();
});
