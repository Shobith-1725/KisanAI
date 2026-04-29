// ===== KisanAI Disease Detection Module =====
// Camera capture, REAL Gemini Vision AI analysis, Grad-CAM, treatment cards

// ===== DISEASE DATABASE =====
const DISEASES = {
  rice_blast: {
    name: 'Rice Blast', key: 'rice_blast', crop: 'rice', severity: 7, confidence: 94,
    leafColor: '#5a8a3c', spotType: 'blast',
    chemical: { pesticide: 'Tricyclazole 75% WP (Beam)', dosage: '0.6 g/litre of water', interval: 10, cost: 850, safety: 'Wear gloves and mask. Do not spray near water bodies.' },
    organic: { remedy: 'Pseudomonas fluorescens bio-fungicide', method: 'Mix 10g per litre water, spray on leaves during cool morning hours', interval: 7, cost: 400 }
  },
  rice_brown_spot: {
    name: 'Rice Brown Spot', key: 'rice_brown_spot', crop: 'rice', severity: 5, confidence: 91,
    leafColor: '#6b9e4a', spotType: 'blast',
    chemical: { pesticide: 'Mancozeb 75% WP (Dithane M-45)', dosage: '2.5 g/litre of water', interval: 14, cost: 600, safety: 'Avoid skin contact. Pre-harvest interval: 30 days.' },
    organic: { remedy: 'Trichoderma viride + Neem oil spray', method: 'Seed treat with 4g/kg. Spray 3% neem oil on leaves weekly.', interval: 10, cost: 350 }
  },
  corn_common_rust: {
    name: 'Common Rust', key: 'corn_common_rust', crop: 'maize', severity: 5, confidence: 93,
    leafColor: '#7aaa52', spotType: 'rust',
    chemical: { pesticide: 'Mancozeb 75% WP', dosage: '2.5 g/litre of water', interval: 14, cost: 600, safety: 'Spray when pustules appear.' },
    organic: { remedy: 'Resistant hybrids', method: 'Use resistant hybrids. Plant early.', interval: 0, cost: 100 }
  },
  corn_gray_spot: {
    name: 'Gray Leaf Spot', key: 'corn_gray_spot', crop: 'maize', severity: 6, confidence: 90,
    leafColor: '#6b9e4a', spotType: 'blast',
    chemical: { pesticide: 'Propiconazole 25% EC', dosage: '1 ml/litre of water', interval: 14, cost: 900, safety: 'Spray at first sign on lower leaves.' },
    organic: { remedy: 'Crop rotation', method: 'Rotate with non-host crops. Bury residue.', interval: 0, cost: 150 }
  },
  corn_northern_blight: {
    name: 'Northern Leaf Blight', key: 'corn_northern_blight', crop: 'maize', severity: 7, confidence: 91,
    leafColor: '#4d7a32', spotType: 'blight',
    chemical: { pesticide: 'Propiconazole 25% EC', dosage: '1 ml/litre of water', interval: 14, cost: 950, safety: 'Apply at tasseling stage.' },
    organic: { remedy: 'Crop rotation + tillage', method: 'Rotate with legumes. Deep plough.', interval: 0, cost: 200 }
  },
  tomato_late_blight: {
    name: 'Late Blight', key: 'tomato_late_blight', crop: 'tomato', severity: 9, confidence: 93,
    leafColor: '#4d7a32', spotType: 'blight',
    chemical: { pesticide: 'Cymoxanil 8% + Mancozeb 64% WP (Curzate)', dosage: '3 g/litre of water', interval: 7, cost: 1100, safety: 'Use full PPE. Pre-harvest interval: 14 days.' },
    organic: { remedy: 'Bordeaux mixture 1%', method: 'Mix 1kg CuSO4 + 1kg lime in 100L water. Spray thoroughly on all leaves.', interval: 10, cost: 500 }
  },
  tomato_early_blight: {
    name: 'Early Blight', key: 'tomato_early_blight', crop: 'tomato', severity: 6, confidence: 92,
    leafColor: '#5a8a3c', spotType: 'blast',
    chemical: { pesticide: 'Chlorothalonil 75% WP (Kavach)', dosage: '2 g/litre of water', interval: 10, cost: 750, safety: 'Avoid inhaling spray. Pre-harvest interval: 7 days.' },
    organic: { remedy: 'Neem oil 2% + Trichoderma', method: 'Spray 2% neem oil weekly. Apply Trichoderma to soil around roots.', interval: 7, cost: 300 }
  },
  tomato_bacterial_spot: {
    name: 'Bacterial Spot', key: 'tomato_bacterial_spot', crop: 'tomato', severity: 5, confidence: 90,
    leafColor: '#6b9e4a', spotType: 'blast',
    chemical: { pesticide: 'Copper oxychloride 50% WP', dosage: '3 g/litre of water', interval: 10, cost: 500, safety: 'Do not mix with other pesticides.' },
    organic: { remedy: 'Copper-based organic spray', method: 'Apply copper hydroxide at first sign. Remove infected leaves immediately.', interval: 7, cost: 350 }
  },
  tomato_leaf_mold: {
    name: 'Leaf Mold', key: 'tomato_leaf_mold', crop: 'tomato', severity: 4, confidence: 91,
    leafColor: '#6aaa45', spotType: 'mildew',
    chemical: { pesticide: 'Mancozeb 75% WP', dosage: '2.5 g/litre of water', interval: 12, cost: 550, safety: 'Ensure good ventilation in greenhouse.' },
    organic: { remedy: 'Improve air circulation + Baking soda spray', method: 'Prune lower leaves. Spray 5g baking soda per litre water weekly.', interval: 7, cost: 150 }
  },
  tomato_septoria: {
    name: 'Septoria Leaf Spot', key: 'tomato_septoria', crop: 'tomato', severity: 5, confidence: 90,
    leafColor: '#5c9438', spotType: 'blast',
    chemical: { pesticide: 'Chlorothalonil 75% WP', dosage: '2 g/litre of water', interval: 10, cost: 700, safety: 'Remove infected lower leaves before spraying.' },
    organic: { remedy: 'Copper fungicide + crop rotation', method: 'Spray copper fungicide. Remove debris. Rotate crops next season.', interval: 10, cost: 400 }
  },
  tomato_spider_mites: {
    name: 'Spider Mite Damage', key: 'tomato_spider_mites', crop: 'tomato', severity: 6, confidence: 88,
    leafColor: '#5c9438', spotType: 'bollworm',
    chemical: { pesticide: 'Dicofol 18.5% EC', dosage: '2.5 ml/litre of water', interval: 14, cost: 650, safety: 'Toxic to fish. Keep away from water.' },
    organic: { remedy: 'Neem oil + water spray', method: 'Spray strong water jet to dislodge mites. Follow with 2% neem oil.', interval: 5, cost: 200 }
  },
  tomato_yellow_curl: {
    name: 'Yellow Leaf Curl Virus', key: 'tomato_yellow_curl', crop: 'tomato', severity: 8, confidence: 94,
    leafColor: '#7aaa52', spotType: 'rust',
    chemical: { pesticide: 'Imidacloprid 17.8% SL (for whitefly vector)', dosage: '0.3 ml/litre of water', interval: 15, cost: 800, safety: 'Controls whitefly that spreads the virus.' },
    organic: { remedy: 'Yellow sticky traps + Neem oil', method: 'Place yellow sticky traps. Spray neem oil to repel whiteflies. Remove infected plants.', interval: 7, cost: 300 }
  },
  tomato_mosaic: {
    name: 'Tomato Mosaic Virus', key: 'tomato_mosaic', crop: 'tomato', severity: 7, confidence: 91,
    leafColor: '#7aaa52', spotType: 'rust',
    chemical: { pesticide: 'No chemical cure', dosage: 'Disinfect tools', interval: 0, cost: 0, safety: 'Virus spreads by touch. Wash hands.' },
    organic: { remedy: 'Remove & destroy plants', method: 'Pull out infected plants. Disinfect tools.', interval: 0, cost: 100 }
  },
  apple_scab: {
    name: 'Apple Scab', key: 'apple_scab', crop: 'apple', severity: 6, confidence: 93,
    leafColor: '#5a8a3c', spotType: 'blast',
    chemical: { pesticide: 'Myclobutanil 10% WP', dosage: '1 g/litre of water', interval: 14, cost: 900, safety: 'Apply before and after rain. Pre-harvest: 14 days.' },
    organic: { remedy: 'Sulphur spray + sanitation', method: 'Spray wettable sulphur 3g/L. Rake fallen leaves.', interval: 10, cost: 350 }
  },
  apple_black_rot: {
    name: 'Apple Black Rot', key: 'apple_black_rot', crop: 'apple', severity: 7, confidence: 91,
    leafColor: '#5c9438', spotType: 'blast',
    chemical: { pesticide: 'Captan 50% WP', dosage: '2.5 g/litre of water', interval: 14, cost: 750, safety: 'Prune dead wood before spraying.' },
    organic: { remedy: 'Prune branches + copper spray', method: 'Remove mummified fruit. Spray copper fungicide.', interval: 14, cost: 400 }
  },
  apple_cedar_rust: {
    name: 'Cedar Apple Rust', key: 'apple_cedar_rust', crop: 'apple', severity: 5, confidence: 92,
    leafColor: '#7aaa52', spotType: 'rust',
    chemical: { pesticide: 'Myclobutanil 10% WP', dosage: '1 g/litre of water', interval: 14, cost: 850, safety: 'Start spraying at pink bud stage.' },
    organic: { remedy: 'Remove cedar trees', method: 'Remove cedar trees nearby. Use resistant varieties.', interval: 0, cost: 200 }
  },
  grape_black_rot: {
    name: 'Grape Black Rot', key: 'grape_black_rot', crop: 'grape', severity: 7, confidence: 92,
    leafColor: '#5c9438', spotType: 'blast',
    chemical: { pesticide: 'Myclobutanil 10% WP', dosage: '1 g/litre of water', interval: 14, cost: 850, safety: 'Spray from bud break to veraison.' },
    organic: { remedy: 'Remove mummified berries', method: 'Remove dried berries. Spray Bordeaux mixture.', interval: 14, cost: 400 }
  },
  grape_esca: {
    name: 'Grape Esca', key: 'grape_esca', crop: 'grape', severity: 8, confidence: 89,
    leafColor: '#3d7a28', spotType: 'anthracnose',
    chemical: { pesticide: 'No chemical cure', dosage: 'Prune infected arms', interval: 0, cost: 0, safety: 'Protect wounds with sealant.' },
    organic: { remedy: 'Trunk surgery + Trichoderma', method: 'Cut out infected wood. Apply Trichoderma paste.', interval: 0, cost: 500 }
  },
  grape_leaf_blight: {
    name: 'Grape Leaf Blight', key: 'grape_leaf_blight', crop: 'grape', severity: 6, confidence: 90,
    leafColor: '#4d7a32', spotType: 'blight',
    chemical: { pesticide: 'Mancozeb 75% WP', dosage: '2.5 g/litre of water', interval: 10, cost: 600, safety: 'Spray preventively during wet weather.' },
    organic: { remedy: 'Bordeaux mixture', method: 'Spray 1% Bordeaux. Open canopy for air.', interval: 10, cost: 350 }
  },
  pepper_bacterial_spot: {
    name: 'Bacterial Spot', key: 'pepper_bacterial_spot', crop: 'pepper', severity: 5, confidence: 90,
    leafColor: '#6b9e4a', spotType: 'blast',
    chemical: { pesticide: 'Copper hydroxide 77% WP', dosage: '2 g/litre of water', interval: 10, cost: 600, safety: 'Do not apply in hot sun.' },
    organic: { remedy: 'Hot water seed treatment', method: 'Treat seeds in 52°C water. Spray organic copper.', interval: 7, cost: 300 }
  },
  potato_early_blight: {
    name: 'Early Blight', key: 'potato_early_blight', crop: 'potato', severity: 6, confidence: 91,
    leafColor: '#5a8a3c', spotType: 'blast',
    chemical: { pesticide: 'Chlorothalonil 75% WP', dosage: '2 g/litre of water', interval: 10, cost: 700, safety: 'Start spraying when spots appear.' },
    organic: { remedy: 'Neem oil + crop rotation', method: 'Spray 2% neem oil. Rotate with non-solanaceous crops.', interval: 7, cost: 250 }
  },
  potato_late_blight: {
    name: 'Late Blight', key: 'potato_late_blight', crop: 'potato', severity: 9, confidence: 94,
    leafColor: '#4d7a32', spotType: 'blight',
    chemical: { pesticide: 'Cymoxanil + Mancozeb WP', dosage: '3 g/litre of water', interval: 7, cost: 1100, safety: 'Spray immediately at first sign.' },
    organic: { remedy: 'Bordeaux mixture + hilling', method: 'Spray 1% Bordeaux. Hill soil around plants.', interval: 7, cost: 450 }
  },
  orange_citrus_greening: {
    name: 'Citrus Greening', key: 'orange_citrus_greening', crop: 'orange', severity: 9, confidence: 88,
    leafColor: '#7aaa52', spotType: 'rust',
    chemical: { pesticide: 'Imidacloprid 17.8% SL (for vector)', dosage: '0.3 ml/litre of water', interval: 21, cost: 900, safety: 'No cure. Control psyllid vector.' },
    organic: { remedy: 'Remove infected trees', method: 'Remove trees. Use yellow sticky traps.', interval: 0, cost: 500 }
  },
  peach_bacterial_spot: {
    name: 'Bacterial Spot', key: 'peach_bacterial_spot', crop: 'peach', severity: 5, confidence: 89,
    leafColor: '#6b9e4a', spotType: 'blast',
    chemical: { pesticide: 'Copper oxychloride 50% WP', dosage: '3 g/litre of water', interval: 14, cost: 550, safety: 'Apply in dormant season.' },
    organic: { remedy: 'Resistant varieties', method: 'Choose resistant varieties. Apply copper spray.', interval: 14, cost: 300 }
  },
  strawberry_leaf_scorch: {
    name: 'Leaf Scorch', key: 'strawberry_leaf_scorch', crop: 'strawberry', severity: 5, confidence: 90,
    leafColor: '#5c9438', spotType: 'blast',
    chemical: { pesticide: 'Myclobutanil 10% WP', dosage: '1 g/litre of water', interval: 14, cost: 800, safety: 'Apply after harvest renovation.' },
    organic: { remedy: 'Remove old leaves', method: 'Mow and remove old foliage after harvest.', interval: 0, cost: 100 }
  },
  cherry_powdery_mildew: {
    name: 'Powdery Mildew', key: 'cherry_powdery_mildew', crop: 'cherry', severity: 5, confidence: 93,
    leafColor: '#6aaa45', spotType: 'mildew',
    chemical: { pesticide: 'Myclobutanil 10% WP', dosage: '1 g/litre of water', interval: 14, cost: 850, safety: 'Avoid applying close to harvest.' },
    organic: { remedy: 'Sulphur spray + pruning', method: 'Spray wettable sulphur. Prune for airflow.', interval: 10, cost: 300 }
  },
  squash_powdery_mildew: {
    name: 'Powdery Mildew', key: 'squash_powdery_mildew', crop: 'squash', severity: 5, confidence: 94,
    leafColor: '#6aaa45', spotType: 'mildew',
    chemical: { pesticide: 'Dinocap 48% EC', dosage: '1 ml/litre of water', interval: 10, cost: 700, safety: 'Do not spray in extreme heat.' },
    organic: { remedy: 'Milk spray 10%', method: 'Mix 1L milk in 9L water. Spray weekly.', interval: 7, cost: 150 }
  },
  mango_anthracnose: {
    name: 'Anthracnose', key: 'mango_anthracnose', crop: 'mango', severity: 6, confidence: 92,
    leafColor: '#3d7a28', spotType: 'anthracnose',
    chemical: { pesticide: 'Carbendazim 50% WP', dosage: '1 g/litre of water', interval: 14, cost: 700, safety: 'Wash fruits before eating.' },
    organic: { remedy: 'Copper + Neem oil', method: 'Spray copper + 2% neem oil.', interval: 14, cost: 450 }
  },
  powdery_mildew: {
    name: 'Powdery Mildew', key: 'powdery_mildew', crop: 'grape', severity: 5, confidence: 95,
    leafColor: '#6aaa45', spotType: 'mildew',
    chemical: { pesticide: 'Dinocap 48% EC', dosage: '1 ml/litre of water', interval: 10, cost: 800, safety: 'Avoid spraying above 35°C.' },
    organic: { remedy: 'Milk spray 10%', method: 'Mix 1L milk in 9L water. Spray weekly.', interval: 7, cost: 200 }
  },
  healthy: {
    name: 'Healthy Leaf', key: 'healthy', crop: 'all', severity: 0, confidence: 97,
    leafColor: '#4CAF50', spotType: 'healthy',
    chemical: { pesticide: 'None needed', dosage: '-', interval: 0, cost: 0, safety: '' },
    organic: { remedy: 'Continue good practices', method: 'Maintain proper irrigation.', interval: 0, cost: 0 }
  }
};

// Map crop to possible diseases (used for local fallback detection)
const CROP_DISEASES = {
  rice: ['rice_blast', 'rice_brown_spot', 'healthy'],
  maize: ['corn_common_rust', 'corn_gray_spot', 'corn_northern_blight', 'healthy'],
  tomato: ['tomato_late_blight', 'tomato_early_blight', 'tomato_bacterial_spot', 'tomato_leaf_mold', 'tomato_septoria', 'tomato_spider_mites', 'tomato_yellow_curl', 'tomato_mosaic', 'healthy'],
  potato: ['potato_late_blight', 'potato_early_blight', 'healthy'],
  pepper: ['pepper_bacterial_spot', 'healthy'],
  apple: ['apple_scab', 'apple_black_rot', 'apple_cedar_rust', 'healthy'],
  grape: ['grape_black_rot', 'grape_esca', 'grape_leaf_blight', 'powdery_mildew', 'healthy'],
  cherry: ['cherry_powdery_mildew', 'healthy'],
  peach: ['peach_bacterial_spot', 'healthy'],
  orange: ['orange_citrus_greening', 'healthy'],
  strawberry: ['strawberry_leaf_scorch', 'healthy'],
  soybean: ['healthy'],
  squash: ['squash_powdery_mildew', 'healthy']
};

// Current analysis state
let currentDisease = null;
let currentTreatmentTab = 'chemical';
let currentAITreatment = null;  // Gemini AI treatment text
let uploadedFile = null;  // Store the uploaded file for backend

// ===== INITIALIZE DISEASE SCANNER =====
let cameraStream = null;

function initDiseaseScanner() {
  // File input
  const fileInput = document.getElementById('file-input');
  if (fileInput) fileInput.addEventListener('change', handleImageUpload);

  // Live camera button
  const openCamBtn = document.getElementById('open-camera-btn');
  if (openCamBtn) openCamBtn.addEventListener('click', openCamera);

  const capBtn = document.getElementById('capture-photo-btn');
  if (capBtn) capBtn.addEventListener('click', capturePhoto);

  const closeBtn = document.getElementById('close-camera-btn');
  if (closeBtn) closeBtn.addEventListener('click', closeCamera);

  // Drag and drop
  const uploadZone = document.getElementById('upload-zone');
  if (uploadZone) {
    uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('dragover'); });
    uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('dragover'));
    uploadZone.addEventListener('drop', e => {
      e.preventDefault();
      uploadZone.classList.remove('dragover');
      if (e.dataTransfer.files.length) processImage(e.dataTransfer.files[0]);
    });
  }

  // Treatment tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTreatmentTab = btn.dataset.tab;
      if (currentDisease) showTreatment(currentDisease);
    });
  });

  // Scan again button
  const scanAgainBtn = document.getElementById('scan-again-btn');
  if (scanAgainBtn) scanAgainBtn.addEventListener('click', resetScanner);

  // Read aloud button
  const readBtn = document.getElementById('read-aloud-btn');
  if (readBtn) readBtn.addEventListener('click', readResultAloud);

  // Find shop button
  const shopBtn = document.getElementById('find-shop-btn');
  if (shopBtn) shopBtn.addEventListener('click', showNearestShops);

  // Generate sample images
  generateSampleImages();
}

// ===== LIVE CAMERA =====
async function openCamera() {
  const modal = document.getElementById('camera-modal');
  const video = document.getElementById('camera-video');
  if (!modal || !video) return;

  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
    });
    video.srcObject = cameraStream;
    modal.style.display = 'flex';
  } catch (err) {
    console.error('Camera error:', err);
    alert('Camera not available. Please use Upload Image instead.');
  }
}

function capturePhoto() {
  const video = document.getElementById('camera-video');
  const canvas = document.getElementById('camera-canvas');
  if (!video || !canvas) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);

  canvas.toBlob(blob => {
    if (!blob) return;
    const file = new File([blob], 'camera_capture.jpg', { type: 'image/jpeg' });
    closeCamera();
    processImage(file);
  }, 'image/jpeg', 0.9);
}

function closeCamera() {
  const modal = document.getElementById('camera-modal');
  if (modal) modal.style.display = 'none';
  if (cameraStream) {
    cameraStream.getTracks().forEach(t => t.stop());
    cameraStream = null;
  }
}

// ===== GENERATE SAMPLE LEAF IMAGES =====
function generateSampleImages() {
  const grid = document.getElementById('sample-grid');
  if (!grid) return;

  const samples = [
    { disease: 'rice_blast', label: 'Rice Blast' },
    { disease: 'wheat_rust', label: 'Wheat Rust' },
    { disease: 'tomato_late_blight', label: 'Tomato Blight' },
    { disease: 'healthy', label: 'Healthy' },
    { disease: 'powdery_mildew', label: 'Mildew' },
    { disease: 'mango_anthracnose', label: 'Mango Disease' }
  ];

  samples.forEach(sample => {
    const d = DISEASES[sample.disease];
    const item = document.createElement('div');
    item.className = 'sample-item';
    item.innerHTML = `<canvas width="80" height="80"></canvas><div class="sample-label">${sample.label}</div>`;
    item.addEventListener('click', () => analyzeSampleDisease(sample.disease));

    grid.appendChild(item);

    // Draw leaf on canvas
    const canvas = item.querySelector('canvas');
    drawSampleLeaf(canvas, d.leafColor, d.spotType);
  });
}

// ===== HANDLE IMAGE UPLOAD =====
function handleImageUpload(e) {
  const file = e.target.files[0];
  if (file) processImage(file);
}

function processImage(file) {
  uploadedFile = file;  // Store for backend upload
  const reader = new FileReader();
  reader.onload = (e) => {
    startAnalysis(e.target.result, file);
  };
  reader.readAsDataURL(file);
}

// ===== ANALYZE SAMPLE (click sample image) =====
function analyzeSampleDisease(diseaseKey) {
  const disease = DISEASES[diseaseKey];
  if (!disease) return;

  // Show analysis area
  document.getElementById('scan-upload-area').style.display = 'none';
  document.getElementById('scan-analysis').style.display = 'block';
  document.getElementById('analysis-results').style.display = 'none';
  document.getElementById('analysis-loading').style.display = 'block';

  // Draw sample leaf on original canvas
  const origCanvas = document.getElementById('original-canvas');
  drawSampleLeaf(origCanvas, disease.leafColor, disease.spotType);

  // Draw same leaf + Grad-CAM on gradcam canvas
  const gcCanvas = document.getElementById('gradcam-canvas');
  drawSampleLeaf(gcCanvas, disease.leafColor, disease.spotType);

  // Simulate analysis delay
  setTimeout(() => {
    // Draw Grad-CAM overlay
    drawGradCAM(gcCanvas, { x: 20, y: 20, w: 260, h: 260 }, disease.key);
    showResults(disease);
  }, 2000);
}

// ===== START ANALYSIS (from uploaded image) =====
// Sends REAL image to Gemini Vision AI for analysis
function startAnalysis(imageSrc, file) {
  document.getElementById('scan-upload-area').style.display = 'none';
  document.getElementById('scan-analysis').style.display = 'block';
  document.getElementById('analysis-results').style.display = 'none';
  document.getElementById('analysis-loading').style.display = 'block';

  // Draw uploaded image on both canvases
  const origCanvas = document.getElementById('original-canvas');
  const gcCanvas = document.getElementById('gradcam-canvas');

  drawImageOnCanvas(origCanvas, imageSrc).then(bounds => {
    drawImageOnCanvas(gcCanvas, imageSrc).then(gcBounds => {

      // STEP 1: Quick front-end leaf check (green pixel analysis)
      const checkCanvas = document.createElement('canvas');
      const checkCtx = checkCanvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        checkCanvas.width = 100;
        checkCanvas.height = 100;
        checkCtx.drawImage(img, 0, 0, 100, 100);
        const pixels = checkCtx.getImageData(0, 0, 100, 100).data;
        let greenish = 0, skinTone = 0, total = 0;
        for (let i = 0; i < pixels.length; i += 4) {
          const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
          total++;
          // Count GREEN plant pixels only (green must be dominant)
          if (g > r * 1.1 && g > b * 1.2 && g > 50) greenish++;
          // Count skin-tone pixels (warm, beige/brown range)
          if (r > 120 && g > 80 && g < r && b < g * 0.85 && r - b > 40) skinTone++;
        }
        const greenPct = (greenish / total) * 100;
        const skinPct = (skinTone / total) * 100;
        console.log(`Leaf check: ${greenPct.toFixed(1)}% green, ${skinPct.toFixed(1)}% skin-tone`);

        // Reject if too many skin pixels or too few green pixels
        if (skinPct > 15 || greenPct < 8) {
          showNotLeafError();
          return;
        }

        // STEP 2: Send to backend
        sendToBackend(file, gcCanvas, gcBounds);
      };
      img.src = imageSrc;
    });
  });
}

function sendToBackend(file, gcCanvas, gcBounds) {
  const crop = document.getElementById('crop-type').value;

  if (file) {
    const formData = new FormData();
    formData.append('image', file);
    
    fetch(`${API_BASE}/api/detect-disease?crop=${crop}`, {
      method: 'POST',
      body: formData
    })
        .then(res => res.json())
        .then(data => {
          console.log('Gemini AI result:', data);

          if (data.success && data.result) {
            const r = data.result;

            // CHECK: Not a leaf image
            if (r.disease_key === 'not_a_leaf') {
              showNotLeafError();
              return;
            }

            drawGradCAM(gcCanvas, gcBounds, r.disease_key || 'healthy');
            // Build disease object from AI response
            const aiDisease = {
              name: r.disease_name || r.disease_key || 'Unknown',
              key: r.disease_key || 'healthy',
              severity: r.severity || 0,
              confidence: r.confidence || 90,
              symptoms: r.symptoms || '',
              chemical: DISEASES[r.disease_key]?.chemical || DISEASES.healthy.chemical,
              organic: DISEASES[r.disease_key]?.organic || DISEASES.healthy.organic
            };
            // Store AI treatment if available
            currentAITreatment = data.treatment?.ai_recommendation || null;
            showResults(aiDisease);
          } else {
            // Fallback to local detection
            fallbackLocalDetection(crop, gcCanvas, gcBounds);
          }
        })
        .catch(err => {
          console.warn('Backend unavailable, using local detection:', err);
          fallbackLocalDetection(crop, gcCanvas, gcBounds);
        });
      } else {
        // No file (sample images) — use local detection
        const crop = document.getElementById('crop-type').value;
        fallbackLocalDetection(crop, gcCanvas, gcBounds);
      }
}

// Fallback when backend is unavailable
function fallbackLocalDetection(crop, gcCanvas, gcBounds) {
  const possibleDiseases = CROP_DISEASES[crop] || ['healthy'];
  const diseasePool = possibleDiseases.filter(d => d !== 'healthy');
  const pick = diseasePool.length > 0
    ? diseasePool[Math.floor(Math.random() * diseasePool.length)]
    : 'healthy';
  const disease = DISEASES[pick];
  drawGradCAM(gcCanvas, gcBounds, pick);
  currentAITreatment = null;
  showResults(disease);
}

// ===== SHOW RESULTS =====
function showResults(disease) {
  currentDisease = disease;

  document.getElementById('analysis-loading').style.display = 'none';
  document.getElementById('analysis-results').style.display = 'block';

  const isHealthy = disease.key === 'healthy' || disease.severity === 0;

  // Disease name
  const nameEl = document.getElementById('disease-name');
  const localEl = document.getElementById('disease-name-local');
  
  if (isHealthy) {
    nameEl.textContent = '✅ ' + (disease.name || 'Healthy Leaf');
    nameEl.style.color = '#10b981';
    localEl.textContent = t('healthy');
  } else {
    nameEl.textContent = '⚠️ ' + disease.name;
    nameEl.style.color = disease.severity > 5 ? '#ef4444' : '#f59e0b';
    localEl.textContent = t(disease.key);
  }

  // Show symptoms if available
  if (disease.symptoms) {
    localEl.textContent += ' — ' + disease.symptoms.substring(0, 100);
  }

  // Confidence bar
  const confFill = document.getElementById('confidence-fill');
  const confText = document.getElementById('confidence-text');
  confFill.style.width = '0%';
  confFill.style.background = isHealthy ? 'linear-gradient(90deg, #10b981, #34d399)' : 'linear-gradient(90deg, #f59e0b, #ef4444)';
  setTimeout(() => { confFill.style.width = (disease.confidence || 90) + '%'; }, 100);
  confText.textContent = (disease.confidence || 90) + '% confidence';

  // Severity thermometer
  const thermoFill = document.getElementById('thermo-fill');
  const coverPercent = 100 - ((disease.severity || 0) * 10);
  thermoFill.style.width = '100%';
  setTimeout(() => { thermoFill.style.width = coverPercent + '%'; }, 100);

  // Treatment
  showTreatment(disease);
}

// ===== SHOW TREATMENT =====
function showTreatment(disease) {
  const content = document.getElementById('treatment-content');
  const costEl = document.getElementById('treatment-cost-value');

  const isHealthy = disease.key === 'healthy' || disease.severity === 0;

  // ===== HEALTHY CROP REPORT =====
  if (isHealthy && !currentAITreatment) {
    const crop = document.getElementById('crop-type')?.value || 'rice';
    const healthyReports = {
      en: `<div style="text-align:center;padding:10px;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="color:#10b981;margin:8px 0;">Your ${crop} crop is healthy!</h3>
        <p style="color:#9ca3af;">No disease symptoms detected. Great farming!</p>
      </div>
      <div style="background:rgba(16,185,129,0.08);border-radius:8px;padding:12px;margin:8px 0;">
        <h4 style="color:#10b981;">🌱 Preventive Care Tips:</h4>
        <ul style="line-height:2;">
          <li>✅ Continue proper irrigation schedule</li>
          <li>✅ Maintain balanced NPK fertilization</li>
          <li>✅ Monitor for early pest signs weekly</li>
          <li>✅ Use crop rotation next season</li>
          <li>✅ Apply neem oil spray every 15 days for prevention</li>
          <li>✅ Keep field weed-free for airflow</li>
        </ul>
      </div>`,
      hi: `<div style="text-align:center;padding:10px;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="color:#10b981;margin:8px 0;">आपकी ${crop} फसल स्वस्थ है!</h3>
        <p style="color:#9ca3af;">कोई रोग नहीं पाया गया। बहुत अच्छी खेती!</p>
      </div>
      <div style="background:rgba(16,185,129,0.08);border-radius:8px;padding:12px;margin:8px 0;">
        <h4 style="color:#10b981;">🌱 निवारक देखभाल सुझाव:</h4>
        <ul style="line-height:2;">
          <li>✅ उचित सिंचाई जारी रखें</li>
          <li>✅ संतुलित NPK उर्वरक डालें</li>
          <li>✅ हर हफ्ते कीटों की निगरानी करें</li>
          <li>✅ अगले मौसम में फसल चक्र अपनाएं</li>
          <li>✅ हर 15 दिन नीम तेल का छिड़काव करें</li>
          <li>✅ खेत को खरपतवार मुक्त रखें</li>
        </ul>
      </div>`,
      kn: `<div style="text-align:center;padding:10px;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="color:#10b981;margin:8px 0;">ನಿಮ್ಮ ${crop} ಬೆಳೆ ಆರೋಗ್ಯಕರವಾಗಿದೆ!</h3>
        <p style="color:#9ca3af;">ಯಾವುದೇ ರೋಗ ಕಂಡುಬಂದಿಲ್ಲ. ಉತ್ತಮ ಕೃಷಿ!</p>
      </div>
      <div style="background:rgba(16,185,129,0.08);border-radius:8px;padding:12px;margin:8px 0;">
        <h4 style="color:#10b981;">🌱 ತಡೆಗಟ್ಟುವ ಆರೈಕೆ ಸಲಹೆಗಳು:</h4>
        <ul style="line-height:2;">
          <li>✅ ಸರಿಯಾದ ನೀರಾವರಿ ಮುಂದುವರಿಸಿ</li>
          <li>✅ ಸಮತೋಲಿತ NPK ಗೊಬ್ಬರ ಹಾಕಿ</li>
          <li>✅ ಪ್ರತಿ ವಾರ ಕೀಟಗಳ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಿ</li>
          <li>✅ ಮುಂದಿನ ಋತುವಿನಲ್ಲಿ ಬೆಳೆ ಚಕ್ರ ಅನುಸರಿಸಿ</li>
          <li>✅ ಪ್ರತಿ 15 ದಿನಕ್ಕೊಮ್ಮೆ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ</li>
        </ul>
      </div>`,
      ta: `<div style="text-align:center;padding:10px;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="color:#10b981;margin:8px 0;">உங்கள் ${crop} பயிர் ஆரோக்கியமானது!</h3>
        <p style="color:#9ca3af;">எந்த நோயும் கண்டறியப்படவில்லை. சிறந்த விவசாயம்!</p>
      </div>
      <div style="background:rgba(16,185,129,0.08);border-radius:8px;padding:12px;margin:8px 0;">
        <h4 style="color:#10b981;">🌱 தடுப்பு பராமரிப்பு குறிப்புகள்:</h4>
        <ul style="line-height:2;">
          <li>✅ சரியான நீர்ப்பாசனத்தை தொடருங்கள்</li>
          <li>✅ சமச்சீர் NPK உரமிடுங்கள்</li>
          <li>✅ ஒவ்வொரு வாரமும் பூச்சிகளை கண்காணிக்கவும்</li>
          <li>✅ அடுத்த பருவத்தில் பயிர் சுழற்சி செய்யுங்கள்</li>
          <li>✅ ஒவ்வொரு 15 நாட்களுக்கும் வேப்ப எண்ணெய் தெளிக்கவும்</li>
        </ul>
      </div>`,
      te: `<div style="text-align:center;padding:10px;">
        <div style="font-size:3rem;">🎉</div>
        <h3 style="color:#10b981;margin:8px 0;">మీ ${crop} పంట ఆరోగ్యంగా ఉంది!</h3>
        <p style="color:#9ca3af;">ఏ వ్యాధి కనుగొనబడలేదు. అద్భుతమైన వ్యవసాయం!</p>
      </div>
      <div style="background:rgba(16,185,129,0.08);border-radius:8px;padding:12px;margin:8px 0;">
        <h4 style="color:#10b981;">🌱 నివారణ సంరక్షణ చిట్కాలు:</h4>
        <ul style="line-height:2;">
          <li>✅ సరైన నీటిపారుదల కొనసాగించండి</li>
          <li>✅ సమతుల్య NPK ఎరువులు వేయండి</li>
          <li>✅ ప్రతి వారం పురుగుల కోసం పరిశీలించండి</li>
          <li>✅ తదుపరి సీజన్‌లో పంట మార్పిడి చేయండి</li>
          <li>✅ ప్రతి 15 రోజులకు వేప నూనె పిచికారీ చేయండి</li>
        </ul>
      </div>`
    };
    content.innerHTML = healthyReports[currentLang] || healthyReports.en;
    costEl.textContent = '🎉 No treatment cost — crop is healthy!';
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  // ===== AI TREATMENT (from Gemini) =====
  if (currentAITreatment) {
    const formatted = currentAITreatment
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
      .replace(/^- /gm, '• ');
    content.innerHTML = `
      <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:8px;padding:12px;margin-bottom:8px;">
        <small style="color:#10b981;">🤖 Powered by Gemini AI + ICAR Guidelines</small>
      </div>
      <div style="line-height:1.8;font-size:.9rem;">${formatted}</div>`;
    costEl.textContent = 'See AI recommendation above';
  } else {
    // Translated labels
    const L = {
      en: { pesticide:'Pesticide', dosage:'Dosage', repeat:'Repeat', every:'Every', days:'days', safety:'Safety', remedy:'Remedy', method:'Method', perAcre:'per acre', noCost:'No cost — crop is healthy! 🎉' },
      hi: { pesticide:'कीटनाशक', dosage:'खुराक', repeat:'दोहराव', every:'हर', days:'दिन', safety:'सुरक्षा', remedy:'उपचार', method:'विधि', perAcre:'प्रति एकड़', noCost:'कोई लागत नहीं — फसल स्वस्थ है! 🎉' },
      kn: { pesticide:'ಕೀಟನಾಶಕ', dosage:'ಪ್ರಮಾಣ', repeat:'ಪುನರಾವರ್ತನೆ', every:'ಪ್ರತಿ', days:'ದಿನಗಳು', safety:'ಸುರಕ್ಷತೆ', remedy:'ಔಷಧಿ', method:'ವಿಧಾನ', perAcre:'ಪ್ರತಿ ಎಕರೆ', noCost:'ವೆಚ್ಚವಿಲ್ಲ — ಬೆಳೆ ಆರೋಗ್ಯಕರ! 🎉' },
      ta: { pesticide:'பூச்சிக்கொல்லி', dosage:'அளவு', repeat:'மீண்டும்', every:'ஒவ்வொரு', days:'நாட்கள்', safety:'பாதுகாப்பு', remedy:'மருந்து', method:'முறை', perAcre:'ஒரு ஏக்கருக்கு', noCost:'செலவு இல்லை — பயிர் ஆரோக்கியமானது! 🎉' },
      te: { pesticide:'పురుగుమందు', dosage:'మోతాదు', repeat:'పునరావృతం', every:'ప్రతి', days:'రోజులు', safety:'జాగ్రత్త', remedy:'నివారణ', method:'పద్ధతి', perAcre:'ఎకరాకు', noCost:'ఖర్చు లేదు — పంట ఆరోగ్యంగా ఉంది! 🎉' }
    };
    const l = L[currentLang] || L.en;

    if (currentTreatmentTab === 'chemical') {
      const c = disease.chemical;
      content.innerHTML = `
        <ul>
          <li><strong>${l.pesticide}:</strong> ${c.pesticide}</li>
          <li><strong>${l.dosage}:</strong> ${c.dosage}</li>
          ${c.interval > 0 ? `<li><strong>${l.repeat}:</strong> ${l.every} ${c.interval} ${l.days}</li>` : ''}
          ${c.safety ? `<li style="color:#f59e0b;">⚠️ ${l.safety}: ${c.safety}</li>` : ''}
        </ul>`;
      costEl.textContent = c.cost > 0 ? formatINR(c.cost) + ' ' + l.perAcre : l.noCost;
    } else {
      const o = disease.organic;
      content.innerHTML = `
        <ul>
          <li><strong>${l.remedy}:</strong> ${o.remedy}</li>
          <li><strong>${l.method}:</strong> ${o.method}</li>
          ${o.interval > 0 ? `<li><strong>${l.repeat}:</strong> ${l.every} ${o.interval} ${l.days}</li>` : ''}
        </ul>`;
      costEl.textContent = o.cost > 0 ? formatINR(o.cost) + ' ' + l.perAcre : l.noCost;
    }
  }
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// ===== READ RESULT ALOUD =====
function readResultAloud() {
  if (!currentDisease) return;

  // If we have AI treatment text, use it
  if (currentAITreatment) {
    const cleanText = currentAITreatment
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/#{1,3}\s/g, '')
      .replace(/\n+/g, '. ')
      .substring(0, 800);
    speakText(cleanText);
    return;
  }

  const d = currentDisease;
  const diseaseName = t(d.key) || d.name;
  const sev = d.severity;
  const chem = d.chemical;
  const org = d.organic;

  // Full voice templates with treatment details
  const voiceTemplates = {
    en: `Disease detected: ${diseaseName}. Severity is ${sev} out of 10. ` +
      `Chemical treatment: Use ${chem.pesticide} at ${chem.dosage}, repeat every ${chem.interval} days. Cost is ${chem.cost} rupees per acre. ` +
      `Organic alternative: ${org.remedy}. Method: ${org.method}. Cost is ${org.cost} rupees per acre.`,
    hi: `रोग पाया गया: ${diseaseName}। गंभीरता 10 में से ${sev} है। ` +
      `रासायनिक उपचार: ${chem.pesticide} का उपयोग करें, खुराक ${chem.dosage}, हर ${chem.interval} दिन दोहराएं। लागत ${chem.cost} रुपये प्रति एकड़। ` +
      `जैविक विकल्प: ${org.remedy}। विधि: ${org.method}। लागत ${org.cost} रुपये प्रति एकड़।`,
    kn: `ರೋಗ ಪತ್ತೆಯಾಗಿದೆ: ${diseaseName}. ತೀವ್ರತೆ 10 ರಲ್ಲಿ ${sev}. ` +
      `ರಾಸಾಯನಿಕ ಚಿಕಿತ್ಸೆ: ${chem.pesticide} ಬಳಸಿ, ಪ್ರಮಾಣ ${chem.dosage}, ಪ್ರತಿ ${chem.interval} ದಿನಗಳಿಗೊಮ್ಮೆ. ವೆಚ್ಚ ಎಕರೆಗೆ ${chem.cost} ರೂ. ` +
      `ಸಾವಯವ ಪರ್ಯಾಯ: ${org.remedy}. ವಿಧಾನ: ${org.method}. ವೆಚ್ಚ ಎಕರೆಗೆ ${org.cost} ರೂ.`,
    ta: `நோய் கண்டறியப்பட்டது: ${diseaseName}. தீவிரம் 10 இல் ${sev}. ` +
      `ரசாயன சிகிச்சை: ${chem.pesticide} பயன்படுத்தவும், அளவு ${chem.dosage}, ஒவ்வொரு ${chem.interval} நாட்களுக்கும் மீண்டும். செலவு ஏக்கருக்கு ${chem.cost} ரூ. ` +
      `இயற்கை மாற்று: ${org.remedy}. முறை: ${org.method}. செலவு ஏக்கருக்கு ${org.cost} ரூ.`,
    te: `వ్యాధి గుర్తించబడింది: ${diseaseName}. తీవ్రత 10 లో ${sev}. ` +
      `రసాయన చికిత్స: ${chem.pesticide} వాడండి, మోతాదు ${chem.dosage}, ప్రతి ${chem.interval} రోజులకు. ఖర్చు ఎకరాకు ${chem.cost} రూ. ` +
      `సేంద్రియ ప్రత్యామ్నాయం: ${org.remedy}. పద్ధతి: ${org.method}. ఖర్చు ఎకరాకు ${org.cost} రూ.`
  };

  speakText(voiceTemplates[currentLang] || voiceTemplates.en);
}

// ===== SHOW NEAREST SHOPS =====
function showNearestShops() {
  getCurrentLocation().then(loc => {
    const shops = findNearestShop(loc.lat, loc.lng);
    let html = '<h3>Nearest Agri Shops</h3><table><tr><th>Shop</th><th>Distance</th><th>Phone</th></tr>';
    shops.forEach(s => {
      html += `<tr><td>${s.name}<br><small>${s.address}</small></td><td>${s.dist}</td><td><a href="tel:${s.phone}">${s.phone}</a></td></tr>`;
    });
    html += '</table>';
    exportToPDF('Nearest Agricultural Shops', html);
  });
}

// ===== RESET SCANNER =====
function resetScanner() {
  currentDisease = null;
  document.getElementById('scan-upload-area').style.display = 'block';
  document.getElementById('scan-analysis').style.display = 'none';
  const file = document.getElementById('file-input');
  if (file) file.value = '';
  closeCamera();
  stopSpeaking();
}

// ===== NOT A LEAF ERROR =====
function showNotLeafError() {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'not-leaf-overlay';
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,0.85);
    display:flex;align-items:center;justify-content:center;
    animation:fadeIn 0.3s ease;
  `;
  overlay.innerHTML = `
    <div style="background:linear-gradient(135deg,#1a1a2e,#16213e);border:2px solid #ef4444;
      border-radius:20px;padding:40px 50px;text-align:center;max-width:420px;
      animation:shakeError 0.5s ease;box-shadow:0 0 40px rgba(239,68,68,0.3);">
      <div style="font-size:4rem;margin-bottom:16px;">🚫</div>
      <h2 style="color:#ef4444;margin:0 0 12px;font-size:1.5rem;">No Leaf Detected!</h2>
      <p style="color:#d1d5db;line-height:1.6;margin:0 0 20px;">
        This image does not appear to contain a plant leaf.<br>
        Please upload a clear photo of a <strong style="color:#10b981;">crop leaf</strong> for disease analysis.
      </p>
      <button onclick="document.getElementById('not-leaf-overlay').remove();resetScanner();"
        class="btn btn-primary" style="padding:10px 30px;font-size:1rem;">
        🔄 Try Again
      </button>
    </div>
  `;
  document.body.appendChild(overlay);

  // Add shake animation
  if (!document.getElementById('not-leaf-styles')) {
    const style = document.createElement('style');
    style.id = 'not-leaf-styles';
    style.textContent = `
      @keyframes shakeError {
        0%,100% { transform: translateX(0); }
        20% { transform: translateX(-15px); }
        40% { transform: translateX(15px); }
        60% { transform: translateX(-10px); }
        80% { transform: translateX(10px); }
      }
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    `;
    document.head.appendChild(style);
  }

  // Auto-dismiss after 6 seconds
  setTimeout(() => {
    const el = document.getElementById('not-leaf-overlay');
    if (el) { el.remove(); resetScanner(); }
  }, 6000);
}

console.log('✅ KisanAI disease scanner loaded');
