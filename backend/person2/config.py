import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = os.environ.get("SMRITI_DATABASE_PATH", str(BASE_DIR / "smriti_kosh.db"))

class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "smriti-kosh-traditional-archive-secret-2026")
    INTERNAL_API_KEY = os.environ.get("INTERNAL_API_KEY", "smriti_internal_secret_sync_key_2026")
    DATABASE = DATABASE_PATH
    JSON_SORT_KEYS = False
    DEBUG = os.environ.get("FLASK_DEBUG", "True").lower() in ("true", "1", "yes")
    PORT = int(os.environ.get("PORT", 5000))
    HOST = os.environ.get("HOST", "0.0.0.0")
    DEFAULT_PAGE_SIZE = 12
    MAX_PAGE_SIZE = 50
    CORS_ORIGINS = ["*", "http://localhost:3000", "http://localhost:5173", "http://127.0.0.1:3000", "http://127.0.0.1:5173"]
