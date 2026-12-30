import assert from 'node:assert/strict'
const base='https://platform-check.berngames-website.pages.dev'
const api=base+'/api/flickvale'
const game='raid',visit=crypto.randomUUID()
function device(origin){
 let cookie=''
 const id=crypto.randomUUID()
 return async(body=null,status=200)=>{
  const res=await fetch(api,{method:body?'POST':'GET',headers:{origin,'Content-Type':'application/json',...(origin===base?{cookie}:{'X-BG-Install':id})},body:body?JSON.stringify({game,build:'test',...body}):undefined})
  if(res.headers.get('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
  if(res.status!==status)throw Error((body?.action||'get')+' status '+res.status+' expected '+status)
  if(origin!==base&&status===200)assert.equal(res.headers.get('access-control-allow-origin'),origin)
  return await res.json()
 }
}
const web=device(base),ios=device('capacitor://localhost'),android=device('https://localhost')
const all=await web(),before=all.counts[game]
assert.equal(Object.keys(all.counts).length,22)
await device('https://unauthorized.invalid')({action:'play'},403)
for(let i=0;i<2;i++){
 await web({action:'play',visit,taps:2,seconds:5})
 await ios({action:'signal',heart:true,saved:true,gold:false,more:false})
 await android({action:'share',event:visit})
}
const result=await ios()
for(const k of ['saves','hearts','shares','visits','started'])assert.equal(result.counts[game][k]-before[k],1,k)
console.log('22 listed titles, CORS, per-visit idempotency and three-platform totals OK')
await web({action:'clear',level:2},400)
await web({action:'clear',level:1})
await web({action:'sync',clears:{jelly:13,raid:1}})
const {code}=await web({action:'link'})
assert(code?.length===12)
const linked=await ios({action:'claim',code,clears:{jelly:4,prism:1}})
assert.equal(linked.clears.jelly,13)
assert.equal((await web({action:'sync'})).clears.prism,1)
await android({action:'claim',code},400)
await ios({action:'unlink'})
assert.deepEqual((await ios({action:'sync'})).clears,{})
console.log('PG merge, replay protection, isolation and unlink OK')
for(let i=0;i<2;i++)assert((await web({action:'feedback',level:1,note:'The shield button overlaps my health bar during the third attack. qa@example.com'})).received)
assert(!JSON.stringify(await web()).includes('shield button'))
console.log('Feedback accepted, no public text')
