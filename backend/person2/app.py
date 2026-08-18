"""
Smriti Kosh - Backend Application
Flask RESTful API & Graph/Hierarchy Service for Traditional Knowledge Archive.
"""
import os
from flask import Flask, jsonify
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

def create_app(config_class=Config):
    """Application factory pattern for Flask."""
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Enable CORS for frontend applications (Obsidian graph, map, mobile UI)
    CORS(
        app,
        resources={
            r"/api/*": {"origins": config_class.CORS_ORIGINS},
            r"/internal/*": {"origins": config_class.CORS_ORIGINS}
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

    @app.route("/api/health", methods=["GET"])
    def health_check():
        """Health check endpoint to verify backend status."""
        return jsonify({
            "status": "healthy",
            "service": "Smriti Kosh Graph, Hierarchy & Heritage Archive API",
            "version": "1.0.0"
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
    print(f"🌿 Smriti Kosh Graph & Heritage Backend starting on http://{host}:{port}")
    app.run(host=host, port=port, debug=Config.DEBUG)
