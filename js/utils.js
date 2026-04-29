// ===== KisanAI Utilities =====
// Text-to-Speech, GPS, animation helpers, number formatting

// ===== BACKEND API URL =====
const API_BASE = 'http://localhost:8000';
let backendAvailable = null;

// ===== TEXT-TO-SPEECH (TTS) =====
let voiceEnabled = true;
let currentAudio = null;
let speakId = 0; // Guards against double-play

// Check backend availability
async function checkBackend() {
  try {
    const r = await fetch(`${API_BASE}/api/health`, { signal: AbortSignal.timeout(2000) });
    backendAvailable = r.ok;
  } catch { backendAvailable = false; }
  console.log('Backend TTS:', backendAvailable);
}
setTimeout(checkBackend, 500);

// Pre-load browser voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    console.log(`Loaded ${window.speechSynthesis.getVoices().length} TTS voices`);
  };
}

function stopSpeaking() {
  speakId++; // Invalidate any pending callbacks
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.removeAttribute('src');
    currentAudio.load();
    currentAudio = null;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

async function speakText(text) {
  if (!voiceEnabled || !text) return;
  stopSpeaking();

  const myId = ++speakId; // Unique ID for this call
  const lang = currentLang || 'en';
  console.log(`TTS[${myId}]: lang="${lang}", chars=${text.length}`);

  // Try backend gTTS for non-English (much better quality)
  if (lang !== 'en') {
    try {
      const health = await fetch(`${API_BASE}/api/health`, { signal: AbortSignal.timeout(1500) }).catch(() => null);
      if (myId !== speakId) return; // Cancelled

      if (health && health.ok) {
        backendAvailable = true;
        const played = await playBackendAudio(text, lang, myId);
        if (played) return; // Success — done
      }
    } catch (e) {
      console.warn(`TTS[${myId}]: Backend error`, e);
    }
  }

  // Fallback to browser TTS
  if (myId !== speakId) return; // Cancelled
  speakWithBrowser(text, lang, myId);
}

function playBackendAudio(text, lang, myId) {
  return new Promise((resolve) => {
    if (myId !== speakId) { resolve(false); return; }

    const url = `${API_BASE}/api/tts?text=${encodeURIComponent(text.substring(0, 1000))}&lang=${lang}`;
    const audio = new Audio();
    currentAudio = audio;

    audio.oncanplaythrough = () => {
      if (myId !== speakId) { audio.pause(); resolve(false); return; }
      audio.play().then(() => resolve(true)).catch(() => resolve(false));
    };
    audio.onerror = () => {
      console.warn(`TTS[${myId}]: gTTS audio error`);
      currentAudio = null;
      resolve(false); // Will fall through to browser TTS
    };

    // Timeout: if audio doesn't load in 5s, use browser
    setTimeout(() => {
      if (myId === speakId && !audio.currentTime) {
        audio.pause();
        currentAudio = null;
        resolve(false);
      }
    }, 5000);

    audio.src = url;
    audio.load();
  });
}

function speakWithBrowser(text, lang, myId) {
  if (!('speechSynthesis' in window)) return;
  if (myId !== speakId) return; // Cancelled
  window.speechSynthesis.cancel();

  const langMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN' };
  const targetLang = langMap[lang] || 'en-IN';

  const doSpeak = () => {
    if (myId !== speakId) return; // Cancelled during voice load

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = targetLang;
    utterance.rate = 0.85;
    utterance.pitch = 1;

    // Find best voice
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang === targetLang)
      || voices.find(v => v.lang.startsWith(lang + '-'))
      || voices.find(v => v.lang.startsWith(lang))
      || voices.find(v => v.name.toLowerCase().includes('google') && v.lang.startsWith(lang))
      || voices.find(v => v.lang.includes(lang));

    if (match) {
      utterance.voice = match;
      console.log(`TTS[${myId}]: Browser voice "${match.name}" [${match.lang}]`);
    } else {
      console.warn(`TTS[${myId}]: No ${targetLang} voice`);
    }

    window.speechSynthesis.speak(utterance);
  };

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    doSpeak();
  } else {
    window.speechSynthesis.onvoiceschanged = () => doSpeak();
  }
}

function toggleVoice() {
  voiceEnabled = !voiceEnabled;
  const btn = document.getElementById('voice-toggle');
  if (btn) {
    btn.innerHTML = voiceEnabled
      ? '<i data-lucide="volume-2"></i>'
      : '<i data-lucide="volume-x"></i>';
    lucide.createIcons();
  }
  if (!voiceEnabled) stopSpeaking();
}

// Load browser voices (some browsers load async)
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// ===== GPS / LOCATION =====
function getCurrentLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      pos => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => {
        // Default to Mandya, Karnataka for demo
        console.warn('GPS unavailable, using demo location');
        resolve({ lat: 12.5218, lng: 76.8951 });
      },
      { timeout: 5000 }
    );
  });
}

function findNearestShop(lat, lng) {
  // Demo agri shops near Mandya, Karnataka
  const shops = [
    { name: 'Karnataka Agro Chemicals', dist: '1.2 km', phone: '+91 98765 43210', address: 'Main Road, Mandya' },
    { name: 'Krishi Seva Kendra', dist: '2.5 km', phone: '+91 98765 43211', address: 'Market Street, Mandya' },
    { name: 'Sri Lakshmi Agri Store', dist: '3.1 km', phone: '+91 98765 43212', address: 'Bus Stand Road, Mandya' },
  ];
  return shops;
}

// ===== NUMBER ANIMATION =====
function animateNumber(element, target, duration = 2000, suffix = '') {
  const start = 0;
  const startTime = performance.now();

  // Parse target — handle strings like "94%" or "12,450"
  let numTarget = typeof target === 'string' ? parseFloat(target.replace(/[^0-9.]/g, '')) : target;
  let isPercent = typeof target === 'string' && target.includes('%');

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * numTarget);

    if (element) {
      let display = current.toLocaleString('en-IN');
      if (isPercent) display += '%';
      if (suffix) display += suffix;
      element.textContent = display;
    }

    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===== RANDOM DATA GENERATORS (for demo) =====
function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomFloat(min, max, decimals = 1) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

// Generate 7-day weather forecast
function generateWeatherForecast() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const icons = ['☀️', '⛅', '🌤️', '🌦️', '🌧️', '⛈️', '☁️'];
  const today = new Date().getDay();

  return days.map((_, i) => {
    const dayIndex = (today + i) % 7;
    return {
      day: days[dayIndex],
      icon: icons[randomBetween(0, icons.length - 1)],
      high: randomBetween(28, 36),
      low: randomBetween(20, 26),
      rain: randomBetween(0, 80)
    };
  });
}

// Generate soil NPK data
function generateSoilData() {
  return {
    nitrogen: { value: randomBetween(180, 280), unit: 'kg/ha', ideal: '240-280', status: 'medium' },
    phosphorus: { value: randomBetween(15, 45), unit: 'kg/ha', ideal: '25-35', status: 'low' },
    potassium: { value: randomBetween(120, 200), unit: 'kg/ha', ideal: '150-180', status: 'good' },
    ph: { value: randomFloat(5.5, 7.5), unit: '', ideal: '6.0-7.0', status: 'good' },
    moisture: { value: randomBetween(35, 75), unit: '%', ideal: '50-65%', status: 'medium' }
  };
}

// Generate NDVI timeline data (90 days)
function generateNDVITimeline(days = 90) {
  const data = [];
  let ndvi = 0.7;
  for (let i = 0; i < days; i++) {
    ndvi += randomFloat(-0.05, 0.04);
    ndvi = Math.max(0.15, Math.min(0.95, ndvi));
    const date = new Date();
    date.setDate(date.getDate() - (days - i));
    data.push({
      date: date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
      ndvi: parseFloat(ndvi.toFixed(2)),
      status: ndvi > 0.65 ? 'healthy' : ndvi > 0.4 ? 'stress' : 'critical'
    });
  }
  return data;
}

// ===== IMAGE HELPERS =====
// Draw image on canvas (fitted)
function drawImageOnCanvas(canvas, imgSrc) {
  return new Promise((resolve) => {
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = Math.min(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
      resolve({ x, y, w: img.width * scale, h: img.height * scale });
    };
    img.onerror = () => {
      // Draw colored placeholder
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#10b981';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('Leaf Image', canvas.width / 2, canvas.height / 2);
      resolve({ x: 0, y: 0, w: canvas.width, h: canvas.height });
    };
    img.src = imgSrc;
  });
}

// Generate Grad-CAM heatmap overlay — analyzes actual pixels to find disease spots
function drawGradCAM(canvas, imgBounds, diseaseKey) {
  const ctx = canvas.getContext('2d');
  const { x, y, w, h } = imgBounds;

  // If healthy, don't draw any heatmap
  if (diseaseKey === 'healthy') return;

  // Analyze actual image pixels to find disease spots (brown, yellow, dark areas)
  const imageData = ctx.getImageData(Math.floor(x), Math.floor(y), Math.floor(w), Math.floor(h));
  const pixels = imageData.data;
  const cellSize = 16; // Grid cell size
  const cols = Math.ceil(w / cellSize);
  const rows = Math.ceil(h / cellSize);
  const heatGrid = [];

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let score = 0, count = 0;
      // Sample pixels in this cell
      for (let py = 0; py < cellSize; py += 2) {
        for (let px = 0; px < cellSize; px += 2) {
          const ix = col * cellSize + px;
          const iy = row * cellSize + py;
          if (ix >= w || iy >= h) continue;
          const idx = (iy * Math.floor(w) + ix) * 4;
          const r = pixels[idx], g = pixels[idx+1], b = pixels[idx+2];

          // Detect non-green areas (potential disease)
          // Brown spots: R > G, low B
          if (r > g + 20 && r > b + 20) score += 2;
          // Yellow spots: R and G high, low B
          else if (r > 120 && g > 100 && b < 80) score += 1.5;
          // Dark necrotic spots
          else if (r < 60 && g < 60 && b < 60) score += 1;
          // White/grey (powdery mildew)
          else if (r > 180 && g > 180 && b > 180 && Math.abs(r-g) < 20) score += 1;
          count++;
        }
      }
      if (count > 0) {
        heatGrid.push({ cx: x + col * cellSize + cellSize/2, cy: y + row * cellSize + cellSize/2, score: score / count });
      }
    }
  }

  // Only highlight cells with high disease scores (top spots)
  const threshold = heatGrid.length > 0 ? 
    heatGrid.map(c => c.score).sort((a,b) => b-a)[Math.floor(heatGrid.length * 0.15)] || 0.5 : 0.5;

  heatGrid.forEach(cell => {
    if (cell.score < threshold) return;
    const intensity = Math.min(cell.score / 2, 0.7);
    const radius = cellSize * 1.5;
    const gradient = ctx.createRadialGradient(cell.cx, cell.cy, 0, cell.cx, cell.cy, radius);
    gradient.addColorStop(0, `rgba(239, 68, 68, ${intensity})`);
    gradient.addColorStop(0.5, `rgba(245, 158, 11, ${intensity * 0.5})`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(cell.cx - radius, cell.cy - radius, radius * 2, radius * 2);
  });
}

// Generate a colored sample leaf image on canvas
function drawSampleLeaf(canvas, color, diseaseType) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // Background
  ctx.fillStyle = '#1a2332';
  ctx.fillRect(0, 0, w, h);

  // Leaf shape
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.1);
  ctx.bezierCurveTo(w * 0.8, h * 0.3, w * 0.85, h * 0.7, w * 0.5, h * 0.9);
  ctx.bezierCurveTo(w * 0.15, h * 0.7, w * 0.2, h * 0.3, w * 0.5, h * 0.1);
  ctx.fillStyle = color;
  ctx.fill();

  // Leaf vein
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.15);
  ctx.lineTo(w * 0.5, h * 0.85);
  ctx.strokeStyle = 'rgba(0,0,0,0.2)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Disease spots (if not healthy)
  if (diseaseType !== 'healthy') {
    const spotColors = {
      blast: '#8B4513', rust: '#CD853F', blight: '#2F1B14',
      bollworm: '#654321', anthracnose: '#1a1a1a', mildew: '#D3D3D3'
    };
    const spotColor = spotColors[diseaseType] || '#8B4513';
    const numSpots = randomBetween(3, 8);
    for (let i = 0; i < numSpots; i++) {
      const sx = w * randomFloat(0.25, 0.75);
      const sy = h * randomFloat(0.2, 0.8);
      const sr = randomBetween(2, 6);
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = spotColor;
      ctx.fill();
    }
  }
}

// ===== FORMAT HELPERS =====
function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  });
}

function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// ===== DEBOUNCE =====
function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ===== INTERSECTION OBSERVER for animations =====
function observeElements(selector, callback) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        callback(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(selector).forEach(el => observer.observe(el));
}

// ===== PDF EXPORT (simple) =====
function exportToPDF(title, content) {
  // Create a printable window
  const printWin = window.open('', '_blank');
  printWin.document.write(`
    <html><head><title>${title}</title>
    <style>
      body { font-family: Arial, sans-serif; padding: 40px; color: #333; }
      h1 { color: #059669; border-bottom: 2px solid #059669; padding-bottom: 10px; }
      table { width: 100%; border-collapse: collapse; margin: 20px 0; }
      th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      th { background: #f0fdf4; }
      .footer { margin-top: 40px; font-size: 12px; color: #888; }
    </style></head><body>
    <h1>🌾 KisanAI — ${title}</h1>
    <p>Generated: ${new Date().toLocaleString('en-IN')}</p>
    ${content}
    <div class="footer">Report generated by KisanAI — India's Intelligent Farm Companion</div>
    </body></html>
  `);
  printWin.document.close();
  setTimeout(() => printWin.print(), 500);
}

console.log('✅ KisanAI utils loaded');
