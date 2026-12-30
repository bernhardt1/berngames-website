-- The publishing identity is independent of anonymous play and Bern Games admin grants.
CREATE TABLE tc_auth (key TEXT PRIMARY KEY, purpose TEXT NOT NULL, value TEXT NOT NULL, expires INTEGER NOT NULL);
CREATE INDEX tc_expire ON tc_auth(expires);
CREATE TABLE tc_creators(id TEXT PRIMARY KEY, alias TEXT UNIQUE NOT NULL, credential TEXT UNIQUE NOT NULL,
 public_key TEXT NOT NULL, counter INTEGER NOT NULL, joined INTEGER NOT NULL, suspended INTEGER NOT NULL DEFAULT 0);
CREATE TABLE tc_games(id TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES tc_creators(id), live TEXT, latest TEXT,
 locked INTEGER NOT NULL DEFAULT 0, updated INTEGER NOT NULL);
CREATE INDEX tc_owner ON tc_games(owner,updated);
CREATE TABLE tc_versions(id TEXT PRIMARY KEY, game TEXT NOT NULL REFERENCES tc_games(id), spec TEXT NOT NULL, stamp TEXT NOT NULL,
 state TEXT NOT NULL CHECK(state IN ('queued','checking','fix','error','appeal','live','older','withdrawn','removed')),
 note TEXT NOT NULL DEFAULT '', attempts INTEGER NOT NULL DEFAULT 0, created INTEGER NOT NULL, updated INTEGER NOT NULL,
 rules TEXT NOT NULL, verdict TEXT);
CREATE UNIQUE INDEX tc_pending ON tc_versions(game) WHERE state IN ('queued','checking','appeal');
CREATE INDEX tc_jobs ON tc_versions(state,updated);
CREATE INDEX tc_history ON tc_versions(game,created);
CREATE INDEX tc_dedupe ON tc_versions(stamp,state);
CREATE TABLE tc_reports(version TEXT NOT NULL, reporter TEXT NOT NULL, reason TEXT NOT NULL, created INTEGER NOT NULL,
 state TEXT NOT NULL DEFAULT 'open', PRIMARY KEY(version,reporter));
CREATE INDEX tc_report_state ON tc_reports(state,created);
CREATE TABLE tc_blocks(player TEXT NOT NULL,creator TEXT NOT NULL,PRIMARY KEY(player,creator));
CREATE TABLE tc_actions(id INTEGER PRIMARY KEY,version TEXT NOT NULL,action TEXT NOT NULL,created INTEGER NOT NULL);
CREATE VIEW tc_feed AS
 SELECT g.id,g.owner,g.updated,c.alias,v.spec,v.id version,json_array_length(v.spec,'$.levels') levels
 FROM tc_games g JOIN tc_versions v ON g.live=v.id JOIN tc_creators c ON g.owner=c.id
 WHERE v.state='live' AND c.suspended=0 AND g.locked=0;

