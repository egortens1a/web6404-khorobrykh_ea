const metricsRows = document.getElementById('metrics-rows');
const metricsStatus = document.getElementById('metrics-status');

async function loadMetrics() {
  try {
    const response = await fetch('http://127.0.0.1:8000/metrics', {
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const { data } = await response.json();
    if (!Array.isArray(data) || data.some(row =>
      !Array.isArray(row) || row.length !== 5 ||
      !row.slice(0, 4).every(Number.isFinite) || typeof row[4] !== 'string'
    )) {
      throw new Error('неверный формат данных');
    }

    metricsRows.innerHTML = data.map(row => ModelView.row(row)).join('');
    metricsStatus.textContent = data.length ? `Обновлено в ${new Date().toLocaleTimeString('ru-RU')}` : 'Данных пока нет.';
  } catch (error) {
    metricsStatus.textContent = `Не удалось загрузить метрики (${error.message}).`;
  }
}

loadMetrics();
setInterval(loadMetrics, 5 * 60 * 1000);
