import {instructions,schema,inspect} from '../games/flickvale/build/format.mjs'
import {json} from '../functions/_lib/community'
// Stateless, no privileged operations. Only the creator on the website can authorize publication.
export async function connector(request:Request){
 if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}})
 const url=new URL(request.url),origin=request.headers.get('Origin')
 if(origin&&url.origin!==origin)return new Response(null,{status:403})
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))return new Response(null,{status:415})
 let req:any
 try{const text=await request.text();if(text.length>96000)throw Error();req=JSON.parse(text)}
 catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Expected a small JSON request.'}},400)}
 if(!req||req.jsonrpc!=='2.0'||!req.method)return json({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Invalid request'}},400)
 if(req.id===undefined)return new Response(null,{status:202})
 const {id,params,method}=req
 const reply=(result:any)=>json({jsonrpc:'2.0',id,result})
 const error=(code:number,message:string)=>json({jsonrpc:'2.0',id,error:{code,message}})
 if(method==='initialize')return reply({protocolVersion:['2025-11-25','2025-06-18','2025-03-26'].includes(params?.protocolVersion)?params.protocolVersion:'2025-06-18',capabilities:{tools:{listChanged:false}},serverInfo:{name:'turncat',version:'1.0.0'},instructions:'Start with turncat_guide. Check the file inventory. The human uploads the finished web game on Turncat. Never request credentials or publish without the creator.'})
 if(method==='ping')return reply({})
 const notes={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
 if(method==='tools/list')return reply({tools:[
  {name:'turncat_guide',description:'Read the web export constraints, local testing steps and publishing policy.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:notes},
  {name:'turncat_check',description:'Check paths and sizes for a finished game export before the creator uploads it. Send an inventory only. Does not run code or submit.',inputSchema:schema,annotations:notes}
 ]})
 if(method!=='tools/call')return error(-32601,'Method not found')
 const result=(text:string,isError=false)=>reply({content:[{type:'text',text}],isError})
 if(params?.name==='turncat_guide')return result(instructions())
 if(params?.name!=='turncat_check')return error(-32602,'Use turncat_check with a list of paths and byte sizes.')
 const errors=inspect(params.arguments||{})
 return errors.length?result(errors.join('\n'),true):result('Inventory fits. Test the real build on a phone and upload the HTML or ZIP at '+url.origin+'/build/. The service checks actual files and reviews the playable game.')
}
