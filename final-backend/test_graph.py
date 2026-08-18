"""
Comprehensive Test Suite for Smriti Kosh Graph, Hierarchy & Map Backend.
Tests DAG navigation, universal linking, breadcrumb paths, internal sync, map data, and phase gating.
"""
import unittest
import json
from app import create_app
from config import Config
from database import init_db
from seed_graph import seed_graph_data

class TestGraphHierarchyService(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = create_app(Config)
        cls.client = cls.app.test_client()
        cls.internal_key = Config.INTERNAL_API_KEY

    def setUp(self):
        init_db()
        seed_graph_data(force_recreate=True)

    def test_01_tree_phase_1_filtering(self):
        """Verify Phase 1 tree excludes Phase 2 categories."""
        res = self.client.get("/api/graph/tree?phase=1")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["status"], "success")
        self.assertEqual(data["phase"], 1)
        tree = data["data"]
        self.assertEqual(tree["nodeId"], "ROOT")

        # Collect all nodeIds in tree
        def collect_ids(node):
            ids = [node["nodeId"]]
            for c in node.get("children", []):
                ids.extend(collect_ids(c))
            return ids

        node_ids = collect_ids(tree)
        self.assertIn("IN", node_ids)
        self.assertIn("IN-KA", node_ids)
        self.assertIn("CAT-TRADMED", node_ids)
        self.assertIn("CAT-TRADCULT", node_ids)
        # Phase 2 categories must NOT be present
        self.assertNotIn("CAT-FOLKLORE", node_ids)
        self.assertNotIn("CAT-HISTORY", node_ids)

    def test_02_tree_phase_2_inclusion(self):
        """Verify Phase 2 tree includes Folklore and History categories."""
        res = self.client.get("/api/graph/tree?phase=2")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["phase"], 2)

        def collect_ids(node):
            ids = [node["nodeId"]]
            for c in node.get("children", []):
                ids.extend(collect_ids(c))
            return ids

        node_ids = collect_ids(data["data"])
        self.assertIn("CAT-FOLKLORE", node_ids)
        self.assertIn("CAT-HISTORY", node_ids)

    def test_03_internal_sync_link_success(self):
        """Verify internal link sync connects category to state with API key."""
        payload = {
            "categoryNodeId": "CAT-TRADMED",
            "regionNodeId": "IN-KA"
        }
        res = self.client.post(
            "/internal/graph/link",
            json=payload,
            headers={"X-Internal-API-Key": self.internal_key}
        )
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["status"], "success")

        # Also link to Tamil Nadu to demonstrate multi-parent universal linking
        res2 = self.client.post(
            "/internal/graph/link",
            json={"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-TN"},
            headers={"X-Internal-API-Key": self.internal_key}
        )
        self.assertEqual(res2.status_code, 200)

    def test_04_internal_sync_security(self):
        """Verify internal link endpoint rejects requests without correct API key."""
        payload = {"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KL"}
        # No key
        res1 = self.client.post("/internal/graph/link", json=payload)
        self.assertEqual(res1.status_code, 401)
        # Invalid key
        res2 = self.client.post("/internal/graph/link", json=payload, headers={"X-Internal-API-Key": "wrong_key"})
        self.assertEqual(res2.status_code, 401)

    def test_05_node_detail_with_multiple_parents_and_breadcrumbs(self):
        """Verify node detail shows multi-parent universal links and all breadcrumb paths."""
        # Establish universal links
        self.client.post("/internal/graph/link", json={"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KA"}, headers={"X-Internal-API-Key": self.internal_key})
        self.client.post("/internal/graph/link", json={"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-TN"}, headers={"X-Internal-API-Key": self.internal_key})

        res = self.client.get("/api/graph/node/CAT-TRADMED?phase=1")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        node = data["data"]
        
        # Verify multiple parents (ROOT, IN-KA, IN-TN)
        self.assertIn("ROOT", node["parentIds"])
        self.assertIn("IN-KA", node["parentIds"])
        self.assertIn("IN-TN", node["parentIds"])

        # Verify parents resolved as full objects
        parent_ids_in_objects = [p["nodeId"] for p in data["parents"]]
        self.assertIn("ROOT", parent_ids_in_objects)
        self.assertIn("IN-KA", parent_ids_in_objects)

        # Verify breadcrumb paths from ROOT
        breadcrumb_paths = data["breadcrumbPaths"]
        self.assertGreaterEqual(len(breadcrumb_paths), 3)

        # Formatted string paths for assertion
        path_strings = [
            " > ".join([step["nodeId"] for step in path])
            for path in breadcrumb_paths
        ]
        self.assertIn("ROOT > CAT-TRADMED", path_strings)
        self.assertIn("ROOT > IN > IN-KA > CAT-TRADMED", path_strings)
        self.assertIn("ROOT > IN > IN-TN > CAT-TRADMED", path_strings)

    def test_06_category_links_endpoint(self):
        """Verify category links endpoint lists all linked states and countries."""
        # Establish universal links
        self.client.post("/internal/graph/link", json={"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-KA"}, headers={"X-Internal-API-Key": self.internal_key})
        self.client.post("/internal/graph/link", json={"categoryNodeId": "CAT-TRADMED", "regionNodeId": "IN-TN"}, headers={"X-Internal-API-Key": self.internal_key})

        res = self.client.get("/api/graph/category/CAT-TRADMED/links?phase=1")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["categoryNodeId"], "CAT-TRADMED")
        self.assertGreaterEqual(data["linkedRegionsCount"], 3)
        region_ids = [r["nodeId"] for r in data["linkedRegions"]]
        self.assertIn("ROOT", region_ids)
        self.assertIn("IN-KA", region_ids)
        self.assertIn("IN-TN", region_ids)

    def test_07_map_regions_endpoint(self):
        """Verify map regions returns countries and states with lat/lng coordinates."""
        res = self.client.get("/api/map/regions")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["status"], "success")
        self.assertGreaterEqual(data["count"], 4)

        ka_region = next((r for r in data["data"] if r["nodeId"] == "IN-KA"), None)
        self.assertIsNotNone(ka_region)
        self.assertEqual(ka_region["name"], "Karnataka")
        self.assertAlmostEqual(ka_region["lat"], 15.3173, places=2)
        self.assertAlmostEqual(ka_region["lng"], 75.7139, places=2)
        self.assertIsNotNone(ka_region["boundaryGeoJsonUrl"])

    def test_08_admin_node_crud_and_manual_linking(self):
        """Test admin creation of node, metadata patching, and manual link/unlink."""
        # Create a new state node: Maharashtra (IN-MH)
        create_payload = {
            "nodeId": "IN-MH",
            "type": "state",
            "name": "Maharashtra",
            "phase": 1,
            "metadata": {
                "lat": 19.7515,
                "lng": 75.7139,
                "color": "#9B5DE5",
                "description": "Sahyadri Western Ghats and Maratha history"
            },
            "parentIds": ["IN"]
        }
        res_create = self.client.post("/api/graph/node", json=create_payload)
        self.assertEqual(res_create.status_code, 201)

        # Patch metadata
        patch_payload = {
            "name": "Maharashtra State",
            "metadata": {"icon": "fort"}
        }
        res_patch = self.client.patch("/api/graph/node/IN-MH", json=patch_payload)
        self.assertEqual(res_patch.status_code, 200)
        self.assertEqual(res_patch.get_json()["data"]["name"], "Maharashtra State")

        # Manually link CAT-TRADMED under IN-MH
        res_link = self.client.post("/api/graph/node/CAT-TRADMED/link", json={"parentNodeId": "IN-MH"})
        self.assertEqual(res_link.status_code, 200)

        # Verify link exists
        res_detail = self.client.get("/api/graph/node/CAT-TRADMED")
        self.assertIn("IN-MH", res_detail.get_json()["data"]["parentIds"])

        # Manually unlink
        res_unlink = self.client.post("/api/graph/node/CAT-TRADMED/unlink", json={"parentNodeId": "IN-MH"})
        self.assertEqual(res_unlink.status_code, 200)

        # Verify unlinked
        res_detail2 = self.client.get("/api/graph/node/CAT-TRADMED")
        self.assertNotIn("IN-MH", res_detail2.get_json()["data"]["parentIds"])

    def test_09_phase_gating_direct_node_fetch(self):
        """Verify fetching Phase 2 node in Phase 1 mode returns 404."""
        # In phase 1 mode, CAT-FOLKLORE is gated
        res_gated = self.client.get("/api/graph/node/CAT-FOLKLORE?phase=1")
        self.assertEqual(res_gated.status_code, 404)

        # In phase 2 mode, CAT-FOLKLORE is accessible
        res_open = self.client.get("/api/graph/node/CAT-FOLKLORE?phase=2")
        self.assertEqual(res_open.status_code, 200)
        self.assertEqual(res_open.get_json()["data"]["nodeId"], "CAT-FOLKLORE")

if __name__ == "__main__":
    unittest.main()
