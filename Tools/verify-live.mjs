import assert from 'node:assert/strict'
import WebSocket from 'ws'
const host=process.argv[2]||'berngames-play-preview.berngameshq.workers.dev'
const origin=process.env.TURNCAT?'https://turncat.com':'https://berngames.com'
const health=await (await fetch('https://'+host+'/health')).json()
assert.equal(health.protocol,1)
const sleep=t=>new Promise(r=>setTimeout(r,t))
function join(game){
 const ws=new WebSocket('wss://'+host+'/v1/match/'+game,{origin})
 ws.on('message',d=>{ws.state=JSON.parse(d)})
 ws.on('error',err=>ws.failure=err)
 ws.wait=async check=>{
  for(let i=0;i<220;i++){
   if(ws.failure)throw ws.failure
   if(ws.state&&check(ws.state))return ws.state
   await sleep(40)
  }
  throw Error('Timed out '+game+' '+ws.state?.other+' '+ws.state?.s.round)
 }
 ws.pick=(round,pick)=>ws.send(JSON.stringify({round,pick}))
 return ws
}
for(const g of health.games){
 if(health.stage==='preview'){
  const gone=join(g);await gone.wait(x=>x.other==='Matching');gone.close();await sleep(400)
 }
 const a=join(g)
 await a.wait(x=>x.other==='Matching')
 const b=join(g)
 try{
  const [s,t]=await Promise.all([a.wait(x=>x.other==='Live'),b.wait(x=>x.other==='Live')])
  assert.notEqual(s.seat,t.seat);assert.deepEqual(s.s,t.s)
  a.pick(2,1);a.pick(0,47);a.pick(0,0);a.pick(0,1)
  await a.wait(x=>x.locked)
  await sleep(170)
  assert.equal(b.state.s.round,0);assert.equal(b.state.ally,g==='raid'?0:null)
  b.pick(0,1)
  const [v,w]=await Promise.all([a.wait(x=>x.s.round===1),b.wait(x=>x.s.round===1)])
  assert.deepEqual(v.s,w.s);assert.equal(v.s.log[s.seat],0)
  b.close();await a.wait(x=>x.other==='Bot')
  a.pick(1,0);await a.wait(x=>x.s.round===2)
  console.log(g,'paired, protected choices, synchronized, bot takeover OK')
 }finally{a.close();b.close()}
}
