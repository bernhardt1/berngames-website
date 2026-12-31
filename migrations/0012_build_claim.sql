-- Exactly one version per upload, even for concurrent submit requests.
CREATE TABLE tc_publications(build TEXT PRIMARY KEY REFERENCES tc_builds(id), version TEXT UNIQUE NOT NULL REFERENCES tc_versions(id));
