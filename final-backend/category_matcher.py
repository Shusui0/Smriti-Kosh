"""
Category Canonicalization & Semantic Deduplication Engine.
Standard-library only: O(1) synonym hashing + difflib typo tolerance.
Prevents duplicate category fragmentation, shrinks index footprint, and minimizes query times.
"""
import re
import difflib
import json

CANONICAL_CLUSTERS = {
    "Traditional Medicine": {
        "medicine", "medicines", "herbal", "ayurveda", "siddha", "unani", "homeopathy", "medicinal",
        "remedy", "remedies", "cure", "cures", "plant remedy", "healing", "decoction", "kashayam",
        "herb", "herbs", "ayurvedic", "siddha medicine", "wellness", "naturopathy", "potions"
    },
    "Traditional Culture": {
        "culture", "cultures", "textile", "textiles", "clothing", "dress", "saree", "sarees",
        "silk", "cotton", "weaving", "dance", "dances", "ritual", "rituals", "festival", "festivals",
        "custom", "customs", "tradition", "traditions", "craft", "crafts", "art", "arts", "pottery",
        "jwellery", "jewelry", "ornament", "ornaments", "garment", "garments", "handloom", "attire",
        "costume", "costumes", "performing arts", "sculpture", "painting", "paintings", "handicraft", "handicrafts"
    },
    "Folklore & Oral Tales": {
        "folklore", "folk tale", "folk tales", "myth", "myths", "mythology", "legend", "legends",
        "songline", "songlines", "oral history", "fable", "fables", "story", "stories", "epic", "epics",
        "lore", "tale", "tales", "ballad", "ballads", "proverb", "proverbs", "idiom", "idioms",
        "language", "languages", "dialect", "dialects", "oral tradition", "games", "indigenous games"
    },
    "Regional History": {
        "history", "historical", "architecture", "architectures", "monument", "monuments", "fort", "forts",
        "temple", "temples", "stepwell", "stepwells", "aqueduct", "aqueducts", "inscription", "inscriptions",
        "rock art", "historical place", "site", "sites", "heritage site", "archaeology", "ancient",
        "dynasty", "dynasties", "caves", "edicts", "places", "place"
    },
    "Traditional Cuisine": {
        "food", "foods", "cuisine", "cuisines", "recipe", "recipes", "dish", "dishes", "beverage",
        "beverages", "drink", "drinks", "sweet", "sweets", "spice", "spices", "culinary",
        "traditional food", "cooking", "fermentation", "fermented", "grains", "tribal food"
    }
}

KEYWORD_TO_CANONICAL = {}
for canonical, keywords in CANONICAL_CLUSTERS.items():
    KEYWORD_TO_CANONICAL[canonical.lower()] = canonical
    for kw in keywords:
        KEYWORD_TO_CANONICAL[kw.lower()] = canonical

def canonicalize_category(raw_category: str, db=None) -> str:
    """
    Canonicalizes input category to an existing semantic category bucket.
    If truly novel, creates and registers a clean new category node in the database.
    """
    if not raw_category or not raw_category.strip():
        return "Traditional Culture"

    cleaned = raw_category.strip().lower()
    cleaned = re.sub(r"[_\-]+", " ", cleaned)

    # 1. Direct exact keyword or canonical match
    if cleaned in KEYWORD_TO_CANONICAL:
        return KEYWORD_TO_CANONICAL[cleaned]

    # 2. Token overlap inspection
    tokens = [t for t in re.split(r"\W+", cleaned) if t]
    for token in tokens:
        if token in KEYWORD_TO_CANONICAL:
            return KEYWORD_TO_CANONICAL[token]
        # Stem single trailing 's'
        if token.endswith("s") and token[:-1] in KEYWORD_TO_CANONICAL:
            return KEYWORD_TO_CANONICAL[token[:-1]]

    # 3. Fuzzy typo tolerance against known keywords
    close_matches = difflib.get_close_matches(cleaned, KEYWORD_TO_CANONICAL.keys(), n=1, cutoff=0.78)
    if close_matches:
        return KEYWORD_TO_CANONICAL[close_matches[0]]

    # 4. Genuinely novel category: clean Title Case and register in graph DAG
    new_canonical = raw_category.strip().title()
    if db is not None:
        try:
            cat_id = "CAT-" + re.sub(r"[^A-Za-z0-9]", "", new_canonical).upper()[:16]
            db.execute("""
                INSERT OR IGNORE INTO graph_nodes (node_id, type, name, phase, metadata)
                VALUES (?, 'category', ?, 1, ?);
            """, (cat_id, new_canonical, json.dumps({"color": "#2A9D8F", "description": f"Archival category for {new_canonical}"})))
            db.execute("""
                INSERT OR IGNORE INTO graph_edges (parent_id, child_id)
                VALUES ('ROOT', ?);
            """, (cat_id,))
            db.commit()
        except Exception:
            pass  # ponytail: fail gracefully if db is locked

    return new_canonical


if __name__ == "__main__":
    assert canonicalize_category("ayurvedic remedies") == "Traditional Medicine"
    assert canonicalize_category("herbal cure") == "Traditional Medicine"
    assert canonicalize_category("tribal dance and music") == "Traditional Culture"
    assert canonicalize_category("ancient temple architecture") == "Regional History"
    assert canonicalize_category("folk tales & songlines") == "Folklore & Oral Tales"
    assert canonicalize_category("fermented drinks") == "Traditional Cuisine"
    assert canonicalize_category("Vedic Astronomy") == "Vedic Astronomy"
    print("All category canonicalization checks passed successfully!")
