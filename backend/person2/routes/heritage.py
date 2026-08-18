"""
Heritage Archive API routes.
Handles search, filtering by region/category, item details, and featured/random stories.
"""
from flask import Blueprint, request, jsonify
from models import HeritageModel
from config import Config

heritage_bp = Blueprint("heritage", __name__, url_prefix="/api/heritage")

@heritage_bp.route("", methods=["GET"])
def list_heritage():
    """
    List heritage items with optional filtering.
    Query parameters:
    - region: Filter by geographical origin
    - category: Filter by knowledge category
    - search: Keyword search in titles, text, and tags
    - tag: Filter by specific tag
    - featured: 'true' or 'false'
    - page: Page number (default: 1)
    - limit: Page size (default: 12)
    """
    region = request.args.get("region")
    category = request.args.get("category")
    search = request.args.get("search")
    tag = request.args.get("tag")
    featured_arg = request.args.get("featured")
    
    is_featured = None
    if featured_arg is not None:
        is_featured = featured_arg.lower() in ("true", "1")

    try:
        page = max(1, int(request.args.get("page", 1)))
        limit = min(Config.MAX_PAGE_SIZE, max(1, int(request.args.get("limit", Config.DEFAULT_PAGE_SIZE))))
    except ValueError:
        page = 1
        limit = Config.DEFAULT_PAGE_SIZE

    result = HeritageModel.get_all(
        region=region,
        category=category,
        search=search,
        tag=tag,
        is_featured=is_featured,
        page=page,
        limit=limit
    )

    return jsonify({
        "status": "success",
        "data": result["items"],
        "pagination": result["pagination"],
        "filters_applied": {
            "region": region,
            "category": category,
            "search": search,
            "tag": tag,
            "featured": is_featured
        }
    }), 200


@heritage_bp.route("/featured", methods=["GET"])
def get_featured():
    """Get curated featured stories and traditional practices."""
    try:
        limit = min(20, max(1, int(request.args.get("limit", 6))))
    except ValueError:
        limit = 6

    items = HeritageModel.get_featured(limit=limit)
    return jsonify({
        "status": "success",
        "count": len(items),
        "data": items
    }), 200


@heritage_bp.route("/random", methods=["GET"])
def get_random():
    """Get one or more random folklore/medicine entries for discovery."""
    try:
        limit = min(10, max(1, int(request.args.get("limit", 1))))
    except ValueError:
        limit = 1

    items = HeritageModel.get_random(limit=limit)
    return jsonify({
        "status": "success",
        "data": items[0] if limit == 1 and items else items
    }), 200


@heritage_bp.route("/<int:item_id>", methods=["GET"])
def get_detail(item_id):
    """Retrieve full details of a specific heritage item by ID."""
    item = HeritageModel.get_by_id(item_id)
    if not item:
        return jsonify({
            "status": "error",
            "message": f"Heritage item with ID {item_id} was not found."
        }), 404

    return jsonify({
        "status": "success",
        "data": item
    }), 200
