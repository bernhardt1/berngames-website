-- Browser identities already live in players. Never expose them through the API.
CREATE TABLE IF NOT EXISTS fv_activity (
  player TEXT NOT NULL, game TEXT NOT NULL, visit TEXT NOT NULL,
  taps INTEGER NOT NULL, seconds INTEGER NOT NULL, updated INTEGER NOT NULL,
  PRIMARY KEY(player,game,visit)
);
CREATE INDEX IF NOT EXISTS fv_time ON fv_activity(updated);
CREATE TABLE IF NOT EXISTS fv_reactions (
  player TEXT NOT NULL, game TEXT NOT NULL, heart INTEGER DEFAULT 0, gold INTEGER DEFAULT 0,
  more INTEGER DEFAULT 0, score INTEGER DEFAULT 0, updated INTEGER NOT NULL, PRIMARY KEY(player,game)
);
CREATE INDEX IF NOT EXISTS fv_scores ON fv_reactions(game,score DESC);
CREATE TABLE IF NOT EXISTS fv_posts (
  id TEXT PRIMARY KEY, player TEXT NOT NULL, game TEXT NOT NULL, message TEXT NOT NULL,
  status TEXT NOT NULL, created INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS fv_stream ON fv_posts(game,status,created DESC);
CREATE TABLE IF NOT EXISTS fv_submissions (
  id TEXT PRIMARY KEY, player TEXT NOT NULL, url TEXT NOT NULL, status TEXT NOT NULL,
  report TEXT, created INTEGER NOT NULL, UNIQUE(player,url)
);
CREATE INDEX IF NOT EXISTS fv_queue ON fv_submissions(status,created);
