import {creators} from './creator'
import {UUID,json} from '../functions/_lib/community'
import {digest} from '../functions/_lib/notes'
import {directory,deletion} from './directory'
import {connector} from './mcp'
import {sweep} from './moderate'
import {instructions,schema} from '../games/flickvale/build/format.mjs'
import {onRequest} from '../functions/api/flickvale'

// One canonical origin for installs, identity, invitations and game saves.
export default {
 async scheduled(_:unknown,env:any){await sweep(env)},
 async fetch(request:Request,env:any,ctx?:any) {
  const url=new URL(request.url)
  if(url.hostname==='www.turncat.com'||(url.hostname==='turncat.com'&&url.protocol!=='https:')){
   url.host='turncat.com'
   url.protocol='https:'
   return Response.redirect(url.toString(),308)
  }
  if(url.pathname==='/.well-known/assetlinks.json')return Response.json([{
   relation:['delegate_permission/common.handle_all_urls'],target:{
    namespace:'android_app',package_name:'com.berngames.turncat',
    sha256_cert_fingerprints:['78:74:E8:7C:8F:BC:2E:F4:2E:85:0B:E2:A7:BE:19:A0:E6:EA:6A:3E:94:AF:BB:D5:B5:87:3F:52:EB:0A:B2:30']
   }
  }])
  if(url.pathname==='/.well-known/apple-app-site-association')return Response.json({
   applinks:{details:[{appIDs:['HUCPNQCKLK.com.berngames.turncat'],components:[{'/':'/play/*'}]}]}
  })
  if(url.pathname==='/delete-account')return deletion()
  if(url.pathname==='/games')return directory(url,env.DB)
  const route=url.pathname.match(/^\/play\/([a-z0-9_-]{1,48})$/)
  if(route){
   url.pathname='/';url.hash=route[1]
   return Response.redirect(url.toString(),302)
  }
  if(url.pathname==='/api/mcp')return connector(request)
  if(url.pathname.startsWith('/api/creators/')){
   const origin=request.headers.get('Origin')||''
   if(origin==='capacitor://localhost'||origin==='https://localhost'){
    const method=url.pathname==='/api/creators/feed'?'GET':url.pathname==='/api/creators/safety'?'POST':''
    if(!method)return json({error:'Open Turncat in your browser.'},403)
    const headers={'Access-Control-Allow-Origin':origin,'Vary':'Origin','Access-Control-Allow-Headers':'Content-Type, X-BG-Install','Access-Control-Allow-Methods':method+', OPTIONS','Access-Control-Max-Age':'3600'}
    if(request.method==='OPTIONS')return new Response(null,{status:204,headers})
    const key=request.headers.get('X-BG-Install')||''
    if(request.method!==method||!UUID.test(key))return json({error:'Invalid app request'},403,headers)
    try{
     const response=await creators(request,env,ctx,await digest('bg/native/'+key))
     return new Response(response.body,{status:response.status,headers:{...Object.fromEntries(response.headers),...headers}})
    }catch{return json({error:'Creator service unavailable'},503,headers)}
   }
   try{return await creators(request,env,ctx)}catch(e){return Response.json({error:'Creator service unavailable. Try again shortly.'},{status:503,headers:{'Cache-Control':'no-store'}})}
  }
  if(url.pathname==='/build/guide.md'||url.pathname==='/llms.txt')return new Response(instructions(),{headers:{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'}})
  if(url.pathname==='/build/schema.json')return Response.json(schema)
  if(/^\/build\/(game.json|kit.mjs|player.mjs|preview(?:.mjs|.html)?)$/.test(url.pathname))return new Response('The old kit is retired. Use the web publishing guide at /build/guide.md.',{status:410})
  if(url.pathname==='/api/flickvale')return onRequest({request,env})
  if(url.pathname.startsWith('/api/'))return new Response('Not found',{status:404})
  const asset=await env.ASSETS.fetch(request)
  const response=new Response(asset.body,asset)
  response.headers.set('X-Content-Type-Options','nosniff')
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin')
  if(url.pathname==='/'||url.pathname==='/index.html')response.headers.set('Content-Security-Policy',"frame-src "+env.GAME_HOST+"; object-src 'none'; base-uri 'self'")
  if(url.pathname==='/build/package.py')response.headers.set('Content-Disposition','attachment; filename="package.py"')
  if(url.pathname.startsWith('/build/')){
   response.headers.set('Content-Security-Policy',"default-src 'self'; frame-src "+env.GAME_HOST+"; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'")
   response.headers.set('Referrer-Policy','no-referrer')
   response.headers.set('Cache-Control','no-cache')
  }
  if(['/','/sw.js','/packages.json','/manifest.webmanifest'].includes(url.pathname))
    response.headers.set('Cache-Control','no-cache')
  return response
 }
}
