"""
Internal Service-to-Service Graph Synchronization API.
Called automatically by Content Ingestion Service when new entries are approved.
Protected via shared INTERNAL_API_KEY.
"""
from flask import Blueprint, request, jsonify
from graph_db import GraphDB
from config import Config

internal_sync_bp = Blueprint("internal_sync", __name__, url_prefix="/internal/graph")

def verify_internal_api_key():
    """Verify shared secret API key from headers or query parameters."""
    provided_key = (
        request.headers.get("X-Internal-API-Key")
        or request.headers.get("X-API-Key")
        or request.args.get("apiKey")
    )
    
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        provided_key = auth_header.split(" ")[1].strip()

    return bool(provided_key and provided_key == Config.INTERNAL_API_KEY)


@internal_sync_bp.before_request
def authenticate_internal_request():
    """Enforce API Key on all internal sync endpoints."""
    if not verify_internal_api_key():
        return jsonify({
            "status": "error",
            "error_code": 401,
            "message": "Unauthorized. Invalid or missing X-Internal-API-Key."
        }), 401


@internal_sync_bp.route("/link", methods=["POST"])
def sync_internal_graph_link():
    """
    POST /internal/graph/link
    Body: { "categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KA" }
    Logic: If regionNodeId is not in category's parentIds, link them.
           This automatically grows the graph when entries are approved in regions.
    """
    data = request.get_json(silent=True) or {}
    category_node_id = data.get("categoryNodeId", "").strip()
    region_node_id = data.get("regionNodeId", "").strip()

    if not category_node_id or not region_node_id:
        return jsonify({
            "status": "error",
            "message": "Both categoryNodeId and regionNodeId are required."
        }), 400

    # Ensure parent is region (country/state/root) and child is category
    success, result = GraphDB.link_nodes(parent_id=region_node_id, child_id=category_node_id)
    if not success:
        return jsonify({
            "status": "error",
            "message": result
        }), 400

    return jsonify({
        "status": "success",
        "message": f"Successfully synchronized universal link: '{region_node_id}' -> '{category_node_id}'.",
        "data": {
            "regionNode": result["parent"],
            "categoryNode": result["child"]
        }
    }), 200
