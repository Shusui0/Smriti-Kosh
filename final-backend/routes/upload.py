"""
File Upload API route for Smriti Kosh.
Handles multipart file uploads for images, audio recordings, and field manuscripts.
"""
import os
import uuid
from flask import Blueprint, request, jsonify, current_app
from werkzeug.utils import secure_filename
from config import Config

upload_bp = Blueprint("upload", __name__, url_prefix="/api/upload")

ALLOWED_EXTENSIONS = {
    # Images
    "png", "jpg", "jpeg", "webp", "gif", "svg",
    # Audio
    "mp3", "wav", "ogg", "m4a", "webm", "aac",
    # Manuscripts & Documents
    "pdf", "txt"
}

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@upload_bp.route("", methods=["POST"])
def upload_file():
    """Upload a file (image, audio, scan). Returns accessible URL."""
    if "file" not in request.files:
        return jsonify({"status": "error", "message": "No file part in the request."}), 400

    file = request.files["file"]
    if file.filename == "":
        return jsonify({"status": "error", "message": "No selected file."}), 400

    if file and allowed_file(file.filename):
        os.makedirs(Config.UPLOAD_FOLDER, exist_ok=True)
        raw_name = secure_filename(file.filename)
        ext = raw_name.rsplit(".", 1)[1].lower() if "." in raw_name else "bin"
        unique_name = f"{uuid.uuid4().hex[:12]}_{raw_name}"
        save_path = os.path.join(Config.UPLOAD_FOLDER, unique_name)
        file.save(save_path)

        # Build accessible file URL
        file_url = f"/uploads/{unique_name}"
        return jsonify({
            "status": "success",
            "message": "File uploaded successfully.",
            "file_url": file_url,
            "filename": unique_name,
            "original_name": raw_name,
            "file_type": ext
        }), 201

    return jsonify({
        "status": "error",
        "message": f"File type not permitted. Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}"
    }), 400
