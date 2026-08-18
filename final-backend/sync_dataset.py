"""
Dataset Sync & Export Utility for Smriti Kosh.
Synchronizes SQLite database records with data/data JSON/CSV exports and vice versa.
"""
import os
import json
import csv
import sqlite3
import shutil
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = BASE_DIR.parent
DATA_DIR = PROJECT_ROOT / "data" / "data"

DB_PATH = BASE_DIR / "smriti_kosh.db"

def sync_db_to_data_folder():
    """Exports all current SQLite records to the data/data folder."""
    if not DB_PATH.exists():
        print(f"Database {DB_PATH} not found.")
        return False

    DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    try:
        # 1. Export Heritage Items
        cursor.execute("SELECT * FROM heritage_items ORDER BY id ASC;")
        items = [dict(row) for row in cursor.fetchall()]
        json_path = DATA_DIR / "heritage_items.json"
        with open(json_path, "w", encoding="utf-8") as f:
            json.dump(items, f, indent=2, ensure_ascii=False)

        # Export CSV
        if items:
            csv_path = DATA_DIR / "heritage_items.csv"
            with open(csv_path, "w", encoding="utf-8", newline="") as f:
                writer = csv.DictWriter(f, fieldnames=items[0].keys())
                writer.writeheader()
                writer.writerows(items)

        # 2. Export Graph Nodes
        cursor.execute("SELECT * FROM graph_nodes ORDER BY node_id ASC;")
        nodes = []
        for row in cursor.fetchall():
            d = dict(row)
            if isinstance(d.get("metadata"), str):
                try:
                    d["metadata"] = json.loads(d["metadata"])
                except Exception:
                    pass
            nodes.append(d)
        with open(DATA_DIR / "knowledge_graph_nodes.json", "w", encoding="utf-8") as f:
            json.dump(nodes, f, indent=2, ensure_ascii=False)

        # 3. Export Graph Edges
        cursor.execute("SELECT * FROM graph_edges ORDER BY parent_id ASC, child_id ASC;")
        edges = [dict(row) for row in cursor.fetchall()]
        with open(DATA_DIR / "knowledge_graph_edges.json", "w", encoding="utf-8") as f:
            json.dump(edges, f, indent=2, ensure_ascii=False)

        # 4. Export Contributions
        cursor.execute("SELECT * FROM contributions ORDER BY id ASC;")
        contribs = [dict(row) for row in cursor.fetchall()]
        with open(DATA_DIR / "contributions.json", "w", encoding="utf-8") as f:
            json.dump(contribs, f, indent=2, ensure_ascii=False)

        # 5. Copy DB file to data folder
        shutil.copy2(DB_PATH, DATA_DIR / "smriti_kosh.db")

        # 6. Update dataset metadata
        meta = {
            "dataset_name": "Smriti-Kosh Universal Traditional Knowledge Archive",
            "version": "2.0.0",
            "last_synchronized": "2026-08-18",
            "total_heritage_records": len(items),
            "total_graph_nodes": len(nodes),
            "total_graph_edges": len(edges),
            "total_community_contributions": len(contribs),
            "categories": sorted(list({i.get("category") for i in items if i.get("category")})),
            "regions": sorted(list({i.get("region") for i in items if i.get("region")}))
        }
        with open(DATA_DIR / "dataset_metadata.json", "w", encoding="utf-8") as f:
            json.dump(meta, f, indent=2, ensure_ascii=False)

        print(f"[Sync] Successfully exported {len(items)} heritage items and {len(nodes)} graph nodes to {DATA_DIR}")
        return True
    finally:
        conn.close()

if __name__ == "__main__":
    sync_db_to_data_folder()
