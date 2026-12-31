import {test,mock} from 'node:test'
import web from '../turncat/worker'
test('native creator isolation, consent, published links, reports and blocks',async()=>{
 const {env,maker,publish,finish}=setup()
 const cookie=await maker()
 const upload=await web.fetch(new Request(origin+'/api/creators/upload',{method:'POST',headers:{cookie,origin},body:'<button>Test</button>'}),env)
 assert.equal(upload.status,403)
 const {game,version}:any=await (await publish(cookie,'Sprout')).json()
 await finish()
 const directory=await (await web.fetch(new Request(origin+'/games'),env)).text()
 assert.ok(directory.includes('/play/'+game)&&directory.includes('Sprout')&&directory.includes('Lily Leap')&&!directory.includes('Crown Clash'))
 const link=await web.fetch(new Request(origin+'/play/'+game+'?beat=37'),env)
 assert.equal(link.headers.get('location'),origin+'/?beat=37#'+game)
 const surface=await files.fetch(new Request(host+'/surface/'+version),env)
 assert.match(await surface.text(),/sandbox="allow-scripts"/)
 assert.match(surface.headers.get('content-security-policy')!,/frame-ancestors 'none'/)
 for(const app of ['capacitor://localhost','https://localhost']){
  const id=randomUUID()
  const req=(path:string,method='GET',data?:unknown,key=id)=>web.fetch(new Request(origin+'/api/creators/'+path,{method,headers:{origin:app,'X-BG-Install':key,'Content-Type':'application/json'},body:JSON.stringify(data)}),env)
  assert.equal((await req('feed','OPTIONS')).status,204)
  assert.equal((await req('feed','GET',undefined,'bad')).status,403)
  assert.equal((await req('me')).status,403)
  assert.equal((await req('upload','POST',{})).status,403)
  const feed=await req('feed')
  assert.equal(feed.headers.get('access-control-allow-origin'),app)
  assert.equal((await feed.json() as any).games[0].id,game)
  const report=await req('safety','POST',{game,version,reason:app.startsWith('https')?'unsafe':'block'})
  assert.equal(report.status,200);assert.equal(report.headers.has('set-cookie'),false)
  assert.equal((await (await req('feed?first='+game)).json() as any).games.length,0)
  assert.equal((await (await req('feed','GET',undefined,randomUUID())).json() as any).games.length,1)
 }
})
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {creators} from '../turncat/creator'
import {connector} from '../turncat/mcp'
import {revision,review} from '../turncat/moderate'
import {inspect} from '../games/flickvale/build/format.mjs'
import {unpack} from '../turncat/packages'
import files from '../turncat/playfiles'
import {zipSync,strToU8} from 'fflate'
import puppeteer from '@cloudflare/puppeteer'
import {classify} from '../turncat/screen'
import {digest} from '../functions/_lib/notes'
import {onRequest} from '../functions/api/flickvale'
const origin='https://turncat.com'
const host='https://isolated.example'
const run=async(_:string,{questions}:any)=>({answers:Object.fromEntries(Object.keys(questions).map(k=>[k,{noul:k==='tag_puzzle'?0.9:0.01}]))})
const reject=async(...args:any[])=>{const v=await run(args[0],args[1]);v.answers.fraud.noul=.8;return v}
mock.method(puppeteer,'launch',async()=>({
 async newPage(){
  let child=''
  return {setViewport(){},setRequestInterception(){},on(){},goto(u:string){child=u.replace('/test/','/p/')+'/index.html'},
    screenshot(){return 'AA=='},touchscreen:{tap(){}},frames:()=>[{url:()=>child,evaluate:()=>''}]}
 },close(){}
}))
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
 const env:any={DB,AI:{run},GAME_HOST:host,SITE:origin}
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
 const upload=async(cookie:string,title:string)=>{
  const data='<!doctype html><title>'+title+'</title><button>Play</button>'
  return creators(new Request(origin+'/api/creators/upload',{method:'POST',headers:{cookie,origin,'X-Turncat-Rules':'web-1','Content-Type':'text/html','Content-Length':String(Buffer.byteLength(data))},body:data}),env,{})
 }
 const publish=async(cookie:string,title:string,game?:string)=>{
  const r=await upload(cookie,title)
  if(!r.ok)return r
  return call('publish',cookie,{game,build:(await r.json() as any).id,title,consent:revision})
 }
 const list=async(cookie='')=>(await (await call('feed',cookie)).json() as any).games
 return {call,env,db,maker,upload,publish,list,finish:async()=>Promise.all(jobs)}
}
test('custom web exports, path and file limits and read-only connector',async()=>{
 const entry=strToU8('<title>Beacon</title><canvas></canvas><script src="js/g.js"></script>')
 const {meta}=unpack(zipSync({'dist/index.html':entry,'dist/js/g.js':strToU8('let x=2;')}))
 assert.equal(meta.title,'Beacon');assert.equal(meta.files[1].path,'js/g.js')
 for(const name of ['../a.png','evil.exe','Index.HTML','file.zip','nested/.key','abc%20.png']){
  assert.throws(()=>unpack(zipSync({'index.html':entry,[name]:entry})))
 }
 assert.throws(()=>unpack(strToU8('<script src="https://example.org/game.js"></script>'),true))
 assert.ok(inspect({files:[{path:'index.html',bytes:9*1048576}]}).length)
 const tool=async(name:string,args:any={})=>await (await connector(new Request(origin+'/api/mcp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:1,jsonrpc:'2.0',method:'tools/call',params:{name,arguments:args}})}))).json() as any
 assert.ok((await tool('publish')).error)
 assert.ok((await tool('turncat_check')).result.isError)
 assert.equal((await tool('turncat_check',{files:[{path:'index.html',bytes:100}]})).result.isError,false)
})
test('private builds are scoped to one account, use short preview links and only play publicly while live',async()=>{
 const {call,env,maker,finish,upload,db}=setup(),a=await maker(),b=await maker()
 const draft:any=await (await upload(a,'Nova')).json()
 const play=(u:string)=>files.fetch(new Request(u),env)
 const privateBuild=await play(draft.url)
 assert.equal(privateBuild.status,200)
 assert.match(privateBuild.headers.get('Content-Security-Policy')!,/sandbox allow-scripts;/)
 db.exec('UPDATE tc_previews SET expires=0')
 assert.equal((await play(draft.url)).status,404)
 const data={build:draft.id,title:'Nova',consent:revision}
 assert.equal((await call('publish',b,data)).status,404)
 const {game,version}:any=await (await call('publish',a,data)).json()
 const live=host+'/g/'+version+'/index.html'
 assert.equal((await play(live)).status,404)
 assert.equal((await call('publish',a,data)).status,404)
 await finish()
 assert.equal((await play(live)).status,200)
 await call('withdraw',a,{game})
 assert.equal((await play(live)).status,404)
})
test('server ownership, real social API, safe updates, appeal only by request',async()=>{
 const {call,db,env,maker,publish,list,finish}=setup()
 const a=await maker(),b=await maker()
 assert.equal((await publish('','Aurora')).status,401)
 assert.equal((await call('publish',a,{},'https://example.net')).status,403)
 assert.equal((await call('publish',a,{spec:{}})).status,400)
 assert.equal((await call('publish',a,{spec:{url:'anything'},consent:revision})).status,422)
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
 env.AI.run=reject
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
 let release:any
 const barrier=new Promise<void>(r=>release=r)
 env.AI.run=async(...args:any[])=>{await barrier;return run(args[0],args[1])}
 const {game}:any=await (await publish(a,'Race')).json()
 assert.equal((await list()).length,0)
 assert.equal((await publish(a,'Retry',game)).status,409)
 await call('withdraw',a,{game});release();await finish()
 assert.equal((await list()).length,0)
 env.AI.run=async()=>({response:'maybe'})
 const {version}:any=await (await publish(a,'Unknown',game)).json();await finish()
 for(let i=0;i<2;i++)await review(env,version)
 assert.equal(db.prepare('SELECT state FROM tc_versions WHERE id=?').get(version)?.state,'error')
 assert.equal((await list()).length,0)
 await assert.rejects(classify({run:async()=>({response:'PASS except...'})},'game',{}))
})
test('review service rate limits wait without flagging the game or releasing it',async()=>{
 const {env,maker,publish,finish,list,db}=setup()
 env.AI.run=async()=>{throw Error('429 Rate limit exceeded')}
 const {version}:any=await (await publish(await maker(),'Busy')).json();await finish()
 const item=db.prepare('SELECT state,attempts FROM tc_versions WHERE id=?').get(version)
 assert.equal(item?.state,'queued');assert.equal(item?.attempts,0)
 assert.equal((await list()).length,0)
 env.AI.run=run
 await review(env,version)
 assert.equal((await list()).length,1)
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
 env.AI.run=reject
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
