import {json,UUID} from './community'
export const actions=['applaud','report','invite','join','friend','unfriend','block','unblock','best']
const modes:Record<string,string[]>={helix:['slow','medium','fast','hell'],jelly:['endless'],marsh:['endless'],pagoda:['endless'],vigil:['endless'],charge:['endless']}
const bad=()=>json({error:'Invalid request'},400)
export const identity=(db:any,id:string)=>db.prepare('INSERT OR IGNORE INTO fv_people VALUES(?,lower(hex(randomblob(16))))').bind(id)
const visible="NOT EXISTS (SELECT 1 FROM fv_links l WHERE kind='block' AND ((l.player=? AND l.other=p.player) OR (l.other=? AND l.player=p.player)))"
export async function socialRead(db:any,id:string,game:string,q:URLSearchParams,alias:(p:string)=>Promise<string>){
 const view=q.get('view'), mode=q.get('mode')||'story'
 const rows=async(s:string,...args:any[])=> (await db.prepare(s).bind(...args).all()).results
 const format=async({player,...fields}:any)=>({...fields,mine:player===id,alias:await alias(player)})
 if(view==='friends'){
  const contacts=await rows("SELECT p.player,p.handle,a.kind outgoing,b.kind incoming FROM fv_people p LEFT JOIN fv_links a ON a.player=? AND a.other=p.player LEFT JOIN fv_links b ON b.player=p.player AND b.other=? WHERE (a.kind IS NOT NULL OR b.kind IS NOT NULL) AND coalesce(b.kind,'')!='block' ORDER BY a.kind LIMIT 300",id,id)
  return json({contacts:await Promise.all(contacts.map(format)),alias:id?await alias(id):null})
 }
 if(view==='comments'){
  const before=q.get('before')||'9999999999999', last=q.get('last')||'~'
  if(!/^\d{1,14}$/.test(before)||last!=='~'&&!UUID.test(last))return bad()
  const posts=await rows(`SELECT p.id,p.player,u.handle,p.created,p.message,
    (SELECT count(*) FROM fv_applause WHERE post=p.id) hearts,
    EXISTS(SELECT 1 FROM fv_applause WHERE post=p.id AND player=?) liked
   FROM fv_posts p JOIN fv_people u USING(player) WHERE game=? AND status='public'
   AND (p.created,p.id)<(?,?) AND ${visible}
   AND NOT EXISTS(SELECT 1 FROM fv_reports WHERE post=p.id AND player=?)
   ORDER BY p.created DESC,p.id DESC LIMIT 31`,id,game,+before,last,id,id,id)
  return json({posts:await Promise.all(posts.slice(0,30).map(format)),more:posts.length>30})
 }
 if(view==='profile'){
  const p=await db.prepare(`SELECT p.player,p.handle,a.kind outgoing,b.kind incoming FROM fv_people p LEFT JOIN fv_links a ON a.player=? AND a.other=p.player LEFT JOIN fv_links b ON b.player=p.player AND b.other=? WHERE p.handle=? AND ${visible}`).bind(id,id,q.get('handle'),id,id).first()
  if(!p)return bad()
  const records=await rows('SELECT game,mode,score FROM fv_bests WHERE player=? ORDER BY updated DESC',p.player)
  return json({...await format(p),records})
 }
 if(view!=='scores'||mode!=='story'&&!modes[game]?.includes(mode))return bad()
 const story=mode==='story'
 const base=`FROM ${story?'fv_reactions':'fv_bests'} p JOIN fv_people u USING(player)
 WHERE game=? AND score>0 ${story?'':'AND mode=?'} AND ${visible}
 ${q.get('friends')==='1'?"AND (p.player=? OR EXISTS(SELECT 1 FROM fv_links a JOIN fv_links b ON a.player=b.other AND a.other=b.player WHERE a.kind='friend' AND b.kind='friend' AND a.player=? AND a.other=p.player))":''}`
 const args=[game,...story?[]:[mode],id,id,...q.get('friends')==='1'?[id,id]:[]]
 const scores=await rows('SELECT p.player,handle,score,rank() OVER(ORDER BY score DESC) place '+base+' ORDER BY score DESC,updated,handle LIMIT 50',...args)
 const mine=await db.prepare('SELECT score FROM '+(story?'fv_reactions':'fv_bests')+' WHERE player=? AND game=? '+(story?'':'AND mode=?')).bind(id,game,...story?[]:[mode]).first()
 const best=mine?.score||0
 const {total,place}=await db.prepare('SELECT count(*) total,1+count(CASE WHEN score>? THEN 1 END) place '+base).bind(best,...args).first()
 return json({scores:await Promise.all(scores.map(format)),total,best,place:best?place:null})
}
export async function socialWrite(db:any,id:string,b:any,headers:any,now:number){
 const {game,action,mode,score}=b
 const ok=(v:any={ok:true})=>json(v,200,headers)
 if(action==='best'){
  if(!modes[game]?.includes(mode)||!Number.isSafeInteger(score)||score<0||score>10000000)return bad()
  const cmd=score===0?db.prepare('DELETE FROM fv_bests WHERE player=? AND game=? AND mode=?').bind(id,game,mode):
   db.prepare('INSERT INTO fv_bests VALUES(?,?,?,?,?) ON CONFLICT(player,game,mode) DO UPDATE SET score=excluded.score,updated=excluded.updated WHERE excluded.score>score').bind(id,game,mode,score,now)
  await db.batch([identity(db,id),cmd])
  return ok()
 }
 if(action==='report'||action==='applaud'){
  if(typeof b.id!=='string'||!UUID.test(b.id))return bad()
  if(action==='applaud'&&typeof b.on!=='boolean')return bad()
  const cmd=action==='report'?"INSERT OR IGNORE INTO fv_reports SELECT id,?,? FROM fv_posts WHERE id=? AND game=? AND status='public' AND player<>?":b.on?"INSERT OR IGNORE INTO fv_applause SELECT id,? FROM fv_posts WHERE id=? AND game=? AND status='public'":"DELETE FROM fv_applause WHERE player=? AND post=? AND EXISTS(SELECT 1 FROM fv_posts WHERE id=post AND game=?)"
  await db.prepare(cmd).bind(...(action==='report'?[id,now,b.id,game,id]:[id,b.id,game])).run()
  return ok()
 }
 if(action==='invite'){
  const token=crypto.randomUUID()
  await db.batch([identity(db,id),db.prepare('DELETE FROM fv_invites WHERE expires<=?').bind(now),db.prepare('INSERT INTO fv_invites VALUES(?,?,?,?)').bind(token,id,game,now+7*864e5)])
  return ok({token})
 }
 const join=action==='join'
 if(join?typeof b.token!=='string'||!UUID.test(b.token):typeof b.handle!=='string'||!/^[0-9a-f]{32}$/.test(b.handle))return bad()
 const target=await (join?db.prepare('SELECT player FROM fv_invites WHERE token=? AND game=? AND expires>?').bind(b.token,game,now):db.prepare('SELECT player FROM fv_people WHERE handle=?').bind(b.handle)).first()
 if(!target||target.player===id)return bad()
 const other=target.player
 const insert=(a:string,b:string)=>db.prepare("INSERT OR IGNORE INTO fv_links SELECT ?,?,'friend' WHERE NOT EXISTS(SELECT 1 FROM fv_links WHERE player=? AND other=? AND kind='block')").bind(a,b,b,a)
 const remove=(a:string,b:string)=>db.prepare("DELETE FROM fv_links WHERE player=? AND other=? AND kind='friend'").bind(a,b)
 if(action==='unblock')await db.prepare("DELETE FROM fv_links WHERE player=? AND other=? AND kind='block'").bind(id,other).run()
 else if(action==='block')await db.batch([remove(other,id),db.prepare("INSERT OR REPLACE INTO fv_links VALUES(?,?,'block')").bind(id,other)])
 else if(action==='unfriend')await db.batch([remove(id,other),remove(other,id)])
 else{
  if(await db.prepare('SELECT 1 FROM fv_people p WHERE p.player=? AND NOT '+visible).bind(other,id,id).first())return bad()
  await db.batch([identity(db,id),insert(id,other),...join?[insert(other,id)]:[]])
 }
 return ok()
}
