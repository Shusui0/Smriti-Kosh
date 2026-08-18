"""
Map Data API routes for Smriti Kosh.
Serves geographic coordinates, polygon URLs, and metadata for map navigation.
"""
from flask import Blueprint, jsonify
from graph_db import GraphDB

map_bp = Blueprint("map", __name__, url_prefix="/api/map")

@map_bp.route("/regions", methods=["GET"])
def get_map_regions():
    """
    GET /api/map/regions
    Returns all country and state nodes with their coordinates and GeoJSON metadata.
    Enables frontend map to render interactive markers and polygons.
    """
    regions = GraphDB.get_map_regions()
    return jsonify({
        "status": "success",
        "count": len(regions),
        "data": regions
    }), 200
