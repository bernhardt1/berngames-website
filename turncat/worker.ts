import {creators} from './creator'
import {connector} from './mcp'
import {sweep} from './moderate'
import {instructions,schema,starter} from '../games/flickvale/build/kit.mjs'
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
  if(url.pathname==='/api/mcp')return connector(request)
  if(url.pathname.startsWith('/api/creators/')){
   try{return await creators(request,env,ctx)}catch(e){return Response.json({error:'Creator service unavailable. Try again shortly.'},{status:503,headers:{'Cache-Control':'no-store'}})}
  }
  if(url.pathname==='/build/guide.md'||url.pathname==='/llms.txt')return new Response(instructions(),{headers:{'Content-Type':'text/plain; charset=utf-8','X-Content-Type-Options':'nosniff'}})
  if(url.pathname==='/build/schema.json')return Response.json(schema)
  if(url.pathname==='/build/game.json')return Response.json(starter)
  if(url.pathname==='/api/flickvale')return onRequest({request,env})
  if(url.pathname.startsWith('/api/'))return new Response('Not found',{status:404})
  const asset=await env.ASSETS.fetch(request)
  const response=new Response(asset.body,asset)
  response.headers.set('X-Content-Type-Options','nosniff')
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin')
  if(url.pathname==='/build/preview'||url.pathname==='/build/preview.html')response.headers.set('Content-Disposition','attachment; filename="Turncat Player.html"')
  if(url.pathname.startsWith('/build/')){
   response.headers.set('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'")
   response.headers.set('Referrer-Policy','no-referrer')
   response.headers.set('Cache-Control','no-cache')
  }
  if(['/','/sw.js','/packages.json','/manifest.webmanifest'].includes(url.pathname))
    response.headers.set('Cache-Control','no-cache')
  return response
 }
}
