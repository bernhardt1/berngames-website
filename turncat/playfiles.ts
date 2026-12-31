import {surface} from './surface'
import {Buffer} from 'node:buffer'
import {readBytes} from './files'
import {safePath} from '../games/flickvale/build/format.mjs'

// This origin has no account APIs and never receives a Turncat login cookie.
const hook='<'+'script>'+String.raw`(()=>{
 const channel=new MessageChannel(),send=channel.port1.postMessage.bind(channel.port1)
 const state={paused:false,muted:false}
 const api={get state(){return {...state}},score(value){if(Number.isSafeInteger(value)&&value>=0&&value<1e9)send({type:'score',value})},complete(){send({type:'complete'})}}
 Object.defineProperty(window,'Turncat',{value:Object.freeze(api)})
 let last=0
 for(const k of ['pointerdown','keydown','pointermove'])addEventListener(k,e=>{
  if(!e.isTrusted||e.repeat)return
  if(k==='pointermove'){if(!e.buttons||performance.now()-last<1000)return;last=performance.now()}
  send({type:k==='pointermove'?'hold':'input'})
 },true)
 channel.port1.onmessage=({data})=>{
  state.paused=!!data.paused;state.muted=!!data.muted
  document.querySelectorAll('audio,video').forEach(m=>{m.muted=state.muted||state.paused})
  dispatchEvent(new CustomEvent('turncat:state',{detail:{...state}}))
 }
 addEventListener('play',e=>{if(state.paused||state.muted)e.target.muted=true},true)
 parent.postMessage('turncat:ready','*',[channel.port2])
})()`+'</script>'

export default {async fetch(req:Request,env:any){
 const url=new URL(req.url),miss=()=>new Response('Unavailable',{status:404,headers:{'Cache-Control':'no-store'}})
 if(req.method!=='GET'&&req.method!=='HEAD')return miss()
 const native=url.pathname.match(/^\/surface\/([0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})$/)
 if(native)return surface(native[1],url.origin)
 const check=url.pathname.match(/^\/test\/([a-f0-9-]{36})$/)
 if(check)return new Response('<!doctype html><meta name="viewport" content="width=device-width"><style>*{margin:0;border:0}iframe{display:block;width:100vw;height:100vh}</style><iframe sandbox="allow-scripts" referrerpolicy="no-referrer" src="/p/'+check[1]+'/index.html"></iframe>',{headers:{'Content-Type':'text/html','Content-Security-Policy':"default-src 'none';frame-src 'self';style-src 'unsafe-inline';frame-ancestors 'none'",'Cache-Control':'no-store','Referrer-Policy':'no-referrer'}})
 const m=url.pathname.match(/^\/(g|p)\/([a-f0-9-]{36})\/(.+)$/)
 if(!m)return miss()
 let file
 try{file=decodeURIComponent(m[3])}catch{return miss()}
 if(!safePath(file))return miss()
 const db=env.DB
 const build=m[1]==='g'?await db.prepare('SELECT b.id,b.meta FROM tc_builds b JOIN tc_feed f ON f.version=b.version WHERE b.version=? AND b.ready=1').bind(m[2]).first():
 await db.prepare('SELECT b.id,b.meta FROM tc_previews p JOIN tc_builds b ON b.id=p.build JOIN tc_creators c ON c.id=b.owner WHERE p.ticket=? AND p.expires>? AND b.ready=1 AND c.suspended=0').bind(m[2],Date.now()).first()
 if(!build)return miss()
 const item=JSON.parse(build.meta).files.find((f:any)=>f.path===file)
 if(!item)return miss()
 const isDoc=item.mime.startsWith('text/html')
 if(isDoc&&req.headers.get('Sec-Fetch-Dest')==='document')return miss()
 const prefix=url.origin+'/'+m[1]+'/'+m[2]+'/'
 const local=prefix+' data: blob:'
 const csp="sandbox allow-scripts; default-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'; frame-ancestors "+env.SITE+' '+url.origin+"; script-src 'unsafe-inline' 'wasm-unsafe-eval' "+prefix+" blob:; style-src 'unsafe-inline' "+local+"; img-src "+local+"; font-src "+local+"; media-src "+local+'; connect-src '+local+"; worker-src blob:; frame-src 'none'"
 const headers=new Headers({'Content-Type':item.mime,'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
 'Content-Security-Policy':csp,'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=(), fullscreen=(), clipboard-read=(), clipboard-write=(), publickey-credentials-get=(), publickey-credentials-create=()',
 'Access-Control-Allow-Origin':'*','Cross-Origin-Resource-Policy':'cross-origin','Cache-Control':'no-store'})
 if(req.method==='HEAD')return new Response(null,{headers})
 let start=0,end=item.bytes-1,status=200
 const range=req.headers.get('range')?.match(/^bytes=(\d+)-(\d*)$/)
 if(range&&!isDoc){
  start=Number(range[1]);end=range[2]?Math.min(end,Number(range[2])):end
  if(start>end)return new Response(null,{status:416})
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+item.bytes);status=206
 }
 if(!isDoc)headers.set('Accept-Ranges','bytes')
 const bytes=await readBytes(db,build.id,item.offset+start,end-start+1)
 if(file==='index.html'){
  const text=bytes.toString('utf8')
  const tag=text.match(/^(\s*(?:<!doctype[^>]*>)?)/i)?.[0]||''
  return new Response(tag+hook+text.slice(tag.length),{headers})
 }
 return new Response(bytes,{headers,status})
}}
