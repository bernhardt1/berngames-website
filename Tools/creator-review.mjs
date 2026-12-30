import {execFileSync} from 'node:child_process'
import {inspect,pack} from '../games/flickvale/build/kit.mjs'
import {testPlay} from '../games/flickvale/build/player.mjs'
const args=process.argv.slice(2),prod=args.includes('--production')
const [action='list',id]=args.filter(x=>!x.startsWith('--'))
const name='berngames-community'+(prod?'':'-preview')
const host=prod?'https://turncat.com':'https://turncat-studio-preview.berngameshq.workers.dev'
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
 const game=JSON.parse(v.spec),issues=inspect(game)
 if(action==='show'){
  console.log(v)
  if(!issues.length)console.log(host+'/build/#game='+pack(game))
 }else{
  if(!['grant','return','hide','dismiss','suspend'].includes(action)||!args.includes('--confirm'))throw Error('Use show first, then an explicit decision with --confirm.')
  if(action==='grant'&&(v.state!=='appeal'||issues.length||!game.levels.every((_,i)=>testPlay(game,i).won)))throw Error('Only appeals passing all hard checks can go live.')
  console.log(execute("INSERT INTO tc_actions(version,action,created) VALUES('"+id+"','"+action+"',"+Date.now()+") RETURNING *"))
 }
}

