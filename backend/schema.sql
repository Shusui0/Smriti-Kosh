-- Smriti Kosh Database Schema: Heritage, Graph & Taxonomy

-- Graph Hierarchy Nodes (Obsidian-Style Universal DAG)
CREATE TABLE IF NOT EXISTS graph_nodes (
    node_id TEXT PRIMARY KEY,
    type TEXT NOT NULL CHECK(type IN ('root', 'country', 'state', 'category')),
    name TEXT NOT NULL,
    phase INTEGER DEFAULT 1,
    metadata TEXT DEFAULT '{}',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Adjacency List Edges (Supports Multi-Parent Universal Linking)
CREATE TABLE IF NOT EXISTS graph_edges (
    parent_id TEXT NOT NULL,
    child_id TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (parent_id, child_id),
    FOREIGN KEY (parent_id) REFERENCES graph_nodes(node_id) ON DELETE CASCADE,
    FOREIGN KEY (child_id) REFERENCES graph_nodes(node_id) ON DELETE CASCADE
);

-- Core Archive Heritage Items
CREATE TABLE IF NOT EXISTS heritage_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    original_name TEXT,
    region TEXT NOT NULL,
    sub_region TEXT,
    category TEXT NOT NULL,
    summary TEXT NOT NULL,
    full_text TEXT NOT NULL,
    instructions_or_remedy TEXT,
    cultural_significance TEXT,
    language_origin TEXT,
    tags TEXT NOT NULL DEFAULT '',
    audio_url TEXT,
    audio_duration_seconds INTEGER DEFAULT 0,
    phonetic_pronunciation TEXT,
    accessible_alt_text TEXT,
    image_url TEXT,
    detailed_explanation TEXT,
    full_address TEXT,
    district_and_state TEXT,
    geo_coordinates TEXT,
    date_of_origin TEXT DEFAULT '(not mentioned)',
    cultural_community TEXT,
    preservation_status TEXT,
    source_citations TEXT,
    is_featured INTEGER DEFAULT 0,
    submission_count INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Community Submissions
CREATE TABLE IF NOT EXISTS contributions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    contributor_name TEXT DEFAULT 'Anonymous Custodian',
    contributor_contact TEXT,
    region TEXT NOT NULL,
    sub_region TEXT,
    category TEXT NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    detailed_explanation TEXT,
    full_address TEXT,
    district_and_state TEXT,
    date_of_origin TEXT DEFAULT '(not mentioned)',
    cultural_community TEXT,
    preservation_status TEXT DEFAULT 'Pending Review',
    source_citations TEXT,
    cultural_significance TEXT,
    tags TEXT DEFAULT '',
    image_url TEXT,
    audio_url TEXT,
    status TEXT DEFAULT 'pending',
    admin_notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Voice Search Interaction Logs
CREATE TABLE IF NOT EXISTS voice_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    spoken_query TEXT NOT NULL,
    detected_intent TEXT,
    detected_region TEXT,
    detected_category TEXT,
    matched_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Database Indexes for Sub-10ms Queries
CREATE INDEX IF NOT EXISTS idx_graph_nodes_type ON graph_nodes(type);
CREATE INDEX IF NOT EXISTS idx_graph_nodes_phase ON graph_nodes(phase);
CREATE INDEX IF NOT EXISTS idx_graph_edges_parent ON graph_edges(parent_id);
CREATE INDEX IF NOT EXISTS idx_graph_edges_child ON graph_edges(child_id);
CREATE INDEX IF NOT EXISTS idx_heritage_region ON heritage_items(region);
CREATE INDEX IF NOT EXISTS idx_heritage_category ON heritage_items(category);
CREATE INDEX IF NOT EXISTS idx_heritage_featured ON heritage_items(is_featured);
