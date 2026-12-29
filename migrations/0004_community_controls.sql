CREATE TABLE IF NOT EXISTS fv_triage (
 id TEXT PRIMARY KEY REFERENCES fv_feedback(id) ON DELETE CASCADE,
 state TEXT NOT NULL CHECK(state IN ('read','unread','archived')), updated INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS fv_people (player TEXT PRIMARY KEY, handle TEXT UNIQUE NOT NULL);
INSERT OR IGNORE INTO fv_people SELECT player,lower(hex(randomblob(16))) FROM (
 SELECT player FROM fv_posts WHERE status='public' UNION SELECT player FROM fv_reactions WHERE score>0
);
CREATE TABLE IF NOT EXISTS fv_applause (
 post TEXT NOT NULL REFERENCES fv_posts(id) ON DELETE CASCADE, player TEXT NOT NULL, PRIMARY KEY(post,player)
);
CREATE TABLE IF NOT EXISTS fv_reports (
 post TEXT NOT NULL REFERENCES fv_posts(id) ON DELETE CASCADE, player TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(post,player)
);
CREATE TABLE IF NOT EXISTS fv_links (
 player TEXT NOT NULL, other TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('friend','block')),
 PRIMARY KEY(player,other)
);
CREATE INDEX IF NOT EXISTS fv_inverse ON fv_links(other,kind);
CREATE TABLE IF NOT EXISTS fv_invites (
 token TEXT PRIMARY KEY, player TEXT NOT NULL, game TEXT NOT NULL, expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS fv_expiry ON fv_invites(expires);
CREATE TABLE IF NOT EXISTS fv_bests (
 player TEXT NOT NULL,game TEXT NOT NULL,mode TEXT NOT NULL,score INTEGER NOT NULL,updated INTEGER NOT NULL,
 PRIMARY KEY(player,game,mode)
);
CREATE INDEX IF NOT EXISTS fv_board ON fv_bests(game,mode,score DESC,updated);
