import {execFileSync} from 'node:child_process'
import {inspect} from '../games/flickvale/build/format.mjs'
import {randomUUID} from 'node:crypto'
const args=process.argv.slice(2),prod=args.includes('--production')
const [action='list',id]=args.filter(x=>!x.startsWith('--'))
const name='berngames-community'+(prod?'':'-preview')
const host='https://turncat-playfiles'+(prod?'':'-preview')+'.berngameshq.workers.dev'
function execute(sql){
 const text=execFileSync('node_modules/.bin/wrangler',['d1','execute',name,'--remote','--command',sql,'--json'],{encoding:'utf8'})
 return JSON.parse(text)[0].results
}
console.log(name)
if(action==='list'){
 console.table(execute("SELECT id, json_extract(spec,'$.title') title,note,updated FROM tc_versions WHERE state='appeal' ORDER BY updated LIMIT 100"))
 console.table(execute("SELECT version,reason,count(*) reports FROM tc_reports WHERE state='open' GROUP BY version,reason ORDER BY min(created) LIMIT 100"))
}else{
 if(!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id))throw Error('Use the exact version ID')
 const [v]=execute("SELECT id, state, spec, note,verdict FROM tc_versions WHERE id='"+id+"'")
 if(!v)throw Error('Version not found')
 const [build]=execute("SELECT id,meta FROM tc_builds WHERE version='"+id+"' AND ready=1")
 const game=JSON.parse(v.spec),issues=build&&game.format==='web'?inspect({...JSON.parse(build.meta),title:game.title}):['Not an uploaded web game']
 if(action==='show'){
  console.log(v)
  if(issues.length)console.log(issues)
  else {
   const ticket=randomUUID()
   if(!/^[0-9a-f-]{36}$/.test(build.id))throw Error('Invalid upload ID')
   execute("INSERT INTO tc_previews VALUES('"+ticket+"','"+build.id+"',"+(Date.now()+900000)+")")
   console.log('Private playtest · expires in 15 minutes',host+'/test/'+ticket)
  }
 }else{
  if(!['grant','return','hide','dismiss','suspend'].includes(action)||!args.includes('--confirm'))throw Error('Use show first, then an explicit decision with --confirm.')
  if(action==='grant'&&(v.state!=='appeal'||issues.length||!args.includes('--playtested')))throw Error('Playtest the uploaded game, confirm the appeal and add --playtested.')
  console.log(execute("INSERT INTO tc_actions(version,action,created) VALUES('"+id+"','"+action+"',"+Date.now()+") RETURNING *"))
 }
}

