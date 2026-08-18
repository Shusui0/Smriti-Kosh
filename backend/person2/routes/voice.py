"""
Voice Assistance & Narration API routes.
Processes spoken audio query transcriptions, detects semantic intent,
and generates formatted narration scripts for Web Speech Synthesis.
"""
from flask import Blueprint, request, jsonify
from models import HeritageModel, VoiceLogModel, TaxonomyModel
import re

voice_bp = Blueprint("voice", __name__, url_prefix="/api/voice")

def extract_query_intent(spoken_text):
    """
    Rule-based NLP intent parser for spoken heritage inquiries.
    Maps voice phrases to regions, categories, and keyword filters.
    """
    text = spoken_text.lower().strip()
    detected_region = None
    detected_category = None
    cleaned_keywords = []

    # Detect Regions
    region_map = {
        "south asia": ["south asia", "india", "kerala", "tamil nadu", "vedic", "ayurveda"],
        "east asia": ["east asia", "china", "japan", "chinese", "japanese", "kyoto", "hangzhou"],
        "west africa": ["west africa", "ghana", "ashanti", "yoruba", "nigeria", "anansi"],
        "native america": ["native america", "navajo", "dineh", "indigenous america", "southwest"],
        "europe & nordic": ["europe", "nordic", "celtic", "germanic", "black forest", "scandinavia"],
        "oceania & australia": ["oceania", "australia", "aboriginal", "dreamtime", "maori", "new zealand"],
        "latin america & andes": ["latin america", "andes", "peru", "quechua", "incan", "sacred valley"],
        "middle east & north africa": ["middle east", "oman", "arabia", "mesopotamia", "babylon", "gilgamesh"]
    }

    for region_name, keywords in region_map.items():
        for kw in keywords:
            if re.search(r"\b" + re.escape(kw) + r"\b", text):
                detected_region = region_name.title()
                break
        if detected_region:
            break

    # Detect Categories
    category_map = {
        "Traditional Medicine": ["medicine", "remedy", "cure", "healing", "tonic", "infusion", "salve", "ayurveda", "rongoa", "herbal"],
        "Folklores & Myths": ["myth", "mythology", "folklore", "tale", "story", "legend", "spider", "serpent", "kaguya"],
        "Cultural Rites": ["rite", "ritual", "ceremony", "incense", "purification", "sacred", "frankincense"],
        "Oral Epics": ["epic", "poem", "saga", "gilgamesh", "clay tablet"]
    }

    for cat_name, keywords in category_map.items():
        for kw in keywords:
            if re.search(r"\b" + re.escape(kw) + r"\b", text):
                detected_category = cat_name
                break
        if detected_category:
            break

    # Strip conversational filler words for search keywords
    filler_words = {"tell", "me", "about", "find", "search", "show", "what", "is", "the", "a", "an", "for", "please", "stories", "story", "i", "want", "to", "know"}
    words = re.findall(r"\b\w+\b", text)
    content_words = [w for w in words if w not in filler_words]
    search_query = " ".join(content_words)

    return {
        "detected_region": detected_region,
        "detected_category": detected_category,
        "search_query": search_query if search_query else spoken_text
    }


@voice_bp.route("/process-query", methods=["POST"])
def process_voice_query():
    """
    Process spoken query from Web Speech Recognition.
    Payload: { "query": "Find holy basil tea in South Asia" }
    """
    data = request.get_json(silent=True) or {}
    query_text = data.get("query", "").strip()

    if not query_text:
        return jsonify({
            "status": "error",
            "message": "Spoken query text is required."
        }), 400

    intent = extract_query_intent(query_text)
    
    # Perform search using parsed criteria
    result = HeritageModel.get_all(
        region=intent["detected_region"],
        category=intent["detected_category"],
        search=intent["search_query"],
        page=1,
        limit=6
    )

    # Fallback if strict filter returned 0 results: try broader search
    if not result["items"] and (intent["detected_region"] or intent["detected_category"]):
        result = HeritageModel.get_all(
            search=intent["search_query"] or query_text,
            page=1,
            limit=6
        )

    # Log voice interaction
    VoiceLogModel.log_query(
        spoken_query=query_text,
        detected_intent=f"region:{intent['detected_region']}, category:{intent['detected_category']}",
        detected_region=intent["detected_region"],
        detected_category=intent["detected_category"],
        matched_count=result["pagination"]["total_items"]
    )

    spoken_summary = f"Found {result['pagination']['total_items']} items"
    if intent["detected_region"]:
        spoken_summary += f" in {intent['detected_region']}"
    if intent["detected_category"]:
        spoken_summary += f" for {intent['detected_category']}"

    return jsonify({
        "status": "success",
        "parsed_intent": intent,
        "spoken_response": spoken_summary + ".",
        "items": result["items"],
        "total_matched": result["pagination"]["total_items"]
    }), 200


@voice_bp.route("/narrate/<int:item_id>", methods=["GET"])
def get_narration_script(item_id):
    """
    Generates a structured spoken script for Web Speech Synthesis or screen reader narration.
    """
    item = HeritageModel.get_by_id(item_id)
    if not item:
        return jsonify({"status": "error", "message": "Heritage item not found."}), 404

    # Build accessibility-friendly audio narration script
    narration_parts = [
        f"Title: {item['title']}.",
        f"Region of origin: {item['region']}, specifically {item['sub_region'] or 'regional traditions'}.",
        f"Category: {item['category']}.",
        f"Summary: {item['summary']}",
        f"Full Account: {item['full_text']}"
    ]

    if item.get("instructions_or_remedy"):
        narration_parts.append(f"Traditional Instructions and Preparation: {item['instructions_or_remedy']}")

    if item.get("cultural_significance"):
        narration_parts.append(f"Cultural and Historical Significance: {item['cultural_significance']}")

    full_narration_script = " \n\n ".join(narration_parts)

    return jsonify({
        "status": "success",
        "item_id": item_id,
        "title": item["title"],
        "phonetic_pronunciation": item.get("phonetic_pronunciation") or item["title"],
        "narration_script": full_narration_script,
        "estimated_reading_seconds": max(30, int(len(full_narration_script.split()) / 2.5))
    }), 200
