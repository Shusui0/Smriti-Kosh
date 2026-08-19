"""
Voice Assistance & Narration API routes.
Processes spoken audio query transcriptions with phonetic, fuzzy, and semantic intent matching.
"""
from flask import Blueprint, request, jsonify
from models import HeritageModel, VoiceLogModel
from database import get_db
import re
import difflib

voice_bp = Blueprint("voice", __name__, url_prefix="/api/voice")

# Common speech-to-text acoustic misrecognitions and synonyms dictionary
PHONETIC_SYNONYMS = {
    "pre": ["tea", "tree", "pure", "remedy"],
    "tee": ["tea"],
    "basil": ["tulsi", "holy basil", "ocimum"],
    "holy basil": ["tulsi", "tulasi", "kashayam"],
    "tulsi": ["holy basil", "kashaya", "kashayam", "ayurveda"],
    "cough": ["respiratory", "cold", "kashayam", "congestion"],
    "cold": ["respiratory", "kashayam", "cough", "immunity"],
    "tea": ["decoction", "kashayam", "infusion", "herbal", "brew"],
    "ayurvedic": ["ayurveda", "charaka", "vaidya", "south asia"],
    "anansi": ["spider", "ashanti", "ghana", "trickster"],
    "spider": ["anansi", "ashanti", "kwaku"],
    "dreamtime": ["dream time", "rainbow serpent", "aboriginal", "australia", "jukurrpa"],
    "serpent": ["snake", "rainbow serpent", "ngalyod"],
    "kaguya": ["bamboo cutter", "taketori", "japan"],
    "bamboo": ["kaguya", "taketori"],
    "kintsugi": ["gold joinery", "urushi", "wabi sabi", "japan"],
    "martial": ["kalaripayattu", "kalari", "marma", "kerala"],
    "marma": ["kalaripayattu", "kalari", "vital points"],
    "siddha": ["nilavembu", "agastya", "tamil nadu"],
    "coca": ["andes", "quechua", "pachamama", "peru"],
    "navajo": ["dine", "dineh", "sand painting", "hózhó"],
    "egypt": ["nile", "papyrus", "isis", "osiris", "imhotep"]
}

def extract_query_intent(spoken_text):
    """
    NLP intent parser for spoken heritage inquiries.
    Extracts detected regions, categories, and cleans query words.
    """
    text = spoken_text.lower().strip()
    detected_region = None
    detected_category = None

    # Detect Regions
    region_map = {
        "South Asia": ["south asia", "india", "kerala", "tamil nadu", "karnataka", "vedic", "ayurveda", "sanskrit", "hindi"],
        "East Asia": ["east asia", "china", "japan", "chinese", "japanese", "kyoto", "hangzhou", "korea"],
        "West Africa": ["west africa", "ghana", "ashanti", "yoruba", "nigeria", "anansi", "akan"],
        "Native America": ["native america", "north america", "navajo", "dine", "dineh", "southwest"],
        "Europe & Nordic": ["europe", "nordic", "celtic", "germanic", "black forest", "scandinavia", "france", "italy"],
        "Oceania & Australia": ["oceania", "australia", "aboriginal", "dreamtime", "maori", "arnhem"],
        "Latin America & Andes": ["latin america", "andes", "peru", "quechua", "incan", "sacred valley", "mexico", "brazil"],
        "Middle East & North Africa": ["middle east", "north africa", "egypt", "oman", "arabia", "nile", "mesopotamia"]
    }

    for region_name, keywords in region_map.items():
        for kw in keywords:
            if kw in text:
                detected_region = region_name
                break
        if detected_region:
            break

    # Detect Categories
    category_map = {
        "Traditional Medicine": ["medicine", "remedy", "cure", "healing", "tonic", "infusion", "salve", "ayurveda", "rongoa", "herbal", "tea", "decoction", "kashayam", "tulsi", "herb"],
        "Folklores & Myths": ["myth", "mythology", "folklore", "tale", "story", "legend", "spider", "serpent", "kaguya", "anansi", "epic", "lore"],
        "Traditional Culture": ["rite", "ritual", "ceremony", "dance", "culture", "yakshagana", "kintsugi", "sacred"],
        "Regional History": ["monument", "temple", "history", "ancient", "pyramid", "ruins", "dynasty"]
    }

    for cat_name, keywords in category_map.items():
        for kw in keywords:
            if kw in text:
                detected_category = cat_name
                break
        if detected_category:
            break

    # Strip stop words
    stop_words = {"tell", "me", "about", "find", "search", "show", "what", "is", "the", "a", "an", "for", "please", "stories", "story", "i", "want", "to", "know", "in", "of", "and"}
    raw_words = re.findall(r"\b\w+\b", text)
    cleaned_tokens = [w for w in raw_words if w not in stop_words]

    return {
        "detected_region": detected_region,
        "detected_category": detected_category,
        "tokens": cleaned_tokens,
        "search_query": " ".join(cleaned_tokens) if cleaned_tokens else text
    }


def score_item_relevance(item, query_tokens, text_lower, detected_region, detected_category):
    """
    Fuzzy and phonetic scoring engine for ranking heritage items against spoken queries.
    """
    score = 0.0
    item_title = item.get("title", "").lower()
    item_summary = item.get("summary", "").lower()
    item_tags = item.get("tags", "").lower()
    item_orig = (item.get("original_name") or "").lower()
    item_region = (item.get("region") or "").lower()
    item_sub = (item.get("sub_region") or "").lower()
    item_cat = (item.get("category") or "").lower()
    item_text = (item.get("detailed_explanation") or item.get("full_text") or "").lower()
    item_remedy = (item.get("instructions_or_remedy") or "").lower()

    combined_searchable = f"{item_title} {item_orig} {item_summary} {item_tags} {item_region} {item_sub} {item_cat} {item_remedy} {item_text}"

    # 1. Exact phrase match bonus
    if text_lower in item_title:
        score += 50.0
    elif text_lower in combined_searchable:
        score += 30.0

    # 2. Region / Category alignment bonuses
    if detected_region and detected_region.lower() in item_region:
        score += 20.0
    if detected_category and detected_category.lower() in item_cat:
        score += 15.0

    # 3. Token match with phonetic / synonym expansion
    for token in query_tokens:
        if not token:
            continue

        # Direct token match
        if token in item_title:
            score += 25.0
        elif token in item_orig:
            score += 20.0
        elif token in item_tags or token in item_summary:
            score += 12.0
        elif token in combined_searchable:
            score += 6.0

        # Phonetic synonym expansion match
        synonyms = PHONETIC_SYNONYMS.get(token, [])
        for syn in synonyms:
            if syn in item_title:
                score += 20.0
            elif syn in item_summary or syn in item_tags:
                score += 10.0
            elif syn in combined_searchable:
                score += 5.0

        # Fuzzy string similarity against words in item title
        title_words = item_title.split()
        for tw in title_words:
            ratio = difflib.SequenceMatcher(None, token, tw).ratio()
            if ratio > 0.75:
                score += ratio * 15.0

    return score


@voice_bp.route("/process-query", methods=["POST"])
def process_voice_query():
    """
    Process spoken voice query with fuzzy, phonetic, and similar-sounding matching.
    """
    data = request.get_json(silent=True) or {}
    query_text = data.get("query", "").strip()

    if not query_text:
        return jsonify({
            "status": "error",
            "message": "Spoken query text is required."
        }), 400

    intent = extract_query_intent(query_text)
    text_lower = query_text.lower()

    # Retrieve all heritage items from database for scoring
    db = get_db()
    cursor = db.execute("SELECT * FROM heritage_items ORDER BY is_featured DESC, id ASC;")
    rows = cursor.fetchall()
    all_items = [dict(r) for r in rows]

    # Score each item
    scored_items = []
    for item in all_items:
        score = score_item_relevance(
            item=item,
            query_tokens=intent["tokens"],
            text_lower=text_lower,
            detected_region=intent["detected_region"],
            detected_category=intent["detected_category"]
        )
        if score > 5.0:  # Minimum relevance threshold
            scored_items.append((score, item))

    # Sort descending by relevance score
    scored_items.sort(key=lambda x: x[0], reverse=True)
    matched_items = [item for _, item in scored_items[:6]]

    # If fuzzy scoring returned 0 items, fall back to top featured items
    if not matched_items:
        matched_items = all_items[:3]

    # Generate rich spoken response text
    top = matched_items[0] if matched_items else None
    if top:
        top_title = top.get("title", "")
        top_region = top.get("region", "")
        top_summary = top.get("summary", "")
        spoken_response = f"I found {len(matched_items)} relevant record{'s' if len(matched_items) > 1 else ''}. For instance, {top_title} from {top_region}. {top_summary}"
    else:
        spoken_response = f"I searched the archive for {query_text}."

    # Log voice inquiry
    VoiceLogModel.log_query(
        spoken_query=query_text,
        detected_intent=f"region:{intent['detected_region']}, category:{intent['detected_category']}",
        detected_region=intent["detected_region"],
        detected_category=intent["detected_category"],
        matched_count=len(matched_items)
    )

    return jsonify({
        "status": "success",
        "query": query_text,
        "intent": intent,
        "parsed_intent": intent,
        "data": matched_items,
        "items": matched_items,
        "spokenResponseText": spoken_response,
        "spoken_response": spoken_response,
        "total": len(matched_items)
    }), 200


@voice_bp.route("/narrate/<int:item_id>", methods=["GET"])
def get_narration_script(item_id):
    """
    Generates a structured spoken script for Web Speech Synthesis or screen reader narration.
    """
    item = HeritageModel.get_by_id(item_id)
    if not item:
        return jsonify({"status": "error", "message": "Heritage item not found."}), 404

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
