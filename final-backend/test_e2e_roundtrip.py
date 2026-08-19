"""
End-to-End Roundtrip Integration Tests.
Tests full pipeline: Submission (pending) -> Host Moderation / Verification -> Live Heritage Archive Indexing.
"""
import unittest
from app import create_app
from config import Config
from database import init_db
from seed_data import seed_database

class TestE2ERoundtrip(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        init_db()
        seed_database(force_recreate=True)
        cls.app = create_app(Config)
        cls.client = cls.app.test_client()

    def test_full_contribution_moderation_archive_roundtrip(self):
        # 1. Submit a community contribution (saves as pending)
        test_payload = {
            "title": "Kalyani Sacred Stepwell Hydraulics",
            "region": "South Asia",
            "sub_region": "Hampi & Vijayanagara, India",
            "category": "Regional History",
            "summary": "Stepped stone reservoir engineering that preserved subterranean rainwater across rocky Deccan plateaus.",
            "content": "Intricate geometric stepped water tanks engineered during the Vijayanagara Empire (14th-16th century CE). Constructed from interlocking dressed chlorite schist stones without mortar, featuring precision overflow aquifers that naturally filtered silt.",
            "cultural_significance": "Crucial community water harvesting architecture ensuring perennial supply during arid droughts.",
            "contributor_name": "Dr. Ananya Bhat",
            "date_of_origin": "c. 1400 CE",
            "tags": "stepwell, kalyani, hampi, hydraulics, vijayanagara"
        }

        submit_res = self.client.post("/api/contribute", json=test_payload)
        self.assertEqual(submit_res.status_code, 201)
        submit_data = submit_res.get_json()
        self.assertEqual(submit_data["status"], "success")
        contribution_id = submit_data["contribution_id"]
        self.assertIsNotNone(contribution_id)
        print(f"\n[E2E Step 1] Contribution #{contribution_id} submitted successfully.")

        # 2. Verify contribution appears in pending moderation list (requires Host Key)
        pending_res = self.client.get("/api/contribute/admin/list?status=pending", headers={"X-Host-Key": "smriti-host-2026"})
        self.assertEqual(pending_res.status_code, 200)
        pending_items = pending_res.get_json()["data"]
        matching_pending = [item for item in pending_items if item["id"] == contribution_id]
        self.assertEqual(len(matching_pending), 1)
        self.assertEqual(matching_pending[0]["title"], test_payload["title"])
        self.assertEqual(matching_pending[0]["status"], "pending")
        print(f"[E2E Step 2] Verified Contribution #{contribution_id} in pending moderation queue.")

        # 3. Publish contribution to main archive (requires Host Key)
        publish_res = self.client.post(f"/api/contribute/{contribution_id}/publish", headers={"X-Host-Key": "smriti-host-2026"})
        self.assertEqual(publish_res.status_code, 201)
        publish_data = publish_res.get_json()
        self.assertEqual(publish_data["status"], "success")
        heritage_id = publish_data["heritage_item_id"]
        self.assertIsNotNone(heritage_id)
        print(f"[E2E Step 3] Contribution #{contribution_id} published to heritage_items as Item #{heritage_id}.")

        # 4. Verify item is in live heritage archive queries
        search_res = self.client.get("/api/heritage?search=Kalyani")
        self.assertEqual(search_res.status_code, 200)
        search_data = search_res.get_json()
        items = search_data["data"]
        matching_archive = [i for i in items if i["id"] == heritage_id or i["title"] == test_payload["title"]]
        self.assertTrue(len(matching_archive) > 0)
        archived_item = matching_archive[0]

        # Verify field integrity
        self.assertEqual(archived_item["title"], test_payload["title"])
        self.assertEqual(archived_item["region"], test_payload["region"])
        self.assertEqual(archived_item["date_of_origin"], test_payload["date_of_origin"])
        print(f"[E2E Step 4] Verified archived item #{heritage_id} retrieval with full field integrity.")

if __name__ == "__main__":
    unittest.main()
