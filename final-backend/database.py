import sqlite3
import os
from flask import g
from config import DATABASE_PATH, BASE_DIR

def migrate_db(conn):
    """Ensure all required columns and tables exist."""
    cursor = conn.cursor()
    # Check if submission_count exists on heritage_items
    try:
        cursor.execute("SELECT submission_count FROM heritage_items LIMIT 1;")
    except sqlite3.OperationalError:
        try:
            cursor.execute("ALTER TABLE heritage_items ADD COLUMN submission_count INTEGER DEFAULT 1;")
            cursor.execute("UPDATE heritage_items SET submission_count = 1 WHERE submission_count IS NULL;")
            conn.commit()
        except Exception as e:
            pass

def get_db():
    """Get or create SQLite database connection for current Flask request context."""
    if 'db' not in g:
        g.db = sqlite3.connect(
            DATABASE_PATH,
            detect_types=sqlite3.PARSE_DECLTYPES
        )
        g.db.row_factory = sqlite3.Row
        # Enable WAL mode for high concurrency read/write
        g.db.execute("PRAGMA journal_mode=WAL;")
        g.db.execute("PRAGMA foreign_keys=ON;")
        migrate_db(g.db)
    return g.db

def close_db(e=None):
    """Close the current database connection if open."""
    db = g.pop('db', None)
    if db is not None:
        db.close()

def get_standalone_db():
    """Get standalone SQLite database connection (outside Flask context)."""
    conn = sqlite3.connect(DATABASE_PATH, detect_types=sqlite3.PARSE_DECLTYPES)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode=WAL;")
    conn.execute("PRAGMA foreign_keys=ON;")
    migrate_db(conn)
    return conn

def init_db(schema_path=None):
    """Initialize database tables using schema.sql."""
    if schema_path is None:
        schema_path = BASE_DIR / "schema.sql"
    
    with open(schema_path, "r", encoding="utf-8") as f:
        schema_sql = f.read()

    conn = get_standalone_db()
    try:
        conn.executescript(schema_sql)
        migrate_db(conn)
        conn.commit()
    finally:
        conn.close()

def init_app(app):
    """Register database teardown hook with Flask application."""
    app.teardown_appcontext(close_db)
