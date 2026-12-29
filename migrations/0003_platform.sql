-- Additive only. Old clients keep writing the original community tables.
CREATE TABLE IF NOT EXISTS fv_marks (
 player TEXT NOT NULL, game TEXT NOT NULL, saved INTEGER NOT NULL CHECK(saved IN (0,1)),
 updated INTEGER NOT NULL, PRIMARY KEY(player,game)
);
CREATE TABLE IF NOT EXISTS fv_shares (
 id TEXT PRIMARY KEY, game TEXT NOT NULL, created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS fv_context (
 visit TEXT NOT NULL, player TEXT NOT NULL, game TEXT NOT NULL,
 platform TEXT NOT NULL, build TEXT NOT NULL, updated INTEGER NOT NULL,
 PRIMARY KEY(player,game,visit)
);
CREATE INDEX IF NOT EXISTS fv_context_time ON fv_context(updated);
CREATE TABLE IF NOT EXISTS fv_clears (
 player TEXT NOT NULL, game TEXT NOT NULL, stage INTEGER NOT NULL, platform TEXT NOT NULL,
 updated INTEGER NOT NULL, PRIMARY KEY(player,game,stage)
);
CREATE INDEX IF NOT EXISTS fv_funnel ON fv_clears(game,stage);
CREATE TABLE IF NOT EXISTS fv_feedback (
 id TEXT PRIMARY KEY, game TEXT NOT NULL, stage INTEGER NOT NULL, platform TEXT NOT NULL, build TEXT NOT NULL,
 note TEXT NOT NULL, created INTEGER NOT NULL, state TEXT NOT NULL DEFAULT 'queued',
 topic TEXT, finding TEXT, fingerprint TEXT NOT NULL UNIQUE
);
CREATE INDEX IF NOT EXISTS fv_inbox ON fv_feedback(state,created);
CREATE TABLE IF NOT EXISTS fv_progress (
 owner TEXT NOT NULL, game TEXT NOT NULL, cleared INTEGER NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(owner,game)
);
CREATE TABLE IF NOT EXISTS fv_link (
 digest TEXT PRIMARY KEY, owner TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS fv_devices (
 player TEXT PRIMARY KEY, owner TEXT NOT NULL, created INTEGER NOT NULL
);
