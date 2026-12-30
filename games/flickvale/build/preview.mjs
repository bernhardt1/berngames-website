import {round,paint} from './player.mjs'
export function player(){
 const $=id=>document.getElementById(id),c=$('play'),ctx=c.getContext('2d')
 let game,index=0,r,audio,prev=0
 function fx(k,n){
  if(!audio)return
  const a=audio,o=a.createOscillator(),g=a.createGain(),t=a.currentTime
  o.type=k==='fall'?'triangle':'sine'
  o.frequency.value=k==='fall'?140:k==='win'?880:320+n%8*42
  o.frequency.exponentialRampToValueAtTime(o.frequency.value*(k==='fall'?.5:1.48),t+.09)
  g.gain.setValueAtTime(.065,t);g.gain.exponentialRampToValueAtTime(.0001,t+.19)
  o.connect(g);g.connect(a.destination);o.start();o.stop(t+.21)
 }
 function load(i){
  index=i%game.levels.length;r=round(game,index,fx)
  $('result').hidden=true;$('name').textContent=game.title
  $('stage').textContent='Level '+(index+1)+' of '+game.levels.length
  $('skip').hidden=game.levels.length===1
 }
 $('restart').onclick=()=>load(index)
 $('skip').onclick=()=>load(index+1)
 $('result').onclick=()=>load(r.s.done>0?index+1:index)
 c.onpointerdown=e=>{
  c.setPointerCapture(e.pointerId)
  try{audio??=new AudioContext();audio.resume()}catch{}
  input('down',e)
 }
 c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))input('move',e)}
 function input(type,e){
  const b=c.getBoundingClientRect()
  r?.input(type,(e.clientX-b.x)*360/b.width,(e.clientY-b.y)*640/b.height)
 }
 function frame(now){
  if(r&&!document.querySelector('dialog[open]')){
   r.tick(Math.min((now-prev)/1000,.05));paint(ctx,r.s,720,1280,'/art/')
   if(r.s.done&&$('result').hidden){
    $('result').textContent=r.s.done<0?'Try again ↺':index+1===game.levels.length?'You won! Play again ↺':'Level cleared! Next →'
    $('result').hidden=false
   }
  }
  prev=now;requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
 return g=>{game=g;load(0)}
}
