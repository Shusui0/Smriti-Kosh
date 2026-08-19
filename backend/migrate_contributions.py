import sqlite3
import os

db_path = os.path.join(os.path.dirname(__file__), "smriti_kosh.db")
conn = sqlite3.connect(db_path)
cur = conn.cursor()
cur.execute("PRAGMA table_info(contributions)")
cols = [c[1] for c in cur.fetchall()]

new_cols = [
    ("detailed_explanation", "TEXT"),
    ("full_address", "TEXT"),
    ("district_and_state", "TEXT"),
    ("date_of_origin", "TEXT DEFAULT '(not mentioned)'"),
    ("cultural_community", "TEXT"),
    ("preservation_status", "TEXT DEFAULT 'Pending Review'"),
    ("source_citations", "TEXT"),
    ("image_url", "TEXT"),
    ("audio_url", "TEXT")
]

for col_name, col_def in new_cols:
    if col_name not in cols:
        print(f"Adding column {col_name} to contributions...")
        cur.execute(f"ALTER TABLE contributions ADD COLUMN {col_name} {col_def}")

conn.commit()
conn.close()
print("Contributions migration completed successfully.")
