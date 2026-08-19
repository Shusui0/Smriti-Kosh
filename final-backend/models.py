"""
Data models and repository queries for Smriti Kosh backend.
Provides efficient parameterized SQLite queries with filtering, pagination, and full-text search.
"""
from database import get_db
from category_matcher import canonicalize_category

class HeritageModel:
    @staticmethod
    def get_all(region=None, category=None, search=None, tag=None, is_featured=None, sort_by=None, page=1, limit=12):
        """Retrieve paginated list of heritage items with optional filters."""
        db = get_db()
        conditions = []
        params = {}

        if region and region.strip() and region.lower() != "all":
            conditions.append("LOWER(region) = LOWER(:region)")
            params["region"] = region.strip()

        if category and category.strip() and category.lower() != "all":
            canon_cat = canonicalize_category(category.strip())
            conditions.append("LOWER(category) = LOWER(:category)")
            params["category"] = canon_cat

        if tag and tag.strip():
            conditions.append("LOWER(tags) LIKE :tag")
            params["tag"] = f"%{tag.strip().lower()}%"

        if is_featured is not None:
            conditions.append("is_featured = :is_featured")
            params["is_featured"] = 1 if is_featured in (True, 1, "1", "true") else 0

        if search and search.strip():
            # Match title, summary, full_text, sub_region, or tags
            conditions.append("""(
                LOWER(title) LIKE :search OR
                LOWER(summary) LIKE :search OR
                LOWER(full_text) LIKE :search OR
                LOWER(sub_region) LIKE :search OR
                LOWER(tags) LIKE :search OR
                LOWER(cultural_significance) LIKE :search OR
                LOWER(instructions_or_remedy) LIKE :search
            )""")
            params["search"] = f"%{search.strip().lower()}%"

        where_clause = " WHERE " + " AND ".join(conditions) if conditions else ""

        # Count total matching rows
        count_query = f"SELECT COUNT(*) as total FROM heritage_items{where_clause};"
        cursor = db.execute(count_query, params)
        total = cursor.fetchone()["total"]

        # Fetch paginated rows
        offset = max(0, (page - 1) * limit)
        params["limit"] = limit
        params["offset"] = offset

        order_by_clause = "ORDER BY is_featured DESC, submission_count DESC, id ASC"
        if sort_by == "corroborated" or sort_by == "highest_proof":
            order_by_clause = "ORDER BY submission_count DESC, is_featured DESC, id ASC"
        elif sort_by == "recent":
            order_by_clause = "ORDER BY id DESC"

        data_query = f"""
            SELECT id, title, original_name, region, sub_region, category,
                   summary, full_text, detailed_explanation, full_address,
                   district_and_state, geo_coordinates, date_of_origin,
                   cultural_community, preservation_status, source_citations,
                   instructions_or_remedy, cultural_significance,
                   language_origin, tags, audio_url, audio_duration_seconds,
                   phonetic_pronunciation, accessible_alt_text, image_url,
                   is_featured, submission_count, created_at
            FROM heritage_items
            {where_clause}
            {order_by_clause}
            LIMIT :limit OFFSET :offset;
        """
        rows = db.execute(data_query, params).fetchall()

        items = [dict(row) for row in rows]
        # Format tags as lists
        for item in items:
            item["tags_list"] = [t.strip() for t in (item.get("tags") or "").split(",") if t.strip()]

        total_pages = (total + limit - 1) // limit if limit > 0 else 1

        return {
            "items": items,
            "pagination": {
                "page": page,
                "limit": limit,
                "total_items": total,
                "total_pages": total_pages,
                "has_next": page < total_pages,
                "has_prev": page > 1
            }
        }

    @staticmethod
    def get_by_id(item_id):
        """Retrieve complete details for a single heritage item."""
        db = get_db()
        query = "SELECT * FROM heritage_items WHERE id = :id;"
        row = db.execute(query, {"id": item_id}).fetchone()
        if not row:
            return None
        item = dict(row)
        item["tags_list"] = [t.strip() for t in (item.get("tags") or "").split(",") if t.strip()]
        return item

    @staticmethod
    def get_featured(limit=6):
        """Retrieve list of curated featured items."""
        db = get_db()
        query = """
            SELECT id, title, original_name, region, sub_region, category,
                   summary, full_text, detailed_explanation, full_address,
                   district_and_state, geo_coordinates, date_of_origin,
                   cultural_community, preservation_status, source_citations,
                   image_url, audio_url, audio_duration_seconds,
                   phonetic_pronunciation, accessible_alt_text, is_featured, submission_count
            FROM heritage_items
            WHERE is_featured = 1
            ORDER BY submission_count DESC, id ASC
            LIMIT :limit;
        """
        rows = db.execute(query, {"limit": limit}).fetchall()
        return [dict(row) for row in rows]

    @staticmethod
    def get_random(limit=1):
        """Retrieve random items for discovery."""
        db = get_db()
        query = """
            SELECT * FROM heritage_items
            ORDER BY RANDOM()
            LIMIT :limit;
        """
        rows = db.execute(query, {"limit": limit}).fetchall()
        items = [dict(row) for row in rows]
        for item in items:
            item["tags_list"] = [t.strip() for t in (item.get("tags") or "").split(",") if t.strip()]
        return items

    @staticmethod
    def delete(item_id):
        """Permanently delete a heritage item by ID."""
        db = get_db()
        cursor = db.execute("DELETE FROM heritage_items WHERE id = :id;", {"id": item_id})
        db.commit()
        return cursor.rowcount > 0


class ContributionModel:
    @staticmethod
    def create(data):
        """Create a new community contribution in pending status."""
        db = get_db()
        query = """
            INSERT INTO contributions (
                title, contributor_name, contributor_contact, region,
                sub_region, category, summary, content,
                detailed_explanation, full_address, district_and_state,
                date_of_origin, cultural_community, preservation_status,
                source_citations, cultural_significance, tags, image_url, audio_url, status
            ) VALUES (
                :title, :contributor_name, :contributor_contact, :region,
                :sub_region, :category, :summary, :content,
                :detailed_explanation, :full_address, :district_and_state,
                :date_of_origin, :cultural_community, :preservation_status,
                :source_citations, :cultural_significance, :tags, :image_url, :audio_url, 'pending'
            );
        """
        raw_cat = data.get("category", "Traditional Culture").strip()
        canonical_cat = canonicalize_category(raw_cat, db=db)
        cursor = db.execute(query, {
            "title": data.get("title", "").strip(),
            "contributor_name": data.get("contributor_name", "Anonymous Custodian").strip() or "Anonymous Custodian",
            "contributor_contact": data.get("contributor_contact", "").strip(),
            "region": data.get("region", "Global / Unspecified").strip(),
            "sub_region": data.get("sub_region", "").strip(),
            "category": canonical_cat,
            "summary": data.get("summary", "").strip(),
            "content": data.get("content", "").strip(),
            "detailed_explanation": data.get("detailed_explanation", "").strip() or data.get("content", "").strip(),
            "full_address": data.get("full_address", "").strip(),
            "district_and_state": data.get("district_and_state", "").strip(),
            "date_of_origin": data.get("date_of_origin", "(not mentioned)").strip() or "(not mentioned)",
            "cultural_community": data.get("cultural_community", "").strip(),
            "preservation_status": data.get("preservation_status", "Pending Review").strip() or "Pending Review",
            "source_citations": data.get("source_citations", "").strip(),
            "cultural_significance": data.get("cultural_significance", "").strip(),
            "tags": data.get("tags", "").strip(),
            "image_url": data.get("image_url", "").strip(),
            "audio_url": data.get("audio_url", "").strip()
        })
        db.commit()
        return cursor.lastrowid

    @staticmethod
    def get_all(status=None, page=1, limit=20):
        """Get all contributions with optional status filter."""
        db = get_db()
        conditions = []
        params = {}

        if status:
            conditions.append("status = :status")
            params["status"] = status.strip().lower()

        where_clause = " WHERE " + " AND ".join(conditions) if conditions else ""

        count_cursor = db.execute(f"SELECT COUNT(*) as total FROM contributions{where_clause};", params)
        total = count_cursor.fetchone()["total"]

        offset = max(0, (page - 1) * limit)
        params["limit"] = limit
        params["offset"] = offset

        data_query = f"""
            SELECT * FROM contributions
            {where_clause}
            ORDER BY created_at DESC
            LIMIT :limit OFFSET :offset;
        """
        rows = db.execute(data_query, params).fetchall()
        total_pages = (total + limit - 1) // limit if limit > 0 else 1

        return {
            "items": [dict(r) for r in rows],
            "pagination": {
                "page": page,
                "limit": limit,
                "total_items": total,
                "total_pages": total_pages
            }
        }

    @staticmethod
    def update_status(contribution_id, status, admin_notes=None):
        """Update contribution status (e.g., approved, rejected)."""
        db = get_db()
        query = """
            UPDATE contributions
            SET status = :status, admin_notes = :admin_notes
            WHERE id = :id;
        """
        db.execute(query, {
            "id": contribution_id,
            "status": status.lower(),
            "admin_notes": admin_notes
        })
        db.commit()
        return True

    @staticmethod
    def delete(contribution_id):
        """Permanently delete a contribution by ID."""
        db = get_db()
        cursor = db.execute("DELETE FROM contributions WHERE id = :id;", {"id": contribution_id})
        db.commit()
        return cursor.rowcount > 0


class TaxonomyModel:
    @staticmethod
    def get_regions():
        """Get list of distinct regions with item counts."""
        db = get_db()
        query = """
            SELECT region, COUNT(*) as count
            FROM heritage_items
            GROUP BY region
            ORDER BY count DESC, region ASC;
        """
        rows = db.execute(query).fetchall()
        return [dict(r) for r in rows]

    @staticmethod
    def get_categories():
        """Get list of distinct categories with item counts."""
        db = get_db()
        query = """
            SELECT category, COUNT(*) as count
            FROM heritage_items
            GROUP BY category
            ORDER BY count DESC, category ASC;
        """
        rows = db.execute(query).fetchall()
        return [dict(r) for r in rows]

    @staticmethod
    def get_tags():
        """Get flattened unique tags with occurrence counts."""
        db = get_db()
        rows = db.execute("SELECT tags FROM heritage_items;").fetchall()
        tag_counts = {}
        for row in rows:
            raw_tags = row["tags"] or ""
            for tag in raw_tags.split(","):
                clean = tag.strip().lower()
                if clean:
                    tag_counts[clean] = tag_counts.get(clean, 0) + 1
        
        sorted_tags = sorted(
            [{"tag": tag, "count": count} for tag, count in tag_counts.items()],
            key=lambda x: x["count"],
            reverse=True
        )
        return sorted_tags


class VoiceLogModel:
    @staticmethod
    def log_query(spoken_query, detected_intent=None, detected_region=None, detected_category=None, matched_count=0):
        """Log a spoken or processed voice query for search analytics."""
        db = get_db()
        query = """
            INSERT INTO voice_logs (spoken_query, detected_intent, detected_region, detected_category, matched_count)
            VALUES (:spoken_query, :detected_intent, :detected_region, :detected_category, :matched_count);
        """
        db.execute(query, {
            "spoken_query": spoken_query,
            "detected_intent": detected_intent,
            "detected_region": detected_region,
            "detected_category": detected_category,
            "matched_count": matched_count
        })
        db.commit()


class StatsModel:
    @staticmethod
    def get_overview():
        """Aggregate high-level repository statistics."""
        db = get_db()
        total_items = db.execute("SELECT COUNT(*) as c FROM heritage_items;").fetchone()["c"]
        total_regions = db.execute("SELECT COUNT(DISTINCT region) as c FROM heritage_items;").fetchone()["c"]
        total_categories = db.execute("SELECT COUNT(DISTINCT category) as c FROM heritage_items;").fetchone()["c"]
        total_contributions = db.execute("SELECT COUNT(*) as c FROM contributions;").fetchone()["c"]
        pending_contributions = db.execute("SELECT COUNT(*) as c FROM contributions WHERE status = 'pending';").fetchone()["c"]
        total_audio_seconds = db.execute("SELECT SUM(audio_duration_seconds) as s FROM heritage_items;").fetchone()["s"] or 0
        total_voice_searches = db.execute("SELECT COUNT(*) as c FROM voice_logs;").fetchone()["c"]

        return {
            "total_items": total_items,
            "total_regions": total_regions,
            "total_categories": total_categories,
            "total_contributions": total_contributions,
            "pending_contributions": pending_contributions,
            "total_audio_duration_minutes": round(total_audio_seconds / 60, 1),
            "total_voice_searches": total_voice_searches
        }
