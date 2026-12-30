-- Only the out-of-band Bern Games operator can insert decisions. Apply one decision atomically.
CREATE TRIGGER tc_review AFTER INSERT ON tc_actions BEGIN
 SELECT CASE WHEN new.action NOT IN ('grant','return','hide','dismiss','suspend') OR
   NOT EXISTS (SELECT 1 FROM tc_versions v JOIN tc_games g ON g.id=v.game JOIN tc_creators c ON c.id=g.owner
     WHERE v.id=new.version AND (
     (new.action IN ('grant','return') AND v.id=g.latest AND v.state='appeal' AND c.suspended=0 AND g.locked=0)
     OR (new.action='hide' AND v.id=g.live)
     OR new.action IN ('dismiss','suspend')))
 THEN RAISE(ABORT,'Invalid or stale decision') END;
 UPDATE tc_versions SET state='older' WHERE new.action='grant' AND state='live' AND game=(SELECT game FROM tc_versions WHERE id=new.version);
 UPDATE tc_versions SET state='live',updated=new.created,note='Appeal approved.' WHERE new.action='grant' AND id=new.version;
 UPDATE tc_games SET live=new.version,updated=new.created WHERE new.action='grant' AND latest=new.version;
 UPDATE tc_versions SET state='fix',updated=new.created,note='Appeal declined. Revise the previous issue before retrying. '||note WHERE new.action='return' AND id=new.version;
 UPDATE tc_games SET locked=1 WHERE new.action='hide' AND live=new.version;
 UPDATE tc_games SET locked=0 WHERE new.action='dismiss' AND live=new.version;
 UPDATE tc_creators SET suspended=1 WHERE new.action='suspend' AND id=(SELECT owner FROM tc_games JOIN tc_versions ON tc_games.id=tc_versions.game WHERE tc_versions.id=new.version);
 UPDATE tc_reports SET state=new.action WHERE new.action IN ('hide','dismiss','suspend') AND version=new.version AND state='open';
END;

