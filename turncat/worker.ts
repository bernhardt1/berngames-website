import {onRequest} from '../functions/api/flickvale'

// One canonical origin for installs, identity, invitations and game saves.
export default {
 async fetch(request:Request,env:any) {
  const url=new URL(request.url)
  if(url.hostname==='www.turncat.com'||(url.hostname==='turncat.com'&&url.protocol!=='https:')){
   url.host='turncat.com'
   url.protocol='https:'
   return Response.redirect(url.toString(),308)
  }
  if(url.pathname==='/api/flickvale')return onRequest({request,env})
  if(url.pathname.startsWith('/api/'))return new Response('Not found',{status:404})
  const asset=await env.ASSETS.fetch(request)
  const response=new Response(asset.body,asset)
  response.headers.set('X-Content-Type-Options','nosniff')
  response.headers.set('Referrer-Policy','strict-origin-when-cross-origin')
  if(['/','/sw.js','/packages.json','/manifest.webmanifest'].includes(url.pathname))
    response.headers.set('Cache-Control','no-cache')
  return response
 }
}
