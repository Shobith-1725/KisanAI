// ===== KisanAI Officer Dashboard =====
// District heatmap, outbreak alerts, disease charts, reports table

let officerMap = null;
let diseaseDistChart = null;
let healthTrendChart = null;

// Demo farm data points around Mandya, Karnataka
const FARM_REPORTS = [
  { id:1, farmer:'Ramesh K.', village:'Srirangapatna', lat:12.4181, lng:76.6947, crop:'Rice', disease:'Rice Blast', severity:8, date:'2026-04-28', status:'pending' },
  { id:2, farmer:'Lakshmi N.', village:'Srirangapatna', lat:12.4225, lng:76.6890, crop:'Rice', disease:'Rice Blast', severity:7, date:'2026-04-28', status:'pending' },
  { id:3, farmer:'Kumar S.', village:'Srirangapatna', lat:12.4150, lng:76.7010, crop:'Rice', disease:'Rice Blast', severity:9, date:'2026-04-27', status:'pending' },
  { id:4, farmer:'Gowda R.', village:'Pandavapura', lat:12.4890, lng:76.6650, crop:'Rice', disease:'Rice Brown Spot', severity:5, date:'2026-04-27', status:'resolved' },
  { id:5, farmer:'Manjula D.', village:'Pandavapura', lat:12.4950, lng:76.6720, crop:'Tomato', disease:'Late Blight', severity:6, date:'2026-04-26', status:'pending' },
  { id:6, farmer:'Raju M.', village:'Maddur', lat:12.5820, lng:77.0440, crop:'Wheat', disease:'Wheat Rust', severity:7, date:'2026-04-26', status:'resolved' },
  { id:7, farmer:'Savitha B.', village:'Maddur', lat:12.5780, lng:77.0380, crop:'Rice', disease:'Healthy', severity:0, date:'2026-04-25', status:'resolved' },
  { id:8, farmer:'Nagaraj P.', village:'Nagamangala', lat:12.8200, lng:76.7590, crop:'Mango', disease:'Anthracnose', severity:6, date:'2026-04-25', status:'pending' },
  { id:9, farmer:'Puttaswamy H.', village:'Mandya Town', lat:12.5218, lng:76.8951, crop:'Cotton', disease:'Powdery Mildew', severity:4, date:'2026-04-24', status:'resolved' },
  { id:10, farmer:'Shivamma G.', village:'Mandya Town', lat:12.5280, lng:76.9010, crop:'Rice', disease:'Rice Blast', severity:8, date:'2026-04-24', status:'pending' },
  { id:11, farmer:'Suresh T.', village:'Srirangapatna', lat:12.4200, lng:76.6960, crop:'Rice', disease:'Rice Blast', severity:7, date:'2026-04-23', status:'pending' },
  { id:12, farmer:'Venu G.', village:'Srirangapatna', lat:12.4130, lng:76.6930, crop:'Rice', disease:'Rice Blast', severity:6, date:'2026-04-23', status:'pending' },
  { id:13, farmer:'Anitha K.', village:'K.R. Pet', lat:12.6600, lng:76.4900, crop:'Sugarcane', disease:'Healthy', severity:0, date:'2026-04-22', status:'resolved' },
  { id:14, farmer:'Basavaraj L.', village:'Srirangapatna', lat:12.4170, lng:76.6985, crop:'Rice', disease:'Rice Blast', severity:8, date:'2026-04-22', status:'pending' },
];

function initOfficerDashboard() {
  renderOfficerMap();
  renderDiseaseDistribution();
  renderHealthTrend();
  renderReportsTable();
  setupOfficerActions();
}

// ===== LEAFLET MAP WITH MARKERS =====
function renderOfficerMap() {
  const mapEl = document.getElementById('officer-map');
  if (!mapEl) return;

  // Destroy existing map
  if (officerMap) { officerMap.remove(); officerMap = null; }

  officerMap = L.map('officer-map').setView([12.52, 76.85], 11);

  // Dark tile layer
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap © CARTO',
    maxZoom: 18
  }).addTo(officerMap);

  // Add farm markers
  FARM_REPORTS.forEach(farm => {
    const color = farm.severity === 0 ? '#10b981'
      : farm.severity <= 4 ? '#f59e0b'
      : farm.severity <= 6 ? '#f97316'
      : '#ef4444';

    const marker = L.circleMarker([farm.lat, farm.lng], {
      radius: farm.severity === 0 ? 6 : 6 + farm.severity,
      fillColor: color,
      color: color,
      fillOpacity: 0.7,
      weight: 2
    }).addTo(officerMap);

    marker.bindPopup(`
      <div style="font-family:Inter;font-size:13px;min-width:180px;">
        <strong>${farm.farmer}</strong><br>
        📍 ${farm.village}<br>
        🌾 ${farm.crop} — <span style="color:${color};font-weight:700;">${farm.disease}</span><br>
        Severity: ${'🔴'.repeat(Math.min(farm.severity, 5))}${'⚪'.repeat(Math.max(0, 5 - farm.severity))} (${farm.severity}/10)<br>
        📅 ${farm.date}
      </div>
    `);
  });

  // Draw outbreak cluster circle around Srirangapatna
  L.circle([12.418, 76.695], {
    radius: 2500,
    color: '#ef4444',
    fillColor: '#ef4444',
    fillOpacity: 0.08,
    weight: 2,
    dashArray: '8 4'
  }).addTo(officerMap).bindPopup('<strong>⚠️ OUTBREAK CLUSTER</strong><br>Rice Blast — 7 cases in 5km radius');

  // Fix map rendering after tab switch
  setTimeout(() => officerMap.invalidateSize(), 300);
}

// ===== DISEASE DISTRIBUTION CHART =====
function renderDiseaseDistribution() {
  const ctx = document.getElementById('disease-dist-chart');
  if (!ctx) return;
  if (diseaseDistChart) diseaseDistChart.destroy();

  // Count diseases from reports
  const counts = {};
  FARM_REPORTS.forEach(f => {
    counts[f.disease] = (counts[f.disease] || 0) + 1;
  });

  const labels = Object.keys(counts);
  const data = Object.values(counts);
  const colors = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#10b981', '#f97316', '#06b6d4'];

  diseaseDistChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: '#111827',
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      cutout: '55%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#9ca3af', font: { size: 11 }, padding: 12 }
        }
      }
    }
  });
}

// ===== CROP HEALTH INDEX TREND (3 months) =====
function renderHealthTrend() {
  const ctx = document.getElementById('health-trend-chart');
  if (!ctx) return;
  if (healthTrendChart) healthTrendChart.destroy();

  const labels = [];
  const healthIndex = [];
  const scanCount = [];

  for (let i = 90; i >= 0; i -= 7) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    labels.push(d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }));
    healthIndex.push(randomBetween(55, 92));
    scanCount.push(randomBetween(30, 180));
  }

  healthTrendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Crop Health Index',
          data: healthIndex,
          borderColor: '#10b981', borderWidth: 2,
          backgroundColor: 'rgba(16,185,129,0.1)',
          fill: true, tension: 0.4, yAxisID: 'y',
          pointRadius: 3, pointBackgroundColor: '#10b981'
        },
        {
          label: 'Weekly Scans',
          data: scanCount,
          borderColor: '#3b82f6', borderWidth: 2,
          backgroundColor: 'rgba(59,130,246,0.1)',
          fill: false, tension: 0.3, yAxisID: 'y1',
          pointRadius: 2, borderDash: [4, 4]
        }
      ]
    },
    options: {
      responsive: true,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { labels: { color: '#9ca3af', font: { size: 11 } } } },
      scales: {
        x: { ticks: { color: '#9ca3af', maxTicksLimit: 8 }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: {
          position: 'left', min: 0, max: 100,
          title: { display: true, text: 'Health Index', color: '#10b981' },
          ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' }
        },
        y1: {
          position: 'right', min: 0,
          title: { display: true, text: 'Scans', color: '#3b82f6' },
          ticks: { color: '#9ca3af' }, grid: { display: false }
        }
      }
    }
  });
}

// ===== REPORTS TABLE =====
function renderReportsTable() {
  const tbody = document.getElementById('reports-tbody');
  if (!tbody) return;

  tbody.innerHTML = '';
  FARM_REPORTS.forEach(r => {
    const sevClass = r.severity <= 3 ? 'severity-low' : r.severity <= 6 ? 'severity-mid' : 'severity-high';
    const statusClass = r.status === 'resolved' ? 'status-resolved' : 'status-pending';

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${r.date}</td>
      <td>${r.farmer}</td>
      <td>${r.village}</td>
      <td>${r.crop}</td>
      <td>${r.disease}</td>
      <td><span class="severity-badge ${sevClass}">${r.severity}/10</span></td>
      <td><span class="status-badge ${statusClass}">${r.status}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// ===== OFFICER ACTIONS =====
function setupOfficerActions() {
  // Export PDF
  const pdfBtn = document.getElementById('export-pdf-btn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', () => {
      let tableHTML = '<table><tr><th>Date</th><th>Farmer</th><th>Village</th><th>Crop</th><th>Disease</th><th>Severity</th><th>Status</th></tr>';
      FARM_REPORTS.forEach(r => {
        tableHTML += `<tr><td>${r.date}</td><td>${r.farmer}</td><td>${r.village}</td><td>${r.crop}</td><td>${r.disease}</td><td>${r.severity}/10</td><td>${r.status}</td></tr>`;
      });
      tableHTML += '</table>';
      tableHTML += `<h2>Summary</h2><ul>
        <li>Total Reports: ${FARM_REPORTS.length}</li>
        <li>Active Alerts: ${FARM_REPORTS.filter(r => r.status === 'pending').length}</li>
        <li>Most Common Disease: Rice Blast (${FARM_REPORTS.filter(r => r.disease === 'Rice Blast').length} cases)</li>
        <li>Outbreak Cluster: Srirangapatna (7 cases in 5km radius)</li>
      </ul>`;
      exportToPDF('District Disease Report — Mandya', tableHTML);
    });
  }

  // Alert action
  const alertBtn = document.getElementById('alert-action-btn');
  if (alertBtn) {
    alertBtn.addEventListener('click', () => {
      if (officerMap) {
        officerMap.setView([12.418, 76.695], 14);
      }
    });
  }

  // District selector
  const distSelect = document.getElementById('district-selector');
  if (distSelect) {
    distSelect.addEventListener('change', () => {
      // Re-render with different center for demo
      const centers = {
        mandya: [12.52, 76.85],
        mysuru: [12.30, 76.65],
        hassan: [13.00, 76.10],
        tumkur: [13.34, 77.10]
      };
      const center = centers[distSelect.value] || centers.mandya;
      if (officerMap) officerMap.setView(center, 11);
    });
  }
}

console.log('✅ KisanAI officer dashboard loaded');
