import {noteTeam, saveNote} from '../_lib/turncat'
import {body, json, player, sameOrigin, limit, UUID} from '../_lib/community'
import {identity,actions,socialRead,socialWrite} from '../_lib/social'
import levels from '../../platform/games.json'
import {scrub,digest} from '../_lib/notes'
const games=Object.keys(levels)
const cheers=['That ending!','One more try…','Love this one','I got gold!','Harder levels please','Stuck on the last level','Took me a few tries','A little too fast']
const bad=()=>json({error:'Invalid request'},400)
async function totals(db:any){
 const [counts,usage,posts,marks,shares,retention]=await db.batch([
  db.prepare('SELECT game,sum(heart) hearts,sum(gold) gold,sum(more) more FROM fv_reactions GROUP BY game'),
  db.prepare('SELECT game,count(*) visits,count(*) AS views,count(DISTINCT CASE WHEN taps>0 THEN player END) started,sum(taps>0) plays,sum(taps>0)-count(DISTINCT CASE WHEN taps>0 THEN player END) repeats,sum(seconds) seconds,sum(taps) taps FROM fv_activity WHERE updated>? GROUP BY game').bind(Date.now()-30*86400000),
  db.prepare("SELECT game,count(*) comments FROM fv_posts WHERE status='public' GROUP BY game"),
  db.prepare("SELECT game,sum(saved) saves FROM fv_marks GROUP BY game"),
  db.prepare("SELECT game,count(*) shares FROM fv_shares GROUP BY game"),
  db.prepare(`WITH sessions AS (
    SELECT game,player,min(updated) first_seen,max(updated) last_seen,count(*) n
    FROM fv_activity WHERE taps>0 AND updated>? GROUP BY player,game
   ), per_player AS (
    SELECT *, max(last_seen) OVER (PARTITION BY player) AS latest FROM sessions
   )
   SELECT p.game,sum(p.n>1) returned,
    sum(p.latest>p.first_seen) AS next,
    sum(EXISTS(SELECT 1 FROM fv_clears c WHERE c.game=p.game AND c.player=p.player)) AS clear,
    sum(COALESCE(r.gold,0)) recentGold FROM per_player p LEFT JOIN fv_reactions r USING(player,game) GROUP BY p.game`).bind(Date.now()-30*86400000)])
 return Object.fromEntries(games.filter(game=>game!=='duel').map(game=>[game,Object.assign({hearts:0,views:0,started:0,shares:0,saves:0,gold:0,more:0,visits:0,plays:0,seconds:0,taps:0,comments:0},...[counts,usage,posts,marks,shares,retention].map(s=>s.results.find((x:any)=>x.game===game)))]))
}
// Cache only the anonymous projection. Never put a cookie, score ownership or notes into this response.
async function snapshot(request:Request,db:any){
 const u=new URL(request.url)
 if(u.hostname!=='turncat.com'&&u.hostname!=='berngames.com'&&u.hostname!=='www.berngames.com')return {counts:await totals(db),asOf:Date.now()}
 const key=new Request(u.origin+'/api/flickvale?aggregate=v4')
 const cache=(globalThis as any).caches?.default
 const hit=await cache?.match(key)
 if(hit)return hit.json()
 const data={counts:await totals(db),asOf:Date.now()}
 if(cache)try{await cache.put(key,new Response(JSON.stringify(data),{headers:{'Cache-Control':'public, max-age=15'}}))}catch{}
 return data
}
async function alias(player:string){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Flickvale/nickname/'+player))
 const id=Array.from(new Uint8Array(bytes).slice(0,3),x=>x.toString(16).padStart(2,'0')).join('')
 return ['Ruby','Indigo','Mango','Ivy','Peach','Sunny','Violet','Sky'][parseInt(id[0],16)%8]+' · '+id.slice(1,6).toUpperCase()
}
const apps=new Map([['capacitor://localhost','ios'],['https://localhost','android']])
export async function onRequest({request,env}:{request:Request,env:any}){
 const origin=request.headers.get('Origin')||''
 const app=apps.get(origin)
 if(!app&&request.method==='OPTIONS')return bad()
 if(!app)return route(request,env,'web')
 const headers={'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Headers':'Content-Type, X-BG-Install','Access-Control-Allow-Methods':'POST, GET, OPTIONS','Access-Control-Max-Age':'3600'}
 if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
 const key=request.headers.get('X-BG-Install')||''
 if(!UUID.test(key))return json({error:'Missing app identity'},401,headers)
 const id=await digest('bg/native/'+key)
 const res=await route(request,env,app,id)
 return new Response(res.body,{status:res.status,headers:{...Object.fromEntries(res.headers),...headers}})
}
async function creatorLevels(db:any,id:any){
 if(typeof id!=='string'||!/^u[0-9a-f]{16}$/.test(id))return 0
 return (await db.prepare('SELECT coalesce(levels,1) levels FROM tc_feed WHERE id=?').bind(id).first())?.levels||0
}
async function route(request:Request,env:any,platform:string,install?:string){
 const db=env.DB, params=new URL(request.url).searchParams
 const cookie=install||request.headers.get('Cookie')?.match(/(?:^|;\s*)bg_player=([0-9a-f-]{36})(?:;|$)/i)?.[1]||''
 if(request.method==='GET'){
  if(params.has('queue')){
   const rows=await db.prepare('SELECT id,url,status,report FROM fv_submissions WHERE player=? ORDER BY created DESC LIMIT 10').bind(cookie).all()
   return json({jobs:rows.results})
  }
  const game=params.get('game')
  if(!game)return json(await snapshot(request,db))
  if(!games.includes(game)&&!await creatorLevels(db,game))return bad()
  if(params.has('view'))return socialRead(db,cookie,game,params,alias)
  const [posts,scores,mine]=await db.batch([
   db.prepare("SELECT id,player,message,status FROM fv_posts WHERE game=? AND (status='public' OR (player=? AND status='pending')) ORDER BY created DESC LIMIT 30").bind(game,cookie),
   db.prepare('SELECT player,score FROM fv_reactions WHERE game=? AND score>0 ORDER BY score DESC,updated LIMIT 12').bind(game),
   db.prepare('SELECT score,more,heart FROM fv_reactions WHERE game=? AND player=?').bind(game,cookie)])
  const publish=async({player,...rest}:any)=>({...rest,alias:await alias(player),mine:player===cookie})
  return json({...await snapshot(request,db),posts:await Promise.all(posts.results.map(publish)),scores:await Promise.all(scores.results.map(publish)),own:mine.results[0],cheers})
 }
 if(request.method!=='POST'||(!install&&!sameOrigin(request)))return json({error:'Same origin required'},403)
 let b
 try{b=await body(request)}catch{return bad()}
 if(!b||typeof b!=='object'||typeof b.action!=='string')return bad()
 const {game,action}=b
 const cloud=['sync','link','claim','unlink'].includes(action)
 const levelCount=games.includes(game)?levels[game as keyof typeof levels]:await creatorLevels(db,game)
 if(!cloud&&action!=='submit'&&!levelCount)return bad()
 const max=action==='comment'?20:action==='claim'?12:action==='link'?10:action==='feedback'?20:action==='submit'?5:action==='post'?20:action==='play'?640:240
 if(!cloud&&!actions.includes(action)&&!['noteTeam','noteGrant','submit','post','comment','delete','play','signal','score','feedback','share','clear'].includes(action))return bad()
 if(!await limit(request,db,'fv-'+action,max))return json({error:'Please try again later.'},429)
 const {id,headers}=install?{id:install,headers:{}}:await player(request,db),now=Date.now()
 if(action==='noteTeam'||action==='noteGrant')return noteTeam(db,id,b,headers,alias)
 if(cloud){
  if(!env.PLATFORM)return json({error:'Sync unavailable'},503)
  const result=await env.PLATFORM.progress(id,{action,code:b.code,clears:b.clears})
  return json(result,result.error?400:200,headers)
 }
 if(actions.includes(action))return socialWrite(db,id,b,headers,now)
 const build=typeof b.build==='string'&&/^[a-z0-9-]{1,32}$/i.test(b.build)?b.build:'legacy'
 const validLevel=Number.isInteger(b.level)&&b.level>=1&&b.level<=levelCount
 if(action==='clear'){
  if(!validLevel)return bad()
  await db.prepare('INSERT OR IGNORE INTO fv_clears(player,game,stage,platform,updated) VALUES(?,?,?,?,?)').bind(id,game,b.level,platform,now).run()
  return json({ok:true},200,headers)
 }
 if(action==='feedback'){
  if(!validLevel||typeof b.note!=='string'||b.note.length>8000)return bad()
  if(b.scope!==undefined&&b.scope!=='turncat'&&b.scope!=='game')return bad()
  const note=scrub(b.note)
  if(note.length<4)return bad()
  return saveNote(env,id,await alias(id),headers,game,b.level,platform,build,note,now,b.scope)
 }
 if(action==='share'){
  if(typeof b.event!=='string'||!UUID.test(b.event))return bad()
  await db.prepare('INSERT OR IGNORE INTO fv_shares(id,game,created) VALUES(?,?,?)').bind(b.event,game,now).run()
  return json({ok:true},200,headers)
 }
 if(action==='submit'){
  let u
  try{u=new URL(b.url)}catch{return bad()}
  if(typeof b.url!=='string'||b.url.length>500||u.protocol!=='https:'||u.username||u.password||u.port||!u.hostname.includes('.')||u.search||u.hostname.endsWith('.local')||!/[.][a-z]{2,}$/i.test(u.hostname))return bad()
  await db.prepare("INSERT OR IGNORE INTO fv_submissions(id,player,url,status,created) VALUES(?,?,?,'queued',?)").bind(crypto.randomUUID(),id,u.href,now).run()
  return json({queued:true},200,headers)
 }
 if(action==='play'){
  if(typeof b.visit!=='string'||!UUID.test(b.visit)||![b.taps,b.seconds].every(x=>Number.isInteger(x)&&x>=0&&x<=86400))return bad()
  await db.batch([db.prepare('INSERT INTO fv_activity(player,game,visit,taps,seconds,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(player,game,visit) DO UPDATE SET taps=max(taps,excluded.taps),seconds=max(seconds,excluded.seconds),updated=excluded.updated').bind(id,game,b.visit,b.taps,b.seconds,now),
   db.prepare('INSERT INTO fv_context(player,game,visit,platform,build,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(player,game,visit) DO UPDATE SET updated=excluded.updated').bind(id,game,b.visit,platform,build,now)])
  if(Math.random()<.02)await db.prepare('DELETE FROM fv_activity WHERE updated<?').bind(now-30*86400000).run()
  return json({ok:true},200,headers)
 }
 if(action==='post'||action==='comment'){
  const m=typeof b.message==='string'?b.message.trim():''
  if(!m||m.length>160)return bad()
  if(/https?:|www\.|@\w+\.|[\w.-]+@\w+|\b(?:\d[\s()+.-]*){7,}|(.)\1{14}|[\u0000-\u0008\u202a-\u202e]|(?:^|\s)(?:kill yourself|kys|n[i1]gg[e3]r|f[a4]gg[o0]t)\b/iu.test(m.normalize('NFKC')))return json({error:'Try rephrasing without links, personal details or abuse.'},422,headers)
  // Previous app builds explicitly promise review before publication.
  if(action==='post'&&!cheers.includes(m)){
   await db.prepare("INSERT INTO fv_posts VALUES(?,?,?,?,'pending',?)").bind(crypto.randomUUID(),id,game,m,now).run()
   return json({status:'pending'},200,headers)
  }
  const post=crypto.randomUUID()
  await db.batch([identity(db,id),db.prepare("INSERT INTO fv_posts VALUES(?,?,?,?,'public',?)").bind(post,id,game,m,now)])
  const {handle}=await db.prepare('SELECT handle FROM fv_people WHERE player=?').bind(id).first()
  return json({status:'public',handle,id:post,alias:await alias(id)},200,headers)
 }
 if(action==='delete'){
  if(typeof b.id!=='string'||!UUID.test(b.id))return bad()
  await db.prepare('DELETE FROM fv_posts WHERE id=? AND game=? AND player=?').bind(b.id,game,id).run()
 }else if(action==='score'){
  const ceilings:Record<string,number>={kingdom:5,storm:8,sands:100,helix:30,prism:33,ink:32,thaw:78,gold:12000,drill:700,charge:50000}
  if(!Number.isInteger(b.score)||b.score<0||b.score>(ceilings[game]??10000000))return bad()
  await identity(db,id).run()
  await db.prepare('INSERT INTO fv_reactions(player,game,score,updated) VALUES(?,?,?,?) ON CONFLICT(player,game) DO UPDATE SET score=excluded.score,updated=excluded.updated').bind(id,game,b.score,now).run()
 }else if(action==='signal'){
  if(![b.heart,b.gold,b.more].every(x=>typeof x==='boolean')||(b.more&&!b.gold))return bad()
  if(b.saved!==undefined&&typeof b.saved!=='boolean')return bad()
  const changes=[db.prepare('INSERT INTO fv_reactions(player,game,heart,gold,more,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(player,game) DO UPDATE SET heart=excluded.heart,gold=max(gold,excluded.gold),more=max(more,excluded.more),updated=excluded.updated').bind(id,game,+b.heart,+b.gold,+b.more,now)]
  if(typeof b.saved==='boolean')changes.push(db.prepare('INSERT INTO fv_marks(player,game,saved,updated) VALUES(?,?,?,?) ON CONFLICT(player,game) DO UPDATE SET saved=excluded.saved,updated=excluded.updated').bind(id,game,+b.saved,now))
  await db.batch(changes)
 }else return bad()
 return json({hearts:(await db.prepare("SELECT coalesce(sum(heart),0) AS hearts FROM fv_reactions WHERE game=?").bind(game).first()).hearts},200,headers)
}
