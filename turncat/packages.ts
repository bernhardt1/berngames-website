import {Buffer} from 'node:buffer'
import {unzipSync} from 'fflate'
import {ext,limits,types,inspect,safePath} from '../games/flickvale/build/format.mjs'
import {partSize,ticket} from './files'
import {json,limit} from '../functions/_lib/community'

export function unpack(bytes:Uint8Array,html=false){
 if(!bytes.length||bytes.length>limits.upload)throw Error('Choose a file up to 12 MiB.')
 const names=new Set<string>()
 let expanded=0,entries=0
 const files=html?{'index.html':bytes}:unzipSync(bytes,{filter:f=>{
  if(++entries>1200)throw Error('Too many entries. ZIP just the exported game.')
  if(f.name.startsWith('__MACOSX/')||/(^|\/)\.DS_Store$/.test(f.name)||f.name.endsWith('/'))return false
  if(!safePath(f.name)||names.has(f.name.toLowerCase()))throw Error('Invalid or duplicate path. Use simple relative names and no hidden files.')
  if((f.attrs>>>16&0xf000)===0xa000)throw Error('Export real files instead of links.')
  names.add(f.name.toLowerCase())
  if(names.size>limits.files)throw Error('Maximum 256 files. Remove unused files from the export.')
  if(!Number.isSafeInteger(f.originalSize)||f.originalSize<0||f.originalSize>limits.file||(!f.compression&&f.size!==f.originalSize))throw Error(f.name+' is invalid or exceeds 8 MiB.')
  expanded+=f.originalSize
  if(expanded>limits.expanded)throw Error('The expanded build exceeds 24 MiB.')
  return true
 }})
 const paths=Object.keys(files)
 const prefix=paths[0]?.split('/')[0]+'/'
 const strip=paths.every(k=>k.startsWith(prefix))&&files[prefix+'index.html']?prefix.length:0
 let offset=0
 const rows=paths.slice().sort().map(k=>{
  const path=k.slice(strip),size=files[k].byteLength
  const row={path,bytes:size,offset,mime:types[ext(path)]};offset+=size;return row
 })
 const errors=inspect({files:rows,archiveBytes:bytes.length})
 if(errors.length)throw Error(errors.join(' '))
 const body=Buffer.concat(paths.sort().map(k=>files[k]))
 const entry=rows.find(f=>f.path==='index.html')!
 const main=body.subarray(entry.offset,entry.offset+entry.bytes).toString('utf8')
 if(!/<(?:html|body|canvas|script|div|main|button|svg|!doctype)\b/i.test(main))throw Error('index.html must be a browser game page.')
 if(/<(script|img|link|audio|video|source|iframe)\b[^>]{0,500}?\b(?:src|href)\s*=\s*["']\s*(?:https?:)?\/\//i.test(main))throw Error('Bundle remote scripts, styles and media inside the ZIP. Use local relative URLs in index.html.')
 if(/<base\s|<meta[^>]{0,200}http-equiv\s*=\s*['"]?refresh/i.test(main))throw Error('Remove base URL changes and redirects from index.html.')
 const name=(main.match(/<title\b[^>]*>([^<>]{1,200})<\/title\s*>/i)?.[1]||'').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim().slice(0,60)
 return {body,meta:{files:rows,title:name,bytes:offset,archiveBytes:bytes.length}}
}
export async function upload(request:Request,env:any,owner:string){
 const db=env.DB,kind=request.headers.get('Content-Type')?.split(';')[0],now=Date.now()
 const fail=(error:string,status=422)=>json({error},status)
 if(!['application/zip','text/html'].includes(kind||''))return fail('Choose a .zip or .html file.')
 const size=Number(request.headers.get('Content-Length'))
 if(!size||size>limits.upload)return fail('Upload a nonempty file under 12 MiB.',413)
 if(!await limit(request,db,'tcDraft',60))return fail('Please try again in an hour.',429)
 const recent=await db.prepare('SELECT count(*) n,coalesce(sum(json_extract(meta,\'$.bytes\')),0) bytes FROM tc_builds WHERE owner=? AND created>?').bind(owner,now-3600000).first()
 if(recent.n>=24||recent.bytes>=96*1048576)return fail('Upload limit reached. Try again in an hour.',429)
 let result
 try{result=unpack(new Uint8Array(await request.arrayBuffer()),kind==='text/html')}
 catch(e:any){return fail(e.code!=null?'Could not read the ZIP. Use an unencrypted regular ZIP.':e.message||'Check your export.')}
 const {body,meta}=result,id=crypto.randomUUID()
 const stamp=Buffer.from(await crypto.subtle.digest('SHA-256',body)).toString('hex')
 await db.prepare('INSERT INTO tc_builds(id,owner,stamp,meta,created) VALUES(?,?,?,?,?)').bind(id,owner,stamp,JSON.stringify(meta),now).run()
 for(let at=0;at<body.length;at+=partSize*4){
  const batch=[]
  for(let n=at;n<Math.min(body.length,at+partSize*4);n+=partSize)
   batch.push(db.prepare('INSERT INTO tc_parts VALUES(?,?,?)').bind(id,n/partSize,body.subarray(n,n+partSize).toString('base64')))
  await db.batch(batch)
 }
 await db.prepare('UPDATE tc_builds SET ready=1 WHERE id=?').bind(id).run()
 return json({id,title:meta.title,bytes:body.length,files:meta.files.length,url:env.GAME_HOST+'/p/'+await ticket(db,id)+'/index.html'},201)
}
