"""
Taxonomy API routes.
Provides dynamic aggregation of available cultural regions, categories, and tags.
"""
from flask import Blueprint, jsonify
from models import TaxonomyModel

taxonomy_bp = Blueprint("taxonomy", __name__, url_prefix="/api/taxonomy")

@taxonomy_bp.route("/regions", methods=["GET"])
def get_regions():
    """List all unique geographical regions with item count."""
    regions = TaxonomyModel.get_regions()
    return jsonify({
        "status": "success",
        "data": regions
    }), 200

@taxonomy_bp.route("/categories", methods=["GET"])
def get_categories():
    """List all unique heritage categories with item count."""
    categories = TaxonomyModel.get_categories()
    return jsonify({
        "status": "success",
        "data": categories
    }), 200

@taxonomy_bp.route("/tags", methods=["GET"])
def get_tags():
    """List all popular keywords and tags with occurrence count."""
    tags = TaxonomyModel.get_tags()
    return jsonify({
        "status": "success",
        "data": tags
    }), 200
