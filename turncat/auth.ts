import {generateRegistrationOptions, generateAuthenticationOptions, verifyRegistrationResponse, verifyAuthenticationResponse} from '@simplewebauthn/server'
import {isoBase64URL} from '@simplewebauthn/server/helpers'
import {digest} from '../functions/_lib/notes'
import {json} from '../functions/_lib/community'
const cookie='__Host-turncat'
const key=async (request:Request)=>digest(request.headers.get('cookie')?.match(/(?:^|;\s*)__Host-turncat=([a-f0-9-]{36})(?:;|$)/)?.[1]||'')
export async function session(db:any,request:Request){
 return db.prepare("SELECT id,alias FROM tc_creators JOIN tc_auth ON value=id WHERE key=? AND purpose='session' AND expires>? AND suspended=0").bind(await key(request),Date.now()).first()
}
const set=(id:string,ttl:number)=>({'Set-Cookie':cookie+'='+id+'; Secure; HttpOnly; Path=/; SameSite=Strict; Max-Age='+ttl})
export async function auth(request:Request,db:any,b:any){
 const {hostname:rpID,origin}=new URL(request.url)
 const now=Date.now()
 if(b.op==='logout'){
  await db.prepare('DELETE FROM tc_auth WHERE key=?').bind(await key(request)).run()
  return json({ok:true},200,set('',0))
 }
 if(b.op==='start'){
  const register=b.mode==='join'
  const alias='Maker '+crypto.randomUUID().slice(0,8).toUpperCase()
  const options=register?await generateRegistrationOptions({rpName:'Turncat',rpID,userName:alias,
   attestationType:'none',authenticatorSelection:{residentKey:'required',userVerification:'required'}}):
   await generateAuthenticationOptions({rpID,userVerification:'required'})
  const ticket=crypto.randomUUID()
  await db.prepare('INSERT INTO tc_auth VALUES(?,?,?,?)').bind(await digest(ticket),register?'join':'login',JSON.stringify({challenge:options.challenge,alias}),now+180000).run()
  return json({ticket,options})
 }
 const failed=()=>json({error:'Passkey verification failed or expired. Start again on this site.'},401)
 if(typeof b.ticket!=='string'||typeof b.response?.id!=='string')return failed()
 const record=await db.prepare("DELETE FROM tc_auth WHERE key=? AND purpose IN ('join','login') AND expires>? RETURNING purpose,value").bind(await digest(b.ticket),now).first()
 if(!record)return failed()
 const challenge=JSON.parse(record.value)
 const check={response:b.response,expectedChallenge:challenge.challenge,expectedOrigin:origin,expectedRPID:rpID,requireUserVerification:true}
 let owner=''
 if(record.purpose==='join'){
  const reg=await verifyRegistrationResponse(check).catch(()=>null)
  if(!reg?.verified||!reg.registrationInfo)return failed()
  const cred=reg.registrationInfo.credential
  owner=crypto.randomUUID()
  await db.prepare('INSERT INTO tc_creators(id,alias,credential,public_key,counter,joined) VALUES(?,?,?,?,?,?)')
   .bind(owner,challenge.alias,cred.id,isoBase64URL.fromBuffer(cred.publicKey),cred.counter,now).run()
 }else{
  const c=await db.prepare('SELECT * FROM tc_creators WHERE credential=? AND suspended=0').bind(b.response.id).first()
  if(!c)return failed()
  const ok=await verifyAuthenticationResponse({...check,credential:{id:c.credential,publicKey:isoBase64URL.toBuffer(c.public_key),counter:c.counter}}).catch(()=>null)
  if(!ok?.verified)return failed()
  const bump=await db.prepare('UPDATE tc_creators SET counter=? WHERE id=? AND counter=?').bind(ok.authenticationInfo.newCounter,c.id,c.counter).run()
  if(!bump.meta.changes)return failed()
  owner=c.id
 }
 const secret=crypto.randomUUID(),ttl=7*86400
 await db.batch([db.prepare("DELETE FROM tc_auth WHERE key=? AND purpose='session'").bind(await key(request)),
 db.prepare("INSERT INTO tc_auth VALUES(?,'session',?,?)").bind(await digest(secret),owner,now+ttl*1000)])
 return json({ok:true},200,set(secret,ttl))
}
