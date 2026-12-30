-- Labels are set only by the operator or the specific game's owner.
ALTER TABLE fv_note_owners ADD COLUMN label TEXT;
ALTER TABLE fv_note_editors ADD COLUMN label TEXT;
ALTER TABLE fv_note_authors ADD COLUMN team_name TEXT;
