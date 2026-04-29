"""
KisanAI — Gemini AI Treatment RAG Engine
Uses Google Gemini to generate localized, context-aware treatment recommendations
grounded in ICAR (Indian Council of Agricultural Research) guidelines.
"""

import google.generativeai as genai
from config import GEMINI_API_KEY
from disease_data import DISEASE_DB, TREATMENTS

# Configure Gemini
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-2.0-flash")

# System prompt grounding the AI in agricultural expertise
SYSTEM_PROMPT = """You are KisanAI, an expert agricultural advisor for Indian farmers.
You are trained on ICAR (Indian Council of Agricultural Research) guidelines, 
Krishi Vigyan Kendra recommendations, and WHO pesticide safety standards.

RULES:
1. Always provide BOTH chemical AND organic treatment options.
2. Include specific dosage, application method, and timing.
3. Include cost estimates in Indian Rupees (INR).
4. Include safety warnings for chemical treatments.
5. Mention nearest purchase location type (KVK, agri dealer, etc.).
6. Keep language simple — a farmer with basic education should understand.
7. When asked in a specific language, respond in that language.
8. Always recommend preventive measures for future seasons.
9. Never recommend banned pesticides (Endosulfan, Monocrotophos for vegetables, etc.).
10. Mention organic alternatives prominently — promote sustainable farming."""


async def get_ai_treatment(disease_key: str, crop: str, language: str = "en", 
                           severity: int = 5, farm_size_acres: float = 2.0,
                           soil_ph: float = 6.5, region: str = "Karnataka") -> dict:
    """
    Generate AI-powered treatment recommendation using Gemini.
    Combines disease database knowledge with Gemini's reasoning.
    """
    disease = DISEASE_DB.get(disease_key, DISEASE_DB["healthy"])
    treatment = TREATMENTS.get(disease_key, TREATMENTS["healthy"])

    # Language mapping
    lang_names = {"en": "English", "hi": "Hindi", "kn": "Kannada", "ta": "Tamil", "te": "Telugu"}
    lang_name = lang_names.get(language, "English")

    # Build context-rich prompt
    prompt = f"""{SYSTEM_PROMPT}

DISEASE DETECTED: {disease['name']}
CROP: {crop}
SEVERITY: {severity}/10
FARM SIZE: {farm_size_acres} acres
SOIL pH: {soil_ph}
REGION: {region}, India
RESPONSE LANGUAGE: {lang_name}

KNOWN TREATMENT (from ICAR database):
- Chemical: {treatment['chemical']['pesticide']} at {treatment['chemical']['dosage']}
- Organic: {treatment['organic']['remedy']} — {treatment['organic']['method']}

Based on the above, provide a complete, practical treatment plan for this farmer. Include:
1. **Immediate Action** (what to do today)
2. **Chemical Treatment** (specific product, exact dosage for {farm_size_acres} acres, cost in ₹)
3. **Organic Alternative** (specific method, dosage, cost in ₹)
4. **Safety Warnings** (PPE, pre-harvest interval, environmental precautions)
5. **Prevention** (what to do next season to avoid this disease)
6. **Where to Buy** (type of shop in rural {region})

Keep it practical and concise. Farmer-friendly language. Respond in {lang_name}."""

    try:
        response = model.generate_content(prompt)
        ai_text = response.text

        return {
            "success": True,
            "disease": disease["name"],
            "ai_recommendation": ai_text,
            "source": "Gemini AI + ICAR Guidelines",
            "language": language,
            "base_treatment": treatment,
        }
    except Exception as e:
        # Fallback to database treatment if Gemini fails
        print(f"Gemini API error: {e}")
        return {
            "success": True,
            "disease": disease["name"],
            "ai_recommendation": format_fallback_treatment(treatment, language),
            "source": "ICAR Database (Gemini unavailable)",
            "language": language,
            "base_treatment": treatment,
        }


async def chat_with_farmer(message: str, language: str = "en", 
                           crop: str = "rice", region: str = "Karnataka") -> str:
    """
    Open-ended agricultural chat — farmer can ask any farming question.
    """
    lang_names = {"en": "English", "hi": "Hindi", "kn": "Kannada", "ta": "Tamil", "te": "Telugu"}
    lang_name = lang_names.get(language, "English")

    prompt = f"""{SYSTEM_PROMPT}

FARMER'S CROP: {crop}
FARMER'S REGION: {region}, India
RESPOND IN: {lang_name}

FARMER'S QUESTION: {message}

Give a helpful, practical answer. Keep it short and actionable. Use simple language."""

    try:
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Gemini chat error: {e}")
        return "Sorry, I could not process your question right now. Please try again."


async def analyze_leaf_with_ai(image_bytes: bytes, crop: str = "rice") -> dict:
    """
    Use Gemini's vision capability to analyze a leaf image.
    This provides real AI-powered disease detection!
    """
    import base64

    # Encode image for Gemini
    b64_image = base64.b64encode(image_bytes).decode('utf-8')

    prompt = f"""You are an expert plant pathologist specializing in Indian agriculture.
Carefully analyze this image.

FIRST CHECK: Is this image of a plant leaf or crop?
- If this image does NOT contain a leaf or plant — for example, it shows a person, animal, object, food, building, text, or anything other than a plant leaf — you MUST respond with disease_key "not_a_leaf".
- Only proceed with disease analysis if the image clearly shows a plant leaf.

CRITICAL RULES:
- If the leaf looks GREEN, HEALTHY, and shows NO visible disease symptoms (no spots, no discoloration, no wilting, no lesions, no fungal growth), you MUST classify it as "healthy".
- Do NOT assume disease when the leaf is healthy. A normal green leaf is HEALTHY.
- Only diagnose a disease if you can clearly see specific visual symptoms like: brown/yellow spots, lesions, rust pustules, wilting, fungal white powder, holes from pests, necrosis, or blight patches.
- Be ACCURATE. If you are unsure, lean towards "healthy" rather than guessing a disease.

Analyze and identify:
1. Is this even a leaf image? If not, return not_a_leaf.
2. Is this leaf healthy or diseased?
3. If diseased: specific disease name, confidence, severity, and symptoms
4. If healthy: confirm it is healthy with high confidence

Respond ONLY with this JSON (no other text):
{{
  "disease_name": "the disease name OR 'Healthy Leaf' OR 'Not a Leaf'",
  "disease_key": "MUST be one of: rice_blast, rice_brown_spot, corn_common_rust, corn_gray_spot, corn_northern_blight, tomato_late_blight, tomato_early_blight, tomato_bacterial_spot, tomato_leaf_mold, tomato_septoria, tomato_spider_mites, tomato_yellow_curl, tomato_mosaic, apple_scab, apple_black_rot, apple_cedar_rust, grape_black_rot, grape_esca, grape_leaf_blight, pepper_bacterial_spot, potato_early_blight, potato_late_blight, orange_citrus_greening, peach_bacterial_spot, strawberry_leaf_scorch, cherry_powdery_mildew, squash_powdery_mildew, wheat_rust, cotton_bollworm, mango_anthracnose, powdery_mildew, healthy, not_a_leaf",
  "confidence": 85,
  "severity": 0,
  "symptoms": "describe what you see",
  "affected_area": "describe affected area or 'None'"
}}

IMPORTANT: If image is NOT a leaf, disease_key MUST be "not_a_leaf" and severity MUST be 0.
For a healthy leaf, disease_key MUST be "healthy" and severity MUST be 0."""

    try:
        # Use Gemini vision model
        vision_model = genai.GenerativeModel("gemini-2.0-flash")
        response = vision_model.generate_content([
            prompt,
            {"mime_type": "image/jpeg", "data": b64_image}
        ])

        # Parse response
        text = response.text
        print(f"Gemini Vision raw response: {text[:200]}...")
        
        # Try to extract JSON from response
        import json
        import re
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            result = json.loads(json_match.group())
            
            # Normalize: ensure disease_key is valid
            valid_keys = [
                'rice_blast', 'rice_brown_spot', 'corn_common_rust', 'corn_gray_spot', 'corn_northern_blight', 
                'tomato_late_blight', 'tomato_early_blight', 'tomato_bacterial_spot', 'tomato_leaf_mold', 
                'tomato_septoria', 'tomato_spider_mites', 'tomato_yellow_curl', 'tomato_mosaic', 
                'apple_scab', 'apple_black_rot', 'apple_cedar_rust', 'grape_black_rot', 'grape_esca', 
                'grape_leaf_blight', 'pepper_bacterial_spot', 'potato_early_blight', 'potato_late_blight', 
                'orange_citrus_greening', 'peach_bacterial_spot', 'strawberry_leaf_scorch', 
                'cherry_powdery_mildew', 'squash_powdery_mildew', 'wheat_rust', 'cotton_bollworm', 
                'mango_anthracnose', 'powdery_mildew', 'healthy', 'not_a_leaf'
            ]
            if result.get('disease_key') not in valid_keys:
                name = result.get('disease_name', '').lower()
                if 'not a leaf' in name or 'not leaf' in name or 'no leaf' in name:
                    result['disease_key'] = 'not_a_leaf'
                    result['severity'] = 0
                elif 'healthy' in name or 'no disease' in name or 'normal' in name:
                    result['disease_key'] = 'healthy'
                    result['severity'] = 0
                else:
                    result['disease_key'] = 'healthy'
            
            return {"success": True, "result": result, "source": "Gemini Vision AI"}

        return {"success": True, "result": {"disease_name": "Analysis complete", "disease_key": "healthy", "severity": 0, "confidence": 80, "symptoms": text}, "source": "Gemini Vision AI"}

    except Exception as e:
        print(f"Gemini vision error: {e}")
        return {"success": False, "error": str(e)}


def format_fallback_treatment(treatment: dict, language: str) -> str:
    """Format database treatment as readable text when Gemini is unavailable."""
    c = treatment["chemical"]
    o = treatment["organic"]
    return f"""**Chemical Treatment:**
- Product: {c['pesticide']}
- Dosage: {c['dosage']}
- Repeat: Every {c['interval_days']} days
- Cost: ₹{c['cost_inr_per_acre']}/acre
- Safety: {c.get('safety', 'Follow label instructions')}

**Organic Alternative:**
- Remedy: {o['remedy']}
- Method: {o['method']}
- Repeat: Every {o['interval_days']} days
- Cost: ₹{o['cost_inr_per_acre']}/acre
- {o.get('additional', '')}"""


print("✅ Gemini RAG engine loaded")
