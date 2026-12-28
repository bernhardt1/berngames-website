import {test} from 'node:test'
import assert from 'node:assert/strict'
import {onRequest} from '../functions/api/flickvale'
const url='https://berngames.com/api/flickvale'
const local=new URL(url).origin
async function post(origin:string,body:object){
 const request=new Request(url,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify(body)})
 return (await onRequest({request,env:{}})).status
}
test('Flickvale rejects cross-site activity before any database access',async()=>{
 assert.equal(await post('https://elsewhere.invalid',{game:'storm',action:'play'}),403)
})
test('Flickvale refuses arbitrary destinations and events',async()=>{
 assert.equal(await post(local,{game:'invalid',action:'play'}),400)
 assert.equal(await post(local,{game:'storm',action:'publish'}),400)
})
