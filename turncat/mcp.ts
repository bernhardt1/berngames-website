import {instructions,schema,starter,pack} from '../games/flickvale/build/kit.mjs'
import {preflight} from './moderate'
import {json} from '../functions/_lib/community'
// Stateless, no privileged operations. Only the creator on the website can authorize publication.
export async function connector(request:Request){
 if(request.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}})
 const url=new URL(request.url),origin=request.headers.get('Origin')
 if(origin&&url.origin!==origin)return new Response(null,{status:403})
 if(!request.headers.get('Content-Type')?.startsWith('application/json'))return new Response(null,{status:415})
 let req:any
 try{const text=await request.text();if(text.length>16000)throw Error();req=JSON.parse(text)}
 catch{return json({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Expected a small JSON request.'}},400)}
 if(!req||req.jsonrpc!=='2.0'||!req.method)return json({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Invalid request'}},400)
 if(req.id===undefined)return new Response(null,{status:202})
 const {id,params,method}=req
 const reply=(result:any)=>json({jsonrpc:'2.0',id,result})
 const error=(code:number,message:string)=>json({jsonrpc:'2.0',id,error:{code,message}})
 if(method==='initialize')return reply({protocolVersion:['2025-11-25','2025-06-18','2025-03-26'].includes(params?.protocolVersion)?params.protocolVersion:'2025-06-18',capabilities:{tools:{listChanged:false}},serverInfo:{name:'turncat',version:'1.0.0'},instructions:'Start with turncat_guide. Preview creates a browser link only. Never request credentials or publish without the creator.'})
 if(method==='ping')return reply({})
 const notes={readOnlyHint:true,destructiveHint:false,idempotentHint:true,openWorldHint:false}
 if(method==='tools/list')return reply({tools:[
  {name:'turncat_guide',description:'Read the current Turncat game specification, example, local playtest steps and creator rules.',inputSchema:{type:'object',properties:{},additionalProperties:false},annotations:notes},
  {name:'turncat_preview',description:'Validate and simulate a Turncat game.json. Return fixes or a playable link for its creator. Does not save or publish anything.',inputSchema:{type:'object',properties:{game:schema},required:['game'],additionalProperties:false},annotations:notes}
 ]})
 if(method!=='tools/call')return error(-32601,'Method not found')
 const result=(text:string,isError=false)=>reply({content:[{type:'text',text}],isError})
 if(params?.name==='turncat_guide')return result(instructions())
 if(params?.name!=='turncat_preview')return error(-32602,'Unknown tool')
 const game=params.arguments?.game
 const report=preflight(game)
 if(report.errors.length)return result(report.errors.join('\n'),true)
 return result('Playtest passed. AI moderation runs at submission. Give this exact link to the creator to play and publish. Anyone with the link can read the draft.\n'+url.origin+'/build/#game='+pack(game)+'\n'+JSON.stringify(report.tests))
}
