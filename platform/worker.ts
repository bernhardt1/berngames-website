import { sync } from './accounts'
import { WorkerEntrypoint, DurableObject } from 'cloudflare:workers'
import { Hono } from 'hono'
import { ids, signs, start, turn, bot } from './arena.mjs'
import { classify, sweep } from './triage'

// A lobby only holds an unfilled seat. Each match has its own authority.
export class Lobby extends DurableObject {
 allocate(){
  const now=Date.now()
  const queue=this.ctx.storage.kv
  const pending=queue.get<{id:string,until:number}>('next')
  if(pending&&now<pending.until){
   queue.delete('next')
   return pending.id
  }
  const id=crypto.randomUUID()
  queue.put('next',{id,until:now+30000})
  return id
 }
}
export class Match extends DurableObject {
 peers:(WebSocket|null)[]=[null,null]
 picks:(number|null)[]=[null,null]
 state:any
 solo=false
 deadline:any
 idle:any
 async fetch(request:Request){
  const game=new URL(request.url).pathname.split('/').pop()!
  const i=this.peers.indexOf(null)
  if(i<0||this.solo||this.state?.round||!ids.includes(game))return new Response(null,{status:409})
  this.state??=start(game,crypto.getRandomValues(new Uint32Array(1))[0])
  const [client,ws]=Object.values(new WebSocketPair())
  ws.accept();this.peers[i]=ws
  let last=0,count=0
  ws.addEventListener('message',event=>{
   if(this.peers[i]!==ws)return
   if(Date.now()-last>1000){last=Date.now();count=0}
   if(++count>16||typeof event.data!=='string'||event.data.length>120){this.drop(i);return}
   let m
   try{m=JSON.parse(event.data)}catch{return}
   if(this.state.win!==null||this.picks[i]!==null||m?.round!==this.state.round||
      !Number.isInteger(m?.pick)||!signs[game][m.pick])return
   this.picks[i]=m.pick;this.resolve()
  })
  for(const event of ['close','error'])ws.addEventListener(event,()=>{if(this.peers[i]===ws)this.drop(i)})
  this.resolve()
  return new Response(null,{status:101,webSocket:client})
 }
 drop(i:number){
  const ws=this.peers[i];this.peers[i]=null;this.picks[i]=null
  try{ws?.close(1000,'Seat left')}catch{}
  this.solo=true // Never assign a fresh player to an abandoned seat, even at round zero.
  if(this.peers.every(x=>!x)){clearTimeout(this.deadline);clearTimeout(this.idle);return}
  this.resolve()
 }
 resolve(){
  clearTimeout(this.deadline);clearTimeout(this.idle)
  if(this.picks.every(x=>x!==null)){
   turn(this.state,...this.picks)
   this.picks=[null,null]
  }
  this.peers.forEach((ws,i)=>{
   if(ws)try{ws.send(JSON.stringify({s:this.state,seat:i,locked:this.picks[i]!==null,
    ally:this.state.game==='raid'?this.picks[1-i]:null,
    other:this.solo?'Bot':this.peers.includes(null)?'Matching':'Live'}))}catch{}
  })
  const done=this.state.win!==null
  if(!done&&this.picks.some(x=>x!==null)){
   const j=this.picks.indexOf(null)
   this.deadline=setTimeout(()=>{
    if(this.peers[j]){this.drop(j);return}
    this.solo=true;this.picks[j]=bot(this.state,j);this.resolve()
   },this.solo?380:this.peers[j]?22000:3600)
  }
  this.idle=setTimeout(()=>{this.drop(0);this.drop(1)},done?1500:90000)
 }
}
const app=new Hono<{Bindings:any}>()
app.get('/health',c=>c.json({ok:true,protocol:1,stage:c.env.STAGE,games:ids}))
app.get('/v1/match/:game',async c=>{
 const game=c.req.param('game'),origin=c.req.header('origin')||''
 if(!ids.includes(game)||c.req.header('upgrade')?.toLowerCase()!=='websocket')return c.body(null,400)
 if(!['https://turncat.com','https://berngames.com','https://www.berngames.com','capacitor://localhost','https://localhost'].includes(origin)&&
 !(c.env.STAGE==='preview'&&/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$|^https:\/\/[a-z0-9-]+\.berngames-website\.pages\.dev$/.test(origin)))return c.body(null,403)
 if(c.env.JOIN_LIMIT&&!(await c.env.JOIN_LIMIT.limit({key:c.req.header('cf-connecting-ip')||'local'})).success)return c.body(null,429)
 // These simultaneous-turn games share a global pool. Place the simulation near the first seat.
 const lobby=c.env.LOBBY.getByName('v2:'+game)
 for(let n=0;n<3;n++){
  const room=await lobby.allocate()
  const res=await c.env.MATCH.getByName(room).fetch(c.req.raw)
  if(res.status!==409)return res
 }
 return c.body(null,503)
})
export default class Platform extends WorkerEntrypoint<any> {
 fetch(request:Request){return app.fetch(request,this.env,this.ctx)}
 progress(device:string,body:any){return sync(this.env,device,body)}
 async queue(batch:any){
  const env=this.env
  for(const m of batch.messages){
   try{await classify(env,m.body.id);m.ack()}
   catch{
    console.warn('Feedback classification deferred')
    if(m.attempts>=3){
     await env.DB.prepare("UPDATE fv_feedback SET state='review' WHERE id=? AND state='queued'").bind(m.body.id).run();m.ack()
    }else m.retry({delaySeconds:30})
   }
  }
 }
 async scheduled(){await sweep(this.env)}
}
