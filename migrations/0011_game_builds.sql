CREATE TABLE tc_builds (
 id TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES tc_creators(id), stamp TEXT NOT NULL, meta TEXT NOT NULL,
 created INTEGER NOT NULL, ready INTEGER NOT NULL DEFAULT 0, version TEXT UNIQUE REFERENCES tc_versions(id)
);
CREATE INDEX tc_build_owner ON tc_builds(owner,created);
CREATE INDEX tc_build_cleanup ON tc_builds(created) WHERE version IS NULL;
CREATE TABLE tc_parts(build TEXT NOT NULL REFERENCES tc_builds(id) ON DELETE CASCADE, n INTEGER NOT NULL, bytes TEXT NOT NULL, PRIMARY KEY(build,n));
CREATE TABLE tc_previews(ticket TEXT PRIMARY KEY, build TEXT NOT NULL REFERENCES tc_builds(id) ON DELETE CASCADE, expires INTEGER NOT NULL);
CREATE INDEX tc_preview_expiry ON tc_previews(expires);
CREATE INDEX tc_preview_build ON tc_previews(build);
CREATE INDEX tc_save_metrics ON fv_marks(game,saved);
CREATE INDEX tc_share_metrics ON fv_shares(game);
CREATE INDEX tc_play_metrics ON fv_activity(game,updated);
CREATE INDEX tc_maker_profile ON tc_creators(alias);
CREATE INDEX tc_version_count ON tc_versions(created);
