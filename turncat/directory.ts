import bundled from './bundled.json'
const esc=(text:string)=>String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export function deletion(){
 const page=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Delete your Turncat creator profile · Bern Games</title>
 <style>body{background:#faf7ef;color:#1d1927;font:17px/1.5 system-ui;max-width:39em;padding:28px 20px;margin:auto}h1,h2{line-height:1.1;letter-spacing:-.04em}h2{font-size:1.3rem;margin-top:1.6em}a{color:#4620bd;font-weight:750}.cta{display:inline-block;padding:12px 20px;background:#ffda50;border-radius:18px;text-decoration:none;color:#191825}li{margin:.5em 0}</style>
 <main><a href="/">Turncat</a> · Bern Games Inc.
 <h1>Delete your creator profile</h1>
 <p>You can do this from any browser with your Turncat passkey. Save a copy of your games first. Deletion is permanent.</p>
 <ol><li>Open My games. If prompted, choose <b>Use my existing passkey</b>.</li><li>Expand <b>Manage profile</b> and choose <b>Delete creator profile</b>.</li><li>Confirm with <b>Delete my profile</b>.</li></ol>
 <a class="cta" href="/build/#projects">Open My games</a>
 <h2>What happens to my data?</h2>
 <p>Turncat immediately removes your public creator name, sign-in credential and active sessions, takes your games off your profile and the feed, and stops pending reviews. You can remove the saved passkey from your device separately.</p>
 <p>Private drafts are scheduled for deletion 24 hours after upload. Historical submissions, review decisions and enforcement records may remain for safety and dispute resolution with no fixed expiry. Player profiles are separate. We keep individual play visits for 30 days. Other players’ reactions and aggregate totals can remain.</p>
 <h2>Lost your passkey or need help deleting other data?</h2>
 <p>Request deletion of your account or specific data by emailing <a href="mailto:berngameshq@gmail.com?subject=Turncat%20deletion%20request">berngameshq@gmail.com</a>. Include your public creator name or game link and what you want removed. Never send passwords or authentication codes. We may need to verify ownership.</p>
 <a href="https://berngames.com/privacy">Privacy policy</a></main></html>`
 return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none';style-src 'unsafe-inline';base-uri 'none';frame-ancestors 'none'",'Referrer-Policy':'no-referrer'}})
}
export async function directory(url:URL,db:any){
 const page=Math.min(1000000,Math.max(1,parseInt(url.searchParams.get('page')||'1',10)||1))
 const remote=await db.prepare('SELECT f.id,f.alias,f.spec FROM tc_feed f JOIN tc_builds b ON b.version=f.version AND b.ready=1 ORDER BY f.updated DESC,f.id LIMIT 51 OFFSET ?').bind((page-1)*50).all()
 const item=(id:string,name:string,alias:string,tags:string[])=>'<li><a href="https://turncat.com/play/'+encodeURIComponent(id)+'">'+esc(name)+'</a><small>'+esc(alias)+' · '+esc(tags.join(' · '))+'</small></li>'
 const games=remote.results.slice(0,50).map((g:any)=>{const s=JSON.parse(g.spec);return item(g.id,s.title,g.alias,s.tags||['arcade'])}).join('')
 const studio=page===1?bundled.map(g=>item(g.id,g.name,'Bern Games',g.tags)).join(''):''
 const links=(page>1?'<a href="?page='+(page-1)+'">Previous page</a> ':'')+(remote.results.length>50?'<a href="?page='+(page+1)+'">Next page</a>':'')
 return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Game directory · Turncat</title><style>body{background:#faf7ef;color:#1c1929;font:17px system-ui;margin:auto;padding:28px 20px;max-width:42em}a{font-weight:750;color:#4228bf;text-underline-offset:3px}ul{padding:0}li{list-style:none;border-top:1px solid #dcd6cc;padding:14px 0}small{display:block;margin-top:.3rem;color:#4b465b}</style><main><a href="/">Turncat</a><h1>Game directory</h1><p>Open a game to play. Creator games are reviewed for ages 13 and up. Tap a creator’s profile in the player to report a game or block its publisher.</p><ul>'+games+studio+'</ul><nav>'+links+'</nav><a href="/build/">Upload a game</a></main></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",'Referrer-Policy':'no-referrer','Cache-Control':'no-store'}})
}
