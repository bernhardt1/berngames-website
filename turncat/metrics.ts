export async function catalog(db:any,creator:string,viewer:string,first:string){
 const list=await db.prepare(`WITH valid AS (SELECT f.id,f.alias,f.spec,f.version,f.updated FROM tc_feed f
 JOIN tc_builds b ON b.version=f.version AND b.ready=1
 WHERE (?='' OR f.alias=?) AND NOT EXISTS(SELECT 1 FROM tc_blocks WHERE creator=f.owner AND player=?)
 AND NOT EXISTS(SELECT 1 FROM tc_reports WHERE version=f.version AND reporter=?)),
 pool AS (SELECT *,row_number() OVER(ORDER BY updated DESC) fresh FROM valid)
 SELECT * FROM pool ORDER BY (id=?) DESC,(fresh<=24) DESC,CASE WHEN fresh<=24 THEN updated ELSE random() END DESC LIMIT ?`).bind(creator,creator,viewer,viewer,first,creator?100:48).all()
 return list.results
}
export async function metrics(db:any,rows:any[]){
 if(!rows.length)return []
 const keys=JSON.stringify(rows.map(r=>r.id))
 const {results}=await db.prepare(`WITH selected AS (SELECT value game FROM json_each(?)),
 visits AS (SELECT a.game,a.player,min(a.updated) first,count(*) views,sum(a.taps>0) plays,sum(a.taps) taps,sum(a.seconds) seconds
 FROM fv_activity a JOIN selected USING(game) WHERE a.updated>? GROUP BY a.game,a.player),
 agg AS (SELECT game,sum(views) views,sum(plays) plays,sum(plays>0) started,sum(plays>1) returned,sum(seconds) seconds,sum(taps) taps,
 sum(plays>0 AND EXISTS(SELECT 1 FROM fv_activity t WHERE t.player=v.player AND t.game<>v.game AND t.updated>v.first AND t.taps>0)) next,
 sum(EXISTS(SELECT 1 FROM fv_clears c WHERE c.game=v.game AND c.player=v.player)) clear FROM visits v GROUP BY game)
 SELECT s.game,views,plays,started,returned,seconds,taps,next,clear,
 (SELECT sum(heart) FROM fv_reactions WHERE game=s.game) hearts,(SELECT sum(gold) FROM fv_reactions WHERE game=s.game) gold,
 (SELECT sum(more) FROM fv_reactions WHERE game=s.game) more,(SELECT count(*) FROM fv_posts WHERE game=s.game AND status='public') comments,
 (SELECT sum(saved) FROM fv_marks WHERE game=s.game) saves,(SELECT count(*) FROM fv_shares WHERE game=s.game) shares
 FROM selected s LEFT JOIN agg USING(game)`).bind(keys,Date.now()-30*86400000).all()
 const counters=new Map(results.map(({game,...values}:any)=>[game,Object.fromEntries(Object.entries(values).map(([k,v])=>[k,v||0]))]))
 return rows.map(({fresh,...r}:any)=>({...r,spec:JSON.parse(r.spec),counts:counters.get(r.id)}))
}
