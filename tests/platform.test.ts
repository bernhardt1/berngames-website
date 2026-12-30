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
 assert.equal((await call({action:'feedback',level:1,note:'x'.repeat(8001)})).status,400)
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
 const other=randomUUID()
 const post=async(b:any,k=install)=>call({game:'jelly',...b},'capacitor://localhost',k)
 const read=async(view:string,k=other)=> (await onRequest({env,request:new Request(site+'/api/flickvale?game=jelly&view='+view,{headers:{origin:'capacitor://localhost','X-BG-Install':k}})})).json()
 const note=await post({action:'feedback',level:1,note:'Better combos please. '.repeat(100)})
 assert.equal(note.status,200)
 assert.equal((await (await post({action:'post',message:'Private until reviewed'})).json()).status,'pending')
 const p=await (await post({action:'comment',message:'Look at that chain!'})).json()
 assert.equal(p.status,'public')
 assert.equal((await post({action:'comment',message:'https://example.com'})).status,422)
 for(let i=0;i<2;i++)await post({action:'applaud',id:p.id,on:true},other)
 const comments=await read('comments')
 assert.equal(comments.posts[0].hearts,1)
 assert.equal(comments.posts[0].player,undefined)
 const handle=comments.posts[0].handle
 assert.equal((await read('profile&handle='+handle)).alias,p.alias)
 await post({action:'friend',handle},other)
 assert.equal((await read('friends',install)).contacts[0].incoming,'friend')
 const {token}=await (await post({action:'invite'})).json()
 assert.equal((await post({action:'join',token},other)).status,200)
 assert.equal((await read('friends')).contacts[0].incoming,'friend')
 // Production ownership is enrolled out of band through the private Studio.
 const team=async(k=install,g='jelly')=>(await post({game:g,action:'noteTeam'},k)).json()
 const owner=await team(),friend=await team(other)
 assert.equal(owner.role,'player')
 assert.equal(friend.people,undefined)
 assert.notEqual(owner.device,friend.device)
 const grant={action:'noteGrant',handle:friend.handle,grant:true,label:'Design lead'}
 assert.equal((await post({...grant,role:'owner',device:owner.device})).status,403)
 db.prepare('INSERT INTO fv_note_owners VALUES(?,?,?,?)').run('jelly',owner.device,Date.now(),'Studio lead')
 assert.equal((await team()).role,'owner')
 assert.equal((await team()).label,'Studio lead')
 assert.equal((await team()).people[0].alias,friend.alias)
 assert.equal((await post({...grant,game:'charge'})).status,403)
 const stranger=randomUUID()
 assert.equal((await post({...grant,handle:(await team(stranger)).handle})).status,403)
 const send=async(k:string,note:string,game='jelly')=>(await post({action:'feedback',level:1,note,game,role:'owner',alias:'Jason',device:owner.device},k)).json()
 assert.equal((await send(other,'Do not promote this earlier note')).role,'player')
 const baseline=queue.length
 assert.equal((await post(grant)).status,200)
 assert.equal((await team(other)).role,'designer')
 assert.equal((await send(other,'Do not promote this earlier note')).role,'player')
 const order=await send(other,'Longer combo windows please')
 assert.equal(order.role,'designer')
 assert.equal(order.ref,(await send(other,'Longer combo windows please')).ref)
 assert.equal((await send(install,'Count only finished combos')).role,'owner')
 assert.equal(queue.length,baseline)
 const author=db.prepare('SELECT a.*,f.state FROM fv_feedback f JOIN fv_note_authors a USING(id) WHERE substr(f.id,1,8)=?').get(order.ref)
 assert.equal(author.alias,friend.alias)
 assert.equal(author.team_name,'Design lead')
 assert.equal((await team(other)).label,'Design lead')
 assert.equal(author.state,'ready')
 assert.equal(author.resolution,'open')
 // Even the title owner and their invited designer go to platform review.
 const platform=async(k:string,note:string)=>(await post({action:'feedback',level:1,note,game:'jelly',scope:'turncat',turncatOwner:true,role:'owner',device:owner.device},k)).json()
 const permission=(ref:string)=>db.prepare('SELECT authorized,role,scope,state FROM fv_note_permissions JOIN fv_note_authors USING(id) JOIN fv_feedback USING(id) WHERE substr(id,1,8)=?').get(ref)
 assert.equal((await post({action:'feedback',level:1,note:'Invalid scope',scope:'all'})).status,400)
 assert.equal((await team()).turncatOwner,false)
 const review=await platform(other,'Longer combo windows please')
 assert.notEqual(review.ref,order.ref)
 assert.equal(review.role,'player')
 assert.equal(permission(review.ref).state,'review')
 assert.equal(permission(review.ref).authorized,0)
 const prior=await platform(install,'Keep navigation on screen')
 assert.equal(prior.role,'player')
 const pair=()=>db.prepare('INSERT INTO fv_turncat_owners(device,label,created) VALUES(?,?,?)').run(owner.device,'Bern Games',Date.now())
 pair()
 assert.equal((await team(install,'charge')).turncatOwner,true)
 assert.equal((await team(install,'charge')).role,'player')
 assert.equal((await team(other)).turncatOwner,false)
 assert.equal((await platform(install,'Keep navigation on screen')).role,'player')
 const app=await platform(install,'Pin the rail during play')
 assert.equal(app.role,'owner')
 assert.equal(app.scope,'turncat')
 assert.equal(permission(app.ref).authorized,1)
 assert.equal(permission(app.ref).state,'ready')
 assert.equal((await platform(install,'Pin the rail during play')).ref,app.ref)
 db.prepare('DELETE FROM fv_turncat_owners WHERE device=?').run(owner.device)
 pair()
 assert.equal(permission(app.ref).authorized,0)
 assert.equal((await platform(install,'Pin the rail during play')).role,'player')
 assert.equal(permission(order.ref).authorized,1)
 assert.equal(queue.length,baseline)
 assert.equal((await send(other,'Only this game','charge')).role,'player')
 assert.equal((await post({...grant,grant:false},other)).status,403)
 assert.equal((await post({...grant,grant:false})).status,200)
 assert.equal((await send(other,'After revocation')).role,'player')
 assert.equal((await post(grant)).status,200)
 assert(!JSON.stringify(await (await call(null)).json()).includes(owner.device))
 assert.equal(data.counts.duel,undefined)
 for(const score of [55,23])await post({action:'best',mode:'endless',score})
 await post({action:'best',mode:'endless',score:23},other)
 let board=await read('scores&mode=endless&friends=1')
 assert.equal(board.place,2);assert.equal(board.scores[0].score,55)
 await post({action:'report',id:p.id},other)
 assert.equal((await read('comments')).posts.length,0)
 await post({action:'block',handle},other)
 assert.equal((await team(other)).role,'player')
 assert.equal(db.prepare('SELECT count(*) n FROM fv_note_editors').get().n,0)
 assert.equal((await post({action:'join',token},other)).status,400)
 assert.equal((await read('scores&mode=endless')).total,1)
 await post({action:'delete',id:p.id})
 assert.equal((await read('comments',install)).posts.length,0)
 db.close()
})
