import {json,sameOrigin,limit,player,body,UUID} from '../functions/_lib/community'
import {digest} from '../functions/_lib/notes'
import {auth,session} from './auth'
import {preflight,review,revision} from './moderate'
import {inspect} from '../games/flickvale/build/kit.mjs'
const gameId=/^u[0-9a-f]{16}$/
const fail=(error:string,status=400)=>json({error},status)
const viewer=(r:Request)=>r.headers.get('Cookie')?.match(/(?:^|;\s*)bg_player=([0-9a-f-]{36})(?:;|$)/i)?.[1]||''
export async function creators(request:Request,env:any,ctx:any){
 const db=env.DB,url=new URL(request.url),path=url.pathname,now=Date.now()
 const stmt=(s:string,...v:any[])=>v.length?db.prepare(s).bind(...v):db.prepare(s)
 const rows=async(s:string,...v:any[])=>(await stmt(s,...v).all()).results
 if(request.method==='GET'){
  if(path==='/api/creators/feed'){
   const first=url.searchParams.get('first')||''
   const id=viewer(request)
   const feed=await rows("SELECT id,alias,spec,version,(SELECT coalesce(sum(heart),0) FROM fv_reactions WHERE game=f.id) hearts,(SELECT count(*) FROM fv_posts WHERE game=f.id AND status='public') comments,(SELECT count(*) FROM fv_activity WHERE game=f.id AND taps>0) plays FROM tc_feed f WHERE NOT EXISTS(SELECT 1 FROM tc_blocks b WHERE b.creator=f.owner AND b.player=?) AND NOT EXISTS(SELECT 1 FROM tc_reports r WHERE r.version=f.version AND r.reporter=?) ORDER BY (id=?) DESC,updated DESC LIMIT 48",id,id,gameId.test(first)?first:'')
   return json({games:feed.map((g:any)=>({...g,counts:{hearts:g.hearts,comments:g.comments,plays:g.plays},spec:JSON.parse(g.spec)}))})
  }
  if(path!=='/api/creators/me')return fail('Not found',404)
  const c=await session(db,request)
  if(!c)return json({creator:null})
  const games=await rows("SELECT g.id,g.live,g.locked,v.id version,v.state,v.note,v.spec,v.created,EXISTS(SELECT 1 FROM tc_actions WHERE version=v.id) decided,(SELECT count(*) FROM tc_versions t WHERE t.game=g.id AND t.state='fix') returns,(SELECT count(*) FROM fv_activity a WHERE a.game=g.id AND a.taps>0) plays,(SELECT coalesce(sum(heart),0) FROM fv_reactions r WHERE r.game=g.id) hearts FROM tc_games g JOIN tc_versions v ON v.id=g.latest WHERE g.owner=? ORDER BY v.created DESC LIMIT 100",c.id)
  return json({creator:c.alias,games:games.map((g:any)=>({...g,spec:JSON.parse(g.spec)}))})
 }
 if(request.method!=='POST'||!sameOrigin(request))return fail('Open Turncat to continue.',403)
 let b
 try{b=await body(request)}catch{return fail('Expected a small JSON file.')}
 if(!b||typeof b!=='object')return fail('Invalid request.')
 if(path==='/api/creators/auth'){
  if(!['start','finish','logout'].includes(b.op))return fail('Unknown login action.')
  if(!await limit(request,db,'tcLogin',100))return fail('Too many sign-in attempts. Try later.',429)
  return auth(request,db,b)
 }
 if(path==='/api/creators/safety'){
  if(!gameId.test(b.game)||!UUID.test(b.version)||!['block','unsafe','rights','spam','broken','creator'].includes(b.reason))return fail('Select a game and reason.')
  const game=await stmt('SELECT owner,version FROM tc_feed WHERE id=? AND version=?',b.game,b.version).first()
  if(!game)return fail('This version is no longer available.',404)
  if(!await limit(request,db,'tcReport',50))return fail('Too many requests. Try later.',429)
  const {id,headers}=await player(request,db)
  if(b.reason==='block')await stmt('INSERT OR IGNORE INTO tc_blocks VALUES(?,?)',id,game.owner).run()
  else await db.batch([
   stmt("INSERT OR IGNORE INTO tc_reports VALUES(?,?,?,?,'open')",game.version,id,b.reason,now),
   stmt("UPDATE tc_games SET locked=1 WHERE id=? AND live=? AND (SELECT count(*) FROM tc_reports WHERE version=? AND state='open' AND reason IN ('unsafe','creator','rights'))>=3",b.game,game.version,game.version)
  ])
  return json({ok:true},200,headers)
 }
 const c=await session(db,request)
 if(!c)return fail('Sign in with your Turncat passkey first.',401)
 if(path==='/api/creators/close'){
  if(b.confirm!==true)return fail('Confirm profile deletion first.')
  await db.batch([
   stmt("DELETE FROM tc_auth WHERE purpose='session' AND value=?",c.id),
   stmt("UPDATE tc_versions SET state='removed',updated=? WHERE game IN (SELECT id FROM tc_games WHERE owner=?) AND state IN ('queued','checking','live','appeal')",now,c.id),
   stmt("UPDATE tc_games SET live=NULL,locked=1 WHERE owner=?",c.id),
   stmt("UPDATE tc_creators SET suspended=1,credential=?,public_key='',alias=?,counter=0 WHERE id=?",crypto.randomUUID(),'Deleted '+crypto.randomUUID(),c.id)
  ])
  return json({ok:true},200,{'Set-Cookie':'__Host-turncat=; Secure; HttpOnly; Path=/; SameSite=Strict; Max-Age=0'})
 }
 const existing=typeof b.game==='string'&&gameId.test(b.game)?await stmt('SELECT * FROM tc_games WHERE id=? AND owner=?',b.game,c.id).first():null
 if(b.game&&!existing)return fail('Project not found.',404)
 if(path==='/api/creators/withdraw'&&existing){
  await db.batch([stmt('UPDATE tc_games SET live=NULL WHERE id=?',existing.id),
   stmt("UPDATE tc_versions SET state='withdrawn',note='Withdrawn by creator',updated=? WHERE game=? AND state IN ('live','checking','queued','appeal')",now,existing.id)])
  return json({ok:true})
 }
 if(existing?.locked)return fail('This game is suspended. Contact Bern Games.',403)
 if(path==='/api/creators/appeal'&&existing){
  if(b.confirm!==true)return fail('Please confirm the request.')
  const changed=await stmt("UPDATE tc_versions SET state='appeal',updated=? WHERE id=? AND state='fix' AND NOT EXISTS(SELECT 1 FROM tc_actions a WHERE a.version=tc_versions.id) AND (SELECT count(*) FROM tc_versions WHERE game=? AND state='fix')>=2 AND (SELECT count(*) FROM tc_versions WHERE state='appeal' AND game IN (SELECT id FROM tc_games WHERE owner=?))<3",now,existing.latest,existing.id,c.id).run()
  return changed.meta.changes?json({ok:true}):fail('Revise and retry first. Maximum three active appeals.',409)
 }
 if(path!=='/api/creators/publish')return fail('Not found',404)
 if(b.consent!==revision)return fail('Read and accept the current rules before publishing.')
 const errors=inspect(b.spec)
 if(errors.length)return json({error:errors.join(' '),errors},422)
 if(!await limit(request,db,'tcPublish',60))return fail('Try again next hour.',429)
 const quota=await stmt('SELECT count(*) n FROM tc_versions WHERE created>? AND game IN (SELECT id FROM tc_games WHERE owner=?)',now-3600000,c.id).first()
 if(quota.n>=20)return fail('This profile has reached 20 submissions this hour. Try later.',429)
 const fields=['version','title','hero','levels','mode','world','good','bad','goal','seconds','speed','pattern']
 const spec=JSON.stringify(b.spec,fields),stamp=await digest(spec)
 if(await stmt("SELECT id FROM tc_versions WHERE stamp=? AND state='live' AND game<>?",stamp,existing?.id||'').first())return fail('This exact game is already live. Make it your own before publishing.',409)
 if(!existing&&(await stmt('SELECT count(*) n FROM tc_games WHERE owner=?',c.id).first()).n>=100)return fail('Update an existing project. This creator has 100 projects.',409)
 if(existing){
  const prev=await stmt('SELECT state,stamp FROM tc_versions WHERE id=?',existing.latest).first()
  if(['checking','queued','appeal'].includes(prev.state))return fail('Review is in progress.',409)
  if(prev.stamp===stamp&&['live','fix'].includes(prev.state))return fail('Make a change to this version before you send it again.',409)
 }
 const game=existing?.id||'u'+crypto.randomUUID().replaceAll('-','').slice(0,16),id=crypto.randomUUID()
 try{
  await db.batch([
   ...existing?[]:[stmt('INSERT INTO tc_games(id,owner,updated) VALUES(?,?,?)',game,c.id,now)],
   stmt("INSERT INTO tc_versions(id,game,spec,stamp,state,created,updated,rules) VALUES(?,?,?,?,'queued',?,?,?)",id,game,spec,stamp,now,now,revision),
   stmt('UPDATE tc_games SET latest=? WHERE id=? AND owner=?',id,game,c.id)
  ])
 }catch(e){if(String(e).includes('UNIQUE'))return fail('A version is already being reviewed.',409);throw e}
 ctx.waitUntil(review(env,id))
 return json({game,version:id,state:'queued'},202)
}
