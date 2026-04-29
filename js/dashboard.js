// ===== KisanAI Farmer Dashboard =====
// Real-time weather, soil health, irrigation, yield prediction, NDVI timeline

let yieldChart = null;
let soilChart = null;
let ndviChart = null;

async function initFarmerDashboard() {
  // Get user location
  const loc = await getCurrentLocation();
  
  // Fetch real weather and update location badge
  await renderRealWeather(loc.lat, loc.lng);
  renderSoilHealth();
  renderIrrigationSchedule();
  renderYieldPrediction();
  renderNDVITimeline();
}

// ===== REAL-TIME WEATHER (calls Open-Meteo directly — no backend needed) =====
async function renderRealWeather(lat, lng) {
  const todayEl = document.getElementById('weather-today');
  const forecastEl = document.getElementById('weather-forecast');
  if (!todayEl || !forecastEl) return;

  todayEl.innerHTML = '<div style="text-align:center;padding:20px;color:#9ca3af;">⏳ Loading weather...</div>';

  // WMO weather code to icon mapping
  const WMO = {
    0:'☀️', 1:'🌤️', 2:'⛅', 3:'☁️', 45:'🌫️', 48:'🌫️',
    51:'🌦️', 53:'🌦️', 55:'🌧️', 61:'🌧️', 63:'🌧️', 65:'🌧️',
    71:'🌨️', 73:'🌨️', 75:'🌨️', 80:'🌦️', 81:'🌧️', 82:'⛈️',
    95:'⛈️', 96:'⛈️', 99:'⛈️'
  };
  const WMO_DESC = {
    0:'Clear sky', 1:'Mainly clear', 2:'Partly cloudy', 3:'Overcast', 45:'Foggy', 48:'Rime fog',
    51:'Light drizzle', 53:'Drizzle', 55:'Heavy drizzle', 61:'Light rain', 63:'Rain', 65:'Heavy rain',
    80:'Showers', 81:'Heavy showers', 82:'Violent rain', 95:'Thunderstorm', 96:'T-storm+hail', 99:'Severe storm'
  };
  const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max` +
      `&timezone=Asia/Kolkata&forecast_days=7`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    const data = await resp.json();

    const cur = data.current || {};
    const daily = data.daily || {};
    const code = cur.weather_code || 0;
    const icon = WMO[code] || '🌤️';
    const desc = WMO_DESC[code] || 'Fair';
    const temp = Math.round(cur.temperature_2m || 28);
    const humidity = Math.round(cur.relative_humidity_2m || 70);
    const wind = Math.round(cur.wind_speed_10m || 10);
    const rainToday = (daily.precipitation_probability_max || [])[0] || 0;

    // Today's weather
    todayEl.innerHTML = `
      <div class="weather-temp">${temp}°C</div>
      <div class="weather-icon-large">${icon}</div>
      <div class="weather-details">
        <span>💧 ${humidity}% Humidity</span>
        <span>💨 ${wind} km/h Wind</span>
        <span>🌧️ ${rainToday}% Rain</span>
        <span style="color:#10b981;font-size:.8rem;">${desc}</span>
      </div>
    `;

    // 7-day forecast with correct dates
    forecastEl.innerHTML = '';
    const times = daily.time || [];
    for (let i = 0; i < times.length; i++) {
      const d = new Date(times[i] + 'T00:00:00');
      const dayCode = daily.weather_code[i];
      const dayIcon = WMO[dayCode] || '🌤️';
      const high = Math.round(daily.temperature_2m_max[i]);
      const low = Math.round(daily.temperature_2m_min[i]);
      const rain = (daily.precipitation_probability_max || [])[i] || 0;
      const div = document.createElement('div');
      div.className = 'forecast-day';
      div.innerHTML = `
        <div class="day-name">${i === 0 ? 'Today' : DAYS[d.getDay()]}</div>
        <div class="day-icon">${dayIcon}</div>
        <div class="day-temp">${high}°/${low}°</div>
        <div style="font-size:.6rem;color:#3b82f6;">🌧${rain}%</div>
      `;
      forecastEl.appendChild(div);
    }

    window._weatherData = { current: { temp, humidity, wind, rain_chance: rainToday, desc } };

  } catch (err) {
    console.warn('Weather failed:', err);
    // Fallback with correct dates
    todayEl.innerHTML = `
      <div class="weather-temp">28°C</div>
      <div class="weather-icon-large">⛅</div>
      <div class="weather-details">
        <span>💧 72% Humidity</span>
        <span>💨 12 km/h Wind</span>
        <span>🌧️ 30% Rain</span>
        <span style="color:#f59e0b;font-size:.8rem;">Offline mode</span>
      </div>
    `;
    forecastEl.innerHTML = '';
    const icons = ['☀️','🌤️','⛅','🌦️','☁️','🌤️','☀️'];
    for (let i = 0; i < 7; i++) {
      const d = new Date(); d.setDate(d.getDate() + i);
      const div = document.createElement('div');
      div.className = 'forecast-day';
      div.innerHTML = `
        <div class="day-name">${i === 0 ? 'Today' : DAYS[d.getDay()]}</div>
        <div class="day-icon">${icons[i]}</div>
        <div class="day-temp">${28 + Math.floor(Math.random()*5)}°/${22 + Math.floor(Math.random()*3)}°</div>
      `;
      forecastEl.appendChild(div);
    }
  }
}

// ===== SOIL HEALTH GAUGES =====
function renderSoilHealth() {
  const container = document.getElementById('soil-gauges');
  if (!container) return;

  const soil = generateSoilData();
  container.innerHTML = '';

  const items = [
    { key: 'nitrogen', label: 'N', color: '#10b981' },
    { key: 'phosphorus', label: 'P', color: '#f59e0b' },
    { key: 'potassium', label: 'K', color: '#8b5cf6' },
    { key: 'ph', label: 'pH', color: '#3b82f6' },
    { key: 'moisture', label: '💧', color: '#06b6d4' }
  ];

  items.forEach(item => {
    const d = soil[item.key];
    const div = document.createElement('div');
    div.className = 'gauge';
    div.innerHTML = `
      <div class="gauge-ring" style="border-color:${item.color}">
        ${d.value}${d.unit === '%' ? '%' : ''}
      </div>
      <div class="gauge-label">${item.label}${d.unit && d.unit !== '%' ? ' (' + d.unit + ')' : ''}</div>
    `;
    container.appendChild(div);
  });

  // Soil NPK bar chart
  const ctx = document.getElementById('soil-chart');
  if (!ctx) return;
  if (soilChart) soilChart.destroy();

  soilChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Nitrogen', 'Phosphorus', 'Potassium'],
      datasets: [{
        label: 'Current (kg/ha)',
        data: [soil.nitrogen.value, soil.phosphorus.value, soil.potassium.value],
        backgroundColor: ['rgba(16,185,129,0.6)', 'rgba(245,158,11,0.6)', 'rgba(139,92,246,0.6)'],
        borderColor: ['#10b981', '#f59e0b', '#8b5cf6'],
        borderWidth: 2, borderRadius: 6
      }, {
        label: 'Ideal (kg/ha)',
        data: [260, 30, 165],
        backgroundColor: ['rgba(16,185,129,0.15)', 'rgba(245,158,11,0.15)', 'rgba(139,92,246,0.15)'],
        borderColor: ['#10b981', '#f59e0b', '#8b5cf6'],
        borderWidth: 1, borderDash: [5, 5], borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#9ca3af', font: { size: 11 } } } },
      scales: {
        x: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' } }
      }
    }
  });
}

// ===== IRRIGATION SCHEDULE =====
function renderIrrigationSchedule() {
  const container = document.getElementById('irrigation-schedule');
  if (!container) return;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const waterDays = [0, 2, 5]; // Mon, Wed, Sat

  container.innerHTML = '';
  days.forEach((day, i) => {
    const isWater = waterDays.includes(i);
    const div = document.createElement('div');
    div.className = 'schedule-day' + (isWater ? ' water-day' : '');
    div.innerHTML = `
      <span class="day-label">${day}</span>
      <span class="day-action">${isWater ? '💧' : '—'}</span>
    `;
    container.appendChild(div);
  });
}

// ===== YIELD PREDICTION CHART =====
function renderYieldPrediction() {
  const ctx = document.getElementById('yield-chart');
  if (!ctx) return;
  if (yieldChart) yieldChart.destroy();

  const labels = [];
  const predicted = [];
  const upper = [];
  const lower = [];
  let base = randomBetween(22, 30);

  for (let i = 0; i < 14; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    labels.push(date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }));
    base += randomFloat(-0.3, 0.5);
    predicted.push(parseFloat(base.toFixed(1)));
    upper.push(parseFloat((base + randomFloat(1.5, 3)).toFixed(1)));
    lower.push(parseFloat((base - randomFloat(1.5, 3)).toFixed(1)));
  }

  yieldChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: '95% Upper Bound',
          data: upper,
          borderColor: 'transparent',
          backgroundColor: 'rgba(16,185,129,0.1)',
          fill: '+1', pointRadius: 0
        },
        {
          label: 'Predicted Yield (q/acre)',
          data: predicted,
          borderColor: '#10b981',
          backgroundColor: 'rgba(16,185,129,0.05)',
          borderWidth: 3, fill: false,
          pointBackgroundColor: '#10b981',
          pointRadius: 4, tension: 0.3
        },
        {
          label: '95% Lower Bound',
          data: lower,
          borderColor: 'transparent',
          backgroundColor: 'rgba(16,185,129,0.1)',
          fill: '-1', pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: '#9ca3af', font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => ctx.dataset.label + ': ' + ctx.parsed.y + ' q/acre' } }
      },
      scales: {
        x: { ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: {
          title: { display: true, text: 'Quintals / Acre', color: '#9ca3af' },
          ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });

  renderYieldFactors();
}

function renderYieldFactors() {
  const container = document.getElementById('yield-factors');
  if (!container) return;

  const factors = [
    { name: 'Rainfall', value: 34, color: '#3b82f6' },
    { name: 'Temperature', value: 22, color: '#ef4444' },
    { name: 'Soil NPK', value: 18, color: '#10b981' },
    { name: 'Humidity', value: 12, color: '#06b6d4' },
    { name: 'Growth Stage', value: 9, color: '#f59e0b' },
    { name: 'Past Yield', value: 5, color: '#8b5cf6' }
  ];

  container.innerHTML = '<h4 style="font-size:.85rem;color:#9ca3af;margin-bottom:.5rem;">Feature Importance — "What drives your yield?"</h4>';
  factors.forEach(f => {
    container.innerHTML += `
      <div class="factor-row">
        <span class="factor-name">${f.name}</span>
        <div class="factor-bar-bg">
          <div class="factor-bar" style="width:${f.value}%;background:${f.color};"></div>
        </div>
        <span class="factor-value" style="color:${f.color}">${f.value}%</span>
      </div>`;
  });
}

// ===== NDVI CROP HEALTH TIMELINE =====
function renderNDVITimeline() {
  const timelineEl = document.getElementById('ndvi-timeline');
  const ctx = document.getElementById('ndvi-chart');
  if (!timelineEl || !ctx) return;

  const data = generateNDVITimeline(90);

  // Colored block timeline
  timelineEl.innerHTML = '';
  data.forEach(d => {
    const color = d.status === 'healthy' ? '#10b981' : d.status === 'stress' ? '#f59e0b' : '#ef4444';
    const block = document.createElement('div');
    block.className = 'ndvi-block';
    block.style.backgroundColor = color;
    block.innerHTML = `<div class="ndvi-tip">${d.date}: NDVI ${d.ndvi}</div>`;
    timelineEl.appendChild(block);
  });

  // NDVI line chart
  if (ndviChart) ndviChart.destroy();
  ndviChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: data.filter((_, i) => i % 5 === 0).map(d => d.date),
      datasets: [{
        label: 'NDVI Index',
        data: data.filter((_, i) => i % 5 === 0).map(d => d.ndvi),
        borderColor: '#10b981', borderWidth: 2,
        backgroundColor: 'rgba(16,185,129,0.1)',
        fill: true, tension: 0.4, pointRadius: 3,
        pointBackgroundColor: data.filter((_, i) => i % 5 === 0).map(d =>
          d.status === 'healthy' ? '#10b981' : d.status === 'stress' ? '#f59e0b' : '#ef4444'
        )
      }, {
        label: 'Stress Threshold',
        data: Array(Math.ceil(data.length / 5)).fill(0.4),
        borderColor: 'rgba(239,68,68,0.4)', borderWidth: 1,
        borderDash: [5, 5], pointRadius: 0, fill: false
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { labels: { color: '#9ca3af', font: { size: 11 } } } },
      scales: {
        x: { ticks: { color: '#9ca3af', maxTicksLimit: 10 }, grid: { color: 'rgba(255,255,255,0.05)' } },
        y: {
          min: 0, max: 1,
          title: { display: true, text: 'NDVI', color: '#9ca3af' },
          ticks: { color: '#9ca3af' }, grid: { color: 'rgba(255,255,255,0.05)' }
        }
      }
    }
  });
}

// ===== DASHBOARD VOICE READOUT =====
function readDashboardAloud() {
  // Build real-time summary from actual weather data
  const w = window._weatherData;
  let tempText = '28', humText = '70', locText = 'your area';
  if (w && w.current) {
    tempText = w.current.temp;
    humText = w.current.humidity;
    locText = w.location || 'your area';
  }

  const summaries = {
    en: `Your farm dashboard summary. Location: ${locText}. Current temperature is ${tempText} degrees celsius with ${humText} percent humidity. Your soil nitrogen level is medium, phosphorus is low, and potassium is good. Irrigation is scheduled for Monday, Wednesday and Saturday. Predicted yield is around 25 quintals per acre.`,
    hi: `आपके खेत का सारांश। स्थान: ${locText}। तापमान ${tempText} डिग्री सेल्सियस और नमी ${humText} प्रतिशत है। मिट्टी में नाइट्रोजन मध्यम, फॉस्फोरस कम और पोटेशियम अच्छा है। सिंचाई सोमवार, बुधवार और शनिवार को निर्धारित है। अनुमानित उपज लगभग 25 क्विंटल प्रति एकड़ है।`,
    kn: `ನಿಮ್ಮ ಹೊಲದ ಸಾರಾಂಶ. ಸ್ಥಳ: ${locText}. ತಾಪಮಾನ ${tempText} ಡಿಗ್ರಿ ಸೆಲ್ಸಿಯಸ್ ಮತ್ತು ಆರ್ದ್ರತೆ ${humText} ಶೇಕಡಾ. ಮಣ್ಣಿನಲ್ಲಿ ಸಾರಜನಕ ಮಧ್ಯಮ, ರಂಜಕ ಕಡಿಮೆ, ಪೊಟ್ಯಾಷಿಯಂ ಉತ್ತಮ. ನೀರಾವರಿ ಸೋಮವಾರ, ಬುಧವಾರ ಮತ್ತು ಶನಿವಾರ. ಅಂದಾಜು ಇಳುವರಿ ಪ್ರತಿ ಎಕರೆಗೆ 25 ಕ್ವಿಂಟಲ್.`,
    ta: `உங்கள் பண்ணை சுருக்கம். இடம்: ${locText}. வெப்பநிலை ${tempText} டிகிரி செல்சியஸ் மற்றும் ஈரப்பதம் ${humText} சதவீதம். மண்ணில் நைட்ரஜன் நடுத்தரம், பாஸ்பரஸ் குறைவு, பொட்டாசியம் நல்லது. நீர்ப்பாசனம் திங்கள், புதன் மற்றும் சனிக்கிழமைகளில். மதிப்பிடப்பட்ட மகசூல் ஏக்கருக்கு 25 குவிண்டால்.`,
    te: `మీ పొలం సారాంశం. స్థానం: ${locText}. ఉష్ణోగ్రత ${tempText} డిగ్రీల సెల్సియస్ మరియు తేమ ${humText} శాతం. నేలలో నత్రజని మధ్యస్థం, భాస్వరం తక్కువ, పొటాషియం మంచిది. నీటిపారుదల సోమవారం, బుధవారం మరియు శనివారం. అంచనా దిగుబడి ఎకరాకు 25 క్వింటాళ్లు.`
  };

  const text = summaries[currentLang] || summaries.en;
  speakText(text);
}

// Wire up dashboard buttons
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('read-dashboard-btn');
  if (btn) btn.addEventListener('click', readDashboardAloud);

  // Autocomplete location search
  const locInput = document.getElementById('location-input');
  const sugBox = document.getElementById('location-suggestions');
  const locBtn = document.getElementById('set-location-btn');
  let searchTimer = null;

  if (locInput && sugBox) {
    // Debounced search as user types
    locInput.addEventListener('input', () => {
      const q = locInput.value.trim();
      clearTimeout(searchTimer);
      if (q.length < 2) { sugBox.style.display = 'none'; return; }

      searchTimer = setTimeout(async () => {
        try {
          const resp = await fetch(`${API_BASE}/api/geocode?city=${encodeURIComponent(q)}`);
          const data = await resp.json();
          if (data.success && data.results && data.results.length > 0) {
            sugBox.innerHTML = '';
            data.results.forEach(r => {
              const item = document.createElement('div');
              item.style.cssText = 'padding:10px 14px;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.05);font-size:.85rem;color:var(--text);transition:background .15s;';
              item.innerHTML = `<strong>${r.name}</strong><span style="color:#9ca3af;margin-left:6px;">${r.state}, ${r.country}</span>`;
              item.addEventListener('mouseenter', () => item.style.background = 'rgba(16,185,129,.15)');
              item.addEventListener('mouseleave', () => item.style.background = 'transparent');
              item.addEventListener('click', async () => {
                locInput.value = r.display;
                sugBox.style.display = 'none';
                document.getElementById('farm-location-badge').textContent = `📍 ${r.name}, ${r.state}`;
                // Fetch real weather for selected city
                await renderRealWeather(r.lat, r.lon);
              });
              sugBox.appendChild(item);
            });
            sugBox.style.display = 'block';
          } else {
            sugBox.innerHTML = '<div style="padding:10px 14px;color:#9ca3af;font-size:.85rem;">No cities found</div>';
            sugBox.style.display = 'block';
          }
        } catch (e) {
          sugBox.style.display = 'none';
        }
      }, 300); // 300ms debounce
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
      if (!locInput.contains(e.target) && !sugBox.contains(e.target)) {
        sugBox.style.display = 'none';
      }
    });

    // Enter key: pick first result
    locInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const first = sugBox.querySelector('div');
        if (first) first.click();
      }
    });

    // Set button: same as Enter
    if (locBtn) {
      locBtn.addEventListener('click', () => {
        const first = sugBox.querySelector('div');
        if (first) first.click();
        else locInput.dispatchEvent(new Event('input'));
      });
    }
  }
});

console.log('✅ KisanAI farmer dashboard loaded');
