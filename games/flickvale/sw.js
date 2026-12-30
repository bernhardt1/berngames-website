// Cloudflare Pages redirects index.html to the directory. Caching a followed
// redirect breaks a browser navigation whose redirect mode is manual.
const prefix='fv-shell-',version=prefix+'direct-9e54f342a1251c5f',files=["index.html","packages.json","chunks/gold-M5DRS4I5.js","chunks/ink-2SMS375L.js","chunks/prism-2OVZZYZA.js","chunks/charge-6TPM5WHQ.js","chunks/sands-W2IU4M43.js","chunks/storm-GBKECMVD.js","chunks/drill-WZGMBDBS.js","chunks/chunk-BRX5YROL.js","chunks/matches-6SFPIMID.js","chunks/chunk-5ZCZTUBU.js","chunks/velocity-NSAPEPK3.js","chunks/garden-3P5BVCIP.js","chunks/adventures-D772KBPN.js","chunks/chunk-IJCMOBZS.js","chunks/helix-HLHDPH7Z.js","chunks/kingdom-NCKEYBVD.js","chunks/thaw-Z3CULPKX.js","chunks/chunk-BOUCHKXK.js","chunks/chunk-M3LZPIJS.js","chunks/chunk-JX2GMXTY.js","Nunito.ttf","manifest.webmanifest","play-6f3669d7aa65.js","icons/touch.png","icons/192.png","icons/512.png","covers/charge.jpg","covers/drill.jpg","covers/duel.jpg","covers/gold.jpg","covers/helix.jpg","covers/ink.jpg","covers/jelly.jpg","covers/kingdom.jpg","covers/marsh.jpg","covers/orbit.jpg","covers/orchard.jpg","covers/pagoda.jpg","covers/prism.jpg","covers/raid.jpg","covers/rail.jpg","covers/relay.jpg","covers/rook.jpg","covers/sands.jpg","covers/skipper.jpg","covers/storm.jpg","covers/thaw.jpg","covers/tide.jpg","covers/vigil.jpg","art/ally-vanguard.png","art/ally-ranger.png","art/ally-ironclad.png","art/enemy-vanguard.png","art/enemy-ranger.png","art/enemy-ironclad.png","music/charge.mp3","music/drill.mp3","music/duel.mp3","music/gold.mp3","music/helix.mp3","music/ink.mp3","music/jelly.mp3","music/kingdom.mp3","music/marsh.mp3","music/orbit.mp3","music/orchard.mp3","music/pagoda.mp3","music/prism.mp3","music/raid.mp3","music/rail.mp3","music/relay.mp3","music/rook.mp3","music/sands.mp3","music/skipper.mp3","music/storm.mp3","music/thaw1.mp3","music/thaw2.mp3","music/thaw3.mp3","music/thaw4.mp3","music/thaw5.mp3","music/tide.mp3","music/vigil.mp3","art/icons.png","art/pieces.png","art/worlds1.png","art/worlds2.png","art/worlds3.png"]
const base=self.registration.scope
const urls=new Set(files.map(f=>f==='index.html'?base:new URL(f,base).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version)
 const core=[...urls].filter(url=>!/(?:art|music|covers)\//.test(url))
 await cache.addAll(core.map(url=>new Request(url,{redirect:'error',cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const keys=await caches.keys()
 await Promise.all(keys.filter(n=>n.startsWith(prefix)&&n!==version).map(k=>caches.delete(k)))
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const path=req.url.split(/[?#]/)[0]
 const key=path===base+'index.html'?base:path
 if(!urls.has(key))return
 event.respondWith((async()=>{
  let cache
  try{
   cache=await caches.open(version)
   const cached=await cache.match(key)
   if(cached&&!cached.redirected)return cached
  }catch{} // A disabled or full cache must not prevent online play.
  const response=await fetch(req)
  if(cache&&response.status===200&&!response.redirected){
   const copy=response.clone()
   event.waitUntil(cache.put(key,copy).catch(()=>{}))
  }
  return response
 })())
})
