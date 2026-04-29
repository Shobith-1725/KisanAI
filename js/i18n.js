// ===== KisanAI Internationalization (i18n) =====
// Supports: English, Hindi, Kannada, Tamil, Telugu

const TRANSLATIONS = {
  en: {
    hero_title: "Protecting India's Crops<br><span class='gradient-text'>With Intelligence</span>",
    hero_desc: "Detect crop diseases in seconds. Predict yields with AI. Save water with smart irrigation. Built for 146 million Indian farmers.",
    scan_crop: "Scan Your Crop", view_dashboard: "View Dashboard",
    farmers_helped: "Farmers Helped", scans_done: "Scans Completed", accuracy: "Detection Accuracy",
    features_title: "What KisanAI Does",
    feature_disease: "Disease Detection", feature_disease_desc: "Photograph any leaf → get instant AI diagnosis with treatment in your language. Works offline.",
    feature_yield: "Yield Prediction", feature_yield_desc: "AI predicts your harvest 14 days ahead using weather, soil, and crop data with 94% accuracy.",
    feature_water: "Smart Irrigation", feature_water_desc: "Save 31% water with AI-optimized irrigation schedules based on soil moisture and weather.",
    feature_satellite: "Satellite Monitoring", feature_satellite_desc: "NDVI satellite imagery detects crop stress 10 days before visible symptoms appear.",
    scan_title: "Scan Your Crop", scan_desc: "Take a photo or upload an image of the affected leaf",
    take_photo: "Take Photo", upload_image: "Upload Image", select_crop: "Select your crop:",
    try_samples: "Try sample images:", analyzing: "Analyzing leaf...",
    diagnosis: "Diagnosis", severity: "Severity", treatment: "Treatment Plan",
    chemical: "Chemical", organic: "Organic",
    find_shop: "Find Nearest Agri Shop", read_aloud: "Read Aloud in My Language", scan_again: "Scan Another Leaf",
    my_farm: "My Farm Dashboard", weather: "Weather Forecast", soil_health: "Soil Health",
    irrigation: "Irrigation Schedule", yield_pred: "Yield Prediction", crop_health: "Crop Health Timeline",
    water_saved: "Water Saved This Month", officer_dash: "District Agricultural Officer Dashboard",
    home: "Home", scan: "Scan", farm: "Farm", officer: "Officer", guide: "Guide",
    guide_title: "Crop Growing Guide", guide_desc: "Step-by-step guide to grow any crop from seed to harvest",
    generate_guide: "Generate AI Growing Guide", guide_quick_info: "Quick Crop Info",
    guide_generating: "Generating growing guide with AI...",
    hero_badge: "🤖 AI-Powered Agriculture",
    impact_title: "Impact Numbers", impact_yield: "Yield Increase", impact_water: "Water Saved",
    impact_savings: "Annual Savings/Farmer", impact_speed: "Disease Detection",
    // Disease names
    rice_blast: "Rice Blast", rice_brown_spot: "Rice Brown Spot", wheat_rust: "Wheat Rust",
    tomato_late_blight: "Tomato Late Blight", cotton_bollworm: "Cotton Bollworm Damage",
    mango_anthracnose: "Mango Anthracnose", powdery_mildew: "Powdery Mildew", healthy: "Healthy Leaf",
    // Treatment
    treat_chemical: "Apply {pesticide} at {dosage} per acre. Spray early morning or evening. Repeat after {interval} days.",
    treat_organic: "Use {remedy}. Apply {method}. Repeat every {interval} days.",
    cost_estimate: "Estimated cost: ₹{cost} per acre",
    // Voice
    voice_result: "Disease detected: {disease}. Severity is {severity} out of 10. Treatment: {treatment}. Estimated cost: {cost} rupees per acre."
  },
  hi: {
    hero_title: "भारत की फसलों की रक्षा<br><span class='gradient-text'>बुद्धिमत्ता के साथ</span>",
    hero_desc: "सेकंडों में फसल रोग का पता लगाएं। AI से उपज का अनुमान लगाएं। स्मार्ट सिंचाई से पानी बचाएं। 14.6 करोड़ भारतीय किसानों के लिए बनाया गया।",
    scan_crop: "फसल स्कैन करें", view_dashboard: "डैशबोर्ड देखें",
    farmers_helped: "किसानों की मदद", scans_done: "स्कैन पूरे हुए", accuracy: "पहचान सटीकता",
    features_title: "KisanAI क्या करता है",
    feature_disease: "रोग पहचान", feature_disease_desc: "किसी भी पत्ती की फोटो लें → अपनी भाषा में तुरंत AI निदान और उपचार पाएं।",
    feature_yield: "उपज अनुमान", feature_yield_desc: "AI मौसम, मिट्टी और फसल डेटा का उपयोग करके 14 दिन पहले आपकी फसल का अनुमान लगाता है।",
    feature_water: "स्मार्ट सिंचाई", feature_water_desc: "मिट्टी की नमी और मौसम के आधार पर AI अनुकूलित सिंचाई से 31% पानी बचाएं।",
    feature_satellite: "उपग्रह निगरानी", feature_satellite_desc: "NDVI उपग्रह तस्वीरें दिखाई देने से 10 दिन पहले फसल तनाव का पता लगाती हैं।",
    scan_title: "अपनी फसल स्कैन करें", scan_desc: "प्रभावित पत्ती की फोटो लें या अपलोड करें",
    take_photo: "फोटो लें", upload_image: "तस्वीर अपलोड करें", select_crop: "अपनी फसल चुनें:",
    try_samples: "नमूना तस्वीरें आज़माएं:", analyzing: "पत्ती का विश्लेषण हो रहा है...",
    diagnosis: "निदान", severity: "गंभीरता", treatment: "उपचार योजना",
    chemical: "रासायनिक", organic: "जैविक",
    find_shop: "निकटतम कृषि दुकान खोजें", read_aloud: "मेरी भाषा में पढ़ें", scan_again: "दूसरी पत्ती स्कैन करें",
    my_farm: "मेरा खेत डैशबोर्ड", weather: "मौसम पूर्वानुमान", soil_health: "मिट्टी स्वास्थ्य",
    irrigation: "सिंचाई अनुसूची", yield_pred: "उपज अनुमान", crop_health: "फसल स्वास्थ्य समयरेखा",
    water_saved: "इस महीने पानी बचाया", officer_dash: "जिला कृषि अधिकारी डैशबोर्ड",
    home: "होम", scan: "स्कैन", farm: "खेत", officer: "अधिकारी", guide: "गाइड",
    guide_title: "फसल उगाने की गाइड", guide_desc: "बीज से फसल तक - हर कदम की जानकारी",
    generate_guide: "AI गाइड बनाएं", guide_quick_info: "फसल की त्वरित जानकारी",
    guide_generating: "AI से गाइड बनाई जा रही है...",
    hero_badge: "🤖 AI-संचालित कृषि",
    impact_title: "प्रभाव संख्याएं", impact_yield: "उपज वृद्धि", impact_water: "पानी बचाया",
    impact_savings: "वार्षिक बचत/किसान", impact_speed: "रोग पहचान",
    rice_blast: "चावल का ब्लास्ट", rice_brown_spot: "चावल का भूरा धब्बा", wheat_rust: "गेहूं का रतुआ",
    tomato_late_blight: "टमाटर का झुलसा", cotton_bollworm: "कपास की बॉलवर्म क्षति",
    mango_anthracnose: "आम का एन्थ्रेक्नोज", powdery_mildew: "चूर्णिल आसिता", healthy: "स्वस्थ पत्ती",
    voice_result: "रोग पाया गया: {disease}। गंभीरता 10 में से {severity} है। उपचार: {treatment}। अनुमानित लागत: {cost} रुपये प्रति एकड़।"
  },
  kn: {
    hero_title: "ಭಾರತದ ಬೆಳೆಗಳ ರಕ್ಷಣೆ<br><span class='gradient-text'>ಬುದ್ಧಿವಂತಿಕೆಯಿಂದ</span>",
    hero_desc: "ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಬೆಳೆ ರೋಗ ಪತ್ತೆ. AI ಮೂಲಕ ಇಳುವರಿ ಊಹೆ. ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿಯಿಂದ ನೀರು ಉಳಿಸಿ. 14.6 ಕೋಟಿ ಭಾರತೀಯ ರೈತರಿಗಾಗಿ.",
    scan_crop: "ಬೆಳೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ", view_dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಿ",
    farmers_helped: "ರೈತರಿಗೆ ಸಹಾಯ", scans_done: "ಸ್ಕ್ಯಾನ್ ಪೂರ್ಣ", accuracy: "ಪತ್ತೆ ನಿಖರತೆ",
    features_title: "KisanAI ಏನು ಮಾಡುತ್ತದೆ",
    feature_disease: "ರೋಗ ಪತ್ತೆ", feature_disease_desc: "ಯಾವುದೇ ಎಲೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ → ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ AI ರೋಗನಿರ್ಣಯ ಮತ್ತು ಚಿಕಿತ್ಸೆ ಪಡೆಯಿರಿ.",
    feature_yield: "ಇಳುವರಿ ಊಹೆ", feature_yield_desc: "AI ಹವಾಮಾನ, ಮಣ್ಣು ಮತ್ತು ಬೆಳೆ ಡೇಟಾ ಬಳಸಿ 14 ದಿನ ಮುಂಚೆ ಇಳುವರಿ ಊಹಿಸುತ್ತದೆ.",
    feature_water: "ಸ್ಮಾರ್ಟ್ ನೀರಾವರಿ", feature_water_desc: "ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಹವಾಮಾನದ ಆಧಾರದಲ್ಲಿ 31% ನೀರು ಉಳಿಸಿ.",
    feature_satellite: "ಉಪಗ್ರಹ ಮೇಲ್ವಿಚಾರಣೆ", feature_satellite_desc: "NDVI ಉಪಗ್ರಹ ಚಿತ್ರಗಳು ಗೋಚರ ಲಕ್ಷಣಗಳ 10 ದಿನ ಮೊದಲೇ ಬೆಳೆ ಒತ್ತಡ ಪತ್ತೆ ಮಾಡುತ್ತವೆ.",
    scan_title: "ನಿಮ್ಮ ಬೆಳೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ", scan_desc: "ಪ್ರಭಾವಿತ ಎಲೆಯ ಫೋಟೋ ತೆಗೆಯಿರಿ ಅಥವಾ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    take_photo: "ಫೋಟೋ ತೆಗೆಯಿರಿ", upload_image: "ಚಿತ್ರ ಅಪ್‌ಲೋಡ್", select_crop: "ನಿಮ್ಮ ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ:",
    try_samples: "ಮಾದರಿ ಚಿತ್ರಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ:", analyzing: "ಎಲೆ ವಿಶ್ಲೇಷಣೆ ನಡೆಯುತ್ತಿದೆ...",
    diagnosis: "ರೋಗನಿರ್ಣಯ", severity: "ತೀವ್ರತೆ", treatment: "ಚಿಕಿತ್ಸಾ ಯೋಜನೆ",
    chemical: "ರಾಸಾಯನಿಕ", organic: "ಸಾವಯವ",
    find_shop: "ಹತ್ತಿರದ ಕೃಷಿ ಅಂಗಡಿ ಹುಡುಕಿ", read_aloud: "ನನ್ನ ಭಾಷೆಯಲ್ಲಿ ಓದಿ", scan_again: "ಮತ್ತೊಂದು ಎಲೆ ಸ್ಕ್ಯಾನ್",
    my_farm: "ನನ್ನ ಹೊಲ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", weather: "ಹವಾಮಾನ ಮುನ್ಸೂಚನೆ", soil_health: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ",
    irrigation: "ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ", yield_pred: "ಇಳುವರಿ ಊಹೆ", crop_health: "ಬೆಳೆ ಆರೋಗ್ಯ ಟೈಮ್‌ಲೈನ್",
    water_saved: "ಈ ತಿಂಗಳು ಉಳಿಸಿದ ನೀರು", officer_dash: "ಜಿಲ್ಲಾ ಕೃಷಿ ಅಧಿಕಾರಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    home: "ಮುಖಪುಟ", scan: "ಸ್ಕ್ಯಾನ್", farm: "ಹೊಲ", officer: "ಅಧಿಕಾರಿ", guide: "ಗೈಡ್",
    guide_title: "ಬೆಳೆ ಬೆಳೆಯುವ ಮಾರ್ಗದರ್ಶಿ", guide_desc: "ಬೀಜದಿಂದ ಫಸಲಿನವರೆಗೆ ಹಂತ ಹಂತವಾಗಿ",
    generate_guide: "AI ಮಾರ್ಗದರ್ಶಿ ರಚಿಸಿ", guide_quick_info: "ಬೆಳೆ ತ್ವರಿತ ಮಾಹಿತಿ",
    guide_generating: "AI ಯಿಂದ ಮಾರ್ಗದರ್ಶಿ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
    hero_badge: "🤖 AI-ಚಾಲಿತ ಕೃಷಿ",
    impact_title: "ಪ್ರಭಾವ ಸಂಖ್ಯೆಗಳು", impact_yield: "ಇಳುವರಿ ಹೆಚ್ಚಳ", impact_water: "ನೀರು ಉಳಿತಾಯಿತು",
    impact_savings: "ವಾರ್ಷಿಕ ಉಳಿತಾಯ/ರೈತ", impact_speed: "ರೋಗ ಪತ್ತೆ",
    rice_blast: "ಭತ್ತದ ಬ್ಲಾಸ್ಟ್", rice_brown_spot: "ಭತ್ತದ ಕಂದು ಚುಕ್ಕೆ", wheat_rust: "ಗೋಧಿ ತುಕ್ಕು",
    tomato_late_blight: "ಟೊಮೇಟೋ ಅಂಗಮಾರಿ", cotton_bollworm: "ಹತ್ತಿ ಕಾಯಿಕೊರಕ",
    mango_anthracnose: "ಮಾವಿನ ಆಂಥ್ರಾಕ್ನೋಸ್", powdery_mildew: "ಬೂದು ತುಪ್ಪಟ ರೋಗ", healthy: "ಆರೋಗ್ಯಕರ ಎಲೆ",
    voice_result: "ರೋಗ ಪತ್ತೆಯಾಗಿದೆ: {disease}. ತೀವ್ರತೆ 10 ರಲ್ಲಿ {severity}. ಚಿಕಿತ್ಸೆ: {treatment}. ಅಂದಾಜು ವೆಚ್ಚ: {cost} ರೂಪಾಯಿ ಪ್ರತಿ ಎಕರೆ."
  },
  ta: {
    hero_title: "இந்தியாவின் பயிர்களைக் காத்தல்<br><span class='gradient-text'>நுண்ணறிவுடன்</span>",
    hero_desc: "வினாடிகளில் பயிர் நோயைக் கண்டறியுங்கள். AI மூலம் மகசூலைக் கணிக்கவும். புத்திசாலி நீர்ப்பாசனத்தால் நீரைச் சேமிக்கவும்.",
    scan_crop: "பயிரை ஸ்கேன் செய்", view_dashboard: "டாஷ்போர்டு",
    farmers_helped: "விவசாயிகளுக்கு உதவி", scans_done: "ஸ்கேன் முடிந்தது", accuracy: "கண்டறிதல் துல்லியம்",
    features_title: "KisanAI என்ன செய்கிறது",
    feature_disease: "நோய் கண்டறிதல்", feature_disease_desc: "எந்த இலையின் புகைப்படமும் எடுங்கள் → உங்கள் மொழியில் உடனடி AI நோய் கண்டறிதல் மற்றும் சிகிச்சை பெறுங்கள்.",
    feature_yield: "மகசூல் கணிப்பு", feature_yield_desc: "வானிலை, மண் மற்றும் பயிர் தரவைப் பயன்படுத்தி AI 14 நாட்களுக்கு முன்பே உங்கள் மகசூலைக் கணிக்கிறது.",
    feature_water: "புத்திசாலி நீர்ப்பாசனம்", feature_water_desc: "மண் ஈரப்பதம் மற்றும் வானிலையின் அடிப்படையில் AI உகந்த நீர்ப்பாசனத்தால் 31% நீரைச் சேமிக்கவும்.",
    feature_satellite: "செயற்கைக்கோள் கண்காணிப்பு", feature_satellite_desc: "NDVI செயற்கைக்கோள் படங்கள் கண்ணுக்குத் தெரியும் அறிகுறிகளுக்கு 10 நாட்களுக்கு முன்பே பயிர் அழுத்தத்தைக் கண்டறிகின்றன.",
    scan_title: "உங்கள் பயிரை ஸ்கேன் செய்யுங்கள்", scan_desc: "பாதிக்கப்பட்ட இலையின் புகைப்படம் எடுக்கவும்",
    take_photo: "புகைப்படம் எடு", upload_image: "படம் பதிவேற்று", select_crop: "உங்கள் பயிரைத் தேர்வு செய்:",
    try_samples: "மாதிரி படங்களை முயற்சிக்கவும்:", analyzing: "இலை பகுப்பாய்வு...", diagnosis: "நோய் கண்டறிதல்", severity: "தீவிரம்",
    treatment: "சிகிச்சை திட்டம்", chemical: "ரசாயன", organic: "இயற்கை",
    find_shop: "அருகிலுள்ள வேளாண் கடை", read_aloud: "என் மொழியில் படி", scan_again: "மீண்டும் ஸ்கேன்",
    my_farm: "என் பண்ணை", weather: "வானிலை", soil_health: "மண் ஆரோக்கியம்",
    irrigation: "நீர்ப்பாசன அட்டவணை", yield_pred: "மகசூல் கணிப்பு", crop_health: "பயிர் ஆரோக்கிய காலவரிசை",
    water_saved: "இம்மாதம் சேமித்த நீர்", officer_dash: "மாவட்ட வேளாண் அலுவலர் டாஷ்போர்டு",
    home: "முகப்பு", scan: "ஸ்கேன்", farm: "பண்ணை", officer: "அலுவலர்", guide: "வழிகாட்டி",
    guide_title: "பயிர் வளர்ப்பு வழிகாட்டி", guide_desc: "விதையிலிருந்து அறுவடை வரை படிப்படியாக",
    generate_guide: "AI வழிகாட்டி உருவாக்கு", guide_quick_info: "பயிர் விரைவு தகவல்",
    guide_generating: "AI மூலம் வழிகாட்டி உருவாக்கப்படுகிறது...",
    hero_badge: "🤖 AI-சாலித வேளாண்மை",
    impact_title: "பாதிப்பு எண்கள்", impact_yield: "மகசூல் அதிகரிப்பு", impact_water: "நீர் சேமிப்பு",
    impact_savings: "வருடாந்திர சேமிப்பு/விவசாயி", impact_speed: "நோய் கண்டறிதல்",
    rice_blast: "நெல் கருகல்", rice_brown_spot: "நெல் பழுப்பு புள்ளி", wheat_rust: "கோதுமை துரு",
    tomato_late_blight: "தக்காளி கருகல்", cotton_bollworm: "பருத்தி காய்ப்புழு",
    mango_anthracnose: "மாம்பழ அழுகல்", powdery_mildew: "வெண் பூஞ்சை", healthy: "ஆரோக்கியமான இலை",
    voice_result: "நோய் கண்டறியப்பட்டது: {disease}. தீவிரம் 10 இல் {severity}. சிகிச்சை: {treatment}. மதிப்பிடப்பட்ட செலவு: {cost} ரூபாய்."
  },
  te: {
    hero_title: "భారతదేశ పంటల రక్షణ<br><span class='gradient-text'>తెలివితేటలతో</span>",
    hero_desc: "సెకన్లలో పంట వ్యాధిని గుర్తించండి. AI తో దిగుబడిని అంచనా వేయండి. స్మార్ట్ నీటిపారుదలతో నీటిని ఆదా చేయండి.",
    scan_crop: "పంటను స్కాన్ చేయండి", view_dashboard: "డాష్‌బోర్డ్",
    farmers_helped: "రైతులకు సహాయం", scans_done: "స్కాన్ పూర్తి", accuracy: "గుర్తింపు ఖచ్చితత్వం",
    features_title: "KisanAI ఏమి చేస్తుంది",
    feature_disease: "వ్యాధి గుర్తింపు", feature_disease_desc: "ఏదైనా ఆకు ఫోటో తీయండి → మీ భాషలో తక్షణ AI వ్యాధి నిర్ధారణ మరియు చికిత్స పొందండి.",
    feature_yield: "దిగుబడి అంచనా", feature_yield_desc: "వాతావరణం, నేల మరియు పంట డేటాను ఉపయోగించి AI 14 రోజుల ముందుగా మీ దిగుబడిని అంచనా వేస్తుంది.",
    feature_water: "స్మార్ట్ నీటిపారుదల", feature_water_desc: "నేల తేమ మరియు వాతావరణం ఆధారంగా AI ఆప్టిమైజ్ చేసిన నీటిపారుదలతో 31% నీటిని ఆదా చేయండి.",
    feature_satellite: "ఉపగ్రహ పర్యవేక్షణ", feature_satellite_desc: "NDVI ఉపగ్రహ చిత్రాలు కనిపించే లక్షణాలకు 10 రోజుల ముందే పంట ఒత్తిడిని గుర్తిస్తాయి.",
    scan_title: "మీ పంటను స్కాన్ చేయండి", scan_desc: "ప్రభావిత ఆకు ఫోటో తీయండి",
    take_photo: "ఫోటో తీయండి", upload_image: "చిత్రం అప్‌లోడ్", select_crop: "మీ పంటను ఎంచుకోండి:",
    try_samples: "నమూనా చిత్రాలను ప్రయత్నించండి:", analyzing: "ఆకు విశ్లేషణ...", diagnosis: "రోగ నిర్ధారణ", severity: "తీవ్రత",
    treatment: "చికిత్స ప్రణాళిక", chemical: "రసాయన", organic: "సేంద్రీయ",
    find_shop: "సమీపంలోని వ్యవసాయ దుకాణం", read_aloud: "నా భాషలో చదవండి", scan_again: "మళ్ళీ స్కాన్",
    my_farm: "నా పొలం", weather: "వాతావరణం", soil_health: "నేల ఆరోగ్యం",
    irrigation: "నీటిపారుదల షెడ్యూల్", yield_pred: "దిగుబడి అంచనా", crop_health: "పంట ఆరోగ్య టైమ్‌లైన్",
    water_saved: "ఈ నెల ఆదా చేసిన నీరు", officer_dash: "జిల్లా వ్యవసాయ అధికారి డాష్‌బోర్డ్",
    home: "హోమ్", scan: "స్కాన్", farm: "పొలం", officer: "అధికారి", guide: "గైడ్",
    guide_title: "పంట పెంపకం గైడ్", guide_desc: "విత్తనం నుండి పంట వరకు దశల వారీగా",
    generate_guide: "AI గైడ్ రూపొందించు", guide_quick_info: "పంట శీఘ్ర సమాచారం",
    guide_generating: "AI ద్వారా గైడ్ రూపొందించబడుతోంది...",
    hero_badge: "🤖 AI-ఆధారిత వ్యవసాయం",
    impact_title: "ప్రభావ సంఖ్యలు", impact_yield: "దిగుబడి పెరుగుదల", impact_water: "నీరు ఆదా",
    impact_savings: "వార్షిక ఆదా/రైతు", impact_speed: "వ్యాధి గుర్తింపు",
    rice_blast: "వరి బ్లాస్ట్", rice_brown_spot: "వరి గోధుమ మచ్చ", wheat_rust: "గోధుమ తుప్పు",
    tomato_late_blight: "టమాటా ఆకు మచ్చ", cotton_bollworm: "పత్తి కాయతొలుచు పురుగు",
    mango_anthracnose: "మామిడి ఆంథ్రాక్నోస్", powdery_mildew: "బూడిద తెగులు", healthy: "ఆరోగ్యకరమైన ఆకు",
    voice_result: "వ్యాధి గుర్తించబడింది: {disease}. తీవ్రత 10 లో {severity}. చికిత్స: {treatment}. అంచనా ఖర్చు: {cost} రూపాయలు."
  }
};

// Crop names in all languages
const CROP_NAMES = {
  en: {
    cereals: "🌾 Cereals & Millets", vegetables: "🥬 Vegetables", fruits: "🍎 Fruits",
    cereals: "🌾 Cereals", vegetables: "🥬 Vegetables", fruits: "🍎 Fruits", pulses: "🌿 Others",
    rice: "🌾 Rice", maize: "🌽 Corn / Maize",
    tomato: "🍅 Tomato", potato: "🥔 Potato", pepper: "🌶️ Bell Pepper",
    apple: "🍎 Apple", grape: "🍇 Grape", cherry: "🍒 Cherry", peach: "🍑 Peach", orange: "🍊 Orange", strawberry: "🍓 Strawberry",
    soybean: "🫘 Soybean", squash: "🎃 Squash"
  },
  hi: {
    cereals: "🌾 अनाज", vegetables: "🥬 सब्जियाँ", fruits: "🍎 फल", pulses: "🌿 अन्य",
    rice: "🌾 धान / चावल", maize: "🌽 मक्का",
    tomato: "🍅 टमाटर", potato: "🥔 आलू", pepper: "🌶️ शिमला मिर्च",
    apple: "🍎 सेब", grape: "🍇 अंगूर", cherry: "🍒 चेरी", peach: "🍑 आड़ू", orange: "🍊 संतरा", strawberry: "🍓 स्ट्रॉबेरी",
    soybean: "🫘 सोयाबीन", squash: "🎃 कद्दू"
  },
  kn: {
    cereals: "🌾 ಧಾನ್ಯಗಳು", vegetables: "🥬 ತರಕಾರಿಗಳು", fruits: "🍎 ಹಣ್ಣುಗಳು", pulses: "🌿 ಇತರೆ",
    rice: "🌾 ಭತ್ತ", maize: "🌽 ಮೆಕ್ಕೆ ಜೋಳ",
    tomato: "🍅 ಟೊಮೇಟೋ", potato: "🥔 ಆಲೂಗಡ್ಡೆ", pepper: "🌶️ ದೊಣ್ಣೆ ಮೆಣಸು",
    apple: "🍎 ಸೇಬು", grape: "🍇 ದ್ರಾಕ್ಷಿ", cherry: "🍒 ಚೆರ್ರಿ", peach: "🍑 ಪೀಚ್", orange: "🍊 ಕಿತ್ತಳೆ", strawberry: "🍓 ಸ್ಟ್ರಾಬೆರಿ",
    soybean: "🫘 ಸೋಯಾಬೀನ್", squash: "🎃 ಕುಂಬಳಕಾಯಿ"
  },
  ta: {
    cereals: "🌾 தானியங்கள்", vegetables: "🥬 காய்கறிகள்", fruits: "🍎 பழங்கள்", pulses: "🌿 மற்றவை",
    rice: "🌾 நெல்", maize: "🌽 மக்காச்சோளம்",
    tomato: "🍅 தக்காளி", potato: "🥔 உருளைக்கிழங்கு", pepper: "🌶️ குடை மிளகாய்",
    apple: "🍎 ஆப்பிள்", grape: "🍇 திராட்சை", cherry: "🍒 செர்ரி", peach: "🍑 பீச்", orange: "🍊 ஆரஞ்சு", strawberry: "🍓 ஸ்ட்ராபெர்ரி",
    soybean: "🫘 சோயாபீன்", squash: "🎃 பூசணி"
  },
  te: {
    cereals: "🌾 ధాన్యాలు", vegetables: "🥬 కూరగాయలు", fruits: "🍎 పండ్లు", pulses: "🌿 ఇతరాలు",
    rice: "🌾 వరి", maize: "🌽 మొక్కజొన్న",
    tomato: "🍅 టమాటా", potato: "🥔 బంగాళదుంప", pepper: "🌶️ బెల్ పెప్పర్",
    apple: "🍎 ఆపిల్", grape: "🍇 ద్రాక్ష", cherry: "🍒 చెర్రీ", peach: "🍑 పీచ్", orange: "🍊 నారింజ", strawberry: "🍓 స్ట్రాబెర్రీ",
    soybean: "🫘 సోయాబీన్", squash: "🎃 గుమ్మడికాయ"
  }
};

// Crop categories for building the selector
const CROP_CATEGORIES = [
  { key: 'cereals', crops: ['rice', 'maize'] },
  { key: 'vegetables', crops: ['tomato', 'potato', 'pepper'] },
  { key: 'fruits', crops: ['apple', 'grape', 'cherry', 'peach', 'orange', 'strawberry'] },
  { key: 'pulses', crops: ['soybean', 'squash'] }
];

// Current language
let currentLang = 'en';

// Get translation for a key
function t(key) {
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return lang[key] || TRANSLATIONS.en[key] || key;
}

// Apply translations to all elements with data-i18n attribute
function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translation;
      } else {
        el.innerHTML = translation;
      }
    }
  });
  // Update crop selector with translated names
  updateCropSelector();
}

// Rebuild crop selector in current language
function updateCropSelector() {
  const select = document.getElementById('crop-type');
  if (!select) return;

  const currentValue = select.value;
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

  // Restore previously selected crop
  if (currentValue) select.value = currentValue;
}

// Set language and update UI
function setLanguage(lang) {
  // Stop any ongoing speech when language changes
  if (typeof stopSpeaking === 'function') stopSpeaking();

  currentLang = lang;
  document.documentElement.lang = lang;
  applyTranslations();
  localStorage.setItem('kisanai_lang', lang);

  // Re-render Lucide icons (translation may replace icon elements)
  if (typeof lucide !== 'undefined') setTimeout(() => lucide.createIcons(), 100);

  console.log(`Language set to: ${lang}`);
}

// Get TTS language code for Web Speech API
function getTTSLang() {
  const map = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN' };
  return map[currentLang] || 'en-IN';
}

// Initialize language from localStorage
function initI18n() {
  const saved = localStorage.getItem('kisanai_lang');
  if (saved && TRANSLATIONS[saved]) {
    currentLang = saved;
    const selector = document.getElementById('language-selector');
    if (selector) selector.value = saved;
  }
  applyTranslations();
}
