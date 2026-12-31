import {screen} from './screen'
export const revision='web-1'
export async function review(env:any,id:string){
 const db=env.DB,now=Date.now()
 const stmt=(sql:string,...args:any[])=>db.prepare(sql).bind(...args)
 const task=await stmt("UPDATE tc_versions SET state='checking',updated=?,attempts=attempts+1 WHERE id=? AND (state='queued' OR (state='checking' AND updated<?)) RETURNING *",now,id,now-300000).first()
 if(!task)return
 const update=(state:string,note:string,verdict:string)=>stmt("UPDATE tc_versions SET state=?,note=?,verdict=?,updated=? WHERE id=? AND state='checking' AND attempts=?",state,note,verdict,Date.now(),id,task.attempts)
 try{
  const game=JSON.parse(task.spec)
  const {errors,tags,checked}=await screen(env,task.id,game.title)
  const fail=errors.join(' ').slice(0,800)
  const evidence=JSON.stringify({revision,checked,tags,rule:fail?'return':'pass'})
  if(fail){await update('fix',fail,evidence).run();return}
  // A stale worker or withdrawn, suspended or locked project cannot replace the public game.
  const can="EXISTS(SELECT 1 FROM tc_games g JOIN tc_creators c ON c.id=g.owner JOIN tc_versions t ON t.id=g.latest WHERE g.id=? AND g.locked=0 AND c.suspended=0 AND t.id=? AND t.state='checking' AND t.attempts=?)"
  const ids=[task.game,id,task.attempts]
  await db.batch([
   stmt("UPDATE tc_versions SET state='older' WHERE game=? AND state='live' AND "+can,task.game,...ids),
   stmt('UPDATE tc_games SET live=?,updated=? WHERE id=? AND '+can,id,Date.now(),task.game,...ids),
   stmt("UPDATE tc_versions SET state='live',note='',spec=?,verdict=?,updated=? WHERE id=? AND "+can,JSON.stringify({...game,tags}),evidence,Date.now(),id,...ids),
   update('removed','This project is unavailable. Contact Bern Games.','blocked')
  ])
 }catch(err:any){
  if(/\b429\b|rate limit|too many requests/i.test(String(err?.message))&&Date.now()-task.created<86400000){
   // Capacity delays aren't failed game reviews. The minute sweep tries again.
   await stmt("UPDATE tc_versions SET state='queued',note=?,verdict='busy',updated=?,attempts=attempts-1 WHERE id=? AND state='checking' AND attempts=?",
    'Review is busy. Your game is still in line. No action needed.',Date.now(),id,task.attempts).run()
   return
  }
  console.warn('Studio check incomplete',err?.name,err?.code||'unavailable')
  await update(task.attempts<3?'queued':'error',task.attempts<3?'Automatic retry scheduled.':'Safety check unavailable. Upload this version again.','incomplete').run()
 }
}
export async function sweep(env:any){
 const db=env.DB,now=Date.now()
 await db.prepare('DELETE FROM tc_auth WHERE expires<?').bind(now).run()
 await db.prepare('DELETE FROM tc_previews WHERE expires<?').bind(now).run()
 await db.prepare('DELETE FROM tc_builds WHERE version IS NULL AND created<?').bind(now-86400000).run()
 const {results}=await db.prepare("SELECT id FROM tc_versions WHERE (state='checking' AND updated<?) OR (state='queued' AND updated<?) ORDER BY created LIMIT 12").bind(now-300000,now-20000).all()
 for(const {id} of results){
  await review(env,id)
  if((await db.prepare("SELECT 1 FROM tc_versions WHERE id=? AND state='queued' AND verdict='busy'").bind(id).first()))break
 }
}
