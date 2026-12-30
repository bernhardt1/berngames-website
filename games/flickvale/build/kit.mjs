// Turncat game protocol 1. All public visuals and verbs are engine-owned.
export const pieces=['ruby','orange','lime','sky','grape','apple','citrus','slice','lemon','plum','melon','watermelon','frog','bee','penguin','flare']
export const worlds=['garden','lagoon','castle','ruins','candy','grove','cosmos','meteor','glacier','islands','arena','reef']
export const mechanics={
 catch:'Drag to catch the falling treats. Dodge the hazards.',
 pop:'Tap the treats before they float away. Avoid the hazards.',
 sling:'Drag to steer and fire. Clear the incoming wave.',
 pairs:'Flip two tiles at a time. Find the matching pairs.',
 echo:'Watch which tiles light up, then repeat the sequence.',
 dash:'Tap to hop over obstacles and collect the treats.'
}
export const starter={version:1,title:'Berry Rush',hero:'penguin',levels:[
 {mode:'catch',world:'glacier',good:'ruby',bad:'flare',goal:8,seconds:28,speed:2},
 {mode:'dash',world:'grove',good:'apple',bad:'flare',goal:7,seconds:30,speed:3},
 {mode:'pop',world:'garden',good:'lime',bad:'flare',goal:16,seconds:28,speed:4}
]}
export const schema={type:'object',additionalProperties:false,required:['version','title','hero','levels'],properties:{
 version:{type:'integer',enum:[1]},title:{type:'string',minLength:3,maxLength:26,pattern:"^[A-Za-z][A-Za-z0-9 '!-]+$"},
 hero:{type:'string',enum:pieces},levels:{type:'array',minItems:1,maxItems:12,items:{type:'object',additionalProperties:false,
 required:['mode','world','good','bad','goal','seconds','speed'],properties:{
 mode:{type:'string',enum:Object.keys(mechanics)},world:{type:'string',enum:worlds},good:{type:'string',enum:pieces},bad:{type:'string',enum:pieces},
 goal:{type:'integer',minimum:2,maximum:60},seconds:{type:'integer',minimum:12,maximum:90},speed:{type:'integer',minimum:1,maximum:8},
 pattern:{type:'array',minItems:2,maxItems:20,items:{type:'integer',minimum:0,maximum:4}}}}}}}
export const period=l=>({dash:1.58-l.speed*.073,pop:.99-l.speed*.075,catch:1.12-l.speed*.075,sling:1.12-l.speed*.075}[l.mode]||1)
export const capacity=l=>Math.max(0,Math.floor((l.seconds-3.8)/period(l)))
export function inspect(game){
 const errors=[]
 function check(o,s,at){
  if(errors.length>=8)return
  const fail=t=>errors.push(at+' · '+t)
  if(s.enum&&!s.enum.includes(o))return fail('Choose '+s.enum.join(', ')+'.')
  switch(s.type){
   case 'object':
    if(!o||Array.isArray(o)||typeof o!=='object')return fail('Use a JSON object.')
    if(Object.keys(o).some(k=>!Object.hasOwn(s.properties,k)))fail('Remove unrecognized fields. Allowed fields are '+Object.keys(s.properties).join(', ')+'.')
    for(let k of Object.keys(s.properties))if(s.required.includes(k)||Object.hasOwn(o,k))check(o[k],s.properties[k],at+'.'+k)
    break
   case 'array':
    if(!Array.isArray(o)||o.length<s.minItems||o.length>s.maxItems)return fail('Use '+s.minItems+'–'+s.maxItems+' entries.')
    o.forEach((v,i)=>check(v,s.items,at+'['+i+']'));break
   case 'integer':if(!Number.isInteger(o)||o<s.minimum||o>s.maximum)fail('Use a whole number from '+s.minimum+' to '+s.maximum+'.');break
   case 'string':if(s.pattern&&(typeof o!=='string'||o.length<s.minLength||o.length>s.maxLength||!new RegExp(s.pattern).test(o)||o!==o.trim()))fail('Start with a letter. Use 3–26 English letters, digits, spaces, apostrophes, hyphens or !.');break
  }
 }
 check(game,schema,'game')
 if(errors.length)return errors
 if(/(?:\bturncat\b|bern *games|official|admin|support|moderator|[0-9]{5}|https?|www)/i.test(game.title))errors.push('Use an original game title without platform names, contact details or staff labels.')
 game.levels.forEach((l,i)=>{
  const fail=t=>errors.push('Level '+(i+1)+' · '+t)
  if(l.good===l.bad)fail('Use different sprites for treats and hazards.')
  if(l.mode==='pairs'){
   if(l.goal>8)fail('Use 2–8 pairs.')
   if(l.seconds<l.goal*3)fail('Allow at least '+(l.goal*3)+' seconds to find the pairs.')
  }else if(l.mode==='echo'){
   if(l.goal>9)fail('Use 2–9 notes for the final sequence.')
   if(l.seconds<l.goal*(l.goal+1)*.7)fail('Set the timer to at least '+Math.ceil(l.goal*(l.goal+1)*.7)+' seconds for the full sequence.')
  }else if(l.goal>Math.floor(capacity(l)*.8))fail('Set goal to '+Math.floor(capacity(l)*.8)+' or less, or increase seconds. Leave room for misses.')
  if(l.pattern&&['pairs','dash'].includes(l.mode))fail('Remove pattern for this mode.')
 })
 return errors
}
export const pack=game=>btoa(JSON.stringify(game)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
export const unpack=s=>JSON.parse(atob(s.replaceAll('-','+').replaceAll('_','/')))
export function instructions(){
 return [
 'Use Turncat Game Kit 1. Describe your idea in ordinary language. An AI should turn it into one original playable game.json, then help you test and revise it.',
 'Ask the player what they want and discuss the first five seconds. Make an obvious first move, a surprising payoff and a gentle first stage. Limit the first version to 1–3 varied stages. Give the user a downloadable game.json and playable preview or use the Turncat connector. Only the creator decides to publish.',
 'Always supply version 1, title, hero and levels. Each level requires mode, world, good, bad, goal, seconds and speed. Only the declared fields are supported. The renderer, audio, rules, controls and scoring are built in. No general scripts or external assets.',
 ...Object.entries(mechanics).map(([k,v])=>k+' — '+v),
 'Hero and item art choices — '+pieces.join(', ')+'. Good and bad must differ. World choices — '+worlds.join(', ')+'.',
 'Use 1–12 levels, 12–90 seconds, speed 1 (slow) to 8 (fast). Goal is a count from 2–60. Allow spare opportunities. Maximum for action modes = floor(0.8 × floor((seconds − 3.8) / period)). Catch and sling period = 1.12 − 0.075 × speed. Pop = 0.99 − 0.075 × speed. Dash = 1.58 − 0.073 × speed. Pairs goal 2–8 with at least 3 seconds per pair. Echo goal 2–9 with at least 0.7 × goal × (goal + 1) seconds. Optional pattern = 2–20 integers 0–4, a repeating lane sequence left to right or echo pad sequence. Omit for dash and pairs.',
 'Use an original 3–26 character English title. No personal information, copyrighted brands, misleading claims, hateful or adult content, real money, unsafe challenges, contact details, prompts or links. Playable by teens. Follow the full rules on https://turncat.com/build/#rules.',
 'Example to remix',JSON.stringify(starter,null,2),
 'Test using turncat_preview if available. Otherwise download https://turncat.com/build/preview.html and open it locally, then drop in game.json. Play the entire level and verify mistakes, scoring and retries. When asked to publish, offer the link from the preview tool or use Open in Turncat. Never request account credentials. The creator signs in and confirms the exact game on turncat.com.',
 'If a review is returned, explain it, fix the smallest relevant part of the game and return the complete revised JSON. The creator selects Update in My games to retain their original link.'
 ].join('\n\n')
}
