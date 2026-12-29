import { drizzle } from 'drizzle-orm/neon-http'
import { sql } from 'drizzle-orm'
import games from './games.json'

import {digest} from '../functions/_lib/notes'
const connect=(env:any)=>drizzle(env.DATABASE_URL)
export async function sync(env:any, device:string, input:any){
 const db=connect(env), hash=await digest('bg/device/v1/'+device)
 const run=async(q:any)=>(await db.execute(q)).rows
 if(input.action==='unlink'){
  await run(sql`delete from devices where digest=${hash}`)
  return {unlinked:true}
 }
 if(input.action==='claim'){
  if(!/^[a-f0-9]{12}$/.test(input.code))return {error:'Invalid link'}
  const code=await digest(input.code)
  const linked=await run(sql`with valid as (delete from link_codes where digest=${code} and expires>now() returning account)
   insert into devices(digest,account) select ${hash},account from valid
   on conflict(digest) do update set account=excluded.account returning account`)
  if(!linked.length)return {error:'Expired or invalid link'}
 }
 let [deviceRow]=await run(sql`select account from devices where digest=${hash}`)
 if(!deviceRow){
  const [created]=await run(sql`with fresh as (insert into accounts default values returning id)
   insert into devices(digest,account) select ${hash},id from fresh on conflict(digest)
   do update set digest=excluded.digest returning account`)
  deviceRow=created
 }
 const account=deviceRow.account as string
 if(input.action==='link'){
  const code=crypto.randomUUID().replaceAll('-','').slice(0,12)
  await run(sql`with old as (delete from link_codes where account=${account} or expires<now())
   insert into link_codes values(${await digest(code)},${account},now()+interval '5 minutes')`)
  return {code}
 }
 const levels=Object.entries(games).flatMap(([game,n])=>{
  const v=input.clears?.[game]
  return Number.isInteger(v)&&v>0&&v<=n?[sql`(${account},${game},${v})`]:[]
 })
 if(levels.length)await run(sql`insert into saves(account,game,cleared) values ${sql.join(levels,sql`,`)}
  on conflict(account,game) do update set cleared=excluded.cleared,updated=now() where saves.cleared<excluded.cleared`)
 const rows=await run(sql`select game,cleared from saves where account=${account}`)
 return {clears:Object.fromEntries(rows.map(x=>[x.game,x.cleared]))}
}
export async function finding(env:any,id:string,topic:string,summary:string){
 const row=await env.DB.prepare('SELECT game,stage,platform,build FROM fv_feedback WHERE id=?').bind(id).first()
 if(!row)return
 await connect(env).execute(sql`insert into findings(id,game,level,platform,build,category,summary)
  values(${id},${row.game},${row.stage},${row.platform},${row.build},${topic},${summary}) on conflict do nothing`)
}
export async function rollup(env:any){
 const db=connect(env)
 await db.execute(sql`delete from findings where created < now()-interval '30 days'`)
 await db.execute(sql`delete from link_codes where expires<now()`)
 const data=await env.DB.prepare("SELECT date(a.updated/1000,'unixepoch') as day,a.game,coalesce(c.platform,'web') platform,count(*) viewers,sum(a.taps>0) plays,sum(a.seconds) seconds FROM fv_activity a LEFT JOIN fv_context c USING(player,game,visit) WHERE a.updated>? GROUP BY 1,2,3").bind(Date.now()-2*86400000).all()
 const rows=data.results.filter((x:any)=>Object.hasOwn(games,x.game)).map((r:any)=>sql`(${r.day},${r.game},${r.platform},${r.plays},${r.seconds},${r.viewers})`)
 if(rows.length)await db.execute(sql`insert into platform_daily(day,game,platform,plays,seconds,viewers) values ${sql.join(rows,sql`,`)}
  on conflict(day,game,platform) do update set plays=excluded.plays,seconds=excluded.seconds,viewers=excluded.viewers`)
}
