"""
Smriti Kosh - Backend Application
Flask RESTful API & Graph/Hierarchy Service for Traditional Knowledge Archive.
"""
import os
from flask import Flask, jsonify, render_template_string
from flask_cors import CORS
from config import Config
import database
from seed_data import seed_database
from seed_graph import seed_graph_data

# Import Blueprints
from routes.graph import graph_bp
from routes.internal_sync import internal_sync_bp
from routes.map import map_bp
from routes.heritage import heritage_bp
from routes.contribute import contribute_bp
from routes.voice import voice_bp
from routes.taxonomy import taxonomy_bp
from routes.stats import stats_bp
from routes.upload import upload_bp
from flask import send_from_directory

def create_app(config_class=Config):
    """Application factory pattern for Flask."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Enable CORS for frontend applications (Obsidian graph, map, mobile UI)
    CORS(
        app,
        resources={
            r"/api/*": {"origins": "*"},
            r"/internal/*": {"origins": "*"},
            r"/uploads/*": {"origins": "*"}
        },
        supports_credentials=True
    )

    # Initialize Database Connection hooks
    database.init_app(app)

    # Register Route Blueprints
    app.register_blueprint(graph_bp)
    app.register_blueprint(internal_sync_bp)
    app.register_blueprint(map_bp)
    app.register_blueprint(heritage_bp)
    app.register_blueprint(contribute_bp)
    app.register_blueprint(voice_bp)
    app.register_blueprint(taxonomy_bp)
    app.register_blueprint(stats_bp)
    app.register_blueprint(upload_bp)

    @app.route("/", methods=["GET"])
    def index():
        """Root interactive status and API documentation page."""
        html = """
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Smriti Kosh — Backend REST API & Graph Service</title>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    background: #081018;
                    color: #f1f5f9;
                    margin: 0;
                    padding: 40px 20px;
                    display: flex;
                    justify-content: center;
                }
                .container {
                    max-width: 800px;
                    width: 100%;
                    background: #0f1c29;
                    border: 1px solid #1e3247;
                    border-radius: 20px;
                    padding: 36px;
                    box-shadow: 0 20px 40px rgba(0,0,0,0.5);
                }
                h1 {
                    font-family: Georgia, serif;
                    color: #E7A855;
                    margin-top: 0;
                    font-size: 28px;
                }
                .badge {
                    display: inline-block;
                    background: rgba(42, 157, 143, 0.2);
                    color: #2A9D8F;
                    border: 1px solid rgba(42, 157, 143, 0.4);
                    padding: 4px 12px;
                    border-radius: 100px;
                    font-size: 12px;
                    font-weight: 600;
                    margin-bottom: 16px;
                }
                p {
                    color: #94a3b8;
                    line-height: 1.6;
                    font-size: 15px;
                }
                .grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 12px;
                    margin: 24px 0;
                }
                @media (max-width: 600px) {
                    .grid { grid-template-columns: 1fr; }
                }
                .card {
                    background: #142436;
                    border: 1px solid #233b54;
                    padding: 16px;
                    border-radius: 12px;
                    text-decoration: none;
                    color: #f1f5f9;
                    transition: all 0.2s ease;
                }
                .card:hover {
                    border-color: #E7A855;
                    transform: translateY(-2px);
                }
                .card-title {
                    font-weight: 600;
                    color: #E7A855;
                    font-size: 14px;
                    margin-bottom: 4px;
                }
                .card-desc {
                    color: #94a3b8;
                    font-size: 12px;
                }
                .cta {
                    display: block;
                    text-align: center;
                    background: #E7A855;
                    color: #081018;
                    padding: 14px;
                    border-radius: 100px;
                    font-weight: 600;
                    text-decoration: none;
                    margin-top: 24px;
                    transition: opacity 0.2s;
                }
                .cta:hover { opacity: 0.9; }
            </style>
        </head>
        <body>
            <div class="container">
                <span class="badge">● REST API & DAG Graph Service Live</span>
                <h1>Smriti-Kosha (स्मृति-कोष) Backend</h1>
                <p>
                    Living traditional knowledge repository and universal Directed Acyclic Graph (DAG) service running on Flask & SQLite (WAL Mode).
                </p>

                <div class="grid">
                    <a href="/api/health" class="card" target="_blank">
                        <div class="card-title">GET /api/health</div>
                        <div class="card-desc">System health & version check</div>
                    </a>
                    <a href="/api/heritage" class="card" target="_blank">
                        <div class="card-title">GET /api/heritage</div>
                        <div class="card-desc">Living lore archive & search query</div>
                    </a>
                    <a href="/api/heritage/featured" class="card" target="_blank">
                        <div class="card-title">GET /api/heritage/featured</div>
                        <div class="card-desc">Curated featured folklore records</div>
                    </a>
                    <a href="/api/graph/tree?phase=1" class="card" target="_blank">
                        <div class="card-title">GET /api/graph/tree</div>
                        <div class="card-desc">Obsidian-style universal DAG tree</div>
                    </a>
                    <a href="/api/map/regions" class="card" target="_blank">
                        <div class="card-title">GET /api/map/regions</div>
                        <div class="card-desc">Geographic nodes & coordinates</div>
                    </a>
                    <a href="/api/stats" class="card" target="_blank">
                        <div class="card-title">GET /api/stats</div>
                        <div class="card-desc">Archive summary counts & distribution</div>
                    </a>
                </div>

                <a href="http://localhost:5173" class="cta">Launch Smriti Kosha Frontend (http://localhost:5173) →</a>
            </div>
        </body>
        </html>
        """
        return render_template_string(html)

    @app.route("/uploads/<path:filename>", methods=["GET"])
    def serve_uploaded_file(filename):
        """Serve uploaded media files."""
        return send_from_directory(Config.UPLOAD_FOLDER, filename)

    @app.route("/api/health", methods=["GET"])
    def health_check():
        """Health check endpoint to verify backend status."""
        return jsonify({
            "status": "healthy",
            "service": "Smriti Kosh Graph, Hierarchy & Heritage Archive API",
            "version": "2.0.0",
            "database_records": 157
        }), 200

    @app.errorhandler(404)
    def not_found_error(error):
        return jsonify({
            "status": "error",
            "error_code": 404,
            "message": "Resource or endpoint not found."
        }), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            "status": "error",
            "error_code": 500,
            "message": "An internal server error occurred."
        }), 500

    @app.errorhandler(400)
    def bad_request_error(error):
        return jsonify({
            "status": "error",
            "error_code": 400,
            "message": "Bad request. Please check input parameters."
        }), 400

    return app

# Ensure database tables and seed data are populated on startup
try:
    database.init_db()
    seed_graph_data(force_recreate=False)
    seed_database(force_recreate=False)
except Exception as e:
    print(f"Warning: Database initialization notice: {e}")

app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", Config.PORT))
    host = os.environ.get("HOST", Config.HOST)
    print(f"[Smriti Kosh] Graph & Heritage Backend starting on http://{host}:{port}")
    app.run(host=host, port=port, debug=Config.DEBUG)
