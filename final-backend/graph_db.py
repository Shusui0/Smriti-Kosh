"""
Graph & Hierarchy Database Engine for Smriti Kosh.
Implements Obsidian-style DAG navigation, multi-parent universal category linking,
breadcrumb path resolution, and phase gating.
"""
import json
from database import get_db

class GraphDB:
    @staticmethod
    def _format_node(row, db=None, phase=None):
        """Format a SQLite row into the canonical Node JSON schema."""
        if not row:
            return None
        
        node_id = row["node_id"]
        node_type = row["type"]
        node_phase = row["phase"]
        
        # Parse metadata
        meta_raw = row["metadata"] or "{}"
        if isinstance(meta_raw, str):
            try:
                metadata = json.loads(meta_raw)
            except Exception:
                metadata = {}
        else:
            metadata = meta_raw

        # If DB provided, fetch parentIds and childIds
        parent_ids = []
        child_ids = []
        if db is not None:
            # Parents
            p_rows = db.execute(
                "SELECT parent_id FROM graph_edges WHERE child_id = :node_id ORDER BY parent_id ASC;",
                {"node_id": node_id}
            ).fetchall()
            parent_ids = [r["parent_id"] for r in p_rows]

            # Children (filtered by phase if phase filter supplied and child is category)
            if phase is not None:
                c_rows = db.execute("""
                    SELECT e.child_id
                    FROM graph_edges e
                    JOIN graph_nodes n ON e.child_id = n.node_id
                    WHERE e.parent_id = :node_id
                      AND (n.type != 'category' OR n.phase <= :phase)
                    ORDER BY n.type ASC, n.name ASC;
                """, {"node_id": node_id, "phase": phase}).fetchall()
            else:
                c_rows = db.execute(
                    "SELECT child_id FROM graph_edges WHERE parent_id = :node_id ORDER BY child_id ASC;",
                    {"node_id": node_id}
                ).fetchall()
            child_ids = [r["child_id"] for r in c_rows]

        return {
            "nodeId": node_id,
            "type": node_type,
            "name": row["name"],
            "parentIds": parent_ids,
            "childIds": child_ids,
            "phase": node_phase,
            "metadata": metadata,
            "createdAt": row["created_at"] if "created_at" in row.keys() else None,
            "updatedAt": row["updated_at"] if "updated_at" in row.keys() else None
        }

    @classmethod
    def get_node(cls, node_id, phase=None):
        """Retrieve single node formatted with parentIds and childIds."""
        db = get_db()
        row = db.execute("SELECT * FROM graph_nodes WHERE node_id = :node_id;", {"node_id": node_id}).fetchone()
        if not row:
            return None
        
        # Check phase gating for category node
        if phase is not None and row["type"] == "category" and row["phase"] > phase:
            return None

        return cls._format_node(row, db=db, phase=phase)

    @classmethod
    def get_node_detail(cls, node_id, phase=1):
        """
        Retrieve single node with full objects for parents and children,
        plus all breadcrumbPaths from ROOT to this node.
        """
        db = get_db()
        node = cls.get_node(node_id, phase=phase)
        if not node:
            return None

        # Resolve full parent objects
        parents = []
        for p_id in node["parentIds"]:
            p_node = cls.get_node(p_id, phase=phase)
            if p_node:
                parents.append(p_node)

        # Resolve full children objects
        children = []
        for c_id in node["childIds"]:
            c_node = cls.get_node(c_id, phase=phase)
            if c_node:
                children.append(c_node)

        # Compute all valid breadcrumb paths from ROOT
        breadcrumb_paths = cls.find_all_breadcrumb_paths(node_id, phase=phase)

        return {
            "node": node,
            "parents": parents,
            "children": children,
            "breadcrumbPaths": breadcrumb_paths
        }

    @classmethod
    def find_all_breadcrumb_paths(cls, target_id, phase=1):
        """
        Compute every valid path from ROOT to target_id in the DAG.
        Returns list of path arrays: e.g. [
          [{"nodeId": "ROOT", "name": "Smriti-Kosh"}, {"nodeId": "CAT-TRADMED", ...}],
          [{"nodeId": "ROOT", ...}, {"nodeId": "IN", ...}, {"nodeId": "IN-KA", ...}, {"nodeId": "CAT-TRADMED", ...}]
        ]
        """
        db = get_db()
        all_paths = []

        def dfs_backtrack(current_id, visited, current_path_nodes):
            if current_id in visited:
                return  # Cycle prevention
            
            node_row = db.execute("SELECT * FROM graph_nodes WHERE node_id = :id;", {"id": current_id}).fetchone()
            if not node_row:
                return
            
            # Phase gating check
            if node_row["type"] == "category" and node_row["phase"] > phase:
                return

            node_summary = {
                "nodeId": node_row["node_id"],
                "name": node_row["name"],
                "type": node_row["type"],
                "phase": node_row["phase"]
            }

            extended_path = [node_summary] + current_path_nodes

            if current_id == "ROOT":
                all_paths.append(extended_path)
                return

            p_rows = db.execute("SELECT parent_id FROM graph_edges WHERE child_id = :id;", {"id": current_id}).fetchall()
            for p_row in p_rows:
                p_id = p_row["parent_id"]
                dfs_backtrack(p_id, visited | {current_id}, extended_path)

        dfs_backtrack(target_id, set(), [])
        
        # Sort paths by length (shortest first)
        all_paths.sort(key=len)
        return all_paths

    @classmethod
    def get_tree(cls, root_id="ROOT", phase=1):
        """
        Returns the full nested recursive hierarchy starting at ROOT,
        filtering out any category node where phase > requested phase.
        """
        db = get_db()

        def build_subtree(curr_id, visited_branch):
            if curr_id in visited_branch:
                return None  # Prevent cycle recursion
            
            row = db.execute("SELECT * FROM graph_nodes WHERE node_id = :id;", {"id": curr_id}).fetchone()
            if not row:
                return None
            
            # Filter out category if phase exceeds
            if row["type"] == "category" and row["phase"] > phase:
                return None

            node_dict = cls._format_node(row, db=db, phase=phase)

            # Recurse children
            children_tree = []
            for child_id in node_dict["childIds"]:
                child_subtree = build_subtree(child_id, visited_branch | {curr_id})
                if child_subtree is not None:
                    children_tree.append(child_subtree)

            node_dict["children"] = children_tree
            return node_dict

        return build_subtree(root_id, set())

    @classmethod
    def get_category_links(cls, category_node_id, phase=1):
        """
        Returns all state and country nodes that this category is currently linked under.
        Proves universal linking behavior.
        """
        db = get_db()
        cat_node = cls.get_node(category_node_id, phase=phase)
        if not cat_node or cat_node["type"] != "category":
            return None

        # Fetch parents that are countries or states
        query = """
            SELECT n.*
            FROM graph_nodes n
            JOIN graph_edges e ON n.node_id = e.parent_id
            WHERE e.child_id = :cat_id
            ORDER BY n.type ASC, n.name ASC;
        """
        rows = db.execute(query, {"cat_id": category_node_id}).fetchall()
        linked_parents = [cls._format_node(r, db=db, phase=phase) for r in rows]

        return {
            "category": cat_node,
            "linkedRegionsCount": len(linked_parents),
            "linkedRegions": linked_parents
        }

    @classmethod
    def link_nodes(cls, parent_id, child_id):
        """
        Link a child node under a parent node in the graph.
        Adds parent_id to child's parentIds and child_id to parent's childIds.
        """
        db = get_db()
        parent_row = db.execute("SELECT * FROM graph_nodes WHERE node_id = :id;", {"id": parent_id}).fetchone()
        child_row = db.execute("SELECT * FROM graph_nodes WHERE node_id = :id;", {"id": child_id}).fetchone()

        if not parent_row:
            return False, f"Parent node '{parent_id}' does not exist."
        if not child_row:
            return False, f"Child node '{child_id}' does not exist."

        # Insert edge (ignore if already exists)
        db.execute("""
            INSERT OR IGNORE INTO graph_edges (parent_id, child_id)
            VALUES (:parent_id, :child_id);
        """, {"parent_id": parent_id, "child_id": child_id})
        db.commit()

        updated_parent = cls.get_node(parent_id)
        updated_child = cls.get_node(child_id)
        return True, {"parent": updated_parent, "child": updated_child}

    @classmethod
    def unlink_nodes(cls, parent_id, child_id):
        """Unlink a child node from a parent node."""
        db = get_db()
        db.execute("""
            DELETE FROM graph_edges
            WHERE parent_id = :parent_id AND child_id = :child_id;
        """, {"parent_id": parent_id, "child_id": child_id})
        db.commit()
        return True, "Successfully unlinked nodes."

    @classmethod
    def get_map_regions(cls):
        """
        Returns all country and state nodes with coordinates and GeoJSON metadata
        for frontend map rendering.
        """
        db = get_db()
        query = """
            SELECT * FROM graph_nodes
            WHERE type IN ('country', 'state')
            ORDER BY type ASC, name ASC;
        """
        rows = db.execute(query).fetchall()
        regions = []
        for r in rows:
            formatted = cls._format_node(r, db=db)
            meta = formatted["metadata"]
            regions.append({
                "nodeId": formatted["nodeId"],
                "name": formatted["name"],
                "type": formatted["type"],
                "parentIds": formatted["parentIds"],
                "childIds": formatted["childIds"],
                "lat": meta.get("lat"),
                "lng": meta.get("lng"),
                "boundaryGeoJsonUrl": meta.get("boundaryGeoJsonUrl"),
                "color": meta.get("color"),
                "icon": meta.get("icon"),
                "description": meta.get("description")
            })
        return regions

    @classmethod
    def create_node(cls, node_id, node_type, name, phase=1, metadata=None, parent_ids=None):
        """Create a new node and link to parent IDs."""
        db = get_db()
        if metadata is None:
            metadata = {}
        if parent_ids is None:
            parent_ids = []

        existing = db.execute("SELECT node_id FROM graph_nodes WHERE node_id = :id;", {"id": node_id}).fetchone()
        if existing:
            return False, f"Node with nodeId '{node_id}' already exists."

        db.execute("""
            INSERT INTO graph_nodes (node_id, type, name, phase, metadata)
            VALUES (:node_id, :type, :name, :phase, :metadata);
        """, {
            "node_id": node_id,
            "type": node_type,
            "name": name,
            "phase": phase,
            "metadata": json.dumps(metadata)
        })

        for p_id in parent_ids:
            if db.execute("SELECT node_id FROM graph_nodes WHERE node_id = :id;", {"id": p_id}).fetchone():
                db.execute("INSERT OR IGNORE INTO graph_edges (parent_id, child_id) VALUES (:p, :c);", {"p": p_id, "c": node_id})

        db.commit()
        return True, cls.get_node(node_id)

    @classmethod
    def update_node(cls, node_id, name=None, phase=None, metadata=None):
        """Update node attributes."""
        db = get_db()
        existing = db.execute("SELECT * FROM graph_nodes WHERE node_id = :id;", {"id": node_id}).fetchone()
        if not existing:
            return False, f"Node '{node_id}' does not exist."

        current_meta = json.loads(existing["metadata"] or "{}")
        if metadata is not None:
            current_meta.update(metadata)

        updated_name = name if name is not None else existing["name"]
        updated_phase = phase if phase is not None else existing["phase"]

        db.execute("""
            UPDATE graph_nodes
            SET name = :name, phase = :phase, metadata = :metadata, updated_at = CURRENT_TIMESTAMP
            WHERE node_id = :node_id;
        """, {
            "node_id": node_id,
            "name": updated_name,
            "phase": updated_phase,
            "metadata": json.dumps(current_meta)
        })
        db.commit()
        return True, cls.get_node(node_id)
