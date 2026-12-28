import {body, json, player, sameOrigin, limit, UUID} from '../_lib/community'
const games=['charge','storm','drill','kingdom','prism','thaw','helix','gold','sands','ink']
const cheers=['That ending!','One more try…','Love this one','I got gold!','Harder levels please','Stuck on the last level','Took me a few tries','A little too fast']
const bad=()=>json({error:'Invalid request'},400)
async function totals(db:any){
 const [counts,usage,posts]=await db.batch([
  db.prepare('SELECT game,sum(heart) hearts,sum(gold) gold,sum(more) more FROM fv_reactions GROUP BY game'),
  db.prepare('SELECT game,count(*) visits,sum(taps>0) plays,sum(taps>0)-count(DISTINCT CASE WHEN taps>0 THEN player END) repeats,sum(seconds) seconds,sum(taps) taps FROM fv_activity WHERE updated>? GROUP BY game').bind(Date.now()-30*86400000),
  db.prepare("SELECT game,count(*) comments FROM fv_posts WHERE status='public' GROUP BY game")])
 return Object.fromEntries(games.map(game=>[game,Object.assign({hearts:0,gold:0,more:0,visits:0,plays:0,seconds:0,taps:0,comments:0},...[counts,usage,posts].map(s=>s.results.find((x:any)=>x.game===game)))]))
}
async function alias(player:string){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Flickvale/nickname/'+player))
 const id=Array.from(new Uint8Array(bytes).slice(0,3),x=>x.toString(16).padStart(2,'0')).join('')
 return ['Ruby','Indigo','Mango','Ivy','Peach','Sunny','Violet','Sky'][parseInt(id[0],16)%8]+' · '+id.slice(1,6).toUpperCase()
}
export async function onRequest({request,env}:{request:Request,env:any}){
 const db=env.DB, params=new URL(request.url).searchParams
 const cookie=request.headers.get('Cookie')?.match(/(?:^|;\s*)bg_player=([0-9a-f-]{36})(?:;|$)/i)?.[1]||''
 if(request.method==='GET'){
  if(params.has('queue')){
   const rows=await db.prepare('SELECT id,url,status,report FROM fv_submissions WHERE player=? ORDER BY created DESC LIMIT 10').bind(cookie).all()
   return json({jobs:rows.results})
  }
  const game=params.get('game')
  if(!game)return json({counts:await totals(db)})
  if(!games.includes(game))return bad()
  const [posts,scores,mine]=await db.batch([
   db.prepare("SELECT id,player,message,status FROM fv_posts WHERE game=? AND (status='public' OR (player=? AND status='pending')) ORDER BY created DESC LIMIT 30").bind(game,cookie),
   db.prepare('SELECT player,score FROM fv_reactions WHERE game=? AND score>0 ORDER BY score DESC,updated LIMIT 12').bind(game),
   db.prepare('SELECT score,more,heart FROM fv_reactions WHERE game=? AND player=?').bind(game,cookie)])
  const publish=async({player,...rest}:any)=>({...rest,alias:await alias(player),mine:player===cookie})
  return json({counts:await totals(db),posts:await Promise.all(posts.results.map(publish)),scores:await Promise.all(scores.results.map(publish)),own:mine.results[0],cheers})
 }
 if(request.method!=='POST'||!sameOrigin(request))return json({error:'Same origin required'},403)
 let b
 try{b=await body(request)}catch{return bad()}
 if(!b||typeof b!=='object')return bad()
 const {game,action}=b
 if(action!=='submit'&&!games.includes(game))return bad()
 const max=action==='submit'?5:action==='post'?20:action==='play'?640:240
 if(!['submit','post','delete','play','signal','score'].includes(action))return bad()
 if(!await limit(request,db,'fv-'+action,max))return json({error:'Please try again later.'},429)
 const {id,headers}=await player(request,db),now=Date.now()
 if(action==='submit'){
  let u
  try{u=new URL(b.url)}catch{return bad()}
  if(typeof b.url!=='string'||b.url.length>500||u.protocol!=='https:'||u.username||u.password||u.port||!u.hostname.includes('.')||!/[.][a-z]{2,}$/i.test(u.hostname))return bad()
  await db.prepare("INSERT OR IGNORE INTO fv_submissions(id,player,url,status,created) VALUES(?,?,?,'queued',?)").bind(crypto.randomUUID(),id,u.href,now).run()
  return json({queued:true},200,headers)
 }
 if(action==='play'){
  if(typeof b.visit!=='string'||!UUID.test(b.visit)||![b.taps,b.seconds].every(x=>Number.isInteger(x)&&x>=0&&x<=86400))return bad()
  await db.prepare('INSERT INTO fv_activity(player,game,visit,taps,seconds,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(player,game,visit) DO UPDATE SET taps=max(taps,excluded.taps),seconds=max(seconds,excluded.seconds),updated=excluded.updated').bind(id,game,b.visit,b.taps,b.seconds,now).run()
  if(Math.random()<.02)await db.prepare('DELETE FROM fv_activity WHERE updated<?').bind(now-30*86400000).run()
  return json({ok:true},200,headers)
 }
 if(action==='post'){
  const m=typeof b.message==='string'?b.message.trim():''
  if(!m||m.length>160)return bad()
  const status=cheers.includes(m)?'public':'pending'
  await db.prepare('INSERT INTO fv_posts VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),id,game,m,status,now).run()
  return json({status},200,headers)
 }
 if(action==='delete'){
  if(typeof b.id!=='string'||!UUID.test(b.id))return bad()
  await db.prepare('DELETE FROM fv_posts WHERE id=? AND game=? AND player=?').bind(b.id,game,id).run()
 }else if(action==='score'){
  const ceilings:Record<string,number>={kingdom:5,storm:8,sands:100,helix:30,prism:33,ink:32,thaw:78,gold:12000,drill:700,charge:50000}
  if(!Number.isInteger(b.score)||b.score<0||b.score>ceilings[game])return bad()
  await db.prepare('INSERT INTO fv_reactions(player,game,score,updated) VALUES(?,?,?,?) ON CONFLICT(player,game) DO UPDATE SET score=excluded.score,updated=excluded.updated').bind(id,game,b.score,now).run()
 }else if(action==='signal'){
  if(![b.heart,b.gold,b.more].every(x=>typeof x==='boolean')||(b.more&&!b.gold))return bad()
  await db.prepare('INSERT INTO fv_reactions(player,game,heart,gold,more,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(player,game) DO UPDATE SET heart=excluded.heart,gold=max(gold,excluded.gold),more=max(more,excluded.more),updated=excluded.updated').bind(id,game,+b.heart,+b.gold,+b.more,now).run()
 }else return bad()
 return json({counts:await totals(db)},200,headers)
}
