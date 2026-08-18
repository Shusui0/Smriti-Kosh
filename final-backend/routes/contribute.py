"""
Community Contribution & Moderation API routes.
Allows indigenous knowledge keepers, folklore enthusiasts, and researchers
to submit and curate traditional wisdom with immediate archive publishing.
"""
from flask import Blueprint, request, jsonify
from models import ContributionModel, HeritageModel
from database import get_db
from config import Config

contribute_bp = Blueprint("contribute", __name__, url_prefix="/api/contribute")

def verify_admin_auth(req):
    """
    Verify admin token or internal API key from request headers.
    Allows header 'X-Admin-Token', 'X-API-Key', or 'Authorization: Bearer <token>'.
    """
    token = req.headers.get("X-Admin-Token") or req.headers.get("X-API-Key")
    auth_header = req.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        token = auth_header.split(" ", 1)[1].strip()

    valid_tokens = {Config.ADMIN_TOKEN, Config.INTERNAL_API_KEY}
    if token and token in valid_tokens:
        return True
    if req.headers.get("X-Dev-Admin") == "true" and Config.DEBUG:
        return True
    return False

@contribute_bp.route("", methods=["POST"])
def submit_contribution():
    """
    Submit a new folklore story or traditional knowledge record.
    Saves to contributions table and automatically registers into the active heritage archive.
    """
    data = request.get_json(silent=True) or {}
    
    # If content is missing but summary is provided, use summary as content
    if not data.get("content") and data.get("summary"):
        data["content"] = data["summary"]
    elif not data.get("summary") and data.get("content"):
        data["summary"] = data["content"][:200]

    # Validation
    required_fields = ["title", "region", "category", "content"]
    missing = [f for f in required_fields if not str(data.get(f, "")).strip()]
    if missing:
        return jsonify({
            "status": "error",
            "message": f"Missing required fields: {', '.join(missing)}"
        }), 400

    contribution_id = ContributionModel.create(data)

    # Automatically publish into main heritage_items database table
    db = get_db()
    raw_content = data.get("content", "").strip()
    summary = data.get("summary") or (raw_content[:200] + "..." if len(raw_content) > 200 else raw_content) or data.get("title", "")
    detailed_explanation = data.get("detailed_explanation") or raw_content
    district_state = data.get("district_and_state") or (f"{data.get('sub_region')}, {data.get('region')}" if data.get("sub_region") else data.get("region", "Global"))
    full_address = data.get("full_address") or district_state
    cultural_community = data.get("contributor_name") or data.get("cultural_community") or "Living Community Custodian"
    preservation_status = "To-be Verified"
    source_citations = data.get("source_citations") or f"Direct Community Testimony by {cultural_community}"

    insert_sql = """
        INSERT INTO heritage_items (
            title, original_name, region, sub_region, category,
            summary, full_text, detailed_explanation, full_address,
            district_and_state, geo_coordinates, date_of_origin,
            cultural_community, preservation_status, source_citations,
            instructions_or_remedy, cultural_significance, tags, image_url, audio_url,
            phonetic_pronunciation, accessible_alt_text, is_featured
        ) VALUES (
            :title, :original_name, :region, :sub_region, :category,
            :summary, :full_text, :detailed_explanation, :full_address,
            :district_and_state, :geo_coordinates, :date_of_origin,
            :cultural_community, :preservation_status, :source_citations,
            :instructions_or_remedy, :cultural_significance, :tags, :image_url, :audio_url,
            :phonetic_pronunciation, :accessible_alt_text, 1
        );
    """
    cursor = db.execute(insert_sql, {
        "title": data.get("title", "Untitled Contribution"),
        "original_name": data.get("original_name") or data.get("title", ""),
        "region": data.get("region", "South Asia"),
        "sub_region": data.get("sub_region", ""),
        "category": data.get("category", "Traditional Medicine"),
        "summary": summary,
        "full_text": raw_content,
        "detailed_explanation": detailed_explanation,
        "full_address": full_address,
        "district_and_state": district_state,
        "geo_coordinates": "(not mentioned)",
        "date_of_origin": data.get("date_of_origin", "Contemporary Record"),
        "cultural_community": cultural_community,
        "preservation_status": preservation_status,
        "source_citations": source_citations,
        "instructions_or_remedy": data.get("instructions_or_remedy", ""),
        "cultural_significance": data.get("cultural_significance", ""),
        "tags": data.get("tags", "") or "community-contributed",
        "image_url": data.get("image_url", ""),
        "audio_url": data.get("audio_url", ""),
        "phonetic_pronunciation": data.get("title", ""),
        "accessible_alt_text": f"Archival submission: {data.get('title')}"
    })
    heritage_item_id = cursor.lastrowid
    
    # Mark contribution approved
    db.execute("UPDATE contributions SET status = 'approved' WHERE id = :id;", {"id": contribution_id})
    db.commit()

    return jsonify({
        "status": "success",
        "message": "Your traditional knowledge contribution has been safely stored and published to the living archive!",
        "contribution_id": contribution_id,
        "heritage_item_id": heritage_item_id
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


@contribute_bp.route("/admin/list", methods=["GET"])
def admin_list_contributions():
    """Admin-specific listing for moderation dashboard."""
    status = request.args.get("status", "pending")
    try:
        page = max(1, int(request.args.get("page", 1)))
        limit = min(100, max(1, int(request.args.get("limit", 50))))
    except ValueError:
        page = 1
        limit = 50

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
    admin_notes = data.get("admin_notes", "")

    if not status or status.lower() not in ("pending", "approved", "rejected"):
        return jsonify({
            "status": "error",
            "message": "Invalid status. Must be 'pending', 'approved', or 'rejected'."
        }), 400

    ContributionModel.update_status(contribution_id, status, admin_notes)
    return jsonify({
        "status": "success",
        "message": f"Contribution #{contribution_id} review status updated to '{status}'."
    }), 200


@contribute_bp.route("/<int:contribution_id>/publish", methods=["POST"])
def publish_to_archive(contribution_id):
    """Publish an approved community contribution into the main heritage archive."""
    db = get_db()
    contribution = db.execute("SELECT * FROM contributions WHERE id = :id;", {"id": contribution_id}).fetchone()
    
    if not contribution:
        return jsonify({"status": "error", "message": f"Contribution #{contribution_id} was not found."}), 404

    c = dict(contribution)
    
    raw_content = c.get("content") or ""
    summary = c.get("summary") or (raw_content[:200] + "..." if len(raw_content) > 200 else raw_content) or c.get("title", "")
    detailed_explanation = c.get("detailed_explanation") or raw_content or summary
    district_state = c.get("district_and_state") or (f"{c.get('sub_region')}, {c.get('region')}" if c.get("sub_region") else c.get("region", "Global"))
    full_address = c.get("full_address") or district_state
    date_of_origin = c.get("date_of_origin") or "Contemporary Record"
    cultural_community = c.get("cultural_community") or "Indigenous Custodians & Traditional Knowledge Keepers"
    preservation_status = c.get("preservation_status") or "Documented Heritage Archive"
    source_citations = c.get("source_citations") or f"Community Contribution Archive by {c.get('contributor_name', 'Anonymous')}"

    insert_sql = """
        INSERT INTO heritage_items (
            title, original_name, region, sub_region, category,
            summary, full_text, detailed_explanation, full_address,
            district_and_state, geo_coordinates, date_of_origin,
            cultural_community, preservation_status, source_citations,
            cultural_significance, tags, image_url, audio_url,
            phonetic_pronunciation, accessible_alt_text, is_featured
        ) VALUES (
            :title, :original_name, :region, :sub_region, :category,
            :summary, :full_text, :detailed_explanation, :full_address,
            :district_and_state, :geo_coordinates, :date_of_origin,
            :cultural_community, :preservation_status, :source_citations,
            :cultural_significance, :tags, :image_url, :audio_url,
            :phonetic_pronunciation, :accessible_alt_text, 1
        );
    """
    cursor = db.execute(insert_sql, {
        "title": c.get("title", "Untitled Contribution"),
        "original_name": c.get("title", "Untitled Contribution"),
        "region": c.get("region", "Global"),
        "sub_region": c.get("sub_region", ""),
        "category": c.get("category", "Traditional Culture"),
        "summary": summary,
        "full_text": raw_content,
        "detailed_explanation": detailed_explanation,
        "full_address": full_address,
        "district_and_state": district_state,
        "geo_coordinates": "(not mentioned)",
        "date_of_origin": date_of_origin,
        "cultural_community": cultural_community,
        "preservation_status": preservation_status,
        "source_citations": source_citations,
        "cultural_significance": c.get("cultural_significance", ""),
        "tags": c.get("tags", "") or "community-contributed",
        "image_url": c.get("image_url", ""),
        "audio_url": c.get("audio_url", ""),
        "phonetic_pronunciation": c.get("title", ""),
        "accessible_alt_text": f"Archival submission: {c.get('title')}"
    })
    new_item_id = cursor.lastrowid

    # Mark contribution as approved
    db.execute("UPDATE contributions SET status = 'approved' WHERE id = :id;", {"id": contribution_id})
    db.commit()

    return jsonify({
        "status": "success",
        "message": f"Contribution #{contribution_id} successfully approved and published into main heritage archive.",
        "heritage_item_id": new_item_id
    }), 201
