// This document is trusted. Game code runs only in its opaque-origin child.
// Polling avoids injecting any native object into either document.
export function surface(version:string,origin:string){
 const script=`let port,taps=0,score=0,hold=false,clear=false,engaged=false,paused=true,muted=true
const child=document.querySelector('iframe')
function state(){port?.postMessage({paused,muted})}
addEventListener('message',e=>{
 if(e.origin!=='null'||e.source!==child.contentWindow||e.data!=='turncat:ready'||!e.ports[0])return
 port?.close();port=e.ports[0]
 port.onmessage=({data:d})=>{
  if(!d||paused||clear)return
  if(d.type==='input'){engaged=true;taps=Math.min(10,taps+1)}
  if(!engaged)return
  if(d.type==='hold')hold=true
  if(d.type==='score'&&Number.isSafeInteger(d.value)&&d.value>0&&d.value<1e9)score=Math.max(score,d.value)
  if(d.type==='complete')clear=true
 }
 state()
})
window.turncatTick=(p,m)=>{
 if(p!==paused||m!==muted){paused=p;muted=m;state()}
 const result={ready:!!port,taps,hold,score,clear}
 if(!paused){taps=0;hold=false;score=0}
 return result
}
child.src='/g/${version}/index.html'`
 const nonce=crypto.randomUUID()
 const html='<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><style>*{margin:0;border:0;background:#10101e}iframe{display:block;width:100vw;height:100vh}</style><iframe sandbox="allow-scripts" referrerpolicy="no-referrer" title="Creator game"></iframe><script nonce="'+nonce+'">'+script+'</script>'
 return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none';frame-src "+origin+"/g/"+version+"/index.html;style-src 'unsafe-inline';script-src 'nonce-"+nonce+"';base-uri 'none';form-action 'none';frame-ancestors 'none'",'Permissions-Policy':'camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(), clipboard-read=(), clipboard-write=(), publickey-credentials-get=(), publickey-credentials-create=()','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'}})
}
