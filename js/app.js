// ===== KisanAI Main App =====
// Initialization, SPA routing, navigation, animations

// ===== SPA ROUTER =====
let currentPage = 'home';
const pageInitialized = { home: false, scan: false, dashboard: false, guide: false, officer: false };

function navigateTo(page) {
  if (page === currentPage) return;

  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) {
    target.classList.add('active');
    currentPage = page;

    // Initialize page modules on first visit
    if (!pageInitialized[page]) {
      pageInitialized[page] = true;
      switch (page) {
        case 'scan': initDiseaseScanner(); break;
        case 'dashboard': initFarmerDashboard(); break;
        case 'guide': initGuide(); break;
        case 'officer':
          // Small delay so map container has dimensions
          setTimeout(() => initOfficerDashboard(), 200);
          break;
      }
    } else if (page === 'officer' && officerMap) {
      // Fix map size on re-visit
      setTimeout(() => officerMap.invalidateSize(), 200);
    }
  }

  // Update nav links
  document.querySelectorAll('.nav-link, .mobile-nav-item').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== NAVIGATION EVENT LISTENERS =====
function setupNavigation() {
  // Desktop nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // Mobile bottom nav
  document.querySelectorAll('.mobile-nav-item').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      navigateTo(link.dataset.page);
    });
  });

  // Hero CTA buttons
  const scanBtn = document.getElementById('hero-scan-btn');
  if (scanBtn) scanBtn.addEventListener('click', () => navigateTo('scan'));

  const dashBtn = document.getElementById('hero-dashboard-btn');
  if (dashBtn) dashBtn.addEventListener('click', () => navigateTo('dashboard'));

  // Feature cards navigate to relevant pages
  const featureMap = { 'feature-disease': 'scan', 'feature-yield': 'dashboard', 'feature-water': 'dashboard', 'feature-satellite': 'dashboard' };
  Object.entries(featureMap).forEach(([id, page]) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => navigateTo(page));
  });

  // Language selector
  const langSelect = document.getElementById('language-selector');
  if (langSelect) {
    langSelect.addEventListener('change', () => setLanguage(langSelect.value));
  }

  // Voice toggle
  const voiceBtn = document.getElementById('voice-toggle');
  if (voiceBtn) voiceBtn.addEventListener('click', toggleVoice);
}

// ===== HERO ANIMATIONS =====
function animateHeroStats() {
  animateNumber(document.getElementById('stat-farmers'), 12450, 2500);
  animateNumber(document.getElementById('stat-scans'), 48320, 2500);
  animateNumber(document.getElementById('stat-accuracy'), '94%', 2000);
}

function createParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    const size = randomBetween(2, 5);
    const x = randomBetween(0, 100);
    const duration = randomBetween(15, 35);
    const delay = randomBetween(0, 15);
    const opacity = randomFloat(0.1, 0.4);

    particle.style.cssText = `
      position:absolute; width:${size}px; height:${size}px;
      background:rgba(16,185,129,${opacity}); border-radius:50%;
      left:${x}%; top:${randomBetween(0, 100)}%;
      animation: float ${duration}s ${delay}s infinite ease-in-out;
    `;
    container.appendChild(particle);
  }

  // Add float animation
  if (!document.getElementById('particle-styles')) {
    const style = document.createElement('style');
    style.id = 'particle-styles';
    style.textContent = `
      @keyframes float {
        0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        50% { transform: translateY(-120px) translateX(${randomBetween(-30, 30)}px); }
      }
    `;
    document.head.appendChild(style);
  }
}

// Feature cards entrance animation
function animateFeatureCards() {
  observeElements('.feature-card, .impact-card', el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100);
  });
}

// ===== SPLASH SCREEN =====
function hideSplash() {
  const splash = document.getElementById('splash-screen');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('hidden');
      // Remove from DOM after animation
      setTimeout(() => splash.remove(), 600);
    }, 2200);
  }
}

// ===== APP INITIALIZATION =====
function initApp() {
  console.log('🌾 KisanAI initializing...');

  // Initialize Lucide icons
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // Setup i18n
  initI18n();

  // Setup navigation
  setupNavigation();

  // Splash screen
  hideSplash();

  // Hero animations (after splash)
  setTimeout(() => {
    animateHeroStats();
    createParticles();
    animateFeatureCards();
  }, 2500);

  // Mark home as initialized
  pageInitialized.home = true;

  console.log('✅ KisanAI ready!');
}

// ===== START APP WHEN DOM IS READY =====
document.addEventListener('DOMContentLoaded', initApp);
