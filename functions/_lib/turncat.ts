import {json} from './community'
import {identity} from './social'
import {digest} from './notes'

// This reference can be compared in the private Studio. It cannot be
// presented to any public route as proof of access.
const reference=async(id:string)=>(await digest('bg/creator-reference/v1/'+id)).slice(0,24)
const teamRole=`CASE WHEN EXISTS(SELECT 1 FROM fv_note_owners WHERE game=? AND device=?) THEN 'owner'
 WHEN EXISTS(SELECT 1 FROM fv_note_editors e
 JOIN fv_people u ON u.handle=e.sponsor
 JOIN fv_links f ON f.player=u.player AND f.other=p.player AND f.kind='friend'
 JOIN fv_links r ON r.player=p.player AND r.other=u.player AND r.kind='friend'
 WHERE e.game=? AND e.handle=p.handle) THEN 'designer' ELSE 'player' END`
const teamName=`CASE WHEN EXISTS(SELECT 1 FROM fv_note_owners WHERE game=? AND device=?)
 THEN (SELECT label FROM fv_note_owners WHERE game=? AND device=?)
 ELSE (SELECT label FROM fv_note_editors WHERE game=? AND handle=p.handle) END`
export async function noteTeam(db:any,id:string,b:any,headers:any,alias:(id:string)=>Promise<string>){
 const {game,action,handle,grant,label=''}=b,device=await reference(id)
 const owner='EXISTS(SELECT 1 FROM fv_note_owners WHERE game=? AND device=?)'
 const unauthorized=()=>json({error:'Owner and mutual friendship required'},403,headers)
 await identity(db,id).run()
 if(action==='noteGrant'){
  if(typeof grant!=='boolean'||typeof handle!=='string'||!/^[a-f0-9]{32}$/.test(handle))return json({error:'Invalid edit grant'},400,headers)
  if(typeof label!=='string'||!/^[\p{L}\p{M}\p{N} ._·-]{0,36}$/u.test(label))return json({error:'Invalid team label'},400,headers)
  // Check access in the write. Neither a public alias nor a self-asserted
  // role can promote a player. The grant covers one game and one friend.
  const result=grant?await db.prepare(`INSERT OR IGNORE INTO fv_note_editors(game,handle,sponsor,device,created,label)
    SELECT ?,p.handle,me.handle,?,?,? FROM fv_people me JOIN fv_people p ON p.handle=?
    JOIN fv_links a ON a.player=me.player AND a.other=p.player AND a.kind='friend'
    JOIN fv_links z ON z.player=p.player AND z.other=me.player AND z.kind='friend'
    WHERE me.player=? AND p.player!=me.player AND ${owner}`)
   .bind(game,device,Date.now(),label.trim()||null,handle,id,game,device).run()
   :await db.prepare(`DELETE FROM fv_note_editors WHERE game=? AND handle=? AND ${owner}`).bind(game,handle,game,device).run()
  if(!result.meta.changes)return unauthorized()
 }
 const self=await db.prepare(`SELECT p.handle,${teamRole} AS role,${teamName} AS label FROM fv_people p WHERE p.player=?`).bind(game,device,game,game,device,game,device,game,id).first()
 const app=await db.prepare('SELECT 1 AS approved FROM fv_turncat_owners WHERE device=?').bind(device).first()
 const result:any={turncatOwner:!!app,alias:await alias(id),role:self.role,label:self.role==='player'?null:self.label,device,handle:self.handle}
 if(self.role==='owner'){
  const {results}=await db.prepare(`SELECT p.handle,p.player,e.created,e.label FROM fv_people p
   LEFT JOIN fv_note_editors e ON e.handle=p.handle AND e.game=?
   LEFT JOIN fv_links a ON a.player=? AND a.other=p.player AND a.kind='friend'
   LEFT JOIN fv_links z ON z.player=p.player AND z.other=? AND z.kind='friend'
   WHERE (a.player IS NOT NULL AND z.player IS NOT NULL) OR e.created IS NOT NULL
   ORDER BY e.created DESC,p.handle`).bind(game,id,id).all()
  result.people=await Promise.all(results.map(async(p:any)=>({handle:p.handle,alias:await alias(p.player),editor:p.created!=null,label:p.label})))
 }
 return json(result,200,headers)
}
export async function saveNote(env:any,id:string,alias:string,headers:any,game:string,level:number,platform:string,build:string,note:string,now:number,scope:'game'|'turncat'='game'){
 const db=env.DB,device=await reference(id),noteId=crypto.randomUUID()
 const isApp=scope==='turncat'
 const fingerprint=await digest([id,...(isApp?['turncat']:[]),game,level,note.toLowerCase(),Math.floor(now/86400000)].join('/'))
 // One atomic batch. Retrying a note never changes its original author or
 // role, even if a grant was added or removed between attempts.
 const [,saved,,receipt]=await db.batch([
  identity(db,id),
  db.prepare('INSERT OR IGNORE INTO fv_feedback(id,game,stage,platform,build,note,created,fingerprint) VALUES(?,?,?,?,?,?,?,?)')
   .bind(noteId,game,level,platform,build,note,now,fingerprint),
  isApp?db.prepare(`INSERT INTO fv_note_authors(id,handle,alias,role,updated,team_name,scope,app_grant)
    SELECT f.id,p.handle,?,CASE WHEN b.grant_ref IS NULL THEN 'player' ELSE 'owner' END,?,b.label,'turncat',b.grant_ref
    FROM fv_feedback f JOIN fv_people p ON p.player=? LEFT JOIN fv_turncat_owners b ON b.device=? WHERE f.id=?`)
    .bind(alias,now,id,device,noteId):
  db.prepare(`INSERT INTO fv_note_authors(id,handle,alias,role,updated,team_name)
    SELECT f.id,p.handle,?,${teamRole},?,${teamName} FROM fv_feedback f JOIN fv_people p ON p.player=? WHERE f.id=?`)
   .bind(alias,game,device,game,now,game,device,game,device,game,id,noteId),
  db.prepare(`SELECT f.id,a.scope,CASE WHEN perm.authorized=1 THEN a.role ELSE 'player' END role FROM fv_feedback f LEFT JOIN fv_note_authors a USING(id) LEFT JOIN fv_note_permissions perm USING(id) WHERE f.fingerprint=?`).bind(fingerprint)
 ])
 const row=receipt.results[0]
 if(!row)return json({error:'Receipt unavailable'},503,headers)
 if(saved.meta.changes&&!isApp&&row.role==='player')try{await env.NOTES.send({id:noteId})}catch{console.warn('Feedback queued for replay')}
 return json({received:true,ref:row.id.slice(0,8),scope:row.scope||'game',role:row.role||'player',duplicate:!saved.meta.changes},200,headers)
}
