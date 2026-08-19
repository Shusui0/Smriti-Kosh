"""
Automated unit and integration test suite for Smriti Kosh Flask Backend.
"""
import unittest
import json
from app import create_app
from config import Config
from database import init_db
from seed_data import seed_database

class TestBackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        seed_database(force_recreate=True)
        cls.app = create_app(Config)
        cls.client = cls.app.test_client()

    def test_health_endpoint(self):
        res = self.client.get("/api/health")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["status"], "healthy")

    def test_list_heritage(self):
        res = self.client.get("/api/heritage")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["status"], "success")
        self.assertGreater(len(data["data"]), 0)

    def test_filter_by_region(self):
        res = self.client.get("/api/heritage?region=South%20Asia")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        for item in data["data"]:
            self.assertEqual(item["region"], "South Asia")

    def test_filter_by_category(self):
        res = self.client.get("/api/heritage?category=Traditional%20Medicine")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        for item in data["data"]:
            self.assertEqual(item["category"], "Traditional Medicine")

    def test_search_heritage(self):
        res = self.client.get("/api/heritage?search=Tulsi")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertGreater(len(data["data"]), 0)
        self.assertIn("Tulsi", data["data"][0]["title"])

    def test_get_detail(self):
        res = self.client.get("/api/heritage/1")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertEqual(data["data"]["id"], 1)

    def test_get_featured(self):
        res = self.client.get("/api/heritage/featured")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertGreater(len(data["data"]), 0)

    def test_get_random(self):
        res = self.client.get("/api/heritage/random")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertIn("title", data["data"])

    def test_contribute_flow(self):
        payload = {
            "title": "Kashmiri Kahwa Saffron & Cardamom Brew",
            "region": "South Asia",
            "sub_region": "Kashmir Valley, India",
            "category": "Traditional Medicine",
            "content": "Traditional green tea slow-brewed with crushed saffron strands, cinnamon bark, cardamom pods, and slivered almonds.",
            "cultural_significance": "A symbol of Kashmiri hospitality served in copper samovars during bitter winters.",
            "tags": "kashmir, kahwa, saffron, tea, hospitality",
            "contributor_name": "Farooq Lone"
        }
        res = self.client.post("/api/contribute", json=payload)
        self.assertEqual(res.status_code, 201)
        data = res.get_json()
        self.assertEqual(data["status"], "success")
        contribution_id = data["contribution_id"]

        # Verify listed in pending
        res_list = self.client.get("/api/contribute?status=pending")
        self.assertEqual(res_list.status_code, 200)
        c_items = res_list.get_json()["data"]
        self.assertTrue(any(c["id"] == contribution_id for c in c_items))

        # Test publishing contribution to archive with host authentication
        res_pub = self.client.post(f"/api/contribute/{contribution_id}/publish", headers={"X-Host-Key": "smriti-host-2026"})
        self.assertEqual(res_pub.status_code, 201)
        new_item_id = res_pub.get_json()["heritage_item_id"]

        # Verify item now retrievable in heritage archive
        res_item = self.client.get(f"/api/heritage/{new_item_id}")
        self.assertEqual(res_item.status_code, 200)
        self.assertIn("Kahwa", res_item.get_json()["data"]["title"])

    def test_voice_process_query(self):
        payload = {"query": "Find holy basil tea in South Asia"}
        res = self.client.post("/api/voice/process-query", json=payload)
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertIn("items", data)
        self.assertEqual(data["parsed_intent"]["detected_region"], "South Asia")

    def test_voice_narration_script(self):
        res = self.client.get("/api/voice/narrate/1")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()
        self.assertIn("narration_script", data)
        self.assertIn("phonetic_pronunciation", data)

    def test_taxonomy_endpoints(self):
        res_reg = self.client.get("/api/taxonomy/regions")
        self.assertEqual(res_reg.status_code, 200)
        self.assertGreater(len(res_reg.get_json()["data"]), 0)

        res_cat = self.client.get("/api/taxonomy/categories")
        self.assertEqual(res_cat.status_code, 200)
        self.assertGreater(len(res_cat.get_json()["data"]), 0)

        res_tags = self.client.get("/api/taxonomy/tags")
        self.assertEqual(res_tags.status_code, 200)
        self.assertGreater(len(res_tags.get_json()["data"]), 0)

    def test_stats_endpoint(self):
        res = self.client.get("/api/stats")
        self.assertEqual(res.status_code, 200)
        data = res.get_json()["data"]
        self.assertGreater(data["total_items"], 0)
        self.assertGreater(data["total_regions"], 0)

if __name__ == "__main__":
    unittest.main()
