"""
Archive Statistics & Analytics API route.
"""
from flask import Blueprint, jsonify
from models import StatsModel

stats_bp = Blueprint("stats", __name__, url_prefix="/api/stats")

@stats_bp.route("", methods=["GET"])
def get_stats():
    """Get high-level repository counts and analytics."""
    stats = StatsModel.get_overview()
    return jsonify({
        "status": "success",
        "data": stats
    }), 200
