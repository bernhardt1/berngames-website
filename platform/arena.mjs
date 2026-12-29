// Only accepted moves, never client-submitted scores. A turn resolves after both picks.
export const ids=['duel','tide','raid']
export const signs={duel:['Slash','Parry','Hex'],raid:['Strike','Wall','Focus'],tide:['Sun','Rose','Leaf','Sky']}
export function start(game,seed=0){
 const s={game,round:0,win:null,life:[6,6],charge:[0,0],log:[],seed,shield:0}
 if(game==='raid'){s.life=[12,27];s.intent=[3,0,5,2,4,1,6,3,0,5,4,7]}
 if(game==='tide'){
  let r=seed
  s.board=Array.from({length:21},()=>((r=Math.imul(1664525,r)+1013904223>>>0)>>>28)%4)
  s.board.push(...s.board.slice().reverse());s.board[0]=s.board[41]=5
  s.owner=s.board.map((_,i)=>i===0?1:i===41?0:-1)
  s.life=[1,1]
 }
 return s
}
export function reach(s,p,v){
 const land=s.owner.flatMap((a,i)=>a===p?[i]:[]),seen=new Set(land)
 const out=[]
 for(const i of seen)for(const j of [i+1,i-1,i+6,i-6]){
  if(s.owner[j]!==-1||seen.has(j)||s.board[j]!==v||Math.abs(i%6-j%6)>1)continue
  seen.add(j);out.push(j)
 }
 return out
}
export function bot(s,p){
 if(s.game==='tide'){
  const pts=signs.tide.map((_,i)=>reach(s,p,i).length)
  return pts.indexOf(Math.max(...pts))
 }
 if(s.game==='raid'){
  const damage=s.intent[s.round]
  return damage>=4?1:damage<2&&s.charge[p]===0?2:0
 }
 return s.round%3===2?(s.log[1-p]+1)%3:Math.floor(Math.random()*3)
}
export function turn(s,a,b){
 if(s.win!==null||![a,b].every(n=>Number.isInteger(n)&&n>=0&&n<signs[s.game].length))return false
 s.log=[a,b]
 if(s.game==='tide'){
  for(const i of [s.round%2,1-s.round%2]){
   for(const j of reach(s,i,s.log[i])){s.owner[j]=i;s.life[i]++}
  }
  if(Math.max(...s.life)>21||s.round>=15||s.life[0]+s.life[1]===42)s.win=s.life[0]===s.life[1]?2:+(s.life[1]>s.life[0])
 }else if(s.game==='duel'){
  if(a===b){s.charge=s.charge.map(v=>Math.min(v+1,2))}
  else{
   const victor=(a+2)%3===b?0:1
   s.life[1-victor]-=2+s.charge[victor];s.charge[victor]=0
  }
  if(Math.min(...s.life)<=0||s.round>=11)s.win=s.life[0]===s.life[1]?2:+(s.life[1]>s.life[0])
 }else{
  let damage=s.intent[s.round]
  for(const [p,x] of s.log.entries()){
   if(x===0){s.life[1]-=2+3*s.charge[p];s.charge[p]=0}
   if(x===1){damage-=4;s.life[1]--}
   if(x===2)s.charge[p]=Math.min(2,s.charge[p]+1)
  }
  if(s.life[1]<=0)s.win=0
  else{s.life[0]-=Math.max(0,damage);if(s.life[0]<=0||s.round>=11)s.win=1}
 }
 s.life=s.life.map(v=>Math.max(0,v));s.round++
 return true
}
