import {pieces,worlds,period,mechanics} from './kit.mjs'
export const guide=l=>mechanics[l.mode]+' '+l.goal+(l.mode==='pairs'?' pairs':l.mode==='echo'?' notes':' points')+' to win.'
// Fixed simulation coordinates, no game-supplied code, URLs or drawing commands.
export function round(game,index,fx=()=>{}){
 const l=game.levels[index],m=l.mode,gap=period(l),fly=m==='dash',fire=m==='sling'
 let seed=(index+11)*329
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const lane=i=>l.pattern?.[i%l.pattern.length]??Math.floor(rng()*5)
 const s={l,m,hero:game.hero,t:0,playing:false,done:0,points:0,hp:3,items:[],shots:[],dust:[],x:180,y:500,pads:[],series:[lane(0)],show:0,hit:-2}
 let next=0,n=0,shot=0,air=0,dx=180,open=[],wait=0,seq=0
 const sound=(k)=>fx(k,s.points)
 function finish(win){if(!s.done){s.done=win?1:-1;sound(win?'win':'fall')}}
 function flash(p,ok=true){
  for(let j=0;j<14;j++){
   const a=rng()*Math.PI*2,d=rng()*145+50
   s.dust.push({x:p.x,y:p.y,vx:Math.sin(a)*d,vy:Math.cos(a)*d,t:.42,color:ok?'#ffe579':'#ff5a77'})
  }
 }
 function score(p){
  flash(p);s.points++;sound('pop')
  if(s.points>=l.goal)finish(true)
 }
 function hurt(p){flash(p,false);s.hit=s.t;s.hp--;sound('stone');if(!s.hp)finish(false)}
 function add(good,id){
  const x=42+lane(id)*69
  s.items.push({id,good,x:fly?399:x,y:fly?(good?380:500):m==='pop'?440+rng()*80:80,
   r:good?30:25,art:good?l.good:l.bad})
 }
 if(m==='pairs'){
  const arts=[l.good,l.bad,...pieces.filter(x=>x!==l.bad&&x!==l.good)].slice(0,l.goal)
  const deck=arts.concat(arts),cols=deck.length<=6?2:deck.length<=12?3:4,rows=Math.ceil(deck.length/cols)
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
  s.pads=deck.map((art,i)=>({art,r:36,x:180+(i%cols-(cols-1)/2)*82,y:315+(Math.floor(i/cols)-(rows-1)/2)*93}))
 }else if(m==='echo'){
  s.pads=Array.from({length:5},(_,i)=>({x:180+111*Math.sin(i*1.257),y:302-111*Math.cos(i*1.257),r:42,art:pieces[i]}))
 }else{add(true,n++);next=gap;if(!fly)s.items[0].y=m==='pop'?360:166}
 const beat=.76-.04*l.speed
 let last=-1
 function replay(){s.show=s.t+beat*s.series.length+.16;seq=0;last=-1}
 function input(type,x,y){
  if(s.done||!Number.isFinite(x+y))return
  if(!s.playing){
   if(type!=='down')return
   s.playing=true
   if(m==='echo'){replay();return}
  }
  if(fire||m==='catch'){if(type==='down'||type==='move')dx=Math.min(329,Math.max(31,x));return}
  if(type!=='down')return
  if(fly){if(!air){air=.79;sound('tap')}return}
  const p=(m==='pop'?s.items:s.pads).find(p=>!p.gone&&Math.hypot(x-p.x,y-p.y)<p.r+10)
  if(!p||wait>0)return
  if(m==='pop'){p.gone=true;p.good?score(p):hurt(p);return}
  if(m==='pairs'){
   if(p.open)return
   p.open=true;open.push(p);sound('tap')
   if(open.length===2){
    if(open[0].art===p.art){open.forEach(q=>q.gone=true);open=[];score(p)}
    else wait=.55
   }
  }else if(s.t>=s.show){
   p.lit=s.t+.23
   if(s.pads.indexOf(p)!==s.series[seq]){hurt(p);replay();return}
   sound('tap');seq++
   if(seq===s.series.length){score(p);s.series.push(lane(s.points));replay()}
  }
 }
 function tick(dt){
  if(!s.playing||s.done)return
  s.t+=dt
  if(s.t>=l.seconds)return finish(false)
  if(wait>0&&(wait-=dt)<=0){open.forEach(p=>p.open=false);open=[]}
  for(let p of s.dust){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=450*dt;p.t-=dt}
  s.dust=s.dust.filter(p=>p.t>0)
  if(m==='pairs')return
  if(m==='echo'){
   if(s.show>s.t){
    const k=s.series.length-Math.ceil((s.show-s.t-.16)/beat)
    if(k!==last&&k<s.series.length){s.pads[s.series[k]].lit=s.t+beat*.67;sound('tap');last=k}
   }
   return
  }
  if(s.t>=next){
   add(true,n++)
   if(!fly&&n%3===0){
    let good=s.items.at(-1)
    add(false,n+9)
    const bad=s.items.at(-1)
    bad.x=good.x<180?good.x+138:good.x-138
   }
   next+=gap
  }
  if(fly){
   if(n%3===0&&next-s.t<gap*.5&&!s.items.some(q=>!q.good&&q.id===n))add(false,n)
   s.x=68;air=Math.max(0,air-dt);s.y=500-140*Math.sin(air/.79*Math.PI)
  }else s.x+=Math.min(1,dt*17)*(dx-s.x)
  if(fire&&s.t>=shot){s.shots.push({x:s.x,y:s.y-34});shot=s.t+.145}
  for(const b of s.shots)b.y-=dt*610
  for(let p of s.items){
   if(p.gone||s.done)continue
   if(fly)p.x-=dt*(242+18*l.speed)
   else p.y+=dt*(m==='pop'?-1:1)*(112+18*l.speed)
   if(fire&&p.good){
    const b=s.shots.find(b=>!b.gone&&Math.hypot(b.x-p.x,b.y-p.y)<p.r+6)
    if(b){b.gone=p.gone=true;score(p);continue}
   }
   if(m!=='pop'&&Math.hypot(s.x-p.x,s.y-p.y)<p.r+21){
    p.gone=true
    if(p.good&&!fire)score(p);else hurt(p)
   }
  }
  s.shots=s.shots.filter(b=>!b.gone&&b.y>50)
  s.items=s.items.filter(p=>!p.gone&&p.x>-32&&p.y>44&&p.y<566)
 }
 return {s,input,tick}
}
const cache=new Map()
function sprite(key,base){
 let id=base+key
 if(!cache.has(id)){let im=new Image();im.src=globalThis.turncatArt?.[key]||base+key+'.png';cache.set(id,im)}
 let im=cache.get(id);return im.complete&&im.naturalWidth?im:null
}
export function paint(ctx,s,w,h,base='./art/'){
 const {l,m,t}=s,world=worlds.indexOf(l.world),bg=sprite('worlds'+(1+(world>>2)),base),tiles=sprite('pieces',base)
 const c=ctx
 c.save();c.scale(w/360,h/640);c.fillStyle='#262142';c.fillRect(0,0,360,640)
 if(bg)c.drawImage(bg,world%4*bg.width/4+5,0,bg.width/4-10,bg.height,0,0,360,640)
 const wash=c.createLinearGradient(0,0,0,640)
 wash.addColorStop(0,'#10102b91');wash.addColorStop(.38,'#17152c08');wash.addColorStop(1,'#15112d9e')
 c.fillStyle=wash;c.fillRect(0,0,360,640)
 function tile(a,x,y,r){
  if(!tiles)return
  const i=pieces.indexOf(a),u=tiles.width/4,v=tiles.height/4
  c.drawImage(tiles,i%4*u,Math.floor(i/4)*v,u,v,x-r,y-r,2*r,2*r)
 }
 function block(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,15);c.fill()}
 function label(str,x,y,size,col='white'){
  c.fillStyle=col;c.font='900 '+size+'px Nunito, system-ui';c.textAlign='center';c.textBaseline='middle'
  c.lineJoin='round';c.lineWidth=5;c.strokeStyle='#211a45bd';c.strokeText(str,x,y);c.fillText(str,x,y)
 }
 const blink=!s.playing&&!matchMedia('(prefers-reduced-motion: reduce)').matches?Math.sin(performance.now()*.003)*4:0
 if(m==='dash'){block(0,530,360,8,'#fff1c6')}
 for(let p of s.pads){
  if(p.gone)continue
  const lit=p.lit>t,side=p.r*2
  block(p.x-p.r,p.y-p.r+5,side,side,'#201944bd')
  block(p.x-p.r,p.y-p.r,side,side,lit?'#ffe575':'#fbf3feef')
  if(m==='pairs'&&!p.open)label('?',p.x,p.y,32,'#b299ff')
  else tile(p.art,p.x,p.y,lit?p.r+7:p.r-5)
 }
 if(m==='echo')label(!s.playing?'Tap to start':s.show>t?'Watch':'Your turn',180,300,16)
 for(let p of s.items){
  if(p.gone)continue
  if(!p.good){c.strokeStyle='#ff2c56';c.lineWidth=4;c.beginPath();c.arc(p.x,p.y,p.r+3,0,7);c.stroke()}
  tile(p.art,p.x,p.y+blink,p.r)
  if(!p.good)label('×',p.x+p.r-3,p.y-p.r+4,20,'#ff4463')
 }
 if(!s.playing&&!s.pads.length){
  for(let i=0;i<3;i++)tile(l.good,64+i*115,89+(i%2)*24-blink,19)
 }
 for(let p of s.shots)block(p.x-4,p.y-9,8,21,'#ffffa0')
 if(!s.pads.length&&m!=='pop'){
  c.fillStyle='#1e113964';c.beginPath();c.ellipse(s.x,535,39,8,0,0,7);c.fill()
  tile(s.hero,s.x,s.y+blink,47)
 }
 for(let p of s.dust){c.globalAlpha=Math.min(1,p.t*4);block(p.x,p.y,8,8,p.color)}
 c.globalAlpha=1
 if(s.t-s.hit<.14){c.fillStyle='#ff43645c';c.fillRect(0,0,360,640)}
 label(s.points+' / '+l.goal,67,52,24,'#ffeb94')
 label(Math.ceil(l.seconds-t)+'s',302,52,22)
 if(m!=='pairs')label('♥'.repeat(s.hp),184,52,20,'#ff6480')
 if(!s.playing){
  const msg={pop:'Pop the treats',catch:'Drag to catch',sling:'Drag to aim',dash:'Tap to jump',pairs:'Match the pairs',echo:'Repeat the lights'}[m]
  block(72,565,216,44,'#171330d9');label(msg,180,588,19)
 }
 c.restore()
}

// Simulate the same rules the browser uses. No model or creator code runs here.
export function testPlay(game,index){
 const {s,tick,input}=round(game,index)
 const tap=(p={x:180,y:500})=>input('down',p.x,p.y)
 const m=s.m
 tap(s.items[0])
 let next=0,last=-1,seq=0
 for(let frame=0;frame<=30*s.l.seconds&&!s.done;frame++){
  const t=s.t
  if(t>=next){
   if(m==='pairs'){
    const first=s.pads.find(p=>!p.gone)
    if(first)tap(s.pads.find(p=>p.art===first.art&&!p.gone&&!p.open))
   }else if(m==='echo'){
    if(s.show!==last){last=s.show;seq=0}
    if(t>s.show)tap(s.pads[s.series[seq++]])
   }else if(m==='pop'){
    const p=s.items.find(p=>p.good&&!p.gone);if(p)tap(p)
   }else if(m==='dash'){
    if(s.items.some(p=>p.x>68&&p.x<=68+(.37*(242+18*s.l.speed))))tap()
   }else{
    const p=s.items.find(p=>p.good&&!p.gone)
    let x=p?.x??180
    if(m==='sling'){
     const danger=s.items.filter(p=>!p.good&&p.y>397&&p.y<549)
     if(danger.some(p=>Math.abs(p.x-x)<65)) x=[42,111,180,249,318].filter(a=>danger.every(p=>Math.abs(p.x-a)>65)).sort((a,b)=>Math.abs(a-x)-Math.abs(b-x))[0]??x
    }
    input('move',x,500)
   }
   next=t+(['pairs','echo','pop'].includes(m)?.21:.04)
  }
  tick(1/30)
 }
 return {stage:index+1,won:s.done===1,time:Math.ceil(s.t),score:s.points,goal:s.l.goal}
}
