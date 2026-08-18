"""
Community Contribution API routes.
Allows indigenous knowledge keepers, folklore enthusiasts, and researchers
to submit and curate traditional wisdom.
"""
from flask import Blueprint, request, jsonify
from models import ContributionModel, HeritageModel
from database import get_db

contribute_bp = Blueprint("contribute", __name__, url_prefix="/api/contribute")

@contribute_bp.route("", methods=["POST"])
def submit_contribution():
    """
    Submit a new folklore story or traditional knowledge record.
    Payload:
    - title (required)
    - region (required)
    - category (required)
    - content (required)
    - summary (optional)
    - sub_region (optional)
    - cultural_significance (optional)
    - tags (optional)
    - contributor_name (optional)
    - contributor_contact (optional)
    """
    data = request.get_json(silent=True) or {}
    
    # Validation
    required_fields = ["title", "region", "category", "content"]
    missing = [f for f in required_fields if not data.get(f, "").strip()]
    if missing:
        return jsonify({
            "status": "error",
            "message": f"Missing required fields: {', '.join(missing)}"
        }), 400

    contribution_id = ContributionModel.create(data)

    return jsonify({
        "status": "success",
        "message": "Thank you for contributing! Your traditional knowledge submission is pending review.",
        "contribution_id": contribution_id
    }), 201


@contribute_bp.route("", methods=["GET"])
def list_contributions():
    """List submitted contributions with pagination and status filter."""
    status = request.args.get("status")
    try:
        page = max(1, int(request.args.get("page", 1)))
        limit = min(50, max(1, int(request.args.get("limit", 20))))
    except ValueError:
        page = 1
        limit = 20

    result = ContributionModel.get_all(status=status, page=page, limit=limit)
    return jsonify({
        "status": "success",
        "data": result["items"],
        "pagination": result["pagination"]
    }), 200


@contribute_bp.route("/<int:contribution_id>/status", methods=["PATCH"])
def update_status(contribution_id):
    """Update contribution review status (e.g. approved, rejected)."""
    data = request.get_json(silent=True) or {}
    status = data.get("status")
    admin_notes = data.get("admin_notes")

    if not status or status.lower() not in ("pending", "approved", "rejected"):
        return jsonify({
            "status": "error",
            "message": "Invalid status. Must be 'pending', 'approved', or 'rejected'."
        }), 400

    ContributionModel.update_status(contribution_id, status, admin_notes)
    return jsonify({
        "status": "success",
        "message": f"Contribution {contribution_id} status updated to {status}."
    }), 200


@contribute_bp.route("/<int:contribution_id>/publish", methods=["POST"])
def publish_to_archive(contribution_id):
    """Publish an approved community contribution into the main archive."""
    db = get_db()
    contribution = db.execute("SELECT * FROM contributions WHERE id = :id;", {"id": contribution_id}).fetchone()
    
    if not contribution:
        return jsonify({"status": "error", "message": "Contribution not found."}), 404

    c = dict(contribution)
    insert_sql = """
        INSERT INTO heritage_items (
            title, region, sub_region, category, summary, full_text,
            cultural_significance, tags, phonetic_pronunciation, accessible_alt_text
        ) VALUES (
            :title, :region, :sub_region, :category, :summary, :content,
            :cultural_significance, :tags, :title, :summary
        );
    """
    cursor = db.execute(insert_sql, {
        "title": c["title"],
        "region": c["region"],
        "sub_region": c["sub_region"],
        "category": c["category"],
        "summary": c["summary"] or c["content"][:200] + "...",
        "content": c["content"],
        "cultural_significance": c["cultural_significance"],
        "tags": c["tags"] or ""
    })
    new_item_id = cursor.lastrowid

    # Mark as approved
    db.execute("UPDATE contributions SET status = 'approved' WHERE id = :id;", {"id": contribution_id})
    db.commit()

    return jsonify({
        "status": "success",
        "message": "Contribution successfully published to main heritage archive.",
        "heritage_item_id": new_item_id
    }), 201
