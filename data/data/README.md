# Smriti-Kosh Heritage & Traditional Knowledge Dataset

This directory contains the complete archive dataset, knowledge graphs, and relational data extracted and formatted for training, machine learning, search index pipelines, and offline research.

---

## 📁 Directory Contents

| File | Format | Description |
| :--- | :--- | :--- |
| **`heritage_items.json`** | JSON | All traditional knowledge records, folklore, herbal recipes, and engineering treatises with structured metadata. |
| **`heritage_items.csv`** | CSV | Tabular format containing all heritage records with address space, dates of origin, and citations. |
| **`knowledge_graph_nodes.json`** | JSON | Taxonomy and hierarchy nodes (Obsidian-style universal DAG). |
| **`knowledge_graph_edges.json`** | JSON | Multi-parent adjacency list defining relationships across countries, regions, and categories. |
| **`contributions.json`** | JSON | Community-contributed lore and manuscript proof submissions. |
| **`smriti_kosh.db`** | SQLite | Complete standalone SQLite database file ready for direct querying. |
| **`schema.sql`** | SQL | Database table definitions, indices, and constraints. |
| **`dataset_metadata.json`** | JSON | Summary statistics, category distribution, and field definitions. |

---

## 🏷 Schema & Metadata Fields

Each archive record contains the following enriched attributes:

- **`title`**: Name of the traditional practice, lore, or architectural artifact.
- **`original_name`**: Vernacular name in native script or phonetics (e.g. `तुलसी कषाय`, `ಯಕ್ಷಗಾನ`).
- **`category`**: Canonical classification (`Traditional Medicine`, `Folklore & Oral Tales`, `Traditional Culture`, `Regional History`, `Traditional Cuisine`).
- **`region`**: Primary state or geographic territory.
- **`sub_region`**: Locality, district, or cultural zone.
- **`detailed_explanation`**: In-depth historical, pharmacological, or ritual context.
- **`full_address`**: Structured geographic address space and landmark description.
- **`district_and_state`**: District and State/Province administrative division.
- **`geo_coordinates`**: Latitude/Longitude coordinates for spatial mapping.
- **`date_of_origin`**: Era, century, or historical period of origin (e.g. `c. 1500 BCE (Vedic Period)`).
- **`cultural_community`**: Practicing tribe, artisan guild, or cultural custodians.
- **`preservation_status`**: Living status (e.g. `Living Ancient Knowledge System`, `Endangered`).
- **`source_citations`**: Historical manuscripts, ASI epigraphs, or oral line sources.
- **`instructions_or_remedy`**: Step-by-step preparation or ceremonial protocol.
- **`cultural_significance`**: Dynastic or philosophical importance.
- **`image_url`**: High-resolution photographic proof or manuscript scan URL.
