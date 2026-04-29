"""
KisanAI Disease Knowledge Base
Complete database of crop diseases with multilingual names, treatments, and ICAR guidelines.
"""

DISEASE_DB = {
    "rice_blast": {
        "name": "Rice Blast",
        "names": {"en": "Rice Blast", "hi": "चावल का ब्लास्ट", "kn": "ಭತ್ತದ ಬ್ಲಾಸ್ಟ್", "ta": "நெல் கருகல்", "te": "వరి బ్లాస్ట్"},
        "crop": "rice",
        "severity": 7,
        "description": "Fungal disease caused by Magnaporthe oryzae. Diamond-shaped lesions on leaves with grey centers and brown margins. Spreads rapidly in humid conditions.",
        "causes": "High humidity (>90%), temperature 25-28°C, excess nitrogen fertilizer, dense planting.",
        "affected_parts": ["leaves", "nodes", "panicle"],
    },
    "rice_brown_spot": {
        "name": "Rice Brown Spot",
        "names": {"en": "Rice Brown Spot", "hi": "चावल का भूरा धब्बा", "kn": "ಭತ್ತದ ಕಂದು ಚುಕ್ಕೆ", "ta": "நெல் பழுப்பு புள்ளி", "te": "వరి గోధుమ మచ్చ"},
        "crop": "rice",
        "severity": 5,
        "description": "Caused by Bipolaris oryzae. Oval brown spots on leaves. Common in nutrient-deficient soils.",
        "causes": "Potassium or silicon deficiency, poor drainage, infected seeds.",
        "affected_parts": ["leaves", "glumes"],
    },
    "wheat_rust": {
        "name": "Wheat Rust (Stripe Rust)",
        "names": {"en": "Wheat Rust", "hi": "गेहूं का रतुआ", "kn": "ಗೋಧಿ ತುಕ್ಕು", "ta": "கோதுமை துரு", "te": "గోధుమ తుప్పు"},
        "crop": "wheat",
        "severity": 8,
        "description": "Caused by Puccinia striiformis. Yellow-orange pustules in stripes on leaves. Can cause 50-100% yield loss if untreated.",
        "causes": "Cool temperatures (10-15°C), high humidity, wind-borne spores.",
        "affected_parts": ["leaves", "stems"],
    },
    "tomato_late_blight": {
        "name": "Tomato Late Blight",
        "names": {"en": "Tomato Late Blight", "hi": "टमाटर का झुलसा", "kn": "ಟೊಮೇಟೋ ಅಂಗಮಾರಿ", "ta": "தக்காளி கருகல்", "te": "టమాటా ఆకు మచ్చ"},
        "crop": "tomato",
        "severity": 9,
        "description": "Caused by Phytophthora infestans. Water-soaked dark patches on leaves, white mold underneath. Extremely destructive — same pathogen that caused the Irish Potato Famine.",
        "causes": "Cool wet weather (15-22°C), prolonged leaf wetness, crowded planting.",
        "affected_parts": ["leaves", "stems", "fruits"],
    },
    "cotton_bollworm": {
        "name": "Cotton Bollworm Damage",
        "names": {"en": "Cotton Bollworm", "hi": "कपास की बॉलवर्म", "kn": "ಹತ್ತಿ ಕಾಯಿಕೊರಕ", "ta": "பருத்தி காய்ப்புழு", "te": "పత్తి కాయతొలుచు పురుగు"},
        "crop": "cotton",
        "severity": 8,
        "description": "Helicoverpa armigera larvae bore into bolls and feed on seeds. Frass visible at entry holes. Major pest across India.",
        "causes": "Warm weather, monoculture, late planting, no refuge planting.",
        "affected_parts": ["bolls", "flowers", "leaves"],
    },
    "mango_anthracnose": {
        "name": "Mango Anthracnose",
        "names": {"en": "Mango Anthracnose", "hi": "आम का एन्थ्रेक्नोज", "kn": "ಮಾವಿನ ಆಂಥ್ರಾಕ್ನೋಸ್", "ta": "மாம்பழ அழுகல்", "te": "మామిడి ఆంథ్రాక్నోస్"},
        "crop": "mango",
        "severity": 6,
        "description": "Caused by Colletotrichum gloeosporioides. Black necrotic spots on leaves, flowers, and fruits. Major post-harvest disease.",
        "causes": "Rainy season, high humidity, poor air circulation in canopy.",
        "affected_parts": ["leaves", "flowers", "fruits"],
    },
    "powdery_mildew": {
        "name": "Powdery Mildew",
        "names": {"en": "Powdery Mildew", "hi": "चूर्णिल आसिता", "kn": "ಬೂದು ತುಪ್ಪಟ ರೋಗ", "ta": "வெண் பூஞ்சை", "te": "బూడిద తెగులు"},
        "crop": "multiple",
        "severity": 5,
        "description": "White powdery fungal growth on leaf surfaces. Caused by various Erysiphales species. Reduces photosynthesis and weakens plant.",
        "causes": "Warm days (20-30°C), cool nights, low humidity, shaded areas.",
        "affected_parts": ["leaves", "stems", "buds"],
    },
    "red_rot": {
        "name": "Sugarcane Red Rot",
        "names": {"en": "Red Rot", "hi": "लाल सड़न", "kn": "ಕೆಂಪು ಕೊಳೆ", "ta": "சிவப்பு அழுகல்", "te": "ఎర్ర కుళ్ళు"},
        "crop": "sugarcane",
        "severity": 8,
        "description": "Caused by Colletotrichum falcatum. Reddening of internal stalk tissue with white patches. 'Cancer of sugarcane'.",
        "causes": "Infected seed setts, waterlogged fields, high humidity.",
        "affected_parts": ["stalks", "leaves"],
    },
    "healthy": {
        "name": "Healthy Leaf",
        "names": {"en": "Healthy Leaf", "hi": "स्वस्थ पत्ती", "kn": "ಆರೋಗ್ಯಕರ ಎಲೆ", "ta": "ஆரோக்கியமான இலை", "te": "ఆరోగ్యకరమైన ఆకు"},
        "crop": "all",
        "severity": 0,
        "description": "No disease detected. The leaf appears healthy with normal color and no visible lesions.",
        "causes": "",
        "affected_parts": [],
    },
}

# Treatment protocols (based on ICAR guidelines)
TREATMENTS = {
    "rice_blast": {
        "chemical": {
            "pesticide": "Tricyclazole 75% WP (Beam)",
            "dosage": "0.6 g/litre water, spray 500L/ha",
            "interval_days": 10,
            "cost_inr_per_acre": 850,
            "safety": "Wear gloves and mask. Do not spray near water bodies. Pre-harvest interval: 21 days.",
            "where_to_buy": "Any authorized pesticide dealer / Krishi Seva Kendra",
        },
        "organic": {
            "remedy": "Pseudomonas fluorescens (bio-fungicide)",
            "method": "Mix 10g per litre water, spray on leaves during cool morning hours (6-9 AM).",
            "interval_days": 7,
            "cost_inr_per_acre": 400,
            "additional": "Also apply Trichoderma viride to soil @ 2.5 kg/ha mixed with FYM.",
        },
    },
    "rice_brown_spot": {
        "chemical": {
            "pesticide": "Mancozeb 75% WP (Dithane M-45)",
            "dosage": "2.5 g/litre water",
            "interval_days": 14,
            "cost_inr_per_acre": 600,
            "safety": "Avoid skin contact. Pre-harvest interval: 30 days.",
            "where_to_buy": "District agri-input center",
        },
        "organic": {
            "remedy": "Trichoderma viride seed treatment + Neem oil spray",
            "method": "Seed treat 4g/kg. Spray 3% neem oil (30ml/L water) on leaves.",
            "interval_days": 10,
            "cost_inr_per_acre": 350,
            "additional": "Ensure adequate potassium fertilization (60 kg K2O/ha).",
        },
    },
    "wheat_rust": {
        "chemical": {
            "pesticide": "Propiconazole 25% EC (Tilt)",
            "dosage": "1 ml/litre water, spray at first sign of pustules",
            "interval_days": 15,
            "cost_inr_per_acre": 950,
            "safety": "Toxic to aquatic life. Do not contaminate water.",
            "where_to_buy": "Authorized dealer with pesticide license",
        },
        "organic": {
            "remedy": "Sulphur dust + resistant variety rotation",
            "method": "Dust sulphur @ 25 kg/ha. Next season: plant resistant varieties (HD-2967, DBW-187).",
            "interval_days": 14,
            "cost_inr_per_acre": 300,
            "additional": "Remove volunteer wheat plants. Avoid excess nitrogen.",
        },
    },
    "tomato_late_blight": {
        "chemical": {
            "pesticide": "Cymoxanil 8% + Mancozeb 64% WP (Curzate M8)",
            "dosage": "3 g/litre water, thorough coverage both leaf surfaces",
            "interval_days": 7,
            "cost_inr_per_acre": 1100,
            "safety": "Highly toxic. Use full PPE. Pre-harvest interval: 14 days.",
            "where_to_buy": "Licensed pesticide dealer",
        },
        "organic": {
            "remedy": "Bordeaux mixture (1%)",
            "method": "Mix 1kg CuSO4 + 1kg lime in 100L water. Spray thoroughly on both leaf sides.",
            "interval_days": 10,
            "cost_inr_per_acre": 500,
            "additional": "Remove infected plants immediately. Improve air circulation. Stake plants.",
        },
    },
    "cotton_bollworm": {
        "chemical": {
            "pesticide": "Emamectin Benzoate 5% SG (Proclaim)",
            "dosage": "0.4 g/litre water",
            "interval_days": 14,
            "cost_inr_per_acre": 1200,
            "safety": "Toxic to bees. Do not spray during flowering. Evening application preferred.",
            "where_to_buy": "Registered agri dealer",
        },
        "organic": {
            "remedy": "Bt spray + Trichogramma parasitoids",
            "method": "Release 1 lakh Trichogramma eggs/acre. Spray Bt (Bacillus thuringiensis) @ 1g/L at evening.",
            "interval_days": 7,
            "cost_inr_per_acre": 600,
            "additional": "Install pheromone traps (5/acre). Grow trap crops (marigold borders).",
        },
    },
    "mango_anthracnose": {
        "chemical": {
            "pesticide": "Carbendazim 50% WP (Bavistin)",
            "dosage": "1 g/litre water, spray at panicle emergence",
            "interval_days": 14,
            "cost_inr_per_acre": 700,
            "safety": "Wash fruits before consumption.",
            "where_to_buy": "Horticulture department / KVK",
        },
        "organic": {
            "remedy": "Copper oxychloride + Neem oil",
            "method": "Spray copper oxychloride 3g/L + 2% neem oil before and after flowering.",
            "interval_days": 14,
            "cost_inr_per_acre": 450,
            "additional": "Prune infected branches. Ensure good canopy aeration.",
        },
    },
    "powdery_mildew": {
        "chemical": {
            "pesticide": "Dinocap 48% EC (Karathane)",
            "dosage": "1 ml/litre water",
            "interval_days": 10,
            "cost_inr_per_acre": 800,
            "safety": "Do not spray in extreme heat (>35°C). Irritant to eyes.",
            "where_to_buy": "Licensed pesticide shop",
        },
        "organic": {
            "remedy": "Milk spray (10%) or Baking soda solution",
            "method": "Mix 1L milk in 9L water OR 5g baking soda + 5ml liquid soap per litre. Spray weekly.",
            "interval_days": 7,
            "cost_inr_per_acre": 200,
            "additional": "Improve spacing. Avoid overhead irrigation. Remove badly infected leaves.",
        },
    },
    "red_rot": {
        "chemical": {
            "pesticide": "Carbendazim 50% WP sett treatment",
            "dosage": "Dip setts in 0.1% Carbendazim solution for 30 minutes before planting",
            "interval_days": 0,
            "cost_inr_per_acre": 500,
            "safety": "Use treated setts only. Remove and burn infected stalks.",
            "where_to_buy": "Sugarcane research station / KVK",
        },
        "organic": {
            "remedy": "Trichoderma viride sett treatment + Hot water treatment",
            "method": "Dip setts in hot water (52°C for 30 min) then treat with Trichoderma 10g/L.",
            "interval_days": 0,
            "cost_inr_per_acre": 350,
            "additional": "Use disease-free seed material. Plant resistant varieties (Co 86032, CoC 671).",
        },
    },
    "healthy": {
        "chemical": {
            "pesticide": "No treatment needed",
            "dosage": "-",
            "interval_days": 0,
            "cost_inr_per_acre": 0,
            "safety": "",
            "where_to_buy": "",
        },
        "organic": {
            "remedy": "Continue good agricultural practices",
            "method": "Maintain proper irrigation, balanced fertilization, and crop rotation.",
            "interval_days": 0,
            "cost_inr_per_acre": 0,
            "additional": "Monitor regularly. Prevention is better than cure!",
        },
    },
}


def get_treatment(disease_key: str) -> dict:
    """Get treatment protocols for a disease."""
    return TREATMENTS.get(disease_key, TREATMENTS["healthy"])
