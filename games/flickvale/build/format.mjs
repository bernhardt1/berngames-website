export const MiB=1048576
export const limits={upload:12*MiB,expanded:24*MiB,file:8*MiB,files:256}
export const types={
 html:'text/html; charset=utf-8',htm:'text/html; charset=utf-8',js:'text/javascript',mjs:'text/javascript',css:'text/css',
 json:'application/json',wasm:'application/wasm',data:'application/octet-stream',bin:'application/octet-stream',
 txt:'text/plain',csv:'text/csv',xml:'application/xml',atlas:'text/plain',glsl:'text/plain',vert:'text/plain',frag:'text/plain',
 png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg',webp:'image/webp',gif:'image/gif',avif:'image/avif',svg:'image/svg+xml',ico:'image/x-icon',
 wav:'audio/wav',mp3:'audio/mpeg',ogg:'audio/ogg',opus:'audio/ogg',m4a:'audio/mp4',aac:'audio/aac',mp4:'video/mp4',webm:'video/webm',
 woff2:'font/woff2',woff:'font/woff',ttf:'font/ttf',otf:'font/otf',
 glb:'model/gltf-binary',gltf:'model/gltf+json',obj:'text/plain',mtl:'text/plain',ktx2:'image/ktx2',basis:'application/octet-stream',pck:'application/octet-stream'
}
export const ext=name=>name.split('.').pop().toLowerCase()
export const safePath=name=>typeof name==='string'&&name.length<=220&&!/[\\:%?#\x00-\x1f\x7f]/.test(name)&&name.split('/').every(v=>v&&v===v.trim()&&!v.startsWith('.')&&!['constructor','prototype','__proto__'].includes(v))
export const schema={type:'object',additionalProperties:false,required:['files'],properties:{
 files:{type:'array',minItems:1,maxItems:limits.files,items:{type:'object',additionalProperties:false,required:['path','bytes'],properties:{path:{type:'string'},bytes:{type:'integer',minimum:0}}}},
 archiveBytes:{type:'integer',minimum:1},title:{type:'string'}
}}
export function inspect({files,archiveBytes,title}={}){
 const errors=[],seen=new Set()
 if(!Array.isArray(files)||files.length===0||files.length>limits.files)return ['Include 1 to 256 files in your exported game.']
 if(archiveBytes!=null&&(!Number.isSafeInteger(archiveBytes)||archiveBytes<=0||archiveBytes>limits.upload))errors.push('Keep the upload at or below 12 MiB.')
 let total=0
 for(const row of files){
  const path=row?.path,bytes=row?.bytes
  if(!safePath(path)){errors.push('Use simple relative paths with no hidden files, traversal, URL escapes or special URL characters.');continue}
  if(seen.has(path.toLowerCase()))errors.push('Rename duplicate file '+path+'.')
  seen.add(path.toLowerCase())
  if(!Object.hasOwn(types,ext(path)))errors.push('Remove or convert unsupported file '+path+'.')
  if(!Number.isSafeInteger(bytes)||bytes<0||bytes>limits.file)errors.push(path+' must be at most 8 MiB.')
  if(typeof bytes==="number")total+=bytes
  if(["png","jpg","jpeg","webp"].includes(ext(path))&&bytes>4*MiB)errors.push(path+" must be compressed to 4 MiB or less for review.")
 }
 if(!files.some(f=>f?.path==='index.html'&&f.bytes))errors.push('Put a nonempty index.html at the root of the ZIP.')
 if(total>limits.expanded)errors.push('Reduce the extracted build to 24 MiB or less.')
 if(title!=null&&(typeof title!=='string'||!title.trim()||title.length>60||/[<>\x00-\x1f\u202a-\u202e\u2066-\u2069]/u.test(title)))errors.push('Use a plain title of 1–60 characters.')
 return errors.slice(0,8)
}
export const brief='Help me build or package my own game for Turncat. If I have a game, preserve my design, engine, code and assets. Otherwise ask me about my idea first. Read https://turncat.com/build/guide.md or use turncat_guide. Playtest locally with touch controls. Deliver one finished HTML file or a ZIP with index.html and all dependencies. I will upload it at https://turncat.com/build/ and approve publication.'
export function instructions(){return [
 '# Publishing a game on Turncat',
 brief,
 'Turncat hosts finished web games. Any genre, engine, art direction, gameplay, length, level structure or scoring system works if its browser export runs inside the player below. There is no asset pack, required SDK, level schema, or mandatory AI assistant. Do not ask for a Turncat password or passkey.',
 '## Deliverable',
 'One self-contained .html file or a ZIP with index.html at its root. A single enclosing folder is recognized. Give the page a descriptive <title> up to 60 characters. Studio reads it automatically and the creator can edit it. No manifest, thumbnail or separate asset submission. Include your own assets and all runtime dependencies. Supported file extensions are '+Object.keys(types).join(', ')+'.',
 '12 MiB maximum upload, 24 MiB extracted, 8 MiB per file, 256 files. One MiB is 1,048,576 bytes. PNG, JPEG and WebP each have a 4 MiB review limit. Keep images under 16 megapixels, audio clips up to five minutes and videos up to one minute. Use ordinary ZIP compression and relative paths with forward slashes, matching case, no hidden paths or URL escapes. Skip project source folders, build caches, credentials, executable installers, source maps and nested archives. Never include secrets in browser code. Assume players can see the published files.',
 '## Runtime and testing',
 'Make the game responsive to its frame, especially narrow portrait screens. Use touch or pointer controls. Keep UI in the visible area and treat resize as normal. Start audio only after user input. Test in Chrome and Safari. Avoid relying on hover, mandatory keyboards, fullscreen or fixed screen resolution.',
 'The player runs on an isolated origin inside a sandbox with scripts enabled. Package local JS modules, CSS, textures, audio, fonts and optional WebAssembly. Use relative URLs and ordinary fetch for packaged data, with no credentialed requests. No remote scripts, logins, trackers, payment links, advertising, external requests, service workers, server processes, shared memory, device permissions, popups, forms, eval or navigation. Browser storage may be unavailable. No access to the player account or the surrounding app. A native executable alone cannot run here. Export for the web.',
 '## Optional integration',
 'Turncat counts visits, real touches and active time. It supplies player controls for comments, likes, shares and saves around the game. No analytics code is required. In a Turncat frame you can call window.Turncat?.score(nonNegativeInteger) for a best score, or window.Turncat?.complete() once a meaningful run or game is won. Neither is mandatory. Listen for the turncat:state event on window and read event.detail.paused and event.detail.muted to suspend play and mute audio. Read window.Turncat?.state for the current values. Remain playable without this object during local development.',
 '## Local preview and checks',
 'Run your engine’s web preview or serve the build folder locally. The optional helper at https://turncat.com/build/package.py runs with Python 3. Run python3 package.py ./dist --preview to play, then python3 package.py ./dist to package. You can also ZIP the contents of your output folder directly. The optional turncat_check tool checks a file inventory only. The upload service checks actual bytes.',
 '## Submission',
 'Open https://turncat.com/build/ and choose Upload a game. Use a creator passkey. Select the finished file and test the private preview. Confirm the title, publishing rights and project, then press Publish. Approved games appear on the creator’s profile and become eligible for recommendations. Approval does not guarantee impressions. The creator can withdraw or submit a replacement using My games → Update. The previous approved build stays online during review.',
 '## Rules',
 'Only upload a game and files you own or have permission to distribute, including licensed engine components, fonts, art, sound and music. Keep it suitable for teens. No hate, harassment, exploitation, sexual content, realistic gore, self-harm encouragement, dangerous challenges, real-money gambling, deception, impersonation, fraud, personal data collection, tracking or attempts to evade review. The same rules apply to hidden content and updates. Automated checks sample gameplay, files and media. They cannot verify rights or see every possible outcome. Protect users and respect reports.',
 'If checks request changes, identify the affected files, correct the problem and submit an updated build to the same project. Human appeals are optional after two returned versions. Do not send credentials or someone else’s private draft links to an AI tool.'
 ].join('\n\n')}
