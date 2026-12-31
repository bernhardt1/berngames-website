import {Buffer} from 'node:buffer'
export const partSize=256*1024
export async function readBytes(db:any,build:string,start:number,size:number){
 if(!size)return Buffer.alloc(0)
 const first=Math.floor(start/partSize),last=Math.floor((start+size-1)/partSize)
 const q=await db.prepare("SELECT bytes FROM tc_parts WHERE build=? AND n BETWEEN ? AND ? ORDER BY n").bind(build,first,last).all()
 if(q.results.length!==last-first+1)throw Error('Incomplete package')
 const out=Buffer.concat(q.results.map((x:any)=>Buffer.from(x.bytes,'base64')))
 return out.subarray(start%partSize,start%partSize+size)
}
export async function ticket(db:any,build:string){
 const key=crypto.randomUUID()
 await db.prepare("INSERT INTO tc_previews VALUES(?,?,?)").bind(key,build,Date.now()+3600000).run()
 return key
}
