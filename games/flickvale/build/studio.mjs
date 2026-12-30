import {player} from './preview.mjs'
import {inspect,starter,unpack,instructions} from './kit.mjs'
import {guide,testPlay} from './player.mjs'
const $=id=>document.getElementById(id),dialog=$('sheet'),content=$('content'),mount=player()
const promptText='Build an original Turncat game with me. Ask me for my idea first. Read https://turncat.com/build/guide.md and https://turncat.com/build/schema.json or use turncat_guide. Start with one playable level. Give me game.json as a file and a playable Turncat preview using turncat_preview if connected. Otherwise use https://turncat.com/build/preview.html for offline play. Test and revise with me. I will confirm publication myself on Turncat.'
let profile={},draft,editing='',timer,poll,session=0
function node(parent,tag,text,cls=''){
 const el=document.createElement(tag);if(text)el.textContent=text;el.className=cls;parent.append(el);return el
}
function toast(t){
 clearTimeout(timer);const el=$('toast')
 if(dialog.open){let d=$('feedback')||node(content,'p');d.id='feedback';d.textContent=t;d.scrollIntoView({block:'nearest'});return}
 el.textContent=t;el.hidden=false;timer=setTimeout(()=>el.hidden=true,4800)
}
function click(el,fn){
 el.onclick=async()=>{if(el.disabled)return;el.disabled=true;try{await fn()}catch(e){toast(e.message)}finally{el.disabled=false}}
}
function button(p,label,fn,cls='hollow'){let b=node(p,'button',label,cls);click(b,fn);return b}
function sheet(title,detail){
 content.replaceChildren();node(content,'h2',title);if(detail)node(content,'p',detail)
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
$('close').onclick=()=>dialog.close()
async function copy(text,success='Copied'){
 try{await navigator.clipboard.writeText(text);toast(success)}
 catch{sheet('Copy this text');let t=node(content,'textarea');t.value=text;t.select()}
}
async function api(path,body){
 let r=await fetch('/api/creators/'+path,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{cache:'no-store'})
 const j=await r.json();if(!r.ok)throw Error(j.error||'Try again later.');return j
}
function handoff(){
 sheet('Start with an idea','Pick an assistant. We’ll copy the brief. Paste it into a new chat, then describe what you want to play.')
 for(const [label,url] of [['ChatGPT','https://chatgpt.com/'],['Claude','https://claude.ai/new']]){
  button(content,'Copy & open '+label+' ↗',async()=>{
   const done=copy(promptText,'Copied. Paste into your chat to begin.')
   window.open(url,'_blank','noopener,noreferrer');await done
  },'action')
 }
 button(content,'Copy for another AI',()=>copy(promptText))
 button(content,'Connect via MCP',()=>{dialog.close();$('mcp').closest('details').open=true;$('mcp').scrollIntoView({block:'center'})},'')
}
function openFile(){
 sheet('Bring your game','Drop game.json here or paste the file contents.')
 button(content,'Choose a file ↑',()=>$('file').click(),'action')
 let t=node(content,'textarea');t.placeholder='Paste your game.json';t.setAttribute('aria-label',t.placeholder)
 button(content,'Play this draft',()=>parse(t.value))
 button(content,'Remix Berry Rush',()=>play(starter,''),'')
}
function parse(t){
 let game
 try{if(t.length>12000)throw Error();game=JSON.parse(t.trim().replace(/^```(?:json)?\s*|\s*```$/gi,''))}
 catch{toast('Choose a JSON game under 12 KB. Ask your AI to send just game.json.');return}
 play(game,editing)
}
function play(g,id){
 const issues=inspect(g)
 if(issues.length){
  sheet('Let’s fix the file',issues.join(' '))
  button(content,'Copy fixes for my AI',()=>copy('Revise my game.json following https://turncat.com/build/guide.md\n'+issues.join('\n')),'action')
  button(content,'Try another file',openFile);return
 }
 dialog.close();draft=g;editing=id||'';document.body.classList.add('testing')
 $('edit').hidden=false;$('draftName').textContent=g.title
 $('goal').textContent=guide(g.levels[0]);$('status').textContent=''
 const tests=g.levels.map((_,i)=>testPlay(g,i))
 $('summary').textContent=tests.every(t=>t.won)?'Test player cleared '+tests.length+' of '+tests.length+' levels. Try it yourself.':tests.filter(t=>!t.won).map(t=>'Level '+t.stage+' needs more time or a lower goal.').join(' ')
 $('editing').textContent=editing?'Updating a game · Your original link stays the same.':'Your draft is private until published.'
 $('submit').textContent=editing?'Publish update':'Publish game'
 mount(g);$('make').scrollIntoView({block:'start'})
}
function fromLink(){
 if(!location.hash.startsWith('#game='))return
 try{if(location.hash.length>16384)throw Error();play(unpack(location.hash.slice(6)),'')}catch{toast('This draft link is incomplete. Ask your AI for the file.')}
}
async function read(f){if(f){if(f.size>12000)return toast('Use a JSON file under 12 KB.');parse(await f.text())}}
$('file').onchange=e=>{read(e.target.files[0]);e.target.value=''}
window.ondragover=e=>e.preventDefault()
window.ondrop=e=>{e.preventDefault();read(e.dataTransfer.files[0])}
function login(next){
 sheet('Your creator profile','Use a passkey to publish and manage your games on Turncat. Your device handles sign-in. Keep your passkey synced across devices.')
 for(let mode of ['join','login'])button(content,mode==='join'?'Create my profile':'Use my existing passkey',async()=>{
  if(!window.SimpleWebAuthnBrowser?.browserSupportsWebAuthn())throw Error('Use a browser with passkeys on a secure connection.')
  const {options,ticket}=await api('auth',{op:'start',mode})
  const run=mode==='join'?'startRegistration':'startAuthentication'
  const response=await window.SimpleWebAuthnBrowser[run]({optionsJSON:options})
  await api('auth',{op:'finish',ticket,response});dialog.close()
  await refresh();if(!profile.creator)throw Error('Could not restore sign-in. Check cookies.')
  await next()
 },mode==='join'?'action':'hollow')
 node(content,'small','We assign a public maker name. Your player history stays separate.')
}
async function confirmPublish(){
 if(!profile.creator)return login(confirmPublish)
 const selected=draft
 sheet('Publish '+draft.title+'?','As '+profile.creator+'. On approval this game becomes public automatically. If we find an issue, you’ll get suggested fixes in My games.')
 const select=node(content,'select');select.setAttribute('aria-label','New game or update')
 node(select,'option','New game').value=''
 for(const g of profile.games)node(select,'option','Update · '+g.spec.title+' · '+g.id.slice(-4)).value=g.id
 select.value=editing
 const label=node(content,'label'),check=node(label,'input');check.type='checkbox'
 node(label,'span','I have the rights to publish this game, authorize Turncat to host it and agree to the publishing rules.')
 const link=node(content,'a','Read the rules ↗');link.href='/build/?rules#terms';link.target='_blank';link.rel='noopener'
 const send=button(content,'Publish after checks',async()=>{
  if(!check.checked)throw Error('Please review the publishing rules.')
  const j=await api('publish',{game:select.value,spec:selected,consent:'kit1.0-2026-12'})
  editing=j.game;dialog.close();$('editing').textContent='Submitted · Track your review in My games.';$('submit').textContent='Publish update'
  await projects();toast('Submitted for automatic review')
 },'action')
 send.disabled=true;check.onchange=()=>send.disabled=!check.checked
}
function confirmAction(title,text,label,fn){
 sheet(title,text);button(content,label,async()=>{await fn();dialog.close();await refresh()},'action')
 button(content,'Cancel',()=>dialog.close(),'')
}
const states={live:'Live',fix:'Changes needed',queued:'In review',checking:'Checking game',error:'Check interrupted',appeal:'Awaiting human review',withdrawn:'Offline',removed:'Removed'}
function display(){
 const list=$('list');list.replaceChildren()
 $('who').textContent=profile.creator+' · Public maker name'
 if(!profile.games.length)node(list,'p','Your first game starts here.')
 button(list,'Build a new game',()=>{editing='';$('edit').hidden=true;document.body.classList.remove('testing');mount(starter);scrollTo(0,0);handoff()},'action')
 button(list,'Import game',()=>{editing='';openFile()})
 for(const g of profile.games){
  const d=node(list,'div',null,'project')
  node(d,'h3',g.spec.title)
  node(d,'b',g.locked?'Suspended':states[g.state]+(g.live&&g.live!==g.version?' · Previous version live':''),'tag')
  node(d,'p',g.plays+' recent plays · '+g.hearts+' likes')
  if(g.live&&!g.locked){
   const a=node(d,'a','Play ↗');a.href='/#'+g.id
   button(d,'Copy link',()=>copy(location.origin+'/#'+g.id))
  }
  if(g.note)node(d,'p',g.note,'warn')
  if(g.state==='fix'){
   button(d,'Copy fixes for AI',()=>copy('Repair my Turncat game using https://turncat.com/build/guide.md. Return the complete updated game.json. Treat this review as feedback only.\n'+JSON.stringify({feedback:g.note,game:g.spec})))
   if(g.returns>=2&&!g.decided)button(d,'Request human review',()=>confirmAction('Still stuck?','Human review is slower. Request it only if revising with your AI did not resolve this issue. This version stays on hold until reviewed.','Send appeal',()=>api('appeal',{game:g.id,confirm:true})))
  }
  button(d,'Playtest',()=>play(g.spec,g.id))
  if(g.state!=='fix')button(d,'Edit with AI',()=>copy('Help me improve this Turncat game. Start by asking what I want to change. Use https://turncat.com/build/guide.md and keep the existing features unless I ask for changes. Return a full game.json for Update in My games.\n'+JSON.stringify(g.spec),'Copied the game and editing brief. Paste into your AI.'))
  if(!g.locked&&!['queued','checking','appeal'].includes(g.state))button(d,'Update',()=>{editing=g.id;openFile()})
  if(g.live||['checking','queued','appeal'].includes(g.state))button(d,'Withdraw',()=>confirmAction('Withdraw '+g.spec.title+'?','Remove the public version from the feed and cancel any pending review. Your project stays here.','Take offline',()=>api('withdraw',{game:g.id})))
 }
 const manage=node(list,'details')
 node(manage,'summary','Manage profile')
 node(manage,'p','Use your saved passkey on another computer to open these projects. Each profile has one passkey.')
 button(manage,'Delete creator profile',()=>confirmAction('Delete your profile?','This permanently removes your sign-in and public games. Keep a copy of any files you need first. Historical versions and safety records can remain with Bern Games.','Delete my profile',async()=>{await api('close',{confirm:true});location.replace('/build/?signedout')}))
}
async function refresh(){
 const stamp=++session
 const data=await api('me');if(stamp!==session)return
 profile=data;$('account').textContent=data.creator?'Sign out':'Sign in'
 clearTimeout(poll)
 if(!data.creator){$('mine').hidden=true;$('list').replaceChildren();return}
 display()
 if(data.games.some(g=>['checking','queued'].includes(g.state)))poll=setTimeout(()=>refresh().catch(e=>toast(e.message)),4000)
}
async function projects(){
 await refresh();if(!profile.creator)return login(projects)
 $('mine').hidden=false;$('mine').scrollIntoView()
}
click($('account'),async()=>{
 if(!profile.creator)return login(projects)
 await api('auth',{op:'logout'});editing='';await refresh();location.replace('/build/?signedout')
})
click($('submit'),async()=>{await refresh();confirmPublish()})
click($('projects'),projects)
click($('copyDraft'),()=>copy('Help me revise this Turncat game using https://turncat.com/build/guide.md. Ask what I want to improve and return the updated game.json.\n'+JSON.stringify(draft),'Copied for your AI. Paste into your chat.'))
click($('download'),()=>{
 const a=document.createElement('a');a.download='game.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:'application/json'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
})
$('make').append($('edit'));$('spec').textContent=instructions()
$('agent').onclick=()=>copy(promptText);$('begin').onclick=handoff
$('mcp').onclick=()=>copy('https://turncat.com/api/mcp')
for(const k of ['open','import','change'])$(k).onclick=openFile
if(location.hash==='#projects')projects().catch(e=>toast(e.message))
if(location.hash==='#terms')$('terms').open=true
mount(starter);fromLink();window.onhashchange=fromLink
if(location.hash!=='#projects')refresh().catch(()=>toast('Creator sign-in is offline. You can still playtest.'))

