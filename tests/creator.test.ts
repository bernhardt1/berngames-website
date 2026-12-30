import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {creators} from '../turncat/creator'
import {connector} from '../turncat/mcp'
import {revision,review,judge} from '../turncat/moderate'
import {starter,unpack,inspect} from '../games/flickvale/build/kit.mjs'
import {digest} from '../functions/_lib/notes'
import {onRequest} from '../functions/api/flickvale'
const origin='https://turncat.com'
function setup(){
 const db=new DatabaseSync(':memory:')
 for(const f of readdirSync('migrations').sort())db.exec(readFileSync('migrations/'+f,'utf8'))
 const DB={
  prepare(q:string){
   const stmt=db.prepare(q);let params:any[]=[]
   return {bind(...v:any[]){params=v;return this},run(){return {meta:stmt.run(...params)}},first(){return stmt.get(...params)},all(){return {results:stmt.all(...params)}},isRead:/^(SELECT|WITH)/.test(q)}
  },
  batch(stmts:any[]){return stmts.map(s=>s.isRead?s.all():s.run())}
 }
 const jobs:Promise<any>[]=[]
 const env={DB,AI:{run:async()=>({response:'PASS'})}}
 const call=async(path:string,cookie='',data?:any,from=origin)=>{
  const request=new Request(origin+'/api/'+(path==='flickvale'?path:'creators/'+path),{method:data?'POST':'GET',headers:{cookie,origin:from,'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined})
  return path==='flickvale'?onRequest({request,env}):creators(request,env,{waitUntil:(p:any)=>jobs.push(p)})
 }
 async function maker(){
  const id=randomUUID(),key=randomUUID()
  db.prepare("INSERT INTO tc_creators VALUES(?,?,?,'test',0,0,0)").run(id,id,id)
  db.prepare("INSERT INTO tc_auth VALUES(?,'session',?,?)").run(await digest(key),id,Date.now()+60000)
  return '__Host-turncat='+key
 }
 const publish=async(cookie:string,title:string,game?:string)=>call('publish',cookie,{game,spec:{...starter,title},consent:revision})
 const list=async(cookie='')=>(await (await call('feed',cookie)).json() as any).games
 return {call,env,db,maker,publish,list,finish:async()=>Promise.all(jobs)}
}
test('untrusted drafts stay data and MCP cannot write',async()=>{
 for(const input of [null,{},[],{...starter,src:'bad'}, {...starter,levels:[null]}, {...starter,title:'https'}, {...starter,title:'Unicode💀'}, {...starter,hero:'../../bad'}, {...starter,levels:[{...starter.levels[0],goal:60,seconds:12}]}])assert.ok(inspect(input).length)
 const tool=async(name:string,game=starter)=>await (await connector(new Request(origin+'/api/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:1,jsonrpc:'2.0',method:'tools/call',params:{name,arguments:{game}}})}))).json() as any
 assert.ok((await tool('publish')).error)
 assert.ok((await tool('turncat_preview',{...starter,title:'<bad>'})).result.isError)
 const reply=(await tool('turncat_preview')).result.content[0].text
 assert.deepEqual(unpack(reply.split('#game=')[1].split('\n')[0]),starter)
})
test('server ownership, real social API, safe updates, appeal only by request',async()=>{
 const {call,db,env,maker,publish,list,finish}=setup()
 const a=await maker(),b=await maker()
 assert.equal((await publish('','Aurora')).status,401)
 assert.equal((await call('publish',a,{},'https://example.net')).status,403)
 assert.equal((await call('publish',a,{spec:starter})).status,400)
 assert.equal((await call('publish',a,{spec:{...starter,url:'anything'},consent:revision})).status,422)
 let first:any=await (await publish(a,'Aurora')).json();await finish()
 assert.equal((await list()).length,1)
 const game=first.game
 assert.equal((await call('flickvale','',{action:'clear',game,level:4})).status,400)
 assert.equal((await call('flickvale','',{action:'clear',game,level:1})).status,200)
 assert.equal((await call('flickvale','',{action:'signal',game,heart:true,saved:true,more:false,gold:false})).status,200)
 assert.equal((await list())[0].counts.hearts,1)
 assert.equal((await call('withdraw',b,{game})).status,404)
 assert.equal((await publish(b,'Other',game)).status,404)
 assert.equal((await publish(a,'Aurora',game)).status,409)
 await publish(a,'Aurora Skies',game);await finish()
 assert.equal((await list())[0].spec.title,'Aurora Skies')
 env.AI.run=async()=>({response:'FIX | Please use an original title.'})
 await publish(a,'Change One',game);await finish()
 assert.equal((await call('appeal',a,{game,confirm:true})).status,409)
 await publish(a,'Change Two',game);await finish()
 assert.equal(db.prepare("SELECT count(*) n FROM tc_versions WHERE state='appeal'").get()?.n,0)
 assert.equal((await call('appeal',a,{game})).status,400)
 assert.equal((await call('appeal',a,{game,confirm:true})).status,200)
 assert.equal((await publish(a,'Busy',game)).status,409)
 assert.equal((await list())[0].spec.title,'Aurora Skies')
 assert.equal((await call('withdraw',a,{game})).status,200)
 assert.equal((await list()).length,0)
 assert.equal((await call('flickvale','',{action:'clear',game,level:1})).status,400)
 await call('auth',a,{op:'logout'})
 assert.equal((await publish(a,'After Logout')).status,401)
})
test('late results and missing model responses cannot publish',async()=>{
 const {call,env,maker,publish,list,finish,db}=setup()
 const a=await maker()
 let resolve:any
 env.AI.run=()=>new Promise(r=>resolve=r)
 const {game}:any=await (await publish(a,'Race')).json()
 assert.equal((await list()).length,0)
 assert.equal((await publish(a,'Retry',game)).status,409)
 await call('withdraw',a,{game});resolve({response:'PASS'});await finish()
 assert.equal((await list()).length,0)
 env.AI.run=async()=>({response:'maybe'})
 const {version}:any=await (await publish(a,'Unknown',game)).json();await finish()
 for(let i=0;i<2;i++)await review(env,version)
 assert.equal(db.prepare('SELECT state FROM tc_versions WHERE id=?').get(version)?.state,'error')
 assert.equal((await list()).length,0)
 await assert.rejects(judge({run:async()=>({response:'PASS except...'})},starter))
})
test('block, hide individual reports and suspend on three independent serious flags',async()=>{
 const {call,maker,publish,list,finish}=setup()
 const a=await maker()
 const first=await (await publish(a,'Aurora')).json() as any
 await publish(a,'Avalanche');await finish()
 const report=(reason:string,cookie='')=>call('safety',cookie,{...first,reason})
 const block=(await report('block')).headers.get('Set-Cookie')!.split(';')[0]
 assert.equal((await list(block)).length,0);assert.equal((await list()).length,2)
 const cookie=(await report('unsafe')).headers.get('Set-Cookie')!.split(';')[0]
 assert.equal((await list(cookie)).length,1)
 await report('rights',cookie);await report('unsafe')
 assert.equal((await list()).length,2)
 await report('unsafe');assert.equal((await list()).length,1)
 assert.equal((await publish(a,'Try again',first.game)).status,403)
})

test('only explicit decisions can grant an appeal and deletion removes access and publication',async()=>{
 const {call,db,env,maker,publish,list,finish}=setup()
 const a=await maker()
 const {game}:any=await (await publish(a,'Snowfall')).json();await finish()
 const action=(v:string,k:string)=>db.prepare("INSERT INTO tc_actions VALUES(NULL,?,?,?)").run(v,k,Date.now())
 env.AI.run=async()=>({response:'FIX | Change this title.'})
 await publish(a,'Snowfall Two',game);await finish()
 const {version}:any=await (await publish(a,'Snowfall Three',game)).json();await finish()
 assert.throws(()=>action(version,'grant'))
 await call('appeal',a,{game,confirm:true})
 action(version,'return')
 assert.equal((await call('appeal',a,{game,confirm:true})).status,409)
 const next:any=await (await publish(a,'Snowfall Four',game)).json();await finish()
 await call('appeal',a,{game,confirm:true});action(next.version,'grant')
 assert.equal((await list())[0].spec.title,'Snowfall Four')
 assert.throws(()=>action(next.version,'grant'))
 action(next.version,'hide');assert.equal((await list()).length,0)
 action(next.version,'dismiss');assert.equal((await list()).length,1)
 assert.equal((await call('close',a,{})).status,400)
 assert.equal((await call('close',a,{confirm:true})).status,200)
 assert.equal((await list()).length,0)
 assert.equal((await publish(a,'After deletion')).status,401)
})
