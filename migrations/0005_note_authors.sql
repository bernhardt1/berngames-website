-- Only the authenticated local operator can enroll a device. A public handle
-- identifies a friend, never the credential that proves their identity.
CREATE TABLE IF NOT EXISTS fv_note_owners (
 game TEXT NOT NULL, device TEXT NOT NULL, created INTEGER NOT NULL,
 PRIMARY KEY(game,device)
);
CREATE TABLE IF NOT EXISTS fv_note_editors (
 game TEXT NOT NULL, handle TEXT NOT NULL, sponsor TEXT NOT NULL,
 device TEXT NOT NULL, created INTEGER NOT NULL, PRIMARY KEY(game,handle),
 FOREIGN KEY(game,device) REFERENCES fv_note_owners(game,device) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS fv_sponsors ON fv_note_editors(sponsor,handle);
-- Dropping either friendship ends the grant. Reconnecting must not restore it.
CREATE TRIGGER IF NOT EXISTS fv_revoke_friend AFTER DELETE ON fv_links
WHEN OLD.kind='friend' BEGIN
 DELETE FROM fv_note_editors WHERE
 (sponsor=(SELECT handle FROM fv_people WHERE player=OLD.player) AND handle=(SELECT handle FROM fv_people WHERE player=OLD.other))
 OR (sponsor=(SELECT handle FROM fv_people WHERE player=OLD.other) AND handle=(SELECT handle FROM fv_people WHERE player=OLD.player));
END;
CREATE TABLE IF NOT EXISTS fv_note_authors (
 id TEXT PRIMARY KEY REFERENCES fv_feedback(id) ON DELETE CASCADE,
 handle TEXT, alias TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('owner','designer','player')),
 resolution TEXT NOT NULL DEFAULT 'open' CHECK(resolution IN ('open','done','declined')),
 updated INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS fv_note_roles ON fv_note_authors(role,resolution);
CREATE TRIGGER IF NOT EXISTS fv_order_inbox AFTER INSERT ON fv_note_authors
WHEN NEW.role IN ('owner','designer') BEGIN
 UPDATE fv_feedback SET state='ready',topic='change order',finding=NULL WHERE id=NEW.id;
END;
