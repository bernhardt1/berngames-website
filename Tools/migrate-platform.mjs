import {neon} from '@neondatabase/serverless'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {strict as assert} from 'node:assert'
const branch=process.argv[2]
assert(process.env.NEON_PROJECT_ID,'Set NEON_PROJECT_ID for the intended Bern Games project')
assert(['preview','main'].includes(branch))
const url=role=>execFileSync('npx',['--yes','neonctl','--profile','bern-games','connection-string',branch,'--project-id',process.env.NEON_PROJECT_ID,'--role-name',role],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()
try{
 const owner=neon(url('neondb_owner')),runtime=neon(url('bg_runtime'))
 const ddl=readFileSync('platform/001.sql','utf8').split(';').map(s=>s.trim()).filter(Boolean)
 const games=JSON.parse(readFileSync('platform/games.json'))
 await owner.transaction([...ddl.map(q=>owner.query(q)),...Object.entries(games).map(([id,n])=>owner.query("INSERT INTO titles(id,creator,levels) VALUES ($1,'bg',$2) ON CONFLICT(id) DO UPDATE SET levels=excluded.levels",[id,n]))])
 const [r]=await runtime.query("SELECT current_user AS role, count(*) AS n,has_schema_privilege(current_user,'public','CREATE') AS ddl FROM titles")
 assert.equal(r.role,'bg_runtime');assert.equal(+r.n,23);assert(!r.ddl)
 console.log(branch,'verified runtime access, no DDL,',r.n,'titles')
}catch(e){console.error('Database setup failed',e.code||e.name,String(e.message).replace(/(postgres|https?):\S+/g,'[url]').slice(0,120));process.exitCode=1}
