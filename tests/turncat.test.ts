import test from 'node:test'
import assert from 'node:assert/strict'
import web from '../turncat/worker'
const env={ASSETS:{fetch:async (req:Request)=>new Response(new URL(req.url).pathname)}}
test('turncat game host keeps paths and canonicalizes invite links',async()=>{
 const call=(path:string)=>web.fetch(new Request(path),env)
 const link=await call('https://www.turncat.com/?invite=abc')
 assert.equal(link.status,308)
 assert.equal(link.headers.get('Location'),'https://turncat.com/?invite=abc')
 assert.equal((await call('http://turncat.com/')).status,308)
 assert.equal((await call('https://turncat.com/api/other')).status,404)
 assert.equal(await (await call('https://turncat.com/sw.js')).text(),'/sw.js')
 assert.equal((await call('https://turncat.com/')).headers.get('cache-control'),'no-cache')
 assert.equal((await web.fetch(new Request('https://turncat.com/api/flickvale',{method:'POST',headers:{origin:'https://elsewhere.example'}}),{...env,DB:{}})).status,403)
})
