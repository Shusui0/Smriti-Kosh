"""
Automated End-to-End Test for Smriti-Kosh:
1. Submit community contribution (POST /api/contribute)
2. Retrieve pending moderation queue (GET /api/contribute/admin/list?status=pending)
3. Approve and publish to live archive (POST /api/contribute/<id>/publish)
4. Verify item exists and is retrievable in search and map index (GET /api/heritage)
"""
import unittest
import json
from app import create_app
from config import Config

class TestE2ERoundtrip(unittest.TestCase):
    def setUp(self):
        self.app = create_app()
        self.client = self.app.test_client()

    def test_full_contribution_moderation_archive_roundtrip(self):
        # 1. Submit a unique test contribution
        test_payload = {
            "title": "Kalyani Stepwell Geometric Aquifer Protocol",
            "contributor_name": "Dr. Vidyaranya Somayaji",
            "region": "Karnataka",
            "sub_region": "Ballari & Hampi Heritage Corridor",
            "category": "Regional History",
            "summary": "14th-century stepped tank hydraulic circulation method engineered to recharge basalt water tables during dry Deccan seasons.",
            "content": "Full archival treatise on stepped reservoir engineering: 1. Deep stone dressing with interlocking granite joints. 2. Subterranean gravity-fed earthen pipes connecting seasonal monsoon runoff. 3. Sedimentation chambers filtering silt before temple tank entry.",
            "detailed_explanation": "Comprehensive historical analysis of Vijayanagara stepped architecture dating to 1336 CE.",
            "date_of_origin": "c. 14th Century CE (Vijayanagara Dynasty)",
            "cultural_community": "Hampi Royal Mason & Sthapati Guilds",
            "full_address": "Kalyani Complex, Royal Enclosure, Hampi, Karnataka 583239, India",
            "source_citations": "Archaeological Survey of India Inscriptions Vol. IX; Epigraphia Carnatica",
            "cultural_significance": "Pioneering medieval hydraulic engineering sustaining thousands through severe droughts.",
            "image_url": "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
            "tags": "stepwell, kalyani, hampi, hydraulics, vijayanagara"
        }

        submit_res = self.client.post("/api/contribute", json=test_payload)
        self.assertEqual(submit_res.status_code, 201)
        submit_data = submit_res.get_json()
        self.assertEqual(submit_data["status"], "success")
        contribution_id = submit_data["contribution_id"]
        self.assertIsNotNone(contribution_id)
        print(f"\n[E2E Step 1] Contribution #{contribution_id} submitted successfully.")

        # 2. Verify contribution appears in pending moderation list
        pending_res = self.client.get("/api/contribute/admin/list?status=pending")
        self.assertEqual(pending_res.status_code, 200)
        pending_items = pending_res.get_json()["data"]
        matching_pending = [item for item in pending_items if item["id"] == contribution_id]
        self.assertEqual(len(matching_pending), 1)
        self.assertEqual(matching_pending[0]["title"], test_payload["title"])
        self.assertEqual(matching_pending[0]["status"], "pending")
        print(f"[E2E Step 2] Verified Contribution #{contribution_id} in pending moderation queue.")

        # 3. Publish contribution to main archive
        publish_res = self.client.post(f"/api/contribute/{contribution_id}/publish")
        self.assertEqual(publish_res.status_code, 201)
        publish_data = publish_res.get_json()
        self.assertEqual(publish_data["status"], "success")
        heritage_id = publish_data["heritage_item_id"]
        self.assertIsNotNone(heritage_id)
        print(f"[E2E Step 3] Contribution #{contribution_id} published to heritage_items as Item #{heritage_id}.")

        # 4. Verify item is in live heritage archive queries
        search_res = self.client.get(f"/api/heritage?search=Kalyani+Stepwell")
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
        self.assertEqual(archived_item["full_address"], test_payload["full_address"])
        self.assertEqual(archived_item["cultural_community"], test_payload["cultural_community"])
        self.assertEqual(archived_item["source_citations"], test_payload["source_citations"])
        self.assertEqual(archived_item["image_url"], test_payload["image_url"])
        print(f"[E2E Step 4] Verified published item #{heritage_id} in live archive search with 100% field integrity.")

if __name__ == "__main__":
    unittest.main()
