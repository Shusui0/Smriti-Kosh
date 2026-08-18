"""
Graph & Hierarchy API Routes for Smriti Kosh.
Provides Obsidian-style DAG navigation, breadcrumb path computation,
category link verification, and node management.
"""
from flask import Blueprint, request, jsonify
from graph_db import GraphDB

graph_bp = Blueprint("graph", __name__, url_prefix="/api/graph")

def _get_phase_param():
    """Extract phase parameter from query string, default to 1."""
    try:
        return max(1, int(request.args.get("phase", 1)))
    except (ValueError, TypeError):
        return 1


@graph_bp.route("/tree", methods=["GET"])
def get_graph_tree():
    """
    GET /api/graph/tree?phase=1
    Returns the full nested DAG hierarchy starting at ROOT,
    recursively resolving childIds into nested objects,
    filtering out any category node where phase > requested phase.
    """
    phase = _get_phase_param()
    root_id = request.args.get("root", "ROOT")
    
    tree = GraphDB.get_tree(root_id=root_id, phase=phase)
    if not tree:
        return jsonify({
            "status": "error",
            "message": f"Root node '{root_id}' not found."
        }), 404

    return jsonify({
        "status": "success",
        "phase": phase,
        "data": tree
    }), 200


@graph_bp.route("/node/<string:node_id>", methods=["GET"])
def get_node_detail(node_id):
    """
    GET /api/graph/node/:nodeId?phase=1
    Returns a single node with its resolved parents AND children (full objects),
    plus all breadcrumbPaths from ROOT to this node.
    """
    phase = _get_phase_param()
    detail = GraphDB.get_node_detail(node_id=node_id, phase=phase)
    
    if not detail:
        return jsonify({
            "status": "error",
            "message": f"Node with ID '{node_id}' was not found or is gated in Phase {phase}."
        }), 404

    return jsonify({
        "status": "success",
        "phase": phase,
        "data": detail["node"],
        "parents": detail["parents"],
        "children": detail["children"],
        "breadcrumbPaths": detail["breadcrumbPaths"]
    }), 200


@graph_bp.route("/category/<string:category_node_id>/links", methods=["GET"])
def get_category_links(category_node_id):
    """
    GET /api/graph/category/:categoryNodeId/links?phase=1
    Returns every state/country this category is currently linked under.
    Demonstrates universal linking behavior in the graph.
    """
    phase = _get_phase_param()
    result = GraphDB.get_category_links(category_node_id=category_node_id, phase=phase)
    
    if not result:
        return jsonify({
            "status": "error",
            "message": f"Category '{category_node_id}' not found or is gated in Phase {phase}."
        }), 404

    return jsonify({
        "status": "success",
        "phase": phase,
        "categoryNodeId": category_node_id,
        "categoryName": result["category"]["name"],
        "linkedRegionsCount": result["linkedRegionsCount"],
        "linkedRegions": result["linkedRegions"]
    }), 200


@graph_bp.route("/node", methods=["POST"])
def create_node():
    """
    POST /api/graph/node
    Admin endpoint to create a new country, state, or category node.
    Body: { nodeId, type, name, phase, metadata, parentIds }
    """
    data = request.get_json(silent=True) or {}
    node_id = data.get("nodeId", "").strip()
    node_type = data.get("type", "").strip().lower()
    name = data.get("name", "").strip()
    phase = data.get("phase", 1)
    metadata = data.get("metadata", {})
    parent_ids = data.get("parentIds", [])

    if not node_id or not node_type or not name:
        return jsonify({
            "status": "error",
            "message": "Missing required fields: nodeId, type, name."
        }), 400

    if node_type not in ("root", "country", "state", "category"):
        return jsonify({
            "status": "error",
            "message": "Invalid type. Must be 'root', 'country', 'state', or 'category'."
        }), 400

    success, result = GraphDB.create_node(
        node_id=node_id,
        node_type=node_type,
        name=name,
        phase=phase,
        metadata=metadata,
        parent_ids=parent_ids
    )

    if not success:
        return jsonify({"status": "error", "message": result}), 400

    return jsonify({
        "status": "success",
        "message": f"Node '{node_id}' created successfully.",
        "data": result
    }), 201


@graph_bp.route("/node/<string:node_id>", methods=["PATCH"])
def update_node(node_id):
    """
    PATCH /api/graph/node/:nodeId
    Edit name, metadata, or phase for a node.
    """
    data = request.get_json(silent=True) or {}
    name = data.get("name")
    phase = data.get("phase")
    metadata = data.get("metadata")

    success, result = GraphDB.update_node(
        node_id=node_id,
        name=name,
        phase=phase,
        metadata=metadata
    )

    if not success:
        return jsonify({"status": "error", "message": result}), 404

    return jsonify({
        "status": "success",
        "message": f"Node '{node_id}' updated successfully.",
        "data": result
    }), 200


@graph_bp.route("/node/<string:node_id>/link", methods=["POST"])
def link_node_manually(node_id):
    """
    POST /api/graph/node/:nodeId/link
    Manually link an existing category node under an additional parent.
    Body: { parentNodeId: "IN-KA" }
    """
    data = request.get_json(silent=True) or {}
    parent_node_id = data.get("parentNodeId", "").strip()

    if not parent_node_id:
        return jsonify({"status": "error", "message": "parentNodeId is required."}), 400

    success, result = GraphDB.link_nodes(parent_id=parent_node_id, child_id=node_id)
    if not success:
        return jsonify({"status": "error", "message": result}), 400

    return jsonify({
        "status": "success",
        "message": f"Successfully linked node '{node_id}' under parent '{parent_node_id}'.",
        "data": result
    }), 200


@graph_bp.route("/node/<string:node_id>/unlink", methods=["POST", "DELETE"])
def unlink_node_manually(node_id):
    """
    POST /api/graph/node/:nodeId/unlink
    Manually unlink a node from a parent.
    Body: { parentNodeId: "IN-KA" }
    """
    data = request.get_json(silent=True) or {}
    parent_node_id = data.get("parentNodeId", "").strip()

    if not parent_node_id:
        return jsonify({"status": "error", "message": "parentNodeId is required."}), 400

    success, message = GraphDB.unlink_nodes(parent_id=parent_node_id, child_id=node_id)
    return jsonify({"status": "success", "message": message}), 200
