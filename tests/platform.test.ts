import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync,existsSync} from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import {onRequest} from '../functions/api/flickvale'
import {classify} from '../platform/triage'
import games from '../platform/games.json'
import {bot,turn,start,ids} from '../platform/arena.mjs'
const site='https://berngames.com'
test('release is internally consistent',()=>{
 const dir='games/flickvale/'
 const manifest=JSON.parse(readFileSync(dir+'packages.json','utf8'))
 assert.equal(manifest.sdk,1)
 assert.equal(Object.keys(games).length,23)
 const play='play-'+manifest.build+'.js'
 assert.equal(createHash('sha256').update(readFileSync(dir+play)).digest('hex').slice(0,12),manifest.build)
 assert(readFileSync(dir+'index.html','utf8').includes(play))
 for(const name of [...manifest.files,...Object.values(manifest.modules),...Object.keys(games).map(id=>'covers/'+id+'.jpg')])assert(existsSync(dir+name))
})
test('arena rejects forged choices and finishes valid matches',()=>{
 for(const name of ids){
  const s=start(name,237)
  assert.equal(turn(s,-1,99),false);assert.equal(s.round,0)
  for(let i=0;i<20&&s.win===null;i++)turn(s,bot(s,0),bot(s,1))
  assert.notEqual(s.win,null)
 }
})
test('real sqlite migration, identity boundaries, retry semantics, queue privacy',async()=>{
 const db=new DatabaseSync(':memory:')
 for(const f of readdirSync('migrations').sort())db.exec(readFileSync('migrations/'+f,'utf8'))
 const queue:any[]=[]
 const DB={
  prepare(q:string){
   const stmt=db.prepare(q);let params:any[]=[]
   return {bind(...v:any[]){params=v;return this},run(){return {meta:stmt.run(...params)}},first(){return stmt.get(...params)},all(){return {results:stmt.all(...params)}},isRead:/^(SELECT|WITH)/.test(q)}
  },
  batch(stmts:any[]){return stmts.map(s=>s.isRead?s.all():s.run())}
 }
 const env={DB,NOTES:{async send(item:any){queue.push(item)}}}
 const install=randomUUID()
 const call=async(body:any,origin='capacitor://localhost',key=install)=>onRequest({env,request:new Request(site+'/api/flickvale',{method:body?'POST':'GET',headers:{origin,'Content-Type':'application/json','X-BG-Install':key},body:body?JSON.stringify({game:'raid',...body}):undefined})})
 assert.equal((await call({action:'signal'},'https://wrong.site')).status,403)
 assert.equal((await call({action:'signal'},'https://localhost','invalid')).status,401)
 const visit=randomUUID()
 for(let i=0;i<2;i++){
  for(const body of [{action:'signal',heart:true,gold:false,saved:true,more:false},{action:'play',visit,taps:3-i,seconds:8-i},{action:'share',event:visit},{action:'clear',level:1},{action:'feedback',note:'Shield button hidden under a menu. name@example.org',level:1}])
   assert.equal((await call(body)).status,200)
 }
 assert.equal((await call({action:'clear',level:2})).status,400)
 assert.equal((await call({action:'feedback',level:1,note:'x'.repeat(801)})).status,400)
 assert.equal(queue.length,1);assert.deepEqual(Object.keys(queue[0]),['id'])
 const stored:any=db.prepare('SELECT note FROM fv_feedback').get()
 assert(!stored.note.includes('@'))
 await classify({...env,AI:{run:async()=>({response:'noise | Test'})}},queue[0].id)
 assert.equal(db.prepare('SELECT state FROM fv_feedback').get()?.state,'filtered')
 const publicRead=await call(null)
 assert.equal(publicRead.headers.get('Access-Control-Allow-Origin'),'capacitor://localhost')
 const data:any=await publicRead.json()
 assert(!JSON.stringify(data).includes('Shield button'))
 const {shares,plays,taps,seconds,hearts,saves}=data.counts.raid
 assert.equal(data.counts.raid.clear,1)
 assert.deepEqual([shares,plays,taps,seconds,hearts,saves],[1,1,3,8,1,1])
 db.close()
})
