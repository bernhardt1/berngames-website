import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
const source=path.resolve(process.argv[2]||'../missing')
const dest='games/flickvale'
const read=f=>fs.readFileSync(path.join(source,f))
const manifest=JSON.parse(read('packages.json')),assets=JSON.parse(read('game.assets.json'))
assert.equal(manifest.sdk,1)
assert.equal(createHash('sha256').update(read('play-'+manifest.build+'.js')).digest('hex').slice(0,12),manifest.build)
assert.equal(assets.files.filter(a=>a.file.startsWith('covers/')).length,23)
const files=['index.html','play-'+manifest.build+'.js','sw.js','packages.json','manifest.webmanifest','QR-LICENSES.txt','OFL.txt','THREE-LICENSE.txt','icons/touch.png','icons/192.png','icons/512.png',...manifest.files,...assets.files.map(f=>f.file)]
for(const file of files){
 assert(/^(?:(?:art|covers|music|icons|chunks)\/)?[\w.-]+$/.test(file)&&!file.includes('..'))
 assert(read(file).length>0)
 const out=path.join(dest,file);fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,read(file))
}
fs.writeFileSync(dest+'/game.assets.json',JSON.stringify({files:assets.files.map(({id,file,license,sha256})=>({id,file,license,sha256}))},null,2)+'\n')
console.log('Staged',manifest.build,files.length,'files')
if(fs.existsSync(path.join(source,'build/studio.mjs'))){
 fs.mkdirSync(dest+'/build',{recursive:true})
 for(const f of ['preview.html','index.html','studio.mjs','kit.mjs','preview.mjs','player.mjs','creator.css'])fs.writeFileSync(dest+'/build/'+f,read('build/'+f))
 fs.copyFileSync('node_modules/@simplewebauthn/browser/dist/bundle/index.umd.min.js',dest+'/build/passkey.js')
 fs.copyFileSync('node_modules/@simplewebauthn/browser/LICENSE.md',dest+'/build/passkey-license.txt')
}
