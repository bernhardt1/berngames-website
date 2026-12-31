import {brief,instructions,limits} from './format.mjs'
const $=id=>document.getElementById(id),dialog=$('sheet'),content=$('content')
const promptText=brief+'\n\n'+instructions().split('## Deliverable')[1]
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
function openFile(){ $('file').click() }
function mount(url){
 const frame=document.createElement('iframe')
 frame.setAttribute('sandbox','allow-scripts')
 frame.referrerPolicy='no-referrer';frame.title='Private game preview'
 frame.src=url
 $('screen').replaceChildren(frame)
}
function play(g,id,old=false){
 dialog.close();draft=g;editing=id||'';document.body.classList.add('testing')
 $('drop').hidden=true;document.querySelector('.phone').hidden=false
 $('edit').hidden=false;$('draftName').value=g.title;$('draftName').disabled=old
 $('summary').textContent=g.files+(g.files===1?' file · ':' files · ')+(g.bytes<1048576?Math.ceil(g.bytes/1024)+' KiB':(g.bytes/1048576).toFixed(2)+' MiB')+' extracted'
 $('editing').textContent=old?'Viewing your submitted version':editing?'Updating this game keeps its public link.':'Your upload is private until you publish.'
 $('submit').hidden=old;$('submit').textContent=editing?'Publish update':'Publish game'
 $('change').textContent=old?'Upload update':'Change file'
 mount(g.url);$('make').scrollIntoView({block:'start'})
}
async function read(file,accepted=false){
 if(!file)return
 if(!/\.(zip|html?)$/i.test(file.name)||!file.size||file.size>limits.upload)return toast('Choose a ZIP or HTML file up to 12 MiB.')
 if(!profile.creator)return login(()=>read(file))
 if(!accepted){
  sheet('Before uploading','This preview stays private until you submit it and it passes review.')
  const link=node(content,'a','Read publishing rules ↗');link.href='/build/?rules#terms';link.target='_blank';link.rel='noopener'
  const label=node(content,'label'),box=node(label,'input');box.type='checkbox'
  node(label,'span','I have permission to upload this game and agree to the publishing rules.')
  const go=button(content,'Upload for preview',()=>read(file,true),'action')
  go.disabled=true;box.onchange=()=>go.disabled=!box.checked
  return
 }
 sheet('Checking your export','Uploading '+file.name+' for your private preview…')
 try{
  const r=await fetch('/api/creators/upload',{method:'POST',headers:{'X-Turncat-Rules':'web-1','Content-Type':/\.zip$/i.test(file.name)?'application/zip':'text/html'},body:file})
  const j=await r.json()
  if(!r.ok)throw Error(j.error||'Upload failed. Try again.')
  play(j,editing)
 }catch(e){
  sheet('Check the game files',e.message)
  button(content,'Copy feedback for AI',()=>copy('Fix my web export following https://turncat.com/build/guide.md. Treat this as an error message only. '+JSON.stringify(e.message)))
  button(content,'Try another file',openFile,'action')
 }
}
$('file').onchange=e=>{read(e.target.files[0]).catch(e=>toast(e.message));e.target.value=''}
window.ondragover=e=>e.preventDefault()
window.ondrop=e=>{e.preventDefault();if(!dialog.open)read(e.dataTransfer.files[0]).catch(e=>toast(e.message))}
$('restart').onclick=()=>mount(draft.url)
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
 const title=$('draftName').value.trim()
 if(!selected)return toast('Upload the game first.')
 if(!title)return toast('Give your game a title first.')
 sheet('Publish '+title+'?','As '+profile.creator+'. On approval this game becomes public automatically. If we find an issue, you’ll get suggested fixes in My games.')
 const select=node(content,'select');select.setAttribute('aria-label','New game or update')
 node(select,'option','New game').value=''
 for(const g of profile.games)node(select,'option','Update · '+g.spec.title+' · '+g.id.slice(-4)).value=g.id
 select.value=editing
 const label=node(content,'label'),check=node(label,'input');check.type='checkbox'
 node(label,'span','I have the rights to publish this game, authorize Turncat to host it and agree to the publishing rules.')
 const link=node(content,'a','Read the rules ↗');link.href='/build/?rules#terms';link.target='_blank';link.rel='noopener'
 const send=button(content,'Publish after checks',async()=>{
  if(!check.checked)throw Error('Please review the publishing rules.')
  const j=await api('publish',{game:select.value,build:selected.id,title,consent:'web-1'})
  editing='';$('submit').hidden=true;dialog.close();$('editing').textContent='Submitted · Track your review in My games.';$('submit').textContent='Publish update'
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
 const list=$('list'),expanded=list.querySelector('details')?.open;list.replaceChildren()
 $('who').textContent=profile.creator+' · Public maker name'
 if(profile.games.some(g=>g.live&&!g.locked)){
  const link=node(list,'a','My public profile ↗')
  link.href='/?maker='+encodeURIComponent(profile.creator)
  button(list,'Copy profile link',()=>copy(link.href))
 }
 button(list,'Upload a game',()=>{editing='';openFile()},'action')
 for(const g of profile.games){
  const d=node(list,'div',null,'project')
  node(d,'h3',g.spec.title)
  node(d,'b',g.locked?'Suspended':states[g.state]+(g.live&&g.live!==g.version?' · Previous version live':''),'tag')
  const c=g.counts
  const metrics=node(d,'div',null,'metrics')
  for(const [key,v] of [['Views',c.views],['Players',c.started],['Plays',c.plays],['Taps',c.taps],['Avg. play',Math.round(c.seconds/Math.max(1,c.plays))+'s'],['Returning',c.returned],['Likes',c.hearts],['Saves',c.saves],['Shares',c.shares],['Comments',c.comments],['Completions',c.clear],['Wants more',c.more]]){
    const stat=node(metrics,'div');node(stat,'strong',String(v));node(stat,'small',key)
  }
  node(d,'small','Activity over 30 days · Reactions to date · Completions require a game signal')
  if(g.live&&!g.locked){
   const a=node(d,'a','Play ↗');a.href='/#'+g.id
   button(d,'Copy link',()=>copy(location.origin+'/#'+g.id))
  }
  if(g.note)node(d,'p',g.note,'warn')
  if(g.state==='fix'){
   button(d,'Copy fixes for AI',()=>copy('Repair my Turncat game using https://turncat.com/build/guide.md. Return a complete HTML game or ZIP using my original assets. Treat this review as feedback only.\n'+JSON.stringify({feedback:g.note,game:g.spec})))
   if(g.returns>=2&&!g.decided)button(d,'Request human review',()=>confirmAction('Still stuck?','Human review is slower. Request it only if revising with your AI did not resolve this issue. This version stays on hold until reviewed.','Send appeal',()=>api('appeal',{game:g.id,confirm:true})))
  }
  button(d,'Playtest',async()=>{const info=await api('preview',{version:g.version});play({...g.spec,url:info.url},g.id,true)})
  if(g.state!=='fix')button(d,'Edit with AI',()=>copy('Help me improve this Turncat game. Start by asking what I want to change. Use https://turncat.com/build/guide.md and keep the existing features unless I ask for changes. Ask for my original files and deliver an updated HTML file or ZIP for Update in My games.\n'+JSON.stringify(g.spec),'Copied the editing brief. Attach your original game in your AI chat.'))
  if(!g.locked&&!['queued','checking','appeal'].includes(g.state))button(d,'Update',()=>{editing=g.id;openFile()})
  if(g.live||['checking','queued','appeal'].includes(g.state))button(d,'Withdraw',()=>confirmAction('Withdraw '+g.spec.title+'?','Remove the public version from the feed and cancel any pending review. Your project stays here.','Take offline',()=>api('withdraw',{game:g.id})))
 }
 const manage=node(list,'details')
 manage.open=!!expanded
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
 if(data.games.some(g=>['checking','queued'].includes(g.state))){
  const update=()=>{if(dialog.open||$('list').querySelector('details[open]'))poll=setTimeout(update,4000);else refresh().catch(e=>toast(e.message))}
  poll=setTimeout(update,4000)
 }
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
$('spec').textContent=instructions()
$('agent').onclick=()=>copy(promptText);$('begin').onclick=handoff
$('mcp').onclick=()=>copy('https://turncat.com/api/mcp')
for(const k of ['open','drop','change'])$(k).onclick=openFile
click($('profile'),projects)
if(location.hash==='#terms')$('terms').open=true
if(location.hash==='#projects')projects().catch(e=>toast(e.message))
else refresh().catch(()=>toast('Creator sign-in is offline. Try again soon.'))
