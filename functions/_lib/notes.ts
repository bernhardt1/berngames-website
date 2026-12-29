// Do not retain obvious contact details. This is a best-effort filter, not an anonymity guarantee.
export async function digest(text:string){
 const data=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))
 return [...new Uint8Array(data)].map(n=>n.toString(16).padStart(2,'0')).join('')
}
export function scrub(s:string){
 return s.normalize('NFKC').replace(/[\u0000-\u001f\u007f]/g,' ').replace(/https?:\/\/\S+|[\w.+-]+@[\w.-]+|\b(?:\d[\s()+.-]*){7,}|@\w{2,}/gi,'[removed]').replace(/\s+/g,' ').trim().slice(0,8000)
}
