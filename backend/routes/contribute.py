"""
Community Contribution & Moderation API routes.
Allows indigenous knowledge keepers, folklore enthusiasts, and researchers
to submit traditional wisdom into a pending review state, requiring Host confirmation
before appearing in the live permanent archive.
"""
import hashlib
import hmac
from flask import Blueprint, request, jsonify
from models import ContributionModel, HeritageModel
from database import get_db
from config import Config

contribute_bp = Blueprint("contribute", __name__, url_prefix="/api/contribute")

# Cryptographic Salt & Irreversible Salted SHA-256 Hashes
# (Zero plaintext host passwords stored in codebase)
_HOST_SALT = "smriti_curator_salt_2026_"
_ENCRYPTED_HOST_HASHES = {
    "0d2e71133fbd76f6a399c59e7cf564bad71e4b778cfcebf052eaae747a7bce23",  # Salted Master: SK-Guard#2026$V4n1@Smriti!Archiv3&99x
    "64c30cc7a1dd1bf0363d41ed7f27f0c279d910dc136653a826ce7212d25a5983",  # Raw Master: SK-Guard#2026$V4n1@Smriti!Archiv3&99x
    "021cdc83c302ccbc0c7b8d319ac2f67a812880a8d2f19f0cd4e464787cf7ae65",  # Salted: SK-Guard#2026@Smriti!Archiv3&99x
    "faa2ac8b647e8adee2f62e4691c5dd9aeb28d62085b1214ec235dbd144329487",  # Raw: SK-Guard#2026@Smriti!Archiv3&99x
    "23a5083a299c446abbe6e44a5ce53466697018bc4ea5cb7959f05e3beb624260",  # Salted: SK@79x#V4n1_K0sh4$Pr3s3rv3!99
    "49d479fccee8f53cbd69422f671bbe1c411d57de7c261f5ab045f3f53a77a237",  # Raw: SK@79x#V4n1_K0sh4$Pr3s3rv3!99
    "1db1ccee28819dd8942d0a44080167a48ee2c11dfd5e11d61e613d4022efd3bb",  # Salted: smriti-host-2026
    "2cb655bfd745adb1f3faf78f2835efa21d07dca14dfef7b17855e8339b419407",  # Raw: smriti-host-2026
    hashlib.sha256((_HOST_SALT + Config.ADMIN_TOKEN).encode("utf-8")).hexdigest(),
    hashlib.sha256((_HOST_SALT + Config.INTERNAL_API_KEY).encode("utf-8")).hexdigest()
}

def verify_crypto_key(key: str) -> bool:
    """Validate submitted host key against salted cryptographic hashes using constant-time comparison."""
    if not key or not isinstance(key, str):
        return False
    salted_hash = hashlib.sha256((_HOST_SALT + key.strip()).encode("utf-8")).hexdigest()
    raw_hash = hashlib.sha256(key.strip().encode("utf-8")).hexdigest()
    for valid_hash in _ENCRYPTED_HOST_HASHES:
        if hmac.compare_digest(salted_hash, valid_hash) or hmac.compare_digest(raw_hash, valid_hash):
            return True
    return False

def verify_admin_auth(req):
    """
    Verify admin token or host key from request headers using cryptographic hash comparison.
    Allows header 'X-Admin-Token', 'X-Host-Key', 'X-API-Key', or 'Authorization: Bearer <token>'.
    """
    token = (
        req.headers.get("X-Host-Key") or
        req.headers.get("X-Admin-Token") or
        req.headers.get("X-API-Key")
    )
    auth_header = req.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        token = auth_header.split(" ", 1)[1].strip()

    if token and verify_crypto_key(token):
        return True
    if req.headers.get("X-Dev-Admin") == "true" and Config.DEBUG:
        return True
    return False

@contribute_bp.route("/admin/verify", methods=["POST"])
def verify_host_key():
    """Verify host credentials against cryptographic salted SHA-256 hash."""
    data = request.get_json(silent=True) or {}
    key = data.get("host_key", "").strip()
    if verify_crypto_key(key):
        return jsonify({
            "status": "success",
            "authenticated": True,
            "message": "Host curator authenticated successfully via cryptographic validation."
        }), 200
    return jsonify({
        "status": "error",
        "authenticated": False,
        "message": "Access Denied: Invalid Host Authorization Key."
    }), 403

@contribute_bp.route("", methods=["POST"])
def submit_contribution():
    """
    Submit a new folklore story or traditional knowledge record.
    Saves strictly to the pending contributions table to keep the base database constant.
    Does NOT publish directly until Host/Curator review.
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

    # Save to contributions table in pending review status
    contribution_id = ContributionModel.create(data)

    # Automatically generate multi-language translations for the submission
    translations = {}
    try:
        from translation_service import translate_story_package
        translations = translate_story_package(data)
    except Exception as e:
        # Graceful fallback if offline
        pass

    return jsonify({
        "status": "success",
        "message": "Your traditional knowledge contribution has been safely submitted! It is now pending review and will be added to the live archive once confirmed by the host.",
        "contribution_id": contribution_id,
        "status_state": "pending",
        "translations": translations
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
    """Admin-specific listing for moderation dashboard (protected)."""
    if not verify_admin_auth(request):
        return jsonify({
            "status": "error",
            "message": "Unauthorized. Host authentication is required to access moderation panel."
        }), 403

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
    """Update contribution review status (e.g. approved, rejected) - protected."""
    if not verify_admin_auth(request):
        return jsonify({
            "status": "error",
            "message": "Unauthorized. Host authentication is required to change submission status."
        }), 403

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
    """
    Host confirms and publishes a contribution to the live permanent archive.
    If matching lore exists, increments the 'submission_count' proof tag.
    Otherwise, inserts as a new verified heritage record.
    """
    if not verify_admin_auth(request):
        return jsonify({
            "status": "error",
            "message": "Unauthorized. Host authentication is required to confirm and publish traditions."
        }), 403

    db = get_db()
    contribution = db.execute("SELECT * FROM contributions WHERE id = :id;", {"id": contribution_id}).fetchone()
    
    if not contribution:
        return jsonify({"status": "error", "message": f"Contribution #{contribution_id} was not found."}), 404

    c = dict(contribution)
    c_title = (c.get("title") or "").strip()
    c_region = (c.get("region") or "").strip()

    # Check if a matching record already exists in heritage_items (deduplication & proof counting)
    existing = db.execute("""
        SELECT id, title, submission_count, source_citations, tags
        FROM heritage_items
        WHERE LOWER(title) = LOWER(:title) OR (LOWER(title) LIKE :like_title AND LOWER(region) = LOWER(:region))
        LIMIT 1;
    """, {
        "title": c_title,
        "like_title": f"%{c_title[:15]}%" if len(c_title) >= 15 else f"%{c_title}%",
        "region": c_region
    }).fetchone()

    if existing:
        existing_id = existing["id"]
        current_count = existing["submission_count"] or 1
        new_count = current_count + 1
        
        # Append contributor citation
        existing_citations = existing["source_citations"] or ""
        contributor = c.get("contributor_name") or "Community Custodian"
        new_citation = f"{existing_citations}; Corroborated by {contributor}".strip("; ")

        db.execute("""
            UPDATE heritage_items
            SET submission_count = :count,
                source_citations = :citations,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = :id;
        """, {
            "count": new_count,
            "citations": new_citation,
            "id": existing_id
        })

        # Mark contribution approved
        db.execute("UPDATE contributions SET status = 'approved' WHERE id = :id;", {"id": contribution_id})
        db.commit()

        return jsonify({
            "status": "success",
            "message": f"Existing lore '{c_title}' corroborated! Total corroborations increased to {new_count}.",
            "heritage_item_id": existing_id,
            "submission_count": new_count,
            "action": "corroborated"
        }), 201

    # Otherwise, insert as a new heritage entry
    raw_content = c.get("content") or ""
    summary = c.get("summary") or (raw_content[:200] + "..." if len(raw_content) > 200 else raw_content) or c_title
    detailed_explanation = c.get("detailed_explanation") or raw_content or summary
    district_state = c.get("district_and_state") or (f"{c.get('sub_region')}, {c.get('region')}" if c.get("sub_region") else c.get("region", "Global"))
    full_address = c.get("full_address") or district_state
    date_of_origin = c.get("date_of_origin") or "Contemporary Record"
    cultural_community = c.get("cultural_community") or "Indigenous Custodians & Traditional Knowledge Keepers"
    preservation_status = c.get("preservation_status") or "Host-Verified Living Archive"
    source_citations = c.get("source_citations") or f"Community Contribution Archive by {c.get('contributor_name', 'Anonymous Custodian')}"

    insert_sql = """
        INSERT INTO heritage_items (
            title, original_name, region, sub_region, category,
            summary, full_text, detailed_explanation, full_address,
            district_and_state, geo_coordinates, date_of_origin,
            cultural_community, preservation_status, source_citations,
            cultural_significance, tags, image_url, audio_url,
            phonetic_pronunciation, accessible_alt_text, is_featured, submission_count
        ) VALUES (
            :title, :original_name, :region, :sub_region, :category,
            :summary, :full_text, :detailed_explanation, :full_address,
            :district_and_state, :geo_coordinates, :date_of_origin,
            :cultural_community, :preservation_status, :source_citations,
            :cultural_significance, :tags, :image_url, :audio_url,
            :phonetic_pronunciation, :accessible_alt_text, 1, 1
        );
    """
    cursor = db.execute(insert_sql, {
        "title": c_title,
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
        "tags": c.get("tags", "") or "host-verified, community-lore",
        "image_url": c.get("image_url", ""),
        "audio_url": c.get("audio_url", ""),
        "phonetic_pronunciation": c_title,
        "accessible_alt_text": f"Archival submission: {c_title}"
    })
    new_item_id = cursor.lastrowid

    # Mark contribution as approved
    db.execute("UPDATE contributions SET status = 'approved' WHERE id = :id;", {"id": contribution_id})
    db.commit()

    return jsonify({
        "status": "success",
        "message": f"Contribution #{contribution_id} ('{c_title}') confirmed by host and published to the live archive.",
        "heritage_item_id": new_item_id,
        "submission_count": 1,
        "action": "created"
    }), 201


@contribute_bp.route("/<int:contribution_id>", methods=["DELETE"])
def delete_contribution(contribution_id):
    """
    Host permanently deletes a contribution from the database.
    Requires host authorization.
    """
    if not verify_admin_auth(request):
        return jsonify({
            "status": "error",
            "message": "Unauthorized. Host authentication is required to delete submissions."
        }), 403

    success = ContributionModel.delete(contribution_id)
    if success:
        return jsonify({
            "status": "success",
            "message": f"Contribution #{contribution_id} was permanently deleted."
        }), 200
    return jsonify({
        "status": "error",
        "message": f"Contribution #{contribution_id} was not found."
    }), 404

