import test from 'node:test'
import assert from 'node:assert/strict'
import web from '../turncat/worker'
const env={ASSETS:{fetch:async (req:Request)=>new Response(new URL(req.url).pathname)}}
test('turncat game host keeps paths and canonicalizes invite links',async()=>{
 const call=(path:string)=>web.fetch(new Request(path),env)
 const deletion=await (await call('https://turncat.com/delete-account')).text()
 assert.match(deletion,/Delete my profile/);assert.ok(deletion.includes('/build/#projects')&&deletion.includes('mailto:berngameshq@gmail.com'))
 const ios:any=await (await call('https://turncat.com/.well-known/apple-app-site-association')).json()
 assert.deepEqual(ios.applinks.details[0].appIDs,['HUCPNQCKLK.com.berngames.turncat'])
 const android:any=await (await call('https://turncat.com/.well-known/assetlinks.json')).json()
 assert.equal(android[0].target.package_name,'com.berngames.turncat')
 assert.equal(android[0].target.sha256_cert_fingerprints[0].split(':').length,32)
 const link=await call('https://www.turncat.com/?invite=abc')
 assert.equal(link.status,308)
 assert.equal(link.headers.get('Location'),'https://turncat.com/?invite=abc')
 assert.equal((await call('http://turncat.com/')).status,308)
 assert.equal((await call('https://turncat.com/api/other')).status,404)
 assert.equal(await (await call('https://turncat.com/sw.js')).text(),'/sw.js')
 assert.equal((await call('https://turncat.com/')).headers.get('cache-control'),'no-cache')
 assert.equal((await web.fetch(new Request('https://turncat.com/api/flickvale',{method:'POST',headers:{origin:'https://elsewhere.example'}}),{...env,DB:{}})).status,403)
})
