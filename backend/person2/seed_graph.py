"""
Graph & Hierarchy Seed Script for Smriti Kosh.
Populates Root -> Country -> State -> Category nodes with universal DAG linking.
"""
import json
from database import get_standalone_db, init_db

SEED_GRAPH_NODES = [
    # 1. Root Node
    {
        "node_id": "ROOT",
        "type": "root",
        "name": "Smriti-Kosh",
        "phase": 1,
        "parent_ids": [],
        "metadata": {
            "description": "Universal archive of traditional knowledge, indigenous medicine, and folklore",
            "icon": "archive",
            "color": "#8B4513"
        }
    },
    # 2. Country Nodes
    {
        "node_id": "IN",
        "type": "country",
        "name": "India",
        "phase": 1,
        "parent_ids": ["ROOT"],
        "metadata": {
            "lat": 20.5937,
            "lng": 78.9629,
            "description": "Subcontinent of diverse ancient healing, oral wisdom, and cultural traditions",
            "icon": "flag",
            "color": "#FF9933",
            "boundaryGeoJsonUrl": "https://raw.githubusercontent.com/geohacker/india/master/india.geojson"
        }
    },
    # 3. State Nodes (At least 3 for demo)
    {
        "node_id": "IN-KA",
        "type": "state",
        "name": "Karnataka",
        "phase": 1,
        "parent_ids": ["IN"],
        "metadata": {
            "lat": 15.3173,
            "lng": 75.7139,
            "color": "#E07A5F",
            "icon": "mountain",
            "description": "Western Ghats herbal traditions, Yakshagana folklore, and sandalwood heritage",
            "boundaryGeoJsonUrl": "https://raw.githubusercontent.com/geohacker/india/master/state/karnataka.geojson"
        }
    },
    {
        "node_id": "IN-TN",
        "type": "state",
        "name": "Tamil Nadu",
        "phase": 1,
        "parent_ids": ["IN"],
        "metadata": {
            "lat": 11.1271,
            "lng": 78.6569,
            "color": "#3D405B",
            "icon": "temple",
            "description": "Siddha medicine, Sangam literature, and ancient Dravidian heritage",
            "boundaryGeoJsonUrl": "https://raw.githubusercontent.com/geohacker/india/master/state/tamil-nadu.geojson"
        }
    },
    {
        "node_id": "IN-KL",
        "type": "state",
        "name": "Kerala",
        "phase": 1,
        "parent_ids": ["IN"],
        "metadata": {
            "lat": 10.8505,
            "lng": 76.2711,
            "color": "#81B29A",
            "icon": "palm",
            "description": "Cradle of Ashtanga Ayurveda, Kalaripayattu, and spice trade lore",
            "boundaryGeoJsonUrl": "https://raw.githubusercontent.com/geohacker/india/master/state/kerala.geojson"
        }
    },
    # 4. Phase 1 Category Nodes (Globally linked to ROOT initially)
    {
        "node_id": "CAT-TRADMED",
        "type": "category",
        "name": "Traditional Medicine",
        "phase": 1,
        "parent_ids": ["ROOT"],
        "metadata": {
            "color": "#2A9D8F",
            "icon": "herb",
            "description": "Ayurvedic, Siddha, herbal decoctions, and indigenous tribal healing"
        }
    },
    {
        "node_id": "CAT-TRADCULT",
        "type": "category",
        "name": "Traditional Culture",
        "phase": 1,
        "parent_ids": ["ROOT"],
        "metadata": {
            "color": "#F4A261",
            "icon": "sparkles",
            "description": "Living rituals, folk arts, harvest celebrations, and ancestral rites"
        }
    },
    # 5. Phase 2 Category Nodes (Build now, phase: 2, filtered by default in Phase 1)
    {
        "node_id": "CAT-FOLKLORE",
        "type": "category",
        "name": "Folklore",
        "phase": 2,
        "parent_ids": ["ROOT"],
        "metadata": {
            "color": "#E76F51",
            "icon": "book-open",
            "description": "Oral myths, spirit legends, Dreamtime stories, and heroic fables"
        }
    },
    {
        "node_id": "CAT-HISTORY",
        "type": "category",
        "name": "History",
        "phase": 2,
        "parent_ids": ["ROOT"],
        "metadata": {
            "color": "#457B9D",
            "icon": "landmark",
            "description": "Historical chronicles, temple inscriptions, and ancient dynastic accounts"
        }
    }
]

def seed_graph_data(force_recreate=False):
    """Seed the Graph DAG with nodes and parent-child edges."""
    if force_recreate:
        init_db()

    conn = get_standalone_db()
    try:
        cursor = conn.cursor()
        
        if force_recreate:
            cursor.execute("DELETE FROM graph_edges;")
            cursor.execute("DELETE FROM graph_nodes;")
            conn.commit()
        else:
            # Check existing nodes
            cursor.execute("SELECT COUNT(*) as count FROM graph_nodes;")
            count = cursor.fetchone()["count"]
            if count > 0:
                print(f"Graph already contains {count} nodes. Skipping graph seed.")
                return count

        # Insert Nodes
        for item in SEED_GRAPH_NODES:
            cursor.execute("""
                INSERT OR REPLACE INTO graph_nodes (node_id, type, name, phase, metadata)
                VALUES (:node_id, :type, :name, :phase, :metadata);
            """, {
                "node_id": item["node_id"],
                "type": item["type"],
                "name": item["name"],
                "phase": item["phase"],
                "metadata": json.dumps(item.get("metadata", {}))
            })

        # Insert Edges
        for item in SEED_GRAPH_NODES:
            child_id = item["node_id"]
            for parent_id in item.get("parent_ids", []):
                cursor.execute("""
                    INSERT OR IGNORE INTO graph_edges (parent_id, child_id)
                    VALUES (:parent_id, :child_id);
                """, {
                    "parent_id": parent_id,
                    "child_id": child_id
                })

        conn.commit()
        print(f"Successfully seeded {len(SEED_GRAPH_NODES)} graph nodes into DAG!")
        return len(SEED_GRAPH_NODES)
    finally:
        conn.close()

if __name__ == "__main__":
    init_db()
    seed_graph_data(force_recreate=True)
