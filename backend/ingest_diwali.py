"""
Ingestion script for DIWALIv1 dataset (8,817+ historical & cultural records).
Loads DIWALIv1.jsonl into Smriti-Kosh SQLite database (smriti_kosh.db) with
image proofs, taxonomy categorization, and state hierarchy indexing.
"""
import json
import sqlite3
import os
from pathlib import Path
from category_matcher import canonicalize_category

BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = str(BASE_DIR / "smriti_kosh.db")
DATASET_PATH = r"E:\hackathon\DIWALIv1.jsonl"

# Thematic high-res image proofs per cultural facet
FACET_IMAGE_MAP = {
    "food": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80",
    "drinks": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=80",
    "dance": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
    "festivals": "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=800&q=80",
    "rituals": "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=800&q=80",
    "traditions": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    "textiles": "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=800&q=80",
    "clothing": "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    "jwellery": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    "places": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80",
    "architectures": "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=80",
    "arts": "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    "languages": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    "names": "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    "games": "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80"
}

DEFAULT_IMAGE = "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"

# Category mapping
CATEGORY_MAP = {
    "food": "Traditional Culture",
    "drinks": "Traditional Medicine",
    "dance": "Traditional Culture",
    "festivals": "Traditional Culture",
    "rituals": "Traditional Culture",
    "traditions": "Traditional Culture",
    "textiles": "Traditional Culture",
    "clothing": "Traditional Culture",
    "jwellery": "Traditional Culture",
    "places": "Regional History",
    "architectures": "Regional History",
    "arts": "Traditional Culture",
    "languages": "Folklore & Oral Tales",
    "names": "Folklore & Oral Tales",
    "games": "Folklore & Oral Tales"
}

def ingest_dataset():
    if not os.path.exists(DATASET_PATH):
        print(f"Error: Dataset file not found at {DATASET_PATH}")
        return

    conn = sqlite3.connect(DATABASE_PATH)
    conn.execute("PRAGMA journal_mode = WAL;")
    conn.execute("PRAGMA synchronous = OFF;")
    cursor = conn.cursor()

    # Check if records from DIWALI already exist
    cursor.execute("SELECT COUNT(*) FROM heritage_items WHERE tags LIKE '%diwali_v1%';")
    existing_count = cursor.fetchone()[0]
    if existing_count > 0:
        print(f"Dataset already ingested ({existing_count} records). Skipping.")
        conn.close()
        return

    print("Reading and parsing DIWALIv1.jsonl...")
    items_to_insert = []
    states_seen = set()

    with open(DATASET_PATH, "r", encoding="utf-8") as f:
        for line_num, line in enumerate(f, start=1):
            line = line.strip()
            if not line:
                continue
            try:
                rec = json.loads(line)
            except Exception as e:
                continue

            concept = rec.get("concept", "").strip()
            state = rec.get("state", "").strip() or "India"
            facet = rec.get("facet", "").strip().lower()
            description = rec.get("description", "").strip()
            source = rec.get("source", "").strip()

            if not concept or not description:
                continue

            states_seen.add(state)
            category = CATEGORY_MAP.get(facet, "Regional History")
            image_url = FACET_IMAGE_MAP.get(facet, DEFAULT_IMAGE)

            # Split summary into first sentence or first 160 chars
            sentences = description.split(". ")
            summary = sentences[0] + "." if len(sentences) > 1 else description[:180] + "..."

            tags = f"diwali_v1, {facet}, {state.lower()}, {category.lower()}, heritage, india"
            cultural_sig = f"Facet: {facet.title()}. Preserved as indigenous heritage of {state}. Source: {source}" if source else f"Facet: {facet.title()}."

            items_to_insert.append((
                concept,                     # title
                concept,                     # original_name
                state,                       # region
                f"{state}, India",           # sub_region
                category,                    # category
                summary,                     # summary
                description,                 # full_text
                None,                        # instructions_or_remedy
                cultural_sig,                # cultural_significance
                "Indic",                     # language_origin
                tags,                        # tags
                None,                        # audio_url
                120,                         # audio_duration_seconds
                concept,                     # phonetic_pronunciation
                f"Historical record and proof of {concept} in {state}", # accessible_alt_text
                image_url,                   # image_url
                0                            # is_featured
            ))

    print(f"Parsed {len(items_to_insert)} records. Inserting into SQLite database...")
    
    insert_sql = """
        INSERT INTO heritage_items (
            title, original_name, region, sub_region, category, summary, full_text,
            instructions_or_remedy, cultural_significance, language_origin, tags,
            audio_url, audio_duration_seconds, phonetic_pronunciation,
            accessible_alt_text, image_url, is_featured
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
    """

    cursor.executemany(insert_sql, items_to_insert)
    conn.commit()

    # Register any new states as graph nodes in DAG
    for st in states_seen:
        if not st or st.lower() == "india":
            continue
        state_id = "IN-" + "".join([w[:2].upper() for w in st.split()[:2]])
        cursor.execute("""
            INSERT OR IGNORE INTO graph_nodes (node_id, type, name, phase, metadata)
            VALUES (?, 'state', ?, 1, ?);
        """, (state_id, st, json.dumps({"description": f"Historical region of {st}, India", "color": "#E76F51"})))

        cursor.execute("""
            INSERT OR IGNORE INTO graph_edges (parent_id, child_id)
            VALUES ('IN', ?);
        """, (state_id,))

    conn.commit()

    # Total counts
    cursor.execute("SELECT COUNT(*) FROM heritage_items;")
    total_records = cursor.fetchone()[0]

    conn.close()
    print(f"Successfully ingested {len(items_to_insert)} records!")
    print(f"Total heritage items now in archive: {total_records}")

if __name__ == "__main__":
    ingest_dataset()
