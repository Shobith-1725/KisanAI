// ===== KisanAI Crop Growing Guide =====
// AI-powered step-by-step guide for growing any crop

let currentGuideText = '';

// Quick crop info database (offline fallback)
const CROP_INFO = {
  rice: { season: 'Kharif (Jun-Nov)', temp: '20-35°C', soil_ph: '5.5-6.5', water: 'High (1200mm)', soil: 'Clayey/Loamy', duration: '120-150 days' },
  maize: { season: 'Kharif/Rabi', temp: '21-30°C', soil_ph: '5.5-7.0', water: 'Moderate (500mm)', soil: 'Well-drained Loamy', duration: '90-120 days' },
  tomato: { season: 'Year-round', temp: '20-30°C', soil_ph: '6.0-7.0', water: 'Moderate (600mm)', soil: 'Well-drained Loamy', duration: '60-90 days' },
  potato: { season: 'Rabi (Oct-Mar)', temp: '15-25°C', soil_ph: '5.5-6.5', water: 'Moderate (500mm)', soil: 'Sandy Loam', duration: '80-120 days' },
  pepper: { season: 'Year-round', temp: '20-30°C', soil_ph: '6.0-6.8', water: 'Moderate (600mm)', soil: 'Well-drained Loamy', duration: '60-90 days' },
  apple: { season: 'Perennial', temp: '5-24°C', soil_ph: '5.8-7.0', water: 'Moderate (800mm)', soil: 'Well-drained Loamy', duration: '4-8 years to fruit' },
  grape: { season: 'Perennial', temp: '15-35°C', soil_ph: '6.5-7.5', water: 'Moderate (500mm)', soil: 'Sandy Loam', duration: '2-3 years to fruit' },
  cherry: { season: 'Perennial', temp: '5-20°C', soil_ph: '6.0-7.5', water: 'Moderate (700mm)', soil: 'Deep Well-drained', duration: '3-5 years to fruit' },
  peach: { season: 'Perennial', temp: '10-30°C', soil_ph: '6.0-7.0', water: 'Moderate (600mm)', soil: 'Sandy Loam', duration: '2-4 years to fruit' },
  orange: { season: 'Perennial', temp: '15-35°C', soil_ph: '5.5-7.0', water: 'Moderate (900mm)', soil: 'Well-drained Loamy', duration: '3-5 years to fruit' },
  strawberry: { season: 'Rabi (Oct-Mar)', temp: '10-25°C', soil_ph: '5.5-6.5', water: 'Moderate (600mm)', soil: 'Sandy Loam', duration: '60-90 days' },
  soybean: { season: 'Kharif (Jun-Oct)', temp: '20-30°C', soil_ph: '6.0-7.0', water: 'Moderate (600mm)', soil: 'Well-drained Loamy', duration: '85-120 days' },
  squash: { season: 'Summer/Kharif', temp: '20-35°C', soil_ph: '6.0-7.0', water: 'Moderate (500mm)', soil: 'Rich Loamy', duration: '45-65 days' }
};

function initGuide() {
  // Populate the guide crop selector (reuse the same function from i18n)
  updateGuideCropSelector();

  // Wire up buttons
  const genBtn = document.getElementById('generate-guide-btn');
  if (genBtn) genBtn.addEventListener('click', generateGuide);

  const readBtn = document.getElementById('read-guide-btn');
  if (readBtn) readBtn.addEventListener('click', () => { if (currentGuideText) speakText(currentGuideText); });
}

// Build guide crop selector (mirrors the scan crop selector)
function updateGuideCropSelector() {
  const select = document.getElementById('guide-crop-select');
  if (!select) return;
  const names = CROP_NAMES[currentLang] || CROP_NAMES.en;
  select.innerHTML = '';
  CROP_CATEGORIES.forEach(cat => {
    const group = document.createElement('optgroup');
    group.label = names[cat.key] || CROP_NAMES.en[cat.key];
    cat.crops.forEach(crop => {
      const opt = document.createElement('option');
      opt.value = crop;
      opt.textContent = names[crop] || CROP_NAMES.en[crop];
      group.appendChild(opt);
    });
    select.appendChild(group);
  });
}

// Show quick info card
function showQuickInfo(crop) {
  const info = CROP_INFO[crop];
  if (!info) return;
  const el = document.getElementById('guide-quick-info');
  if (!el) return;
  const L = {
    en: { season:'Season', temp:'Temp', ph:'Soil pH', water:'Water', soil:'Soil', dur:'Duration' },
    hi: { season:'मौसम', temp:'तापमान', ph:'मिट्टी pH', water:'पानी', soil:'मिट्टी', dur:'अवधि' },
    kn: { season:'ಋತು', temp:'ತಾಪಮಾನ', ph:'ಮಣ್ಣಿನ pH', water:'ನೀರು', soil:'ಮಣ್ಣು', dur:'ಅವಧಿ' },
    ta: { season:'பருவம்', temp:'வெப்பநிலை', ph:'மண் pH', water:'நீர்', soil:'மண்', dur:'காலம்' },
    te: { season:'సీజన్', temp:'ఉష్ణోగ్రత', ph:'నేల pH', water:'నీరు', soil:'నేల', dur:'కాలం' }
  };
  const l = L[currentLang] || L.en;
  el.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
      <div class="guide-stat"><span style="color:#f59e0b;">📅</span> <strong>${l.season}:</strong> ${info.season}</div>
      <div class="guide-stat"><span style="color:#ef4444;">🌡️</span> <strong>${l.temp}:</strong> ${info.temp}</div>
      <div class="guide-stat"><span style="color:#8b5cf6;">🧪</span> <strong>${l.ph}:</strong> ${info.soil_ph}</div>
      <div class="guide-stat"><span style="color:#3b82f6;">💧</span> <strong>${l.water}:</strong> ${info.water}</div>
      <div class="guide-stat"><span style="color:#10b981;">🌍</span> <strong>${l.soil}:</strong> ${info.soil}</div>
      <div class="guide-stat"><span style="color:#06b6d4;">⏱️</span> <strong>${l.dur}:</strong> ${info.duration}</div>
    </div>`;
}

// Generate guide using Gemini AI
async function generateGuide() {
  const crop = document.getElementById('guide-crop-select')?.value || 'rice';
  const lang = currentLang || 'en';

  // Show quick info immediately
  showQuickInfo(crop);

  // Show loading
  document.getElementById('guide-loading').style.display = 'block';
  document.getElementById('guide-content').style.display = 'none';
  document.getElementById('read-guide-btn').style.display = 'none';

  const langNames = { en: 'English', hi: 'Hindi', kn: 'Kannada', ta: 'Tamil', te: 'Telugu' };
  const langName = langNames[lang] || 'English';
  const cropName = (CROP_NAMES[lang] || CROP_NAMES.en)[crop] || crop;

  try {
    // Call Gemini via backend
    const resp = await fetch(`${API_BASE}/api/crop-guide?crop=${crop}&language=${lang}`);
    const data = await resp.json();

    if (data.success && data.guide) {
      displayGuide(data.guide, cropName);
      currentGuideText = data.guide.replace(/\*\*/g, '').replace(/#{1,3}\s/g, '').replace(/\n+/g, '. ').substring(0, 800);
    } else {
      displayFallbackGuide(crop, cropName);
    }
  } catch (err) {
    console.warn('Backend unavailable for guide, using fallback:', err);
    displayFallbackGuide(crop, cropName);
  }

  document.getElementById('guide-loading').style.display = 'none';
  document.getElementById('guide-content').style.display = 'block';
  document.getElementById('read-guide-btn').style.display = 'block';
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Display AI-generated guide
function displayGuide(guideText, cropName) {
  const container = document.getElementById('guide-steps');
  
  // Parse Gemini response into sections
  const formatted = guideText
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/#{3}\s(.*)/g, '<h4 style="color:#10b981;margin:12px 0 4px;">$1</h4>')
    .replace(/#{2}\s(.*)/g, '<h3 style="color:#f59e0b;margin:16px 0 8px;">$1</h3>')
    .replace(/#{1}\s(.*)/g, '<h2 style="color:#3b82f6;">$1</h2>')
    .replace(/\n- /g, '\n• ')
    .replace(/\n/g, '<br>');

  container.innerHTML = `
    <div class="dash-card" style="width:100%;">
      <div class="card-header">
        <h3><i data-lucide="sprout"></i> ${cropName} — Complete Growing Guide</h3>
      </div>
      <div style="line-height:1.9;font-size:.92rem;padding:8px;">
        <div style="background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:8px;padding:10px;margin-bottom:12px;">
          <small style="color:#10b981;">🤖 Generated by Gemini AI + ICAR Agricultural Database</small>
        </div>
        ${formatted}
      </div>
    </div>`;
}

// Fallback guide when backend is unavailable — LOCALIZED
function displayFallbackGuide(crop, cropName) {
  const info = CROP_INFO[crop] || CROP_INFO.rice;
  const container = document.getElementById('guide-steps');
  const lang = currentLang || 'en';

  const STEPS = {
    en: [
      { icon: '🌍', title: 'Step 1: Soil Preparation', color: '#10b981', desc: `Prepare ${info.soil} soil with pH ${info.soil_ph}. Deep plough 2-3 times. Add FYM at 10-15 tonnes/acre. Level the field.` },
      { icon: '🌱', title: 'Step 2: Seed Selection & Sowing', color: '#3b82f6', desc: `Use ICAR-certified seeds. Treat with Thiram (2g/kg). Sow at proper spacing. Best season: ${info.season}.` },
      { icon: '💧', title: 'Step 3: Irrigation', color: '#06b6d4', desc: `Water need: ${info.water}. Use drip/sprinkler. Irrigate at critical stages. Avoid waterlogging.` },
      { icon: '🧪', title: 'Step 4: Fertilizer', color: '#f59e0b', desc: `Apply NPK per soil test. Top-dress nitrogen in 2-3 splits. Add Zinc/Boron if needed. Use organic manure.` },
      { icon: '🌡️', title: 'Step 5: Climate & Monitoring', color: '#8b5cf6', desc: `Optimal temp: ${info.temp}. Monitor pests weekly. Remove weeds. Duration: ${info.duration}.` },
      { icon: '🛡️', title: 'Step 6: Pest Management', color: '#ef4444', desc: `Use IPM. Neem oil (2%) every 15 days. Pheromone traps. Bio-agents like Trichoderma. Chemicals as last resort.` },
      { icon: '🌾', title: 'Step 7: Harvesting', color: '#10b981', desc: `Harvest at maturity. Dry to 12-14% moisture. Store in clean godowns. Grade for better price.` }
    ],
    hi: [
      { icon: '🌍', title: 'चरण 1: मिट्टी की तैयारी', color: '#10b981', desc: `${info.soil} मिट्टी तैयार करें, pH ${info.soil_ph}। 2-3 बार गहरी जुताई करें। 10-15 टन/एकड़ गोबर खाद डालें। खेत समतल करें।` },
      { icon: '🌱', title: 'चरण 2: बीज चयन और बुवाई', color: '#3b82f6', desc: `ICAR प्रमाणित बीज का उपयोग करें। थीरम (2 ग्राम/किग्रा) से उपचार करें। सही दूरी पर बोएं। मौसम: ${info.season}।` },
      { icon: '💧', title: 'चरण 3: सिंचाई', color: '#06b6d4', desc: `पानी की आवश्यकता: ${info.water}। ड्रिप/स्प्रिंकलर का उपयोग करें। महत्वपूर्ण अवस्थाओं में सिंचाई करें।` },
      { icon: '🧪', title: 'चरण 4: उर्वरक', color: '#f59e0b', desc: `मिट्टी परीक्षण के अनुसार NPK डालें। नाइट्रोजन 2-3 किश्तों में दें। जिंक/बोरॉन की कमी पूरी करें।` },
      { icon: '🌡️', title: 'चरण 5: जलवायु और निगरानी', color: '#8b5cf6', desc: `उचित तापमान: ${info.temp}। हर हफ्ते कीटों की जाँच करें। खरपतवार निकालें। अवधि: ${info.duration}।` },
      { icon: '🛡️', title: 'चरण 6: कीट प्रबंधन', color: '#ef4444', desc: `IPM अपनाएं। हर 15 दिन नीम तेल (2%) छिड़कें। फेरोमोन ट्रैप लगाएं। ट्राइकोडर्मा का प्रयोग करें।` },
      { icon: '🌾', title: 'चरण 7: कटाई', color: '#10b981', desc: `परिपक्वता पर कटाई करें। 12-14% नमी तक सुखाएं। साफ गोदाम में भंडारण करें। श्रेणीकरण करें।` }
    ],
    kn: [
      { icon: '🌍', title: 'ಹಂತ 1: ಮಣ್ಣಿನ ತಯಾರಿ', color: '#10b981', desc: `${info.soil} ಮಣ್ಣನ್ನು ತಯಾರಿಸಿ, pH ${info.soil_ph}. 2-3 ಬಾರಿ ಆಳ ಉಳುಮೆ ಮಾಡಿ. 10-15 ಟನ್/ಎಕರೆ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ.` },
      { icon: '🌱', title: 'ಹಂತ 2: ಬೀಜ ಆಯ್ಕೆ ಮತ್ತು ಬಿತ್ತನೆ', color: '#3b82f6', desc: `ICAR ಪ್ರಮಾಣಿತ ಬೀಜ ಬಳಸಿ. ಥೈರಮ್ (2ಗ್ರಾಂ/ಕೆಜಿ) ಉಪಚಾರ ಮಾಡಿ. ಸರಿಯಾದ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿ. ಋತು: ${info.season}.` },
      { icon: '💧', title: 'ಹಂತ 3: ನೀರಾವರಿ', color: '#06b6d4', desc: `ನೀರಿನ ಅಗತ್ಯ: ${info.water}. ಡ್ರಿಪ್/ಸ್ಪ್ರಿಂಕ್ಲರ್ ಬಳಸಿ. ನಿರ್ಣಾಯಕ ಹಂತಗಳಲ್ಲಿ ನೀರು ಕೊಡಿ.` },
      { icon: '🧪', title: 'ಹಂತ 4: ಗೊಬ್ಬರ', color: '#f59e0b', desc: `ಮಣ್ಣು ಪರೀಕ್ಷೆ ಆಧಾರದಲ್ಲಿ NPK ಹಾಕಿ. ಸಾರಜನಕವನ್ನು 2-3 ಕಂತುಗಳಲ್ಲಿ ಕೊಡಿ. ಸಾವಯವ ಗೊಬ್ಬರ ಬಳಸಿ.` },
      { icon: '🌡️', title: 'ಹಂತ 5: ಹವಾಮಾನ ಮತ್ತು ಮೇಲ್ವಿಚಾರಣೆ', color: '#8b5cf6', desc: `ಉತ್ತಮ ತಾಪಮಾನ: ${info.temp}. ಪ್ರತಿ ವಾರ ಕೀಟ ಪರಿಶೀಲಿಸಿ. ಕಳೆ ತೆಗೆಯಿರಿ. ಅವಧಿ: ${info.duration}.` },
      { icon: '🛡️', title: 'ಹಂತ 6: ಕೀಟ ನಿರ್ವಹಣೆ', color: '#ef4444', desc: `IPM ಅನುಸರಿಸಿ. ಪ್ರತಿ 15 ದಿನಕ್ಕೆ ಬೇವಿನ ಎಣ್ಣೆ (2%) ಸಿಂಪಡಿಸಿ. ಟ್ರೈಕೋಡರ್ಮಾ ಬಳಸಿ.` },
      { icon: '🌾', title: 'ಹಂತ 7: ಕೊಯ್ಲು', color: '#10b981', desc: `ಪಕ್ವತೆಯಲ್ಲಿ ಕೊಯ್ಲು ಮಾಡಿ. 12-14% ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ. ಸ್ವಚ್ಛ ಗೋದಾಮಿನಲ್ಲಿ ಸಂಗ್ರಹಿಸಿ.` }
    ],
    ta: [
      { icon: '🌍', title: 'படி 1: மண் தயாரிப்பு', color: '#10b981', desc: `${info.soil} மண்ணை தயார் செய்யுங்கள், pH ${info.soil_ph}. 2-3 முறை ஆழ உழவு செய்யுங்கள். 10-15 டன்/ஏக்கர் தொழு உரம் இடுங்கள்.` },
      { icon: '🌱', title: 'படி 2: விதை தேர்வு & விதைப்பு', color: '#3b82f6', desc: `ICAR சான்றளிக்கப்பட்ட விதைகளைப் பயன்படுத்துங்கள். திராம் (2 கிராம்/கிலோ) கொண்டு விதை நேர்த்தி செய்யுங்கள். பருவம்: ${info.season}.` },
      { icon: '💧', title: 'படி 3: நீர்ப்பாசனம்', color: '#06b6d4', desc: `நீர் தேவை: ${info.water}. சொட்டு/தெளிப்பான் பாசனம் பயன்படுத்துங்கள். முக்கிய வளர்ச்சி நிலைகளில் நீர் கொடுங்கள்.` },
      { icon: '🧪', title: 'படி 4: உரமிடுதல்', color: '#f59e0b', desc: `மண் பரிசோதனையின் அடிப்படையில் NPK இடுங்கள். நைட்ரஜனை 2-3 தவணைகளில் கொடுங்கள். கரிம உரம் பயன்படுத்துங்கள்.` },
      { icon: '🌡️', title: 'படி 5: காலநிலை & கண்காணிப்பு', color: '#8b5cf6', desc: `சிறந்த வெப்பநிலை: ${info.temp}. வாரந்தோறும் பூச்சிகளை சோதிக்கவும். களைகளை அகற்றுங்கள். காலம்: ${info.duration}.` },
      { icon: '🛡️', title: 'படி 6: பூச்சி மேலாண்மை', color: '#ef4444', desc: `IPM பின்பற்றுங்கள். ஒவ்வொரு 15 நாட்களுக்கும் வேப்ப எண்ணெய் (2%) தெளிக்கவும். டிரைகோடெர்மா பயன்படுத்துங்கள்.` },
      { icon: '🌾', title: 'படி 7: அறுவடை', color: '#10b981', desc: `முதிர்ச்சியில் அறுவடை செய்யுங்கள். 12-14% ஈரப்பதத்திற்கு உலர்த்துங்கள். சுத்தமான கிடங்கில் சேமியுங்கள்.` }
    ],
    te: [
      { icon: '🌍', title: 'దశ 1: నేల సిద్ధం', color: '#10b981', desc: `${info.soil} నేలను సిద్ధం చేయండి, pH ${info.soil_ph}. 2-3 సార్లు లోతుగా దున్నండి. 10-15 టన్నులు/ఎకరా పశువుల ఎరువు వేయండి.` },
      { icon: '🌱', title: 'దశ 2: విత్తనాల ఎంపిక & విత్తడం', color: '#3b82f6', desc: `ICAR ధృవీకరించిన విత్తనాలు వాడండి. థైరామ్ (2 గ్రాములు/కిలో) తో విత్తనశుద్ధి చేయండి. సీజన్: ${info.season}.` },
      { icon: '💧', title: 'దశ 3: నీటిపారుదల', color: '#06b6d4', desc: `నీటి అవసరం: ${info.water}. డ్రిప్/స్ప్రింక్లర్ వాడండి. కీలక దశల్లో నీరు ఇవ్వండి.` },
      { icon: '🧪', title: 'దశ 4: ఎరువులు', color: '#f59e0b', desc: `నేల పరీక్ష ఆధారంగా NPK వేయండి. నత్రజనిని 2-3 విడతల్లో ఇవ్వండి. సేంద్రియ ఎరువులు వాడండి.` },
      { icon: '🌡️', title: 'దశ 5: వాతావరణం & పర్యవేక్షణ', color: '#8b5cf6', desc: `సరైన ఉష్ణోగ్రత: ${info.temp}. ప్రతి వారం పురుగుల కోసం చూడండి. కలుపు తీయండి. కాలం: ${info.duration}.` },
      { icon: '🛡️', title: 'దశ 6: పురుగుల నిర్వహణ', color: '#ef4444', desc: `IPM పాటించండి. ప్రతి 15 రోజులకు వేప నూనె (2%) పిచికారీ చేయండి. ట్రైకోడెర్మా వాడండి.` },
      { icon: '🌾', title: 'దశ 7: పంట కోత', color: '#10b981', desc: `పరిపక్వతలో కోయండి. 12-14% తేమకు ఎండబెట్టండి. శుభ్రమైన గోదాములో నిల్వ చేయండి.` }
    ]
  };

  const steps = STEPS[lang] || STEPS.en;

  container.innerHTML = steps.map(s => `
    <div class="dash-card" style="width:100%;margin-bottom:12px;">
      <div style="display:flex;align-items:flex-start;gap:16px;padding:4px;">
        <div style="font-size:2rem;min-width:48px;height:48px;display:flex;align-items:center;justify-content:center;background:rgba(16,185,129,0.1);border-radius:12px;">${s.icon}</div>
        <div>
          <h4 style="color:${s.color};margin:0 0 6px;">${s.title}</h4>
          <p style="color:#d1d5db;line-height:1.7;margin:0;font-size:.9rem;">${s.desc}</p>
        </div>
      </div>
    </div>`).join('');

  currentGuideText = steps.map(s => s.title + '. ' + s.desc).join(' ').substring(0, 800);
}

// Override updateCropSelector to also update guide selector
const _origApplyTranslations = typeof applyTranslations === 'function' ? applyTranslations : null;

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Patch applyTranslations to also update guide crop selector
  const origFn = applyTranslations;
  applyTranslations = function() {
    origFn();
    updateGuideCropSelector();
  };
});

console.log('✅ KisanAI crop guide loaded');
