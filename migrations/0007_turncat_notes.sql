-- Only the private Bern Games Studio may pair an installation.
-- This permission never implies game ownership or the power to delegate.
CREATE TABLE fv_turncat_owners (
 device TEXT PRIMARY KEY NOT NULL CHECK(length(device)=24),
 label TEXT NOT NULL, created INTEGER NOT NULL,
 grant_ref TEXT NOT NULL UNIQUE DEFAULT (lower(hex(randomblob(16))))
);
ALTER TABLE fv_note_authors ADD COLUMN scope TEXT NOT NULL DEFAULT 'game' CHECK(scope IN ('game','turncat'));
ALTER TABLE fv_note_authors ADD COLUMN app_grant TEXT;
CREATE INDEX fv_scope_queue ON fv_note_authors(scope,resolution,updated);
-- A platform suggestion bypasses the game classifier and its noise retention rules.
CREATE TRIGGER fv_app_review AFTER INSERT ON fv_note_authors
WHEN NEW.scope='turncat' AND NEW.role='player' BEGIN
 UPDATE fv_feedback SET state='review',topic='Turncat review',finding=NULL WHERE id=NEW.id;
END;
-- A grant has a fresh ID every time. Revocation also removes live authority
-- from pending orders. Past submissions cannot be promoted by re-pairing.
CREATE VIEW fv_note_permissions AS
 SELECT a.id,CASE WHEN a.scope='turncat' THEN
  CASE WHEN a.role='owner' AND EXISTS(SELECT 1 FROM fv_turncat_owners b WHERE b.grant_ref=a.app_grant) THEN 1 ELSE 0 END
  WHEN a.role='owner' THEN 1 WHEN a.role='designer' AND EXISTS(
   SELECT 1 FROM fv_note_editors e WHERE e.game=f.game AND e.handle=a.handle AND e.created<=f.created
  ) THEN 1 ELSE 0 END authorized
 FROM fv_note_authors a JOIN fv_feedback f ON f.id=a.id;
