(()=>{var iy=Object.create;var md=Object.defineProperty;var ry=Object.getOwnPropertyDescriptor;var sy=Object.getOwnPropertyNames;var ay=Object.getPrototypeOf,oy=Object.prototype.hasOwnProperty;var Dt=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},ly=(r,e)=>{for(var t in e)md(r,t,{get:e[t],enumerable:!0})},cy=(r,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of sy(e))!oy.call(r,i)&&i!==t&&md(r,i,{get:()=>e[i],enumerable:!(n=ry(e,i))||n.enumerable});return r};var hy=(r,e,t)=>(t=r!=null?iy(ay(r)):{},cy(e||!r||!r.__esModule?md(t,"default",{value:r,enumerable:!0}):t,r));var Im=Dt((vT,Rm)=>{Rm.exports=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}});var _r=Dt(ls=>{var xd,uy=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];ls.getSymbolSize=function(e){if(!e)throw new Error('"version" cannot be null or undefined');if(e<1||e>40)throw new Error('"version" should be in range from 1 to 40');return e*4+17};ls.getSymbolTotalCodewords=function(e){return uy[e]};ls.getBCHDigit=function(r){let e=0;for(;r!==0;)e++,r>>>=1;return e};ls.setToSJISFunction=function(e){if(typeof e!="function")throw new Error('"toSJISFunc" is not a valid function.');xd=e};ls.isKanjiModeEnabled=function(){return typeof xd<"u"};ls.toSJIS=function(e){return xd(e)}});var yh=Dt(ii=>{ii.L={bit:1};ii.M={bit:0};ii.Q={bit:3};ii.H={bit:2};function fy(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"l":case"low":return ii.L;case"m":case"medium":return ii.M;case"q":case"quartile":return ii.Q;case"h":case"high":return ii.H;default:throw new Error("Unknown EC Level: "+r)}}ii.isValid=function(e){return e&&typeof e.bit<"u"&&e.bit>=0&&e.bit<4};ii.from=function(e,t){if(ii.isValid(e))return e;try{return fy(e)}catch{return t}}});var Dm=Dt((bT,Lm)=>{function Pm(){this.buffer=[],this.length=0}Pm.prototype={get:function(r){let e=Math.floor(r/8);return(this.buffer[e]>>>7-r%8&1)===1},put:function(r,e){for(let t=0;t<e;t++)this.putBit((r>>>e-t-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(r){let e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),r&&(this.buffer[e]|=128>>>this.length%8),this.length++}};Lm.exports=Pm});var Nm=Dt((MT,Um)=>{function Po(r){if(!r||r<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=r,this.data=new Uint8Array(r*r),this.reservedBit=new Uint8Array(r*r)}Po.prototype.set=function(r,e,t,n){let i=r*this.size+e;this.data[i]=t,n&&(this.reservedBit[i]=!0)};Po.prototype.get=function(r,e){return this.data[r*this.size+e]};Po.prototype.xor=function(r,e,t){this.data[r*this.size+e]^=t};Po.prototype.isReserved=function(r,e){return this.reservedBit[r*this.size+e]};Um.exports=Po});var Fm=Dt(_h=>{var dy=_r().getSymbolSize;_h.getRowColCoords=function(e){if(e===1)return[];let t=Math.floor(e/7)+2,n=dy(e),i=n===145?26:Math.ceil((n-13)/(2*t-2))*2,s=[n-7];for(let a=1;a<t-1;a++)s[a]=s[a-1]-i;return s.push(6),s.reverse()};_h.getPositions=function(e){let t=[],n=_h.getRowColCoords(e),i=n.length;for(let s=0;s<i;s++)for(let a=0;a<i;a++)s===0&&a===0||s===0&&a===i-1||s===i-1&&a===0||t.push([n[s],n[a]]);return t}});var zm=Dt(Om=>{var py=_r().getSymbolSize,Bm=7;Om.getPositions=function(e){let t=py(e);return[[0,0],[t-Bm,0],[0,t-Bm]]}});var km=Dt(Vt=>{Vt.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var cs={N1:3,N2:3,N3:40,N4:10};Vt.isValid=function(e){return e!=null&&e!==""&&!isNaN(e)&&e>=0&&e<=7};Vt.from=function(e){return Vt.isValid(e)?parseInt(e,10):void 0};Vt.getPenaltyN1=function(e){let t=e.size,n=0,i=0,s=0,a=null,o=null;for(let l=0;l<t;l++){i=s=0,a=o=null;for(let c=0;c<t;c++){let h=e.get(l,c);h===a?i++:(i>=5&&(n+=cs.N1+(i-5)),a=h,i=1),h=e.get(c,l),h===o?s++:(s>=5&&(n+=cs.N1+(s-5)),o=h,s=1)}i>=5&&(n+=cs.N1+(i-5)),s>=5&&(n+=cs.N1+(s-5))}return n};Vt.getPenaltyN2=function(e){let t=e.size,n=0;for(let i=0;i<t-1;i++)for(let s=0;s<t-1;s++){let a=e.get(i,s)+e.get(i,s+1)+e.get(i+1,s)+e.get(i+1,s+1);(a===4||a===0)&&n++}return n*cs.N2};Vt.getPenaltyN3=function(e){let t=e.size,n=0,i=0,s=0;for(let a=0;a<t;a++){i=s=0;for(let o=0;o<t;o++)i=i<<1&2047|e.get(a,o),o>=10&&(i===1488||i===93)&&n++,s=s<<1&2047|e.get(o,a),o>=10&&(s===1488||s===93)&&n++}return n*cs.N3};Vt.getPenaltyN4=function(e){let t=0,n=e.data.length;for(let s=0;s<n;s++)t+=e.data[s];return Math.abs(Math.ceil(t*100/n/5)-10)*cs.N4};function my(r,e,t){switch(r){case Vt.Patterns.PATTERN000:return(e+t)%2===0;case Vt.Patterns.PATTERN001:return e%2===0;case Vt.Patterns.PATTERN010:return t%3===0;case Vt.Patterns.PATTERN011:return(e+t)%3===0;case Vt.Patterns.PATTERN100:return(Math.floor(e/2)+Math.floor(t/3))%2===0;case Vt.Patterns.PATTERN101:return e*t%2+e*t%3===0;case Vt.Patterns.PATTERN110:return(e*t%2+e*t%3)%2===0;case Vt.Patterns.PATTERN111:return(e*t%3+(e+t)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}Vt.applyMask=function(e,t){let n=t.size;for(let i=0;i<n;i++)for(let s=0;s<n;s++)t.isReserved(s,i)||t.xor(s,i,my(e,s,i))};Vt.getBestMask=function(e,t){let n=Object.keys(Vt.Patterns).length,i=0,s=1/0;for(let a=0;a<n;a++){t(a),Vt.applyMask(a,e);let o=Vt.getPenaltyN1(e)+Vt.getPenaltyN2(e)+Vt.getPenaltyN3(e)+Vt.getPenaltyN4(e);Vt.applyMask(a,e),o<s&&(s=o,i=a)}return i}});var vd=Dt(gd=>{var br=yh(),bh=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],Mh=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];gd.getBlocksCount=function(e,t){switch(t){case br.L:return bh[(e-1)*4+0];case br.M:return bh[(e-1)*4+1];case br.Q:return bh[(e-1)*4+2];case br.H:return bh[(e-1)*4+3];default:return}};gd.getTotalCodewordsCount=function(e,t){switch(t){case br.L:return Mh[(e-1)*4+0];case br.M:return Mh[(e-1)*4+1];case br.Q:return Mh[(e-1)*4+2];case br.H:return Mh[(e-1)*4+3];default:return}}});var Vm=Dt(wh=>{var Lo=new Uint8Array(512),Sh=new Uint8Array(256);(function(){let e=1;for(let t=0;t<255;t++)Lo[t]=e,Sh[e]=t,e<<=1,e&256&&(e^=285);for(let t=255;t<512;t++)Lo[t]=Lo[t-255]})();wh.log=function(e){if(e<1)throw new Error("log("+e+")");return Sh[e]};wh.exp=function(e){return Lo[e]};wh.mul=function(e,t){return e===0||t===0?0:Lo[Sh[e]+Sh[t]]}});var Gm=Dt(Do=>{var yd=Vm();Do.mul=function(e,t){let n=new Uint8Array(e.length+t.length-1);for(let i=0;i<e.length;i++)for(let s=0;s<t.length;s++)n[i+s]^=yd.mul(e[i],t[s]);return n};Do.mod=function(e,t){let n=new Uint8Array(e);for(;n.length-t.length>=0;){let i=n[0];for(let a=0;a<t.length;a++)n[a]^=yd.mul(t[a],i);let s=0;for(;s<n.length&&n[s]===0;)s++;n=n.slice(s)}return n};Do.generateECPolynomial=function(e){let t=new Uint8Array([1]);for(let n=0;n<e;n++)t=Do.mul(t,new Uint8Array([1,yd.exp(n)]));return t}});var Xm=Dt((RT,Wm)=>{var Hm=Gm();function _d(r){this.genPoly=void 0,this.degree=r,this.degree&&this.initialize(this.degree)}_d.prototype.initialize=function(e){this.degree=e,this.genPoly=Hm.generateECPolynomial(this.degree)};_d.prototype.encode=function(e){if(!this.genPoly)throw new Error("Encoder not initialized");let t=new Uint8Array(e.length+this.degree);t.set(e);let n=Hm.mod(t,this.genPoly),i=this.degree-n.length;if(i>0){let s=new Uint8Array(this.degree);return s.set(n,i),s}return n};Wm.exports=_d});var bd=Dt(qm=>{qm.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}});var Md=Dt(Ki=>{var Ym="[0-9]+",xy="[A-Z $%*+\\-./:]+",Uo="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";Uo=Uo.replace(/u/g,"\\u");var gy="(?:(?![A-Z0-9 $%*+\\-./:]|"+Uo+`)(?:.|[\r
]))+`;Ki.KANJI=new RegExp(Uo,"g");Ki.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g");Ki.BYTE=new RegExp(gy,"g");Ki.NUMERIC=new RegExp(Ym,"g");Ki.ALPHANUMERIC=new RegExp(xy,"g");var vy=new RegExp("^"+Uo+"$"),yy=new RegExp("^"+Ym+"$"),_y=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");Ki.testKanji=function(e){return vy.test(e)};Ki.testNumeric=function(e){return yy.test(e)};Ki.testAlphanumeric=function(e){return _y.test(e)}});var Mr=Dt(tn=>{var by=bd(),Sd=Md();tn.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]};tn.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]};tn.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]};tn.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]};tn.MIXED={bit:-1};tn.getCharCountIndicator=function(e,t){if(!e.ccBits)throw new Error("Invalid mode: "+e);if(!by.isValid(t))throw new Error("Invalid version: "+t);return t>=1&&t<10?e.ccBits[0]:t<27?e.ccBits[1]:e.ccBits[2]};tn.getBestModeForData=function(e){return Sd.testNumeric(e)?tn.NUMERIC:Sd.testAlphanumeric(e)?tn.ALPHANUMERIC:Sd.testKanji(e)?tn.KANJI:tn.BYTE};tn.toString=function(e){if(e&&e.id)return e.id;throw new Error("Invalid mode")};tn.isValid=function(e){return e&&e.bit&&e.ccBits};function My(r){if(typeof r!="string")throw new Error("Param is not a string");switch(r.toLowerCase()){case"numeric":return tn.NUMERIC;case"alphanumeric":return tn.ALPHANUMERIC;case"kanji":return tn.KANJI;case"byte":return tn.BYTE;default:throw new Error("Unknown mode: "+r)}}tn.from=function(e,t){if(tn.isValid(e))return e;try{return My(e)}catch{return t}}});var jm=Dt(hs=>{var Th=_r(),Sy=vd(),Zm=yh(),Sr=Mr(),wd=bd(),$m=7973,Jm=Th.getBCHDigit($m);function wy(r,e,t){for(let n=1;n<=40;n++)if(e<=hs.getCapacity(n,t,r))return n}function Km(r,e){return Sr.getCharCountIndicator(r,e)+4}function Ty(r,e){let t=0;return r.forEach(function(n){let i=Km(n.mode,e);t+=i+n.getBitsLength()}),t}function Ay(r,e){for(let t=1;t<=40;t++)if(Ty(r,t)<=hs.getCapacity(t,e,Sr.MIXED))return t}hs.from=function(e,t){return wd.isValid(e)?parseInt(e,10):t};hs.getCapacity=function(e,t,n){if(!wd.isValid(e))throw new Error("Invalid QR Code version");typeof n>"u"&&(n=Sr.BYTE);let i=Th.getSymbolTotalCodewords(e),s=Sy.getTotalCodewordsCount(e,t),a=(i-s)*8;if(n===Sr.MIXED)return a;let o=a-Km(n,e);switch(n){case Sr.NUMERIC:return Math.floor(o/10*3);case Sr.ALPHANUMERIC:return Math.floor(o/11*2);case Sr.KANJI:return Math.floor(o/13);case Sr.BYTE:default:return Math.floor(o/8)}};hs.getBestVersionForData=function(e,t){let n,i=Zm.from(t,Zm.M);if(Array.isArray(e)){if(e.length>1)return Ay(e,i);if(e.length===0)return 1;n=e[0]}else n=e;return wy(n.mode,n.getLength(),i)};hs.getEncodedBits=function(e){if(!wd.isValid(e)||e<7)throw new Error("Invalid QR Code version");let t=e<<12;for(;Th.getBCHDigit(t)-Jm>=0;)t^=$m<<Th.getBCHDigit(t)-Jm;return e<<12|t}});var nx=Dt(tx=>{var Td=_r(),ex=1335,Ey=21522,Qm=Td.getBCHDigit(ex);tx.getEncodedBits=function(e,t){let n=e.bit<<3|t,i=n<<10;for(;Td.getBCHDigit(i)-Qm>=0;)i^=ex<<Td.getBCHDigit(i)-Qm;return(n<<10|i)^Ey}});var rx=Dt((NT,ix)=>{var Cy=Mr();function sa(r){this.mode=Cy.NUMERIC,this.data=r.toString()}sa.getBitsLength=function(e){return 10*Math.floor(e/3)+(e%3?e%3*3+1:0)};sa.prototype.getLength=function(){return this.data.length};sa.prototype.getBitsLength=function(){return sa.getBitsLength(this.data.length)};sa.prototype.write=function(e){let t,n,i;for(t=0;t+3<=this.data.length;t+=3)n=this.data.substr(t,3),i=parseInt(n,10),e.put(i,10);let s=this.data.length-t;s>0&&(n=this.data.substr(t),i=parseInt(n,10),e.put(i,s*3+1))};ix.exports=sa});var ax=Dt((FT,sx)=>{var Ry=Mr(),Ad=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function aa(r){this.mode=Ry.ALPHANUMERIC,this.data=r}aa.getBitsLength=function(e){return 11*Math.floor(e/2)+6*(e%2)};aa.prototype.getLength=function(){return this.data.length};aa.prototype.getBitsLength=function(){return aa.getBitsLength(this.data.length)};aa.prototype.write=function(e){let t;for(t=0;t+2<=this.data.length;t+=2){let n=Ad.indexOf(this.data[t])*45;n+=Ad.indexOf(this.data[t+1]),e.put(n,11)}this.data.length%2&&e.put(Ad.indexOf(this.data[t]),6)};sx.exports=aa});var lx=Dt((BT,ox)=>{var Iy=Mr();function oa(r){this.mode=Iy.BYTE,typeof r=="string"?this.data=new TextEncoder().encode(r):this.data=new Uint8Array(r)}oa.getBitsLength=function(e){return e*8};oa.prototype.getLength=function(){return this.data.length};oa.prototype.getBitsLength=function(){return oa.getBitsLength(this.data.length)};oa.prototype.write=function(r){for(let e=0,t=this.data.length;e<t;e++)r.put(this.data[e],8)};ox.exports=oa});var hx=Dt((OT,cx)=>{var Py=Mr(),Ly=_r();function la(r){this.mode=Py.KANJI,this.data=r}la.getBitsLength=function(e){return e*13};la.prototype.getLength=function(){return this.data.length};la.prototype.getBitsLength=function(){return la.getBitsLength(this.data.length)};la.prototype.write=function(r){let e;for(e=0;e<this.data.length;e++){let t=Ly.toSJIS(this.data[e]);if(t>=33088&&t<=40956)t-=33088;else if(t>=57408&&t<=60351)t-=49472;else throw new Error("Invalid SJIS character: "+this.data[e]+`
Make sure your charset is UTF-8`);t=(t>>>8&255)*192+(t&255),r.put(t,13)}};cx.exports=la});var ux=Dt((zT,Ed)=>{"use strict";var No={single_source_shortest_paths:function(r,e,t){var n={},i={};i[e]=0;var s=No.PriorityQueue.make();s.push(e,0);for(var a,o,l,c,h,u,f,d,p;!s.empty();){a=s.pop(),o=a.value,c=a.cost,h=r[o]||{};for(l in h)h.hasOwnProperty(l)&&(u=h[l],f=c+u,d=i[l],p=typeof i[l]>"u",(p||d>f)&&(i[l]=f,s.push(l,f),n[l]=o))}if(typeof t<"u"&&typeof i[t]>"u"){var v=["Could not find a path from ",e," to ",t,"."].join("");throw new Error(v)}return n},extract_shortest_path_from_predecessor_list:function(r,e){for(var t=[],n=e,i;n;)t.push(n),i=r[n],n=r[n];return t.reverse(),t},find_path:function(r,e,t){var n=No.single_source_shortest_paths(r,e,t);return No.extract_shortest_path_from_predecessor_list(n,t)},PriorityQueue:{make:function(r){var e=No.PriorityQueue,t={},n;r=r||{};for(n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t.queue=[],t.sorter=r.sorter||e.default_sorter,t},default_sorter:function(r,e){return r.cost-e.cost},push:function(r,e){var t={value:r,cost:e};this.queue.push(t),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};typeof Ed<"u"&&(Ed.exports=No)});var yx=Dt(ca=>{var At=Mr(),px=rx(),mx=ax(),xx=lx(),gx=hx(),Fo=Md(),Ah=_r(),Dy=ux();function fx(r){return unescape(encodeURIComponent(r)).length}function Bo(r,e,t){let n=[],i;for(;(i=r.exec(t))!==null;)n.push({data:i[0],index:i.index,mode:e,length:i[0].length});return n}function vx(r){let e=Bo(Fo.NUMERIC,At.NUMERIC,r),t=Bo(Fo.ALPHANUMERIC,At.ALPHANUMERIC,r),n,i;return Ah.isKanjiModeEnabled()?(n=Bo(Fo.BYTE,At.BYTE,r),i=Bo(Fo.KANJI,At.KANJI,r)):(n=Bo(Fo.BYTE_KANJI,At.BYTE,r),i=[]),e.concat(t,n,i).sort(function(a,o){return a.index-o.index}).map(function(a){return{data:a.data,mode:a.mode,length:a.length}})}function Cd(r,e){switch(e){case At.NUMERIC:return px.getBitsLength(r);case At.ALPHANUMERIC:return mx.getBitsLength(r);case At.KANJI:return gx.getBitsLength(r);case At.BYTE:return xx.getBitsLength(r)}}function Uy(r){return r.reduce(function(e,t){let n=e.length-1>=0?e[e.length-1]:null;return n&&n.mode===t.mode?(e[e.length-1].data+=t.data,e):(e.push(t),e)},[])}function Ny(r){let e=[];for(let t=0;t<r.length;t++){let n=r[t];switch(n.mode){case At.NUMERIC:e.push([n,{data:n.data,mode:At.ALPHANUMERIC,length:n.length},{data:n.data,mode:At.BYTE,length:n.length}]);break;case At.ALPHANUMERIC:e.push([n,{data:n.data,mode:At.BYTE,length:n.length}]);break;case At.KANJI:e.push([n,{data:n.data,mode:At.BYTE,length:fx(n.data)}]);break;case At.BYTE:e.push([{data:n.data,mode:At.BYTE,length:fx(n.data)}])}}return e}function Fy(r,e){let t={},n={start:{}},i=["start"];for(let s=0;s<r.length;s++){let a=r[s],o=[];for(let l=0;l<a.length;l++){let c=a[l],h=""+s+l;o.push(h),t[h]={node:c,lastCount:0},n[h]={};for(let u=0;u<i.length;u++){let f=i[u];t[f]&&t[f].node.mode===c.mode?(n[f][h]=Cd(t[f].lastCount+c.length,c.mode)-Cd(t[f].lastCount,c.mode),t[f].lastCount+=c.length):(t[f]&&(t[f].lastCount=c.length),n[f][h]=Cd(c.length,c.mode)+4+At.getCharCountIndicator(c.mode,e))}}i=o}for(let s=0;s<i.length;s++)n[i[s]].end=0;return{map:n,table:t}}function dx(r,e){let t,n=At.getBestModeForData(r);if(t=At.from(e,n),t!==At.BYTE&&t.bit<n.bit)throw new Error('"'+r+'" cannot be encoded with mode '+At.toString(t)+`.
 Suggested mode is: `+At.toString(n));switch(t===At.KANJI&&!Ah.isKanjiModeEnabled()&&(t=At.BYTE),t){case At.NUMERIC:return new px(r);case At.ALPHANUMERIC:return new mx(r);case At.KANJI:return new gx(r);case At.BYTE:return new xx(r)}}ca.fromArray=function(e){return e.reduce(function(t,n){return typeof n=="string"?t.push(dx(n,null)):n.data&&t.push(dx(n.data,n.mode)),t},[])};ca.fromString=function(e,t){let n=vx(e,Ah.isKanjiModeEnabled()),i=Ny(n),s=Fy(i,t),a=Dy.find_path(s.map,"start","end"),o=[];for(let l=1;l<a.length-1;l++)o.push(s.table[a[l]].node);return ca.fromArray(Uy(o))};ca.rawSplit=function(e){return ca.fromArray(vx(e,Ah.isKanjiModeEnabled()))}});var bx=Dt(_x=>{var Ch=_r(),Rd=yh(),By=Dm(),Oy=Nm(),zy=Fm(),ky=zm(),Ld=km(),Dd=vd(),Vy=Xm(),Eh=jm(),Gy=nx(),Hy=Mr(),Id=yx();function Wy(r,e){let t=r.size,n=ky.getPositions(e);for(let i=0;i<n.length;i++){let s=n[i][0],a=n[i][1];for(let o=-1;o<=7;o++)if(!(s+o<=-1||t<=s+o))for(let l=-1;l<=7;l++)a+l<=-1||t<=a+l||(o>=0&&o<=6&&(l===0||l===6)||l>=0&&l<=6&&(o===0||o===6)||o>=2&&o<=4&&l>=2&&l<=4?r.set(s+o,a+l,!0,!0):r.set(s+o,a+l,!1,!0))}}function Xy(r){let e=r.size;for(let t=8;t<e-8;t++){let n=t%2===0;r.set(t,6,n,!0),r.set(6,t,n,!0)}}function qy(r,e){let t=zy.getPositions(e);for(let n=0;n<t.length;n++){let i=t[n][0],s=t[n][1];for(let a=-2;a<=2;a++)for(let o=-2;o<=2;o++)a===-2||a===2||o===-2||o===2||a===0&&o===0?r.set(i+a,s+o,!0,!0):r.set(i+a,s+o,!1,!0)}}function Yy(r,e){let t=r.size,n=Eh.getEncodedBits(e),i,s,a;for(let o=0;o<18;o++)i=Math.floor(o/3),s=o%3+t-8-3,a=(n>>o&1)===1,r.set(i,s,a,!0),r.set(s,i,a,!0)}function Pd(r,e,t){let n=r.size,i=Gy.getEncodedBits(e,t),s,a;for(s=0;s<15;s++)a=(i>>s&1)===1,s<6?r.set(s,8,a,!0):s<8?r.set(s+1,8,a,!0):r.set(n-15+s,8,a,!0),s<8?r.set(8,n-s-1,a,!0):s<9?r.set(8,15-s-1+1,a,!0):r.set(8,15-s-1,a,!0);r.set(n-8,8,1,!0)}function Zy(r,e){let t=r.size,n=-1,i=t-1,s=7,a=0;for(let o=t-1;o>0;o-=2)for(o===6&&o--;;){for(let l=0;l<2;l++)if(!r.isReserved(i,o-l)){let c=!1;a<e.length&&(c=(e[a]>>>s&1)===1),r.set(i,o-l,c),s--,s===-1&&(a++,s=7)}if(i+=n,i<0||t<=i){i-=n,n=-n;break}}}function Jy(r,e,t){let n=new By;t.forEach(function(l){n.put(l.mode.bit,4),n.put(l.getLength(),Hy.getCharCountIndicator(l.mode,r)),l.write(n)});let i=Ch.getSymbolTotalCodewords(r),s=Dd.getTotalCodewordsCount(r,e),a=(i-s)*8;for(n.getLengthInBits()+4<=a&&n.put(0,4);n.getLengthInBits()%8!==0;)n.putBit(0);let o=(a-n.getLengthInBits())/8;for(let l=0;l<o;l++)n.put(l%2?17:236,8);return $y(n,r,e)}function $y(r,e,t){let n=Ch.getSymbolTotalCodewords(e),i=Dd.getTotalCodewordsCount(e,t),s=n-i,a=Dd.getBlocksCount(e,t),o=n%a,l=a-o,c=Math.floor(n/a),h=Math.floor(s/a),u=h+1,f=c-h,d=new Vy(f),p=0,v=new Array(a),x=new Array(a),m=0,_=new Uint8Array(r.buffer);for(let U=0;U<a;U++){let B=U<l?h:u;v[U]=_.slice(p,p+B),x[U]=d.encode(v[U]),p+=B,m=Math.max(m,B)}let y=new Uint8Array(n),S=0,E,T;for(E=0;E<m;E++)for(T=0;T<a;T++)E<v[T].length&&(y[S++]=v[T][E]);for(E=0;E<f;E++)for(T=0;T<a;T++)y[S++]=x[T][E];return y}function Ky(r,e,t,n){let i;if(Array.isArray(r))i=Id.fromArray(r);else if(typeof r=="string"){let c=e;if(!c){let h=Id.rawSplit(r);c=Eh.getBestVersionForData(h,t)}i=Id.fromString(r,c||40)}else throw new Error("Invalid data");let s=Eh.getBestVersionForData(i,t);if(!s)throw new Error("The amount of data is too big to be stored in a QR Code");if(!e)e=s;else if(e<s)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+s+`.
`);let a=Jy(e,t,i),o=Ch.getSymbolSize(e),l=new Oy(o);return Wy(l,e),Xy(l),qy(l,e),Pd(l,t,0),e>=7&&Yy(l,e),Zy(l,a),isNaN(n)&&(n=Ld.getBestMask(l,Pd.bind(null,l,t))),Ld.applyMask(n,l),Pd(l,t,n),{modules:l,version:e,errorCorrectionLevel:t,maskPattern:n,segments:i}}_x.create=function(e,t){if(typeof e>"u"||e==="")throw new Error("No input text");let n=Rd.M,i,s;return typeof t<"u"&&(n=Rd.from(t.errorCorrectionLevel,Rd.M),i=Eh.from(t.version),s=Ld.from(t.maskPattern),t.toSJISFunc&&Ch.setToSJISFunction(t.toSJISFunc)),Ky(e,i,n,s)}});var Ud=Dt(us=>{function Mx(r){if(typeof r=="number"&&(r=r.toString()),typeof r!="string")throw new Error("Color should be defined as hex string");let e=r.slice().replace("#","").split("");if(e.length<3||e.length===5||e.length>8)throw new Error("Invalid hex color: "+r);(e.length===3||e.length===4)&&(e=Array.prototype.concat.apply([],e.map(function(n){return[n,n]}))),e.length===6&&e.push("F","F");let t=parseInt(e.join(""),16);return{r:t>>24&255,g:t>>16&255,b:t>>8&255,a:t&255,hex:"#"+e.slice(0,6).join("")}}us.getOptions=function(e){e||(e={}),e.color||(e.color={});let t=typeof e.margin>"u"||e.margin===null||e.margin<0?4:e.margin,n=e.width&&e.width>=21?e.width:void 0,i=e.scale||4;return{width:n,scale:n?4:i,margin:t,color:{dark:Mx(e.color.dark||"#000000ff"),light:Mx(e.color.light||"#ffffffff")},type:e.type,rendererOpts:e.rendererOpts||{}}};us.getScale=function(e,t){return t.width&&t.width>=e+t.margin*2?t.width/(e+t.margin*2):t.scale};us.getImageWidth=function(e,t){let n=us.getScale(e,t);return Math.floor((e+t.margin*2)*n)};us.qrToImageData=function(e,t,n){let i=t.modules.size,s=t.modules.data,a=us.getScale(i,n),o=Math.floor((i+n.margin*2)*a),l=n.margin*a,c=[n.color.light,n.color.dark];for(let h=0;h<o;h++)for(let u=0;u<o;u++){let f=(h*o+u)*4,d=n.color.light;if(h>=l&&u>=l&&h<o-l&&u<o-l){let p=Math.floor((h-l)/a),v=Math.floor((u-l)/a);d=c[s[p*i+v]?1:0]}e[f++]=d.r,e[f++]=d.g,e[f++]=d.b,e[f]=d.a}}});var Sx=Dt(Rh=>{var Nd=Ud();function jy(r,e,t){r.clearRect(0,0,e.width,e.height),e.style||(e.style={}),e.height=t,e.width=t,e.style.height=t+"px",e.style.width=t+"px"}function Qy(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}Rh.render=function(e,t,n){let i=n,s=t;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),t||(s=Qy()),i=Nd.getOptions(i);let a=Nd.getImageWidth(e.modules.size,i),o=s.getContext("2d"),l=o.createImageData(a,a);return Nd.qrToImageData(l.data,e,i),jy(o,s,a),o.putImageData(l,0,0),s};Rh.renderToDataURL=function(e,t,n){let i=n;typeof i>"u"&&(!t||!t.getContext)&&(i=t,t=void 0),i||(i={});let s=Rh.render(e,t,i),a=i.type||"image/png",o=i.rendererOpts||{};return s.toDataURL(a,o.quality)}});var Ax=Dt(Tx=>{var e_=Ud();function wx(r,e){let t=r.a/255,n=e+'="'+r.hex+'"';return t<1?n+" "+e+'-opacity="'+t.toFixed(2).slice(1)+'"':n}function Fd(r,e,t){let n=r+e;return typeof t<"u"&&(n+=" "+t),n}function t_(r,e,t){let n="",i=0,s=!1,a=0;for(let o=0;o<r.length;o++){let l=Math.floor(o%e),c=Math.floor(o/e);!l&&!s&&(s=!0),r[o]?(a++,o>0&&l>0&&r[o-1]||(n+=s?Fd("M",l+t,.5+c+t):Fd("m",i,0),i=0,s=!1),l+1<e&&r[o+1]||(n+=Fd("h",a),a=0)):i++}return n}Tx.render=function(e,t,n){let i=e_.getOptions(t),s=e.modules.size,a=e.modules.data,o=s+i.margin*2,l=i.color.light.a?"<path "+wx(i.color.light,"fill")+' d="M0 0h'+o+"v"+o+'H0z"/>':"",c="<path "+wx(i.color.dark,"stroke")+' d="'+t_(a,s,i.margin)+'"/>',h='viewBox="0 0 '+o+" "+o+'"',f='<svg xmlns="http://www.w3.org/2000/svg" '+(i.width?'width="'+i.width+'" height="'+i.width+'" ':"")+h+' shape-rendering="crispEdges">'+l+c+`</svg>
`;return typeof n=="function"&&n(null,f),f}});var Cx=Dt(Oo=>{var n_=Im(),Bd=bx(),Ex=Sx(),i_=Ax();function Od(r,e,t,n,i){let s=[].slice.call(arguments,1),a=s.length,o=typeof s[a-1]=="function";if(!o&&!n_())throw new Error("Callback required as last argument");if(o){if(a<2)throw new Error("Too few arguments provided");a===2?(i=t,t=e,e=n=void 0):a===3&&(e.getContext&&typeof i>"u"?(i=n,n=void 0):(i=n,n=t,t=e,e=void 0))}else{if(a<1)throw new Error("Too few arguments provided");return a===1?(t=e,e=n=void 0):a===2&&!e.getContext&&(n=t,t=e,e=void 0),new Promise(function(l,c){try{let h=Bd.create(t,n);l(r(h,e,n))}catch(h){c(h)}})}try{let l=Bd.create(t,n);i(null,r(l,e,n))}catch(l){i(l)}}Oo.create=Bd.create;Oo.toCanvas=Od.bind(null,Ex.render);Oo.toDataURL=Od.bind(null,Ex.renderToDataURL);Oo.toString=Od.bind(null,function(r,e,t){return i_.render(r,t)})});var kv=hy(Cx(),1);var ue={};ly(ue,{ACESFilmicToneMapping:()=>l0,AddEquation:()=>or,AddOperation:()=>r0,AdditiveAnimationBlendMode:()=>Bf,AdditiveBlending:()=>fo,AgXToneMapping:()=>h0,AlphaFormat:()=>Nf,AlwaysCompare:()=>C0,AlwaysDepth:()=>vc,AlwaysStencilFunc:()=>yu,AmbientLight:()=>sc,AnimationAction:()=>xc,AnimationClip:()=>Xr,AnimationLoader:()=>Bu,AnimationMixer:()=>$u,AnimationObjectGroup:()=>Ju,AnimationUtils:()=>Fu,ArcCurve:()=>wl,ArrayCamera:()=>fc,ArrowHelper:()=>bf,AttachedBindMode:()=>vu,Audio:()=>pc,AudioAnalyser:()=>Zu,AudioContext:()=>uo,AudioListener:()=>qu,AudioLoader:()=>Wu,AxesHelper:()=>Mf,BackSide:()=>Tn,BasicDepthPacking:()=>y0,BasicShadowMap:()=>zg,BatchedMesh:()=>xl,Bone:()=>Ha,BooleanKeyframeTrack:()=>Vi,Box2:()=>lf,Box3:()=>an,Box3Helper:()=>yf,BoxGeometry:()=>zi,BoxHelper:()=>vf,BufferAttribute:()=>Mt,BufferGeometry:()=>lt,BufferGeometryLoader:()=>uc,ByteType:()=>Pf,Cache:()=>wi,Camera:()=>Ds,CameraHelper:()=>gf,CanvasTexture:()=>Xa,CapsuleGeometry:()=>_l,CatmullRomCurve3:()=>Tl,CineonToneMapping:()=>o0,CircleGeometry:()=>bl,ClampToEdgeWrapping:()=>Pn,Clock:()=>dc,Color:()=>ke,ColorKeyframeTrack:()=>lo,ColorManagement:()=>vt,CompressedArrayTexture:()=>Du,CompressedCubeTexture:()=>Uu,CompressedTexture:()=>Bs,CompressedTextureLoader:()=>Ou,ConeGeometry:()=>Ja,ConstantAlphaFactor:()=>t0,ConstantColorFactor:()=>Qp,Controls:()=>wf,CubeCamera:()=>ol,CubeReflectionMapping:()=>Wi,CubeRefractionMapping:()=>dr,CubeTexture:()=>Or,CubeTextureLoader:()=>zu,CubeUVReflectionMapping:()=>Gs,CubicBezierCurve:()=>$a,CubicBezierCurve3:()=>Al,CubicInterpolant:()=>Kl,CullFaceBack:()=>Af,CullFaceFront:()=>Bp,CullFaceFrontBack:()=>Og,CullFaceNone:()=>Fp,Curve:()=>Hn,CurvePath:()=>Cl,CustomBlending:()=>zp,CustomToneMapping:()=>c0,CylinderGeometry:()=>Za,Cylindrical:()=>af,Data3DTexture:()=>Ps,DataArrayTexture:()=>Is,DataTexture:()=>Vn,DataTextureLoader:()=>ku,DataUtils:()=>Mu,DecrementStencilOp:()=>$g,DecrementWrapStencilOp:()=>jg,DefaultLoadingManager:()=>F0,DepthFormat:()=>As,DepthStencilFormat:()=>qs,DepthTexture:()=>qa,DetachedBindMode:()=>f0,DirectionalLight:()=>rc,DirectionalLightHelper:()=>xf,DiscreteInterpolant:()=>jl,DodecahedronGeometry:()=>Ml,DoubleSide:()=>Ri,DstAlphaFactor:()=>Zp,DstColorFactor:()=>$p,DynamicCopyUsage:()=>f1,DynamicDrawUsage:()=>zf,DynamicReadUsage:()=>c1,EdgesGeometry:()=>Sl,EllipseCurve:()=>Os,EqualCompare:()=>w0,EqualDepth:()=>_c,EqualStencilFunc:()=>n1,EquirectangularReflectionMapping:()=>mo,EquirectangularRefractionMapping:()=>xo,Euler:()=>Gn,EventDispatcher:()=>Kn,ExternalTexture:()=>Ya,ExtrudeGeometry:()=>Ll,FileLoader:()=>ai,Float16BufferAttribute:()=>Cu,Float32BufferAttribute:()=>We,FloatType:()=>Ln,Fog:()=>hl,FogExp2:()=>cl,FramebufferTexture:()=>Lu,FrontSide:()=>Oi,Frustum:()=>hr,FrustumArray:()=>ml,GLBufferAttribute:()=>tf,GLSL1:()=>p1,GLSL3:()=>kf,GreaterCompare:()=>T0,GreaterDepth:()=>Mc,GreaterEqualCompare:()=>E0,GreaterEqualDepth:()=>bc,GreaterEqualStencilFunc:()=>a1,GreaterStencilFunc:()=>r1,GridHelper:()=>pf,Group:()=>sr,HalfFloatType:()=>Yr,HemisphereLight:()=>ec,HemisphereLightHelper:()=>df,IcosahedronGeometry:()=>Dl,ImageBitmapLoader:()=>Hu,ImageLoader:()=>qr,ImageUtils:()=>al,IncrementStencilOp:()=>Jg,IncrementWrapStencilOp:()=>Kg,InstancedBufferAttribute:()=>ki,InstancedBufferGeometry:()=>hc,InstancedInterleavedBuffer:()=>ef,InstancedMesh:()=>Fs,Int16BufferAttribute:()=>Au,Int32BufferAttribute:()=>Eu,Int8BufferAttribute:()=>Su,IntType:()=>Tc,InterleavedBuffer:()=>zr,InterleavedBufferAttribute:()=>cr,Interpolant:()=>Vr,InterpolateDiscrete:()=>Ua,InterpolateLinear:()=>sl,InterpolateSmooth:()=>Qo,InterpolationSamplingMode:()=>g1,InterpolationSamplingType:()=>x1,InvertStencilOp:()=>Qg,KeepStencilOp:()=>Pr,KeyframeTrack:()=>Dn,LOD:()=>fl,LatheGeometry:()=>Ul,Layers:()=>Ls,LessCompare:()=>S0,LessDepth:()=>yc,LessEqualCompare:()=>Of,LessEqualDepth:()=>Nr,LessEqualStencilFunc:()=>i1,LessStencilFunc:()=>t1,Light:()=>Ei,LightProbe:()=>lc,Line:()=>Ai,Line3:()=>cf,LineBasicMaterial:()=>fn,LineCurve:()=>Ka,LineCurve3:()=>El,LineDashedMaterial:()=>$l,LineLoop:()=>gl,LineSegments:()=>Qn,LinearFilter:()=>jt,LinearInterpolant:()=>oo,LinearMipMapLinearFilter:()=>Hg,LinearMipMapNearestFilter:()=>Gg,LinearMipmapLinearFilter:()=>Pi,LinearMipmapNearestFilter:()=>go,LinearSRGBColorSpace:()=>Fr,LinearToneMapping:()=>s0,LinearTransfer:()=>Fa,Loader:()=>_n,LoaderUtils:()=>ho,LoadingManager:()=>co,LoopOnce:()=>d0,LoopPingPong:()=>m0,LoopRepeat:()=>p0,MOUSE:()=>Fg,Material:()=>on,MaterialLoader:()=>cc,MathUtils:()=>b1,Matrix2:()=>of,Matrix3:()=>ht,Matrix4:()=>ot,MaxEquation:()=>Hp,Mesh:()=>Ht,MeshBasicMaterial:()=>Ti,MeshDepthMaterial:()=>so,MeshDistanceMaterial:()=>ao,MeshLambertMaterial:()=>Zl,MeshMatcapMaterial:()=>Jl,MeshNormalMaterial:()=>Yl,MeshPhongMaterial:()=>Xl,MeshPhysicalMaterial:()=>Wl,MeshStandardMaterial:()=>ro,MeshToonMaterial:()=>ql,MinEquation:()=>Gp,MirroredRepeatWrapping:()=>Da,MixOperation:()=>i0,MultiplyBlending:()=>Rf,MultiplyOperation:()=>po,NearestFilter:()=>un,NearestMipMapLinearFilter:()=>Vg,NearestMipMapNearestFilter:()=>kg,NearestMipmapLinearFilter:()=>Hs,NearestMipmapNearestFilter:()=>If,NeutralToneMapping:()=>u0,NeverCompare:()=>M0,NeverDepth:()=>gc,NeverStencilFunc:()=>e1,NoBlending:()=>Ii,NoColorSpace:()=>qi,NoToneMapping:()=>Hi,NormalAnimationBlendMode:()=>ah,NormalBlending:()=>Ur,NotEqualCompare:()=>A0,NotEqualDepth:()=>Sc,NotEqualStencilFunc:()=>s1,NumberKeyframeTrack:()=>Gr,Object3D:()=>bt,ObjectLoader:()=>Gu,ObjectSpaceNormalMap:()=>b0,OctahedronGeometry:()=>no,OneFactor:()=>Xp,OneMinusConstantAlphaFactor:()=>n0,OneMinusConstantColorFactor:()=>e0,OneMinusDstAlphaFactor:()=>Jp,OneMinusDstColorFactor:()=>Kp,OneMinusSrcAlphaFactor:()=>rl,OneMinusSrcColorFactor:()=>Yp,OrthographicCamera:()=>Vs,PCFShadowMap:()=>Ef,PCFSoftShadowMap:()=>Op,PMREMGenerator:()=>ch,Path:()=>zs,PerspectiveCamera:()=>rn,Plane:()=>bi,PlaneGeometry:()=>fr,PlaneHelper:()=>_f,PointLight:()=>ic,PointLightHelper:()=>ff,Points:()=>vl,PointsMaterial:()=>Wa,PolarGridHelper:()=>mf,PolyhedronGeometry:()=>ur,PositionalAudio:()=>Yu,PropertyBinding:()=>Et,PropertyMixer:()=>mc,QuadraticBezierCurve:()=>ja,QuadraticBezierCurve3:()=>Qa,Quaternion:()=>vn,QuaternionKeyframeTrack:()=>Hr,QuaternionLinearInterpolant:()=>Ql,RED_GREEN_RGTC2_Format:()=>rh,RED_RGTC1_Format:()=>nh,REVISION:()=>Np,RGBADepthPacking:()=>_0,RGBAFormat:()=>wn,RGBAIntegerFormat:()=>Pc,RGBA_ASTC_10x10_Format:()=>$c,RGBA_ASTC_10x5_Format:()=>Yc,RGBA_ASTC_10x6_Format:()=>Zc,RGBA_ASTC_10x8_Format:()=>Jc,RGBA_ASTC_12x10_Format:()=>Kc,RGBA_ASTC_12x12_Format:()=>jc,RGBA_ASTC_4x4_Format:()=>zc,RGBA_ASTC_5x4_Format:()=>kc,RGBA_ASTC_5x5_Format:()=>Vc,RGBA_ASTC_6x5_Format:()=>Gc,RGBA_ASTC_6x6_Format:()=>Hc,RGBA_ASTC_8x5_Format:()=>Wc,RGBA_ASTC_8x6_Format:()=>Xc,RGBA_ASTC_8x8_Format:()=>qc,RGBA_BPTC_Format:()=>Qc,RGBA_ETC2_EAC_Format:()=>Oc,RGBA_PVRTC_2BPPV1_Format:()=>Nc,RGBA_PVRTC_4BPPV1_Format:()=>Uc,RGBA_S3TC_DXT1_Format:()=>_o,RGBA_S3TC_DXT3_Format:()=>bo,RGBA_S3TC_DXT5_Format:()=>Mo,RGBDepthPacking:()=>Xg,RGBFormat:()=>Ff,RGBIntegerFormat:()=>Wg,RGB_BPTC_SIGNED_Format:()=>eh,RGB_BPTC_UNSIGNED_Format:()=>th,RGB_ETC1_Format:()=>Fc,RGB_ETC2_Format:()=>Bc,RGB_PVRTC_2BPPV1_Format:()=>Dc,RGB_PVRTC_4BPPV1_Format:()=>Lc,RGB_S3TC_DXT1_Format:()=>yo,RGDepthPacking:()=>qg,RGFormat:()=>Rc,RGIntegerFormat:()=>Ic,RawShaderMaterial:()=>Hl,Ray:()=>lr,Raycaster:()=>nf,RectAreaLight:()=>ac,RedFormat:()=>Cc,RedIntegerFormat:()=>vo,ReinhardToneMapping:()=>a0,RenderTarget:()=>ka,RenderTarget3D:()=>Ku,RepeatWrapping:()=>La,ReplaceStencilOp:()=>Zg,ReverseSubtractEquation:()=>Vp,RingGeometry:()=>Nl,SIGNED_RED_GREEN_RGTC2_Format:()=>sh,SIGNED_RED_RGTC1_Format:()=>ih,SRGBColorSpace:()=>gn,SRGBTransfer:()=>Ct,Scene:()=>ul,ShaderChunk:()=>pt,ShaderLib:()=>Li,ShaderMaterial:()=>yn,ShadowMaterial:()=>Gl,Shape:()=>Bi,ShapeGeometry:()=>Fl,ShapePath:()=>Sf,ShapeUtils:()=>si,ShortType:()=>Lf,Skeleton:()=>pl,SkeletonHelper:()=>uf,SkinnedMesh:()=>dl,Source:()=>Si,Sphere:()=>sn,SphereGeometry:()=>io,Spherical:()=>sf,SphericalHarmonics3:()=>oc,SplineCurve:()=>eo,SpotLight:()=>nc,SpotLightHelper:()=>hf,Sprite:()=>Ns,SpriteMaterial:()=>kr,SrcAlphaFactor:()=>il,SrcAlphaSaturateFactor:()=>jp,SrcColorFactor:()=>qp,StaticCopyUsage:()=>u1,StaticDrawUsage:()=>Ba,StaticReadUsage:()=>l1,StereoCamera:()=>Xu,StreamCopyUsage:()=>d1,StreamDrawUsage:()=>o1,StreamReadUsage:()=>h1,StringKeyframeTrack:()=>Gi,SubtractEquation:()=>kp,SubtractiveBlending:()=>Cf,TOUCH:()=>Bg,TangentSpaceNormalMap:()=>pr,TetrahedronGeometry:()=>Bl,Texture:()=>en,TextureLoader:()=>Vu,TextureUtils:()=>Tf,Timer:()=>rf,TimestampQuery:()=>m1,TorusGeometry:()=>Ol,TorusKnotGeometry:()=>zl,Triangle:()=>Mi,TriangleFanDrawMode:()=>v0,TriangleStripDrawMode:()=>g0,TrianglesDrawMode:()=>x0,TubeGeometry:()=>kl,UVMapping:()=>wc,Uint16BufferAttribute:()=>Va,Uint32BufferAttribute:()=>Ga,Uint8BufferAttribute:()=>wu,Uint8ClampedBufferAttribute:()=>Tu,Uniform:()=>ju,UniformsGroup:()=>Qu,UniformsLib:()=>Ve,UniformsUtils:()=>D0,UnsignedByteType:()=>oi,UnsignedInt101111Type:()=>Uf,UnsignedInt248Type:()=>Xs,UnsignedInt5999Type:()=>Df,UnsignedIntType:()=>Xi,UnsignedShort4444Type:()=>Ac,UnsignedShort5551Type:()=>Ec,UnsignedShortType:()=>Ws,VSMShadowMap:()=>Ci,Vector2:()=>Ce,Vector3:()=>O,Vector4:()=>_t,VectorKeyframeTrack:()=>Wr,VideoFrameTexture:()=>Pu,VideoTexture:()=>yl,WebGL3DRenderTarget:()=>bu,WebGLArrayRenderTarget:()=>_u,WebGLCoordinateSystem:()=>kn,WebGLCubeRenderTarget:()=>ll,WebGLRenderTarget:()=>jn,WebGLRenderer:()=>j0,WebGLUtils:()=>rv,WebGPUCoordinateSystem:()=>Es,WebXRController:()=>Us,WireframeGeometry:()=>Vl,WrapAroundEnding:()=>Na,ZeroCurvatureEnding:()=>Lr,ZeroFactor:()=>Wp,ZeroSlopeEnding:()=>Dr,ZeroStencilOp:()=>Yg,createCanvasElement:()=>I0,error:()=>at,getConsoleFunction:()=>y1,log:()=>za,setConsoleFunction:()=>v1,warn:()=>Oe,warnOnce:()=>Cs});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Np="181",Fg={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fp=0,Af=1,Bp=2,Og=3,zg=0,Ef=1,Op=2,Ci=3,Oi=0,Tn=1,Ri=2,Ii=0,Ur=1,fo=2,Cf=3,Rf=4,zp=5,or=100,kp=101,Vp=102,Gp=103,Hp=104,Wp=200,Xp=201,qp=202,Yp=203,il=204,rl=205,Zp=206,Jp=207,$p=208,Kp=209,jp=210,Qp=211,e0=212,t0=213,n0=214,gc=0,vc=1,yc=2,Nr=3,_c=4,bc=5,Mc=6,Sc=7,po=0,i0=1,r0=2,Hi=0,s0=1,a0=2,o0=3,l0=4,c0=5,h0=6,u0=7,vu="attached",f0="detached",wc=300,Wi=301,dr=302,mo=303,xo=304,Gs=306,La=1e3,Pn=1001,Da=1002,un=1003,If=1004,kg=1004,Hs=1005,Vg=1005,jt=1006,go=1007,Gg=1007,Pi=1008,Hg=1008,oi=1009,Pf=1010,Lf=1011,Ws=1012,Tc=1013,Xi=1014,Ln=1015,Yr=1016,Ac=1017,Ec=1018,Xs=1020,Df=35902,Uf=35899,Nf=1021,Ff=1022,wn=1023,As=1026,qs=1027,Cc=1028,vo=1029,Rc=1030,Ic=1031,Wg=1032,Pc=1033,yo=33776,_o=33777,bo=33778,Mo=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,Bc=37492,Oc=37496,zc=37808,kc=37809,Vc=37810,Gc=37811,Hc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,Jc=37818,$c=37819,Kc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,rh=36285,sh=36286,d0=2200,p0=2201,m0=2202,Ua=2300,sl=2301,Qo=2302,Lr=2400,Dr=2401,Na=2402,ah=2500,Bf=2501,x0=0,g0=1,v0=2,y0=3200,_0=3201,Xg=3202,qg=3203,pr=0,b0=1,qi="",gn="srgb",Fr="srgb-linear",Fa="linear",Ct="srgb",Yg=0,Pr=7680,Zg=7681,Jg=7682,$g=7683,Kg=34055,jg=34056,Qg=5386,e1=512,t1=513,n1=514,i1=515,r1=516,s1=517,a1=518,yu=519,M0=512,S0=513,w0=514,Of=515,T0=516,A0=517,E0=518,C0=519,Ba=35044,zf=35048,o1=35040,l1=35045,c1=35049,h1=35041,u1=35046,f1=35050,d1=35042,p1="100",kf="300 es",kn=2e3,Es=2001,m1={COMPUTE:"compute",RENDER:"render"},x1={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},g1={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"};function R0(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}var r_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ia(r,e){return new r_[r](e)}function Oa(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function I0(){let r=Oa("canvas");return r.style.display="block",r}var Rx={},Br=null;function v1(r){Br=r}function y1(){return Br}function za(...r){let e="THREE."+r.shift();Br?Br("log",e,...r):console.log(e,...r)}function Oe(...r){let e="THREE."+r.shift();Br?Br("warn",e,...r):console.warn(e,...r)}function at(...r){let e="THREE."+r.shift();Br?Br("error",e,...r):console.error(e,...r)}function Cs(...r){let e=r.join(" ");e in Rx||(Rx[e]=!0,Oe(...r))}function _1(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ix=1234567,Ts=Math.PI/180,Rs=180/Math.PI;function $n(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function st(r,e,t){return Math.max(e,Math.min(t,r))}function P0(r,e){return(r%e+e)%e}function s_(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function a_(r,e,t){return r!==e?(t-r)/(e-r):0}function el(r,e,t){return(1-t)*r+t*e}function o_(r,e,t,n){return el(r,e,1-Math.exp(-t*n))}function l_(r,e=1){return e-Math.abs(P0(r,e*2)-e)}function c_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function h_(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function u_(r,e){return r+Math.floor(Math.random()*(e-r+1))}function f_(r,e){return r+Math.random()*(e-r)}function d_(r){return r*(.5-Math.random())}function p_(r){r!==void 0&&(Ix=r);let e=Ix+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function m_(r){return r*Ts}function x_(r){return r*Rs}function g_(r){return(r&r-1)===0&&r!==0}function v_(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function y_(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function __(r,e,t,n,i){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),f=a((e-n)/2),d=s((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":r.set(o*h,l*u,l*f,o*c);break;case"YZY":r.set(l*f,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*f,o*h,o*c);break;case"XZX":r.set(o*h,l*p,l*d,o*c);break;case"YXY":r.set(l*d,o*h,l*p,o*c);break;case"ZYZ":r.set(l*p,l*d,o*h,o*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function In(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function ft(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var b1={DEG2RAD:Ts,RAD2DEG:Rs,generateUUID:$n,clamp:st,euclideanModulo:P0,mapLinear:s_,inverseLerp:a_,lerp:el,damp:o_,pingpong:l_,smoothstep:c_,smootherstep:h_,randInt:u_,randFloat:f_,randFloatSpread:d_,seededRandom:p_,degToRad:m_,radToDeg:x_,isPowerOfTwo:g_,ceilPowerOfTwo:v_,floorPowerOfTwo:y_,setQuaternionFromProperEuler:__,normalize:ft,denormalize:In},Ce=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*i+e.x,this.y=s*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=s[a+0],d=s[a+1],p=s[a+2],v=s[a+3];if(o<=0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o>=1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=v;return}if(u!==v||l!==f||c!==d||h!==p){let x=l*f+c*d+h*p+u*v;x<0&&(f=-f,d=-d,p=-p,v=-v,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+v*o}else{l=l*m+f*o,c=c*m+d*o,h=h*m+p*o,u=u*m+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],f=s[a+1],d=s[a+2],p=s[a+3];return e[t]=o*p+h*u+l*d-c*f,e[t+1]=l*p+h*f+c*u-o*d,e[t+2]=c*p+h*d+o*f-l*u,e[t+3]=h*p-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),f=l(n/2),d=l(i/2),p=l(s/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(s+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(s-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,i=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class r{constructor(e=0,t=0,n=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Px.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Px.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-s*i),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zd.copy(this).projectOnVector(e),this.sub(zd)}reflect(e){return this.sub(zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zd=new O,Px=new vn,ht=class r{constructor(e,t,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c)}set(e,t,n,i,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],x=i[3],m=i[6],_=i[1],y=i[4],S=i[7],E=i[2],T=i[5],U=i[8];return s[0]=a*v+o*_+l*E,s[3]=a*x+o*y+l*T,s[6]=a*m+o*S+l*U,s[1]=c*v+h*_+u*E,s[4]=c*x+h*y+u*T,s[7]=c*m+h*S+u*U,s[2]=f*v+d*_+p*E,s[5]=f*x+d*y+p*T,s[8]=f*m+d*S+p*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*s,d=c*s-a*l,p=t*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*s-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(kd.makeScale(e,t)),this}rotate(e){return this.premultiply(kd.makeRotation(-e)),this}translate(e,t){return this.premultiply(kd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kd=new ht,Lx=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dx=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b_(){let r={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ct&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(i.r=Pa(i.r),i.g=Pa(i.g),i.b=Pa(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,a){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Cs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Cs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Fr]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Lx,fromXYZ:Dx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Lx,fromXYZ:Dx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),r}var vt=b_();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Pa(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var ha,al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ha===void 0&&(ha=Oa("canvas")),ha.width=e.width,ha.height=e.height;let i=ha.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=ha}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Oa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ar(s[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ar(t[n]/255)*255):t[n]=ar(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},M_=0,Si=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=$n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Vd(i[a].image)):s.push(Vd(i[a]))}else s=Vd(i);n.url=s}return t||(e.images[this.uuid]=n),n}};function Vd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?al.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var S_=0,Gd=new O,en=class r extends Kn{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,n=Pn,i=Pn,s=jt,a=Pi,o=wn,l=oi,c=r.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=$n(),this.name="",this.source=new Si(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Gd).x}get height(){return this.source.getSize(Gd).y}get depth(){return this.source.getSize(Gd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=wc;en.DEFAULT_ANISOTROPY=1;var _t=class r{constructor(e=0,t=0,n=0,i=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(d+1)/2,E=(m+1)/2,T=(h+f)/4,U=(u+v)/4,B=(p+x)/4;return y>S&&y>E?y<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(y),i=T/n,s=U/n):S>E?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=T/i,s=B/i):E<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(E),n=U/s,i=B/s),this.set(n,i,s,t),this}let _=Math.sqrt((x-p)*(x-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new en(i);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Si(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Is=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Is(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Ps=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=un,this.minFilter=un,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bu=class extends jn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Ps(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},an=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(s,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ih.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ih.copy(n.boundingBox)),Ih.applyMatrix4(e.matrixWorld),this.union(Ih)}let i=e.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),Ph.subVectors(this.max,zo),ua.subVectors(e.a,zo),fa.subVectors(e.b,zo),da.subVectors(e.c,zo),wr.subVectors(fa,ua),Tr.subVectors(da,fa),fs.subVectors(ua,da);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-fs.z,fs.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,fs.z,0,-fs.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-fs.y,fs.x,0];return!Hd(t,ua,fa,da,Ph)||(t=[1,0,0,0,1,0,0,0,1],!Hd(t,ua,fa,da,Ph))?!1:(Lh.crossVectors(wr,Tr),t=[Lh.x,Lh.y,Lh.z],Hd(t,ua,fa,da,Ph))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new O,new O,new O,new O,new O,new O,new O,new O],vi=new O,Ih=new an,ua=new O,fa=new O,da=new O,wr=new O,Tr=new O,fs=new O,zo=new O,Ph=new O,Lh=new O,ds=new O;function Hd(r,e,t,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){ds.fromArray(r,s);let o=i.x*Math.abs(ds.x)+i.y*Math.abs(ds.y)+i.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var w_=new an,ko=new O,Wd=new O,sn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):w_.setFromPoints(e).getCenter(n);let i=0;for(let s=0,a=e.length;s<a;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ko.subVectors(e,this.center);let t=ko.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ko,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ko.copy(e.center).add(Wd)),this.expandByPoint(ko.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qi=new O,Xd=new O,Dh=new O,Ar=new O,qd=new O,Uh=new O,Yd=new O,lr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Xd.copy(e).add(t).multiplyScalar(.5),Dh.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(Xd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Dh),o=Ar.dot(this.direction),l=-Ar.dot(Dh),c=Ar.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=s*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*s+o)),f=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(u=Math.max(0,-(a*s+o)),f=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+f*(f+2*l)+c);else f=a>0?-s:s,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xd).addScaledVector(Dh,f),d}intersectSphere(e,t){Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,s=e.radius*e.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,s){qd.subVectors(t,e),Uh.subVectors(n,e),Yd.crossVectors(qd,Uh);let a=this.direction.dot(Yd),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ar.subVectors(this.origin,e);let l=o*this.direction.dot(Uh.crossVectors(Ar,Uh));if(l<0)return null;let c=o*this.direction.dot(qd.cross(Ar));if(c<0||l+c>a)return null;let h=-o*Ar.dot(Yd);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class r{constructor(e,t,n,i,s,a,o,l,c,h,u,f,d,p,v,x){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,a,o,l,c,h,u,f,d,p,v,x)}set(e,t,n,i,s,a,o,l,c,h,u,f,d,p,v,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/pa.setFromMatrixColumn(e,0).length(),s=1/pa.setFromMatrixColumn(e,1).length(),a=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+p*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f+v*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=p*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+p,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T_,e,A_)}lookAt(e,t,n){let i=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Er.crossVectors(n,Zn),Er.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Er.crossVectors(n,Zn)),Er.normalize(),Nh.crossVectors(Zn,Er),i[0]=Er.x,i[4]=Nh.x,i[8]=Zn.x,i[1]=Er.y,i[5]=Nh.y,i[9]=Zn.y,i[2]=Er.z,i[6]=Nh.z,i[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],x=n[10],m=n[14],_=n[3],y=n[7],S=n[11],E=n[15],T=i[0],U=i[4],B=i[8],A=i[12],M=i[1],N=i[5],k=i[9],X=i[13],q=i[2],G=i[6],$=i[10],_e=i[14],W=i[3],te=i[7],j=i[11],Y=i[15];return s[0]=a*T+o*M+l*q+c*W,s[4]=a*U+o*N+l*G+c*te,s[8]=a*B+o*k+l*$+c*j,s[12]=a*A+o*X+l*_e+c*Y,s[1]=h*T+u*M+f*q+d*W,s[5]=h*U+u*N+f*G+d*te,s[9]=h*B+u*k+f*$+d*j,s[13]=h*A+u*X+f*_e+d*Y,s[2]=p*T+v*M+x*q+m*W,s[6]=p*U+v*N+x*G+m*te,s[10]=p*B+v*k+x*$+m*j,s[14]=p*A+v*X+x*_e+m*Y,s[3]=_*T+y*M+S*q+E*W,s[7]=_*U+y*N+S*G+E*te,s[11]=_*B+y*k+S*$+E*j,s[15]=_*A+y*X+S*_e+E*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],v=e[7],x=e[11],m=e[15];return p*(+s*l*u-i*c*u-s*o*f+n*c*f+i*o*d-n*l*d)+v*(+t*l*d-t*c*f+s*a*f-i*a*d+i*c*h-s*l*h)+x*(+t*c*u-t*o*d-s*a*u+n*a*d+s*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],v=e[13],x=e[14],m=e[15],_=u*x*c-v*f*c+v*l*d-o*x*d-u*l*m+o*f*m,y=p*f*c-h*x*c-p*l*d+a*x*d+h*l*m-a*f*m,S=h*v*c-p*u*c+p*o*d-a*v*d-h*o*m+a*u*m,E=p*u*l-h*v*l-p*o*f+a*v*f+h*o*x-a*u*x,T=t*_+n*y+i*S+s*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/T;return e[0]=_*U,e[1]=(v*f*s-u*x*s-v*i*d+n*x*d+u*i*m-n*f*m)*U,e[2]=(o*x*s-v*l*s+v*i*c-n*x*c-o*i*m+n*l*m)*U,e[3]=(u*l*s-o*f*s-u*i*c+n*f*c+o*i*d-n*l*d)*U,e[4]=y*U,e[5]=(h*x*s-p*f*s+p*i*d-t*x*d-h*i*m+t*f*m)*U,e[6]=(p*l*s-a*x*s-p*i*c+t*x*c+a*i*m-t*l*m)*U,e[7]=(a*f*s-h*l*s+h*i*c-t*f*c-a*i*d+t*l*d)*U,e[8]=S*U,e[9]=(p*u*s-h*v*s-p*n*d+t*v*d+h*n*m-t*u*m)*U,e[10]=(a*v*s-p*o*s+p*n*c-t*v*c-a*n*m+t*o*m)*U,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*d-t*o*d)*U,e[12]=E*U,e[13]=(h*v*i-p*u*i+p*n*f-t*v*f-h*n*x+t*u*x)*U,e[14]=(p*o*i-a*v*i-p*n*l+t*v*l+a*n*x-t*o*x)*U,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*f+t*o*f)*U,this}scale(e){let t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,a){return this.set(1,n,s,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,f=s*c,d=s*h,p=s*u,v=a*h,x=a*u,m=o*u,_=l*c,y=l*h,S=l*u,E=n.x,T=n.y,U=n.z;return i[0]=(1-(v+m))*E,i[1]=(d+S)*E,i[2]=(p-y)*E,i[3]=0,i[4]=(d-S)*T,i[5]=(1-(f+m))*T,i[6]=(x+_)*T,i[7]=0,i[8]=(p+y)*U,i[9]=(x-_)*U,i[10]=(1-(f+v))*U,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=pa.set(i[0],i[1],i[2]).length(),a=pa.set(i[4],i[5],i[6]).length(),o=pa.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],yi.copy(this);let c=1/s,h=1/a,u=1/o;return yi.elements[0]*=c,yi.elements[1]*=c,yi.elements[2]*=c,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=u,yi.elements[9]*=u,yi.elements[10]*=u,t.setFromRotationMatrix(yi),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,a,o=kn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),p,v;if(l)p=s/(a-s),v=a*s/(a-s);else if(o===kn)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Es)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,a,o=kn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),p,v;if(l)p=1/(a-s),v=a/(a-s);else if(o===kn)p=-2/(a-s),v=-(a+s)/(a-s);else if(o===Es)p=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pa=new O,yi=new ot,T_=new O(0,0,0),A_=new O(1,1,1),Er=new O,Nh=new O,Zn=new O,Ux=new ot,Nx=new vn,Gn=class r{constructor(e=0,t=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ux.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ux,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nx.setFromEuler(this),this.setFromQuaternion(Nx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E_=0,Fx=new O,ma=new vn,er=new ot,Fh=new O,Vo=new O,C_=new O,R_=new vn,Bx=new O(1,0,0),Ox=new O(0,1,0),zx=new O(0,0,1),kx={type:"added"},I_={type:"removed"},xa={type:"childadded",child:null},Zd={type:"childremoved",child:null},bt=class r extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E_++}),this.uuid=$n(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new O,t=new Gn,n=new vn,i=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ot},normalMatrix:{value:new ht}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(Bx,e)}rotateY(e){return this.rotateOnAxis(Ox,e)}rotateZ(e){return this.rotateOnAxis(zx,e)}translateOnAxis(e,t){return Fx.copy(e).applyQuaternion(this.quaternion),this.position.add(Fx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bx,e)}translateY(e){return this.translateOnAxis(Ox,e)}translateZ(e){return this.translateOnAxis(zx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(er.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fh.copy(e):Fh.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?er.lookAt(Vo,Fh,this.up):er.lookAt(Fh,Vo,this.up),this.quaternion.setFromRotationMatrix(er),i&&(er.extractRotation(i.matrixWorld),ma.setFromRotationMatrix(er),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kx),xa.child=e,this.dispatchEvent(xa),xa.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(I_),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),er.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),er.multiply(e.parent.matrixWorld)),e.applyMatrix4(er),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kx),xa.child=e,this.dispatchEvent(xa),xa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,C_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,R_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};bt.DEFAULT_UP=new O(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new O,tr=new O,Jd=new O,nr=new O,ga=new O,va=new O,Vx=new O,$d=new O,Kd=new O,jd=new O,Qd=new _t,ep=new _t,tp=new _t,Mi=class r{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){_i.subVectors(i,t),tr.subVectors(n,t),Jd.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(tr),l=_i.dot(Jd),c=tr.dot(tr),h=tr.dot(Jd),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(e,t,n,i,s,a,o,l){return this.getBarycoord(e,t,n,i,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,nr.x),l.addScaledVector(a,nr.y),l.addScaledVector(o,nr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,a){return Qd.setScalar(0),ep.setScalar(0),tp.setScalar(0),Qd.fromBufferAttribute(e,t),ep.fromBufferAttribute(e,n),tp.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Qd,s.x),a.addScaledVector(ep,s.y),a.addScaledVector(tp,s.z),a}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),tr.subVectors(e,t),_i.cross(tr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),tr.subVectors(this.a,this.b),_i.cross(tr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return r.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,a,o;ga.subVectors(i,n),va.subVectors(s,n),$d.subVectors(e,n);let l=ga.dot($d),c=va.dot($d);if(l<=0&&c<=0)return t.copy(n);Kd.subVectors(e,i);let h=ga.dot(Kd),u=va.dot(Kd);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(ga,a);jd.subVectors(e,s);let d=ga.dot(jd),p=va.dot(jd);if(p>=0&&d<=p)return t.copy(s);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(va,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Vx.subVectors(s,i),o=(u-h)/(u-h+(d-p)),t.copy(i).addScaledVector(Vx,o);let m=1/(x+v+f);return a=v*m,o=f*m,t.copy(n).addScaledVector(ga,a).addScaledVector(va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Bh={h:0,s:0,l:0};function np(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=vt.workingColorSpace){if(e=P0(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=np(a,s,e+1/3),this.g=np(a,s,e),this.b=np(a,s,e-1/3)}return vt.colorSpaceToWorking(this,i),this}setStyle(e,t=gn){function n(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=M1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return vt.workingToColorSpace(Mn.copy(this),e),Math.round(st(Mn.r*255,0,255))*65536+Math.round(st(Mn.g*255,0,255))*256+Math.round(st(Mn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,i=Mn.g,s=Mn.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=gn){vt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,i=Mn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Bh);let n=el(Cr.h,Bh.h,t),i=el(Cr.s,Bh.s,t),s=el(Cr.l,Bh.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new ke;ke.NAMES=M1;var P_=0,on=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=$n(),this.name="",this.type="Material",this.blending=Ur,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=rl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==il&&(n.blendSrc=this.blendSrc),this.blendDst!==rl&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=i(e.textures),a=i(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=class extends on{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rr=L_();function L_(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:s,exponentTable:a,offsetTable:o}}function zn(r){Math.abs(r)>65504&&Oe("DataUtils.toHalfFloat(): Value out of range."),r=st(r,-65504,65504),rr.floatView[0]=r;let e=rr.uint32View[0],t=e>>23&511;return rr.baseTable[t]+((e&8388607)>>rr.shiftTable[t])}function Ko(r){let e=r>>10;return rr.uint32View[0]=rr.mantissaTable[rr.offsetTable[e]+(r&1023)]+rr.exponentTable[e],rr.floatView[0]}var Mu=class{static toHalfFloat(e){return zn(e)}static fromHalfFloat(e){return Ko(e)}},nn=new O,Oh=new Ce,D_=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ba,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oh.fromBufferAttribute(this,t),Oh.applyMatrix3(e),this.setXY(t,Oh.x,Oh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ba&&(e.usage=this.usage),e}},Su=class extends Mt{constructor(e,t,n){super(new Int8Array(e),t,n)}},wu=class extends Mt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Tu=class extends Mt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},Au=class extends Mt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Va=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Eu=class extends Mt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ga=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Cu=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Ko(this.array[e*this.itemSize]);return this.normalized&&(t=In(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=zn(t),this}getY(e){let t=Ko(this.array[e*this.itemSize+1]);return this.normalized&&(t=In(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=zn(t),this}getZ(e){let t=Ko(this.array[e*this.itemSize+2]);return this.normalized&&(t=In(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=zn(t),this}getW(e){let t=Ko(this.array[e*this.itemSize+3]);return this.normalized&&(t=In(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=zn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this.array[e+2]=zn(i),this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=zn(t),this.array[e+1]=zn(n),this.array[e+2]=zn(i),this.array[e+3]=zn(s),this}},We=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},U_=0,ri=new ot,ip=new bt,ya=new O,Jn=new an,Go=new an,hn=new O,lt=class r extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=$n(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(R0(e)?Ga:Va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ht().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Go.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Jn.min,Go.min),Jn.expandByPoint(hn),hn.addVectors(Jn.max,Go.max),Jn.expandByPoint(hn)):(Jn.expandByPoint(Go.min),Jn.expandByPoint(Go.max))}Jn.getCenter(n);let i=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hn.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(e,c),hn.add(ya)),i=Math.max(i,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<n.count;B++)o[B]=new O,l[B]=new O;let c=new O,h=new O,u=new O,f=new Ce,d=new Ce,p=new Ce,v=new O,x=new O;function m(B,A,M){c.fromBufferAttribute(n,B),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,B),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let N=1/(d.x*p.y-p.x*d.y);isFinite(N)&&(v.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(N),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(N),o[B].add(v),o[A].add(v),o[M].add(v),l[B].add(x),l[A].add(x),l[M].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let B=0,A=_.length;B<A;++B){let M=_[B],N=M.start,k=M.count;for(let X=N,q=N+k;X<q;X+=3)m(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let y=new O,S=new O,E=new O,T=new O;function U(B){E.fromBufferAttribute(i,B),T.copy(E);let A=o[B];y.copy(A),y.sub(E.multiplyScalar(E.dot(A))).normalize(),S.crossVectors(T,A);let N=S.dot(l[B])<0?-1:1;a.setXYZW(B,y.x,y.y,y.z,N)}for(let B=0,A=_.length;B<A;++B){let M=_[B],N=M.start,k=M.count;for(let X=N,q=N+k;X<q;X+=3)U(e.getX(X+0)),U(e.getX(X+1)),U(e.getX(X+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new O,s=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),v=e.getX(f+1),x=e.getX(f+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,x),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,x=l.length;v<x;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new Mt(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gx=new ot,ps=new lr,zh=new sn,Hx=new O,kh=new O,Vh=new O,Gh=new O,rp=new O,Hh=new O,Wx=new O,Wh=new O,Ht=class extends bt{constructor(e=new lt,t=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){Hh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(rp.fromBufferAttribute(u,e),a?Hh.addScaledVector(rp,h):Hh.addScaledVector(rp.sub(t),h))}t.add(Hh)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(zh.containsPoint(ps.origin)===!1&&(ps.intersectSphere(zh,Hx)===null||ps.origin.distanceToSquared(Hx)>(e.far-e.near)**2))&&(Gx.copy(s).invert(),ps.copy(e.ray).applyMatrix4(Gx),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let S=_,E=y;S<E;S+=3){let T=o.getX(S),U=o.getX(S+1),B=o.getX(S+2);i=Xh(this,m,e,n,c,h,u,T,U,B),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let x=p,m=v;x<m;x+=3){let _=o.getX(x),y=o.getX(x+1),S=o.getX(x+2);i=Xh(this,a,e,n,c,h,u,_,y,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),y=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let S=_,E=y;S<E;S+=3){let T=S,U=S+1,B=S+2;i=Xh(this,m,e,n,c,h,u,T,U,B),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=p,m=v;x<m;x+=3){let _=x,y=x+1,S=x+2;i=Xh(this,a,e,n,c,h,u,_,y,S),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}};function N_(r,e,t,n,i,s,a,o){let l;if(e.side===Tn?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,e.side===Oi,o),l===null)return null;Wh.copy(o),Wh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Wh);return c<t.near||c>t.far?null:{distance:c,point:Wh.clone(),object:r}}function Xh(r,e,t,n,i,s,a,o,l,c){r.getVertexPosition(o,kh),r.getVertexPosition(l,Vh),r.getVertexPosition(c,Gh);let h=N_(r,e,t,n,kh,Vh,Gh,Wx);if(h){let u=new O;Mi.getBarycoord(Wx,kh,Vh,Gh,u),i&&(h.uv=Mi.getInterpolatedAttribute(i,o,l,c,u,new Ce)),s&&(h.uv1=Mi.getInterpolatedAttribute(s,o,l,c,u,new Ce)),a&&(h.normal=Mi.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};Mi.getNormal(kh,Vh,Gh,f.normal),h.face=f,h.barycoord=u}return h}var zi=class r extends lt{constructor(e=1,t=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,a,s,0),p("z","y","x",1,-1,n,t,-e,a,s,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function p(v,x,m,_,y,S,E,T,U,B,A){let M=S/U,N=E/B,k=S/2,X=E/2,q=T/2,G=U+1,$=B+1,_e=0,W=0,te=new O;for(let j=0;j<$;j++){let Y=j*N-X;for(let Me=0;Me<G;Me++){let be=Me*M-k;te[v]=be*_,te[x]=Y*y,te[m]=q,c.push(te.x,te.y,te.z),te[v]=0,te[x]=0,te[m]=T>0?1:-1,h.push(te.x,te.y,te.z),u.push(Me/U),u.push(1-j/B),_e+=1}}for(let j=0;j<B;j++)for(let Y=0;Y<U;Y++){let Me=f+Y+G*j,be=f+Y+G*(j+1),Ae=f+(Y+1)+G*(j+1),Ge=f+(Y+1)+G*j;l.push(Me,be,Ge),l.push(be,Ae,Ge),W+=6}o.addGroup(d,W,A),d+=W,f+=_e}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(r){let e={};for(let t in r){e[t]={};for(let n in r[t]){let i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function An(r){let e={};for(let t=0;t<r.length;t++){let n=Ys(r[t]);for(let i in n)e[i]=n[i]}return e}function F_(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function L0(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var D0={clone:Ys,merge:An},B_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends on{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B_,this.fragmentShader=O_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=F_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ds=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rr=new O,Xx=new Ce,qx=new Ce,rn=class extends Ds{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Xx,qx),t.subVectors(qx,Xx)}setViewOffset(e,t,n,i,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_a=-90,ba=1,ol=class extends bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(_a,ba,e,t);i.layers=this.layers,this.add(i);let s=new rn(_a,ba,e,t);s.layers=this.layers,this.add(s);let a=new rn(_a,ba,e,t);a.layers=this.layers,this.add(a);let o=new rn(_a,ba,e,t);o.layers=this.layers,this.add(o);let l=new rn(_a,ba,e,t);l.layers=this.layers,this.add(l);let c=new rn(_a,ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Or=class extends en{constructor(e=[],t=Wi,n,i,s,a,o,l,c,h){super(e,t,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ll=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Or(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new zi(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Ii});s.uniforms.tEquirect.value=t;let a=new Ht(i,s),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=jt),new ol(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(s)}},sr=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},z_={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new sr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cl=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},hl=class r{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ul=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=$n()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$n()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new O,cr=class r{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=In(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=In(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=In(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=In(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=In(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},kr=class extends on{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ma,Ho=new O,Sa=new O,wa=new O,Ta=new Ce,Wo=new Ce,S1=new ot,qh=new O,Xo=new O,Yh=new O,Yx=new Ce,sp=new Ce,Zx=new Ce,Ns=class extends bt{constructor(e=new kr){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(t,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new cr(n,3,0,!1)),Ma.setAttribute("uv",new cr(n,2,3,!1))}this.geometry=Ma,this.material=e,this.center=new Ce(.5,.5),this.count=1}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),S1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-wa.z);let n=this.material.rotation,i,s;n!==0&&(s=Math.cos(n),i=Math.sin(n));let a=this.center;Zh(qh.set(-.5,-.5,0),wa,a,Sa,i,s),Zh(Xo.set(.5,-.5,0),wa,a,Sa,i,s),Zh(Yh.set(.5,.5,0),wa,a,Sa,i,s),Yx.set(0,0),sp.set(1,0),Zx.set(1,1);let o=e.ray.intersectTriangle(qh,Xo,Yh,!1,Ho);if(o===null&&(Zh(Xo.set(-.5,.5,0),wa,a,Sa,i,s),sp.set(0,1),o=e.ray.intersectTriangle(qh,Yh,Xo,!1,Ho),o===null))return;let l=e.ray.origin.distanceTo(Ho);l<e.near||l>e.far||t.push({distance:l,point:Ho.clone(),uv:Mi.getInterpolation(Ho,qh,Xo,Yh,Yx,sp,Zx,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zh(r,e,t,n,i,s){Ta.subVectors(r,t).addScalar(.5).multiply(n),i!==void 0?(Wo.x=s*Ta.x-i*Ta.y,Wo.y=i*Ta.x+s*Ta.y):Wo.copy(Ta),r.copy(e),r.x+=Wo.x,r.y+=Wo.y,r.applyMatrix4(S1)}var Jh=new O,Jx=new O,fl=class extends bt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,s;for(s=0;s<i.length&&!(t<i[s].distance);s++);return i.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Jh.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Jh);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Jh.setFromMatrixPosition(e.matrixWorld),Jx.setFromMatrixPosition(this.matrixWorld);let n=Jh.distanceTo(Jx)/e.zoom;t[0].object.visible=!0;let i,s;for(i=1,s=t.length;i<s;i++){let a=t[i].distance;if(t[i].object.visible&&(a-=a*t[i].hysteresis),n>=a)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<s;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,s=n.length;i<s;i++){let a=n[i];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},$x=new O,Kx=new _t,jx=new _t,k_=new O,Qx=new ot,$h=new O,ap=new sn,eg=new ot,op=new lr,dl=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vu,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$h),this.boundingBox.expandByPoint($h)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$h),this.boundingSphere.expandByPoint($h)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ap.copy(this.boundingSphere),ap.applyMatrix4(i),e.ray.intersectsSphere(ap)!==!1&&(eg.copy(i).invert(),op.copy(e.ray).applyMatrix4(eg),!(this.boundingBox!==null&&op.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,op)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===f0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Kx.fromBufferAttribute(i.attributes.skinIndex,e),jx.fromBufferAttribute(i.attributes.skinWeight,e),$x.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=jx.getComponent(s);if(a!==0){let o=Kx.getComponent(s);Qx.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(k_.copy($x).applyMatrix4(Qx),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ha=class extends bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vn=class extends en{constructor(e=null,t=1,n=1,i,s,a,o,l,c=un,h=un,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tg=new ot,V_=new ot,pl=class r{constructor(e=[],t=[]){this.uuid=$n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:V_;tg.multiplyMatrices(o,t[s]),tg.toArray(n,s*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vn(t,e,e,wn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],a=t[s];a===void 0&&(Oe("Skeleton: No bone found with UUID:",s),a=new Ha),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},ki=class extends Mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new ot,ng=new ot,Kh=[],ig=new an,G_=new ot,qo=new Ht,Yo=new sn,Fs=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,G_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),ig.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(ig)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Aa),Yo.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(qo.geometry=this.geometry,qo.material=this.material,qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(n),e.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,Aa),ng.multiplyMatrices(n,Aa),qo.matrixWorld=ng,qo.raycast(e,Kh);for(let a=0,o=Kh.length;a<o;a++){let l=Kh[a];l.instanceId=s,l.object=this,t.push(l)}Kh.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(i*this.count),i,this.count,Cc,Ln));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lp=new O,H_=new O,W_=new ht,bi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=lp.subVectors(n,t).cross(H_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(lp),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||W_.getNormalMatrix(e),i=this.coplanarPoint(lp).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new sn,X_=new Ce(.5,.5),jh=new O,hr=class{constructor(e=new bi,t=new bi,n=new bi,i=new bi,s=new bi,a=new bi){this.planes=[e,t,n,i,s,a]}set(e,t,n,i,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let i=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],v=s[9],x=s[10],m=s[11],_=s[12],y=s[13],S=s[14],E=s[15];if(i[0].setComponents(c-a,d-h,m-p,E-_).normalize(),i[1].setComponents(c+a,d+h,m+p,E+_).normalize(),i[2].setComponents(c+o,d+u,m+v,E+y).normalize(),i[3].setComponents(c-o,d-u,m-v,E-y).normalize(),n)i[4].setComponents(l,f,x,S).normalize(),i[5].setComponents(c-l,d-f,m-x,E-S).normalize();else if(i[4].setComponents(c-l,d-f,m-x,E-S).normalize(),t===kn)i[5].setComponents(c+l,d+f,m+x,E+S).normalize();else if(t===Es)i[5].setComponents(l,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=X_.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(jh.x=i.normal.x>0?e.max.x:e.min.x,jh.y=i.normal.y>0?e.max.y:e.min.y,jh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(jh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ni=new ot,Fi=new hr,ml=class r{constructor(){this.coordinateSystem=kn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fi.setFromProjectionMatrix(Ni,i.coordinateSystem,i.reversedDepth),Fi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fi.setFromProjectionMatrix(Ni,i.coordinateSystem,i.reversedDepth),Fi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fi.setFromProjectionMatrix(Ni,i.coordinateSystem,i.reversedDepth),Fi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fi.setFromProjectionMatrix(Ni,i.coordinateSystem,i.reversedDepth),Fi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(Ni.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),Fi.setFromProjectionMatrix(Ni,i.coordinateSystem,i.reversedDepth),Fi.containsPoint(e))return!0}return!1}clone(){return new r}};function cp(r,e){return r-e}function q_(r,e){return r.z-e.z}function Y_(r,e){return e.z-r.z}var Sp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},On=new ot,Z_=new ke(1,1,1),rg=new hr,J_=new ml,Qh=new an,xs=new sn,Zo=new O,sg=new O,$_=new O,hp=new Sp,Sn=new Ht,eu=[];function K_(r,e,t=0){let n=e.itemSize;if(r.isInterleavedBufferAttribute||r.array.constructor!==e.array.constructor){let i=r.count;for(let s=0;s<i;s++)for(let a=0;a<n;a++)e.setComponent(s+t,a,r.getComponent(s,a))}else e.array.set(r.array,t*n);e.needsUpdate=!0}function gs(r,e){if(r.constructor!==e.constructor){let t=Math.min(r.length,e.length);for(let n=0;n<t;n++)e[n]=r[n]}else{let t=Math.min(r.length,e.length);e.set(new r.constructor(r.buffer,0,t))}}var xl=class extends Ht{constructor(e,t,n=t*2,i){super(new lt,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Vn(t,e,e,wn,Ln);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Vn(t,e,e,vo,Xi);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Vn(t,e,e,wn,Ln);n.colorSpace=vt.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let a=e.getAttribute(s),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Mt(h,l,c);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Mt(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),s=t.getAttribute(n);if(i.itemSize!==s.itemSize||i.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingBoxAt(s,Qh).applyMatrix4(On),e.union(Qh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let s=t[n].geometryIndex;this.getMatrixAt(n,On),this.getBoundingSphereAt(s,xs).applyMatrix4(On),e.union(xs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(cp),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;On.identity().toArray(s.image.data,i*16),s.needsUpdate=!0;let a=this._colorsTexture;return a&&(Z_.toArray(a.image.data,i*4),a.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?a.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(cp),l=this._availableGeometryIds.shift(),s[l]=i):(l=this._geometryCount,this._geometryCount++,s.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,s=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(i&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),f=n.getAttribute(h);K_(u,f,l);let d=u.itemSize;for(let p=u.count,v=c;p<v;p++){let x=l+p;for(let m=0;m<d;m++)f.setComponent(x,m,0)}f.needsUpdate=!0,f.addUpdateRange(l*d,c*d)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let f=0;f<a.count;f++)s.setX(h+f,l+a.getX(f));for(let f=a.count,d=u;f<d;f++)s.setX(h+f,l);s.needsUpdate=!0,s.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,s=n.length;i<s;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),s=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=i[a],c=n[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:f}=c,d=s.index,p=d.array,v=e-u;for(let x=h;x<h+f;x++)p[x]=p[x]+v;d.array.copyWithin(t,h,h+f),d.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,f=s.attributes;for(let d in f){let p=f[d],{array:v,itemSize:x}=p;v.copyWithin(e*x,h*x,(h+u)*x),p.addUpdateRange(e*x,u*x)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let s=new an,a=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;a&&(h=a.getX(h)),s.expandByPoint(Zo.fromBufferAttribute(o,h))}i.boundingBox=s}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let s=new sn;this.getBoundingBoxAt(e,Qh),Qh.getCenter(s.center);let a=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Zo.fromBufferAttribute(o,u),l=Math.max(l,s.center.distanceToSquared(Zo))}s.radius=Math.sqrt(l),i.boundingSphere=s}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(cp);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),s=new Int32Array(e);gs(this._multiDrawCounts,i),gs(this._multiDrawStarts,s),this._multiDrawCounts=i,this._multiDrawStarts=s,this._maxInstanceCount=e;let a=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;a.dispose(),this._initIndirectTexture(),gs(a.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),gs(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),gs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new lt,this._initializeGeometry(s));let a=this.geometry;s.index&&gs(s.index.array,a.index.array);for(let o in s.attributes)gs(s.attributes[o].array,a.attributes[o].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,s=this.matrixWorld,a=this.geometry;Sn.material=this.material,Sn.geometry.index=a.index,Sn.geometry.attributes=a.attributes,Sn.geometry.boundingBox===null&&(Sn.geometry.boundingBox=new an),Sn.geometry.boundingSphere===null&&(Sn.geometry.boundingSphere=new sn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Sn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Sn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,Sn.geometry.boundingBox),this.getBoundingSphereAt(c,Sn.geometry.boundingSphere),Sn.raycast(e,eu);for(let u=0,f=eu.length;u<f;u++){let d=eu[u];d.object=this,d.batchId=o,t.push(d)}eu.length=0}Sn.material=null,Sn.geometry.index=null,Sn.geometry.attributes={},Sn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,p=d.image.data,v=n.isArrayCamera?J_:rg;f&&!n.isArrayCamera&&(On.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),rg.setFromProjectionMatrix(On,n.coordinateSystem,n.reversedDepth));let x=0;if(this.sortObjects){On.copy(this.matrixWorld).invert(),Zo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(On),sg.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(On);for(let y=0,S=l.length;y<S;y++)if(l[y].visible&&l[y].active){let E=l[y].geometryIndex;this.getMatrixAt(y,On),this.getBoundingSphereAt(E,xs).applyMatrix4(On);let T=!1;if(f&&(T=!v.intersectsSphere(xs,n)),!T){let U=u[E],B=$_.subVectors(xs.center,Zo).dot(sg);hp.push(U.start,U.count,B,y)}}let m=hp.list,_=this.customSort;_===null?m.sort(s.transparent?Y_:q_):_.call(this,m,n);for(let y=0,S=m.length;y<S;y++){let E=m[y];c[x]=E.start*o,h[x]=E.count,p[x]=E.index,x++}hp.reset()}else for(let m=0,_=l.length;m<_;m++)if(l[m].visible&&l[m].active){let y=l[m].geometryIndex,S=!1;if(f&&(this.getMatrixAt(m,On),this.getBoundingSphereAt(y,xs).applyMatrix4(On),S=!v.intersectsSphere(xs,n)),!S){let E=u[y];c[x]=E.start*o,h[x]=E.count,p[x]=m,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,s,a){this.onBeforeRender(e,null,i,s,a)}},fn=class extends on{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ru=new O,Iu=new O,ag=new ot,Jo=new lr,tu=new sn,up=new O,og=new O,Ai=class extends bt{constructor(e=new lt,t=new fn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Ru.fromBufferAttribute(t,i-1),Iu.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ru.distanceTo(Iu);e.setAttribute("lineDistance",new We(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tu.copy(n.boundingSphere),tu.applyMatrix4(i),tu.radius+=s,e.ray.intersectsSphere(tu)===!1)return;ag.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(ag);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=d,x=p-1;v<x;v+=c){let m=h.getX(v),_=h.getX(v+1),y=nu(this,e,Jo,l,m,_,v);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(p-1),x=h.getX(d),m=nu(this,e,Jo,l,v,x,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let v=d,x=p-1;v<x;v+=c){let m=nu(this,e,Jo,l,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){let v=nu(this,e,Jo,l,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function nu(r,e,t,n,i,s,a){let o=r.geometry.attributes.position;if(Ru.fromBufferAttribute(o,i),Iu.fromBufferAttribute(o,s),t.distanceSqToSegment(Ru,Iu,up,og)>n)return;up.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(up);if(!(c<e.near||c>e.far))return{distance:c,point:og.clone().applyMatrix4(r.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:r}}var lg=new O,cg=new O,Qn=class extends Ai{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)lg.fromBufferAttribute(t,i),cg.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lg.distanceTo(cg);e.setAttribute("lineDistance",new We(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},gl=class extends Ai{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wa=class extends on{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hg=new ot,wp=new lr,iu=new sn,ru=new O,vl=class extends bt{constructor(e=new lt,t=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),iu.copy(n.boundingSphere),iu.applyMatrix4(i),iu.radius+=s,e.ray.intersectsSphere(iu)===!1)return;hg.copy(i).invert(),wp.copy(e.ray).applyMatrix4(hg);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,v=d;p<v;p++){let x=c.getX(p);ru.fromBufferAttribute(u,x),ug(ru,x,l,i,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,v=d;p<v;p++)ru.fromBufferAttribute(u,p),ug(ru,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function ug(r,e,t,n,i,s,a){let o=wp.distanceSqToPoint(r);if(o<t){let l=new O;wp.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var yl=class extends en{constructor(e,t,n,i,s=jt,a=jt,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Pu=class extends yl{constructor(e,t,n,i,s,a,o,l){super({},e,t,n,i,s,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Lu=class extends en{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=un,this.minFilter=un,this.generateMipmaps=!1,this.needsUpdate=!0}},Bs=class extends en{constructor(e,t,n,i,s,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,s,u,f),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Du=class extends Bs{constructor(e,t,n,i,s,a){super(e,t,n,s,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Pn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Uu=class extends Bs{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Wi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Xa=class extends en{constructor(e,t,n,i,s,a,o,l,c){super(e,t,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qa=class extends en{constructor(e,t,n=Xi,i,s,a,o=un,l=un,c,h=As,u=1){if(h!==As&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Si(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ya=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},_l=class r extends lt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,p=n*2+s,v=i+1,x=new O,m=new O;for(let _=0;_<=p;_++){let y=0,S=0,E=0,T=0;if(_<=n){let A=_/n,M=A*Math.PI/2;S=-h-e*Math.cos(M),E=e*Math.sin(M),T=-e*Math.cos(M),y=A*u}else if(_<=n+s){let A=(_-n)/s;S=-h+A*t,E=e,T=0,y=u+A*f}else{let A=(_-n-s)/n,M=A*Math.PI/2;S=h+e*Math.sin(M),E=e*Math.cos(M),T=e*Math.sin(M),y=u+f+A*u}let U=Math.max(0,Math.min(1,y/d)),B=0;_===0?B=.5/i:_===p&&(B=-.5/i);for(let A=0;A<=i;A++){let M=A/i,N=M*Math.PI*2,k=Math.sin(N),X=Math.cos(N);m.x=-E*X,m.y=S,m.z=E*k,o.push(m.x,m.y,m.z),x.set(-E*X,T,E*k),x.normalize(),l.push(x.x,x.y,x.z),c.push(M+B,U)}if(_>0){let A=(_-1)*v;for(let M=0;M<i;M++){let N=A+M,k=A+M+1,X=_*v+M,q=_*v+M+1;a.push(N,k,X),a.push(k,q,X)}}}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},bl=class r extends lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new O,h=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(o,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Za=class r extends lt{constructor(e=1,t=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],f=[],d=[],p=0,v=[],x=n/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function _(){let S=new O,E=new O,T=0,U=(t-e)/n;for(let B=0;B<=s;B++){let A=[],M=B/s,N=M*(t-e)+e;for(let k=0;k<=i;k++){let X=k/i,q=X*l+o,G=Math.sin(q),$=Math.cos(q);E.x=N*G,E.y=-M*n+x,E.z=N*$,u.push(E.x,E.y,E.z),S.set(G,U,$).normalize(),f.push(S.x,S.y,S.z),d.push(X,1-M),A.push(p++)}v.push(A)}for(let B=0;B<i;B++)for(let A=0;A<s;A++){let M=v[A][B],N=v[A+1][B],k=v[A+1][B+1],X=v[A][B+1];(e>0||A!==0)&&(h.push(M,N,X),T+=3),(t>0||A!==s-1)&&(h.push(N,k,X),T+=3)}c.addGroup(m,T,0),m+=T}function y(S){let E=p,T=new Ce,U=new O,B=0,A=S===!0?e:t,M=S===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),p++;let N=p;for(let k=0;k<=i;k++){let q=k/i*l+o,G=Math.cos(q),$=Math.sin(q);U.x=A*$,U.y=x*M,U.z=A*G,u.push(U.x,U.y,U.z),f.push(0,M,0),T.x=G*.5+.5,T.y=$*.5*M+.5,d.push(T.x,T.y),p++}for(let k=0;k<i;k++){let X=E+k,q=N+k;S===!0?h.push(q,q+1,X):h.push(q+1,q,X),B+=3}c.addGroup(m,B,S===!0?1:2),m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class r extends Za{constructor(e=1,t=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ur=class r extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new O,S=new O,E=new O;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],S),d(t[T+2],E),l(y,S,E,_)}function l(_,y,S,E){let T=E+1,U=[];for(let B=0;B<=T;B++){U[B]=[];let A=_.clone().lerp(S,B/T),M=y.clone().lerp(S,B/T),N=T-B;for(let k=0;k<=N;k++)k===0&&B===T?U[B][k]=A:U[B][k]=A.clone().lerp(M,k/N)}for(let B=0;B<T;B++)for(let A=0;A<2*(T-B)-1;A++){let M=Math.floor(A/2);A%2===0?(f(U[B][M+1]),f(U[B+1][M]),f(U[B][M])):(f(U[B][M+1]),f(U[B+1][M+1]),f(U[B+1][M]))}}function c(_){let y=new O;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(_),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function h(){let _=new O;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let S=x(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;a.push(S,1-E)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],S=a[_+2],E=a[_+4],T=Math.max(y,S,E),U=Math.min(y,S,E);T>.9&&U<.1&&(y<.2&&(a[_+0]+=1),S<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let S=_*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function p(){let _=new O,y=new O,S=new O,E=new O,T=new Ce,U=new Ce,B=new Ce;for(let A=0,M=0;A<s.length;A+=9,M+=6){_.set(s[A+0],s[A+1],s[A+2]),y.set(s[A+3],s[A+4],s[A+5]),S.set(s[A+6],s[A+7],s[A+8]),T.set(a[M+0],a[M+1]),U.set(a[M+2],a[M+3]),B.set(a[M+4],a[M+5]),E.copy(_).add(y).add(S).divideScalar(3);let N=x(E);v(T,M+0,_,N),v(U,M+2,y,N),v(B,M+4,S,N)}}function v(_,y,S,E){E<0&&_.x===1&&(a[y]=_.x-1),S.x===0&&S.z===0&&(a[y]=E/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Ml=class r extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},su=new O,au=new O,fp=new O,ou=new Mi,Sl=class extends lt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),s=Math.cos(Ts*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:x,c:m}=ou;if(v.fromBufferAttribute(o,c[0]),x.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ou.getNormal(fp),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){let y=(_+1)%3,S=u[_],E=u[y],T=ou[h[_]],U=ou[h[y]],B=`${S}_${E}`,A=`${E}_${S}`;A in f&&f[A]?(fp.dot(f[A].normal)<=s&&(d.push(T.x,T.y,T.z),d.push(U.x,U.y,U.z)),f[A]=null):B in f||(f[B]={index0:c[_],index1:c[y],normal:fp.clone()})}}for(let p in f)if(f[p]){let{index0:v,index1:x}=f[p];su.fromBufferAttribute(o,v),au.fromBufferAttribute(o,x),d.push(su.x,su.y,su.z),d.push(au.x,au.y,au.z)}this.setAttribute("position",new We(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=t||(a.isVector2?new Ce:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,i=[],s=[],a=[],o=new O,l=new ot;for(let d=0;d<=e;d++){let p=d/e;i[d]=this.getTangentAt(p,new O)}s[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Os=class extends Hn{constructor(e=0,t=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wl=class extends Os{constructor(e,t,n,i,s,a){super(e,t,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function U0(){let r=0,e=0,t=0,n=0;function i(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let f=(a-s)/c-(o-s)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(s){let a=s*s,o=a*s;return r+e*s+t*a+n*o}}}var lu=new O,dp=new U0,pp=new U0,mp=new U0,Tl=class extends Hn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new O){let n=t,i=this.points,s=i.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(lu.subVectors(i[0],i[1]).add(i[0]),c=lu);let u=i[o%s],f=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(lu.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=lu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),x<1e-4&&(x=v),dp.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,x),pp.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,x),mp.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,x)}else this.curveType==="catmullrom"&&(dp.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),pp.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),mp.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(dp.calc(l),pp.calc(l),mp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new O().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function fg(r,e,t,n,i){let s=(n-e)*.5,a=(i-t)*.5,o=r*r,l=r*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*r+t}function j_(r,e){let t=1-r;return t*t*e}function Q_(r,e){return 2*(1-r)*r*e}function e3(r,e){return r*r*e}function tl(r,e,t,n){return j_(r,e)+Q_(r,t)+e3(r,n)}function t3(r,e){let t=1-r;return t*t*t*e}function n3(r,e){let t=1-r;return 3*t*t*r*e}function i3(r,e){return 3*(1-r)*r*r*e}function r3(r,e){return r*r*r*e}function nl(r,e,t,n,i){return t3(r,e)+n3(r,t)+i3(r,n)+r3(r,i)}var $a=class extends Hn{constructor(e=new Ce,t=new Ce,n=new Ce,i=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(nl(e,i.x,s.x,a.x,o.x),nl(e,i.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Hn{constructor(e=new O,t=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(nl(e,i.x,s.x,a.x,o.x),nl(e,i.y,s.y,a.y,o.y),nl(e,i.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends Hn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Hn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Hn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(tl(e,i.x,s.x,a.x),tl(e,i.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends Hn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,i=this.v0,s=this.v1,a=this.v2;return n.set(tl(e,i.x,s.x,a.x),tl(e,i.y,s.y,a.y),tl(e,i.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,i=this.points,s=(i.length-1)*e,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(fg(o,l.x,c.x,h.x,u.x),fg(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Ce().fromArray(i))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:wl,CatmullRomCurve3:Tl,CubicBezierCurve:$a,CubicBezierCurve3:Al,EllipseCurve:Os,LineCurve:Ka,LineCurve3:El,QuadraticBezierCurve:ja,QuadraticBezierCurve3:Qa,SplineCurve:eo}),Cl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Nu[i.type]().fromJSON(i))}return this}},zs=class extends Cl{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ka(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new ja(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,a){let o=new $a(this.currentPoint.clone(),new Ce(e,t),new Ce(n,i),new Ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,s,a),this}absarc(e,t,n,i,s,a){return this.absellipse(e,t,n,n,i,s,a),this}ellipse(e,t,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,a,o,l),this}absellipse(e,t,n,i,s,a,o,l){let c=new Os(e,t,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends zs{constructor(e){super(e),this.uuid=$n(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new zs().fromJSON(i))}return this}};function s3(r,e,t=2){let n=e&&e.length,i=n?e[0]*t:r.length,s=w1(r,0,i,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(n&&(s=h3(r,e,s,t)),r.length>80*t){o=r[0],l=r[1];let h=o,u=l;for(let f=t;f<i;f+=t){let d=r[f],p=r[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Rl(s,a,t,o,l,c,0),a}function w1(r,e,t,n,i){let s;if(i===b3(r,e,t,n)>0)for(let a=e;a<t;a+=n)s=dg(a/n|0,r[a],r[a+1],s);else for(let a=t-n;a>=e;a-=n)s=dg(a/n|0,r[a],r[a+1],s);return s&&to(s,s.next)&&(Pl(s),s=s.next),s}function ks(r,e){if(!r)return r;e||(e=r);let t=r,n;do if(n=!1,!t.steiner&&(to(t,t.next)||qt(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rl(r,e,t,n,i,s,a){if(!r)return;!a&&s&&m3(r,n,i,s);let o=r;for(;r.prev!==r.next;){let l=r.prev,c=r.next;if(s?o3(r,n,i,s):a3(r)){e.push(l.i,r.i,c.i),Pl(r),r=c.next,o=c.next;continue}if(r=c,r===o){a?a===1?(r=l3(ks(r),e),Rl(r,e,t,n,i,s,2)):a===2&&c3(r,e,t,n,i,s):Rl(ks(r),e,t,n,i,s,1);break}}}function a3(r){let e=r.prev,t=r,n=r.next;if(qt(e,t,n)>=0)return!1;let i=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,s,a),u=Math.min(o,l,c),f=Math.max(i,s,a),d=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&jo(i,o,s,l,a,c,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function o3(r,e,t,n){let i=r.prev,s=r,a=r.next;if(qt(i,s,a)>=0)return!1;let o=i.x,l=s.x,c=a.x,h=i.y,u=s.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),x=Math.max(h,u,f),m=Tp(d,p,e,t,n),_=Tp(v,x,e,t,n),y=r.prevZ,S=r.nextZ;for(;y&&y.z>=m&&S&&S.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=x&&y!==i&&y!==a&&jo(o,h,l,u,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=x&&S!==i&&S!==a&&jo(o,h,l,u,c,f,S.x,S.y)&&qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=v&&y.y>=p&&y.y<=x&&y!==i&&y!==a&&jo(o,h,l,u,c,f,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=x&&S!==i&&S!==a&&jo(o,h,l,u,c,f,S.x,S.y)&&qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function l3(r,e){let t=r;do{let n=t.prev,i=t.next.next;!to(n,i)&&A1(n,t,t.next,i)&&Il(n,i)&&Il(i,n)&&(e.push(n.i,t.i,i.i),Pl(t),Pl(t.next),t=r=i),t=t.next}while(t!==r);return ks(t)}function c3(r,e,t,n,i,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&v3(a,o)){let l=E1(a,o);a=ks(a,a.next),l=ks(l,l.next),Rl(a,e,t,n,i,s,0),Rl(l,e,t,n,i,s,0);return}o=o.next}a=a.next}while(a!==r)}function h3(r,e,t,n){let i=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,l=s<a-1?e[s+1]*n:r.length,c=w1(r,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(g3(c))}i.sort(u3);for(let s=0;s<i.length;s++)t=f3(i[s],t);return t}function u3(r,e){let t=r.x-e.x;if(t===0&&(t=r.y-e.y,t===0)){let n=(r.next.y-r.y)/(r.next.x-r.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function f3(r,e){let t=d3(r,e);if(!t)return e;let n=E1(t,r);return ks(n,n.next),ks(t,t.next)}function d3(r,e){let t=e,n=r.x,i=r.y,s=-1/0,a;if(to(r,t))return t;do{if(to(r,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&T1(i<c?n:s,i,l,c,i<c?s:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Il(t,r)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&p3(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function p3(r,e){return qt(r.prev,r,e.prev)<0&&qt(e.next,r,r.next)<0}function m3(r,e,t,n){let i=r;do i.z===0&&(i.z=Tp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,x3(i)}function x3(r){let e,t=1;do{let n=r,i;r=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),s?s.nextZ=i:r=i,i.prevZ=s,s=i;n=a}s.nextZ=null,t*=2}while(e>1);return r}function Tp(r,e,t,n,i){return r=(r-t)*i|0,e=(e-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,r|e<<1}function g3(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function T1(r,e,t,n,i,s,a,o){return(i-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(i-a)*(n-o)}function jo(r,e,t,n,i,s,a,o){return!(r===a&&e===o)&&T1(r,e,t,n,i,s,a,o)}function v3(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!y3(r,e)&&(Il(r,e)&&Il(e,r)&&_3(r,e)&&(qt(r.prev,r,e.prev)||qt(r,e.prev,e))||to(r,e)&&qt(r.prev,r,r.next)>0&&qt(e.prev,e,e.next)>0)}function qt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function to(r,e){return r.x===e.x&&r.y===e.y}function A1(r,e,t,n){let i=hu(qt(r,e,t)),s=hu(qt(r,e,n)),a=hu(qt(t,n,r)),o=hu(qt(t,n,e));return!!(i!==s&&a!==o||i===0&&cu(r,t,e)||s===0&&cu(r,n,e)||a===0&&cu(t,r,n)||o===0&&cu(t,e,n))}function cu(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function hu(r){return r>0?1:r<0?-1:0}function y3(r,e){let t=r;do{if(t.i!==r.i&&t.next.i!==r.i&&t.i!==e.i&&t.next.i!==e.i&&A1(t,t.next,r,e))return!0;t=t.next}while(t!==r);return!1}function Il(r,e){return qt(r.prev,r,r.next)<0?qt(r,e,r.next)>=0&&qt(r,r.prev,e)>=0:qt(r,e,r.prev)<0||qt(r,r.next,e)<0}function _3(r,e){let t=r,n=!1,i=(r.x+e.x)/2,s=(r.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&i<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==r);return n}function E1(r,e){let t=Ap(r.i,r.x,r.y),n=Ap(e.i,e.x,e.y),i=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=i,i.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function dg(r,e,t,n){let i=Ap(r,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Pl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ap(r,e,t){return{i:r,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b3(r,e,t,n){let i=0;for(let s=e,a=t-n;s<t;s+=n)i+=(r[a]-r[s])*(r[s+1]+r[a+1]),a=s;return i}var Ep=class{static triangulate(e,t,n=2){return s3(e,t,n)}},si=class r{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*.5}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];pg(e),mg(n,e);let a=e.length;t.forEach(pg);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,mg(n,t[l]);let o=Ep.triangulate(n,i);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function pg(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function mg(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Ll=class r extends lt{constructor(e=new Bi([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new We(i,3)),this.setAttribute("uv",new We(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:M3,y,S=!1,E,T,U,B;m&&(y=m.getSpacedPoints(h),S=!0,f=!1,E=m.computeFrenetFrames(h,!1),T=new O,U=new O,B=new O),f||(x=0,d=0,p=0,v=0);let A=o.extractPoints(c),M=A.shape,N=A.holes;if(!si.isClockWise(M)){M=M.reverse();for(let me=0,L=N.length;me<L;me++){let xe=N[me];si.isClockWise(xe)&&(N[me]=xe.reverse())}}function X(me){let xe=10000000000000001e-36,ve=me[0];for(let Ee=1;Ee<=me.length;Ee++){let Te=Ee%me.length,se=me[Te],we=se.x-ve.x,ye=se.y-ve.y,R=we*we+ye*ye,g=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(ve.x),Math.abs(ve.y)),b=xe*g*g;if(R<=b){me.splice(Te,1),Ee--;continue}ve=se}}X(M),N.forEach(X);let q=N.length,G=M;for(let me=0;me<q;me++){let L=N[me];M=M.concat(L)}function $(me,L,xe){return L||at("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(L,xe)}let _e=M.length;function W(me,L,xe){let ve,Ee,Te,se=me.x-L.x,we=me.y-L.y,ye=xe.x-me.x,R=xe.y-me.y,g=se*se+we*we,b=se*R-we*ye;if(Math.abs(b)>Number.EPSILON){let w=Math.sqrt(g),C=Math.sqrt(ye*ye+R*R),D=L.x-we/w,I=L.y+se/w,V=xe.x-R/C,J=xe.y+ye/C,ce=((V-D)*R-(J-I)*ye)/(se*R-we*ye);ve=D+se*ce-me.x,Ee=I+we*ce-me.y;let F=ve*ve+Ee*Ee;if(F<=2)return new Ce(ve,Ee);Te=Math.sqrt(F/2)}else{let w=!1;se>Number.EPSILON?ye>Number.EPSILON&&(w=!0):se<-Number.EPSILON?ye<-Number.EPSILON&&(w=!0):Math.sign(we)===Math.sign(R)&&(w=!0),w?(ve=-we,Ee=se,Te=Math.sqrt(g)):(ve=se,Ee=we,Te=Math.sqrt(g/2))}return new Ce(ve/Te,Ee/Te)}let te=[];for(let me=0,L=G.length,xe=L-1,ve=me+1;me<L;me++,xe++,ve++)xe===L&&(xe=0),ve===L&&(ve=0),te[me]=W(G[me],G[xe],G[ve]);let j=[],Y,Me=te.concat();for(let me=0,L=q;me<L;me++){let xe=N[me];Y=[];for(let ve=0,Ee=xe.length,Te=Ee-1,se=ve+1;ve<Ee;ve++,Te++,se++)Te===Ee&&(Te=0),se===Ee&&(se=0),Y[ve]=W(xe[ve],xe[Te],xe[se]);j.push(Y),Me=Me.concat(Y)}let be;if(x===0)be=si.triangulateShape(G,N);else{let me=[],L=[];for(let xe=0;xe<x;xe++){let ve=xe/x,Ee=d*Math.cos(ve*Math.PI/2),Te=p*Math.sin(ve*Math.PI/2)+v;for(let se=0,we=G.length;se<we;se++){let ye=$(G[se],te[se],Te);ie(ye.x,ye.y,-Ee),ve===0&&me.push(ye)}for(let se=0,we=q;se<we;se++){let ye=N[se];Y=j[se];let R=[];for(let g=0,b=ye.length;g<b;g++){let w=$(ye[g],Y[g],Te);ie(w.x,w.y,-Ee),ve===0&&R.push(w)}ve===0&&L.push(R)}}be=si.triangulateShape(me,L)}let Ae=be.length,Ge=p+v;for(let me=0;me<_e;me++){let L=f?$(M[me],Me[me],Ge):M[me];S?(U.copy(E.normals[0]).multiplyScalar(L.x),T.copy(E.binormals[0]).multiplyScalar(L.y),B.copy(y[0]).add(U).add(T),ie(B.x,B.y,B.z)):ie(L.x,L.y,0)}for(let me=1;me<=h;me++)for(let L=0;L<_e;L++){let xe=f?$(M[L],Me[L],Ge):M[L];S?(U.copy(E.normals[me]).multiplyScalar(xe.x),T.copy(E.binormals[me]).multiplyScalar(xe.y),B.copy(y[me]).add(U).add(T),ie(B.x,B.y,B.z)):ie(xe.x,xe.y,u/h*me)}for(let me=x-1;me>=0;me--){let L=me/x,xe=d*Math.cos(L*Math.PI/2),ve=p*Math.sin(L*Math.PI/2)+v;for(let Ee=0,Te=G.length;Ee<Te;Ee++){let se=$(G[Ee],te[Ee],ve);ie(se.x,se.y,u+xe)}for(let Ee=0,Te=N.length;Ee<Te;Ee++){let se=N[Ee];Y=j[Ee];for(let we=0,ye=se.length;we<ye;we++){let R=$(se[we],Y[we],ve);S?ie(R.x,R.y+y[h-1].y,y[h-1].x+xe):ie(R.x,R.y,u+xe)}}}Q(),oe();function Q(){let me=i.length/3;if(f){let L=0,xe=_e*L;for(let ve=0;ve<Ae;ve++){let Ee=be[ve];ne(Ee[2]+xe,Ee[1]+xe,Ee[0]+xe)}L=h+x*2,xe=_e*L;for(let ve=0;ve<Ae;ve++){let Ee=be[ve];ne(Ee[0]+xe,Ee[1]+xe,Ee[2]+xe)}}else{for(let L=0;L<Ae;L++){let xe=be[L];ne(xe[2],xe[1],xe[0])}for(let L=0;L<Ae;L++){let xe=be[L];ne(xe[0]+_e*h,xe[1]+_e*h,xe[2]+_e*h)}}n.addGroup(me,i.length/3-me,0)}function oe(){let me=i.length/3,L=0;ee(G,L),L+=G.length;for(let xe=0,ve=N.length;xe<ve;xe++){let Ee=N[xe];ee(Ee,L),L+=Ee.length}n.addGroup(me,i.length/3-me,1)}function ee(me,L){let xe=me.length;for(;--xe>=0;){let ve=xe,Ee=xe-1;Ee<0&&(Ee=me.length-1);for(let Te=0,se=h+x*2;Te<se;Te++){let we=_e*Te,ye=_e*(Te+1),R=L+ve+we,g=L+Ee+we,b=L+Ee+ye,w=L+ve+ye;pe(R,g,b,w)}}}function ie(me,L,xe){l.push(me),l.push(L),l.push(xe)}function ne(me,L,xe){Ue(me),Ue(L),Ue(xe);let ve=i.length/3,Ee=_.generateTopUV(n,i,ve-3,ve-2,ve-1);Ne(Ee[0]),Ne(Ee[1]),Ne(Ee[2])}function pe(me,L,xe,ve){Ue(me),Ue(L),Ue(ve),Ue(L),Ue(xe),Ue(ve);let Ee=i.length/3,Te=_.generateSideWallUV(n,i,Ee-6,Ee-3,Ee-2,Ee-1);Ne(Te[0]),Ne(Te[1]),Ne(Te[3]),Ne(Te[1]),Ne(Te[2]),Ne(Te[3])}function Ue(me){i.push(l[me*3+0]),i.push(l[me*3+1]),i.push(l[me*3+2])}function Ne(me){s.push(me.x),s.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return S3(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nu[i.type]().fromJSON(i)),new r(n,e.options)}},M3={generateTopUV:function(r,e,t,n,i){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new Ce(s,a),new Ce(o,l),new Ce(c,h)]},generateSideWallUV:function(r,e,t,n,i,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[i*3],d=e[i*3+1],p=e[i*3+2],v=e[s*3],x=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ce(a,1-l),new Ce(c,1-u),new Ce(f,1-p),new Ce(v,1-m)]:[new Ce(o,1-l),new Ce(h,1-u),new Ce(d,1-p),new Ce(x,1-m)]}};function S3(r,e,t){if(t.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){let s=r[n];t.shapes.push(s.uuid)}else t.shapes.push(r.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Dl=class r extends ur{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ul=class r extends lt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new O,f=new Ce,d=new O,p=new O,v=new O,x=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:x=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-x,d.z=m*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=t;_++){let y=n+_*h*i,S=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*E,a.push(u.x,u.y,u.z),f.x=_/t,f.y=T/(e.length-1),o.push(f.x,f.y);let U=l[3*T+0]*S,B=l[3*T+1],A=l[3*T+0]*E;c.push(U,B,A)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let S=y+_*e.length,E=S,T=S+e.length,U=S+e.length+1,B=S+1;s.push(E,T,B),s.push(U,B,T)}this.setIndex(s),this.setAttribute("position",new We(a,3)),this.setAttribute("uv",new We(o,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},no=class r extends ur{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},fr=class r extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,d=[],p=[],v=[],x=[];for(let m=0;m<h;m++){let _=m*f-a;for(let y=0;y<c;y++){let S=y*u-s;p.push(S,-_,0),v.push(0,0,1),x.push(y/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let y=_+c*m,S=_+c*(m+1),E=_+1+c*(m+1),T=_+1+c*m;d.push(y,S,T),d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Nl=class r extends lt{constructor(e=.5,t=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/i,d=new O,p=new Ce;for(let v=0;v<=i;v++){for(let x=0;x<=n;x++){let m=s+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let v=0;v<i;v++){let x=v*(n+1);for(let m=0;m<n;m++){let _=m+x,y=_,S=_+n+1,E=_+n+2,T=_+1;o.push(y,S,T),o.push(S,E,T)}}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Fl=class r extends lt{constructor(e=new Bi([new Ce(0,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(i,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(a,2));function c(h){let u=i.length/3,f=h.extractPoints(t),d=f.shape,p=f.holes;si.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,m=p.length;x<m;x++){let _=p[x];si.isClockWise(_)===!0&&(p[x]=_.reverse())}let v=si.triangulateShape(d,p);for(let x=0,m=p.length;x<m;x++){let _=p[x];d=d.concat(_)}for(let x=0,m=d.length;x<m;x++){let _=d[x];i.push(_.x,_.y,0),s.push(0,0,1),a.push(_.x,_.y)}for(let x=0,m=v.length;x<m;x++){let _=v[x],y=_[0]+u,S=_[1]+u,E=_[2]+u;n.push(y,S,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return w3(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let a=t[e.shapes[i]];n.push(a)}return new r(n,e.curveSegments)}};function w3(r,e){if(e.shapes=[],Array.isArray(r))for(let t=0,n=r.length;t<n;t++){let i=r[t];e.shapes.push(i.uuid)}else e.shapes.push(r.uuid);return e}var io=class r extends lt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],p=[],v=[],x=[];for(let m=0;m<=n;m++){let _=[],y=m/n,S=0;m===0&&a===0?S=.5/t:m===n&&l===Math.PI&&(S=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(i+T*s)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(i+T*s)*Math.sin(a+y*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),x.push(T+S,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],S=h[m][_],E=h[m+1][_],T=h[m+1][_+1];(m!==0||a>0)&&d.push(y,S,T),(m!==n-1||l<Math.PI)&&d.push(S,E,T)}this.setIndex(d),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(v,3)),this.setAttribute("uv",new We(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bl=class r extends ur{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ol=class r extends lt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let p=0;p<=i;p++){let v=p/i*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=i;p++){let v=(i+1)*d+p-1,x=(i+1)*(d-1)+p-1,m=(i+1)*(d-1)+p,_=(i+1)*d+p;a.push(v,x,_),a.push(x,m,_)}this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},zl=class r extends lt{constructor(e=1,t=.4,n=64,i=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:s,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new O,f=new O,d=new O,p=new O,v=new O,x=new O,m=new O;for(let y=0;y<=n;++y){let S=y/n*s*Math.PI*2;_(S,s,a,e,d),_(S+.01,s,a,e,p),x.subVectors(p,d),m.addVectors(p,d),v.crossVectors(x,m),m.crossVectors(v,x),v.normalize(),m.normalize();for(let E=0;E<=i;++E){let T=E/i*Math.PI*2,U=-t*Math.cos(T),B=t*Math.sin(T);u.x=d.x+(U*m.x+B*v.x),u.y=d.y+(U*m.y+B*v.y),u.z=d.z+(U*m.z+B*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(E/i)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let E=(i+1)*(y-1)+(S-1),T=(i+1)*y+(S-1),U=(i+1)*y+S,B=(i+1)*(y-1)+S;o.push(E,T,B),o.push(T,U,B)}this.setIndex(o),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(h,2));function _(y,S,E,T,U){let B=Math.cos(y),A=Math.sin(y),M=E/S*y,N=Math.cos(M);U.x=T*(2+N)*.5*B,U.y=T*(2+N)*A*.5,U.z=T*Math.sin(M)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},kl=class r extends lt{constructor(e=new Qa(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Ce,h=new O,u=[],f=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function v(){for(let y=0;y<t;y++)x(y);x(s===!1?t:0),_(),m()}function x(y){h=e.getPointAt(y/t,h);let S=a.normals[y],E=a.binormals[y];for(let T=0;T<=i;T++){let U=T/i*Math.PI*2,B=Math.sin(U),A=-Math.cos(U);l.x=A*S.x+B*E.x,l.y=A*S.y+B*E.y,l.z=A*S.z+B*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let S=1;S<=i;S++){let E=(i+1)*(y-1)+(S-1),T=(i+1)*y+(S-1),U=(i+1)*y+S,B=(i+1)*(y-1)+S;p.push(E,T,B),p.push(T,U,B)}}function _(){for(let y=0;y<=t;y++)for(let S=0;S<=i;S++)c.x=y/t,c.y=S/i,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Nu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends lt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new O,s=new O;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start,d=u.count;for(let p=f,v=f+d;p<v;p+=3)for(let x=0;x<3;x++){let m=o.getX(p+x),_=o.getX(p+(x+1)%3);i.fromBufferAttribute(a,m),s.fromBufferAttribute(a,_),xg(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),xg(i,s,n)===!0&&(t.push(i.x,i.y,i.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new We(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function xg(r,e,t){let n=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var gg=Object.freeze({__proto__:null,BoxGeometry:zi,CapsuleGeometry:_l,CircleGeometry:bl,ConeGeometry:Ja,CylinderGeometry:Za,DodecahedronGeometry:Ml,EdgesGeometry:Sl,ExtrudeGeometry:Ll,IcosahedronGeometry:Dl,LatheGeometry:Ul,OctahedronGeometry:no,PlaneGeometry:fr,PolyhedronGeometry:ur,RingGeometry:Nl,ShapeGeometry:Fl,SphereGeometry:io,TetrahedronGeometry:Bl,TorusGeometry:Ol,TorusKnotGeometry:zl,TubeGeometry:kl,WireframeGeometry:Vl}),Gl=class extends on{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ke(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},Hl=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ro=class extends on{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wl=class extends ro{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xl=class extends on{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ql=class extends on{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ke(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yl=class extends on{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Zl=class extends on{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},so=class extends on{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends on{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Jl=class extends on{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ke(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},$l=class extends fn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ws(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function C1(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function R1(r){function e(i,s){return r[i]-r[s]}let t=r.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Cp(r,e,t){let n=r.length,i=new r.constructor(n);for(let s=0,a=0;a!==n;++s){let o=t[s]*e;for(let l=0;l!==e;++l)i[a++]=r[o+l]}return i}function N0(r,e,t,n){let i=1,s=r[0];for(;s!==void 0&&s[n]===void 0;)s=r[i++];if(s===void 0)return;let a=s[n];if(a!==void 0)if(Array.isArray(a))do a=s[n],a!==void 0&&(e.push(s.time),t.push(...a)),s=r[i++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[n],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[i++];while(s!==void 0);else do a=s[n],a!==void 0&&(e.push(s.time),t.push(a)),s=r[i++];while(s!==void 0)}function T3(r,e,t,n,i=30){let s=r.clone();s.name=e;let a=[];for(let l=0;l<s.tracks.length;++l){let c=s.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*i;if(!(p<t||p>=n)){u.push(c.times[d]);for(let v=0;v<h;++v)f.push(c.values[d*h+v])}}u.length!==0&&(c.times=ws(u,c.times.constructor),c.values=ws(f,c.values.constructor),a.push(c))}s.tracks=a;let o=1/0;for(let l=0;l<s.tracks.length;++l)o>s.tracks[l].times[0]&&(o=s.tracks[l].times[0]);for(let l=0;l<s.tracks.length;++l)s.tracks[l].shift(-1*o);return s.resetDuration(),s}function A3(r,e=0,t=r,n=30){n<=0&&(n=30);let i=t.tracks.length,s=e/n;for(let a=0;a<i;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=r.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);let p=o.times.length-1,v;if(s<=o.times[0]){let m=h,_=u-h;v=o.values.slice(m,_)}else if(s>=o.times[p]){let m=p*u+h,_=m+u-h;v=o.values.slice(m,_)}else{let m=o.createInterpolant(),_=h,y=u-h;m.evaluate(s),v=m.resultBuffer.slice(_,y)}l==="quaternion"&&new vn().fromArray(v).normalize().conjugate().toArray(v);let x=c.times.length;for(let m=0;m<x;++m){let _=m*d+f;if(l==="quaternion")vn.multiplyQuaternionsFlat(c.values,_,v,0,c.values,_);else{let y=d-f*2;for(let S=0;S<y;++S)c.values[_+S]-=v[S]}}}return r.blendMode=Bf,r}var Fu=class{static convertArray(e,t){return ws(e,t)}static isTypedArray(e){return C1(e)}static getKeyframeOrder(e){return R1(e)}static sortedArray(e,t,n){return Cp(e,t,n)}static flattenJSON(e,t,n,i){N0(e,t,n,i)}static subclip(e,t,n,i,s=30){return T3(e,t,n,i,s)}static makeClipAdditive(e,t=0,n=e,i=30){return A3(e,t,n,i)}},Vr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=t[--n-1],e>=s)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let a=0;a!==i;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends Vr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lr,endingEnd:Lr}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,a=e+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dr:s=e,o=2*t-n;break;case Na:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dr:a=e,l=2*n-t;break;case Na:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(i-t),v=p*p,x=v*p,m=-f*x+2*f*v-f*p,_=(1+f)*x+(-1.5-2*f)*v+(-.5+f)*p+1,y=(-1-d)*x+(1.5+d)*v+.5*p,S=d*x-d*v;for(let E=0;E!==o;++E)s[E]=m*a[h+E]+_*a[c+E]+y*a[l+E]+S*a[u+E];return s}},oo=class extends Vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)s[f]=a[c+f]*u+a[l+f]*h;return s}},jl=class extends Vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ws(t,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ws(e.times,Array),values:ws(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ua:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case Qo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ua;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Qo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){at("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&C1(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Qo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let v=t[u+p];if(v!==t[f+p]||v!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=sl;var Vi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Ua;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};lo.prototype.ValueTypeName="color";var Gr=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Gr.prototype.ValueTypeName="number";var Ql=class extends Vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(s,0,a,c-o,a,c,l);return s}},Hr=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Hr.prototype.ValueTypeName="quaternion";Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ua;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wr=class extends Dn{constructor(e,t,n,i){super(e,t,n,i)}};Wr.prototype.ValueTypeName="vector";var Xr=class{constructor(e="",t=-1,n=[],i=ah){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=$n(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(C3(n[a]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,a=n.length;s!==a;++s)t.push(Dn.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=R1(l);l=Cp(l,1,h),c=Cp(c,1,h),!i&&l[0]===0&&(l.push(s),c.push(c[0])),a.push(new Gr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(Oe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return at("AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,p,v){if(d.length!==0){let x=[],m=[];N0(d,x,m,p),x.length!==0&&v.push(new u(f,x,m))}},i=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let v=0;v<f[p].morphTargets.length;v++)d[f[p].morphTargets[v]]=-1;for(let v in d){let x=[],m=[];for(let _=0;_!==f[p].morphTargets.length;++_){let y=f[p];x.push(y.time),m.push(y.morphTarget===v?1:0)}i.push(new Gr(".morphTargetInfluence["+v+"]",x,m))}l=d.length*a}else{let d=".bones["+t[u].name+"]";n(Wr,d+".position",f,"pos",i),n(Hr,d+".quaternion",f,"rot",i),n(Wr,d+".scale",f,"scl",i)}}return i.length===0?null:new this(s,l,i,o)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function E3(r){switch(r.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return Wr;case"color":return lo;case"quaternion":return Hr;case"bool":case"boolean":return Vi;case"string":return Gi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+r)}function C3(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=E3(r.type);if(r.times===void 0){let t=[],n=[];N0(r.keys,t,n,"value"),r.times=t,r.values=n}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var wi={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},co=class{constructor(e,t,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F0=new co,_n=class{constructor(e){this.manager=e!==void 0?e:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};_n.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir={},Rp=class extends Error{constructor(e,t){super(e),this.response=t}},ai=class extends _n{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=wi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ir[e]!==void 0){ir[e].push({onLoad:t,onProgress:n,onError:i});return}ir[e]=[],ir[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ir[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,v=0,x=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:S})=>{if(y)m.close();else{v+=S.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let T=0,U=h.length;T<U;T++){let B=h[T];B.onProgress&&B.onProgress(E)}m.enqueue(S),_()}},y=>{m.error(y)})}}});return new Response(x)}else throw new Rp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{wi.add(`file:${e}`,c);let h=ir[e];delete ir[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ir[e];if(h===void 0)throw this.manager.itemError(e),c;delete ir[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Bu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ai(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):at(l),s.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Xr.parse(e[n]);t.push(i)}return t}},Ou=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=[],o=new Bs,l=new ai(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(s.withCredentials);let c=0;function h(u){l.load(e[u],function(f){let d=s.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=jt),o.image=a,o.format=d.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,f=e.length;u<f;++u)h(u);else l.load(e,function(u){let f=s.parse(u,!0);if(f.isCubemap){let d=f.mipmaps.length/f.mipmapCount;for(let p=0;p<d;p++){a[p]={mipmaps:[]};for(let v=0;v<f.mipmapCount;v++)a[p].mipmaps.push(f.mipmaps[p*f.mipmapCount+v]),a[p].format=f.format,a[p].width=f.width,a[p].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=jt),o.format=f.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Ea=new WeakMap,qr=class extends _n{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=Ea.get(a);u===void 0&&(u=[],Ea.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Oa("img");function l(){h(),t&&t(this);let u=Ea.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ea.delete(this),s.manager.itemEnd(e)}function c(u){h(),i&&i(u),wi.remove(`image:${e}`);let f=Ea.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Ea.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,o),s.manager.itemStart(e),o.src=e,o}},zu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=new Or;s.colorSpace=gn;let a=new qr(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){s.images[c]=h,o++,o===6&&(s.needsUpdate=!0,t&&t(s))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return s}},ku=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new Vn,o=new ai(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(i!==void 0)i(h);else{h(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:Pn,a.wrapT=c.wrapT!==void 0?c.wrapT:Pn,a.magFilter=c.magFilter!==void 0?c.magFilter:jt,a.minFilter=c.minFilter!==void 0?c.minFilter:jt,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=Pi),c.mipmapCount===1&&(a.minFilter=jt),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,t&&t(a,c)},n,i),a}},Vu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=new en,a=new qr(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},n,i),s}},Ei=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ec=class extends Ei{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},xp=new ot,vg=new O,yg=new O,tc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;vg.setFromMatrixPosition(e.matrixWorld),t.position.copy(vg),yg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yg),t.updateMatrixWorld(),xp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ip=class extends tc{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||i!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nc=class extends Ei{constructor(e,t,n=0,i=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ip}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_g=new ot,$o=new O,gp=new O,Pp=class extends tc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),$o.setFromMatrixPosition(e.matrixWorld),n.position.copy($o),gp.copy(n.position),gp.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gp),n.updateMatrixWorld(),i.makeTranslation(-$o.x,-$o.y,-$o.z),_g.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_g,n.coordinateSystem,n.reversedDepth)}},ic=class extends Ei{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Pp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vs=class extends Ds{constructor(e=-1,t=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lp=class extends tc{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rc=class extends Ei{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new Lp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},sc=class extends Ei{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ac=class extends Ei{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},oc=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new O)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*i),t.addScaledVector(a[2],.488603*s),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*i)),t.addScaledVector(a[5],1.092548*(i*s)),t.addScaledVector(a[6],.315392*(3*s*s-1)),t.addScaledVector(a[7],1.092548*(n*s)),t.addScaledVector(a[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,s=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*i),t.addScaledVector(a[2],2*.511664*s),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*i),t.addScaledVector(a[5],2*.429043*i*s),t.addScaledVector(a[6],.743125*s*s-.247708),t.addScaledVector(a[7],2*.429043*n*s),t.addScaledVector(a[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,s=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*s,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*s,t[6]=.315392*(3*s*s-1),t[7]=1.092548*n*s,t[8]=.546274*(n*n-i*i)}},lc=class extends Ei{constructor(e=new oc,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},cc=class r extends _n{constructor(e){super(e),this.textures={}}load(e,t,n,i){let s=this,a=new ai(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):at(l),s.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(s){return t[s]===void 0&&Oe("MaterialLoader: Undefined texture",s),t[s]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let s in e.uniforms){let a=e.uniforms[s];switch(i.uniforms[s]={},a.type){case"t":i.uniforms[s].value=n(a.value);break;case"c":i.uniforms[s].value=new ke().setHex(a.value);break;case"v2":i.uniforms[s].value=new Ce().fromArray(a.value);break;case"v3":i.uniforms[s].value=new O().fromArray(a.value);break;case"v4":i.uniforms[s].value=new _t().fromArray(a.value);break;case"m3":i.uniforms[s].value=new ht().fromArray(a.value);break;case"m4":i.uniforms[s].value=new ot().fromArray(a.value);break;default:i.uniforms[s].value=a.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)i.extensions[s]=e.extensions[s];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),i.normalScale=new Ce().fromArray(s)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return r.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:Gl,SpriteMaterial:kr,RawShaderMaterial:Hl,ShaderMaterial:yn,PointsMaterial:Wa,MeshPhysicalMaterial:Wl,MeshStandardMaterial:ro,MeshPhongMaterial:Xl,MeshToonMaterial:ql,MeshNormalMaterial:Yl,MeshLambertMaterial:Zl,MeshDepthMaterial:so,MeshDistanceMaterial:ao,MeshBasicMaterial:Ti,MeshMatcapMaterial:Jl,LineDashedMaterial:$l,LineBasicMaterial:fn,Material:on};return new t[e]}},ho=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},hc=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},uc=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ai(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(JSON.parse(o)))}catch(l){i?i(l):at(l),s.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(d,p){if(t[p]!==void 0)return t[p];let x=d.interleavedBuffers[p],m=s(d,x.buffer),_=Ia(x.type,m),y=new zr(_,x.stride);return y.uuid=x.uuid,t[p]=y,y}function s(d,p){if(n[p]!==void 0)return n[p];let x=d.arrayBuffers[p],m=new Uint32Array(x).buffer;return n[p]=m,m}let a=e.isInstancedBufferGeometry?new hc:new lt,o=e.data.index;if(o!==void 0){let d=Ia(o.type,o.array);a.setIndex(new Mt(d,1))}let l=e.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let x=i(e.data,p.data);v=new cr(x,p.itemSize,p.offset,p.normalized)}else{let x=Ia(p.type,p.array),m=p.isInstancedBufferAttribute?ki:Mt;v=new m(x,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),a.setAttribute(d,v)}let c=e.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let x=0,m=p.length;x<m;x++){let _=p[x],y;if(_.isInterleavedBufferAttribute){let S=i(e.data,_.data);y=new cr(S,_.itemSize,_.offset,_.normalized)}else{let S=Ia(_.type,_.array);y=new Mt(S,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),v.push(y)}a.morphAttributes[d]=v}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let d=0,p=u.length;d!==p;++d){let v=u[d];a.addGroup(v.start,v.count,v.materialIndex)}let f=e.data.boundingSphere;return f!==void 0&&(a.boundingSphere=new sn().fromJSON(f)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Gu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=this.path===""?ho.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ai(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),u("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),at("ObjectLoader: Can't load "+e);return}s.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?ho.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let s=new ai(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials);let a=await s.loadAsync(e,t),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,i),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,s,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),s=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,s),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,i,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let s=new Bi().fromJSON(e[n]);t[s.uuid]=s}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(s){s.isBone&&(i[s.uuid]=s)}),e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=new pl().fromJSON(e[s],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new uc;for(let s=0,a=e.length;s<a;s++){let o,l=e[s];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in gg?o=gg[l.type].fromJSON(l,t):Oe(`ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let s=new cc;s.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=s.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],s=Xr.parse(i);t[s.uuid]=s}return t}parseImages(e,t){let n=this,i={},s;function a(l){return n.manager.itemStart(l),s.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:Ia(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new co(t);s=new qr(l),s.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],f=u.url;if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let x=f[p],m=o(x);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Vn(m.data,m.width,m.height)))}i[u.uuid]=new Si(d)}else{let d=o(u.url);i[u.uuid]=new Si(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function s(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:Ia(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){i=new qr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=await s(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new Vn(p.data,p.width,p.height)))}n[l.uuid]=new Si(h)}else{let h=await s(l.url);n[l.uuid]=new Si(h)}}}return n}parseTextures(e,t){function n(s,a){return typeof s=="number"?s:(Oe("ObjectLoader.parseTexture: Constant should be in numeric form.",s),a[s])}let i={};if(e!==void 0)for(let s=0,a=e.length;s<a;s++){let o=e[s];o.image===void 0&&Oe('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Oe("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Or,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new Vn:h=new en,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,R3)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],bg),h.wrapT=n(o.wrap[1],bg)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Mg)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Mg)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,s){let a;function o(f){return t[f]===void 0&&Oe("ObjectLoader: Undefined geometry",f),t[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){let d=[];for(let p=0,v=f.length;p<v;p++){let x=f[p];n[x]===void 0&&Oe("ObjectLoader: Undefined material",x),d.push(n[x])}return d}return n[f]===void 0&&Oe("ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&Oe("ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(e.type){case"Scene":a=new ul,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new ke(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new hl(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new cl(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new rn(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"OrthographicCamera":a=new Vs(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view));break;case"AmbientLight":a=new sc(e.color,e.intensity);break;case"DirectionalLight":a=new rc(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new ic(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new ac(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new nc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"";break;case"HemisphereLight":a=new ec(e.color,e.groundColor,e.intensity);break;case"LightProbe":a=new lc().fromJSON(e);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new dl(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Ht(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let f=e.count,d=e.instanceMatrix,p=e.instanceColor;a=new Fs(h,u,f),a.instanceMatrix=new ki(new Float32Array(d.array),16),p!==void 0&&(a.instanceColor=new ki(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new xl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(v=>{let x=null,m=null;return v.boundingBox!==void 0&&(x=new an().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(m=new sn().fromJSON(v.boundingSphere)),{...v,boundingBox:x,boundingSphere:m}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e._availableInstanceIds,a._availableGeometryIds=e._availableGeometryIds,a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new sn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new an().fromJSON(e.boundingBox));break;case"LOD":a=new fl;break;case"Line":a=new Ai(o(e.geometry),l(e.material));break;case"LineLoop":a=new gl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Qn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new vl(o(e.geometry),l(e.material));break;case"Sprite":a=new Ns(l(e.material));break;case"Group":a=new sr;break;case"Bone":a=new Ha;break;default:a=new bt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.up!==void 0&&a.up.fromArray(e.up),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let f=e.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],t,n,i,s))}if(e.animations!==void 0){let f=e.animations;for(let d=0;d<f.length;d++){let p=f[d];a.animations.push(s[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate);let f=e.levels;for(let d=0;d<f.length;d++){let p=f[d],v=a.getObjectByProperty("uuid",p.object);v!==void 0&&a.addLevel(v,p.distance,p.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?Oe("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new bt}})}},R3={UVMapping:wc,CubeReflectionMapping:Wi,CubeRefractionMapping:dr,EquirectangularReflectionMapping:mo,EquirectangularRefractionMapping:xo,CubeUVReflectionMapping:Gs},bg={RepeatWrapping:La,ClampToEdgeWrapping:Pn,MirroredRepeatWrapping:Da},Mg={NearestFilter:un,NearestMipmapNearestFilter:If,NearestMipmapLinearFilter:Hs,LinearFilter:jt,LinearMipmapNearestFilter:go,LinearMipmapLinearFilter:Pi},vp=new WeakMap,Hu=class extends _n{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=wi.get(`image-bitmap:${e}`);if(a!==void 0){if(s.manager.itemStart(e),a.then){a.then(c=>{if(vp.has(a)===!0)i&&i(vp.get(a)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){i&&i(c),vp.set(l,c),wi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uu,uo=class{static getContext(){return uu===void 0&&(uu=new(window.AudioContext||window.webkitAudioContext)),uu}static setContext(e){uu=e}},Wu=class extends _n{constructor(e){super(e)}load(e,t,n,i){let s=this,a=new ai(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0);uo.getContext().decodeAudioData(c,function(u){t(u)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):at(l),s.manager.itemError(e)}}},Sg=new ot,wg=new ot,vs=new ot,Xu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new rn,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new rn,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,vs.copy(e.projectionMatrix);let i=t.eyeSep/2,s=i*t.near/t.focus,a=t.near*Math.tan(Ts*t.fov*.5)/t.zoom,o,l;wg.elements[12]=-i,Sg.elements[12]=i,o=-a*t.aspect+s,l=a*t.aspect+s,vs.elements[0]=2*t.near/(l-o),vs.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(vs),o=-a*t.aspect-s,l=a*t.aspect-s,vs.elements[0]=2*t.near/(l-o),vs.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(vs)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(wg),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Sg)}},fc=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},dc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ys=new O,yp=new vn,I3=new O,_s=new O,bs=new O,qu=class extends bt{constructor(){super(),this.type="AudioListener",this.context=uo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new dc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ys,yp,I3),_s.set(0,0,-1).applyQuaternion(yp),bs.set(0,1,0).applyQuaternion(yp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(ys.x,n),t.positionY.linearRampToValueAtTime(ys.y,n),t.positionZ.linearRampToValueAtTime(ys.z,n),t.forwardX.linearRampToValueAtTime(_s.x,n),t.forwardY.linearRampToValueAtTime(_s.y,n),t.forwardZ.linearRampToValueAtTime(_s.z,n),t.upX.linearRampToValueAtTime(bs.x,n),t.upY.linearRampToValueAtTime(bs.y,n),t.upZ.linearRampToValueAtTime(bs.z,n)}else t.setPosition(ys.x,ys.y,ys.z),t.setOrientation(_s.x,_s.y,_s.z,bs.x,bs.y,bs.z)}},pc=class extends bt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Oe("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Oe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Oe("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Oe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Ms=new O,Tg=new vn,P3=new O,Ss=new O,Yu=class extends pc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Ms,Tg,P3),Ss.set(0,0,1).applyQuaternion(Tg);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Ms.x,n),t.positionY.linearRampToValueAtTime(Ms.y,n),t.positionZ.linearRampToValueAtTime(Ms.z,n),t.orientationX.linearRampToValueAtTime(Ss.x,n),t.orientationY.linearRampToValueAtTime(Ss.y,n),t.orientationZ.linearRampToValueAtTime(Ss.z,n)}else t.setPosition(Ms.x,Ms.y,Ms.z),t.setOrientation(Ss.x,Ss.y,Ss.z)}},Zu=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},mc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,s,a;switch(t){case"quaternion":i=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,s=e*i+i,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[s+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,s,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let s=n,a=i;s!==a;++s)t[s]=t[i+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,s){if(i>=.5)for(let a=0;a!==s;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){vn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,s){let a=this._workIndex*s;vn.multiplyQuaternionsFlat(e,a,e,t,e,n),vn.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,s){let a=1-i;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[n+a]*i}}},B0="\\[\\]\\.:\\/",L3=new RegExp("["+B0+"]","g"),O0="[^"+B0+"]",D3="[^"+B0.replace("\\.","")+"]",U3=/((?:WC+[\/:])*)/.source.replace("WC",O0),N3=/(WCOD+)?/.source.replace("WCOD",D3),F3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",O0),B3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",O0),O3=new RegExp("^"+U3+N3+F3+B3+"$"),z3=["material","materials","bones","map"],Dp=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class r{constructor(e,t,n){this.path=t,this.parsedPath=n||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,n):new r(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L3,"")}static parseTrackName(e){let t=O3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);z3.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Dp;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ju=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=$n(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,s=this._bindings,a=s.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let f=arguments[h],d=f.uuid,p=t[d];if(p===void 0){p=l++,t[d]=p,e.push(f);for(let v=0,x=a;v!==x;++v)s[v].push(new Et(f,n[v],i[v]))}else if(p<c){o=e[p];let v=--c,x=e[v];t[x.uuid]=p,e[p]=x,t[d]=v,e[v]=f;for(let m=0,_=a;m!==_;++m){let y=s[m],S=y[v],E=y[p];y[p]=S,E===void 0&&(E=new Et(f,n[m],i[m])),y[v]=E}}else e[p]!==o&&at("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=s){let u=s++,f=e[u];t[f.uuid]=h,e[h]=f,t[c]=u,e[u]=l;for(let d=0,p=i;d!==p;++d){let v=n[d],x=v[u],m=v[h];v[h]=x,v[u]=m}}}this.nCachedObjects_=s}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,s=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<s){let f=--s,d=e[f],p=--a,v=e[p];t[d.uuid]=u,e[u]=d,t[v.uuid]=f,e[f]=v,e.pop();for(let x=0,m=i;x!==m;++x){let _=n[x],y=_[f],S=_[p];_[u]=y,_[f]=S,_.pop()}}else{let f=--a,d=e[f];f>0&&(t[d.uuid]=u),e[u]=d,e.pop();for(let p=0,v=i;p!==v;++p){let x=n[p];x[u]=x[f],x.pop()}}}this.nCachedObjects_=s}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],s=this._bindings;if(i!==void 0)return s[i];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=s.length,n[e]=i,a.push(e),o.push(t),s.push(u);for(let f=h,d=l.length;f!==d;++f){let p=l[f];u[f]=new Et(p,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,s=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=e[o];t[c]=n,a[n]=l,a.pop(),s[n]=s[o],s.pop(),i[n]=i[o],i.pop()}}},xc=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:Lr,endingEnd:Lr};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=p0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,s=e._clip.duration,a=s/i,o=i/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,s=i.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Bf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case ah:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,s=this._loopCount,a=n===m0;if(e===0)return s===-1?i:a&&(s&1)===1?t-i:i;if(n===d0){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(s&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Dr,i.endingEnd=Dr):(e?i.endingStart=this.zeroSlopeAtStart?Dr:Lr:i.endingStart=Na,t?i.endingEnd=this.zeroSlopeAtEnd?Dr:Lr:i.endingEnd=Na)}_scheduleFading(e,t,n){let i=this._mixer,s=i.time,a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=n,this}},k3=new Float32Array(1),$u=class extends Kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,s=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let f=i[u],d=f.name,p=h[d];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;p=new mc(Et.create(n,d,v),f.ValueTypeName,f.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,s=this._actionsByClip[i];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,s=this._bindings,a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,s=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,s=t[i];e._cacheIndex=i,t[i]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new oo(new Float32Array(2),new Float32Array(2),1,k3),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,s=t[i];e.__cacheIndex=i,t[i]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let i=t||this._root,s=i.uuid,a=typeof e=="string"?Xr.findByName(i,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=ah),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new xc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let n=t||this._root,i=n.uuid,s=typeof e=="string"?Xr.findByName(n,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,s=i[n];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,s=i[t];if(s!==void 0)for(let a in s){let o=s[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Ku=class extends ka{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Ps(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},ju=class r{constructor(e){this.value=e}clone(){return new r(this.value.clone===void 0?this.value:this.value.clone())}},V3=0,Qu=class extends Kn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:V3++}),this.name="",this.usage=Ba,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let s=Array.isArray(t[n])?t[n]:[t[n]];for(let a=0;a<s.length;a++)this.uniforms.push(s[a].clone())}return this}clone(){return new this.constructor().copy(this)}},ef=class extends zr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},tf=class{constructor(e,t,n,i,s,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=s,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Ag=new ot,nf=class{constructor(e,t,n=0,i=1/0){this.ray=new lr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ag.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ag),this}intersectObject(e,t=!0,n=[]){return Up(e,this,n,t),n.sort(Eg),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)Up(e[i],this,n,t);return n.sort(Eg),n}};function Eg(r,e){return r.distance-e.distance}function Up(r,e,t,n){let i=!0;if(r.layers.test(e.layers)&&r.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let a=0,o=s.length;a<o;a++)Up(s[a],e,t,!0)}}var rf=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=G3.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function G3(){this._document.hidden===!1&&this.reset()}var sf=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},af=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},of=class r{constructor(e,t,n,i){r.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}},Cg=new Ce,lf=class{constructor(e=new Ce(1/0,1/0),t=new Ce(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cg.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cg).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Rg=new O,fu=new O,Ca=new O,Ra=new O,_p=new O,H3=new O,W3=new O,cf=class{constructor(e=new O,t=new O){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Rg.subVectors(e,this.start),fu.subVectors(this.end,this.start);let n=fu.dot(fu),s=fu.dot(Rg)/n;return t&&(s=st(s,0,1)),s}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=H3,n=W3){let i=10000000000000001e-32,s,a,o=this.start,l=e.start,c=this.end,h=e.end;Ca.subVectors(c,o),Ra.subVectors(h,l),_p.subVectors(o,l);let u=Ca.dot(Ca),f=Ra.dot(Ra),d=Ra.dot(_p);if(u<=i&&f<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(u<=i)s=0,a=d/f,a=st(a,0,1);else{let p=Ca.dot(_p);if(f<=i)a=0,s=st(-p/u,0,1);else{let v=Ca.dot(Ra),x=u*f-v*v;x!==0?s=st((v*d-p*f)/x,0,1):s=0,a=(v*s+d)/f,a<0?(a=0,s=st(-p/u,0,1)):a>1&&(a=1,s=st((v-p)/u,0,1))}}return t.copy(o).add(Ca.multiplyScalar(s)),n.copy(l).add(Ra.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ig=new O,hf=class extends bt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new lt,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new We(i,3));let s=new fn({fog:!1,toneMapped:!1});this.cone=new Qn(n,s),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Ig.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Ig),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Ir=new O,du=new ot,bp=new ot,uf=class extends Qn{constructor(e){let t=I1(e),n=new lt,i=[],s=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),s.push(0,0,0),s.push(0,0,0))}n.setAttribute("position",new We(i,3)),n.setAttribute("color",new We(s,3));let a=new fn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new ke(255),l=new ke(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");bp.copy(this.root.matrixWorld).invert();for(let s=0,a=0;s<t.length;s++){let o=t[s];o.parent&&o.parent.isBone&&(du.multiplyMatrices(bp,o.matrixWorld),Ir.setFromMatrixPosition(du),i.setXYZ(a,Ir.x,Ir.y,Ir.z),du.multiplyMatrices(bp,o.parent.matrixWorld),Ir.setFromMatrixPosition(du),i.setXYZ(a+1,Ir.x,Ir.y,Ir.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let i=this.geometry.getAttribute("color");for(let s=0;s<i.count;s+=2)i.setXYZ(s,e.r,e.g,e.b),i.setXYZ(s+1,t.r,t.g,t.b);return i.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function I1(r){let e=[];r.isBone===!0&&e.push(r);for(let t=0;t<r.children.length;t++)e.push(...I1(r.children[t]));return e}var ff=class extends Ht{constructor(e,t,n){let i=new io(t,4,2),s=new Ti({wireframe:!0,fog:!1,toneMapped:!1});super(i,s),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},X3=new O,Pg=new ke,Lg=new ke,df=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new no(t);i.rotateY(Math.PI*.5),this.material=new Ti({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let s=i.getAttribute("position"),a=new Float32Array(s.count*3);i.setAttribute("color",new Mt(a,3)),this.add(new Ht(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Pg.copy(this.light.color),Lg.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let s=n<i/2?Pg:Lg;t.setXYZ(n,s.r,s.g,s.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(X3.setFromMatrixPosition(this.light.matrixWorld).negate())}},pf=class extends Qn{constructor(e=10,t=10,n=4473924,i=8947848){n=new ke(n),i=new ke(i);let s=t/2,a=e/t,o=e/2,l=[],c=[];for(let f=0,d=0,p=-o;f<=t;f++,p+=a){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let v=f===s?n:i;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new lt;h.setAttribute("position",new We(l,3)),h.setAttribute("color",new We(c,3));let u=new fn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},mf=class extends Qn{constructor(e=10,t=16,n=8,i=64,s=4473924,a=8947848){s=new ke(s),a=new ke(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let f=u/t*(Math.PI*2),d=Math.sin(f)*e,p=Math.cos(f)*e;o.push(0,0,0),o.push(d,0,p);let v=u&1?s:a;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let u=0;u<n;u++){let f=u&1?s:a,d=e-e/n*u;for(let p=0;p<i;p++){let v=p/i*(Math.PI*2),x=Math.sin(v)*d,m=Math.cos(v)*d;o.push(x,0,m),l.push(f.r,f.g,f.b),v=(p+1)/i*(Math.PI*2),x=Math.sin(v)*d,m=Math.cos(v)*d,o.push(x,0,m),l.push(f.r,f.g,f.b)}}let c=new lt;c.setAttribute("position",new We(o,3)),c.setAttribute("color",new We(l,3));let h=new fn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Dg=new O,pu=new O,Ug=new O,xf=class extends bt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new lt;i.setAttribute("position",new We([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let s=new fn({fog:!1,toneMapped:!1});this.lightPlane=new Ai(i,s),this.add(this.lightPlane),i=new lt,i.setAttribute("position",new We([0,0,0,0,0,1],3)),this.targetLine=new Ai(i,s),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Dg.setFromMatrixPosition(this.light.matrixWorld),pu.setFromMatrixPosition(this.light.target.matrixWorld),Ug.subVectors(pu,Dg),this.lightPlane.lookAt(pu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(pu),this.targetLine.scale.z=Ug.length()}},mu=new O,Kt=new Ds,gf=class extends Qn{constructor(e){let t=new lt,n=new fn({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],s=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(p,v){l(p),l(v)}function l(p){i.push(0,0,0),s.push(0,0,0),a[p]===void 0&&(a[p]=[]),a[p].push(i.length/3-1)}t.setAttribute("position",new We(i,3)),t.setAttribute("color",new We(s,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new ke(16755200),h=new ke(16711680),u=new ke(43775),f=new ke(16777215),d=new ke(3355443);this.setColors(c,h,u,f,d)}setColors(e,t,n,i,s){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,s.r,s.g,s.b),o.setXYZ(41,s.r,s.g,s.b),o.setXYZ(42,s.r,s.g,s.b),o.setXYZ(43,s.r,s.g,s.b),o.setXYZ(44,s.r,s.g,s.b),o.setXYZ(45,s.r,s.g,s.b),o.setXYZ(46,s.r,s.g,s.b),o.setXYZ(47,s.r,s.g,s.b),o.setXYZ(48,s.r,s.g,s.b),o.setXYZ(49,s.r,s.g,s.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,i=1,s,a;if(Kt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)s=1,a=0;else if(this.camera.coordinateSystem===kn)s=-1,a=1;else if(this.camera.coordinateSystem===Es)s=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Qt("c",t,e,Kt,0,0,s),Qt("t",t,e,Kt,0,0,a),Qt("n1",t,e,Kt,-n,-i,s),Qt("n2",t,e,Kt,n,-i,s),Qt("n3",t,e,Kt,-n,i,s),Qt("n4",t,e,Kt,n,i,s),Qt("f1",t,e,Kt,-n,-i,a),Qt("f2",t,e,Kt,n,-i,a),Qt("f3",t,e,Kt,-n,i,a),Qt("f4",t,e,Kt,n,i,a),Qt("u1",t,e,Kt,n*.7,i*1.1,s),Qt("u2",t,e,Kt,-n*.7,i*1.1,s),Qt("u3",t,e,Kt,0,i*2,s),Qt("cf1",t,e,Kt,-n,0,a),Qt("cf2",t,e,Kt,n,0,a),Qt("cf3",t,e,Kt,0,-i,a),Qt("cf4",t,e,Kt,0,i,a),Qt("cn1",t,e,Kt,-n,0,s),Qt("cn2",t,e,Kt,n,0,s),Qt("cn3",t,e,Kt,0,-i,s),Qt("cn4",t,e,Kt,0,i,s),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Qt(r,e,t,n,i,s,a){mu.set(i,s,a).unproject(n);let o=e[r];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],mu.x,mu.y,mu.z)}}var xu=new an,vf=class extends Qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),s=new lt;s.setIndex(new Mt(n,1)),s.setAttribute("position",new Mt(i,3)),super(s,new fn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&xu.setFromObject(this.object),xu.isEmpty())return;let e=xu.min,t=xu.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},yf=class extends Qn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new lt;s.setIndex(new Mt(n,1)),s.setAttribute("position",new We(i,3)),super(s,new fn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},_f=class extends Ai{constructor(e,t=1,n=16776960){let i=n,s=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new lt;a.setAttribute("position",new We(s,3)),a.computeBoundingSphere(),super(a,new fn({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new lt;l.setAttribute("position",new We(o,3)),l.computeBoundingSphere(),this.add(new Ht(l,new Ti({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Ng=new O,gu,Mp,bf=class extends bt{constructor(e=new O(0,0,1),t=new O(0,0,0),n=1,i=16776960,s=n*.2,a=s*.2){super(),this.type="ArrowHelper",gu===void 0&&(gu=new lt,gu.setAttribute("position",new We([0,0,0,0,1,0],3)),Mp=new Ja(.5,1,5,1),Mp.translate(0,-.5,0)),this.position.copy(t),this.line=new Ai(gu,new fn({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ht(Mp,new Ti({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Ng.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Ng,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Mf=class extends Qn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new lt;i.setAttribute("position",new We(t,3)),i.setAttribute("color",new We(n,3));let s=new fn({vertexColors:!0,toneMapped:!1});super(i,s),this.type="AxesHelper"}setColors(e,t,n){let i=new ke,s=this.geometry.attributes.color.array;return i.set(e),i.toArray(s,0),i.toArray(s,3),i.set(t),i.toArray(s,6),i.toArray(s,9),i.set(n),i.toArray(s,12),i.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},Sf=class{constructor(){this.type="ShapePath",this.color=new ke,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new zs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,s,a){return this.currentPath.bezierCurveTo(e,t,n,i,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let _=[];for(let y=0,S=m.length;y<S;y++){let E=m[y],T=new Bi;T.curves=E.curves,_.push(T)}return _}function n(m,_){let y=_.length,S=!1;for(let E=y-1,T=0;T<y;E=T++){let U=_[E],B=_[T],A=B.x-U.x,M=B.y-U.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(U=_[T],A=-A,B=_[E],M=-M),m.y<U.y||m.y>B.y)continue;if(m.y===U.y){if(m.x===U.x)return!0}else{let N=M*(m.x-U.x)-A*(m.y-U.y);if(N===0)return!0;if(N<0)continue;S=!S}}else{if(m.y!==U.y)continue;if(B.x<=m.x&&m.x<=U.x||U.x<=m.x&&m.x<=B.x)return!0}}return S}let i=si.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l,c=[];if(s.length===1)return o=s[0],l=new Bi,l.curves=o.curves,c.push(l),c;let h=!i(s[0].getPoints());h=e?!h:h;let u=[],f=[],d=[],p=0,v;f[p]=void 0,d[p]=[];for(let m=0,_=s.length;m<_;m++)o=s[m],v=o.getPoints(),a=i(v),a=e?!a:a,a?(!h&&f[p]&&p++,f[p]={s:new Bi,p:v},f[p].s.curves=o.curves,h&&p++,d[p]=[]):d[p].push({h:o,p:v[0]});if(!f[0])return t(s);if(f.length>1){let m=!1,_=0;for(let y=0,S=f.length;y<S;y++)u[y]=[];for(let y=0,S=f.length;y<S;y++){let E=d[y];for(let T=0;T<E.length;T++){let U=E[T],B=!0;for(let A=0;A<f.length;A++)n(U.p,f[A].p)&&(y!==A&&_++,B?(B=!1,u[A].push(U)):m=!0);B&&u[y].push(U)}}_>0&&m===!1&&(d=u)}let x;for(let m=0,_=f.length;m<_;m++){l=f[m].s,c.push(l),x=d[m];for(let y=0,S=x.length;y<S;y++)l.holes.push(x[y].h)}return c}},wf=class extends Kn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){Oe("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function q3(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2):(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0),r}function Y3(r,e){let t=r.image&&r.image.width?r.image.width/r.image.height:1;return t>e?(r.repeat.x=e/t,r.repeat.y=1,r.offset.x=(1-r.repeat.x)/2,r.offset.y=0):(r.repeat.x=1,r.repeat.y=t/e,r.offset.x=0,r.offset.y=(1-r.repeat.y)/2),r}function Z3(r){return r.repeat.x=1,r.repeat.y=1,r.offset.x=0,r.offset.y=0,r}function Vf(r,e,t,n){let i=J3(n);switch(t){case Nf:return r*e;case Cc:return r*e/i.components*i.byteLength;case vo:return r*e/i.components*i.byteLength;case Rc:return r*e*2/i.components*i.byteLength;case Ic:return r*e*2/i.components*i.byteLength;case Ff:return r*e*3/i.components*i.byteLength;case wn:return r*e*4/i.components*i.byteLength;case Pc:return r*e*4/i.components*i.byteLength;case yo:case _o:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case bo:case Mo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(r,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(r,8)*Math.max(e,8)/2;case Fc:case Bc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(r/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(r/4)*Math.ceil(e/4)*8;case rh:case sh:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J3(r){switch(r){case oi:case Pf:return{byteLength:1,components:1};case Ws:case Lf:case Yr:return{byteLength:2,components:1};case Ac:case Ec:return{byteLength:2,components:4};case Xi:case Tc:case Ln:return{byteLength:4,components:1};case Df:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}var Tf=class{static contain(e,t){return q3(e,t)}static cover(e,t){return Y3(e,t)}static fill(e){return Z3(e)}static getByteLength(e,t,n,i){return Vf(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Q1(){let r=null,e=!1,t=null,n=null;function i(s,a){t(s,a),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function $3(r){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=r.HALF_FLOAT:d=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=r.SHORT;else if(c instanceof Uint32Array)d=r.UNSIGNED_INT;else if(c instanceof Int32Array)d=r.INT;else if(c instanceof Int8Array)d=r.BYTE;else if(c instanceof Uint8Array)d=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];r.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:s,update:a}}var K3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,j3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Q3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ib=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ab=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ub=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,_b=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,bb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Mb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Db=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ub=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ob=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,zb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Hb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Jb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$b=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Kb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,d2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,m2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,x2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,_2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,A2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,D2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,U2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,N2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,F2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B2=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,k2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,q2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Z2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,J2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,iM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,mM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_M=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,MM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,SM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,TM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,AM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,EM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,CM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,RM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:K3,alphahash_pars_fragment:j3,alphamap_fragment:Q3,alphamap_pars_fragment:eb,alphatest_fragment:tb,alphatest_pars_fragment:nb,aomap_fragment:ib,aomap_pars_fragment:rb,batching_pars_vertex:sb,batching_vertex:ab,begin_vertex:ob,beginnormal_vertex:lb,bsdfs:cb,iridescence_fragment:hb,bumpmap_pars_fragment:ub,clipping_planes_fragment:fb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:pb,clipping_planes_vertex:mb,color_fragment:xb,color_pars_fragment:gb,color_pars_vertex:vb,color_vertex:yb,common:_b,cube_uv_reflection_fragment:bb,defaultnormal_vertex:Mb,displacementmap_pars_vertex:Sb,displacementmap_vertex:wb,emissivemap_fragment:Tb,emissivemap_pars_fragment:Ab,colorspace_fragment:Eb,colorspace_pars_fragment:Cb,envmap_fragment:Rb,envmap_common_pars_fragment:Ib,envmap_pars_fragment:Pb,envmap_pars_vertex:Lb,envmap_physical_pars_fragment:Hb,envmap_vertex:Db,fog_vertex:Ub,fog_pars_vertex:Nb,fog_fragment:Fb,fog_pars_fragment:Bb,gradientmap_pars_fragment:Ob,lightmap_pars_fragment:zb,lights_lambert_fragment:kb,lights_lambert_pars_fragment:Vb,lights_pars_begin:Gb,lights_toon_fragment:Wb,lights_toon_pars_fragment:Xb,lights_phong_fragment:qb,lights_phong_pars_fragment:Yb,lights_physical_fragment:Zb,lights_physical_pars_fragment:Jb,lights_fragment_begin:$b,lights_fragment_maps:Kb,lights_fragment_end:jb,logdepthbuf_fragment:Qb,logdepthbuf_pars_fragment:e2,logdepthbuf_pars_vertex:t2,logdepthbuf_vertex:n2,map_fragment:i2,map_pars_fragment:r2,map_particle_fragment:s2,map_particle_pars_fragment:a2,metalnessmap_fragment:o2,metalnessmap_pars_fragment:l2,morphinstance_vertex:c2,morphcolor_vertex:h2,morphnormal_vertex:u2,morphtarget_pars_vertex:f2,morphtarget_vertex:d2,normal_fragment_begin:p2,normal_fragment_maps:m2,normal_pars_fragment:x2,normal_pars_vertex:g2,normal_vertex:v2,normalmap_pars_fragment:y2,clearcoat_normal_fragment_begin:_2,clearcoat_normal_fragment_maps:b2,clearcoat_pars_fragment:M2,iridescence_pars_fragment:S2,opaque_fragment:w2,packing:T2,premultiplied_alpha_fragment:A2,project_vertex:E2,dithering_fragment:C2,dithering_pars_fragment:R2,roughnessmap_fragment:I2,roughnessmap_pars_fragment:P2,shadowmap_pars_fragment:L2,shadowmap_pars_vertex:D2,shadowmap_vertex:U2,shadowmask_pars_fragment:N2,skinbase_vertex:F2,skinning_pars_vertex:B2,skinning_vertex:O2,skinnormal_vertex:z2,specularmap_fragment:k2,specularmap_pars_fragment:V2,tonemapping_fragment:G2,tonemapping_pars_fragment:H2,transmission_fragment:W2,transmission_pars_fragment:X2,uv_pars_fragment:q2,uv_pars_vertex:Y2,uv_vertex:Z2,worldpos_vertex:J2,background_vert:$2,background_frag:K2,backgroundCube_vert:j2,backgroundCube_frag:Q2,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distanceRGBA_vert:rM,distanceRGBA_frag:sM,equirect_vert:aM,equirect_frag:oM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:hM,meshbasic_frag:uM,meshlambert_vert:fM,meshlambert_frag:dM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:xM,meshnormal_frag:gM,meshphong_vert:vM,meshphong_frag:yM,meshphysical_vert:_M,meshphysical_frag:bM,meshtoon_vert:MM,meshtoon_frag:SM,points_vert:wM,points_frag:TM,shadow_vert:AM,shadow_frag:EM,sprite_vert:CM,sprite_frag:RM},Ve={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Li={basic:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:An([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:An([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:An([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:An([Ve.points,Ve.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:An([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:An([Ve.common,Ve.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:An([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:An([Ve.sprite,Ve.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:An([Ve.common,Ve.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:An([Ve.lights,Ve.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Li.physical={uniforms:An([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Gf={r:0,b:0,g:0},Zs=new Gn,IM=new ot;function PM(r,e,t,n,i,s,a){let o=new ke(0),l=s===!0?0:1,c,h,u=null,f=0,d=null;function p(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function v(y){let S=!1,E=p(y);E===null?m(o,l):E&&E.isColor&&(m(E,1),S=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(y,S){let E=p(S);E&&(E.isCubeTexture||E.mapping===Gs)?(h===void 0&&(h=new Ht(new zi(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Ys(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,U,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zs.copy(S.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(IM.makeRotationFromEuler(Zs)),h.material.toneMapped=vt.getTransfer(E.colorSpace)!==Ct,(u!==E||f!==E.version||d!==r.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ht(new fr(2,2),new yn({name:"BackgroundMaterial",uniforms:Ys(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=vt.getTransfer(E.colorSpace)!==Ct,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==r.toneMapping)&&(c.material.needsUpdate=!0,u=E,f=E.version,d=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(Gf,L0(r)),n.buffers.color.setClear(Gf.r,Gf.g,Gf.b,S,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:v,addToRenderList:x,dispose:_}}function LM(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,a=!1;function o(M,N,k,X,q){let G=!1,$=u(X,k,N);s!==$&&(s=$,c(s.object)),G=d(M,X,k,q),G&&p(M,X,k,q),q!==null&&e.update(q,r.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(M,N,k,X),q!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function h(M){return r.deleteVertexArray(M)}function u(M,N,k){let X=k.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let G=q[N.id];G===void 0&&(G={},q[N.id]=G);let $=G[X];return $===void 0&&($=f(l()),G[X]=$),$}function f(M){let N=[],k=[],X=[];for(let q=0;q<t;q++)N[q]=0,k[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:X,object:M,attributes:{},index:null}}function d(M,N,k,X){let q=s.attributes,G=N.attributes,$=0,_e=k.getAttributes();for(let W in _e)if(_e[W].location>=0){let j=q[W],Y=G[W];if(Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),j===void 0||j.attribute!==Y||Y&&j.data!==Y.data)return!0;$++}return s.attributesNum!==$||s.index!==X}function p(M,N,k,X){let q={},G=N.attributes,$=0,_e=k.getAttributes();for(let W in _e)if(_e[W].location>=0){let j=G[W];j===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(j=M.instanceColor));let Y={};Y.attribute=j,j&&j.data&&(Y.data=j.data),q[W]=Y,$++}s.attributes=q,s.attributesNum=$,s.index=X}function v(){let M=s.newAttributes;for(let N=0,k=M.length;N<k;N++)M[N]=0}function x(M){m(M,0)}function m(M,N){let k=s.newAttributes,X=s.enabledAttributes,q=s.attributeDivisors;k[M]=1,X[M]===0&&(r.enableVertexAttribArray(M),X[M]=1),q[M]!==N&&(r.vertexAttribDivisor(M,N),q[M]=N)}function _(){let M=s.newAttributes,N=s.enabledAttributes;for(let k=0,X=N.length;k<X;k++)N[k]!==M[k]&&(r.disableVertexAttribArray(k),N[k]=0)}function y(M,N,k,X,q,G,$){$===!0?r.vertexAttribIPointer(M,N,k,q,G):r.vertexAttribPointer(M,N,k,X,q,G)}function S(M,N,k,X){v();let q=X.attributes,G=k.getAttributes(),$=N.defaultAttributeValues;for(let _e in G){let W=G[_e];if(W.location>=0){let te=q[_e];if(te===void 0&&(_e==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),_e==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let j=te.normalized,Y=te.itemSize,Me=e.get(te);if(Me===void 0)continue;let be=Me.buffer,Ae=Me.type,Ge=Me.bytesPerElement,Q=Ae===r.INT||Ae===r.UNSIGNED_INT||te.gpuType===Tc;if(te.isInterleavedBufferAttribute){let oe=te.data,ee=oe.stride,ie=te.offset;if(oe.isInstancedInterleavedBuffer){for(let ne=0;ne<W.locationSize;ne++)m(W.location+ne,oe.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ne=0;ne<W.locationSize;ne++)x(W.location+ne);r.bindBuffer(r.ARRAY_BUFFER,be);for(let ne=0;ne<W.locationSize;ne++)y(W.location+ne,Y/W.locationSize,Ae,j,ee*Ge,(ie+Y/W.locationSize*ne)*Ge,Q)}else{if(te.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)m(W.location+oe,te.meshPerAttribute);M.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let oe=0;oe<W.locationSize;oe++)x(W.location+oe);r.bindBuffer(r.ARRAY_BUFFER,be);for(let oe=0;oe<W.locationSize;oe++)y(W.location+oe,Y/W.locationSize,Ae,j,Y*Ge,Y/W.locationSize*oe*Ge,Q)}}else if($!==void 0){let j=$[_e];if(j!==void 0)switch(j.length){case 2:r.vertexAttrib2fv(W.location,j);break;case 3:r.vertexAttrib3fv(W.location,j);break;case 4:r.vertexAttrib4fv(W.location,j);break;default:r.vertexAttrib1fv(W.location,j)}}}}_()}function E(){B();for(let M in n){let N=n[M];for(let k in N){let X=N[k];for(let q in X)h(X[q].object),delete X[q];delete N[k]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let N=n[M.id];for(let k in N){let X=N[k];for(let q in X)h(X[q].object),delete X[q];delete N[k]}delete n[M.id]}function U(M){for(let N in n){let k=n[N];if(k[M.id]===void 0)continue;let X=k[M.id];for(let q in X)h(X[q].object),delete X[q];delete k[M.id]}}function B(){A(),a=!0,s!==i&&(s=i,c(s.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:B,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:x,disableUnusedAttributes:_}}function DM(r,e,t){let n;function i(c){n=c}function s(c,h){r.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(r.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v]*f[v];t.update(p,n,1)}}this.setMode=i,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function UM(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(U){return!(U!==wn&&n.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){let B=U===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==oi&&n.convert(U)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Ln&&!B)}function l(U){if(U==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),x=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),y=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,T=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:S,vertexTextures:E,maxSamples:T}}function NM(r){let e=this,t=null,n=0,i=!1,s=!1,a=new bi,o=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,m=r.get(u);if(!i||p===null||p.length===0||s&&!x)s?h(null):c();else{let _=s?0:n,y=_*4,S=m.clippingState||null;l.value=S,S=h(p,f,y,d);for(let E=0;E!==y;++E)S[E]=t[E];m.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,p!==!0||x===null){let m=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let y=0,S=d;y!==v;++y,S+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(x,S),x[S+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function FM(r){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=Wi:o===xo&&(a.mapping=dr),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===mo||o===xo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new ll(l.height);return c.fromEquirectangularTexture(r,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zr=4,P1=[.125,.215,.35,.446,.526,.582],$s=20,BM=256,oh=new Vs,L1=new ke,z0=null,k0=0,V0=0,G0=!1,OM=new O,ch=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:a=256,position:o=OM}=s;z0=this._renderer.getRenderTarget(),k0=this._renderer.getActiveCubeFace(),V0=this._renderer.getActiveMipmapLevel(),G0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(z0,k0,V0),this._renderer.xr.enabled=G0,e.scissorTest=!1,So(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),z0=this._renderer.getRenderTarget(),k0=this._renderer.getActiveCubeFace(),V0=this._renderer.getActiveMipmapLevel(),G0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Yr,format:wn,colorSpace:Fr,depthBuffer:!1},i=D1(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=D1(e,t,n);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=zM(s)),this._blurMaterial=VM(s,e,t),this._ggxMaterial=kM(s,e,t)}return i}_compileMaterial(e){let t=new Ht(new lt,e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,i,s){let l=new rn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(L1),u.toneMapping=Hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new zi,new Ti({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,x=v.material,m=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,m=!0):(x.color.copy(L1),m=!0);for(let y=0;y<6;y++){let S=y%3;S===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[y],s.y,s.z)):S===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[y]));let E=this._cubeSize;So(i,S*E,y>2?E:0,E,E),u.setRenderTarget(i),m&&u.render(v,l),u.render(e,l)}u.toneMapping=d,u.autoClear=f,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Wi||e.mapping===dr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=N1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U1());let s=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;let o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;So(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let s=1;s<i;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),f=.05+c*.95,d=u*f,{_lodMax:p}=this,v=this._sizeLods[n],x=3*v*(n>p-Zr?n-p+Zr:0),m=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=p-t,So(s,x,m,3*v,2*v),i.setRenderTarget(s),i.render(o,oh),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=p-n,So(e,x,m,3*v,2*v),i.setRenderTarget(e),i.render(o,oh)}_blur(e,t,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",s),this._halfBlur(a,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[i];u.material=c;let f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*$s-1),v=s/p,x=isFinite(s)?1+Math.floor(h*v):$s;x>$s&&Oe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${$s}`);let m=[],_=0;for(let U=0;U<$s;++U){let B=U/v,A=Math.exp(-B*B/2);m.push(A),U===0?_+=A:U<x&&(_+=2*A)}for(let U=0;U<m.length;U++)m[U]=m[U]/_;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=p,f.mipInt.value=y-n;let S=this._sizeLods[i],E=3*S*(i>y-Zr?i-y+Zr:0),T=4*(this._cubeSize-S);So(t,E,T,3*S,2*S),l.setRenderTarget(t),l.render(u,oh)}};function zM(r){let e=[],t=[],n=[],i=r,s=r-Zr+1+P1.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-Zr?l=P1[a-r+Zr-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,v=3,x=2,m=1,_=new Float32Array(v*p*d),y=new Float32Array(x*p*d),S=new Float32Array(m*p*d);for(let T=0;T<d;T++){let U=T%3*2/3-1,B=T>2?0:-1,A=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];_.set(A,v*p*T),y.set(f,x*p*T);let M=[T,T,T,T,T,T];S.set(M,m*p*T)}let E=new lt;E.setAttribute("position",new Mt(_,v)),E.setAttribute("uv",new Mt(y,x)),E.setAttribute("faceIndex",new Mt(S,m)),n.push(new Ht(E,null)),i>Zr&&i--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function D1(r,e,t){let n=new jn(r,e,t);return n.texture.mapping=Gs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function kM(r,e,t){return new yn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:BM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Wf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function VM(r,e,t){let n=new Float32Array($s),i=new O(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:$s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function U1(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function N1(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Wf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function GM(r){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===mo||l===xo,h=l===Wi||l===dr;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ch(r)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(t===null&&(t=new ch(r)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function HM(r){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=r.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Cs("WebGLRenderer: "+n+" extension not supported."),i}}}function WM(r,e,t,n){let i={},s=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete i[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],r.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,S=_.length;y<S;y+=3){let E=_[y+0],T=_[y+1],U=_[y+2];f.push(E,T,T,U,U,E)}}else if(p!==void 0){let _=p.array;v=p.version;for(let y=0,S=_.length/3-1;y<S;y+=3){let E=y+0,T=y+1,U=y+2;f.push(E,T,T,U,U,E)}}else return;let x=new(R0(f)?Ga:Va)(f,1);x.version=v;let m=s.get(u);m&&e.remove(m),s.set(u,x)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function XM(r,e,t){let n;function i(f){n=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,d){r.drawElements(n,d,s,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(r.drawElementsInstanced(n,d,s,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];t.update(x,n,1)}function u(f,d,p,v){if(p===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],v[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*v[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function qM(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case r.TRIANGLES:t.triangles+=o*(s/3);break;case r.LINES:t.lines+=o*(s/2);break;case r.LINE_STRIP:t.lines+=o*(s-1);break;case r.LINE_LOOP:t.lines+=o*s;break;case r.POINTS:t.points+=o*s;break;default:at("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function YM(r,e,t){let n=new WeakMap,i=new _t;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let A=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),v===!0&&(y=3);let S=o.attributes.position.count*y,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*E*4*u),U=new Is(T,S,E,u);U.type=Ln,U.needsUpdate=!0;let B=y*4;for(let M=0;M<u;M++){let N=x[M],k=m[M],X=_[M],q=S*E*4*M;for(let G=0;G<N.count;G++){let $=G*B;d===!0&&(i.fromBufferAttribute(N,G),T[q+$+0]=i.x,T[q+$+1]=i.y,T[q+$+2]=i.z,T[q+$+3]=0),p===!0&&(i.fromBufferAttribute(k,G),T[q+$+4]=i.x,T[q+$+5]=i.y,T[q+$+6]=i.z,T[q+$+7]=0),v===!0&&(i.fromBufferAttribute(X,G),T[q+$+8]=i.x,T[q+$+9]=i.y,T[q+$+10]=i.z,T[q+$+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:U,size:new Ce(S,E)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function ZM(r,e,t,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var ev=new en,F1=new qa(1,1),tv=new Is,nv=new Ps,iv=new Or,B1=[],O1=[],z1=new Float32Array(16),k1=new Float32Array(9),V1=new Float32Array(4);function To(r,e,t){let n=r[0];if(n<=0||n>0)return r;let i=e*t,s=B1[i];if(s===void 0&&(s=new Float32Array(i),B1[i]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function ln(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function cn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Xf(r,e){let t=O1[e];t===void 0&&(t=new Int32Array(e),O1[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function JM(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function $M(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2fv(this.addr,e),cn(t,e)}}function KM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;r.uniform3fv(this.addr,e),cn(t,e)}}function jM(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4fv(this.addr,e),cn(t,e)}}function QM(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;V1.set(n),r.uniformMatrix2fv(this.addr,!1,V1),cn(t,n)}}function eS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;k1.set(n),r.uniformMatrix3fv(this.addr,!1,k1),cn(t,n)}}function tS(r,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;z1.set(n),r.uniformMatrix4fv(this.addr,!1,z1),cn(t,n)}}function nS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function iS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2iv(this.addr,e),cn(t,e)}}function rS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3iv(this.addr,e),cn(t,e)}}function sS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4iv(this.addr,e),cn(t,e)}}function aS(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function oS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;r.uniform2uiv(this.addr,e),cn(t,e)}}function lS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;r.uniform3uiv(this.addr,e),cn(t,e)}}function cS(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;r.uniform4uiv(this.addr,e),cn(t,e)}}function hS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(F1.compareFunction=Of,s=F1):s=ev,t.setTexture2D(e||s,i)}function uS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||nv,i)}function fS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||iv,i)}function dS(r,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||tv,i)}function pS(r){switch(r){case 5126:return JM;case 35664:return $M;case 35665:return KM;case 35666:return jM;case 35674:return QM;case 35675:return eS;case 35676:return tS;case 5124:case 35670:return nS;case 35667:case 35671:return iS;case 35668:case 35672:return rS;case 35669:case 35673:return sS;case 5125:return aS;case 36294:return oS;case 36295:return lS;case 36296:return cS;case 35678:case 36198:case 36298:case 36306:case 35682:return hS;case 35679:case 36299:case 36307:return uS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return dS}}function mS(r,e){r.uniform1fv(this.addr,e)}function xS(r,e){let t=To(e,this.size,2);r.uniform2fv(this.addr,t)}function gS(r,e){let t=To(e,this.size,3);r.uniform3fv(this.addr,t)}function vS(r,e){let t=To(e,this.size,4);r.uniform4fv(this.addr,t)}function yS(r,e){let t=To(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _S(r,e){let t=To(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function bS(r,e){let t=To(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function MS(r,e){r.uniform1iv(this.addr,e)}function SS(r,e){r.uniform2iv(this.addr,e)}function wS(r,e){r.uniform3iv(this.addr,e)}function TS(r,e){r.uniform4iv(this.addr,e)}function AS(r,e){r.uniform1uiv(this.addr,e)}function ES(r,e){r.uniform2uiv(this.addr,e)}function CS(r,e){r.uniform3uiv(this.addr,e)}function RS(r,e){r.uniform4uiv(this.addr,e)}function IS(r,e,t){let n=this.cache,i=e.length,s=Xf(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||ev,s[a])}function PS(r,e,t){let n=this.cache,i=e.length,s=Xf(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||nv,s[a])}function LS(r,e,t){let n=this.cache,i=e.length,s=Xf(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||iv,s[a])}function DS(r,e,t){let n=this.cache,i=e.length,s=Xf(t,i);ln(n,s)||(r.uniform1iv(this.addr,s),cn(n,s));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||tv,s[a])}function US(r){switch(r){case 5126:return mS;case 35664:return xS;case 35665:return gS;case 35666:return vS;case 35674:return yS;case 35675:return _S;case 35676:return bS;case 5124:case 35670:return MS;case 35667:case 35671:return SS;case 35668:case 35672:return wS;case 35669:case 35673:return TS;case 5125:return AS;case 36294:return ES;case 36295:return CS;case 36296:return RS;case 35678:case 36198:case 36298:case 36306:case 35682:return IS;case 35679:case 36299:case 36307:return PS;case 35680:case 36300:case 36308:case 36293:return LS;case 36289:case 36303:case 36311:case 36292:return DS}}var W0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pS(t.type)}},X0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=US(t.type)}},q0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(e,t[o.id],n)}}},H0=/(\w+)(\])?(\[|\.)?/g;function G1(r,e){r.seq.push(e),r.map[e.id]=e}function NS(r,e,t){let n=r.name,i=n.length;for(H0.lastIndex=0;;){let s=H0.exec(n),a=H0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){G1(t,c===void 0?new W0(o,r,e):new X0(o,r,e));break}else{let u=t.map[o];u===void 0&&(u=new q0(o),G1(t,u)),t=u}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),a=e.getUniformLocation(t,s.name);NS(s,a,this)}}setValue(e,t,n,i){let s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function H1(r,e,t){let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}var FS=37297,BS=0;function OS(r,e){let t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var W1=new ht;function zS(r){vt._getMatrix(W1,vt.workingColorSpace,r);let e=`mat3( ${W1.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(r)){case Fa:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function X1(r,e,t){let n=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+OS(r.getShaderSource(e),o)}else return s}function kS(r,e){let t=zS(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function VS(r,e){let t;switch(e){case s0:t="Linear";break;case a0:t="Reinhard";break;case o0:t="Cineon";break;case l0:t="ACESFilmic";break;case h0:t="AgX";break;case u0:t="Neutral";break;case c0:t="Custom";break;default:Oe("WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hf=new O;function GS(){vt.getLuminanceCoefficients(Hf);let r=Hf.x.toFixed(4),e=Hf.y.toFixed(4),t=Hf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HS(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lh).join(`
`)}function WS(r){let e=[];for(let t in r){let n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function XS(r,e){let t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(e,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:r.getAttribLocation(e,a),locationSize:o}}return t}function lh(r){return r!==""}function q1(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Y1(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Y0(r){return r.replace(qS,ZS)}var YS=new Map;function ZS(r,e){let t=pt[e];if(t===void 0){let n=YS.get(e);if(n!==void 0)t=pt[n],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Y0(t)}var JS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z1(r){return r.replace(JS,$S)}function $S(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function J1(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function KS(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===Op?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function jS(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Wi:case dr:e="ENVMAP_TYPE_CUBE";break;case Gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function QS(r){let e="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function ew(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case po:e="ENVMAP_BLENDING_MULTIPLY";break;case i0:e="ENVMAP_BLENDING_MIX";break;case r0:e="ENVMAP_BLENDING_ADD";break}return e}function tw(r){let e=r.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nw(r,e,t,n){let i=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=KS(t),c=jS(t),h=QS(t),u=ew(t),f=tw(t),d=HS(t),p=WS(s),v=i.createProgram(),x,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lh).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lh).join(`
`),m.length>0&&(m+=`
`)):(x=[J1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lh).join(`
`),m=[J1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?pt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?VS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,kS("linearToOutputTexel",t.outputColorSpace),GS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lh).join(`
`)),a=Y0(a),a=q1(a,t),a=Y1(a,t),o=Y0(o),o=q1(o,t),o=Y1(o,t),a=Z1(a),o=Z1(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+x+a,S=_+m+o,E=H1(i,i.VERTEX_SHADER,y),T=H1(i,i.FRAGMENT_SHADER,S);i.attachShader(v,E),i.attachShader(v,T),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function U(N){if(r.debug.checkShaderErrors){let k=i.getProgramInfoLog(v)||"",X=i.getShaderInfoLog(E)||"",q=i.getShaderInfoLog(T)||"",G=k.trim(),$=X.trim(),_e=q.trim(),W=!0,te=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,E,T);else{let j=X1(i,E,"vertex"),Y=X1(i,T,"fragment");at("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+j+`
`+Y)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):($===""||_e==="")&&(te=!1);te&&(N.diagnostics={runnable:W,programLog:G,vertexShader:{log:$,prefix:x},fragmentShader:{log:_e,prefix:m}})}i.deleteShader(E),i.deleteShader(T),B=new wo(i,v),A=XS(i,v)}let B;this.getUniforms=function(){return B===void 0&&U(this),B};let A;this.getAttributes=function(){return A===void 0&&U(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,FS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var iw=0,Z0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new J0(e),t.set(e,n)),n}},J0=class{constructor(e){this.id=iw++,this.code=e,this.usedTimes=0}};function rw(r,e,t,n,i,s,a){let o=new Ls,l=new Z0,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(A){return c.add(A),A===0?"uv":`uv${A}`}function x(A,M,N,k,X){let q=k.fog,G=X.geometry,$=A.isMeshStandardMaterial?k.environment:null,_e=(A.isMeshStandardMaterial?t:e).get(A.envMap||$),W=_e&&_e.mapping===Gs?_e.image.height:null,te=p[A.type];A.precision!==null&&(d=i.getMaxPrecision(A.precision),d!==A.precision&&Oe("WebGLProgram.getParameters:",A.precision,"not supported, using",d,"instead."));let j=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Y=j!==void 0?j.length:0,Me=0;G.morphAttributes.position!==void 0&&(Me=1),G.morphAttributes.normal!==void 0&&(Me=2),G.morphAttributes.color!==void 0&&(Me=3);let be,Ae,Ge,Q;if(te){let et=Li[te];be=et.vertexShader,Ae=et.fragmentShader}else be=A.vertexShader,Ae=A.fragmentShader,l.update(A),Ge=l.getVertexShaderID(A),Q=l.getFragmentShaderID(A);let oe=r.getRenderTarget(),ee=r.state.buffers.depth.getReversed(),ie=X.isInstancedMesh===!0,ne=X.isBatchedMesh===!0,pe=!!A.map,Ue=!!A.matcap,Ne=!!_e,me=!!A.aoMap,L=!!A.lightMap,xe=!!A.bumpMap,ve=!!A.normalMap,Ee=!!A.displacementMap,Te=!!A.emissiveMap,se=!!A.metalnessMap,we=!!A.roughnessMap,ye=A.anisotropy>0,R=A.clearcoat>0,g=A.dispersion>0,b=A.iridescence>0,w=A.sheen>0,C=A.transmission>0,D=ye&&!!A.anisotropyMap,I=R&&!!A.clearcoatMap,V=R&&!!A.clearcoatNormalMap,J=R&&!!A.clearcoatRoughnessMap,ce=b&&!!A.iridescenceMap,F=b&&!!A.iridescenceThicknessMap,H=w&&!!A.sheenColorMap,Se=w&&!!A.sheenRoughnessMap,he=!!A.specularMap,Re=!!A.specularColorMap,Le=!!A.specularIntensityMap,z=C&&!!A.transmissionMap,Pe=C&&!!A.thicknessMap,Ie=!!A.gradientMap,re=!!A.alphaMap,fe=A.alphaTest>0,ae=!!A.alphaHash,De=!!A.extensions,He=Hi;A.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(He=r.toneMapping);let ze={shaderID:te,shaderType:A.type,shaderName:A.name,vertexShader:be,fragmentShader:Ae,defines:A.defines,customVertexShaderID:Ge,customFragmentShaderID:Q,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:d,batching:ne,batchingColor:ne&&X._colorsTexture!==null,instancing:ie,instancingColor:ie&&X.instanceColor!==null,instancingMorph:ie&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?r.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Fr,alphaToCoverage:!!A.alphaToCoverage,map:pe,matcap:Ue,envMap:Ne,envMapMode:Ne&&_e.mapping,envMapCubeUVHeight:W,aoMap:me,lightMap:L,bumpMap:xe,normalMap:ve,displacementMap:f&&Ee,emissiveMap:Te,normalMapObjectSpace:ve&&A.normalMapType===b0,normalMapTangentSpace:ve&&A.normalMapType===pr,metalnessMap:se,roughnessMap:we,anisotropy:ye,anisotropyMap:D,clearcoat:R,clearcoatMap:I,clearcoatNormalMap:V,clearcoatRoughnessMap:J,dispersion:g,iridescence:b,iridescenceMap:ce,iridescenceThicknessMap:F,sheen:w,sheenColorMap:H,sheenRoughnessMap:Se,specularMap:he,specularColorMap:Re,specularIntensityMap:Le,transmission:C,transmissionMap:z,thicknessMap:Pe,gradientMap:Ie,opaque:A.transparent===!1&&A.blending===Ur&&A.alphaToCoverage===!1,alphaMap:re,alphaTest:fe,alphaHash:ae,combine:A.combine,mapUv:pe&&v(A.map.channel),aoMapUv:me&&v(A.aoMap.channel),lightMapUv:L&&v(A.lightMap.channel),bumpMapUv:xe&&v(A.bumpMap.channel),normalMapUv:ve&&v(A.normalMap.channel),displacementMapUv:Ee&&v(A.displacementMap.channel),emissiveMapUv:Te&&v(A.emissiveMap.channel),metalnessMapUv:se&&v(A.metalnessMap.channel),roughnessMapUv:we&&v(A.roughnessMap.channel),anisotropyMapUv:D&&v(A.anisotropyMap.channel),clearcoatMapUv:I&&v(A.clearcoatMap.channel),clearcoatNormalMapUv:V&&v(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&v(A.iridescenceMap.channel),iridescenceThicknessMapUv:F&&v(A.iridescenceThicknessMap.channel),sheenColorMapUv:H&&v(A.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(A.sheenRoughnessMap.channel),specularMapUv:he&&v(A.specularMap.channel),specularColorMapUv:Re&&v(A.specularColorMap.channel),specularIntensityMapUv:Le&&v(A.specularIntensityMap.channel),transmissionMapUv:z&&v(A.transmissionMap.channel),thicknessMapUv:Pe&&v(A.thicknessMap.channel),alphaMapUv:re&&v(A.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ve||ye),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!G.attributes.uv&&(pe||re),fog:!!q,useFog:A.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:X.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Me,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&N.length>0,shadowMapType:r.shadowMap.type,toneMapping:He,decodeVideoTexture:pe&&A.map.isVideoTexture===!0&&vt.getTransfer(A.map.colorSpace)===Ct,decodeVideoTextureEmissive:Te&&A.emissiveMap.isVideoTexture===!0&&vt.getTransfer(A.emissiveMap.colorSpace)===Ct,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Ri,flipSided:A.side===Tn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:De&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&A.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function m(A){let M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)M.push(N),M.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(_(M,A),y(M,A),M.push(r.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function _(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function y(A,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),A.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),A.push(o.mask)}function S(A){let M=p[A.type],N;if(M){let k=Li[M];N=D0.clone(k.uniforms)}else N=A.uniforms;return N}function E(A,M){let N;for(let k=0,X=h.length;k<X;k++){let q=h[k];if(q.cacheKey===M){N=q,++N.usedTimes;break}}return N===void 0&&(N=new nw(r,M,A,s),h.push(N)),N}function T(A){if(--A.usedTimes===0){let M=h.indexOf(A);h[M]=h[h.length-1],h.pop(),A.destroy()}}function U(A){l.remove(A)}function B(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:S,acquireProgram:E,releaseProgram:T,releaseShaderCache:U,programs:h,dispose:B}}function sw(){let r=new WeakMap;function e(a){return r.has(a)}function t(a){let o=r.get(a);return o===void 0&&(o={},r.set(a,o)),o}function n(a){r.delete(a)}function i(a,o,l){r.get(a)[o]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function aw(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function $1(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function K1(){let r=[],e=0,t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function a(u,f,d,p,v,x){let m=r[e];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:v,group:x},r[e]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=v,m.group=x),e++,m}function o(u,f,d,p,v,x){let m=a(u,f,d,p,v,x);d.transmission>0?n.push(m):d.transparent===!0?i.push(m):t.push(m)}function l(u,f,d,p,v,x){let m=a(u,f,d,p,v,x);d.transmission>0?n.unshift(m):d.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,f){t.length>1&&t.sort(u||aw),n.length>1&&n.sort(f||$1),i.length>1&&i.sort(f||$1)}function h(){for(let u=e,f=r.length;u<f;u++){let d=r[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function ow(){let r=new WeakMap;function e(n,i){let s=r.get(n),a;return s===void 0?(a=new K1,r.set(n,[a])):i>=s.length?(a=new K1,s.push(a)):a=s[i],a}function t(){r=new WeakMap}return{get:e,dispose:t}}function lw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new ke};break;case"SpotLight":t={position:new O,direction:new O,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new O,halfWidth:new O,halfHeight:new O};break}return r[e.id]=t,t}}}function cw(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}var hw=0;function uw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function fw(r){let e=new lw,t=cw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let i=new O,s=new ot,a=new ot;function o(c){let h=0,u=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let d=0,p=0,v=0,x=0,m=0,_=0,y=0,S=0,E=0,T=0,U=0;c.sort(uw);for(let A=0,M=c.length;A<M;A++){let N=c[A],k=N.color,X=N.intensity,q=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=k.r*X,u+=k.g*X,f+=k.b*X;else if(N.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(N.sh.coefficients[$],X);U++}else if(N.isDirectionalLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let _e=N.shadow,W=t.get(N);W.shadowIntensity=_e.intensity,W.shadowBias=_e.bias,W.shadowNormalBias=_e.normalBias,W.shadowRadius=_e.radius,W.shadowMapSize=_e.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=N.shadow.matrix,_++}n.directional[d]=$,d++}else if(N.isSpotLight){let $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(k).multiplyScalar(X),$.distance=q,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,n.spot[v]=$;let _e=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,_e.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[v]=_e.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=_e.intensity,W.shadowBias=_e.bias,W.shadowNormalBias=_e.normalBias,W.shadowRadius=_e.radius,W.shadowMapSize=_e.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=G,S++}v++}else if(N.isRectAreaLight){let $=e.get(N);$.color.copy(k).multiplyScalar(X),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),n.rectArea[x]=$,x++}else if(N.isPointLight){let $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let _e=N.shadow,W=t.get(N);W.shadowIntensity=_e.intensity,W.shadowBias=_e.bias,W.shadowNormalBias=_e.normalBias,W.shadowRadius=_e.radius,W.shadowMapSize=_e.mapSize,W.shadowCameraNear=_e.camera.near,W.shadowCameraFar=_e.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=N.shadow.matrix,y++}n.point[p]=$,p++}else if(N.isHemisphereLight){let $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(X),$.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[m]=$,m++}}x>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let B=n.hash;(B.directionalLength!==d||B.pointLength!==p||B.spotLength!==v||B.rectAreaLength!==x||B.hemiLength!==m||B.numDirectionalShadows!==_||B.numPointShadows!==y||B.numSpotShadows!==S||B.numSpotMaps!==E||B.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=S+E-T,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=U,B.directionalLength=d,B.pointLength=p,B.spotLength=v,B.rectAreaLength=x,B.hemiLength=m,B.numDirectionalShadows=_,B.numPointShadows=y,B.numSpotShadows=S,B.numSpotMaps=E,B.numLightProbes=U,n.version=hw++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,x=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(x),u++}else if(y.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),S.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(x),d++}else if(y.isRectAreaLight){let S=n.rectArea[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),a.identity(),s.copy(y.matrixWorld),s.premultiply(x),a.extractRotation(s),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),p++}else if(y.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){let S=n.hemi[v];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(x),v++}}}return{setup:o,setupView:l,state:n}}function j1(r){let e=new fw(r),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function dw(r){let e=new WeakMap;function t(i,s=0){let a=e.get(i),o;return a===void 0?(o=new j1(r),e.set(i,[o])):s>=a.length?(o=new j1(r),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xw(r,e,t){let n=new hr,i=new Ce,s=new Ce,a=new _t,o=new so({depthPacking:_0}),l=new ao,c={},h=t.maxTextureSize,u={[Oi]:Tn,[Tn]:Oi,[Ri]:Ri},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new lt;p.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ef;let m=this.type;this.render=function(T,U,B){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;let A=r.getRenderTarget(),M=r.getActiveCubeFace(),N=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Ii),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let X=m!==Ci&&this.type===Ci,q=m===Ci&&this.type!==Ci;for(let G=0,$=T.length;G<$;G++){let _e=T[G],W=_e.shadow;if(W===void 0){Oe("WebGLShadowMap:",_e,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let te=W.getFrameExtents();if(i.multiply(te),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/te.x),i.x=s.x*te.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/te.y),i.y=s.y*te.y,W.mapSize.y=s.y)),W.map===null||X===!0||q===!0){let Y=this.type!==Ci?{minFilter:un,magFilter:un}:{};W.map!==null&&W.map.dispose(),W.map=new jn(i.x,i.y,Y),W.map.texture.name=_e.name+".shadowMap",W.camera.updateProjectionMatrix()}r.setRenderTarget(W.map),r.clear();let j=W.getViewportCount();for(let Y=0;Y<j;Y++){let Me=W.getViewport(Y);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),k.viewport(a),W.updateMatrices(_e,Y),n=W.getFrustum(),S(U,B,W.camera,_e,this.type)}W.isPointLightShadow!==!0&&this.type===Ci&&_(W,B),W.needsUpdate=!1}m=this.type,x.needsUpdate=!1,r.setRenderTarget(A,M,N)};function _(T,U){let B=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new jn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(U,null,B,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(U,null,B,d,v,null)}function y(T,U,B,A){let M=null,N=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)M=N;else if(M=B.isPointLight===!0?l:o,r.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){let k=M.uuid,X=U.uuid,q=c[k];q===void 0&&(q={},c[k]=q);let G=q[X];G===void 0&&(G=M.clone(),q[X]=G,U.addEventListener("dispose",E)),M=G}if(M.visible=U.visible,M.wireframe=U.wireframe,A===Ci?M.side=U.shadowSide!==null?U.shadowSide:U.side:M.side=U.shadowSide!==null?U.shadowSide:u[U.side],M.alphaMap=U.alphaMap,M.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,M.map=U.map,M.clipShadows=U.clipShadows,M.clippingPlanes=U.clippingPlanes,M.clipIntersection=U.clipIntersection,M.displacementMap=U.displacementMap,M.displacementScale=U.displacementScale,M.displacementBias=U.displacementBias,M.wireframeLinewidth=U.wireframeLinewidth,M.linewidth=U.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=r.properties.get(M);k.light=B}return M}function S(T,U,B,A,M){if(T.visible===!1)return;if(T.layers.test(U.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Ci)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let X=e.update(T),q=T.material;if(Array.isArray(q)){let G=X.groups;for(let $=0,_e=G.length;$<_e;$++){let W=G[$],te=q[W.materialIndex];if(te&&te.visible){let j=y(T,te,A,M);T.onBeforeShadow(r,T,U,B,X,j,W),r.renderBufferDirect(B,null,X,j,T,W),T.onAfterShadow(r,T,U,B,X,j,W)}}}else if(q.visible){let G=y(T,q,A,M);T.onBeforeShadow(r,T,U,B,X,G,null),r.renderBufferDirect(B,null,X,G,T,null),T.onAfterShadow(r,T,U,B,X,G,null)}}let k=T.children;for(let X=0,q=k.length;X<q;X++)S(k[X],U,B,A,M)}function E(T){T.target.removeEventListener("dispose",E);for(let B in c){let A=c[B],M=T.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}var gw={[gc]:vc,[yc]:Mc,[_c]:Sc,[Nr]:bc,[vc]:gc,[Mc]:yc,[Sc]:_c,[bc]:Nr};function vw(r,e){function t(){let z=!1,Pe=new _t,Ie=null,re=new _t(0,0,0,0);return{setMask:function(fe){Ie!==fe&&!z&&(r.colorMask(fe,fe,fe,fe),Ie=fe)},setLocked:function(fe){z=fe},setClear:function(fe,ae,De,He,ze){ze===!0&&(fe*=He,ae*=He,De*=He),Pe.set(fe,ae,De,He),re.equals(Pe)===!1&&(r.clearColor(fe,ae,De,He),re.copy(Pe))},reset:function(){z=!1,Ie=null,re.set(-1,0,0,0)}}}function n(){let z=!1,Pe=!1,Ie=null,re=null,fe=null;return{setReversed:function(ae){if(Pe!==ae){let De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Pe=ae;let He=fe;fe=null,this.setClear(He)}},getReversed:function(){return Pe},setTest:function(ae){ae?oe(r.DEPTH_TEST):ee(r.DEPTH_TEST)},setMask:function(ae){Ie!==ae&&!z&&(r.depthMask(ae),Ie=ae)},setFunc:function(ae){if(Pe&&(ae=gw[ae]),re!==ae){switch(ae){case gc:r.depthFunc(r.NEVER);break;case vc:r.depthFunc(r.ALWAYS);break;case yc:r.depthFunc(r.LESS);break;case Nr:r.depthFunc(r.LEQUAL);break;case _c:r.depthFunc(r.EQUAL);break;case bc:r.depthFunc(r.GEQUAL);break;case Mc:r.depthFunc(r.GREATER);break;case Sc:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}re=ae}},setLocked:function(ae){z=ae},setClear:function(ae){fe!==ae&&(Pe&&(ae=1-ae),r.clearDepth(ae),fe=ae)},reset:function(){z=!1,Ie=null,re=null,fe=null,Pe=!1}}}function i(){let z=!1,Pe=null,Ie=null,re=null,fe=null,ae=null,De=null,He=null,ze=null;return{setTest:function(et){z||(et?oe(r.STENCIL_TEST):ee(r.STENCIL_TEST))},setMask:function(et){Pe!==et&&!z&&(r.stencilMask(et),Pe=et)},setFunc:function(et,Zt,xn){(Ie!==et||re!==Zt||fe!==xn)&&(r.stencilFunc(et,Zt,xn),Ie=et,re=Zt,fe=xn)},setOp:function(et,Zt,xn){(ae!==et||De!==Zt||He!==xn)&&(r.stencilOp(et,Zt,xn),ae=et,De=Zt,He=xn)},setLocked:function(et){z=et},setClear:function(et){ze!==et&&(r.clearStencil(et),ze=et)},reset:function(){z=!1,Pe=null,Ie=null,re=null,fe=null,ae=null,De=null,He=null,ze=null}}}let s=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,v=!1,x=null,m=null,_=null,y=null,S=null,E=null,T=null,U=new ke(0,0,0),B=0,A=!1,M=null,N=null,k=null,X=null,q=null,G=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,_e=0,W=r.getParameter(r.VERSION);W.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=_e>=1):W.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=_e>=2);let te=null,j={},Y=r.getParameter(r.SCISSOR_BOX),Me=r.getParameter(r.VIEWPORT),be=new _t().fromArray(Y),Ae=new _t().fromArray(Me);function Ge(z,Pe,Ie,re){let fe=new Uint8Array(4),ae=r.createTexture();r.bindTexture(z,ae),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<Ie;De++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(Pe,0,r.RGBA,1,1,re,0,r.RGBA,r.UNSIGNED_BYTE,fe):r.texImage2D(Pe+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,fe);return ae}let Q={};Q[r.TEXTURE_2D]=Ge(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=Ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=Ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=Ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(r.DEPTH_TEST),a.setFunc(Nr),xe(!1),ve(Af),oe(r.CULL_FACE),me(Ii);function oe(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function ee(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function ie(z,Pe){return u[z]!==Pe?(r.bindFramebuffer(z,Pe),u[z]=Pe,z===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=Pe),z===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=Pe),!0):!1}function ne(z,Pe){let Ie=d,re=!1;if(z){Ie=f.get(Pe),Ie===void 0&&(Ie=[],f.set(Pe,Ie));let fe=z.textures;if(Ie.length!==fe.length||Ie[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,De=fe.length;ae<De;ae++)Ie[ae]=r.COLOR_ATTACHMENT0+ae;Ie.length=fe.length,re=!0}}else Ie[0]!==r.BACK&&(Ie[0]=r.BACK,re=!0);re&&r.drawBuffers(Ie)}function pe(z){return p!==z?(r.useProgram(z),p=z,!0):!1}let Ue={[or]:r.FUNC_ADD,[kp]:r.FUNC_SUBTRACT,[Vp]:r.FUNC_REVERSE_SUBTRACT};Ue[Gp]=r.MIN,Ue[Hp]=r.MAX;let Ne={[Wp]:r.ZERO,[Xp]:r.ONE,[qp]:r.SRC_COLOR,[il]:r.SRC_ALPHA,[jp]:r.SRC_ALPHA_SATURATE,[$p]:r.DST_COLOR,[Zp]:r.DST_ALPHA,[Yp]:r.ONE_MINUS_SRC_COLOR,[rl]:r.ONE_MINUS_SRC_ALPHA,[Kp]:r.ONE_MINUS_DST_COLOR,[Jp]:r.ONE_MINUS_DST_ALPHA,[Qp]:r.CONSTANT_COLOR,[e0]:r.ONE_MINUS_CONSTANT_COLOR,[t0]:r.CONSTANT_ALPHA,[n0]:r.ONE_MINUS_CONSTANT_ALPHA};function me(z,Pe,Ie,re,fe,ae,De,He,ze,et){if(z===Ii){v===!0&&(ee(r.BLEND),v=!1);return}if(v===!1&&(oe(r.BLEND),v=!0),z!==zp){if(z!==x||et!==A){if((m!==or||S!==or)&&(r.blendEquation(r.FUNC_ADD),m=or,S=or),et)switch(z){case Ur:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fo:r.blendFunc(r.ONE,r.ONE);break;case Cf:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Rf:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:at("WebGLState: Invalid blending: ",z);break}else switch(z){case Ur:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Cf:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rf:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",z);break}_=null,y=null,E=null,T=null,U.set(0,0,0),B=0,x=z,A=et}return}fe=fe||Pe,ae=ae||Ie,De=De||re,(Pe!==m||fe!==S)&&(r.blendEquationSeparate(Ue[Pe],Ue[fe]),m=Pe,S=fe),(Ie!==_||re!==y||ae!==E||De!==T)&&(r.blendFuncSeparate(Ne[Ie],Ne[re],Ne[ae],Ne[De]),_=Ie,y=re,E=ae,T=De),(He.equals(U)===!1||ze!==B)&&(r.blendColor(He.r,He.g,He.b,ze),U.copy(He),B=ze),x=z,A=!1}function L(z,Pe){z.side===Ri?ee(r.CULL_FACE):oe(r.CULL_FACE);let Ie=z.side===Tn;Pe&&(Ie=!Ie),xe(Ie),z.blending===Ur&&z.transparent===!1?me(Ii):me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),s.setMask(z.colorWrite);let re=z.stencilWrite;o.setTest(re),re&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Te(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(r.SAMPLE_ALPHA_TO_COVERAGE):ee(r.SAMPLE_ALPHA_TO_COVERAGE)}function xe(z){M!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),M=z)}function ve(z){z!==Fp?(oe(r.CULL_FACE),z!==N&&(z===Af?r.cullFace(r.BACK):z===Bp?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ee(r.CULL_FACE),N=z}function Ee(z){z!==k&&($&&r.lineWidth(z),k=z)}function Te(z,Pe,Ie){z?(oe(r.POLYGON_OFFSET_FILL),(X!==Pe||q!==Ie)&&(r.polygonOffset(Pe,Ie),X=Pe,q=Ie)):ee(r.POLYGON_OFFSET_FILL)}function se(z){z?oe(r.SCISSOR_TEST):ee(r.SCISSOR_TEST)}function we(z){z===void 0&&(z=r.TEXTURE0+G-1),te!==z&&(r.activeTexture(z),te=z)}function ye(z,Pe,Ie){Ie===void 0&&(te===null?Ie=r.TEXTURE0+G-1:Ie=te);let re=j[Ie];re===void 0&&(re={type:void 0,texture:void 0},j[Ie]=re),(re.type!==z||re.texture!==Pe)&&(te!==Ie&&(r.activeTexture(Ie),te=Ie),r.bindTexture(z,Pe||Q[z]),re.type=z,re.texture=Pe)}function R(){let z=j[te];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function g(){try{r.compressedTexImage2D(...arguments)}catch(z){z("WebGLState:",z)}}function b(){try{r.compressedTexImage3D(...arguments)}catch(z){z("WebGLState:",z)}}function w(){try{r.texSubImage2D(...arguments)}catch(z){z("WebGLState:",z)}}function C(){try{r.texSubImage3D(...arguments)}catch(z){z("WebGLState:",z)}}function D(){try{r.compressedTexSubImage2D(...arguments)}catch(z){z("WebGLState:",z)}}function I(){try{r.compressedTexSubImage3D(...arguments)}catch(z){z("WebGLState:",z)}}function V(){try{r.texStorage2D(...arguments)}catch(z){z("WebGLState:",z)}}function J(){try{r.texStorage3D(...arguments)}catch(z){z("WebGLState:",z)}}function ce(){try{r.texImage2D(...arguments)}catch(z){z("WebGLState:",z)}}function F(){try{r.texImage3D(...arguments)}catch(z){z("WebGLState:",z)}}function H(z){be.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),be.copy(z))}function Se(z){Ae.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Ae.copy(z))}function he(z,Pe){let Ie=c.get(Pe);Ie===void 0&&(Ie=new WeakMap,c.set(Pe,Ie));let re=Ie.get(z);re===void 0&&(re=r.getUniformBlockIndex(Pe,z.name),Ie.set(z,re))}function Re(z,Pe){let re=c.get(Pe).get(z);l.get(Pe)!==re&&(r.uniformBlockBinding(Pe,re,z.__bindingPointIndex),l.set(Pe,re))}function Le(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),a.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),h={},te=null,j={},u={},f=new WeakMap,d=[],p=null,v=!1,x=null,m=null,_=null,y=null,S=null,E=null,T=null,U=new ke(0,0,0),B=0,A=!1,M=null,N=null,k=null,X=null,q=null,be.set(0,0,r.canvas.width,r.canvas.height),Ae.set(0,0,r.canvas.width,r.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:oe,disable:ee,bindFramebuffer:ie,drawBuffers:ne,useProgram:pe,setBlending:me,setMaterial:L,setFlipSided:xe,setCullFace:ve,setLineWidth:Ee,setPolygonOffset:Te,setScissorTest:se,activeTexture:we,bindTexture:ye,unbindTexture:R,compressedTexImage2D:g,compressedTexImage3D:b,texImage2D:ce,texImage3D:F,updateUBOMapping:he,uniformBlockBinding:Re,texStorage2D:V,texStorage3D:J,texSubImage2D:w,texSubImage3D:C,compressedTexSubImage2D:D,compressedTexSubImage3D:I,scissor:H,viewport:Se,reset:Le}}function yw(r,e,t,n,i,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,g){return d?new OffscreenCanvas(R,g):Oa("canvas")}function v(R,g,b){let w=1,C=ye(R);if((C.width>b||C.height>b)&&(w=b/Math.max(C.width,C.height)),w<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let D=Math.floor(w*C.width),I=Math.floor(w*C.height);u===void 0&&(u=p(D,I));let V=g?p(D,I):u;return V.width=D,V.height=I,V.getContext("2d").drawImage(R,0,0,D,I),Oe("WebGLRenderer: Texture has been resized from ("+C.width+"x"+C.height+") to ("+D+"x"+I+")."),V}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+C.width+"x"+C.height+")."),R;return R}function x(R){return R.generateMipmaps}function m(R){r.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?r.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(R,g,b,w,C=!1){if(R!==null){if(r[R]!==void 0)return r[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let D=g;if(g===r.RED&&(b===r.FLOAT&&(D=r.R32F),b===r.HALF_FLOAT&&(D=r.R16F),b===r.UNSIGNED_BYTE&&(D=r.R8)),g===r.RED_INTEGER&&(b===r.UNSIGNED_BYTE&&(D=r.R8UI),b===r.UNSIGNED_SHORT&&(D=r.R16UI),b===r.UNSIGNED_INT&&(D=r.R32UI),b===r.BYTE&&(D=r.R8I),b===r.SHORT&&(D=r.R16I),b===r.INT&&(D=r.R32I)),g===r.RG&&(b===r.FLOAT&&(D=r.RG32F),b===r.HALF_FLOAT&&(D=r.RG16F),b===r.UNSIGNED_BYTE&&(D=r.RG8)),g===r.RG_INTEGER&&(b===r.UNSIGNED_BYTE&&(D=r.RG8UI),b===r.UNSIGNED_SHORT&&(D=r.RG16UI),b===r.UNSIGNED_INT&&(D=r.RG32UI),b===r.BYTE&&(D=r.RG8I),b===r.SHORT&&(D=r.RG16I),b===r.INT&&(D=r.RG32I)),g===r.RGB_INTEGER&&(b===r.UNSIGNED_BYTE&&(D=r.RGB8UI),b===r.UNSIGNED_SHORT&&(D=r.RGB16UI),b===r.UNSIGNED_INT&&(D=r.RGB32UI),b===r.BYTE&&(D=r.RGB8I),b===r.SHORT&&(D=r.RGB16I),b===r.INT&&(D=r.RGB32I)),g===r.RGBA_INTEGER&&(b===r.UNSIGNED_BYTE&&(D=r.RGBA8UI),b===r.UNSIGNED_SHORT&&(D=r.RGBA16UI),b===r.UNSIGNED_INT&&(D=r.RGBA32UI),b===r.BYTE&&(D=r.RGBA8I),b===r.SHORT&&(D=r.RGBA16I),b===r.INT&&(D=r.RGBA32I)),g===r.RGB&&(b===r.UNSIGNED_INT_5_9_9_9_REV&&(D=r.RGB9_E5),b===r.UNSIGNED_INT_10F_11F_11F_REV&&(D=r.R11F_G11F_B10F)),g===r.RGBA){let I=C?Fa:vt.getTransfer(w);b===r.FLOAT&&(D=r.RGBA32F),b===r.HALF_FLOAT&&(D=r.RGBA16F),b===r.UNSIGNED_BYTE&&(D=I===Ct?r.SRGB8_ALPHA8:r.RGBA8),b===r.UNSIGNED_SHORT_4_4_4_4&&(D=r.RGBA4),b===r.UNSIGNED_SHORT_5_5_5_1&&(D=r.RGB5_A1)}return(D===r.R16F||D===r.R32F||D===r.RG16F||D===r.RG32F||D===r.RGBA16F||D===r.RGBA32F)&&e.get("EXT_color_buffer_float"),D}function S(R,g){let b;return R?g===null||g===Xi||g===Xs?b=r.DEPTH24_STENCIL8:g===Ln?b=r.DEPTH32F_STENCIL8:g===Ws&&(b=r.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Xi||g===Xs?b=r.DEPTH_COMPONENT24:g===Ln?b=r.DEPTH_COMPONENT32F:g===Ws&&(b=r.DEPTH_COMPONENT16),b}function E(R,g){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==un&&R.minFilter!==jt?Math.log2(Math.max(g.width,g.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?g.mipmaps.length:1}function T(R){let g=R.target;g.removeEventListener("dispose",T),B(g),g.isVideoTexture&&h.delete(g)}function U(R){let g=R.target;g.removeEventListener("dispose",U),M(g)}function B(R){let g=n.get(R);if(g.__webglInit===void 0)return;let b=R.source,w=f.get(b);if(w){let C=w[g.__cacheKey];C.usedTimes--,C.usedTimes===0&&A(R),Object.keys(w).length===0&&f.delete(b)}n.remove(R)}function A(R){let g=n.get(R);r.deleteTexture(g.__webglTexture);let b=R.source,w=f.get(b);delete w[g.__cacheKey],a.memory.textures--}function M(R){let g=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(g.__webglFramebuffer[w]))for(let C=0;C<g.__webglFramebuffer[w].length;C++)r.deleteFramebuffer(g.__webglFramebuffer[w][C]);else r.deleteFramebuffer(g.__webglFramebuffer[w]);g.__webglDepthbuffer&&r.deleteRenderbuffer(g.__webglDepthbuffer[w])}else{if(Array.isArray(g.__webglFramebuffer))for(let w=0;w<g.__webglFramebuffer.length;w++)r.deleteFramebuffer(g.__webglFramebuffer[w]);else r.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&r.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&r.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let w=0;w<g.__webglColorRenderbuffer.length;w++)g.__webglColorRenderbuffer[w]&&r.deleteRenderbuffer(g.__webglColorRenderbuffer[w]);g.__webglDepthRenderbuffer&&r.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let b=R.textures;for(let w=0,C=b.length;w<C;w++){let D=n.get(b[w]);D.__webglTexture&&(r.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(b[w])}n.remove(R)}let N=0;function k(){N=0}function X(){let R=N;return R>=i.maxTextures&&Oe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),N+=1,R}function q(R){let g=[];return g.push(R.wrapS),g.push(R.wrapT),g.push(R.wrapR||0),g.push(R.magFilter),g.push(R.minFilter),g.push(R.anisotropy),g.push(R.internalFormat),g.push(R.format),g.push(R.type),g.push(R.generateMipmaps),g.push(R.premultiplyAlpha),g.push(R.flipY),g.push(R.unpackAlignment),g.push(R.colorSpace),g.join()}function G(R,g){let b=n.get(R);if(R.isVideoTexture&&se(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&b.__version!==R.version){let w=R.image;if(w===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(b,R,g);return}}else R.isExternalTexture&&(b.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,b.__webglTexture,r.TEXTURE0+g)}function $(R,g){let b=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&b.__version!==R.version){Q(b,R,g);return}else R.isExternalTexture&&(b.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,b.__webglTexture,r.TEXTURE0+g)}function _e(R,g){let b=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&b.__version!==R.version){Q(b,R,g);return}t.bindTexture(r.TEXTURE_3D,b.__webglTexture,r.TEXTURE0+g)}function W(R,g){let b=n.get(R);if(R.version>0&&b.__version!==R.version){oe(b,R,g);return}t.bindTexture(r.TEXTURE_CUBE_MAP,b.__webglTexture,r.TEXTURE0+g)}let te={[La]:r.REPEAT,[Pn]:r.CLAMP_TO_EDGE,[Da]:r.MIRRORED_REPEAT},j={[un]:r.NEAREST,[If]:r.NEAREST_MIPMAP_NEAREST,[Hs]:r.NEAREST_MIPMAP_LINEAR,[jt]:r.LINEAR,[go]:r.LINEAR_MIPMAP_NEAREST,[Pi]:r.LINEAR_MIPMAP_LINEAR},Y={[M0]:r.NEVER,[C0]:r.ALWAYS,[S0]:r.LESS,[Of]:r.LEQUAL,[w0]:r.EQUAL,[E0]:r.GEQUAL,[T0]:r.GREATER,[A0]:r.NOTEQUAL};function Me(R,g){if(g.type===Ln&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===jt||g.magFilter===go||g.magFilter===Hs||g.magFilter===Pi||g.minFilter===jt||g.minFilter===go||g.minFilter===Hs||g.minFilter===Pi)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(R,r.TEXTURE_WRAP_S,te[g.wrapS]),r.texParameteri(R,r.TEXTURE_WRAP_T,te[g.wrapT]),(R===r.TEXTURE_3D||R===r.TEXTURE_2D_ARRAY)&&r.texParameteri(R,r.TEXTURE_WRAP_R,te[g.wrapR]),r.texParameteri(R,r.TEXTURE_MAG_FILTER,j[g.magFilter]),r.texParameteri(R,r.TEXTURE_MIN_FILTER,j[g.minFilter]),g.compareFunction&&(r.texParameteri(R,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(R,r.TEXTURE_COMPARE_FUNC,Y[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===un||g.minFilter!==Hs&&g.minFilter!==Pi||g.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let b=e.get("EXT_texture_filter_anisotropic");r.texParameterf(R,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function be(R,g){let b=!1;R.__webglInit===void 0&&(R.__webglInit=!0,g.addEventListener("dispose",T));let w=g.source,C=f.get(w);C===void 0&&(C={},f.set(w,C));let D=q(g);if(D!==R.__cacheKey){C[D]===void 0&&(C[D]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,b=!0),C[D].usedTimes++;let I=C[R.__cacheKey];I!==void 0&&(C[R.__cacheKey].usedTimes--,I.usedTimes===0&&A(g)),R.__cacheKey=D,R.__webglTexture=C[D].texture}return b}function Ae(R,g,b){return Math.floor(Math.floor(R/b)/g)}function Ge(R,g,b,w){let D=R.updateRanges;if(D.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,g.width,g.height,b,w,g.data);else{D.sort((F,H)=>F.start-H.start);let I=0;for(let F=1;F<D.length;F++){let H=D[I],Se=D[F],he=H.start+H.count,Re=Ae(Se.start,g.width,4),Le=Ae(H.start,g.width,4);Se.start<=he+1&&Re===Le&&Ae(Se.start+Se.count-1,g.width,4)===Re?H.count=Math.max(H.count,Se.start+Se.count-H.start):(++I,D[I]=Se)}D.length=I+1;let V=r.getParameter(r.UNPACK_ROW_LENGTH),J=r.getParameter(r.UNPACK_SKIP_PIXELS),ce=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,g.width);for(let F=0,H=D.length;F<H;F++){let Se=D[F],he=Math.floor(Se.start/4),Re=Math.ceil(Se.count/4),Le=he%g.width,z=Math.floor(he/g.width),Pe=Re,Ie=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,Le),r.pixelStorei(r.UNPACK_SKIP_ROWS,z),t.texSubImage2D(r.TEXTURE_2D,0,Le,z,Pe,Ie,b,w,g.data)}R.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,V),r.pixelStorei(r.UNPACK_SKIP_PIXELS,J),r.pixelStorei(r.UNPACK_SKIP_ROWS,ce)}}function Q(R,g,b){let w=r.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(w=r.TEXTURE_2D_ARRAY),g.isData3DTexture&&(w=r.TEXTURE_3D);let C=be(R,g),D=g.source;t.bindTexture(w,R.__webglTexture,r.TEXTURE0+b);let I=n.get(D);if(D.version!==I.__version||C===!0){t.activeTexture(r.TEXTURE0+b);let V=vt.getPrimaries(vt.workingColorSpace),J=g.colorSpace===qi?null:vt.getPrimaries(g.colorSpace),ce=g.colorSpace===qi||V===J?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,g.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let F=v(g.image,!1,i.maxTextureSize);F=we(g,F);let H=s.convert(g.format,g.colorSpace),Se=s.convert(g.type),he=y(g.internalFormat,H,Se,g.colorSpace,g.isVideoTexture);Me(w,g);let Re,Le=g.mipmaps,z=g.isVideoTexture!==!0,Pe=I.__version===void 0||C===!0,Ie=D.dataReady,re=E(g,F);if(g.isDepthTexture)he=S(g.format===qs,g.type),Pe&&(z?t.texStorage2D(r.TEXTURE_2D,1,he,F.width,F.height):t.texImage2D(r.TEXTURE_2D,0,he,F.width,F.height,0,H,Se,null));else if(g.isDataTexture)if(Le.length>0){z&&Pe&&t.texStorage2D(r.TEXTURE_2D,re,he,Le[0].width,Le[0].height);for(let fe=0,ae=Le.length;fe<ae;fe++)Re=Le[fe],z?Ie&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,Re.width,Re.height,H,Se,Re.data):t.texImage2D(r.TEXTURE_2D,fe,he,Re.width,Re.height,0,H,Se,Re.data);g.generateMipmaps=!1}else z?(Pe&&t.texStorage2D(r.TEXTURE_2D,re,he,F.width,F.height),Ie&&Ge(g,F,H,Se)):t.texImage2D(r.TEXTURE_2D,0,he,F.width,F.height,0,H,Se,F.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){z&&Pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,re,he,Le[0].width,Le[0].height,F.depth);for(let fe=0,ae=Le.length;fe<ae;fe++)if(Re=Le[fe],g.format!==wn)if(H!==null)if(z){if(Ie)if(g.layerUpdates.size>0){let De=Vf(Re.width,Re.height,g.format,g.type);for(let He of g.layerUpdates){let ze=Re.data.subarray(He*De/Re.data.BYTES_PER_ELEMENT,(He+1)*De/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,He,Re.width,Re.height,1,H,ze)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,F.depth,H,Re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,fe,he,Re.width,Re.height,F.depth,0,Re.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?Ie&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,fe,0,0,0,Re.width,Re.height,F.depth,H,Se,Re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,fe,he,Re.width,Re.height,F.depth,0,H,Se,Re.data)}else{z&&Pe&&t.texStorage2D(r.TEXTURE_2D,re,he,Le[0].width,Le[0].height);for(let fe=0,ae=Le.length;fe<ae;fe++)Re=Le[fe],g.format!==wn?H!==null?z?Ie&&t.compressedTexSubImage2D(r.TEXTURE_2D,fe,0,0,Re.width,Re.height,H,Re.data):t.compressedTexImage2D(r.TEXTURE_2D,fe,he,Re.width,Re.height,0,Re.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?Ie&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,Re.width,Re.height,H,Se,Re.data):t.texImage2D(r.TEXTURE_2D,fe,he,Re.width,Re.height,0,H,Se,Re.data)}else if(g.isDataArrayTexture)if(z){if(Pe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,re,he,F.width,F.height,F.depth),Ie)if(g.layerUpdates.size>0){let fe=Vf(F.width,F.height,g.format,g.type);for(let ae of g.layerUpdates){let De=F.data.subarray(ae*fe/F.data.BYTES_PER_ELEMENT,(ae+1)*fe/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,F.width,F.height,1,H,Se,De)}g.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,H,Se,F.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,he,F.width,F.height,F.depth,0,H,Se,F.data);else if(g.isData3DTexture)z?(Pe&&t.texStorage3D(r.TEXTURE_3D,re,he,F.width,F.height,F.depth),Ie&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,H,Se,F.data)):t.texImage3D(r.TEXTURE_3D,0,he,F.width,F.height,F.depth,0,H,Se,F.data);else if(g.isFramebufferTexture){if(Pe)if(z)t.texStorage2D(r.TEXTURE_2D,re,he,F.width,F.height);else{let fe=F.width,ae=F.height;for(let De=0;De<re;De++)t.texImage2D(r.TEXTURE_2D,De,he,fe,ae,0,H,Se,null),fe>>=1,ae>>=1}}else if(Le.length>0){if(z&&Pe){let fe=ye(Le[0]);t.texStorage2D(r.TEXTURE_2D,re,he,fe.width,fe.height)}for(let fe=0,ae=Le.length;fe<ae;fe++)Re=Le[fe],z?Ie&&t.texSubImage2D(r.TEXTURE_2D,fe,0,0,H,Se,Re):t.texImage2D(r.TEXTURE_2D,fe,he,H,Se,Re);g.generateMipmaps=!1}else if(z){if(Pe){let fe=ye(F);t.texStorage2D(r.TEXTURE_2D,re,he,fe.width,fe.height)}Ie&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,H,Se,F)}else t.texImage2D(r.TEXTURE_2D,0,he,H,Se,F);x(g)&&m(w),I.__version=D.version,g.onUpdate&&g.onUpdate(g)}R.__version=g.version}function oe(R,g,b){if(g.image.length!==6)return;let w=be(R,g),C=g.source;t.bindTexture(r.TEXTURE_CUBE_MAP,R.__webglTexture,r.TEXTURE0+b);let D=n.get(C);if(C.version!==D.__version||w===!0){t.activeTexture(r.TEXTURE0+b);let I=vt.getPrimaries(vt.workingColorSpace),V=g.colorSpace===qi?null:vt.getPrimaries(g.colorSpace),J=g.colorSpace===qi||I===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,g.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,g.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=g.isCompressedTexture||g.image[0].isCompressedTexture,F=g.image[0]&&g.image[0].isDataTexture,H=[];for(let ae=0;ae<6;ae++)!ce&&!F?H[ae]=v(g.image[ae],!0,i.maxCubemapSize):H[ae]=F?g.image[ae].image:g.image[ae],H[ae]=we(g,H[ae]);let Se=H[0],he=s.convert(g.format,g.colorSpace),Re=s.convert(g.type),Le=y(g.internalFormat,he,Re,g.colorSpace),z=g.isVideoTexture!==!0,Pe=D.__version===void 0||w===!0,Ie=C.dataReady,re=E(g,Se);Me(r.TEXTURE_CUBE_MAP,g);let fe;if(ce){z&&Pe&&t.texStorage2D(r.TEXTURE_CUBE_MAP,re,Le,Se.width,Se.height);for(let ae=0;ae<6;ae++){fe=H[ae].mipmaps;for(let De=0;De<fe.length;De++){let He=fe[De];g.format!==wn?he!==null?z?Ie&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,He.width,He.height,he,He.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Le,He.width,He.height,0,He.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,He.width,He.height,he,Re,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Le,He.width,He.height,0,he,Re,He.data)}}}else{if(fe=g.mipmaps,z&&Pe){fe.length>0&&re++;let ae=ye(H[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,re,Le,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(F){z?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,H[ae].width,H[ae].height,he,Re,H[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Le,H[ae].width,H[ae].height,0,he,Re,H[ae].data);for(let De=0;De<fe.length;De++){let ze=fe[De].image[ae].image;z?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,ze.width,ze.height,he,Re,ze.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Le,ze.width,ze.height,0,he,Re,ze.data)}}else{z?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,he,Re,H[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Le,he,Re,H[ae]);for(let De=0;De<fe.length;De++){let He=fe[De];z?Ie&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,he,Re,He.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Le,he,Re,He.image[ae])}}}x(g)&&m(r.TEXTURE_CUBE_MAP),D.__version=C.version,g.onUpdate&&g.onUpdate(g)}R.__version=g.version}function ee(R,g,b,w,C,D){let I=s.convert(b.format,b.colorSpace),V=s.convert(b.type),J=y(b.internalFormat,I,V,b.colorSpace),ce=n.get(g),F=n.get(b);if(F.__renderTarget=g,!ce.__hasExternalTextures){let H=Math.max(1,g.width>>D),Se=Math.max(1,g.height>>D);C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY?t.texImage3D(C,D,J,H,Se,g.depth,0,I,V,null):t.texImage2D(C,D,J,H,Se,0,I,V,null)}t.bindFramebuffer(r.FRAMEBUFFER,R),Te(g)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,w,C,F.__webglTexture,0,Ee(g)):(C===r.TEXTURE_2D||C>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&C<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,w,C,F.__webglTexture,D),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ie(R,g,b){if(r.bindRenderbuffer(r.RENDERBUFFER,R),g.depthBuffer){let w=g.depthTexture,C=w&&w.isDepthTexture?w.type:null,D=S(g.stencilBuffer,C),I=g.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,V=Ee(g);Te(g)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V,D,g.width,g.height):b?r.renderbufferStorageMultisample(r.RENDERBUFFER,V,D,g.width,g.height):r.renderbufferStorage(r.RENDERBUFFER,D,g.width,g.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,I,r.RENDERBUFFER,R)}else{let w=g.textures;for(let C=0;C<w.length;C++){let D=w[C],I=s.convert(D.format,D.colorSpace),V=s.convert(D.type),J=y(D.internalFormat,I,V,D.colorSpace),ce=Ee(g);b&&Te(g)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ce,J,g.width,g.height):Te(g)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ce,J,g.width,g.height):r.renderbufferStorage(r.RENDERBUFFER,J,g.width,g.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ne(R,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,R),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=n.get(g.depthTexture);w.__renderTarget=g,(!w.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),G(g.depthTexture,0);let C=w.__webglTexture,D=Ee(g);if(g.depthTexture.format===As)Te(g)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,C,0);else if(g.depthTexture.format===qs)Te(g)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0,D):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,C,0);else throw new Error("Unknown depthTexture format")}function pe(R){let g=n.get(R),b=R.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==R.depthTexture){let w=R.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),w){let C=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,w.removeEventListener("dispose",C)};w.addEventListener("dispose",C),g.__depthDisposeCallback=C}g.__boundDepthTexture=w}if(R.depthTexture&&!g.__autoAllocateDepthBuffer){if(b)throw new Error("target.depthTexture not supported in Cube render targets");let w=R.texture.mipmaps;w&&w.length>0?ne(g.__webglFramebuffer[0],R):ne(g.__webglFramebuffer,R)}else if(b){g.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer[w]),g.__webglDepthbuffer[w]===void 0)g.__webglDepthbuffer[w]=r.createRenderbuffer(),ie(g.__webglDepthbuffer[w],R,!1);else{let C=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=g.__webglDepthbuffer[w];r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,D)}}else{let w=R.texture.mipmaps;if(w&&w.length>0?t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=r.createRenderbuffer(),ie(g.__webglDepthbuffer,R,!1);else{let C=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=g.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,D),r.framebufferRenderbuffer(r.FRAMEBUFFER,C,r.RENDERBUFFER,D)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ue(R,g,b){let w=n.get(R);g!==void 0&&ee(w.__webglFramebuffer,R,R.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),b!==void 0&&pe(R)}function Ne(R){let g=R.texture,b=n.get(R),w=n.get(g);R.addEventListener("dispose",U);let C=R.textures,D=R.isWebGLCubeRenderTarget===!0,I=C.length>1;if(I||(w.__webglTexture===void 0&&(w.__webglTexture=r.createTexture()),w.__version=g.version,a.memory.textures++),D){b.__webglFramebuffer=[];for(let V=0;V<6;V++)if(g.mipmaps&&g.mipmaps.length>0){b.__webglFramebuffer[V]=[];for(let J=0;J<g.mipmaps.length;J++)b.__webglFramebuffer[V][J]=r.createFramebuffer()}else b.__webglFramebuffer[V]=r.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){b.__webglFramebuffer=[];for(let V=0;V<g.mipmaps.length;V++)b.__webglFramebuffer[V]=r.createFramebuffer()}else b.__webglFramebuffer=r.createFramebuffer();if(I)for(let V=0,J=C.length;V<J;V++){let ce=n.get(C[V]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),a.memory.textures++)}if(R.samples>0&&Te(R)===!1){b.__webglMultisampledFramebuffer=r.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let V=0;V<C.length;V++){let J=C[V];b.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,b.__webglColorRenderbuffer[V]);let ce=s.convert(J.format,J.colorSpace),F=s.convert(J.type),H=y(J.internalFormat,ce,F,J.colorSpace,R.isXRRenderTarget===!0),Se=Ee(R);r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,H,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,b.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),R.depthBuffer&&(b.__webglDepthRenderbuffer=r.createRenderbuffer(),ie(b.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(D){t.bindTexture(r.TEXTURE_CUBE_MAP,w.__webglTexture),Me(r.TEXTURE_CUBE_MAP,g);for(let V=0;V<6;V++)if(g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)ee(b.__webglFramebuffer[V][J],R,g,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,J);else ee(b.__webglFramebuffer[V],R,g,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);x(g)&&m(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(I){for(let V=0,J=C.length;V<J;V++){let ce=C[V],F=n.get(ce),H=r.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(H=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(H,F.__webglTexture),Me(H,ce),ee(b.__webglFramebuffer,R,ce,r.COLOR_ATTACHMENT0+V,H,0),x(ce)&&m(H)}t.unbindTexture()}else{let V=r.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(V,w.__webglTexture),Me(V,g),g.mipmaps&&g.mipmaps.length>0)for(let J=0;J<g.mipmaps.length;J++)ee(b.__webglFramebuffer[J],R,g,r.COLOR_ATTACHMENT0,V,J);else ee(b.__webglFramebuffer,R,g,r.COLOR_ATTACHMENT0,V,0);x(g)&&m(V),t.unbindTexture()}R.depthBuffer&&pe(R)}function me(R){let g=R.textures;for(let b=0,w=g.length;b<w;b++){let C=g[b];if(x(C)){let D=_(R),I=n.get(C).__webglTexture;t.bindTexture(D,I),m(D),t.unbindTexture()}}}let L=[],xe=[];function ve(R){if(R.samples>0){if(Te(R)===!1){let g=R.textures,b=R.width,w=R.height,C=r.COLOR_BUFFER_BIT,D=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,I=n.get(R),V=g.length>1;if(V)for(let ce=0;ce<g.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,I.__webglMultisampledFramebuffer);let J=R.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,I.__webglFramebuffer);for(let ce=0;ce<g.length;ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(C|=r.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(C|=r.STENCIL_BUFFER_BIT)),V){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,I.__webglColorRenderbuffer[ce]);let F=n.get(g[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,b,w,0,0,b,w,C,r.NEAREST),l===!0&&(L.length=0,xe.length=0,L.push(r.COLOR_ATTACHMENT0+ce),R.depthBuffer&&R.resolveDepthBuffer===!1&&(L.push(D),xe.push(D),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,xe)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,L))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let ce=0;ce<g.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,I.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,I.__webglColorRenderbuffer[ce]);let F=n.get(g[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,I.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,I.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let g=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[g])}}}function Ee(R){return Math.min(i.maxSamples,R.samples)}function Te(R){let g=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function se(R){let g=a.render.frame;h.get(R)!==g&&(h.set(R,g),R.update())}function we(R,g){let b=R.colorSpace,w=R.format,C=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||b!==Fr&&b!==qi&&(vt.getTransfer(b)===Ct?(w!==wn||C!==oi)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",b)),g}function ye(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=k,this.setTexture2D=G,this.setTexture2DArray=$,this.setTexture3D=_e,this.setTextureCube=W,this.rebindTextures=Ue,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Te}function rv(r,e){function t(n,i=qi){let s,a=vt.getTransfer(i);if(n===oi)return r.UNSIGNED_BYTE;if(n===Ac)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Df)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Uf)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Pf)return r.BYTE;if(n===Lf)return r.SHORT;if(n===Ws)return r.UNSIGNED_SHORT;if(n===Tc)return r.INT;if(n===Xi)return r.UNSIGNED_INT;if(n===Ln)return r.FLOAT;if(n===Yr)return r.HALF_FLOAT;if(n===Nf)return r.ALPHA;if(n===Ff)return r.RGB;if(n===wn)return r.RGBA;if(n===As)return r.DEPTH_COMPONENT;if(n===qs)return r.DEPTH_STENCIL;if(n===Cc)return r.RED;if(n===vo)return r.RED_INTEGER;if(n===Rc)return r.RG;if(n===Ic)return r.RG_INTEGER;if(n===Pc)return r.RGBA_INTEGER;if(n===yo||n===_o||n===bo||n===Mo)if(a===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Dc||n===Uc||n===Nc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fc||n===Bc||n===Oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Fc||n===Bc)return a===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Oc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zc||n===kc||n===Vc||n===Gc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===Jc||n===$c||n===Kc||n===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eh||n===th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Qc)return a===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===rh||n===sh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===nh)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===rh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}var _w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:_w,fragmentShader:bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new fr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},K0=class extends Kn{constructor(e,t){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",x=new $0,m={},_=t.getContextAttributes(),y=null,S=null,E=[],T=[],U=new Ce,B=null,A=new rn;A.viewport=new _t;let M=new rn;M.viewport=new _t;let N=[A,M],k=new fc,X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=E[Q];return oe===void 0&&(oe=new Us,E[Q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=E[Q];return oe===void 0&&(oe=new Us,E[Q]=oe),oe.getGripSpace()},this.getHand=function(Q){let oe=E[Q];return oe===void 0&&(oe=new Us,E[Q]=oe),oe.getHandSpace()};function G(Q){let oe=T.indexOf(Q.inputSource);if(oe===-1)return;let ee=E[oe];ee!==void 0&&(ee.update(Q.inputSource,Q.frame,c||a),ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",$),i.removeEventListener("inputsourceschange",_e);for(let Q=0;Q<E.length;Q++){let oe=T[Q];oe!==null&&(T[Q]=null,E[Q].disconnect(oe))}X=null,q=null,x.reset();for(let Q in m)delete m[Q];e.setRenderTarget(y),d=null,f=null,u=null,i=null,S=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(B),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",$),i.addEventListener("inputsourceschange",_e),_.xrCompatible!==!0&&await t.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(U),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ie=null,ne=null;_.depth&&(ne=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?qs:As,ie=_.stencil?Xs:Xi);let pe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(pe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jn(f.textureWidth,f.textureHeight,{format:wn,type:oi,depthTexture:new qa(f.textureWidth,f.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new jn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function _e(Q){for(let oe=0;oe<Q.removed.length;oe++){let ee=Q.removed[oe],ie=T.indexOf(ee);ie>=0&&(T[ie]=null,E[ie].disconnect(ee))}for(let oe=0;oe<Q.added.length;oe++){let ee=Q.added[oe],ie=T.indexOf(ee);if(ie===-1){for(let pe=0;pe<E.length;pe++)if(pe>=T.length){T.push(ee),ie=pe;break}else if(T[pe]===null){T[pe]=ee,ie=pe;break}if(ie===-1)break}let ne=E[ie];ne&&ne.connect(ee)}}let W=new O,te=new O;function j(Q,oe,ee){W.setFromMatrixPosition(oe.matrixWorld),te.setFromMatrixPosition(ee.matrixWorld);let ie=W.distanceTo(te),ne=oe.projectionMatrix.elements,pe=ee.projectionMatrix.elements,Ue=ne[14]/(ne[10]-1),Ne=ne[14]/(ne[10]+1),me=(ne[9]+1)/ne[5],L=(ne[9]-1)/ne[5],xe=(ne[8]-1)/ne[0],ve=(pe[8]+1)/pe[0],Ee=Ue*xe,Te=Ue*ve,se=ie/(-xe+ve),we=se*-xe;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(we),Q.translateZ(se),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ne[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let ye=Ue+se,R=Ne+se,g=Ee-we,b=Te+(ie-we),w=me*Ne/R*ye,C=L*Ne/R*ye;Q.projectionMatrix.makePerspective(g,b,w,C,ye,R),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Y(Q,oe){oe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let oe=Q.near,ee=Q.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(ee=x.depthFar)),k.near=M.near=A.near=oe,k.far=M.far=A.far=ee,(X!==k.near||q!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),X=k.near,q=k.far),k.layers.mask=Q.layers.mask|6,A.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let ie=Q.parent,ne=k.cameras;Y(k,ie);for(let pe=0;pe<ne.length;pe++)Y(ne[pe],ie);ne.length===2?j(k,A,M):k.projectionMatrix.copy(A.projectionMatrix),Me(Q,k,ie)};function Me(Q,oe,ee){ee===null?Q.matrix.copy(oe.matrixWorld):(Q.matrix.copy(ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Rs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(Q){return m[Q]};let be=null;function Ae(Q,oe){if(h=oe.getViewerPose(c||a),p=oe,h!==null){let ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let ie=!1;ee.length!==k.cameras.length&&(k.cameras.length=0,ie=!0);for(let Ne=0;Ne<ee.length;Ne++){let me=ee[Ne],L=null;if(d!==null)L=d.getViewport(me);else{let ve=u.getViewSubImage(f,me);L=ve.viewport,Ne===0&&(e.setRenderTargetTextures(S,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(S))}let xe=N[Ne];xe===void 0&&(xe=new rn,xe.layers.enable(Ne),xe.viewport=new _t,N[Ne]=xe),xe.matrix.fromArray(me.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(me.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(L.x,L.y,L.width,L.height),Ne===0&&(k.matrix.copy(xe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),ie===!0&&k.cameras.push(xe)}let ne=i.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Ne=u.getDepthInformation(ee[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(Ne,i.renderState)}if(ne&&ne.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ne=0;Ne<ee.length;Ne++){let me=ee[Ne].camera;if(me){let L=m[me];L||(L=new Ya,m[me]=L);let xe=u.getCameraImage(me);L.sourceTexture=xe}}}}for(let ee=0;ee<E.length;ee++){let ie=T[ee],ne=E[ee];ie!==null&&ne!==void 0&&ne.update(ie,oe,c||a)}be&&be(Q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let Ge=new Q1;Ge.setAnimationLoop(Ae),this.setAnimationLoop=function(Q){be=Q},this.dispose=function(){}}},Js=new Gn,Mw=new ot;function Sw(r,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,L0(r)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function i(x,m,_,y,S){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(x,m):m.isMeshToonMaterial?(s(x,m),u(x,m)):m.isMeshPhongMaterial?(s(x,m),h(x,m)):m.isMeshStandardMaterial?(s(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,S)):m.isMeshMatcapMaterial?(s(x,m),p(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),v(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,y):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Tn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Tn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,S=_.envMapRotation;y&&(x.envMap.value=y,Js.copy(S),Js.x*=-1,Js.y*=-1,Js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),x.envMapRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(Js)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,y){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=y*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let _=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ww(r,e,t,n){let i={},s={},a=[],o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let S=y.program;n.uniformBlockBinding(_,S)}function c(_,y){let S=i[_.id];S===void 0&&(p(_),S=h(_),i[_.id]=S,_.addEventListener("dispose",x));let E=y.program;n.updateUBOMapping(_,E);let T=e.render.frame;s[_.id]!==T&&(f(_),s[_.id]=T)}function h(_){let y=u();_.__bindingPointIndex=y;let S=r.createBuffer(),E=_.__size,T=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,E,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,y,S),S}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=i[_.id],S=_.uniforms,E=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,y);for(let T=0,U=S.length;T<U;T++){let B=Array.isArray(S[T])?S[T]:[S[T]];for(let A=0,M=B.length;A<M;A++){let N=B[A];if(d(N,T,A,E)===!0){let k=N.__offset,X=Array.isArray(N.value)?N.value:[N.value],q=0;for(let G=0;G<X.length;G++){let $=X[G],_e=v($);typeof $=="number"||typeof $=="boolean"?(N.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,k+q,N.__data)):$.isMatrix3?(N.__data[0]=$.elements[0],N.__data[1]=$.elements[1],N.__data[2]=$.elements[2],N.__data[3]=0,N.__data[4]=$.elements[3],N.__data[5]=$.elements[4],N.__data[6]=$.elements[5],N.__data[7]=0,N.__data[8]=$.elements[6],N.__data[9]=$.elements[7],N.__data[10]=$.elements[8],N.__data[11]=0):($.toArray(N.__data,q),q+=_e.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,k,N.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function d(_,y,S,E){let T=_.value,U=y+"_"+S;if(E[U]===void 0)return typeof T=="number"||typeof T=="boolean"?E[U]=T:E[U]=T.clone(),!0;{let B=E[U];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return E[U]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function p(_){let y=_.uniforms,S=0,E=16;for(let U=0,B=y.length;U<B;U++){let A=Array.isArray(y[U])?y[U]:[y[U]];for(let M=0,N=A.length;M<N;M++){let k=A[M],X=Array.isArray(k.value)?k.value:[k.value];for(let q=0,G=X.length;q<G;q++){let $=X[q],_e=v($),W=S%E,te=W%_e.boundary,j=W+te;S+=te,j!==0&&E-j<_e.storage&&(S+=E-j),k.__data=new Float32Array(_e.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=S,S+=_e.storage}}}let T=S%E;return T>0&&(S+=E-T),_.__size=S,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):Oe("WebGLRenderer: Unsupported uniform value type.",_),y}function x(_){let y=_.target;y.removeEventListener("dispose",x);let S=a.indexOf(y.__bindingPointIndex);a.splice(S,1),r.deleteBuffer(i[y.id]),delete i[y.id],delete s[y.id]}function m(){for(let _ in i)r.deleteBuffer(i[_]);a=[],i={},s={}}return{bind:l,update:c,dispose:m}}var Tw=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),mr=null;function Aw(){return mr===null&&(mr=new Vn(Tw,32,32,Rc,Yr),mr.minFilter=jt,mr.magFilter=jt,mr.wrapS=Pn,mr.wrapT=Pn,mr.generateMipmaps=!1,mr.needsUpdate=!0),mr}var j0=class{constructor(e={}){let{canvas:t=I0(),context:n=null,depth:i=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Set([Pc,Ic,vo]),v=new Set([oi,Xi,Ws,Xs,Ac,Ec]),x=new Uint32Array(4),m=new Int32Array(4),_=null,y=null,S=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1;this._outputColorSpace=gn;let B=0,A=0,M=null,N=-1,k=null,X=new _t,q=new _t,G=null,$=new ke(0),_e=0,W=t.width,te=t.height,j=1,Y=null,Me=null,be=new _t(0,0,W,te),Ae=new _t(0,0,W,te),Ge=!1,Q=new hr,oe=!1,ee=!1,ie=new ot,ne=new O,pe=new _t,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function me(){return M===null?j:1}let L=n;function xe(P,Z){return t.getContext(P,Z)}try{let P={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"181"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",De,!1),L===null){let Z="webgl2";if(L=xe(Z,P),L===null)throw xe(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw P("WebGLRenderer: "+P.message),P}let ve,Ee,Te,se,we,ye,R,g,b,w,C,D,I,V,J,ce,F,H,Se,he,Re,Le,z,Pe;function Ie(){ve=new HM(L),ve.init(),Le=new rv(L,ve),Ee=new UM(L,ve,e,Le),Te=new vw(L,ve),Ee.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),se=new qM(L),we=new sw,ye=new yw(L,ve,Te,we,Ee,Le,se),R=new FM(T),g=new GM(T),b=new $3(L),z=new LM(L,b),w=new WM(L,b,se,z),C=new ZM(L,w,b,se),Se=new YM(L,Ee,ye),ce=new NM(we),D=new rw(T,R,g,ve,Ee,z,ce),I=new Sw(T,we),V=new ow,J=new dw(ve),H=new PM(T,R,g,Te,C,d,l),F=new xw(T,C,Ee),Pe=new ww(L,se,Ee,Te),he=new DM(L,ve,se),Re=new XM(L,ve,se),se.programs=D.programs,T.capabilities=Ee,T.extensions=ve,T.properties=we,T.renderLists=V,T.shadowMap=F,T.state=Te,T.info=se}Ie();let re=new K0(T,L);this.xr=re,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(P){P!==void 0&&(j=P,this.setSize(W,te,!1))},this.getSize=function(P){return P.set(W,te)},this.setSize=function(P,Z,de=!0){if(re.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,te=Z,t.width=Math.floor(P*j),t.height=Math.floor(Z*j),de===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(W*j,te*j).floor()},this.setDrawingBufferSize=function(P,Z,de){W=P,te=Z,j=de,t.width=Math.floor(P*de),t.height=Math.floor(Z*de),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(X)},this.getViewport=function(P){return P.copy(be)},this.setViewport=function(P,Z,de,ge){P.isVector4?be.set(P.x,P.y,P.z,P.w):be.set(P,Z,de,ge),Te.viewport(X.copy(be).multiplyScalar(j).round())},this.getScissor=function(P){return P.copy(Ae)},this.setScissor=function(P,Z,de,ge){P.isVector4?Ae.set(P.x,P.y,P.z,P.w):Ae.set(P,Z,de,ge),Te.scissor(q.copy(Ae).multiplyScalar(j).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(P){Te.setScissorTest(Ge=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){Me=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,de=!0){let ge=0;if(P){let K=!1;if(M!==null){let Fe=M.texture.format;K=p.has(Fe)}if(K){let Fe=M.texture.type,qe=v.has(Fe),Ke=H.getClearColor(),Je=H.getClearAlpha(),rt=Ke.r,ct=Ke.g,tt=Ke.b;qe?(x[0]=rt,x[1]=ct,x[2]=tt,x[3]=Je,L.clearBufferuiv(L.COLOR,0,x)):(m[0]=rt,m[1]=ct,m[2]=tt,m[3]=Je,L.clearBufferiv(L.COLOR,0,m))}else ge|=L.COLOR_BUFFER_BIT}Z&&(ge|=L.DEPTH_BUFFER_BIT),de&&(ge|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",De,!1),H.dispose(),V.dispose(),J.dispose(),we.dispose(),R.dispose(),g.dispose(),C.dispose(),z.dispose(),Pe.dispose(),D.dispose(),re.dispose(),re.removeEventListener("sessionstart",Mm),re.removeEventListener("sessionend",Sm),as.stop()};function fe(P){P.preventDefault(),za("WebGLRenderer: Context Lost."),U=!0}function ae(){za("WebGLRenderer: Context Restored."),U=!1;let P=se.autoReset,Z=F.enabled,de=F.autoUpdate,ge=F.needsUpdate,K=F.type;Ie(),se.autoReset=P,F.enabled=Z,F.autoUpdate=de,F.needsUpdate=ge,F.type=K}function De(P){at("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function He(P){let Z=P.target;Z.removeEventListener("dispose",He),ze(Z)}function ze(P){et(P),we.remove(P)}function et(P){let Z=we.get(P).programs;Z!==void 0&&(Z.forEach(function(de){D.releaseProgram(de)}),P.isShaderMaterial&&D.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,de,ge,K,Fe){Z===null&&(Z=Ue);let qe=K.isMesh&&K.matrixWorld.determinant()<0,Ke=Kv(P,Z,de,ge,K);Te.setMaterial(ge,qe);let Je=de.index,rt=1;if(ge.wireframe===!0){if(Je=w.getWireframeAttribute(de),Je===void 0)return;rt=2}let ct=de.drawRange,tt=de.attributes.position,xt=ct.start*rt,Lt=(ct.start+ct.count)*rt;Fe!==null&&(xt=Math.max(xt,Fe.start*rt),Lt=Math.min(Lt,(Fe.start+Fe.count)*rt)),Je!==null?(xt=Math.max(xt,0),Lt=Math.min(Lt,Je.count)):tt!=null&&(xt=Math.max(xt,0),Lt=Math.min(Lt,tt.count));let Jt=Lt-xt;if(Jt<0||Jt===1/0)return;z.setup(K,ge,Ke,de,Je);let $t,Ft=he;if(Je!==null&&($t=b.get(Je),Ft=Re,Ft.setIndex($t)),K.isMesh)ge.wireframe===!0?(Te.setLineWidth(ge.wireframeLinewidth*me()),Ft.setMode(L.LINES)):Ft.setMode(L.TRIANGLES);else if(K.isLine){let nt=ge.linewidth;nt===void 0&&(nt=1),Te.setLineWidth(nt*me()),K.isLineSegments?Ft.setMode(L.LINES):K.isLineLoop?Ft.setMode(L.LINE_LOOP):Ft.setMode(L.LINE_STRIP)}else K.isPoints?Ft.setMode(L.POINTS):K.isSprite&&Ft.setMode(L.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Cs("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))Ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let nt=K._multiDrawStarts,Wt=K._multiDrawCounts,wt=K._multiDrawCount,qn=Je?b.get(Je).bytesPerElement:1,ra=we.get(ge).currentProgram.getUniforms();for(let Yn=0;Yn<wt;Yn++)ra.setValue(L,"_gl_DrawID",Yn),Ft.render(nt[Yn]/qn,Wt[Yn])}else if(K.isInstancedMesh)Ft.renderInstances(xt,Jt,K.count);else if(de.isInstancedBufferGeometry){let nt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Wt=Math.min(de.instanceCount,nt);Ft.renderInstances(xt,Jt,Wt)}else Ft.render(xt,Jt)};function Zt(P,Z,de){P.transparent===!0&&P.side===Ri&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,vh(P,Z,de),P.side=Oi,P.needsUpdate=!0,vh(P,Z,de),P.side=Ri):vh(P,Z,de)}this.compile=function(P,Z,de=null){de===null&&(de=P),y=J.get(de),y.init(Z),E.push(y),de.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),P!==de&&P.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();let ge=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Fe=K.material;if(Fe)if(Array.isArray(Fe))for(let qe=0;qe<Fe.length;qe++){let Ke=Fe[qe];Zt(Ke,de,K),ge.add(Ke)}else Zt(Fe,de,K),ge.add(Fe)}),y=E.pop(),ge},this.compileAsync=function(P,Z,de=null){let ge=this.compile(P,Z,de);return new Promise(K=>{function Fe(){if(ge.forEach(function(qe){we.get(qe).currentProgram.isReady()&&ge.delete(qe)}),ge.size===0){K(P);return}setTimeout(Fe,10)}ve.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let xn=null;function xh(P){xn&&xn(P)}function Mm(){as.stop()}function Sm(){as.start()}let as=new Q1;as.setAnimationLoop(xh),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(P){xn=P,re.setAnimationLoop(P),P===null?as.stop():as.start()},re.addEventListener("sessionstart",Mm),re.addEventListener("sessionend",Sm),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(Z),Z=re.getCamera()),P.isScene===!0&&P.onBeforeRender(T,P,Z,M),y=J.get(P,E.length),y.init(Z),E.push(y),ie.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Q.setFromProjectionMatrix(ie,kn,Z.reversedDepth),ee=this.localClippingEnabled,oe=ce.init(this.clippingPlanes,ee),_=V.get(P,S.length),_.init(),S.push(_),re.enabled===!0&&re.isPresenting===!0){let Fe=T.xr.getDepthSensingMesh();Fe!==null&&dd(Fe,Z,-1/0,T.sortObjects)}dd(P,Z,0,T.sortObjects),_.finish(),T.sortObjects===!0&&_.sort(Y,Me),Ne=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ne&&H.addToRenderList(_,P),this.info.render.frame++,oe===!0&&ce.beginShadows();let de=y.state.shadowsArray;F.render(de,P,Z),oe===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=_.opaque,K=_.transmissive;if(y.setupLights(),Z.isArrayCamera){let Fe=Z.cameras;if(K.length>0)for(let qe=0,Ke=Fe.length;qe<Ke;qe++){let Je=Fe[qe];Tm(ge,K,P,Je)}Ne&&H.render(P);for(let qe=0,Ke=Fe.length;qe<Ke;qe++){let Je=Fe[qe];wm(_,P,Je,Je.viewport)}}else K.length>0&&Tm(ge,K,P,Z),Ne&&H.render(P),wm(_,P,Z);M!==null&&A===0&&(ye.updateMultisampleRenderTarget(M),ye.updateRenderTargetMipmap(M)),P.isScene===!0&&P.onAfterRender(T,P,Z),z.resetDefaultState(),N=-1,k=null,E.pop(),E.length>0?(y=E[E.length-1],oe===!0&&ce.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function dd(P,Z,de,ge){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)de=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)y.pushLight(P),P.castShadow&&y.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Q.intersectsSprite(P)){ge&&pe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);let qe=C.update(P),Ke=P.material;Ke.visible&&_.push(P,qe,Ke,de,pe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Q.intersectsObject(P))){let qe=C.update(P),Ke=P.material;if(ge&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),pe.copy(P.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),pe.copy(qe.boundingSphere.center)),pe.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Ke)){let Je=qe.groups;for(let rt=0,ct=Je.length;rt<ct;rt++){let tt=Je[rt],xt=Ke[tt.materialIndex];xt&&xt.visible&&_.push(P,qe,xt,de,pe.z,tt)}}else Ke.visible&&_.push(P,qe,Ke,de,pe.z,null)}}let Fe=P.children;for(let qe=0,Ke=Fe.length;qe<Ke;qe++)dd(Fe[qe],Z,de,ge)}function wm(P,Z,de,ge){let{opaque:K,transmissive:Fe,transparent:qe}=P;y.setupLightsView(de),oe===!0&&ce.setGlobalState(T.clippingPlanes,de),ge&&Te.viewport(X.copy(ge)),K.length>0&&gh(K,Z,de),Fe.length>0&&gh(Fe,Z,de),qe.length>0&&gh(qe,Z,de),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Tm(P,Z,de,ge){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ge.id]===void 0&&(y.state.transmissionRenderTarget[ge.id]=new jn(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Yr:oi,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Fe=y.state.transmissionRenderTarget[ge.id],qe=ge.viewport||X;Fe.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);let Ke=T.getRenderTarget(),Je=T.getActiveCubeFace(),rt=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor($),_e=T.getClearAlpha(),_e<1&&T.setClearColor(16777215,.5),T.clear(),Ne&&H.render(de);let ct=T.toneMapping;T.toneMapping=Hi;let tt=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),y.setupLightsView(ge),oe===!0&&ce.setGlobalState(T.clippingPlanes,ge),gh(P,de,ge),ye.updateMultisampleRenderTarget(Fe),ye.updateRenderTargetMipmap(Fe),ve.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Lt=0,Jt=Z.length;Lt<Jt;Lt++){let $t=Z[Lt],{object:Ft,geometry:nt,material:Wt,group:wt}=$t;if(Wt.side===Ri&&Ft.layers.test(ge.layers)){let qn=Wt.side;Wt.side=Tn,Wt.needsUpdate=!0,Am(Ft,de,ge,nt,Wt,wt),Wt.side=qn,Wt.needsUpdate=!0,xt=!0}}xt===!0&&(ye.updateMultisampleRenderTarget(Fe),ye.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Ke,Je,rt),T.setClearColor($,_e),tt!==void 0&&(ge.viewport=tt),T.toneMapping=ct}function gh(P,Z,de){let ge=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Fe=P.length;K<Fe;K++){let qe=P[K],{object:Ke,geometry:Je,group:rt}=qe,ct=qe.material;ct.allowOverride===!0&&ge!==null&&(ct=ge),Ke.layers.test(de.layers)&&Am(Ke,Z,de,Je,ct,rt)}}function Am(P,Z,de,ge,K,Fe){P.onBeforeRender(T,Z,de,ge,K,Fe),P.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(T,Z,de,ge,P,Fe),K.transparent===!0&&K.side===Ri&&K.forceSinglePass===!1?(K.side=Tn,K.needsUpdate=!0,T.renderBufferDirect(de,Z,ge,K,P,Fe),K.side=Oi,K.needsUpdate=!0,T.renderBufferDirect(de,Z,ge,K,P,Fe),K.side=Ri):T.renderBufferDirect(de,Z,ge,K,P,Fe),P.onAfterRender(T,Z,de,ge,K,Fe)}function vh(P,Z,de){Z.isScene!==!0&&(Z=Ue);let ge=we.get(P),K=y.state.lights,Fe=y.state.shadowsArray,qe=K.state.version,Ke=D.getParameters(P,K.state,Fe,Z,de),Je=D.getProgramCacheKey(Ke),rt=ge.programs;ge.environment=P.isMeshStandardMaterial?Z.environment:null,ge.fog=Z.fog,ge.envMap=(P.isMeshStandardMaterial?g:R).get(P.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,rt===void 0&&(P.addEventListener("dispose",He),rt=new Map,ge.programs=rt);let ct=rt.get(Je);if(ct!==void 0){if(ge.currentProgram===ct&&ge.lightsStateVersion===qe)return Cm(P,Ke),ct}else Ke.uniforms=D.getUniforms(P),P.onBeforeCompile(Ke,T),ct=D.acquireProgram(Ke,Je),rt.set(Je,ct),ge.uniforms=Ke.uniforms;let tt=ge.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(tt.clippingPlanes=ce.uniform),Cm(P,Ke),ge.needsLights=Qv(P),ge.lightsStateVersion=qe,ge.needsLights&&(tt.ambientLightColor.value=K.state.ambient,tt.lightProbe.value=K.state.probe,tt.directionalLights.value=K.state.directional,tt.directionalLightShadows.value=K.state.directionalShadow,tt.spotLights.value=K.state.spot,tt.spotLightShadows.value=K.state.spotShadow,tt.rectAreaLights.value=K.state.rectArea,tt.ltc_1.value=K.state.rectAreaLTC1,tt.ltc_2.value=K.state.rectAreaLTC2,tt.pointLights.value=K.state.point,tt.pointLightShadows.value=K.state.pointShadow,tt.hemisphereLights.value=K.state.hemi,tt.directionalShadowMap.value=K.state.directionalShadowMap,tt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,tt.spotShadowMap.value=K.state.spotShadowMap,tt.spotLightMatrix.value=K.state.spotLightMatrix,tt.spotLightMap.value=K.state.spotLightMap,tt.pointShadowMap.value=K.state.pointShadowMap,tt.pointShadowMatrix.value=K.state.pointShadowMatrix),ge.currentProgram=ct,ge.uniformsList=null,ct}function Em(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=wo.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Cm(P,Z){let de=we.get(P);de.outputColorSpace=Z.outputColorSpace,de.batching=Z.batching,de.batchingColor=Z.batchingColor,de.instancing=Z.instancing,de.instancingColor=Z.instancingColor,de.instancingMorph=Z.instancingMorph,de.skinning=Z.skinning,de.morphTargets=Z.morphTargets,de.morphNormals=Z.morphNormals,de.morphColors=Z.morphColors,de.morphTargetsCount=Z.morphTargetsCount,de.numClippingPlanes=Z.numClippingPlanes,de.numIntersection=Z.numClipIntersection,de.vertexAlphas=Z.vertexAlphas,de.vertexTangents=Z.vertexTangents,de.toneMapping=Z.toneMapping}function Kv(P,Z,de,ge,K){Z.isScene!==!0&&(Z=Ue),ye.resetTextureUnits();let Fe=Z.fog,qe=ge.isMeshStandardMaterial?Z.environment:null,Ke=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Fr,Je=(ge.isMeshStandardMaterial?g:R).get(ge.envMap||qe),rt=ge.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ct=!!de.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),tt=!!de.morphAttributes.position,xt=!!de.morphAttributes.normal,Lt=!!de.morphAttributes.color,Jt=Hi;ge.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Jt=T.toneMapping);let $t=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Ft=$t!==void 0?$t.length:0,nt=we.get(ge),Wt=y.state.lights;if(oe===!0&&(ee===!0||P!==k)){let Cn=P===k&&ge.id===N;ce.setState(ge,P,Cn)}let wt=!1;ge.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Wt.state.version||nt.outputColorSpace!==Ke||K.isBatchedMesh&&nt.batching===!1||!K.isBatchedMesh&&nt.batching===!0||K.isBatchedMesh&&nt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&nt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&nt.instancing===!1||!K.isInstancedMesh&&nt.instancing===!0||K.isSkinnedMesh&&nt.skinning===!1||!K.isSkinnedMesh&&nt.skinning===!0||K.isInstancedMesh&&nt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&nt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&nt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&nt.instancingMorph===!1&&K.morphTexture!==null||nt.envMap!==Je||ge.fog===!0&&nt.fog!==Fe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==ce.numPlanes||nt.numIntersection!==ce.numIntersection)||nt.vertexAlphas!==rt||nt.vertexTangents!==ct||nt.morphTargets!==tt||nt.morphNormals!==xt||nt.morphColors!==Lt||nt.toneMapping!==Jt||nt.morphTargetsCount!==Ft)&&(wt=!0):(wt=!0,nt.__version=ge.version);let qn=nt.currentProgram;wt===!0&&(qn=vh(ge,Z,K));let ra=!1,Yn=!1,Io=!1,Xt=qn.getUniforms(),Fn=nt.uniforms;if(Te.useProgram(qn.program)&&(ra=!0,Yn=!0,Io=!0),ge.id!==N&&(N=ge.id,Yn=!0),ra||k!==P){Te.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Xt.setValue(L,"projectionMatrix",P.projectionMatrix),Xt.setValue(L,"viewMatrix",P.matrixWorldInverse);let Bn=Xt.map.cameraPosition;Bn!==void 0&&Bn.setValue(L,ne.setFromMatrixPosition(P.matrixWorld)),Ee.logarithmicDepthBuffer&&Xt.setValue(L,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Xt.setValue(L,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,Yn=!0,Io=!0)}if(K.isSkinnedMesh){Xt.setOptional(L,K,"bindMatrix"),Xt.setOptional(L,K,"bindMatrixInverse");let Cn=K.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Xt.setValue(L,"boneTexture",Cn.boneTexture,ye))}K.isBatchedMesh&&(Xt.setOptional(L,K,"batchingTexture"),Xt.setValue(L,"batchingTexture",K._matricesTexture,ye),Xt.setOptional(L,K,"batchingIdTexture"),Xt.setValue(L,"batchingIdTexture",K._indirectTexture,ye),Xt.setOptional(L,K,"batchingColorTexture"),K._colorsTexture!==null&&Xt.setValue(L,"batchingColorTexture",K._colorsTexture,ye));let ni=de.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&Se.update(K,de,qn),(Yn||nt.receiveShadow!==K.receiveShadow)&&(nt.receiveShadow=K.receiveShadow,Xt.setValue(L,"receiveShadow",K.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(Fn.envMap.value=Je,Fn.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&Z.environment!==null&&(Fn.envMapIntensity.value=Z.environmentIntensity),Fn.dfgLUT!==void 0&&(Fn.dfgLUT.value=Aw()),Yn&&(Xt.setValue(L,"toneMappingExposure",T.toneMappingExposure),nt.needsLights&&jv(Fn,Io),Fe&&ge.fog===!0&&I.refreshFogUniforms(Fn,Fe),I.refreshMaterialUniforms(Fn,ge,j,te,y.state.transmissionRenderTarget[P.id]),wo.upload(L,Em(nt),Fn,ye)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(wo.upload(L,Em(nt),Fn,ye),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Xt.setValue(L,"center",K.center),Xt.setValue(L,"modelViewMatrix",K.modelViewMatrix),Xt.setValue(L,"normalMatrix",K.normalMatrix),Xt.setValue(L,"modelMatrix",K.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Cn=ge.uniformsGroups;for(let Bn=0,pd=Cn.length;Bn<pd;Bn++){let os=Cn[Bn];Pe.update(os,qn),Pe.bind(os,qn)}}return qn}function jv(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function Qv(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(P,Z,de){let ge=we.get(P);ge.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),we.get(P.texture).__webglTexture=Z,we.get(P.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:de,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){let de=we.get(P);de.__webglFramebuffer=Z,de.__useDefaultFramebuffer=Z===void 0};let ey=L.createFramebuffer();this.setRenderTarget=function(P,Z=0,de=0){M=P,B=Z,A=de;let ge=!0,K=null,Fe=!1,qe=!1;if(P){let Je=we.get(P);if(Je.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(L.FRAMEBUFFER,null),ge=!1;else if(Je.__webglFramebuffer===void 0)ye.setupRenderTarget(P);else if(Je.__hasExternalTextures)ye.rebindTextures(P,we.get(P.texture).__webglTexture,we.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let tt=P.depthTexture;if(Je.__boundDepthTexture!==tt){if(tt!==null&&we.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(P)}}let rt=P.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(qe=!0);let ct=we.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ct[Z])?K=ct[Z][de]:K=ct[Z],Fe=!0):P.samples>0&&ye.useMultisampledRTT(P)===!1?K=we.get(P).__webglMultisampledFramebuffer:Array.isArray(ct)?K=ct[de]:K=ct,X.copy(P.viewport),q.copy(P.scissor),G=P.scissorTest}else X.copy(be).multiplyScalar(j).floor(),q.copy(Ae).multiplyScalar(j).floor(),G=Ge;if(de!==0&&(K=ey),Te.bindFramebuffer(L.FRAMEBUFFER,K)&&ge&&Te.drawBuffers(P,K),Te.viewport(X),Te.scissor(q),Te.setScissorTest(G),Fe){let Je=we.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Je.__webglTexture,de)}else if(qe){let Je=Z;for(let rt=0;rt<P.textures.length;rt++){let ct=we.get(P.textures[rt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+rt,ct.__webglTexture,de,Je)}}else if(P!==null&&de!==0){let Je=we.get(P.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Je.__webglTexture,de)}N=-1},this.readRenderTargetPixels=function(P,Z,de,ge,K,Fe,qe,Ke=0){if(!(P&&P.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=we.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){Te.bindFramebuffer(L.FRAMEBUFFER,Je);try{let rt=P.textures[Ke],ct=rt.format,tt=rt.type;if(!Ee.textureFormatReadable(ct)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(tt)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-ge&&de>=0&&de<=P.height-K&&(P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ke),L.readPixels(Z,de,ge,K,Le.convert(ct),Le.convert(tt),Fe))}finally{let rt=M!==null?we.get(M).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(P,Z,de,ge,K,Fe,qe,Ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=we.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je)if(Z>=0&&Z<=P.width-ge&&de>=0&&de<=P.height-K){Te.bindFramebuffer(L.FRAMEBUFFER,Je);let rt=P.textures[Ke],ct=rt.format,tt=rt.type;if(!Ee.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.bufferData(L.PIXEL_PACK_BUFFER,Fe.byteLength,L.STREAM_READ),P.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ke),L.readPixels(Z,de,ge,K,Le.convert(ct),Le.convert(tt),0);let Lt=M!==null?we.get(M).__webglFramebuffer:null;Te.bindFramebuffer(L.FRAMEBUFFER,Lt);let Jt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _1(L,Jt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Fe),L.deleteBuffer(xt),L.deleteSync(Jt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,de=0){let ge=Math.pow(2,-de),K=Math.floor(P.image.width*ge),Fe=Math.floor(P.image.height*ge),qe=Z!==null?Z.x:0,Ke=Z!==null?Z.y:0;ye.setTexture2D(P,0),L.copyTexSubImage2D(L.TEXTURE_2D,de,0,0,qe,Ke,K,Fe),Te.unbindTexture()};let ty=L.createFramebuffer(),ny=L.createFramebuffer();this.copyTextureToTexture=function(P,Z,de=null,ge=null,K=0,Fe=null){Fe===null&&(K!==0?(Cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=K,K=0):Fe=0);let qe,Ke,Je,rt,ct,tt,xt,Lt,Jt,$t=P.isCompressedTexture?P.mipmaps[Fe]:P.image;if(de!==null)qe=de.max.x-de.min.x,Ke=de.max.y-de.min.y,Je=de.isBox3?de.max.z-de.min.z:1,rt=de.min.x,ct=de.min.y,tt=de.isBox3?de.min.z:0;else{let ni=Math.pow(2,-K);qe=Math.floor($t.width*ni),Ke=Math.floor($t.height*ni),P.isDataArrayTexture?Je=$t.depth:P.isData3DTexture?Je=Math.floor($t.depth*ni):Je=1,rt=0,ct=0,tt=0}ge!==null?(xt=ge.x,Lt=ge.y,Jt=ge.z):(xt=0,Lt=0,Jt=0);let Ft=Le.convert(Z.format),nt=Le.convert(Z.type),Wt;Z.isData3DTexture?(ye.setTexture3D(Z,0),Wt=L.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(ye.setTexture2DArray(Z,0),Wt=L.TEXTURE_2D_ARRAY):(ye.setTexture2D(Z,0),Wt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Z.unpackAlignment);let wt=L.getParameter(L.UNPACK_ROW_LENGTH),qn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ra=L.getParameter(L.UNPACK_SKIP_PIXELS),Yn=L.getParameter(L.UNPACK_SKIP_ROWS),Io=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,$t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,rt),L.pixelStorei(L.UNPACK_SKIP_ROWS,ct),L.pixelStorei(L.UNPACK_SKIP_IMAGES,tt);let Xt=P.isDataArrayTexture||P.isData3DTexture,Fn=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let ni=we.get(P),Cn=we.get(Z),Bn=we.get(ni.__renderTarget),pd=we.get(Cn.__renderTarget);Te.bindFramebuffer(L.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,pd.__webglFramebuffer);for(let os=0;os<Je;os++)Xt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(P).__webglTexture,K,tt+os),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,we.get(Z).__webglTexture,Fe,Jt+os)),L.blitFramebuffer(rt,ct,qe,Ke,xt,Lt,qe,Ke,L.DEPTH_BUFFER_BIT,L.NEAREST);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||we.has(P)){let ni=we.get(P),Cn=we.get(Z);Te.bindFramebuffer(L.READ_FRAMEBUFFER,ty),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,ny);for(let Bn=0;Bn<Je;Bn++)Xt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ni.__webglTexture,K,tt+Bn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ni.__webglTexture,K),Fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Cn.__webglTexture,Fe,Jt+Bn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Cn.__webglTexture,Fe),K!==0?L.blitFramebuffer(rt,ct,qe,Ke,xt,Lt,qe,Ke,L.COLOR_BUFFER_BIT,L.NEAREST):Fn?L.copyTexSubImage3D(Wt,Fe,xt,Lt,Jt+Bn,rt,ct,qe,Ke):L.copyTexSubImage2D(Wt,Fe,xt,Lt,rt,ct,qe,Ke);Te.bindFramebuffer(L.READ_FRAMEBUFFER,null),Te.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Fn?P.isDataTexture||P.isData3DTexture?L.texSubImage3D(Wt,Fe,xt,Lt,Jt,qe,Ke,Je,Ft,nt,$t.data):Z.isCompressedArrayTexture?L.compressedTexSubImage3D(Wt,Fe,xt,Lt,Jt,qe,Ke,Je,Ft,$t.data):L.texSubImage3D(Wt,Fe,xt,Lt,Jt,qe,Ke,Je,Ft,nt,$t):P.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Fe,xt,Lt,qe,Ke,Ft,nt,$t.data):P.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Fe,xt,Lt,$t.width,$t.height,Ft,$t.data):L.texSubImage2D(L.TEXTURE_2D,Fe,xt,Lt,qe,Ke,Ft,nt,$t);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ra),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Io),Fe===0&&Z.generateMipmaps&&L.generateMipmap(Wt),Te.unbindTexture()},this.initRenderTarget=function(P){we.get(P).__webglFramebuffer===void 0&&ye.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ye.setTextureCube(P,0):P.isData3DTexture?ye.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ye.setTexture2DArray(P,0):ye.setTexture2D(P,0),Te.unbindTexture()},this.resetState=function(){B=0,A=0,M=null,Te.reset(),z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var hh=new O;function li(r,e,t,n,i,s){let a=2*Math.PI*i/4,o=Math.max(s-2*i,0),l=Math.PI/4;hh.copy(e),hh[n]=0,hh.normalize();let c=.5*a/(a+o),h=1-hh.angleTo(r)/l;return Math.sign(hh[t])===1?h*c:o/(a+o)+c+c*(1-h)}var qf=class r extends zi{constructor(e=1,t=1,n=1,i=2,s=.1){let a=i*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new O,x=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*s,u[m+1]=h.y*Math.sign(l.y)+c.y*s,u[m+2]=h.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[_+0]=li(v,c,"z","y",s,n),d[_+1]=1-li(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[_+0]=1-li(v,c,"z","y",s,n),d[_+1]=1-li(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[_+0]=1-li(v,c,"x","z",s,e),d[_+1]=li(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),d[_+0]=1-li(v,c,"x","z",s,e),d[_+1]=1-li(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),d[_+0]=1-li(v,c,"x","y",s,e),d[_+1]=1-li(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[_+0]=li(v,c,"x","y",s,e),d[_+1]=1-li(v,c,"y","x",s,t);break}}static fromJSON(e){return new r(e.width,e.height,e.depth,e.segments,e.radius)}};var gt=Math.PI,Qe=gt*2,{sin:le,cos:Be,sqrt:sv,pow:jT,abs:dn,min:Ze,max:it,exp:yt,floor:It,ceil:Jr}=Math,Ye=(r,e=0,t=1)=>Math.max(e,Math.min(r,t)),Ut=(r,e,t)=>r+(e-r)*t,Ks=r=>r*r*(3-2*r),Bt=(...r)=>new O(...r),Ot=(r=777)=>()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;function $r(r){return new ke(r).convertLinearToSRGB()}function ci(r,e,t,n=0,i=0,s=0){let a=new Ht(e,t);return r.add(a),a.position.set(n,i,s),a}function Ew(r,e,t){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let i=new Xa(n);return i.colorSpace=gn,i}function Yi(){return Ew(128,128,(r,e,t)=>{let n=r.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.09,.86],[.2,.56],[.48,.16],[.8,.024],[1,0]])n.addColorStop(i,"rgba(255,255,255,"+s+")");r.fillStyle=n,r.fillRect(0,0,e,t)})}function ei(r,e,t,n,i,s,a,o=a,l=1){let c=new Ns(new kr({map:e,color:t,depthWrite:!1,blending:fo,opacity:l,transparent:!0}));return c.scale.set(a,o,1),c.position.set(n,i,s),r.add(c),c}function Kr(r,e,t,n=.1,i=1){return new qf(r,e,t,i,n)}function St(r,e,t,n){let i=new Fs(e,t,n);i.setColorAt(0,new ke(1,1,1)),i.frustumCulled=!1,i.instanceMatrix.setUsage(zf),i.count=0;let s=new bt,a=new ke;r.add(i);function o(c,h,u,f=1,d=f,p=f,v=0,x=0,m=0,_=null){let y=i.count++;if(y>=n){i.count=n;return}s.position.set(c,h,u),s.rotation.set(v,x,m),s.scale.set(f,d,p),s.updateMatrix(),i.setMatrixAt(y,s.matrix),_!==null&&i.setColorAt(y,typeof _=="object"?_:a.set(_))}function l(){i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}return{obj:i,put:o,update:l,clear(){i.count=0}}}function pn(r,e,t={}){let n={time:{value:0},res:{value:new Ce(1,1)},...t},i=new yn({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 uv0;void main(){uv0=uv; gl_Position=vec4(position.xy,0.999,1.);}",fragmentShader:`varying vec2 uv0;uniform vec2 res;uniform float time;
`+e}),s=ci(r,new fr(2,2),i);return s.frustumCulled=!1,s.renderOrder=-1e3,n}function Yf(r){let e=new Set;r.traverse(t=>{if(t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),t.material)for(let n of[].concat(t.material)){for(let i of Object.values(n))i?.isTexture&&e.add(i);for(let i of Object.values(n.uniforms||{}))i.value?.isTexture&&e.add(i.value);e.add(n)}});for(let t of e)t.dispose();r.clear()}function Zf(r,e,t,n,i=1){let s=new lt;return s.setAttribute("position",new We(r,3)),e?s.setAttribute("normal",new We(e,3)):s.computeVertexNormals(),t&&s.setAttribute(t,new We(n,i)),s}function Un(r,e,t,n){let i=r.clone().project(e);return[(1+i.x)*t*.5,(1-i.y)*n*.5,i.z]}function Tt(r,e,t,n,i="#fff",s=0){r.save(),r.translate(e,t),r.rotate(s),r.beginPath();for(let a=0;a<8;a++){let o=a%2?.18:1;r.lineTo(Be(a*Qe/8)*n*o,le(a*Qe/8)*n*o)}r.closePath(),r.fillStyle=i,r.fill(),r.restore()}function zt(r,e,t,n,i,s=1){r.save(),r.globalAlpha*=s;let a=r.createRadialGradient(e,t,0,e,t,n);a.addColorStop(0,i),a.addColorStop(.4,i+"66"),a.addColorStop(1,i+"00"),r.fillStyle=a,r.fillRect(e-n,t-n,n*2,n*2),r.restore()}function Yt(r,e,t,n,i,s="#fff",a="#170c2e"){r.font="1000 "+i+"px Nunito, sans-serif",r.textAlign="center",r.textBaseline="middle",r.lineJoin="round",r.lineWidth=i*.155,r.strokeStyle=a,r.strokeText(e,t,n),r.fillStyle=s,r.fillText(e,t,n)}var av=`
uniform int look;
float hash2(vec2 p){
 vec3 h=fract(p.xyx*vec3(.136,.153,.172));
 h+=dot(h,h.yxz+19.19);
 return fract((h.x+h.z)*h.y);
}
float n2(vec2 p){
 vec2 c=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash2(c),hash2(c+vec2(1.,0.)),f.x),mix(hash2(c+vec2(0.,1.)),hash2(c+1.),f.x),f.y);
}
float liquid(vec2 p){
 mat2 m=mat2(1.76,-1.22,1.22,1.76);
 return n2(p)*.58+n2(m*p)*.24+n2(m*m*p)*.12+n2(m*m*m*p)*.06;
}
vec3 magma(vec3 C,vec3 N,vec3 V,vec3 P,float edge,float top,float cutV,float t,float flash,bool gem){
 vec2 q=P.xy+P.z*vec2(.361,.102);
 float stone=liquid(q*3.0+vec2(.15*t,.42*t));
 float turbulence=liquid(q*8.+vec2(t*.52,.41*t)+stone);
 float crack=abs(stone-.46+.16*(turbulence-.5));
 float h=1.-smoothstep(.0,.058,crack);
 vec3 heat=mix(vec3(1.,.119,.005),vec3(1.,.89,.032),smoothstep(.21,.66,turbulence));
 heat=mix(heat,vec3(1.,1.,.86),smoothstep(.51,.74,turbulence));
 float light=dot(N,normalize(vec3(-.55,.91,.41)))*.5+.5;
 float dark=n2(q*17.);
 float radial=length(P.xy);
 vec3 basalt=mix(vec3(.046,.027,.072),vec3(.196,.125,.173),light)*(.42+.46*dark+.41*stone);
 vec3 c=basalt;
 if(gem){
  float rim=1.-smoothstep(.039,.15,abs(3.12-radial));
  float fire=clamp(1.23-3.75*crack-.63*cutV+.22*dark+.21*C.r,0.,1.);
  c=mix(c,heat,clamp(fire+.27*edge,0.,1.));
  c+=vec3(.9,.12,.003)*(.21+.41*edge+.25*rim);
  c+=vec3(1.,.74,.19)*(.58*h+edge*.22);
  c+=vec3(.34,.28,.15)*top;
 }else{
  c+=vec3(.52,.038,.001)*(h*h+.32*edge)*(.1+.61*C.r);
  c+=vec3(1.,.16,.02)*(.18+.51*max(0.,-dot(normalize(P.xy),N.xy)))*exp(-abs(radial-3.71)*3.);
  if(C.r>.85){
   c+=vec3(.44,.105,.008)*(.27+cutV+light*.31);
   c+=vec3(1.,.41,.02)*(top+edge*.54);
  }
 }
 c+=flash*vec3(1.,.77,.31);
 c*=1.-.6*smoothstep(6.42,11.5,-P.z);c=mix(c,vec3(.78,.11,.023),smoothstep(8.5,44.,-P.z)*.67);
 c+=vec3(.62,.19,.001)*smoothstep(11.,38.,-P.z);
 return c;
}
vec3 sugar(vec3 C,vec3 N,vec3 V,vec3 P,float edge,float top,float cutV,float t,float flash,bool gem){
 float occlusion=clamp((cutV-.31)*1.52,0.,1.);
 float light=.5+.5*dot(N,normalize(vec3(-.35,.85,.87)));
 vec3 c;
 float a=atan(P.y,P.x);
 float r=length(P.xy);
 float candy=smoothstep(-.063,.04,sin(r*11.+a*18.-t*1.97));
 vec3 cream=vec3(1.,.966,.816);
 if(gem){
  vec3 fruity=C;
  if(C.g>.66&&C.b>.6)fruity=vec3(.12,.88,.91);
  else if(C.g>.6&&C.b>.18)fruity=vec3(.51,.947,.18);
  else if(C.r>.7&&C.g>.5)fruity=vec3(1.,.66,.126);
  else if(C.b>.7)fruity=vec3(.63,.27,.97);
  else fruity=vec3(1.,.12,.33);
  c=mix(fruity,cream,candy*.97);
  c=mix(c*vec3(.71,.53,.91),c,.32+.74*light*occlusion);
  c+=.128*edge+.7*top;
 }else{
  vec3 caramel=mix(vec3(.878,.32,.42),vec3(1.,.75,.54),.41+.56*light);
  c=mix(vec3(.305,.141,.38),caramel,.35+.66*occlusion);
  if(C.r>.85)c=mix(vec3(.996,.266,.335),cream,smoothstep(-.066,.02,sin(a*24.-t*.88+r*3.)));
  if(C.b>C.r&&r>4.12)c=mix(vec3(.712,.48,.881),vec3(1.,.788,.955),.54*occlusion+.4*light);
  c*=.82+.24*light;c+=.14*top+.06*edge;
 }
 c*=mix(vec3(1.),vec3(.67,.52,.72),smoothstep(6.21,10.,-P.z));return mix(c+flash*vec3(1.,.78,.59),vec3(.55,.20,.43),smoothstep(7.,41.,-P.z)*.87);
}`;function xr(r,e,t,n,i=.15,s=.018,a=1){let o=[],l=[],c=(x,m)=>{o.push(...x),l.push(m)},h=(x,m,_,y)=>{c(x,y),c(m,y),c(_,y)},u=(x,m,_)=>[Be(x)*m,le(x)*m,_],f=[[-n,0],[-.08,0],[.035,i*.38],[.11,i],[.16,i*1.35]],d=Qe/r,p=f.map(([x,m])=>{let _=[];for(let y of[0,1])for(let S=0;S<=a;S++){let E=y?a-S:S,T=Ut(-d/2+s+m*.22,d/2-s-m*.22,E/a);_.push(u(T,y?e+m:t-m,x))}return _});for(let x=0;x<p.length-1;x++){let m=p[x],_=p[x+1];for(let y=0;y<m.length;y++){let S=(y+1)%m.length;h(m[y],m[S],_[y],[.45,.9,1,.92][x]),h(_[y],m[S],_[S],[.39,.72,.92,1][x])}}let v=p.at(-1);for(let x=0;x<v.length;x++)h(v[x],v[(x+1)%v.length],u(.018,(e+t)*.51,.16+i*.58),x%2?.96:.86);for(let x=0;x<p[0].length;x++)h(p[0][(x+1)%v.length],p[0][x],u(0,(e+t)/2,-n),.45);return Zf(o,null,"tone",l)}var Cw=`
attribute float tone;varying vec3 P,N,C;varying float cutV;
void main(){
 mat4 mat=modelViewMatrix*instanceMatrix;
 vec4 p=mat*vec4(position,1.);
 P=p.xyz;N=normalize(mat3(mat)*normal);C=instanceColor;cutV=tone;
 gl_Position=projectionMatrix*p;
}`;function ov(r,e){return new ue.ShaderMaterial({uniforms:r,side:ue.DoubleSide,vertexShader:Cw,fragmentShader:`
 ${av}
 uniform float t;uniform vec3 hit;varying vec3 P,N,C;varying float cutV;
 float gloss(vec3 R,vec3 dir,float tight){return pow(max(0.,dot(R,normalize(dir))),tight);}
 void main(){
  vec3 V=normalize(-P),n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 R=reflect(-V,n);
  vec3 lamp=normalize(vec3(-.56,.82,.86));
  float f=1.-abs(dot(n,V)),d=max(0.,dot(n,lamp));
  float gleam=gloss(R,vec3(-.7,.95,.46),22.)+.7*gloss(R,vec3(.78,-.45,.69),38.);
  float edge=smoothstep(.95,.99,abs(dot(R,normalize(vec3(.3,.9,.23)))));
  float bar=smoothstep(.96,.999,cos(dot(R.xy,vec2(3.,7.))+R.z*2.5+t*.29));
  float fall=smoothstep(4.8,15.,-P.z);
  float halo=exp(-distance(P,hit)*1.5);
  vec3 col=C;
  ${e?`
  vec3 inner=normalize(refract(-V,n,.48)+normalize(P)*.42);
  float ref=sin(inner.x*20.+inner.y*16.+inner.z*8.+cutV*6.+t*.47);
  float fire=pow(max(0.,-ref),3.)*.46;
  col=mix(C*C,C,.27+d*.64)*(.32+cutV*cutV*.81+fire*.52);
  col+=C*(.105+fire)+mix(C,vec3(.8,1.,1.),.65)*pow(f,2.1);
  col+=vec3(1.,.96,.97)*(gleam*1.5+bar*.37*cutV+edge*.54);
  col+=vec3(.25,.69,1.)*pow(max(0.,dot(n,normalize(vec3(-P.xy,-1.)))),5.)*.46;
  col*=1.-fall*.48;
  `:`
  float band=.55+.4*sin(6.*R.y+3.*R.z);
  col=C*(.21+.7*d+band*.39)*cutV;
  col+=C*(gleam+.25*bar+pow(f,3.)*.6)+vec3(.1,.17,.32)*max(0.,-n.y);
  col+=vec3(1.,.84,.53)*pow(gleam,1.5)*.66;
  `}
  col+=halo*vec3(1.,.68,.22);
  float mist=smoothstep(7.,39.,-P.z);
  vec3 finalColor=mix(col,vec3(.035,.06,.23),mist*.96);
  if(look==1)finalColor=magma(C,n,V,P,f,gleam,cutV,t,halo,${e?"true":"false"});
  if(look==2)finalColor=sugar(C,n,V,P,f,gleam,cutV,t,halo,${e?"true":"false"});
  gl_FragColor=vec4(finalColor,1.);
 }`})}var Jf=["#00dcea","#ff4420","#ffaf08","#9837fb","#14e28c","#ff3381"].map($r);function lv(r){let{renderer:e,ctx:t}=r,n=new ue.Scene,i=new ue.PerspectiveCamera(60,1,.16,94),s=20,a=2.98,o=6,l=Ot(667),c=5,h=Qe/s,u=1,f=1,d=0,p=0,v=null,x=1,m=0,_=0,y=-4,S=$r("#fea531"),E=$r("#445788"),T=$r("#17253f"),U={look:{value:0},t:{value:0},hit:{value:Bt(80,80,-6)}},B=ov(U,!0),A=ov(U,!1),M=St(n,xr(s,2.16,3.73,.47,.19,.009,2),B,240),N=St(n,xr(s,2.54,3.89,.58,.088,.012,2),A,240),k=St(n,xr(s,3.84,5.9,2.1,.12,.004,2),A,260),X=St(n,xr(s,3.86,4.07,.36,.022,.008,2),A,240),q=St(n,xr(40,4.3,4.99,1.52,.085,.009,1),A,520),G=St(n,xr(40,5.16,5.25,.44,.02,.001,1),A,520),$=St(n,xr(40,2.04,2.16,.3,.015,.003,1),A,520),_e=St(n,xr(32,3.78,5.96,.75,.08,.004,2),A,160),W=St(n,xr(32,5.56,8.37,.96,.13,.02,1),A,160),te=new ue.OctahedronGeometry(.125);te.setAttribute("tone",new ue.Float32BufferAttribute(new Array(te.getAttribute("position").count).fill(.93),1));let j=St(n,te,B,560),Y=new ue.IcosahedronGeometry(1,0);Y.setAttribute("tone",new ue.Float32BufferAttribute(new Array(Y.getAttribute("position").count).fill(.9),1));let Me=St(n,Y,B,1450),be=[M,N,k,X,q,G,$,_e,W,j,Me],Ae=Yi(),Ge=ei(n,Ae,3443967,0,0,-30,16,16,1.8),Q=ei(n,Ae,11202303,0,0,-30,4,4,2),oe=ei(n,Ae,16753458,0,0,1,4,4,0),ee=0;function ie(he){ee=he,U.look.value=he,e.setClearColor([854297,3214873,16287917][he]),Ge.material.color.set([3443967,16744737,16755403][he]),Q.material.color.set([11202303,16760359,16765975][he])}let ne=0,pe=[],Ue=[],Ne=[],me=-1,L=0,xe=0,ve=0,Ee=Array.from({length:96},()=>[l()*Qe,l(),l()+.2,l()]);function Te(he){return{i:he,twist:he*.386,active:new Set([0,1,2,3,4]),phase:l(),shades:Array.from({length:5},(Re,Le)=>[0,2,3,4,5][(he+Le)%5])}}for(let he=0;he<11;he++)pe.push(Te(he));let se=he=>he.twist+ve;function we(){u=r.w,f=r.h,d=Ze(u*.491,f*(r.clean?.405:.32),u<750?it(95,(f*.5-(f<550?101:120))/.78):f*.417),i.aspect=u/f,i.fov=2*Math.atan(f*.5*3.85/(o*d))*180/gt,i.updateProjectionMatrix()}function ye(he,Re,Le){let z=Be(he)*3,Pe=le(he)*3;for(let Ie=0;Ie<Re;Ie++){let re=1+l()*4,fe=Qe*l(),ae=l(),De=2.5+l()*.82;Ue.push({x:De*Be(he),y:De*le(he),z:.06,dx:-z*(.48+l()*.4)+Be(fe)*re,dy:-Pe*.85+le(fe)*re,dz:3+l()*10,size:.036+l()**3*.224,turn:l()*10,life:.4+l()*.61,age:0,k:ae<.18?S:ae<.31?$r("#fffacf"):Jf[Le]})}Ne.push({x:z,y:Pe,age:0})}let R=12+(r.gain?3:0),g=0,b=!1,w=0,C=0,D=0,I=0;function V(he,Re){return(Re*(he.i%2?3:2)+he.i*3)%5+1}function J(he){return[...he.active].sort((Re,Le)=>V(he,Re)-V(he,Le))[0]}function ce(he,Re){he.active.delete(Re);for(let z=Re*4;z<Re*4+4;z++)ye(se(he)+z*h,24,he.shades[Re]);let Le=se(he)+(Re*4+1.5)*h;U.hit.value.set(Be(Le)*2.8,le(Le)*2.8,-o),oe.position.set(Be(Le)*2.85,le(Le)*2.85,1.3),oe.material.opacity=1.25,y=p,xe++,m=1,C+=x*2+1,he.active.size||(me=.001,_=1,L++,R+=x<5?2:1,r.say("Breakthrough  \xB7  +"+(x<5?2:1)+" fuel",.7))}function F(he,Re,Le){if(he!=="down"||me>0||b||p-y<.069)return;let z=pe[0],Pe=Math.atan2(f*.5-Le,Re-u*.5),Ie=Math.hypot(Re-u*.5,Le-f*.5)/d;if(Ie<.465||Ie>1.096){r.hint("Tap the glowing number on the outer ring.",2);return}let re=It(((Pe-se(z)+h*.5)/h+s*6)%s/4);if(!z.active.has(re))return;let fe=re===J(z);if(R=it(0,R-(fe?1:2)),g=fe?g+1:0,fe||r.say("Out of sequence  \xB7  \u22122 fuel",.75),ce(z,re),g>0&&g%3===0&&(z.active.size?(ce(z,J(z)),r.say("Chain blast!",.61)):(R++,r.say("Perfect chain \xB7 +1 fuel",.61))),!R&&me<0){b=!0,r.mark((x-1)*10);let ae=r.recall("haul",0),De=[["New dive",r.retry]];ae>=45&&De.unshift(["Spend 45 vault crystals",()=>{b=!1,R=5,r.store("haul",ae-45),r.say("+5 fuel")},"Keep going with five fuel."]),r.prompt("Out of fuel","Depth "+(x-1)*10+" m. Three clean hits trigger a blast. Vault holds "+ae+" crystals. A rescue costs 45.",De)}}function H(){let he=r.recall("haul",0);r.prompt("Supply shaft \xB7 "+(x-1)*10+" m",R+" fuel left. You carry "+C+" crystals. Lose them if your drill stalls.",[["Refuel \xB7 +7 fuel",()=>{R+=7,C=Math.max(0,C-14)},"Spend 14 loose crystals to go deeper."],["Bank your haul",()=>{r.store("haul",he+C),r.say("Vault \xB7 "+(he+C)+" crystals",1.25),C=0,R+=3},"Keep all "+C+" crystals and take 3 fuel. A rescue costs 45. Vault holds "+he+"."]])}function Se(he,Re){p=Re,U.t.value=p,ve+=he*(.18+.047*Ze(15,x)),m*=yt(-he*11),_*=yt(-he*3),oe.material.opacity*=yt(-he*10),p-y>.27&&(U.hit.value.z=50);let Le=0;me>0&&(me+=he*1.75,Le=Ks(Ye(me)),me>=1&&(me=-1,Le=0,pe.shift(),x++,pe.push(Te(pe.at(-1).i+1)),r.mark((x-1)*10),(x-1)%3===0&&H())),i.position.set(0,0,o-(r.reduced?0:m*.24)),i.rotation.z=r.reduced?0:le(p*60)*m*.025+Le*.34,Le===0&&ne>.8&&(ve-=.34),ne=Le;for(let re of be)re.clear();for(let re=0;re<pe.length;re++){let fe=pe[re],ae=(-re+Le)*a,De=se(fe),He=re===0?1:0;if(!(re===0&&me>0&&Le>.94)){for(let ze=0;ze<s;ze++){let et=ze*h+De,Zt=It(ze/4);if(fe.active.has(Zt)){let xn=He?.03*le(p*3+ze*.7):0;M.put(0,0,ae+xn,1,1,1,0,0,et,Jf[fe.shades[Zt]]),N.put(0,0,ae-.35,1,1,1,0,0,et,S)}if(k.put(0,0,ae-.23,1,1,1,0,0,et,E),X.put(0,0,ae+.02,1,1,1,0,0,et,S),re<3){let xn=ze%4===0?1.46:.74,xh=et-h/2;j.put(3.97*Be(xh),3.97*le(xh),ae+.26,xn,xn,xn,0,0,et,ze%4===0?Jf[0]:S)}}for(let ze=0;ze<40;ze++){let et=ze*h*.5+De-.37*p;re<4&&q.put(0,0,ae+.26,1,1,ze%2?1:1.65,0,0,et,ze%2?S:E),re<3&&G.put(0,0,ae+.39,1,1,1,0,0,et,S),fe.active.has(It(ze/8))&&$.put(0,0,ae-.09,1,1,1,0,0,ze*h*.5+De-.07,S)}}}for(let re=0;re<32;re++){let fe=re*Qe/32-p*.13;_e.put(0,0,1.31,1.22,1.22,1,0,0,fe,re%2?E:T),W.put(0,0,1.82,1.2,1.2,1,0,0,fe+.03,E);let ae=re%2?1.5:.83;j.put(5.07*Be(fe),5.07*le(fe),1.63,ae,ae,ae,0,0,fe,re%4===0?S:Jf[0])}for(let re of Ue){re.age+=he;let fe=re.age/re.life;if(re.x+=re.dx*he,re.y+=re.dy*he,re.z+=re.dz*he,re.dy-=he*3.2,fe>1||re.z>5.3)continue;let ae=re.size*Ze(1,(1-fe)*3);Me.put(re.x,re.y,re.z,ae,ae*(1+re.size*4),ae*.73,re.turn+fe*4,re.turn+fe*13,fe*7,re.k)}Ue=Ue.filter(re=>re.age<re.life&&re.z<5.3);for(let re of be)re.update();Ge.scale.setScalar(15+le(p*3)*1.5+_*6),e.render(n,i),t.save(),t.translate(u/2,f/2);let z=t.createRadialGradient(0,0,d*.72,0,0,d*1.61);z.addColorStop(0,"#02072b00"),z.addColorStop(.57,["#02062751","#2404134a","#85265931"][ee]),z.addColorStop(1,["#060620c9","#0e0313c6","#58274b6a"][ee]),t.fillStyle=z,t.fillRect(-u/2,-f/2,u,f),t.globalCompositeOperation="lighter";for(let[re,fe,ae,De]of Ee){let He=(fe+Re*ae*.14)%1,ze=re+He*.33,et=d*(.12+He*He*1.8);if(t.globalAlpha=le(He*gt)*.8,De<.23)Tt(t,et*Be(ze),et*le(ze),ae*4,ee===1?"#ff7d1b":"#ffedab",re);else{let Zt=ae*(3+(r.reduced?0:_*d*.34));t.beginPath(),t.moveTo(et*Be(ze),et*le(ze)),t.lineTo((et+Zt)*Be(ze),(et+Zt)*le(ze)),t.lineWidth=ae*1.6,t.strokeStyle=ee===1?De<.67?"#ff6814":"#ffd24a":De<.55?"#efd997":"#94f4ff",t.stroke()}}for(let re of Ne){re.age+=he;let fe=Ye(1-re.age*3.7);t.globalAlpha=fe;let ae=d/3.85;Tt(t,re.x*ae,re.y*-ae,fe*d*.35,"#ffd899",-.57)}Ne=Ne.filter(re=>re.age<.29),t.globalAlpha=1,zt(t,0,0,d*(ee===1?.42:.25),["#4578ff","#ff5f02","#ffacba"][ee],.84),Tt(t,0,0,d*(.06+.2*_),"#f0feff",p*.6),t.restore();let Pe=pe[0],Ie=J(Pe);if(me<=0)for(let re of Pe.active){let fe=se(Pe)+(4*re+1.5)*h-i.rotation.z,ae=d*.78,De=u/2+Be(fe)*ae,He=f/2-le(fe)*ae,ze=re===Ie,et=Ye(d*.092,14,29);ze&&zt(t,De,He,et*2.33,"#fff051",.82),t.beginPath(),t.arc(De,He,et*(ze?1.16:1),0,Qe),t.fillStyle=ze?"#ffda36":"#191330dc",t.fill(),t.lineWidth=ze?3:1.5,t.strokeStyle=ze?"#fffce4":"#ffffffb3",t.stroke(),Yt(t,V(Pe,re),De,He+1,et*1.17,ze?"#27132a":"#fff",ze?"#ffe067":"#1a1630")}r.stat("Fuel "+R+"  \xB7  "+g%3+"/3 chain"),r.score("Depth",(x-1)*10+" m")}return{scene:n,frame:Se,resize:we,input:F,setStyle:ie}}function hv(r,e=!1){let t=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new lt,c=0;for(let h=0;h<r.length;++h){let u=r[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<r.length;++f){let d=r[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(u)}for(let h in s){let u=cv(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let p=cv(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function cv(r){let e,t,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Mt(a,t,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){let v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Gt(r){let e=new ue.Group,t=[];function n(h,u,f=0,d=0,p=0,v=0,x=0,m=0){let _=new ue.Color(u),y=h.getAttribute("position").count,S=new Float32Array(y*3);for(let T=0;T<y;T++)_.toArray(S,T*3);h.setAttribute("color",new ue.BufferAttribute(S,3));let E=new ue.Mesh(h);return E.position.set(f,d,p),E.rotation.set(v,x,m,"YXZ"),e.add(E),E}let i=(h,u,f,d,p,v,x,m=0,..._)=>n(m?Kr(p,v,x,m):new ue.BoxGeometry(p,v,x),h,u,f,d,..._),s=(h,u,f,d,p,v=p,x=p,m=9,..._)=>n(new ue.SphereGeometry(1,m,Math.max(4,m>>1)).scale(p,v,x),h,u,f,d,..._),a=(h,u,f,d,p,v,x,m=12,..._)=>n(new ue.CylinderGeometry(p,v,x,m),h,u,f,d,..._);r({box:i,ball:s,cone:a,ring:(h,u,f,d,p,v,x=20,...m)=>n(new ue.TorusGeometry(p,v,5,x),h,u,f,d,...m),rod:(h,u,f,d=.025,p=d,v=7)=>{let x=Bt(...u),m=Bt(...f),_=m.clone().sub(x),y=a(h,...x.addScaledVector(_,.5).toArray(),p,d,_.length(),v);return y.quaternion.setFromUnitVectors(Bt(0,1,0),_.normalize()),y},poly:(h,u,f,d,p,v,x=0,...m)=>{let _=new ue.Shape(u.map(S=>new ue.Vector2(...S))),y=new ue.ExtrudeGeometry(_,{depth:f,bevelEnabled:x>0,bevelSegments:1,bevelSize:x,bevelThickness:x,steps:1}).translate(0,0,-f*.5);return n(y,h,d,p,v,...m)},put:n}),e.updateMatrixWorld(!0);for(let h of e.children){let u=h.geometry;u.applyMatrix4(h.matrixWorld),u.index&&(u=u.toNonIndexed()),u.deleteAttribute("uv"),t.push(u)}return hv(t)}var hi=(r=28)=>new ue.MeshPhongMaterial({vertexColors:!0,shininess:r,specular:2499380});function $f(r,e,t=2){let n=new ue.DirectionalLight(16770999,t);n.position.set(-5,9,5),e.add(n);let i=new ue.HemisphereLight(16776432,14722530,1.64);e.add(i);let s=new ue.DirectionalLight(13037055,1.74);return s.position.set(4,3,-6),e.add(s),r.renderer.shadowMap.enabled=!0,r.renderer.shadowMap.type=ue.PCFSoftShadowMap,n.castShadow=!0,n.shadow.mapSize.set(1536,1536),Object.assign(n.shadow.camera,{top:7,bottom:-7,left:-7,right:7,near:.2,far:30}),n.shadow.camera.updateProjectionMatrix(),n.shadow.normalBias=.012,n.shadow.bias=-15e-5,n.shadow.radius=2,n}function ui(r,e,t,n=!0,i=!0){let s=new ue.Mesh(e,t);return s.castShadow=n,s.receiveShadow=i,r.add(s),s}var fi=3.4,pv=Bt(0,1,0),Q0=(r,e)=>Bt(Be(r)*le(e),le(r),Be(r)*Be(e)),Rw=`
 varying vec3 local,eye,normalV;
 void main(){
  local=normalize(position);
  vec4 v=modelViewMatrix*vec4(position,1.);
  eye=normalize(-v.xyz);
  normalV=normalMatrix*normal;
  gl_Position=projectionMatrix*v;
 }`,Iw=`
 varying vec3 local,eye,normalV;
 uniform vec4 islands[15];uniform vec3 tint;
 uniform float t;
 float h(vec2 x){
  vec3 p=fract(vec3(x.xyx)*vec3(.1081,.11369,.13787));
  p+=dot(p,p.yzx+19.19);
  return fract((p.x+p.y)*p.z);
 }
 void main(){
  vec3 p=normalize(local);
  float d=2.;
  for(int i=0;i<15;i++)d=min(d,length(islands[i].xyz-p)-islands[i].w);
  float waves=sin(38.*p.x+t*1.7+5.*sin(8.*p.z+2.*t))+sin(32.*p.z-t*1.8+p.y*12.)+sin(31.*p.y+t*2.);
  d+=waves*.0035;
  float foam=1.-smoothstep(.006,.023,d);
  foam+=.8*smoothstep(.84,.98,sin(d*147.-t*2.3))*smoothstep(.084,.008,d);
  vec3 n=normalize(normalV);
  vec3 reflectRay=reflect(-eye,n);
  float spec=pow(max(0.,dot(normalize(vec3(-.5,.85,.33)),reflectRay)),32.);
  float fr=pow(clamp(1.-dot(eye,n),0.,1.),2.6);
  vec3 c=mix(vec3(.05,.41,.79),vec3(.05,.86,.88),.5+.5*n.y);
  c=mix(c,vec3(.29,1.,.91),.80*(1.-smoothstep(.018,.11,d)));
  c=mix(c,tint,.36);c+=.04*waves*.37;
  vec2 grid=vec2(atan(p.z,p.x),p.y)*vec2(33.,53.);
  vec2 q=floor(grid);float rnd=h(q);
  vec2 l=fract(grid)-.5;
  float dots=smoothstep(1.,.23,length(l*vec2(2.2,8.)))*step(.72,rnd)*(.58+.42*sin(t*2.5+rnd*92.));
  c+=vec3(.7,.95,1.)*(spec*.85+fr*.71+dots*.38);
  gl_FragColor=vec4(mix(c,vec3(.84,1.,1.),clamp(foam,0.,1.)),1.);
 }`,Pw=`
 float hash(vec2 p){vec3 v=fract(vec3(p.xyx)*.1031);v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);}
 void main(){
  vec2 p=uv0;vec2 xy=(p-.5)*res/min(res.x,res.y);
  vec3 c=mix(vec3(.72,.47,.85),vec3(1.,.77,.55),smoothstep(.05,.48,p.y));
  c=mix(c,vec3(.27,.65,1.),smoothstep(.42,1.,p.y));
  c=mix(c,vec3(.16,.21,.66),smoothstep(.6,1.,p.y)*.65);
  vec2 ray=xy-vec2(-.29,.25);
  float a=atan(ray.y,ray.x);
  c+=vec3(1.,.6,.39)*(.32*exp(-3.5*length(ray))+.035*sin(a*22.+time*.12)+.018*sin(a*33.));
  c+=.16*exp(-dot(xy,xy)*3.);
  c+=vec3(1.,.94,.59)*smoothstep(.095,.092,length(ray))*.85;
  c+=vec3(.95,.91,.61)*smoothstep(.10,.085,length(ray))*.3;
  c+=.035*(hash(floor(res*p))-.5);
  gl_FragColor=vec4(c,1.);
 }`,jr=16755222,uv=3154231,fv=16768906,em=16774108,tm=15540802,mv=556799;function js(r){let e=r?mv:tm,t=r?1522056:9116472;return Gt(({box:n,ball:i,cone:s,rod:a,poly:o})=>{s(7754074,0,.09,0,.66,.75,.18,9),s(fv,0,.17,0,.62,.65,.13,10);function l(c,h,u,f,d=!0){s(11628117,c,u*.24,h,f*1.07,f*1.34,u*.45),s(em,c,u*.62,h,f*.95,f*1.07,u*.84);for(let p of[0,gt*.5,gt,gt*1.5])n(uv,c+le(p)*f,u*.84,h+Be(p)*f,f*.37,u*.18,.024,0,0,p);if(s(fv,c,u-.06,h,f*1.22,f,.13),s(t,c,u+.034,h,f*1.34,f*1.38,.097),d)s(e,c,u+f*.95,h,.03,f*1.42,f*1.94),s(jr,c,u+.07,h,f*1.37,f*1.46,.051),s(t,c,u+f*1.08,h,f*.62,f*.85,.08),s(e,c,u+f*1.64,h,.019,f*.83,f*1.26),i(jr,c,u+f*2.3,h,f*.23);else for(let p=0;p<6;p++){let v=Qe*p/6;n(em,c+le(v)*f,u+.15,h+Be(v)*f,f*.65,.18,f*.52,0,0,v)}}n(em,0,.41,.19,.89,.57,.61,.041),n(t,0,.687,.33,.8,.097,.38);for(let c of[-1,1])l(c*.364,.27,.746,.165),l(c*.31,-.27,1.02,.15,!1),n(e,c*.226,.46,.51,.102,.31,.046),n(jr,c*.226,.477,.538,.071,.064,.021,0,0,0,.72);l(0,-.15,1.27,.295),o(7226177,[[-.185,0],[.185,0],[.185,.24],[0,.377],[-.185,.24]],.06,0,.18,.506),o(uv,[[-.124,0],[.124,0],[.124,.212],[0,.311],[-.124,.212]],.04,0,.19,.552),n(jr,0,.596,.562,.136,.136,.042,0,0,0,.785),a(6895665,[0,1.84,-.15],[0,2.39,-.15],.024),i(jr,0,2.38,-.15,.054),o(e,[[0,0],[.21,.038],[.54,-.022],[.4,-.139],[.56,-.267],[.29,-.222],[0,-.26]],.043,0,2.33,-.15,.008,0,-.18)})}function Lw(r){return Gt(({cone:e,ball:t})=>{e(7684652,0,.125,0,.043,.06,.23,6);for(let n=0;n<3;n++)e([548695,37734,7916345][n],0,.32+n*.145,0,.006,.21-n*.033,.385,7)})}function uh(){return Gt(({box:r,poly:e})=>{r(16769454,0,.155,0,.39,.28,.33),e(15419939,[[-.28,0],[.28,0],[0,.24]],.455,0,.293,0),r(7681583,0,.114,.17,.092,.19,.02),r(16764551,.11,.46,.055,.069,.198,.072)})}function dv(r,e,t=fi){let n=new ue.Group;return n.position.copy(e).multiplyScalar(t),n.quaternion.setFromUnitVectors(pv,e),r.add(n),n}var Kf=[[1.12,-.72,.395],[-.04,-.76,.28],[-.22,.59,.29],[.14,1.9,.28],[-.28,3.11,.32],[.21,4.24,.29],[-1.05,.68,.38],[-.48,-1.75,.27],[.66,1.02,.22],[.81,2.36,.33],[.43,-1.09,.14],[-.98,2.45,.16],[-.82,-.58,.16],[-.2,-.04,.124],[.27,.48,.09]];function Dw(r,e){let t=r*fi;return Gt(({cone:n,ball:i,rod:s})=>{let a=t*.175;n(9461836,0,-.035,0,t*.91,t*.99,.25,16),n(16757837,0,.027,0,t*.885,t,.143,16),n(10603817,0,.1,0,t*.866,t*.905,.089,16),i(10345010,0,.136,0,t*.87,t*.13,t*.87,20);for(let o=0;o<17;o++){let l=o*Qe/17,c=t*(.8+e()*.19),h=t*(.036+e()*.1);i(o%4?16766047:13669723,Be(l)*c,.029,le(l)*c,h,h*.56,h*.85,6)}for(let o=0;o<24;o++){let l=o*Qe/24,c=t*(.51+e()*.255);i([16769598,5812781,15531968,7191336][o%4],Be(l)*c,.15+t*.068,le(l)*c,.042,.049,.042,5)}})}function xv(r){let e=new ue.Scene,t=new ue.PerspectiveCamera(32,1,.5,85),n=new ue.Group,i=Ot(9763);e.add(n);let s=pn(e,Pw),a=$f(r,e,2.12),o=Kf.map(([g,b,w])=>Q0(g,b)),l=o.map((g,b)=>new ue.Vector4(g.x,g.y,g.z,Kf[b][2]*.974)),c={tint:{value:Bt(0,.61,1)},t:{value:0},islands:{value:l}},h=ci(n,new ue.SphereGeometry(fi,120,80),new ue.ShaderMaterial({vertexShader:Rw,fragmentShader:Iw,uniforms:c})),u=hi(17),f=Lw(),d=uh(),p=js(!0),v=js(!1),x=[];for(let g=0;g<o.length;g++){let b=o[g],w=Kf[g][2],C=dv(n,b);if(ui(C,Dw(w,i),u),g<6){let I=g===0?1.23:.81,V=ui(C,g===0?p:v,u);V.position.y=.15+w*fi*.115,V.rotation.y=.12,V.scale.setScalar(I),x.push({group:C,fort:V,scale:I,p:b,hp:g===0?0:3,max:3,hit:-10,idx:g,pt:new ue.Vector2,visible:!1})}else if(w>.17){let I=ui(C,d,u);if(I.position.y=.15+w*fi*.116,g===9||g===6)for(let V=0;V<2;V++){let J=ui(C,d,u);J.position.set(V?.39:-.39,.21,.28),J.rotation.y=V?.33:-.5,J.scale.setScalar(.8)}}let D=g===0?14:8;for(let I=0;I<D;I++){let V=(I+.58)*Qe/D,J=fi*w*(.6+.135*i());if(g<6&&le(V)>.85)continue;let ce=ui(C,f,u);ce.position.set(Be(V)*J,.13+w*.24,le(V)*J),ce.scale.setScalar(w*2.15+.53*i()),ce.rotation.z=-Be(V)*.16,ce.rotation.x=le(V)*.16}}let m=Gt(({box:g,poly:b,rod:w,cone:C,ball:D})=>{b(9253927,[[-.38,.11],[-.27,-.14],[.23,-.14],[.39,.11]],.32,0,0,0,.045),g(jr,0,.11,0,.84,.05,.43,.025),w(5581344,[-.05,.12,0],[-.05,.89,0],.032),b(16776682,[[-.01,.73],[.34,.2],[.01,.18]],.035,0,0,0,.013),b(16776682,[[-.1,.73],[-.32,.21],[-.1,.18]],.035,0,0,0,.013),b(tm,[[-.03,.9],[.29,.84],[-.03,.75]],.05,0,0,0);for(let I=0;I<7;I++)for(let V of[-1,1])D(13959167,-.27-I*.12,.007,V*(.19+I*.033),.074-I*.007,.032,.05)}),_=Array.from({length:4},(g,b)=>{let w=dv(n,Q0(.18,b*Qe/4-.23),fi+.015),C=ui(w,m,u);return C.scale.setScalar(.8),{parent:w,boatM:C}}),y=[],S=Gt(({ball:g})=>{for(let b=0;b<9;b++){let w=b/4-1,C=.18+.24*i();g(16773618,w,.04+(1-w*w)*.27,i()*.23,C*1.35,C,C*1.2,11)}});for(let g=0;g<18;g++){let b=ui(e,S,u,!1,!1);b.scale.set(.54+i()*1.54,.68+i()*1.06,.98),b.rotation.z=i()*.54-.27,b.position.set((g%2?-1:1)*(3.3+i()*12),-8.1+i()*16,-4-i()*8),y.push({cl:b,x:b.position.x})}let E=Gt(({cone:g,ball:b,rod:w,box:C})=>{b(16728616,0,.78,0,.385,.457,.385,16),g(16356639,0,.44,0,.298,.13,.345,14);for(let D=0;D<5;D++){let I=D*Qe/5;b(16764729,.172*Be(I),.76,.172*le(I),.23,.48,.23,9),w(7812649,[.104*Be(I),0,.104*le(I)],[.16*Be(I),.3,.16*le(I)],.012)}C(9584940,0,0,0,.221,.176,.23,.02),C(jr,0,.089,0,.252,.033,.249)}),T=ui(e,E,u,!1,!1),U=Yi(),B=ei(e,U,16763756,0,0,0,1,1,0),A=.13,M=.245,N=.074,k=null,X=0,q=1,G=0,$=[],_e=[],W=0,te=-1,j=0,Y=St(e,new ue.BoxGeometry,new ue.MeshPhongMaterial({shininess:18}),640),Me=15,be=0,Ae=0,Ge=0;function Q(){be=r.w,Ae=r.h;let g=Ze(be*.337,Ae*(r.clean?.249:.216));t.fov=2*Math.atan(Ae*.5/g*(fi/sv(Me*Me-fi*fi)))*180/gt,t.aspect=be/Ae,t.updateProjectionMatrix(),s.res.value.set(be,Ae)}function oe(){n.rotation.set(M,A,-.13,"ZXY"),n.updateMatrixWorld(!0);for(let g of x){let b=g.group.localToWorld(Bt(0,.79,0)),[w,C]=Un(b,t,be,Ae);g.pt.set(w,C),g.visible=b.z>.3}}let ee=[];for(let g of[-1,1]){let b=n.clone(),w=b.children[0];w.material=h.material.clone(),w.material.uniforms.tint.value=g<0?Bt(.82,.17,.98):Bt(.02,.95,.51),e.add(b),ee.push({moon:b,i:g,ocean:w})}let ie=x[0],ne=[],pe=!1,Ue=0,Ne=0,me=!1,L=null,xe=0,ve=0;function Ee(){r.tools(j?[]:[["Send "+(me?"all":"\xBD"),()=>{me=!me,Ee()},!0,"Toggle sending half or all but one troop"],["Find rival",()=>{let g=x.filter(b=>!b.ally).sort((b,w)=>b.hp-w.hp)[0];g&&(L=g)}]])}function Te(g){ve=g,ie=x[0],j=0,Ue=5,Ne=0,L=null,pe=!1,ne=[],A=.13,M=.245,N=.055;let b=Ze(8,q-1);for(let w of x)w.ally=!w.idx,w.fort.geometry=w.ally?p:v,w.hp=w.ally?26+(r.gain?6:0)+(g===1?7:0):[0,5,9,11,14,8][w.idx]+b+(g===1?2:0);c.tint.value.copy(g?ee.find(w=>w.i===g).ocean.material.uniforms.tint.value:Bt(0,.61,1)),me=!1,r.hint("Tap a red fort to send half. Drag to spin the world."),Ee()}Te(0);function se(g,b){if(g.hp<2){g.ally&&r.say("Let your garrison grow",.7);return}let w=g.ally&&me?g.hp-1:It(g.hp/2);g.hp-=w,ne.push({a:g,b,n:w,ally:g.ally,t:G,travel:.52+.33*g.p.angleTo(b.p)}),pe=!0}function we(g){let b=g.b,w=g.ally!==b.ally&&g.n>b.hp;b.ally===g.ally?b.hp+=g.n:w?(b.hp=g.n-b.hp,b.ally=g.ally,b.fort.geometry=b.ally?p:v,b.ally?(X++,r.mark(X),r.say("Fort captured!",.85)):(r.say("Fort lost!",.91),b===ie&&(ie=x.find(D=>D.ally)))):b.hp-=g.n,b.hit=G;let C=b.group.localToWorld(Bt(0,.9,0));$.push({t:G-.16,aim:C,from:C,won:w}),x.every(D=>D.ally)&&!ne.some(D=>!D.ally)?(j=G,ne=[],Ee(),r.say("World "+q+" united!",1.25),r.hint("Pick your next world. Jade starts with more troops.")):!x.some(D=>D.ally)&&!ne.some(D=>D.ally)&&(pe=!1,r.prompt("The red fleet prevailed",X+" forts captured. Leave a reserve to defend home.",[["Retry world "+q,()=>Te(ve)]])),ie||(ie=x.find(D=>D.ally))}function ye(g,b,w){if(j){if(g==="down"&&xe>.92){let C=ee.find(D=>Math.hypot(b-D.x,w-D.y)<.218*Ze(be,Ae));C&&(q++,Te(C.i))}return}if(g==="down")k={x:b,y:w,dist:0},L=null;else if(k&&g==="move"){let C=b-k.x,D=w-k.y;k.dist+=dn(C)+dn(D),A+=C/Ze(be,Ae)*4.3,M=Ye(M+D/Ze(be,Ae)*2,-.68,1.18),N=Ye(C*.012,-1.5,1.5),k.x=b,k.y=w}else if(k){if(k.dist<15&&g==="up"){let C=x.filter(D=>D.visible).sort((D,I)=>D.pt.distanceTo({x:b,y:w})-I.pt.distanceTo({x:b,y:w}))[0];C&&C.pt.distanceTo({x:b,y:w})<it(38,Ze(be,Ae)*.127)?C.ally?(ie=C,r.hint("Gold ring is your source. Attack a smaller red fort.")):ie&&(se(ie,C),r.hint("Select a blue fort, then attack red. Drag to spin.")):r.hint("Tap a numbered fort or drag the globe.",1.7)}k=null}}function R(g,b){G=b,s.time.value=G,c.t.value=G,xe=Ye(xe+g*(j?.76:-1.27));let w=Ks(xe);n.scale.setScalar(1-.64*w),n.position.y=w*1.66;for(let I of ee){let{moon:V,i:J,ocean:ce}=I;V.visible=w>.01,V.scale.setScalar(.405*w),V.position.set(J*(2.55+5*(1-w)),-1.91+.14*le(G*1.66+J),0),V.rotation.y=G*.4*J,V.rotation.z=.25*J,ce.material.uniforms.t.value=G}if(!k)if(L){let[I,V]=Kf[L.idx],J=-V-A;A+=Math.atan2(le(J),Be(J))*(1-yt(-6*g)),M=Ut(M,I,1-yt(-6*g)),N=0}else N=Ut(N,j?.59:pe?0:.016,1-yt(-4*g)),A+=N*g;if(pe&&!j){if(Ne+=g,Ue-=g,Ne>=1){Ne--;for(let I of x){let V=I.ally?I.idx===0?3:2:I.idx===4?2:q>2?1:+(It(G)%2===0);I.hp<80&&(I.hp+=V)}}if(Ue<=0){Ue=it(2.3,5.4-.48*q);let I=x.filter(J=>!J.ally).sort((J,ce)=>ce.hp-J.hp)[0],V=x.filter(J=>J.ally).sort((J,ce)=>J.hp-ce.hp)[0];V&&I&&I.hp>4&&(se(I,V),r.say("Red fleet inbound",.82))}}t.position.set(0,.07+le(G*.69)*.06,Me),t.lookAt(0,.36,0),t.updateMatrixWorld(!0),oe();for(let I of ne.slice())G-I.t>=I.travel&&!j&&(ne.splice(ne.indexOf(I),1),we(I));for(let[I,{parent:V,boatM:J}]of _.entries()){let ce=I*Qe/4-.23+G*.115,F=Q0(.28+le(ce*3+.3)*.112,ce);V.position.copy(F).multiplyScalar(fi+.023),V.quaternion.setFromUnitVectors(pv,F),J.rotation.set(.58+le(G*3)*.08,ce,.11*le(G*2.63))}for(let[I,{cl:V,x:J}]of y.entries())V.position.x=J+le(G*.21+I)*1.6;T.position.set(3.4+le(G*.48)*.34,3.97+le(G*1.12)*.29,.4+Be(G*.5)),T.rotation.z=le(G*.9)*.15;for(let I of x)I.fort.scale.setScalar(I.scale*(1+le((G-I.hit)*22)*yt(-7*(G-I.hit))*.21));for(let I of $)if(!I.fired&&G-I.t>.155){I.fired=!0,B.position.copy(I.aim),B.scale.setScalar(2),B.material.opacity=1.35;for(let V=0;V<(I.won?88:36);V++){let J=Bt(i()-.5,i()-.5,i()-.47).normalize();_e.push({p:I.aim.clone(),v:J.multiplyScalar(1.4+i()*3.2),sz:.042+i()*.135,col:[jr,16777162,I.won?mv:tm,16746294][V%4],age:0})}}B.material.opacity*=yt(-8*g),Y.clear();for(let I of _e){I.age+=g,I.v.y-=5*g,I.p.addScaledVector(I.v,g);let V=I.sz*Ye(1-I.age);Y.put(...I.p.toArray(),V,V*1.6,V*.7,I.age*8,I.sz*12,I.age*14,I.col)}Y.update(),_e=_e.filter(I=>I.age<1),r.renderer.render(e,t);let C=r.ctx,D=Ye(Ze(be,Ae)/390,.75,1.45);if(j){C.save(),C.globalAlpha=w;for(let I of ee){let[V,J]=Un(I.moon.position,t,be,Ae);I.x=V,I.y=J;let ce=Ze(Ae-37,J+Ze(be,Ae)*.199);Yt(C,I.i<0?"Violet":"Jade",V,ce,D*21,"#fff"),Yt(C,I.i<0?"Lean start":"Army bonus",V,ce+D*22,D*14,"#fff4a0")}C.restore(),r.score("United",q),r.stat("Choose a world");return}for(let I of ne){let V=Ye((G-I.t)/I.travel),J=I.a.p.clone().cross(I.b.p).normalize(),ce=I.a.p.angleTo(I.b.p);for(let F=5;F>=0;F--){let H=it(0,V-F*.027),Se=n.localToWorld(I.a.p.clone().applyAxisAngle(J,H*ce).multiplyScalar(fi+.57+le(gt*H)*.89));if(Se.z<-.4)continue;let[he,Re]=Un(Se,t,be,Ae);C.beginPath(),C.arc(he,Re,D*(F?6-F*.68:13),0,Qe),C.lineWidth=1.6,C.strokeStyle="#fffebf",C.stroke(),C.fillStyle=I.ally?"#1767ed":"#db1d43",C.fill(),F||Yt(C,I.n,he,Re+1,D*14)}}for(let I of x)if(I.visible){let V=I.pt.x,J=I.pt.y;C.save(),C.translate(V,J),C.scale(D,D),C.fillStyle=I.ally?"#0755cb":"#bc1735",C.beginPath(),C.roundRect(-20,-14,40,28,14),C.fill(),C.lineWidth=I===ie?4:2,C.strokeStyle=I===ie?"#ffdf48":"#fff",C.stroke(),Yt(C,I.hp,0,1,18,"white",I.ally?"#003c93":"#971234"),C.restore()}for(let I of $){let V=Ye((G-I.t)/.18),J=Un(I.from,t,be,Ae),ce=Un(I.aim,t,be,Ae);if(C.save(),C.globalCompositeOperation="lighter",V<1){let F,H;for(let Se=0;Se<=12;Se++){let he=it(0,V-(12-Se)*.025);F=Ut(J[0],ce[0],he),H=Ut(J[1],ce[1],he)-le(he*gt)*Ze(be,Ae)*.18,C.fillStyle="#ffc12f",C.beginPath(),C.arc(F,H,D*(.5+Se*.42),0,Qe),C.fill()}zt(C,F,H,D*36,"#ffd214")}else{let F=Ye((G-I.t-.18)*2.4);C.globalAlpha=1-F,Tt(C,...ce.slice(0,2),D*52*(1-F),"#ffbd59",.49),C.beginPath(),C.arc(ce[0],ce[1],D*(17+F*44),0,Qe),C.strokeStyle="#ffef9f",C.lineWidth=3*D,C.stroke()}C.restore()}$=$.filter(I=>G-I.t<.65),r.score("Blue forts",x.filter(I=>I.ally).length+"/6"),r.stat("World "+q+" \xB7 Send "+(ie?me?it(0,ie.hp-1):It(ie.hp/2):0))}return{scene:e,frame:R,resize:Q,input:ye,cancel(){k=null},leave(){a.shadow.dispose()}}}var Uw=`
 uniform float thaw;
 float noise(vec2 p){vec3 q=fract(p.xyx*vec3(.097,.132,.141));q+=dot(q,q.zyx+32.);return fract((q.x+q.y)*q.z);}
 void main(){
  vec2 a=uv0*res/res.y;
  float h=uv0.y;
  vec2 p=(uv0-.5)*res/res.y;
  vec3 ice=mix(vec3(.23,.33,.77),vec3(.016,.047,.197),smoothstep(.02,.88,h));
  vec3 warm=mix(vec3(.981,.44,.66),vec3(1.,.827,.61),smoothstep(.0,.77,h));
  warm=mix(warm,vec3(.38,.74,1.),smoothstep(.658,1.04,h));
  vec3 c=mix(ice,warm,thaw);
  float x=9.*a.x+time*.65;
  float wave=.15*sin(x*.45+sin(x)*.52)+.05*cos(x*1.5-time*.2);
  float f=h-.724-wave;
  float band=exp(-abs(f-.01)*20.)*.42+exp(-abs(f-.06)*10.)*.25;
  float curtain=.85+.11*sin(x*21.+time*.6)+.08*sin(x*42.+time*1.3);
  c+=mix(vec3(.12,.95,.83),vec3(.32,.22,.97),.5+.5*sin(x*.84))*band*curtain*(1.-thaw);
  float d=length(p-vec2(-.164,.271));
  c+=mix(vec3(.57,.9,.99),vec3(1.,.79,.37),thaw)*(.52*exp(-d*8.)+.35*exp(-abs(d-.064)*90.));
  c=mix(c,vec3(.98,1.,1.),1.-smoothstep(.06,.062,d));
  float st=noise(floor(a*46.));
  float s=exp(-41.*length(fract(a*46.)-.5));
  c+=s*step(.67,st)*(1.-thaw)*2.;
  c+=.013*noise(uv0*res);
  gl_FragColor=vec4(c,1.);
 }`,Nw=`varying vec3 N,V,L;varying float phase;void main(){
 mat4 m=modelViewMatrix*instanceMatrix;vec4 p=m*vec4(position,1.);
 N=normalize(mat3(m)*normal);V=p.xyz;L=position;phase=instanceColor.r;gl_Position=projectionMatrix*p;
}`,Fw=`varying vec3 N,V,L;varying float phase;uniform float t;
void main(){
 vec3 n=normalize(N);vec3 eye=vec3(0.,0.,1.);
 float f=pow(1.-clamp(dot(eye,n),0.,1.),2.4);
 float swirl=sin(dot(L,vec3(5.,-4.,2.))+phase*20.);
 float crack=abs(sin(dot(L,vec3(6.,-8.,-4.))+swirl*.57+phase*50.));
 vec3 c=mix(vec3(.074,.236,.76),vec3(.16,.89,1.),.44+L.y*.77+n.y*.19);
 c+=.21*swirl*vec3(.19,.8,.76)+vec3(.7,.89,1.)*(.52*f+.24*pow(1.-crack,11.));
 float edge=max(abs(L.x),abs(L.z));
 c+=vec3(.29,.46,.53)*smoothstep(.408,.485,edge)*smoothstep(-.38,.42,L.y);
 c+=vec3(.13,.17,.22)*smoothstep(.362,.45,L.y);
 float sheen=dot(V.xy,vec2(.57,.31))+t*.8+swirl*.085;
 c+=vec3(.41,.54,.77)*smoothstep(.938,.997,sin(sheen))+.73*pow(max(0.,dot(n,normalize(vec3(-.42,.61,.89)))),20.);
 gl_FragColor=vec4(c,1.);
}`;function gv(r){return Gt(({cone:e,ball:t,rod:n})=>{if(e(r?3555720:10831146,0,.41,0,.064,.137,.77,7),r)for(let i=0;i<3;i++)e(1271457,0,.58+i*.277,0,.013,.525-i*.106,.616,7),e(14811135,0,.74+i*.277,0,.02,.49-i*.08,.657,7);else{let i=Ot(377);for(let s=0;s<16;s++){let a=s*2.39,o=i()*.452,l=.667+i()*.49;t([6539314,1149016,9755683,5553693][s%4],Be(a)*o,l,le(a)*o,.27,.319,.272,7)}for(let s=0;s<7;s++)t(16730408,le(s*2.23)*.5,1.02+.18*le(s*1.4),Be(s*2.23)*.5,.09,.108,.09,7)}})}function Bw(){let r=Ot(9);return Gt(({ball:e,cone:t,rod:n})=>{t(8535622,0,.443,0,.092,.162,.923,7);for(let i=0;i<5;i++){let s=Be(i*Qe/5)*.394,a=le(i*Qe/5)*.393;n(9194297,[0,.522,0],[s,1.04,a],.094,.058)}for(let i=0;i<19;i++){let s=i*2.43,a=r()*.673;e([16735394,16762064,16744107,16753597][i%4],a*Be(s),1.397-a*.56+r()*.18,a*le(s),.345,.323,.317,8)}})}function Ow(){return Gt(({box:r,poly:e})=>{r(9547483,0,.155,0,.39,.28,.33),e(4417976,[[-.28,0],[.28,0],[0,.24]],.455,0,.293,0);for(let t of[-1,1])r(16121087,.148*t,.449,0,.387,.063,.502,.017,0,0,-.714*t);r(2700658,0,.114,.17,.092,.19,.02),r(6653119,.11,.46,.055,.069,.198,.072)})}function vv(r){let e=r.recall("gardens",0),t=r.ctx,n=new ue.Scene,i=new ue.OrthographicCamera(-6,6,6,-6,.25,100),s=Ot(914+e*317),a=$f(r,n,1.72),o=pn(n,Uw,{thaw:{value:0}});a.position.set(-5,9,6);let l=new ue.MeshPhongMaterial({shininess:18}),c=hi(27),h={t:{value:0}},u=new ue.ShaderMaterial({uniforms:h,vertexShader:Nw,fragmentShader:Fw}),f=[];function d(g,b,w,C=!0){let D=St(n,g,b,w);return f.push(D),D.obj.castShadow=D.obj.receiveShadow=C,D}let p=Kr(.991,1,.991,.066),v=d(p,l,330),x=d(p,u,90,!1),m=d(p,l,90),_=d(gv(!0),c,45),y=d(gv(!1),c,45),S=d(Bw(),c,34),E=d(uh(),c,20),T=d(Ow(),c,20),U=d(new ue.OctahedronGeometry(.53),u,56,!1),B=d(new ue.OctahedronGeometry(.28),new ue.MeshBasicMaterial,1100,!1),A=d(new ue.IcosahedronGeometry(.072,0),new ue.MeshBasicMaterial,930,!1),M=d(new ue.IcosahedronGeometry(1,1),new ue.MeshLambertMaterial({flatShading:!0}),180,!1),N=d(new ue.DodecahedronGeometry(.106),l,218),k=d(new ue.BoxGeometry,new ue.MeshBasicMaterial,55,!1),X=d(new ue.IcosahedronGeometry(.083,0),new ue.MeshBasicMaterial,88,!1),q=ui(n,js(!0),c),G=ui(n,js(!0),new ue.MeshPhongMaterial({color:10020863,specular:7532543,shininess:54,flatShading:!0})),$=Yi(),_e=ei(n,$,16580543,0,1,0,9,9,0),W,te,j,Y=0,Me=.59,be=.524,Ae=0,Ge=0,Q=-10,oe=0,ee=!1,ie=0,ne=[],pe=[],Ue=[],Ne=[];for(let g=-4;g<=4;g++)for(let b=-4;b<=4;b++){let w=Math.hypot(b,g);if(w>4.86||w>4.1&&s()<.24&&!(b===2&&g===4))continue;let C=dn(b)<=1&&dn(g)<=1?.68:w<3.3?.37:w<4?.12:-.17,D=w<1.86||b===0&&g>0||g===1&&b>0,I=b===2&&g>=1?"river":b===1&&g===1||D?"road":(b+2*g+39)%5===0&&w<4.12?"house":s()<.599?"tree":"small";ne.push({x:b,z:g,ht:C,d:w,nd:s(),s:.89+s()*.43,type:I,spring:-1,pt:[0,0],h:2+It((5-w)*.6+s()*.99)})}for(let g=0;g<219;g++)Ue.push({x:(s()-.5)*21,y:s()*19,z:(s()-.5)*17,r:.15+s()*.68});for(let g=0;g<24;g++)Ne.push({x:(g%2?1:-1)*(8+s()*8),y:-3+s()*4,z:s()*14-9,s:s()*.81+.36});function me(){W=r.w,te=r.h,j=Ze(W/11.66,te/(r.clean?12.2:14.1)),o.res.value.set(W,te)}function L(g){g.spring=Y+.001,Q=Y;for(let b=0;b<13;b++){let w=s()*Qe,C=s()*4;pe.push({x:g.x,y:g.ht+.21,z:g.z,u:C*Be(w),v:C*le(w),dy:s()*5+2,age:0,r:.19+s()*.54,ice:b%3})}}let xe=5+Number(r.gain),ve=[],Ee=[],Te=!1,se=!1;function we(g,b){let w=null,C=2.17;for(let V of ne)if(V.spring<0){let J=Math.hypot(g-V.pt[0],b-V.pt[1])/j;J<C&&(C=J,w=V)}if(!w)return[];let D=w.type==="house"?2.33:w.type==="tree"?2.25:2.02,I=ne.filter(V=>V.spring<0&&Math.hypot(w.x-V.x,w.z-V.z)<=D);if(I.some(V=>V.type==="river"))for(let V of ne)V.spring<0&&V.type==="river"&&!I.includes(V)&&I.push(V);return I}function ye(g,b,w){if(se||!xe)return;if(g!=="up"){ve=we(b,w),Te=!0;return}if(!ve.length||!Te)return;Te=!1,xe--,Ee.push(ve);for(let I of ve)L(I);let C=ve.length;ve=[];let D=ne.filter(I=>I.spring<0);if(D.length<=Math.floor(ne.length*.14)){for(let I of D)L(I);Ge=Y,se=!0,r.mark(100),r.store("gardens",e+1),r.say("Spring returns!",1.45),r.hint("Your kingdom has grown. A new island awaits."),r.tools([["Island "+(e+2)+"  \u2192",r.retry,!0]])}else r.mark(Math.round(100*(1-D.length/ne.length))),xe?r.say("+"+C+" tiles",.57):(r.hint("Reach 86% to start the final thaw. Try covering more fresh ground."),r.say("Out of springs"))}r.tools([["Undo planting",()=>{if(!Ee.length||se)return;let g=Ee.pop();for(let b of g)b.spring=-1;xe++,r.hint("Hold to preview. Release to plant. Reach 86%.")}]]),r.hint("Hold to preview. Release to plant. Reach 86%.");function R(g,b){Y=b,h.t.value=Y,o.time.value=Y;let w=ne.filter(F=>F.spring>=0).length/ne.length;Ae=Ut(Ae,w,1-yt(-g*4.4)),o.thaw.value=Ae;let C=Ge?Y-Ge:0;ie=Ut(ie,Ge?1:0,1-yt(-g*3.5));let D=1+(r.reduced?0:.054*ie+.026*yt(-it(0,Y-Q)*7)),I=j*D;i.left=-W/(I*2),i.right=-i.left,i.top=te/(I*2),i.bottom=-i.top,i.updateProjectionMatrix(),Me=.657+.09*le(Y*.5)+(r.reduced?0:-.206*ie+.068*le(C*.96)),be=.621-.212*ie+.032*le(Y*.38);let V=-.12+ie*.52;i.position.set(20*Be(be)*le(Me),20*le(be)+V,20*Be(be)*Be(Me)),i.lookAt(0,V,0),i.updateMatrixWorld();for(let F of f)F.clear();let J=Ks(Ye((Ae-.21)/.63)),ce=1.64+.34*ie+.33*yt(-C*4)*le(C*9);q.visible=J>0,G.visible=J<1,q.scale.setScalar(it(.01,ce*J)),G.scale.setScalar(it(.01,ce*(1-J)));for(let F of[G,q])F.rotation.y=Me*.86,F.position.set(0,.65,0);_e.position.set(1.5,2.1,1.8),_e.material.opacity=Ge?1.3*yt(-C*4):0;for(let F of ne){let{x:H,z:Se,d:he,ht:Re,nd:Le,type:z}=F,Pe=F.spring<0?0:Ye((Y-F.spring)*2.14),Ie=Ks(Pe),re=le(gt*Pe),fe=Re+.28*re;F.pt=Un(Bt(H,fe+.135,Se),i,W,r.h);let ae=fe-.632;for(let De=0;De<F.h;De++){let He=De===0?Ie>.4?13203246:4548024:De===1?Ie>.29?9718839:3554693:Ie>.55?6698823:2040924;v.put(H,ae-De*.96,Se,.994,.989,.995,0,0,0,He)}if(m.put(H,fe-.096,Se,1,.325,1,0,0,0,Ie>.13?z==="road"?16368738:Le>.5?9165352:11724087:3985148),Pe<1&&x.put(H,fe+.19+.08*re,Se,1-Ie,.545*(1-Ie),1-Ie,0,0,0,new ue.Color(Le,.7,1)),z==="river"&&Ie>.12){k.put(H,fe+.117,Se,1,.115,1.023,0,0,0,708095);let He=Se===4?2.79:Ie*.42;if(k.put(H,fe+.15-He*.5,Se+.502,.991,He,.095,0,0,0,708095),Se===2){for(let ze=-2;ze<=2;ze++)k.put(H+ze*.322,fe+.27,Se,.292,.137,.67,0,0,0,12279334);for(let ze of[-1,1])k.put(H,fe+.366,Se+.303*ze,1.53,.122,.095,0,0,0,16225574)}else for(let ze=0;ze<4;ze++)k.put(H+.34*le(ze*5+Se),fe+.185,Se+.45-(Y*1.52+ze*.275)%1*.904,.17,.036,.059,0,.13,0,11730175);if(Se===4)for(let ze=0;ze<17;ze++){let et=.453*le(ze*5),Zt=(ze*.391+Y*(.86+.14*le(ze)))%1;k.put(H+et,fe-.36-Zt*1.94,Se+.544,.103,.8+.25*le(ze),.097,0,0,0,ze%3?2550527:10223103),X.put(H+et,fe+.127+le(Y*6+ze)*.064,Se+.543,.89,.91,1,0,Y,0,15073274),X.put(H+et,fe-2.74-Zt*1.68,Se+.57,1-Zt,1-Zt,1-Zt,0,Y,0,5963775)}}if(z==="tree"||z==="house"){let De=F.s*(z==="house"?2.22:.832);if(Pe<1){let He=De*(1-Ie);(z==="tree"?_:T).put(H,fe+.391,Se,He,He,He,0,.22+Le*.6,0,16777215)}if(Pe>0){let He=De*Ze(Ie+.49*re,1+re*.44);(z==="tree"?Le<.45?S:y:E).put(H,fe+.077,Se,He,He,He,0,.22+Le*.6,.045*le(Y*2+Le*16),16777215)}}else if(z==="small"&&(Pe<1&&U.put(H,fe+.618,Se,.55*(1-Ie),(1-Ie)*1.26,.55*(1-Ie),.28,Le*2,.32,new ue.Color(Le,.7,1)),Pe>0))for(let De=0;De<4;De++){let He=Ie*(.74+Le*.54);N.put(H+.25*Be(De*1.52),fe+.13,Se+.28*le(De*1.52),He,He*1.48,He,0,0,0,[16725560,16764170,1483332,16777168][De])}}for(let F of Ue){let H=F.r*(.85+.38*Ae),Se=9-(F.y+Y*(1.65+F.r))%19;A.put(F.x+.52*le(Se+F.x),Se,F.z,H,H*(1-.56*Ae),H,0,Y+F.x,F.y+Y*2,Ae<F.r?14221055:16750265)}for(let F of pe){F.age+=g,F.x+=g*F.u,F.z+=g*F.v,F.y+=g*F.dy,F.dy-=g*11.4;let H=F.r*Ye(1-F.age*1.2);B.put(F.x,F.y,F.z,H,H*1.48,H,Y*7,F.age*6,F.v+Y*4,F.ice?F.u>0?5434623:16777215:16768580)}for(let F of Ne)for(let H=0;H<5;H++){let Se=F.s*(.7+.22*Be(H*4+F.z));M.put(F.x+(H-2)*F.s*.61*Be(Me)+le(Y*.257+F.z),F.y+Be(H)*.136,F.z-(H-2)*F.s*.61*le(Me),Se*1.46,Se*.64,Se*.86,0,H,0,Ae>.4?16773083:7570925)}pe=pe.filter(F=>F.age<.84);for(let F of f)F.update();r.renderer.render(n,i),t.save(),t.globalCompositeOperation="lighter";for(let F of ne){let H=F.spring>0?Ye(1-(Y-F.spring)*3.76):0;H>0&&(zt(t,...F.pt.slice(0,2),j*1.37,"#ffbc32",.33*H),Tt(t,...F.pt.slice(0,2),j*(.24+F.nd*.41)*H,"#fffeb8",.3+Y)),F.spring<0&&F.nd>.7&&Tt(t,F.pt[0],F.pt[1]-j*.41,j*.24*it(0,Be(Y*2+F.nd*32))**6,"#fbffff",.36)}t.restore();for(let F of ve)t.beginPath(),t.arc(F.pt[0],F.pt[1],j*.245,0,Qe),t.fillStyle="#ffc10cdd",t.fill(),t.strokeStyle="#fff",t.lineWidth=2,t.stroke();r.stat(ve.length?"+"+ve.length+" tiles":se?"Island "+(e+1):xe+" springs"),r.score("Thawed",Math.round(w*100)+"%")}return{scene:n,resize:me,input:ye,frame:R,cancel(){Te=!1,ve=[]},leave(){a.shadow.dispose()}}}var zw=`
uniform sampler2D field;
uniform vec2 texel,center;
uniform float scale,hit;
const float tau=6.283185;
float band(float d,float s){return 1.-smoothstep(s,s+.0016,abs(d));}
float tile(vec2 p){
 vec2 f=fract(p*vec2(10.,6.))-.5;
 return abs(abs(f.x)*.60+abs(f.y)-.32);
}
float rect(vec2 p,vec2 s,float blur){return 1.-smoothstep(0.,blur,max(abs(p.x)-s.x,abs(p.y)-s.y));}
vec3 vault(vec2 p){
 float r=length(p),a=atan(p.y,p.x);
 float sun=sin(30.*a+time*.3);
 float glass=sin(a*9.+time*.13)*.5+.5;
 float pat=clamp((.82-r)*.86,0.,1.);
 vec3 bg=mix(vec3(.022,.039,.105),vec3(.026,.29,.30),pat);
 bg+=.015*step(.05,tile(p))+.008*step(.1,tile(p));
 float radial=abs(fract(r*7.4+.3)-.5);
 float rays=band(sun,.038)*smoothstep(.31,.48,r)*.42;
 float line=band(radial,.006)*.28+band(r-.372,.001)+band(r-.357,.0006)+band(r-.208,.0007)+rays;
 float star=.275+.065*abs(cos(5.*a+.08*time))+.026*cos(10.*a+.16*time);
 line+=band(r-star,.001)+band(r-.39,.008)*step(.56,sin(a*80.+time*.08));
 bg+=line*(vec3(.12,.18,.135)+vec3(.4,.25,.045)*pow(glass,4.));
 bg+=vec3(.08,.27,.24)*exp(-abs(r-.365)*63.)*(.4+.6*sun*sun);
 return bg;
}
vec3 reflection(vec3 v,vec3 n,vec2 p){
 vec2 t=v.xy/(1.+v.z*.57)+p*.26;
 t.x+=.047*sin(14.*p.y+time); t.y+=.13*sin(t.x*3.+time*1.6)+.16*sin(p.x*8.+p.y*7.+time*1.25);
 float y=t.y+.22*t.x;
 vec3 gold=vec3(.95,.49,.026);
 vec3 col=mix(vec3(.35,.105,.008),gold,smoothstep(-1.05,-.25,y));
 col+=vec3(.27,.34,.045)*smoothstep(-.72,-.19,y);
 col=mix(col,vec3(.20,.058,.005),smoothstep(-.13,-.045,y));
 col=mix(col,vec3(.96,.46,.022),smoothstep(-.02,.33,y));
 col+=vec3(.32,.37,.09)*smoothstep(.12,.87,y);
 col+=vec3(.84,.71,.23)*exp(-abs(y+.16)*40.);
 col+=vec3(.56,.51,.18)*exp(-abs(y+.8)*8.);
 col+=vec3(.38,.41,.16)*exp(-abs(y-.85)*6.);
 vec2 u=mat2(.89,-.45,.45,.89)*t;
 float panel=rect(u-vec2(-.51,.51),vec2(.36,.19),.075)+.8*rect(u-vec2(-.51,.22),vec2(.36,.026),.035);
 panel+=rect(u-vec2(.85,-.14),vec2(.085,.5),.067)+rect(u-vec2(-.90,-.38),vec2(.055,.37),.05);
 col=mix(col,vec3(1.,1.,.93),min(1.,panel));
 col+=vec3(.88,.94,.8)*pow(max(0.,dot(v,normalize(vec3(-.45,.5,.7)))),40.);
 float fres=pow(1.-n.z,2.);
 col=mix(col,vec3(.41,.087,.0),.9*pow(fres,.5));
 col+=fres*vec3(1.3,1.1,.64);
 return col;
}
void main(){
 vec2 p=(uv0*res-center)/scale;
 vec2 h=texture2D(field,uv0).rg;
 vec2 sh=texture2D(field,uv0+vec2(-.011,.021)*scale/res).rg;
 vec3 bg=vault(p);
 bg*=1.-.8*smoothstep(.009,.35,sh.x+sh.y);
 bg+=vec3(.19,.083,.012)*smoothstep(.04,.34,h.x)+vec3(.53,.01,.05)*smoothstep(.01,.35,h.y);
 bg+=vec3(.46,.01,.03)*hit*length(uv0-.5);
 float z=max(h.x,h.y);
 if(z<.286){gl_FragColor=vec4(bg,1.);return;}
 vec2 grad;
 vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
 vec2 gx=texture2D(field,uv0-dx).rg-texture2D(field,uv0+dx).rg;
 vec2 gy=texture2D(field,uv0-dy).rg-texture2D(field,uv0+dy).rg;
 bool ruby=h.y>h.x;
 grad=ruby?vec2(gx.y,gy.y):vec2(gx.x,gy.x);
 grad*=scale/(res*texel)*.024;
 float g=length(grad);
 float curve=sqrt(max(.0001,(z-.32)/(.95+z)));
 vec3 n=normalize(vec3(grad/(g+.56),curve*1.36));
 vec3 v=reflect(normalize(vec3(p*.15,-1.)),n);
 vec3 col=reflection(v,n,p);
 if(ruby){
  float lit=pow(max(0.,dot(v,normalize(vec3(.28,.41,.75)))),24.);
  col=vec3(.31,.003,.062)+vec3(.74,.042,.065)*col.r+.74*col.bbb+lit;
  col+=vec3(.2,.06,.04)*pow(1.-n.z,3.);
 }
 float rim=1.-smoothstep(.31,.365,z);
 col+=rim*vec3(.88,.67,.38);
 gl_FragColor=vec4(mix(bg,col,smoothstep(.288,.325,z)),1.);
}`;function yv(r){let e=new ue.Scene,t=new ue.Scene,n=new ue.OrthographicCamera(-1,1,1,-1,.1,10);n.position.z=3;let i=r.renderer,s=r.ctx,a=Ot(4883),o=i.extensions.has("EXT_color_buffer_float"),l=new ue.WebGLRenderTarget(256,256,{type:o?ue.HalfFloatType:ue.UnsignedByteType,depthBuffer:!1}),c=pn(e,zw,{field:{value:l.texture},texel:{value:new ue.Vector2},center:{value:new ue.Vector2},scale:{value:1},hit:{value:0}}),h=St(t,new ue.PlaneGeometry(2,2),new ue.ShaderMaterial({transparent:!0,depthTest:!1,depthWrite:!1,blending:ue.AdditiveBlending,vertexShader:`varying vec2 p;varying vec3 tint;
  void main(){tint=instanceColor;p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;varying vec3 tint;void main(){
   float f=max(0.,1.-dot(p,p));gl_FragColor=vec4(tint*f*f*f,1.);
  }`}),260),u,f,d,p,v,x,m,_=new ue.Color(1,0,0),y=new ue.Color(0,1,0),S=new ue.Color(.46,0,0),E=0,T=0,U=0,B=0,A=!1,M=0,N=0,k=0,X=0,q=0,G=0,$=0,_e=0,W=0,te=0,j=14,Y=0,Me=-1,be=!1,Ae=0,Ge=0,Q=0,oe=()=>it(9,19-G*1.6)+(r.gain?4:0)+Ge;function ee(se){G++,te=0,_e=0,W=0,A=!1,be=!1,Y=0,E=U=T=B=M=N=0,X=0,q=0,Ae=se===1?2:0,Ge=se===2?4:0,Q=se===0?.034:0,j=Ze(23,14+G*2),me(),r.hint("Absorb small drops to unlock the bigger ones.")}let ie=[],ne=[],pe=[],Ue=[],Ne=[];for(let se=0;se<6;se++)Ne.push({x:E,y:T,vx:0,vy:0});function me(){ie.length=ne.length=0;for(let se=0;se<15;se++){let we=se/15,ye=.4+we*Qe+G*1.52,R=se%3===1?.65:.98,g=(se+G)%5===1?3:(se+G)%5===3?2:1;ie.push({x:x*R*Be(ye),y:m*R*le(ye),u:0,v:0,a:ye,r:[0,.033,.052,.073][g],tier:g,need:[0,0,3,7][g],alive:!0})}for(let se=0;se<Ze(5,2+G);se++){let we=se*Qe/Ze(5,2+G)+1.05+G*.4;ne.push({x:x*.47*Be(we),y:m*.59*le(we),a:we})}}function L(){u=r.w,f=r.h,d=Ze(u,f),p=u*.5,v=f*(r.clean?.504:.495);let se=x,we=m;if(x=Ze(.84,u/d*.5-.126),m=(u<f?.309:.32)*f/d-.025,!se)me();else for(let R of[...ie,...ne])R.x*=x/se,R.y*=m/we;let ye=Ze(r.pixel,1200/it(u,f));l.setSize(Math.round(u*ye),Math.round(f*ye)),c.texel.value.set(1/l.width,1/l.height),c.scale.value=d,c.center.value.set(p,f-v),c.res.value.set(u,f),n.left=-p/d,n.right=p/d,n.bottom=(v-f)/d,n.top=v/d,n.updateProjectionMatrix()}function xe(se,we,ye,R){for(let g=0;g<ye;g++){let b=a()*Qe,w=(.12+.54*a())*R;pe.push({x:se,y:we,u:w*Be(b),v:w*le(b),r:.004+a()*.012,life:.33+a()*.38})}}function ve(se,we,ye,R=_){h.put(se,-we,0,ye*1.785,ye*1.785,1,0,0,0,R)}function Ee(se,we){let ye=Math.ceil(se/.009),R=se/ye;A&&!be&&(_e+=se),X+=se,q=it(0,q-se),$=it(0,$-se*3);for(let b=0;b<ye;b++){M+=((U-E)*265-23*M)*R,N+=((B-T)*265-23*N)*R,E+=M*R,T+=N*R;let w=E,C=T;for(let D=0;D<Ne.length;D++){let I=Ne[D];I.vx+=((w-I.x)*685-43*I.vx)*R,I.vy+=((C-I.y)*685-43*I.vy)*R,I.x+=R*I.vx,I.y+=R*I.vy,w=I.x,C=I.y}}let g=.058+Ze(.077,W*.007)+.007*$;h.clear(),ve(E,T,g);for(let b=0;b<Ne.length;b++){let w=Ne[b];ve(w.x,w.y,g*(.82-.089*b),S)}for(let b=0;b<5;b++){let w=we*1.25+b*Qe/5;ve(E+Be(w)*g*(.75+.24*le(we*3+b*3)),T+le(w)*g*.8,g*(.48+.069*Be(we*4+b)),S)}for(let b of ie){if(!b.alive)continue;let w=E-b.x,C=T-b.y,D=Math.hypot(w,C),I=W<b.need;if(I){let J=p+b.x*d,ce=v+b.y*d;s.beginPath(),s.arc(J,ce,b.r*d*1.13,0,Qe),s.lineWidth=2,s.strokeStyle="#ffde78",s.stroke(),Yt(s,"+"+(b.need-W),J,ce,Ye(.045*d,13,20),"#fff2b0")}if(A&&!be&&!I&&D<g+b.r+.052+Q&&(b.u+=w*se*109,b.v+=C*se*109,D<g*.71)){b.alive=!1,W++,Y=we<Me?Y+1:1,Me=we+.67;let J=b.tier+(Y>=4?1:0);Y===4&&r.say("Flow bonus  \xB7  +1 per drop",.67),k+=J,te+=J,$=1,r.mark(k),xe(b.x,b.y,10,.78),Ue.push({x:b.x,y:b.y,t:0,n:J});continue}b.x+=se*(b.u+.012*Be(we*2+b.a*4)),b.y+=se*(b.v+.017*le(we*2+b.a*5)),b.x=Ye(b.x,-x,x),b.y=Ye(b.y,-m,m),b.u*=yt(-se*8),b.v*=yt(-se*8),ve(b.x,b.y,b.r),ve(b.x+b.r*1.33*le(we*1.7+b.a),b.y+b.r*1.15*Be(we*1.7+b.a),b.r*.27)}for(let b of ne){let w=b.a+le(we*.87+b.a)*.24+we*.095*Ze(G,5);if(b.x=x*.54*Be(w),b.y=m*.59*le(w),A&&X>1&&!q&&Math.hypot(E-b.x,T-b.y)<g*.7+.027&&k>0){if(q=1,xe(E,T,22,1.2),Y=0,Ae)Ae--,r.say("Shield absorbed the hit",.61);else{let C=-Ze(te,2);te+=C,k+=C,C&&Ue.push({x:E,y:T,t:0,n:C}),_e+=.9}M+=(E-b.x)*15,N+=(T-b.y)*15}ve(b.x,b.y,.043,y);for(let C=0;C<8;C++){let D=C*Qe/8+we*1.34+b.a;ve(b.x+.041*Be(D),b.y+.041*le(D),.013,y)}s.save(),s.translate(p+d*b.x,v+d*b.y),s.rotate(.785),s.lineCap="round",s.lineWidth=.009*d,s.strokeStyle="#fff3e6",s.beginPath(),s.moveTo(-d*.017,0),s.lineTo(d*.017,0),s.moveTo(0,-d*.017),s.lineTo(0,d*.017),s.stroke(),s.restore()}for(let b=pe.length-1;b>=0;b--){let w=pe[b];if(w.life-=se,w.life<=0){pe.splice(b,1);continue}w.x+=se*w.u,w.y+=se*w.v,w.x=Ye(w.x,-x,x),w.y=Ye(w.y,-m,m),w.u*=yt(-se*2.9),w.v*=yt(-se*2.9),ve(w.x,w.y,w.r*Ze(1,w.life*3))}!be&&(te>=j||_e>=oe())&&(be=!0,A=!1,te>=j?r.prompt("Vault "+(G+1)+" cleared",k+" oz gathered. Choose one advantage for the next vault.",[["Magnetic pull",()=>ee(0),"Reach drops from farther away."],["Glass shell",()=>ee(1),"Ignore two cutters."],["Borrow time",()=>ee(2),"Start with four extra seconds."]]):r.prompt("Vault closed",te+" of "+j+" oz this round. Collect plain drops first. The number on each big drop tells you how many more you need.",[["Try again",r.retry]])),!ie.some(b=>b.alive)&&!be&&(xe(E,T,45,1.7),r.say("More gold!"),X=-.1,me());for(let b=Ue.length-1;b>=0;b--){let w=Ue[b];if(w.t+=se,w.t>.64){Ue.splice(b,1);continue}s.save(),s.globalAlpha=Ye((.63-w.t)*4),Yt(s,w.n<0?"\u2212"+dn(w.n):"+"+w.n,p+w.x*d,v+d*(w.y-w.t*.225-.06),it(19,d*.049),w.n<0?"#ff6f73":"#fff6be"),s.restore()}for(let b=0;b<17;b++){let w=b<15?ie[b]:{x:E,y:T,r:g,alive:!0},C=b*16.72+we*2.4;if(!w.alive)continue;let D=p+d*(w.x-w.r*.52),I=v+d*(w.y-w.r*.36),V=Math.pow(it(0,Be(C)),8);V>.03&&(zt(s,D,I,d*.08,"#ffbd28",V*.45),Tt(s,D,I,d*.034*V,"#fffef9",C*.25))}r.score("Vault "+(G+1),te+"/"+j),r.stat(Math.max(0,Math.ceil(oe()-_e))+"s \xB7 "+k+" oz"+(Ae?" \xB7 \u25C7"+Ae:"")),c.time.value=we,c.hit.value=q*q,i.setRenderTarget(l),i.setClearColor(0,0),h.update(),i.render(t,n),i.setRenderTarget(null),i.setClearColor(854297),i.render(e,n)}function Te(se,we,ye){se!=="up"&&(A=!0,U=Ye((we-p)/d,-x,x),B=Ye((ye-v)/d,-m,m))}return{scene:e,frame:Ee,input:Te,resize:L,leave(){c.field.value=null,l.dispose(),Yf(t)}}}var kw=`
uniform sampler2D sheet;
uniform float rupture;
uniform float shake;
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);
}
float fb(vec2 p){
 vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
void main(){
 vec2 q=uv0;
 vec2 p=q*res;
 float grain=hash(p);
 float pulp=fb(p*.46)+fb(p*.16)+.4*fb(p*vec2(.04,.43))-1.2;
 float warp=grain-.5+pulp;
 q+=warp*vec2(1.05,.52)/res;
 q.x+=shake*.004*(fb(p.yy*.19)-.5);
 vec3 col=texture2D(sheet,q).rgb;
 col+=.038*pulp+.049*(grain-.5);
 float edge=length((uv0-.5)*vec2(1.1,1.));
 col*=1.-.37*smoothstep(.39,.78,edge);
 col=mix(col,vec3(1.,.89,.64)*step(dot(col,vec3(.3,.6,.1)),.33),rupture);
 gl_FragColor=vec4(col,1.);
}`,Pt="#160f1a",Vw="#423443";var Qf="#a8ffef";function Mv(r,e,t,n,i){r.fillStyle=i,r.beginPath(),r.arc(e,t,n,0,Qe),r.fill()}function Gw(r,e,t,n,i,s,a){r.fillStyle=a,r.beginPath(),r.ellipse(e,t,n,i,s,0,Qe),r.fill()}function je(r,e,t,n=0){r.beginPath();for(let i=0;i<t.length;i+=2)r.lineTo(t[i],t[i+1]);n?(r.lineWidth=n,r.strokeStyle=e,r.stroke()):(r.closePath(),r.fillStyle=e,r.fill())}function jf(r,e,t,n,i=5){je(r,e,t,n);let s=Ot(i);for(let a=0;a<6;a++){let o=(s()-.5)*n*1.86;r.globalAlpha*=.88,je(r,e,t.map((l,c)=>l+(c%2?o:.1*o)+s()*1.2),s()*.84)}r.globalAlpha=1}function Hw(r,e,t,n,i,s){r.save(),r.translate(e,t),r.scale(n,n),je(r,i,[-.024,0,.02,-.98,.035,0]);for(let a=0;a<10;a++){let o=.023+a*.022;for(let l of[-1,1]){let c=-1+a*.078;je(r,i,[0,c,l*(o+s()*.04),c+.148,l*o*.41,c+.12,l*o,c+.18,0,c+.136])}}r.restore()}function nm(r,e,t,n,i,s,a,o){let l=Ot(s),c=[];for(let h=-10;h<=e+14;h+=4){let u=h/n,f=t+n*(.35*le(u*3.87+a)+.18*Be(u*6.1+a*.8)+.106*le(u*13-a*.86)+.063*le(u*21)+l()*.033);c.push(h,f)}je(r,i,[...c,e+14,t+n,-10,t+n]);for(let h=0;h<c.length;h+=2){let u=c[h],f=c[h+1],d=n*(.11+l()*.39);o&&l()<.46&&Hw(r,u,f+4,6+l()*n*.29,i,l),l()<.52&&(r.globalAlpha=.08,je(r,"#ffe5cb",[u,f+2,u-d*.21,f+d,u+5,f+18]),r.globalAlpha=1)}}function Sv(r,e,t,n,i,s){r.save(),r.translate(e,t),r.rotate(i),r.scale(n,n),je(r,s,[0,-1,.19,-.37,.61,-.71,.49,-.16,1,-.2,.59,.21,.81,.39,.27,.48,0,.38,-.42,.61,-.94,.22,-.51,.09,-1,-.32,-.42,-.22,-.51,-.69,-.16,-.31]),r.restore()}function rm(r,e,t,n,i,s,a,o){let l=i+(e()-.5)*.3,c=t+s*Be(i),h=n+s*le(i),u=c+s*.63*Be(l),f=h+s*.63*le(l);if(je(r,Pt,[t,n-a,c,h-a*.65,u,f-a*.21,u,f+a*.21,c,h+a*.64,t,n+a]),o>0)rm(r,e,u,f,l+(e()-.47)*1.1,s*.68,a*.57,o-1),o>=2&&rm(r,e,c,h,i+(e()<.5?.67:-.57),s*.68,a*.43,o-1);else for(let d=0;d<17;d++){let p=e(),v=p>.88?"#ff5628":p>.6?"#d20721":p>.24?"#a60a1e":"#3e1022";Sv(r,u+(e()-.5)*48,f+(e()-.5)*27,3+e()*7,e()*Qe,v)}}function Ww(r,e,t,n,i){r.save(),r.translate(e,t),r.scale(n,n);for(let s of[-1,1])je(r,i,[s*37,1,s*30,-88,s*24,-90,s*28,0]),je(r,i,[s*74,-104,s*22,-98,0,-99,0,-87,s*60,-90]);je(r,i,[-52,-74,52,-74,52,-69,-52,-69]),je(r,i,[-6,-91,6,-91,6,-72,-6,-72]),r.restore()}function im(r,e,t,n,i){let s=r.createLinearGradient(0,t,0,t+n);s.addColorStop(0,i+"00"),s.addColorStop(.83,i+"f2"),s.addColorStop(1,i),r.fillStyle=s,r.fillRect(0,t,e,n+2)}function Xw(r,e,t,n,i){let s=Ot(82),a=r.createLinearGradient(0,0,0,t);a.addColorStop(0,"#eca18b"),a.addColorStop(.25,"#ffe4b5"),a.addColorStop(.45,"#faad75"),a.addColorStop(.74,"#a50b28"),a.addColorStop(1,"#150f1d"),r.fillStyle=a,r.fillRect(0,0,e,t);let o=e*.53,l=n-i*.437,c=i*.285;Mv(r,o,l,c,"#f32424"),r.lineWidth=1.2,r.strokeStyle="#fff7df",r.beginPath(),r.arc(o,l,c*1.035,0,Qe),r.stroke();for(let p=0;p<180;p++){let v=s()*e,x=n-i*(.1+s()*.68);je(r,"#ffecd475",[v,x,v+i*(.08+s()*.18),x-s()*3,v+i*.09,x+s()*2])}nm(r,e,n-.33*i,i*.33,"#b4443b",43,.9,!1),im(r,e,n-.41*i,.27*i,"#f9a770"),nm(r,e,n-.218*i,i*.26,"#733342",88,-1.42,!0),im(r,e,n-.26*i,.17*i,"#da7360"),nm(r,e,n-.082*i,i*.189,"#421f30",24,2,!0);for(let p=0;p<3;p++)Ww(r,o+i*(.276+p*.081),n-.073*i,.75-p*.18,"#4a2230");im(r,e,n-.139*i,.143*i,"#ffac7d");let h=r.createLinearGradient(0,n,0,t);h.addColorStop(0,"#873044"),h.addColorStop(.52,"#3d1931"),h.addColorStop(1,"#0e0b1a"),r.fillStyle=h,r.fillRect(0,n,e,t-n);for(let p=0;p<580;p++){let v=n+s()*(t-n),x=s()*e;r.fillStyle="#ff957039",r.fillRect(x,v,1+s()*37,.5+s()*2)}let u=Ye(i/460,.48,1.27);r.save(),r.scale(u*Ye(e/t*1.36,.61,1),u);let f=e/u/Ye(e/t*1.36,.61,1),d=n/u;for(let p of[-1,1]){r.save(),p<0&&(r.translate(f,0),r.scale(-1,1));let v=p===1?-.15:.09;for(let x=0;x<3;x++)rm(r,s,-36,d-335+v*200+x*50,-.37+x*.395,p===1?57+x*7:41+x*2,9+x*2,4);r.restore()}r.restore()}function _v(r,e,t,n,i,s,a){r.save(),r.translate(e,t),r.scale(n,n);let o=s?le(a*gt)*14:0,l=le(i*12)*5;je(r,Pt,[-33,-43,-4,-48,17,-19,25,-5,41,-2,39,1,16,1,0,-19,-19,-28,-35,-5,-27,0,-55,0,-51,-7]),je(r,Vw,[-12,-32,2,-42,9,-21,-1,-29,1,-24]),je(r,Pt,[-33,-58,5,-54,12,-31,-2,-21,-23,-23,-42,-19,-39,-31,-53,-19,-45,-43]),r.translate(o,0);for(let h=0;h<3;h++){let u=[],f=[];for(let d=0;d<=15;d++){let p=d/15,v=-6-p*(93+22*h),x=-74-17*p+le(p*8-6*i+h*.47)*(8+h*3)*p+h*1.6;u.push(v,x),f.unshift(v,x+(1-p)*(h===0?13:4))}je(r,h===0?"#dd0227":"#910c25",u.concat(f))}je(r,Pt,[-28,-49,-39,-69,-18,-85,5,-87,15,-78,10,-62,21,-53,6,-40,-25,-43]),je(r,"#332336",[-35,-69,-24,-80,-9,-66,-11,-49,-17,-57,-27,-49]),je(r,"#921327",[-29,-50,4,-51,12,-43,-36,-42]),je(r,Pt,[-18,-78,-25,-101,8,-102,11,-78]),je(r,"#e00e22",[-26,-84,6,-78,17,-83,7,-72,-17,-72]),je(r,"#f6c04a",[-14,-79,-10,-74,-6,-77]),je(r,"#311427",[-53,-89,-1,-116,10,-113,46,-96,29,-90,0,-85,-42,-84]),je(r,Pt,[-44,-92,-4,-118,7,-117,43,-95,-19,-88]),je(r,"#f24124",[-43,-93,-2,-118,-10,-110]),je(r,"#130e1d",[-59,-85,47,-97,45,-93,-17,-84]),je(r,Qf,[-1,-91,11,-92,5,-88]);for(let h=0;h<4;h++)je(r,"#16101c",[-31+h*3,-89,-23+h*3+l*.17,-65],1);r.translate(0,-63);let c=s?Ut(-1.6,.53,Ye(a*3)):Ut(.19,-.4,Ye(a))+.045*le(i*3);r.rotate(c),je(r,Pt,[-22,-4,-11,-10,20,1,28,12,5,14,-19,7]),je(r,"#4e3143",[-16,-3,-11,-7,12,0,6,5]),je(r,Pt,[8,8,55,-6],5),je(r,"#efa63e",[36,5,32,-10],4),je(r,Pt,[39,0,88,-12,133,-33,119,-21,52,3,39,4]),je(r,"#fffbe1",[37,-3,83,-14,133,-33,112,-21,46,1,39,1]),je(r,Qf,[48,1,91,-10,127,-29],1.6),r.restore()}function bv(r,e,t,n,i,s,a,o){r.save(),r.translate(e,t),r.scale(-n,n);let l=le(i*10)*11*s;for(let c of[-1,1]){let h=l*c;je(r,Pt,[-10,-42,c*32+h,-22,c*28+h,-6,c*28+h+17,0,c*28+h-9,1,c*16+h,-22,-25,-24]),je(r,"#682538",[c*17+h,-23,c*29+h,-26,c*26+h,-18])}r.translate(0,Be(i*10)*2*s),je(r,Pt,[19,-35,-19,-31,-55,-17,-49,-37,-81,-19,-61,-44,-92,-46,-57,-61,-98,-69,-53,-70,-44,-94,8,-81,19,-65,13,-51]),je(r,"#4f182e",[-48,-71,-37,-92,-8,-70,-27,-46,-33,-64,-70,-49]),je(r,Pt,[12,-91,33,-70,24,-53,11,-75,-4,-61,-40,-52,-62,-68,-61,-86,-55,-104,-42,-99]),je(r,Pt,[9,-100,5,-119,24,-126,8,-135,-10,-117,-39,-130,-25,-91]),je(r,Pt,[11,-103,26,-116,28,-143,32,-128,36,-104,23,-88]),a===1&&je(r,Pt,[-7,-102,-33,-117,-46,-148,-44,-119,-32,-99,-6,-88]),je(r,"#3b1b29",[-22,-98,-40,-106,-28,-82,-12,-72,11,-86,22,-101,19,-111]),je(r,a===1?"#ef4837":"#ffdd9a",[-10,-108,13,-111,29,-98,21,-90,22,-78,14,-69,1,-76,-5,-91,-16,-96,-5,-96]),je(r,Pt,[-2,-99,15,-93,13,-86,1,-90]),je(r,"#ff001e",[3,-95,14,-92,9,-90]),je(r,Pt,[3,-83,21,-83,13,-75]),je(r,qw,[5,-82,10,-82,8,-75,14,-81,17,-81,15,-70]);for(let c=0;c<4;c++)je(r,"#250f1b",[-50-c*7,-68+c*6,-88-c*5+l,-65+c*9],2);r.rotate(-.09+.13*le(i*7)),je(r,Pt,[15,-79,34,-69,47,-52,60,-55,55,-36,34,-41,-2,-66]),je(r,"#78243e",[29,-68,44,-50,38,-46]),je(r,Pt,[25,-20,61,-92],6),je(r,Pt,[45,-92,54,-113,84,-105,89,-117,96,-86,81,-63,67,-74,53,-77]),je(r,"#da1c2e",[93,-106,94,-86,81,-63,84,-83]),r.restore()}var qw="#fff4ce";function wv(r){let e=new ue.Scene,t=new ue.OrthographicCamera(-1,1,1,-1,0,1),n=document.createElement("canvas"),i=document.createElement("canvas"),s=n.getContext("2d",{alpha:!1}),a=new ue.CanvasTexture(n);a.minFilter=ue.LinearFilter,a.generateMipmaps=!1;let o=pn(e,kw,{sheet:{value:a},rupture:{value:0},shake:{value:0}}),l=Ot(13),c=Array.from({length:73},()=>[l(),l(),l(),l()]),h,u,f,d,p=-9,v=1,x=0,m=0,_=!1,y=!1,S=-1,E=0,T=[],U=-3,B=0,A=-1;function M(){h=r.w,u=r.h,f=Ze(h/387,u/545),d=.645*u,n.width=i.width=It(h*r.pixel),n.height=i.height=It(u*r.pixel);let Y=i.getContext("2d");Y.scale(r.pixel,r.pixel),Xw(Y,h,u,d,f*438),o.res.value.set(n.width,n.height)}function N(Y,Me){let be=Ot(172+B);for(let Ae=0;Ae<121;Ae++){let Ge=be()*Qe,Q=be()*540;T.push({x:Y,y:Me,dx:Be(Ge)*Q+208,dy:le(Ge)*Q*.51-103,r:be()**3*10+1,age:0,col:Ae%6===0?"#e72328":Pt})}}let k=[[.68,.47],[.32,.33],[.59,.65],[.73,.36],[.28,.56],[.52,.4],[.36,.72],[.69,.55]],X=0,q=3+Number(r.gain),G=0,$=r.recall("skill",0),_e=()=>{let[Y,Me]=k[X%k.length];return[h*.5+(Y-.5)*Ze(h,u*1.25),Me*u,it(25,Ze(47,34*f))]};function W(Y){y||(m=E=0,q--,A=x,U=x,X++,$=it(-2,$-1.1),r.store("skill",$),q?r.say(Y+" \xB7 \u22121 guard",.62):r.prompt("Guard broken","Best combo \xD7"+G+" \xB7 "+B+" attacks parried.",[["Duel again",r.retry]]))}function te(Y,Me){if(y||x-S<.12||x-U<.21)return;let[be,Ae,Ge]=_e(),Q=Math.hypot(be-Y,Ae-Me)<Ge*1.24;if(!_&&!Q){r.hint("Tap the gold ring to parry.",1.2);return}if(_||(_=!0,E=.91),!Q||E<.69){W(Q?"Early":"Off target");return}U=x,y=!0,p=x,m++,B++,X++,G=it(G,m),r.mark(m),N(v*438,-65);let oe=dn(E-.96)<.121;$=Ze(8,$+(oe?.58:.29)),r.store("skill",$),oe&&r.say("Perfect",.43)}function j(Y,Me){x=Me;let be=x-p;y&&be>.37&&(y=!1,E=0,S=x),_&&!y&&(E+=Y*(.91+$*.086+Ze(.45,B*.033))*(X%4===2?.81:1)),E>1.19&&W("Late");let Ae=_?Ye(E):.76+.04*le(x*3.1);y||(v=.36-.184*Ae),s.setTransform(r.pixel,0,0,r.pixel,0,0),s.save();let Ge=r.reduced?1:1+.113*yt(-be*6)+.017*le(x*1.4);s.translate(h*.5,d),s.scale(Ge,Ge),s.translate(-h*.5,-d),s.drawImage(i,0,0,h,u);let Q=f*438;for(let ee=0;ee<11;ee++){let ie=h*.5+Q*(-.33+ee*.032+le(x*.3)*.07),ne=d-Q*(.59+.047*le(ee*9.33)+.024*Be(x+ee)),pe=f*(3+ee%4),Ue=le(x*5+ee*2.3);je(s,Pt,[ie-pe,ne-pe*Ue,ie,ne,ie+pe,ne-.68*pe*Ue,ie+.52*pe,ne,ie,ne+1.69*f])}s.save(),s.translate(h/2,d+44*f),s.scale(1,-.58),s.globalAlpha=.26,_v(s,-93*f,0,f,x,!1,0),y||bv(s,v*Q,0,f,x,1,B%2,!1),s.restore();for(let ee=0;ee<42;ee++){let ie=d+f*(38+ee*3.8),ne=(ee*347+Me*47)%(h+84)-64;s.fillStyle="#ed666d7b",s.fillRect(ne,ie,(6+ee*73%83)*f,.8*f)}s.save(),s.translate(h/2,d),s.scale(f,f);for(let ee=-Jr(h/115/f);ee<=Jr(h/115/f);ee++){let ie=ee*110+35;je(s,Pt,[ie-4,-29,ie+4,-29,ie+4,57,ie-1,72,ie-4,42]),je(s,Pt,[ie-2,15,ie+40,17,ie+1,44]),Mv(s,ie,-31,5,Pt)}je(s,Pt,[-h/f,-26,h/f,-26],3),je(s,Pt,[-h/f,-17,h/f,-17],2),jf(s,Pt,[-h/f,8,h/f,8],15),jf(s,"#811930",[-h/f,2,h/f,2],1.6);let oe=E>.61||!_;if(!y||be<.12){let ee=v*438+(y?be*382:0);bv(s,ee,-1,1.05,x,1,B%2,y)}_v(s,-89+(y?123*le(Ze(1,be/.48)*gt):0),-2,1,x,y,y?be/.46:Ae),!y&&oe&&(s.globalCompositeOperation="lighter",zt(s,27,-107,13,"#66fff2",.7),Tt(s,27,-107,7,Qf,.5),s.globalCompositeOperation="source-over");for(let ee of T)ee.x+=ee.dx*Y,ee.y+=ee.dy*Y,ee.dy+=Y*625,ee.age+=Y,!(ee.age>.79)&&Gw(s,ee.x,ee.y,ee.r*it(.03,1-ee.age),ee.r*.56,Math.atan2(ee.dy,ee.dx),ee.col);if(T=T.filter(ee=>ee.age<.8),be<.36){s.save(),s.translate(11,-74),s.rotate(B%2?-.42:.25);let ee=h/f;s.globalAlpha=Ye(1-be/.35),s.fillStyle="#de1432",s.beginPath(),s.moveTo(-ee,24),s.quadraticCurveTo(0,-22,ee,-8),s.quadraticCurveTo(0,24,-ee,24),s.fill(),jf(s,"#fffde6",[-ee,17,0,-3,ee,-5],7),jf(s,Qf,[-ee,33,0,4,ee,-9],1.5),zt(s,37,0,111,"#ff9d34"),Tt(s,37,0,77,"#fff7b1",-.13),s.restore()}s.restore(),s.restore();for(let[ee,ie,ne,pe]of c){let Ue=h*((ee+x*.079*(ne+.44))%1),Ne=u*((ie+x*.052*(ne+.66))%1);Sv(s,Ue+le(Ne*.02+ee*30)*21,Ne,1.7+Yw(pe)*7*f,x*(.6+ee*4),pe>.64?"#db1024":pe>.33?"#601525":Pt)}if(o.shake.value=r.reduced?0:Ye(1-be*5),o.rupture.value=r.reduced?0:.75*Ye(1-be*17),a.needsUpdate=!0,r.renderer.render(e,t),!y){let[ee,ie,ne]=_e(),pe=r.ctx,Ue=!_||E>=.69;pe.save(),pe.translate(ee,ie);let Ne=Ue?"#ffe367":"#83ffff",me=ne*(_?2.18-1.18*E:1.14+.11*le(x*5));pe.strokeStyle="#331020",pe.lineWidth=6,pe.fillStyle="#220e22a1",pe.beginPath(),pe.arc(0,0,ne,0,Qe),pe.fill(),pe.stroke(),pe.lineWidth=3.7,pe.strokeStyle=Ne,pe.stroke(),pe.beginPath(),pe.arc(0,0,me,0,Qe),pe.lineWidth=6,pe.strokeStyle="#3b0d26",pe.stroke(),pe.lineWidth=3,pe.strokeStyle=Ue?"#fff8bf":"#fff",pe.stroke(),Ue?(zt(pe,0,0,ne*1.36,"#ffc945",.77),Tt(pe,0,0,.61*ne,"#fff",-.24)):(pe.fillStyle=Ne,pe.beginPath(),pe.arc(0,0,4,0,Qe),pe.fill()),pe.restore()}r.stat(q+(q===1?" guard":" guards")+" \xB7 "+B+(B===1?" hit":" hits")),r.score("Combo","\xD7"+m)}return{scene:e,frame:j,resize:M,input(Y,Me,be){Y==="down"&&te(Me,be)}}}var Yw=r=>r*r;var Zw=`
float hash(vec2 p){vec3 v=fract(p.xyx*vec3(.136,.148,.137));v+=dot(v,v.yzx+19.8);return fract((v.x+v.y)*v.z);}
float n(vec2 p){
 vec2 g=floor(p),q=fract(p);q=q*q*(3.-q*2.);
 return mix(mix(hash(g),hash(g+vec2(1,0)),q.x),mix(hash(g+vec2(0,1)),hash(g+1.),q.x),q.y);
}
float gas(vec2 p){
 mat2 r=mat2(1.66,1.2,-1.2,1.66);
 float a=.5*n(p);p*=r;a+=.25*n(p);p*=r;a+=.125*n(p);p*=r;a+=.062*n(p);return a;
}
vec3 stars(vec2 p,float f){
 float a=hash(floor(p));
 vec2 d=fract(p)-vec2(.14+.72*fract(a*172.82),.27+.55*fract(a*276.51));
 float r=length(d);float shine=.63+.37*sin(time*3.5+a*91.);
 float e=exp(-54.*r)*1.8+.14*exp(-13.*r);
 return mix(vec3(.46,.77,1.),vec3(1.,.61,.73),fract(a*368.))*step(f,a)*e*shine;
}
void main(){
 vec2 p=(uv0-.5)*res/res.y;
 vec2 q=p*3.+vec2(.1,time*.043);
 float cloud=gas(q+gas(q*1.6+time*.015));
 float haze=gas(q*2.9+cloud*3.);
 float band=p.y-.74*p.x+.47*(cloud-.5);
 vec3 col=vec3(.026,.012,.109);
 col+=vec3(.45,.031,.72)*smoothstep(.36,.83,haze*.38+cloud*.73)*exp(-abs(band)*1.95);
 col+=vec3(.049,.146,.49)*exp(-abs(band+.26)*5.)*(.25+cloud);
 col+=vec3(.38,.02,.22)*exp(-abs(band-.19)*8.)*haze;
 col+=stars(p*37.+vec2(0.,time*.37),.47)+stars(p*21.+vec2(0.,time*.55),.84)+stars(p*11.+vec2(0.,time*.78),.93);
 vec2 horizon=p-vec2(.585,-1.12);
 float h=length(horizon)-.925;
 float atm=exp(-max(h,0.)*21.);
 col+=vec3(.06,.37,.75)*atm+.52*exp(-abs(h)*349.);
 col=mix(col,vec3(.055,.02,.164)+vec3(.16,.055,.38)*cloud*atm,1.-smoothstep(-.012,.001,h));
 gl_FragColor=vec4(col,1.);
}`;function Tv(r=6){let e=[],t=[],n=[],i=(o,l,c,h=0)=>[l*Be(o*Qe/r+h),c,l*le(o*Qe/r+h)];function s(o,l,c,h){e.push(...o,...l,...c),t.push(1,0,0,0,1,0,0,0,1),n.push(h,h,h)}for(let o=0;o<r;o++){let l=i(o,.89,.26),c=i(o+1,.89,.26),h=i(o,.81,-.31,.2),u=i(o+1,.81,-.31,.2),f=i(o,.54,.825,.05),d=i(o+1,.54,.825,.05);s(l,c,f,.74),s(c,d,f,.87),s(f,d,[0,1.21,0],.81),s(c,l,h,.5),s(c,h,u,.65),s(h,[0,-1.33,0],u,.9)}let a=Zf(e,null,"edge",t,3);return a.setAttribute("facet",new ue.Float32BufferAttribute(n,1)),a}function Av(r){return new ue.ShaderMaterial({side:ue.DoubleSide,uniforms:r,vertexShader:`
 attribute vec3 edge;attribute float facet;
 varying vec3 E,P,N,C,L;varying float F;
 void main(){
  mat4 m=modelViewMatrix*instanceMatrix;vec4 p=m*vec4(position,1.);
  gl_Position=projectionMatrix*p;P=p.xyz;L=position;N=normalize(mat3(m)*normal);C=instanceColor;E=edge;F=facet;
 }`,fragmentShader:`
 varying vec3 E,P,N,C,L;varying float F;uniform float t;uniform vec3 focus;uniform float hot;
 void main(){
  vec3 n=normalize(N);if(n.z<0.)n=-n;
  vec3 ray=refract(vec3(0.,0.,-1.),n,.58);
  float shine=pow(max(0.,dot(n,normalize(vec3(.51,.58,.82)))),20.);
  vec3 w=L+.82*ray;
  float inner=abs(sin(w.x*9.+w.y*6.2+F*3.-t*.8));
  float caustic=pow(inner,6.)*.95+pow(abs(cos(w.y*7.-w.z*5.+w.x*3.)),9.)*.78;
  float glow=pow(1.-n.z,1.75);
  vec3 mixC=mix(C*C,C,.28+.6*n.y);
  vec3 col=mixC*(.18+caustic*.54+(.36+.38*n.y)*F)+C*glow;
  col+=.54*glow+.985*shine+mix(C.yzx,C,.52)*pow(1.-inner,9.)*.47;
  float ed=min(E.x,min(E.y,E.z));float e=1.-smoothstep(.002,.002+max(.004,fwidth(ed)*1.2),ed);
  col+=e*(.47*C+.175+.15*n.y)+C*.29*exp(-ed*21.);
  col+=mix(C,vec3(1.),.67)*exp(-length(L.xy)*3.)*.48;
  col+=hot*exp(-distance(P.xy,focus.xy)*4.35)*vec3(.95,.85,1.);
  gl_FragColor=vec4(col,1.);
 }`})}var ed=16760369,td=3490493,nd=6619129,Jw=1118773,$w=14084863,Kw=16724120;function jw(){return Gt(({ball:r,rod:e,ring:t,poly:n,box:i})=>{for(let s of[-1,1]){for(let a=0;a<3;a++){let o=s*(.21-a*.01);n(a===1?td:$w,[[0,0],[.49*s,.36],[.37*s,.009],[.08*s,-.19]],.088,o,-.142*a,-a*.037,.022),e(ed,[o,-.142*a,.067-a*.037],[o+.49*s,.36-.142*a,.067-a*.037],.032,.012)}e(td,[s*.224,-.485,0],[s*.23,.28,0],.119,.086),e(ed,[s*.224,.06,0],[s*.23,.28,0],.111,.052),r(nd,s*.227,-.429,0,.078,.132,.079,7),r(td,s*.238,-.117,.081,.112,.166,.11,7),r(Kw,s*.238,-.117,.162,.049,.078,.051,7)}n(td,[[0,.7],[.217,-.31],[0,-.5],[-.217,-.31]],.23,0,0,.008,.049),n(ed,[[0,.71],[.126,-.31],[0,-.433],[-.126,-.31]],.12,0,0,.137,.015),r(Jw,0,-.009,.224,.165,.32,.144,9),r(nd,0,.018,.252,.135,.271,.131,9),r(16777215,0,.12,.34,.081,.092,.055,7),t(ed,0,0,0,.385,.033)})}function Ev(r){let e=new ue.Scene,t=new ue.OrthographicCamera(-1,1,1,-1,.1,44),n=pn(e,Zw),i=r.ctx,s=Ot(946),a=Yi(),o={t:{value:0},focus:{value:Bt(50,50,0)},hot:{value:0}};t.position.set(0,0,12);let l=St(e,Tv(),Av(o),26),c=St(e,Tv(3),Av(o),425),h=ci(e,jw(),hi(60)),u=new ue.DirectionalLight(16575231,2.9);u.position.set(-3,6,8),e.add(new ue.HemisphereLight(16252927,6838527,1.87),u);let f=Array.from({length:22},()=>ei(e,a,nd,0,0,-1,2,2,.39)),d=ei(e,a,nd,0,0,.3,2,2,.8),p=[16720789,3342277,9645823,16750631,1955071],v=p.map($r),x,m,_,y,S,E,T,U,B=!1,A=!1,M=!1,N=0,k=0,X=.38,q=.38,G=0,$=-4,_e=0,W=-4,te=0,j=[],Y=[],Me=[],be=0,Ae=1,Ge=0,Q=8,oe=3+Number(r.gain),ee=!1,ie=!1,ne=[],pe=0,Ue={fork:0,arc:0,lens:0,freeze:0,ricochet:0,pulse:0,shield:0,impact:0},Ne=[["fork","Split lens","Add two weaker beams beside your shot.",2],["arc","Lightning","Shattering a gem shocks its nearest neighbor.",3],["shield","Repair","Restore two shield points.",1/0],["ricochet","Mirror burn","Each bounce adds 90% damage to that beam.",3],["freeze","Cold front","Slow every falling crystal by 17%.",3],["pulse","Overdrive","Reach star beam one hit sooner.",3],["impact","Blast radius","Shattering a gem sends a damaging shockwave.",3],["lens","Focus","Increase all laser damage by 30%.",6]];function me(){M=!1,ie=!0;let ye=Ne.filter(([g,,,b])=>Ue[g]<b),R=[];for(let g=0;g<3;g++){let b=Ae===1&&g===0?0:It(s()*ye.length),[w,C,D]=ye.splice(b,1)[0];R.push([C,()=>{Ue[w]++,w==="shield"&&(oe+=2),Ae++,Ge=pe=0,Q=Ze(24,8+(Ae-1)*3),ie=B=!1,be=.14,j=[];for(let I=0;I<6;I++)L((I%3-1)*.64,m*(.04+It(I/3)*.194),.59+s()*.22,It(5*s()));r.say(C+" \xB7 Wave "+Ae,1.11),r.hint("Hold to fire again. Bank shots hit past the front row.")},D])}r.prompt("Wave "+Ae+" cleared",N+" gems \xB7 "+oe+" shield. Choose a power for this run.",R)}function L(ye,R,g,b){pe++;let w=Ae>1&&pe%5===0,C=Ae%3===0&&pe===1,D=C?4.8+Ae*.25:w?1.9+Ae*.055:1;C&&(g=1.03),j.push({x:ye*T,y:R,r:g,spin:s()*Qe,id:b%5,i:te++,hp:D,life:D,core:C,armor:w,dy:(.46+s()*.47)*(C?.53:1)})}function xe(){_=r.w,y=r.h;let ye=x||1,R=m||1;if(S=Ze(_,y*1.2)/7.45,x=_/S,m=y/S,t.left=-x/2,t.right=x/2,t.top=m/2,t.bottom=-m/2,t.updateProjectionMatrix(),n.res.value.set(_,y),T=Ze(x*.473,9.5),E=-m*(r.clean?.355:y<540?.205:_>y?.237:.263),U=m*.36,te)for(let g of j)g.x=Ye(g.x*x/ye,-T*.9,T*.9),g.y*=m/R;else{for(let[g,b,w,C]of[[-.61,.198,.862,4],[.12,.258,.652,1],[.681,.186,.784,0],[.011,.057,.958,2],[-.69,-.064,.591,3],[.638,-.104,.582,4],[-.483,.379,.413,0]])L(g,b*m,w,C);if(x>9)for(let g of[-1,1])L(g*.41,-.06*m,.571,g<0?0:1);q=X=Math.atan2(-.61*T,.198*m-E)}}function ve(ye,R,g){if(ye==="up"){M=!1;return}ee||ie||(M=!0,B=!0,X=Ye(Math.atan2((R-_*.5)/S,it(1,(y*.5-g)/S-E)),-1.23,1.23))}function Ee(ye,R){if(j.includes(ye)){if(j.splice(j.indexOf(ye),1),R)oe--,_e=0,W=G,oe<=0&&!ee&&(ee=!0,M=!1,r.prompt("Shield depleted",N+" gems in "+Ae+" waves. Bank shots reach around the closest gem.",[["New flight",r.retry]]));else{if(k=1,N++,_e++,Ge++,r.mark(N),Ue.arc||Ue.impact){let g=1/0,b;for(let w of j){let C=Math.hypot(ye.x-w.x,ye.y-w.y);C<g&&(g=C,b=w),Ue.impact&&C<2.01&&(w.hp-=.49*Ue.impact)}Ue.arc&&b&&g<4.5&&(b.hp-=.72*Ue.arc,ne.push([ye,b,G]))}_e>=5-Ue.pulse&&($=G,_e=0,r.say("Star beam!",.74))}Me.push({x:ye.x,y:ye.y,t:G,k:ye.id});for(let g=0;g<34;g++){let b=s()*Qe,w=s()*6.77+.52;Y.push({x:ye.x,y:ye.y,z:0,dx:w*Be(b),dy:w*le(b),dz:s()*7,r:s()*.166+.046,s:s()*Qe,t:0,id:ye.id})}}}function Te(ye,R,g){let b=le(R),w=Be(R),C=b*.48,D=E+w*.48,I=[[C,D]];for(let V=0;V<7;V++){let J=b<0?-T:T,ce=Ze((J-C)/(b||1e-4),(m*.58-D)/w),F;for(let H of j){let Se=H.x-C,he=H.y-D,Re=Se*b+he*w,Le=dn(Se*w-he*b),z=H.r*(A?1.38:.91);if(Re>.04&&Re<ce+z*.65&&Le<z){let Pe=it(.03,Re-Math.sqrt(z*z-Le*Le)*.77);Pe<ce&&(F=H,ce=Pe)}}if(C+=b*ce,D+=w*ce,I.push([C,D]),F){M&&(F.hp-=ye*(A?9.9:5.14)*g*(1+.3*Ue.lens)*(1+.9*V*Ue.ricochet)/F.r,F.hp<=0&&Ee(F,!1));break}if(D>=m*.57)break;b=-b}return o.focus.value.set(C,D,0),o.hot.value=M?1.45:.23,I}function se(ye){let R=A?"#fff262":"#5ffbff",g=A?"#f7297a":"#085dff",b=M?A?2.1:1:.34;i.save(),i.lineCap="round",i.lineJoin="round",i.globalCompositeOperation="lighter",i.beginPath();for(let[w,C]of ye)i.lineTo(w,C);for(let[w,C,D]of[[.82,g,.117],[.466,g,.23],[.23,R,.46],[.142,g,.9],[.069,"#fff",1]])i.lineWidth=b*w,i.strokeStyle=C,i.globalAlpha=D,i.stroke();if(M)for(let w of[-1,1]){i.beginPath();for(let C=1;C<ye.length;C++){let[D,I]=ye[C-1],[V,J]=ye[C],ce=Jr(Math.hypot(V-D,J-I)*6);for(let F=0;F<=ce;F++){let H=F/ce,Se=(.113+.067*le(G*64+H*42))*w*b;i.lineTo(Ut(D,V,H)+Se*le(G*21+H*21),Ut(I,J,H)+Se*Be(G*12+H*13))}}i.lineWidth=.021,i.strokeStyle=R,i.stroke()}for(let[w,C]of ye)zt(i,w,C,.96*b,g,.74),zt(i,w,C,.55*b,R,.84),Tt(i,w,C,.45*b,"#fff",G*5);i.restore()}function we(ye,R){G=R,n.time.value=G,o.t.value=G,k*=yt(-ye*7),q=Ut(q,X,1-yt(-ye*28)),h.rotation.z=-q*.74,h.position.y=E;let g=Ye(m/10,.75,1.21);if(h.scale.setScalar(g),A=G-$<1.29,d.position.set(0,E,-.2),d.scale.setScalar(2.9+k),B&&!ee){for(let w of j.slice()){if(ee)break;if(w.hp<=0){Ee(w,!1);continue}w.core&&(w.x=le(G*1.83)*T*.58),w.y-=w.dy*ye*(.95+Ze(1.56,N*.024)+Ae*.123)*Math.pow(.83,Ue.freeze)*m/12,w.y<E+.45&&Ee(w,!0)}be-=ye,j.length<Ze(13,6+Ae)&&be<=0&&(be=it(.157,.391-Ae*.03),L((s()-.5)*1.61,m*(.422+s()*.082),.49+s()*.39,It(5*s())))}let b=[];for(let w=-Ue.fork;w<=Ue.fork;w++)b.push(Te(ye,Ye(q+w*.202,-1.32,1.32),w?.48:1));Ge>=Q&&!ee&&!ie&&me(),l.clear(),c.clear();for(let[w,C]of f.entries()){let D=j[w];if(C.visible=!!D,!D)continue;let I=D.r*(1+.044*le(G*3+D.i))*(1+.075*le(G*44)*(1-D.hp/D.life));l.put(D.x,D.y,0,I,I,I,.27*le(D.spin+G),D.spin+.76*G,.29*Be(D.spin+G),v[D.id]),C.position.set(D.x,D.y,-1),C.material.color.set(p[D.id]),C.scale.setScalar(D.r*4.3)}for(let w of Y){w.t+=ye,w.dy-=ye*5.2,w.x+=w.dx*ye,w.y+=w.dy*ye,w.z+=w.dz*ye;let C=w.r*Ye(1.55-w.t*2.2);c.put(w.x,w.y,w.z,C,C*1.29,C,G*9+w.s,w.t*7,w.s+G*6,v[w.id])}Y=Y.filter(w=>w.t<.7),l.update(),c.update(),r.renderer.render(e,t),i.save(),i.translate(_/2,y/2),i.scale(S,-S),i.save(),i.globalCompositeOperation="lighter";for(let w of[-1,1]){let C=w*T,D=i.createLinearGradient(0,E,0,m*.49);D.addColorStop(0,"#884bff00"),D.addColorStop(.28,"#834cfe"),D.addColorStop(.77,"#38baff"),D.addColorStop(1,"#4481ff00"),i.fillStyle=D,i.fillRect(C-.021,E,.042,m*.49-E);for(let I=0;I<8;I++){let V=E+(I+1)*(m*.45-E)/9;Tt(i,C,V,.12,"#4094ff",gt*.25)}}for(let w of Me){let C=Ye((G-w.t)*2.82),D="#"+p[w.k].toString(16).padStart(6,"0");i.globalAlpha=1-C,zt(i,w.x,w.y,2.21,D,.9),Tt(i,w.x,w.y,1.36,"#fffcdf",C),i.beginPath(),i.arc(w.x,w.y,.06+C*1.8,0,Qe),i.lineWidth=.035+.1*(1-C),i.strokeStyle=D,i.stroke()}i.restore(),Me=Me.filter(w=>G-w.t<.37);for(let w of b)se(w);ne=ne.filter(w=>G-w[2]<.183);for(let[w,C]of ne)se([[w.x,w.y],[C.x+.21,C.y-.22],[C.x,C.y]]);for(let w of j)w.life>1&&(i.fillStyle="#2b134b",i.fillRect(w.x-w.r,w.y+w.r,w.r*2,.134),i.fillStyle=w.core?"#ff865f":"#fff58d",i.fillRect(w.x-w.r,w.y+w.r,w.r*2*Ye(w.hp/w.life),.1));i.save(),i.translate(0,E),i.rotate(-q*.74),i.scale(g,g),i.globalCompositeOperation="lighter";for(let w of[-1,1]){let C=w*.227;zt(i,C,-.484,.531,"#075eff",.9);for(let[D,I]of[[.117,"#035eff"],[.063,"#31f6ff"],[.035,"#fff"]])i.beginPath(),i.moveTo(C-D,-.43),i.lineTo(C,-.43-(2.6*D+.26+le(G*56+w)*.09)),i.lineTo(C+D,-.43),i.fillStyle=I,i.fill()}i.restore();for(let w=0;w<5-Ue.pulse;w++)i.beginPath(),i.arc(0,E,.887*g,gt*1.17+w*.416,gt*1.17+w*.416+.336),i.strokeStyle=A?"#ffea42":w<_e?"#8bfff3":"#9298fd6b",i.lineWidth=.067,i.stroke();i.restore(),G-W<.46&&Yt(i,"\u22121",_*.5,y*.671,S*.55,"#ff4460"),r.score("Gems",N),r.stat("W"+Ae+" \xB7 "+Ge+"/"+Q+" \xB7 "+oe+" shield")}return{scene:e,resize:xe,frame:we,input:ve,cancel(){M=!1}}}var En=16757282,sm=16771468,id=2233397,Cv=13036031,Qs=16775149,Iv=30459,Pv=1768936,Lv=16655923;function Rv(r){let e=r?Lv:Iv,t=r?16741174:Pv,n=r?7541052:1122693;return Gt(({box:i,ball:s,cone:a,rod:o,poly:l,ring:c})=>{a(e,0,.39,0,.218,.25,.37,8),a(En,0,.288,0,.24,.25,.065,8);for(let h of[-1,1])s(n,.27*h,.37,0,.1,.18,.116,7),s(En,.24*h,.5,0,.158,.113,.145,7),s(e,.24*h,.53,0,.145,.098,.153,7),i(Cv,.261*h,.29,-.063,.156,.166,.166,.04);l(n,[[-.205,.54],[.205,.54],[.254,.22],[0,.1],[-.254,.22]],.055,0,0,.222,.01,-.31),l(e,[[-.18,.53],[.18,.53],[.213,.23],[0,.14],[-.213,.23]],.04,0,0,.25,.008,-.31),l(sm,[[-.12,.338],[0,.286],[.12,.338],[0,.2]],.01,0,0,.28,.002,-.31),s(id,0,.729,0,.308,.278,.276,10),a(e,0,.833,0,.219,.328,.24,10),a(En,0,.728,0,.335,.328,.053,10),s(e,0,.916,0,.248,.112,.225,9),a(e,0,.615,0,.314,.29,.16,10),i(id,0,.694,-.241,.457,.119,.095,.029);for(let h of[-1,1])i(r?16776835:Qs,h*.099,.704,-.297,.107,.05,.016,0,0,0,h*.18),s(En,h*.298,.699,0,.061,.097,.096,6),r&&o(sm,[.227*h,.875,0],[.408*h,1.069,0],.09,.015,6);i(En,0,.85,-.26,.061,.25,.071,.01,-.26),i(En,0,.85,.26,.061,.25,.071,.01,.26),a(En,0,1.016,0,.08,.114,.103,8),l(t,[[-.14,0],[-.02,.154],[.19,.166],[.366,.038],[.256,.054],[.314,-.093],[.072,-.04]],.105,0,1.084,0,.022,0,-gt/2),o(id,[.3,.22,-.086],[.5,.64,-.09],.052,.047),o(En,[.254,.51,-.09],[.59,.357,-.09],.049),l(Cv,[[-.09,0],[-.074,.49],[0,.626],[.074,.49],[.09,0]],.04,.431,.452,-.09,.008,0,0,-.377),l(Qs,[[0,0],[0,.61],[.075,.48],[.089,0]],.045,.431,.452,-.09,.002,0,0,-.377),a(En,-.307,.402,-.17,.195,.217,.09,8,gt/2),a(n,-.307,.402,-.221,.158,.17,.07,8,gt/2),s(En,-.307,.402,-.272,.075,.075,.046,6)})}function Qw(){return Gt(({box:r,poly:e,cone:t})=>{r(6895189,0,-.38,0,6.83,.57,2);for(let n=-2;n<=2;n++)r(n===0?16766615:16768935,n*1.2,-.12,0,1.19,.244,1.992,.029);for(let n of[-1,1]){r(14112809,n*3.05,-.04,0,.42,.38,2),r(En,n*3.05,.137,0,.462,.089,2),r(sm,n*2.76,.012,0,.092,.021,2);for(let i of[-1,1])r(16759126,1.52*n+i*.163,.009,0,.467,.013,.11,0,0,.66*i,0)}})}function eT(){return Gt(({cone:r,ball:e,ring:t,box:n})=>{r(12404569,0,-.8,0,1,.3,2.93,8),r(16559441,0,.43,0,1.44,1.13,.49,8);for(let i of[-1,0,1]){let s=i*.74,a=i===0?1.35:.2;r(16769444,s,1.46+a*.5,0,.42,.6,1.74+a,9),r(16752182,s,2.24+a,0,.64,.55,.33,9),r(9183582,s,3.03+a,0,.019,.748,1.62,9),e(En,s,3.93+a,0,.128),n(7350099,s,1.94+a,.431,.176,.339,.139)}})}var tT=`
 uniform vec2 sun;
 void main(){
  vec2 v=(uv0-sun)*res/res.y;
  float a=atan(v.y,v.x),r=length(v);
  float ray=pow(max(0.,cos(a*15.+time*.41)+.055),3.)*.09;
  vec3 col=mix(vec3(1.,.38,.51),vec3(1.,.77,.36),smoothstep(.24,.73,uv0.y));
  col=mix(col,vec3(.52,.18,.54),smoothstep(.74,1.06,uv0.y));
  col+=vec3(1.,.74,.29)*(.35*exp(-r*5.)+ray);
  col=mix(col,vec3(1.,1.,.87),1.-smoothstep(.102,.104,r));
  col+=vec3(.21,.17,.06)*exp(-abs(r-.1)*21.);
  gl_FragColor=vec4(col,1.);
 }
`;function Dv(r){let e=new ue.Scene,t=new ue.PerspectiveCamera(63,1,.12,84),n=r.ctx,i=Ot(41);e.fog=new ue.FogExp2(16755602,.032);let s=pn(e,tT,{sun:{value:new ue.Vector2(.5,.758)}}),a=new ue.HemisphereLight(16774391,16757196,1.94),o=new ue.DirectionalLight(16773574,2.38),l=new ue.DirectionalLight(16764794,2.3);o.position.set(-5,8,2),l.position.set(1,2,-5),e.add(a,o,l);let c=hi(43),h=new ue.MeshPhongMaterial({shininess:24}),u=new ue.MeshBasicMaterial,f=[];function d(g,b,w){let C=St(e,g,b,w);return f.push(C),C}let p=d(Rv(!1),c,58),v=d(Rv(!0),c,47),x=d(new ue.BoxGeometry(.18,.235,.25),h,215),m=d(new ue.CircleGeometry(1,14),new ue.MeshBasicMaterial({color:4856120,transparent:!0,opacity:.28,depthWrite:!1}),120),_=d(Qw(),c,40),y=d(new ue.CylinderGeometry(.12,.16,1,8),h,92),S=d(new ue.OctahedronGeometry(.2),h,63),E=d(new ue.CylinderGeometry(.075,.089,1,8),h,16),T=d(new ue.IcosahedronGeometry(1,1),new ue.MeshLambertMaterial({flatShading:!0}),390),U=d(eT(),c,21),B=d(new ue.BoxGeometry(.12,.21,.066),u,460),A=[];for(let g=0;g<79;g++)A.push({x:(g%2?-1:1)*(6+i()*30),z:i()*64,h:i()*8-6,s:1.45+i()*3.23});let M,N,k,X,q=0,G=0,$=0,_e=0,W=0,te=0,j=0,Y=7,Me=-3,be=!1,Ae=!1,Ge=0,Q=[],oe=[],ee=[],ie=r.recall("pace",{2:0,3:0}),ne=0,pe=1,Ue=0;function Ne(){Ae=!1,q=G=0,Y=7+(r.gain?3:0),$=0,W=0,Me=-3,be=!1,te=0,ee=[],oe=[],ne=Y;let g=Y,b=7;Q=[];for(let w=0;w<6;w++){let C=w===2||w===4?3:2,D=Ye(.42-(ie[C]*.021+pe*.026),.14,.4),I=it(5,Math.round(g*(C-1)*(1+(i()>.46?1:-1)*D))),V=i()<.5?[C,I]:[I,C];if(Q.push({at:b,type:"gate",l:V[0],r:V[1],m:C,i:Q.length}),g=it(g*C,g+I),b+=10,w%2===1){let J=Math.floor(g*(w===5?Ze(.9,.57+pe*.055):.31));Q.push({at:b,type:"enemy",l:J,i:Q.length}),g-=J,b+=9}}r.hint("Tap left or right. Build enough troops for each wall.")}Ne();function me(){M=r.w,N=r.h,k=Ze(M,N),X=M/N>.82,t.aspect=M/N,t.fov=X?49:Ye(65+(1-M/N*2)*29,56,78),t.updateProjectionMatrix(),s.res.value.set(M,N),s.sun.value.set(.5+(X?.145:.038),X?.749:.775)}function L(g){if(Me>-1){if(j-Me<.48)return;be&&pe++,Ne(),Ge++}G=g>M*.5?1.22:-1.22,Ae=!0}function xe(g,b,w){(g==="down"||g==="move"&&Me<0)&&L(b)}function ve(g,b,w){for(let C=0;C<b;C++){let D=i()*Qe,I=2+i()*5;oe.push({x:g+(i()-.5)*2,y:.65+i(),z:i(),vx:I*Be(D),vz:I*le(D),vy:i()*8+1,age:0,r:i(),c:[En,Qs,w?Pv:Lv,w?Iv:16749858,16777058][C%5]})}}function Ee(g){let b=Y;if(g.type==="enemy"){if(Y=Math.max(0,Y-g.l),ve(0,124,!1),W=.84,!Y||g.i===Q.length-1){if(Me=j,be=!!Y,!be){for(let w of[2,3])ie[w]=it(-3,ie[w]-1);r.store("pace",ie)}r.hint(be?"Citadel held! Tap for the next bridge.":"Peak "+ne+" \xB7 Tap to retry this bridge.")}}else{let w=q<0?g.l:g.r,C=I=>I<=4?b*I:b+I;Y=C(w),ne=it(Y,ne),r.mark(ne);let D=Y>=it(C(g.l),C(g.r));ie[g.m]=Ye(ie[g.m]+(D?.65:-1.65),-3,9),r.store("pace",ie),D||r.hint("The other gate gave "+it(C(g.l),C(g.r))+" knights.",1.12),ve(q,83,!0),te=.69,W=.39}ee.push({t:j,n:Y-b,color:Y>b?"#e2ff7d":"#ff9183"}),g.spent=!0}let Te=g=>it(0,g-6)**2*.013*le($*.065+1.1),se=g=>-(it(0,g-5)**2)*.005-it(0,g-12)**2*.021;function we(g,b,w,C,D,I){let V=-w,J=se(V),ce=j*16+D*1.46,F=dn(le(ce)),H=F*.124*C,Se=J+H+it(0,te-.17)*(.5+.36*le(D));g.put(b,Se,w,C,C,C,I?-.08:.09,I?gt:Ye(-_e*.022,-.43,.43),le(ce)*.075,Qs),m.put(b+.05,J+.014,w,.35*C,.28*C,1,-gt/2,0,0,Qs);for(let he of[-1,1])x.put(b+.128*he*C,J+(.156+F*.081)*C,w+he*Be(ce)*.147*C,C,C,C,he*le(ce)*.52,0,0,id)}function ye(g,b){let w=Te(b),C=se(b),D=-b;for(let I=-1;I<=1;I++){let V=w+I*2.76;E.put(V,C+1.43,D,1,2.87,1,0,0,0,7944546);for(let J of[.36,2.48])E.put(V,C+J,D,1.62,.18,1.62,0,0,0,En);S.put(V,C+2.98,D,1,1.6,1,0,j*3,0,En)}for(let I of[-1,1]){let V=I<0?g.l:g.r,J=V<=4,[ce,F]=Un(Bt(w+I*1.38,C+1.67,D),t,M,N),[H,Se]=Un(Bt(w+I*2.68,C+.19,D),t,M,N),[he,Re]=Un(Bt(w+I*.09,C+2.77,D),t,M,N),Le=dn(H-he),z=dn(Se-Re),Pe=J?"#12f1e5":"#95fa2f";n.save(),n.translate(ce,(Se+Re)*.5),n.globalAlpha=Ye((14-b)*.22)*Ye((b+.02)*1.25),n.beginPath(),n.roundRect(-Le/2,-z/2,Le,z,Le*.065);let Ie=n.createLinearGradient(0,-z/2,0,z/2);Ie.addColorStop(0,J?"#0068f8ff":"#299923ff"),Ie.addColorStop(.47,J?"#04caffef":"#58e525ed"),Ie.addColorStop(1,Pe+"25"),n.fillStyle=Ie,n.fill(),n.strokeStyle=Pe,n.lineWidth=Le*.032,n.stroke(),n.fillStyle="#ffffff60",n.fillRect(-Le*.46,-z*.47,Le*.92,z*.043),Yt(n,(J?"\xD7":"+")+V,0,-z*.108,Le*(V>99?.308:V>9?.377:.477),"#fff",J?"#083281":"#1b5e13"),n.restore()}}function R(g,b){j=b,s.time.value=b;let w=Q.find(F=>!F.spent&&F.m),C=Ae&&Me<0?Ze(15,7.3+$*.028+ie[w?.m||2]*.53+pe*.27):0;$+=C*g,W*=yt(-g*9),te*=yt(-g*4);let D=q;q=Ut(q,G,1-yt(-16*g)),_e=(q-D)/g;for(let F of Q)!F.spent&&F.at-$<=.48&&Me<0&&Ee(F);let I=r.reduced?0:W;t.position.set(q*.56,X?4.13:4.58,X?6.69:6.18),t.lookAt(q*.31,.7,-3.41),t.rotateZ(r.reduced?0:Ye(-_e*.003,-.055,.055)+I*le(b*56)*.02),t.position.z-=I*.49,t.updateMatrixWorld(!0);for(let F of f)F.clear();for(let F=-4;F<25;F++){let H=F*2-$%2,Se=se(H),he=Te(H),Re=-Math.atan(it(0,H-5)*.01+it(0,H-12)*.042),Le=-Math.atan(it(0,H-6)*.026*le($*.065+1.1));_.put(he,Se,-H,1,1,1.012/Be(Re)/Be(Le),Re,Le,0,Qs);for(let z of[-1,1])y.put(he+z*3.13,Se+.39,-H,1,.76,1,0,0,0,10236220),S.put(he+z*3.13,Se+.89,-H,.88,1.45,.88,0,b,0,En)}for(let[F,H]of A.entries()){let Se=(H.z+256-$*.49)%64-8;for(let he=0;he<4;he++){let Re=H.s*(1+.32*le(he*7+F));T.put(H.x+he*H.s*.39,H.h-2+le(he*6.1+F)*1.94,-Se,Re,Re*.78,Re,0,he*2,0,F%2?16764848:16774599)}F%6===0&&U.put(H.x*.77,H.h+2,-Se,1.08,1.08,1.08,0,F*.31,0,Qs)}let V=Ze(Y,50),J=V<=10?.79:V<=18?.635:V<=32?.49:.394,ce=Math.ceil(Math.sqrt(V*1.51));for(let F=V-1;F>=0;F--){let H=It(F/ce),Se=Ze(ce,V-H*ce),he=q*(1-H*.054)+(F%ce-(Se-1)*.5)*J*.981;we(p,he,(H*.864-.78)*J,J,F,!1)}for(let F of Q.slice().reverse()){let H=F.at-$;if(F.spent||H>28||H<0)continue;if(F.type==="gate"){H<14&&ye(F,H);continue}let Se=Ze(21,F.l),he=Se<=10?5:7,Re=Se<=10?.87:.686;for(let Le=0;Le<Se;Le++){let z=It(Le/he),Pe=Te(H)+(Le%he-(he-1)*.5)*Re*1.07;we(v,Pe,-H-z*.61,Re,Le,!0)}if(H<14){let[Le,z]=Un(Bt(Te(H),se(H)+1.9,-H),t,M,N),Pe=k*.055*12/(H+6);n.save(),n.globalAlpha=Ye((14-H)*.35),Yt(n,"\u2212"+F.l,Le,z,Pe,"#fff5dd","#b61428"),n.restore()}}for(let F of oe){F.age+=g,F.x+=F.vx*g,F.y+=F.vy*g,F.vy-=14*g,F.z+=F.vz*g+g*C*.63;let H=(.34+F.r)*Ye(1.3-F.age);B.put(F.x,F.y,F.z,H,H,H,b*11,F.vy,b*7,F.c)}oe=oe.filter(F=>F.age<1.25&&F.z<6);for(let F of f)F.update();if(r.renderer.render(e,t),C>0&&!r.reduced){n.save(),n.lineCap="round";for(let F=0;F<36;F++){let H=b*1.69+F*17.23;H-=It(H);let Se=(F%2?1:-1)*(.47+.14*Be(F*721));n.strokeStyle="rgba(255,255,237,"+.5*le(H*gt)*H+")",n.lineWidth=(.001+.0015*(F%3))*k,n.beginPath(),n.moveTo(M*(.5+Se*(.35+H)),N*(.37+.67*H)),n.lineTo(M*(.5+Se*(.35+H*1.21)),N*(.37+.81*H)),n.stroke()}n.restore()}if(W>.105){let F=W/.84;n.save(),n.globalCompositeOperation="lighter",n.globalAlpha=F;let H=Un(Bt(q,.83,0),t,M,N)[0];zt(n,H,N*.6,k*.47,"#ffae27",F),Tt(n,H,N*.6,k*.47*(1-F*.82),"#fffeb7",-.38),n.restore()}for(let F of ee){let H=Ye((b-F.t)*1.31);n.save(),n.globalAlpha=1-H*H,Yt(n,(F.n>0?"+":"")+F.n,M*.5,N*(.206-H*.091),k*.098*(1+.18*le(H*gt)),F.color,"#441847"),n.restore()}if(ee=ee.filter(F=>b-F.t<.84),Me>-1&&Yt(n,be?"Victory!":"Defeated",M*.5,N*.47,k*.131,be?"#ffed60":"#ff8482","#461235"),Y){let[F,H]=Un(Bt(q,0,1.85),t,M,N),Se=Ye(k*.083,21,43);H=Ze(N-Se,H+Se*.44),F=Ye(F,2*Se,M-2*Se),n.save(),n.fillStyle="#093569ed",n.strokeStyle="#aaffff",n.lineWidth=2.6,n.beginPath(),n.roundRect(F-Se*1.66,H-Se*.72,Se*3.32,Se*1.44,Se*.7),n.fill(),n.stroke(),Yt(n,String(Y),F,H+1,Se,"#fff","#072654"),n.restore()}r.stat("Bridge "+pe+" \xB7 Peak "+ne),r.score("Knights",Y)}return{scene:e,resize:me,frame:R,input:xe}}var nT=`
uniform sampler2D soil;
uniform vec2 cells,origin,span;
uniform float first;
float hash(vec2 p){
 vec3 v=fract(vec3(p.xyx)*vec3(.133,.139,.117));v+=dot(v,v.yzx+19.74);return fract((v.x+v.y)*v.z);
}
float rock(vec2 p){
 vec2 q=floor(p),f=fract(p);float d=1.,v=0.;
 for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){
   vec2 g=vec2(i,j);float n=hash(q+g);vec2 a=.25+.52*vec2(n,fract(n*15.));
   vec2 l=g-f+a;float k=dot(l,l);
   if(k<d){d=k;v=n;}
 }
 return v*.76+.24*d;
}
vec3 get(vec2 p){return texture2D(soil,(floor(p)+.5)/cells).rgb;}
float edge(vec2 p){return 1.-step(.045,get(p).r);}
void main(){
 vec2 s=vec2(uv0.x,1.-uv0.y),p=(s-origin)*res/span*cells;
 vec2 id=floor(p),q=fract(p)-.5;
 vec2 xy=p/cells;
 float grain=hash(floor(uv0*res));
 float u=xy.x-.5;
 vec3 col;
 vec2 warp=vec2((uv0.x-.5)*res.x/res.y,uv0.y);
 float r=length(warp-vec2(.234,.854));
 if(xy.y<-.045){
   col=mix(vec3(.064,.581,.994),vec3(.721,.983,.921),smoothstep(-.41,-.04,xy.y));
   col+=vec3(.63,.52,.227)*(1.05*exp(-r*8.)+1.-smoothstep(.052,.055,r));
   float hills=sin(xy.x*14.)*.038+sin(xy.x*39.)*.018;
   if(xy.y>-.15+hills)col=mix(col,vec3(.11,.65,.78),.53);
   if(xy.y>-.097-.024*cos(xy.x*21.))col=mix(col,vec3(.02,.48,.56),.62);
 }else{
   float n=rock(vec2(warp.x,warp.y*.85)*23.);
   col=mix(vec3(.06,.023,.157),vec3(.225,.116,.310),clamp(.37+.43*sin(xy.y*3.)+n*.32,0.,1.));
   col+=vec3(.32,.134,.022)*exp(-length((xy-vec2(.5,.914))*vec2(7.,4.)));
   if(abs(u)>.498&&xy.y<1.){
    col=vec3(.20,.072,.201)*(.47+n*.93)+vec3(.146,.04,.0)*smoothstep(.0,.04,abs(u)-.5);
   }
   if(xy.y<0.){
    col=vec3(.45,.205,.15)*(.76+.52*n);
    if(xy.y<-.015+.006*sin(xy.x*58.))col=vec3(.22,.53,.027);
    if(xy.y<-.027+.006*sin(xy.x*48.))col=vec3(.52,.86,.049);
   }
   if(xy.y>=0.&&xy.y<1.&&abs(u)<.5){
    vec3 v=get(p);float mat=v.r*255.;
    if(mat>.5&&mat<9.5){
     float fleck=pow(max(0.,sin(time*4.+v.b*836.)),44.);
     vec3 tint=vec3(1.,.609,.039);
     if(mat>1.5)tint=vec3(.035,.897,1.);
     if(mat>2.5)tint=vec3(1.,.162,.336);
     if(mat>3.5)tint=vec3(.959,.342,.049);
     if(mat>4.5)tint=vec3(.677,.191,.969);
     float d=length(q);
     float direct=.64+.48*v.g+.31*v.b;
     col=tint*(direct-.72*q.y-.27*q.x);
     col+=vec3(.72,.72,.364)*exp(-length(q+vec2(.13,.216))*7.);
     col*=1.-.41*smoothstep(.377,.62,d);
     col+=vec3(.96,.98,.674)*fleck*(.53+.6*v.g);
     col+=.19*edge(p-vec2(0.,1.));
    }else if(mat>9.5){
     float y=xy.y+.029*sin(xy.x*10.)+.013*sin(xy.x*24.);
     float f=sin(y*67.)*.5+.5;
     col=mix(vec3(.45,.104,.142),vec3(.87,.344,.084),.27+.44*f+.18*n);
     col+=.042*(grain-.5);
     col-=.063*step(.5,n);
     if(mat>18.)col=mix(vec3(.14,.033,.11),vec3(.38,.158,.21),n);
     float light=edge(p-vec2(0,1))+edge(p-vec2(1,0))*.5+edge(p-vec2(0,2))*.31;
     float shadow=edge(p+vec2(0,1))+edge(p+vec2(1,0))*.38;
     col+=vec3(.38,.247,.075)*light-.18*shadow;
     if(mat<18.)col+=.042*sin(9.*p.x+7.*p.y);
    }
   }
  }
  gl_FragColor=vec4(col+.017*(grain-.5),1.);
}`;function iT(){return Gt(({box:r,ball:e,poly:t,rod:n,ring:i})=>{let s=11092249,a=16758563,o=3349315;for(let l of[-.614,.614])i(o,l,-.514,0,.181,.088,16),i(a,l,-.514,.056,.127,.038),e(o,l,-.514,.022,.144,.144,.061,10),e(15195888,l,-.514,.096,.064,.064,.044,7);t(s,[[-1,.376],[-.826,-.39],[.81,-.39],[1,.376]],.44,0,0,0,.043);for(let l=0;l<3;l++)r(l===1?10238486:12739870,0,-.232+l*.246,.248,1.639+l*.13,.202,.07,.021);for(let l of[-1,1]){r(o,0,.38*l,.19,2.09+.17*l,.142,.319,.034),r(a,0,.38*l,.352,2.07+.17*l,.066,.053,.015),r(5261430,l*.69,0,.31,.155,.713,.07,.023,0,0,-l*.17);for(let c of[-1,1])e(a,l*(.69+c*.038),c*.217,.355,.052,.052,.042,7)}r(5583437,0,0,.323,.574,.574,.131,.063,0,0,.785),r(a,0,0,.403,.444,.444,.093,.032,0,0,.785),r(585726,0,0,.492,.289,.289,.106,.054,0,0,.785)})}function rT(){return Gt(({cone:r,box:e,ball:t})=>{r(16768941,0,.609,0,.363,.564,1.26,9),r(14301476,0,1.512,0,.012,.518,.729,9),e(4923444,0,.24,.5,.235,.489,.112),e(8664366,0,.536,.508,.283,.102,.121),t(16759351,0,1.89,0,.074)})}function Uv(r){let e=r.ctx,t=new ue.Scene,n=new ue.OrthographicCamera(-1,1,1,-1,.1,70),i=Ot(123),s=139,a=184,o=new Uint32Array(s*a),l=new Uint8Array(o.buffer),c=new ue.DataTexture(l,s,a);c.needsUpdate=!0,c.magFilter=c.minFilter=ue.NearestFilter;let h=pn(t,nT,{soil:{value:c},cells:{value:new ue.Vector2(s,a)},origin:{value:new ue.Vector2},span:{value:new ue.Vector2},first:{value:0}}),u=hi(),f=Gt(({cone:g})=>{g(8470307,0,.235,0,.064,.125,.426,7);for(let b=0;b<3;b++)g([950340,5680152,9952262][b],0,.525+.232*b,0,.031,.377-b*.056,.591,8)}),d=ci(t,rT(),u),p=ci(t,Gt(({box:g,ball:b})=>{for(let w=0;w<4;w++){let C=Qe*w/4;g(8861477,Be(C)*.44,le(C)*.44,0,.882,.061,.073,0,0,0,C),g(16772285,Be(C)*.644+le(C)*.086,le(C)*.644-Be(C)*.086,.012,.525,.194,.05,0,0,0,C)}b(8991281,0,0,.087,.133),b(16762409,0,0,.161,.084)}),u),v=[],x=uh(),m=js(!0);for(let[g,b,w]of[[-.407,1.21,f],[-.328,.86,f],[-.117,1.22,f],[-.036,.76,f],[.119,2,x],[.185,1.13,f],[.267,1.09,m],[.38,.91,f],[.436,1.36,f]])v.push({x:g,size:b,m:ci(t,w,u)});let _=new ue.DirectionalLight(16772540,2.7);_.position.set(-.56,1,1),t.add(_,new ue.HemisphereLight(16777215,15638718,1.72));let y=ci(t,iT(),u),S=St(t,new ue.DodecahedronGeometry(1,0),new ue.MeshPhongMaterial({shininess:35}),210),E=ei(t,Yi(),16750345,0,0,-2,4,4,.45),T,U,B,A,M,N,k,X,q,G=0,$=0,_e=!1,W=null,te=0,j=0,Y=0,Me=!1,be=-10,Ae=!1,Ge=0,Q=0,oe=0,ee=0,ie=0,ne=[],pe=0,Ue=.62,Ne=0,me=0;function L(){r.tools([["Dig",()=>xe(0),ee===0],["TNT \xB7 "+oe,()=>xe(1),ee===1],["Lob \xB7 "+ie,()=>xe(2),ee===2]])}function xe(g){ee=g,L(),r.hint(["Drag through sandstone. Your dig meter is limited.","Tap a point in the rock to set a blast.","Tap a landing point to lob a cluster bomb."][g])}let ve=[];function Ee(){_e=!1,W=null,$=0,G=0,Ge=0,j=0,Ae=!1,Me=!1,Ne=0,me=0,Ue=Ze(.86,.6+.043*pe),Q=it(710,1480-pe*119),oe=2+Number(r.boost),ie=1,ee=0,ne=[],L();for(let g=0;g<a;g++)for(let b=0;b<s;b++){let w=g*s+b,C=b/s,D=g/a,I=dn(C-.5),V=D+.039*Be(C*9.42)+.017*le(C*17),J=0;D<.679&&(J=12,V<.409-.36*I*I&&I<.467&&D>.063+.031*Be(C*15)&&(J=V>.345?1:V>.301?4:V>.236?1:V>.193?2:V>.153?1:V>.116?3:1),Math.abs(I-.33)*1.17+Math.abs(D-.525)<.087&&(J=D>.51?5:2)),D>.681&&D<.932&&I>.49-1.596*(D-.68)&&(J=21),pe&&D>.46&&D<.503&&Math.abs(C-.5-.22*Be(pe))<.166&&(J=21),I>.486&&D<.68&&(J=21),J>0&&J<9&&$++,o[w]=J===0?0:(J|i()*65534<<8|4278190080)>>>0}c.needsUpdate=!0}Ee();function Te(){T=r.w,U=r.h,B=U*(T<U?.237:.191),N=U*(T<U?.553:.573),M=Ze(T*.963,N*1.44),A=(T-M)*.5,k=M/14,X=B+.931*N,q=Ye(Jr(s*Ze(M,N)/M*.076),7,13),h.res.value.set(T,U),h.origin.value.set(A/T,B/U),h.span.value.set(M,N),n.position.set(0,0,30),n.left=-T/(2*k),n.right=T/(2*k),n.top=U/(2*k),n.bottom=-n.top,n.updateProjectionMatrix();let g=(U*.5-B+N*.03)/k,b=Ze(1,U*.146/(k*2.5));for(let{x:w,size:C,m:D}of v)D.position.set(w*14,g,.4),D.scale.setScalar(C*b),D.rotation.y=-.36;d.position.set(-3.18,g,0),d.scale.setScalar(b),p.position.set(-3.18,g+1.126*b,.694),p.scale.setScalar(b)}function se(g,b,w=q,C=!1){let D=It((g-A)/M*s),I=It((b-B)/N*a);for(let V=it(0,I-w);V<Ze(a,I+w+1);V++)for(let J=it(0,D-w);J<Ze(s,D+w+1);J++){let ce=V*s+J;if(!((o[ce]&255)!==12||(V-I)**2+(J-D)**2>w*w)){if(!C){if(!Q)return;Q--,Ne++}o[ce]=0,i()<.034&&ve.push({x:A+J*M/s,y:B+V*N/a,v:(i()-.5)*6,u:C?-i()*5:i()*3,age:0})}}}function we(g,b,w,C){if(g==="up"){_e=!1,W=null;return}if(Me){g==="down"&&C-be>1.1&&(pe++,Ee(),r.hint("Fill the cart. Dark rock resists blasting."));return}if(ee!==0){if(g!=="down")return;if(ee===1&&!oe||ee===2&&!ie){r.say("Out of charges");return}let D=Ye((b-A)/M,.05,.95),I=Ye((w-B)/N,.1,.67);ne.push({u:D,v:I,t:C,duration:ee===1?.51:.81,type:ee}),ee===1?oe--:ie--,Ae=!0,L();return}if(Q<=0){r.hint("Out of dig power. Use a blast or restart.",2);return}if(W){let D=Jr(Math.hypot(b-W.x,w-W.y)/(M*.024));for(let I=1;I<D;I++)se(Ut(W.x,b,I/D),Ut(W.y,w,I/D))}W={x:b,y:w},se(b,w),_e=Ae=!0}function ye(){for(let g=a-2;g>=0;g--){let b=i()>.5,w=b?1:-1,C=g*s;for(let D=b?1:s-2;D>=1&&D<s-1;D+=w){let I=C+D,V=o[I],J=V&255;if(!V||J>8)continue;if(g>=a*.93){G++,o[I]=0,Y=1;continue}let ce=I+s;if(o[ce]){let F=i()>.5?1:-1;if(!o[ce+F])ce+=F;else if(!o[ce-F])ce-=F;else continue}o[ce]=V,o[I]=0}}}function R(g,b){for(h.time.value=b,te+=g;te>.0084;)Ae&&ye(),te-=.0084;G>=$*Ue&&!Me&&(Me=!0,be=b,r.say("Packed to the brim!",1.4),r.hint("Cart filled! Tap the mine for a harder shaft.")),c.needsUpdate=!0;let w=Ye(G/$/Ue),C=Ze(1.77,N/k*.139);Y*=yt(-g*4);let D=(U*.5-X)/k-.21*C+.044*le(b*29)*Y;y.position.set(0,D,0),y.scale.setScalar(C),y.rotation.z=.026*Y*le(b*24),Me&&(y.position.y+=.43*le(gt*Ye((b-be)*2.46))),p.rotation.z=-b*.79,E.position.set(0,D+.34,-2),E.scale.setScalar(C*4.68),E.material.opacity=.24+.71*Y,S.clear();for(let I=0;I<It(128*w);I++){let V=I*47%113/59-.933,J=I/128*.667-.143,ce=.36+(1-V*V)*(J+.095);S.put(V*C,y.position.y+ce*C,-.19,.224,.165,.135,I,0,I,[16759552,16755456,16768837,16735768,61183][I%5])}S.update(),r.renderer.render(t,n);for(let I of ve){if(I.age+=g,I.x+=g*I.v*k,I.y+=(I.u+I.age*9)*g*k,I.age>.51)continue;e.save(),e.fillStyle=I.u>1.4?"#fd983c":"#8b5129",e.translate(I.x,I.y),e.rotate(I.age*7);let V=k*.155*(1-I.age*2);e.fillRect(-V,-V,V*2,V*2),e.restore()}for(;ve[0]?.age>.51;)ve.shift();if(e.save(),e.globalCompositeOperation="lighter",Me&&b-be<1.16){let I=(b-be)/1.16;for(let V=0;V<48;V++){let J=V*53.1,ce=(1.1+1.34*(V%4))*k*I;Tt(e,T*.5+Be(J)*ce,X+le(J)*ce-k*(3*I-3*I*I),k*.231*(1-I),"#ffcf49",I*6)}}for(let I=0;I<66;I++){let V=17*I%126+5,J=I*43%86,ce=o[J*s+V]&255;!ce||ce>8||Tt(e,A+V*M/s,B+J*N/a,k*.44*it(0,le(I*77+b*3.8))**12,"#fffed6",b*.34)}if(Y>.12)for(let I=0;I<8;I++){let V=(b*1.87+I*.273)%1;Tt(e,T/2+k*C*.89*le(I*7.5),X-k*V*C,k*.31*le(V*gt)*Y,"#ffda26",b)}e.restore(),_e&&W&&(e.beginPath(),e.arc(W.x,W.y,q*M/s,0,Qe),e.strokeStyle="#fff0a6",e.lineWidth=2,e.stroke());for(let I of ne){let V=Ye((b-I.t)/I.duration),J=A+I.u*M,ce=B+I.v*N,F=I.type===1?J:Ut(T*.5,J,V),H=I.type===1?ce:Ut(X,ce,V)-le(V*gt)*N*.51,Se=I.type===1?25:19;if(V>=1&&!I.burst){if(I.burst=!0,se(J,ce,Se,!0),I.type===2)for(let he of[-1,1])se(J+he*M*.143,ce-N*.048,14,!0);!oe&&!ie&&Q&&(ee=0,L())}if(!I.burst)e.beginPath(),e.ellipse(J,ce,Se*M/s,Se*N/a,0,0,Qe),e.lineWidth=2,e.strokeStyle="#ffe58d",e.stroke(),e.beginPath(),e.arc(F,H,k*.48,0,Qe),e.fillStyle=I.type===1?"#dd2236":"#542c8b",e.fill(),Tt(e,F,H-k*.49,k*.315,"#fff6ad",V*4);else{let he=Ye(1-(b-I.t-I.duration)*3.3);e.save(),e.globalCompositeOperation="lighter",zt(e,J,ce,k*4,"#ff941a",he),Tt(e,J,ce,k*3*he,"#fff199",he),e.restore()}}ne=ne.filter(I=>b-I.t<I.duration+.39),!Q&&!ie&&!oe&&!ne.length&&!Me&&(me+=g,me>3.6&&(me=-100,r.prompt("Shaft blocked",Math.floor(100*w)+"% of a cart. Try digging a narrower channel first.",[["Try another route",()=>{Ee(),r.hint("Drag through stone to reach the cart.")}]]))),r.mark(Math.floor(100*w)),r.stat("Dig "+Math.ceil(Q/(Q+Ne)*100)+"% \xB7 Pit "+(pe+1)),r.score("Cart",Math.floor(100*w)+"%")}return{scene:t,resize:Te,input:we,frame:R,cancel(){_e=!1,W=null}}}var sT=`
float hash(vec2 p){ vec3 v=fract(p.xyx*vec3(.1031,.143,.153));v+=dot(v,v.zyx+27.);return fract((v.x+v.z)*v.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){
 vec2 p=(uv0-.5)*res/res.y;
 vec2 q=p*4.+time*.037;
 float n=.0;
 for(int i=0;i<5;i++){n+=abs(noise(q)-.5)*.43;q=mat2(1.5,1.18,-1.18,1.5)*q;}
 vec3 col=mix(vec3(.045,.033,.17),vec3(.37,.11,.62),smoothstep(.17,.76,n));
 col+=vec3(.17,.23,.67)*exp(-abs(n-.51)*11.)*clamp(length(p)*1.34,0.,1.);
 col+=vec3(.06,.31,.53)*smoothstep(.27,.72,p.y+p.x*.6);
 gl_FragColor=vec4(col,1.);
}`;function Nv(r){let e=r.ctx,t=new ue.Scene,n=new ue.OrthographicCamera(-1,1,1,-1,.1,40),i=pn(t,sT),s=new ue.DirectionalLight(13103103,3);s.position.set(-3,6,9),t.add(s,new ue.HemisphereLight(16775679,13280511,2.3));let a=St(t,Kr(.84,.84,.19,.126),new ue.MeshPhongMaterial({shininess:46}),64),o=St(t,new ue.TorusGeometry(.283,.031,7,28),new ue.MeshPhongMaterial,36),l=St(t,new ue.OctahedronGeometry(.166),new ue.MeshPhongMaterial({flatShading:!0}),32),c,h=[],u=[],f=[],d,p=0,v,x,m,_,y=0,S=0,E=!1,T=0,U=null,B=W=>[W%c,Math.floor(W/c)],A=W=>{let[te,j]=B(W);return[x/2+(te-(c-1)/2)*v,m*.51+(j-(c-1)/2)*v]};function M(W,te){let[j,Y]=B(W),[Me,be]=B(te);return Math.abs(j-Me)+Math.abs(Y-be)===1}function N(){x=r.w,m=r.h,v=Ze(x*.907/c,m*(m<525?.638:.67)/c,138),n.position.z=12,n.left=-x/(2*v),n.right=-n.left,n.top=m/(2*v),n.bottom=-n.top,n.updateProjectionMatrix(),i.res.value.set(x,m)}function k(){r.tools([["Undo",()=>{h.length>1&&h.pop()}],["Clear",()=>{h=[u[0]]}],["Hint \xB7 "+d,()=>{if(!d)return r.say("Hints refill next board");d--,T=r.t+2,h=[u[0]],k()}]])}function X(){c=p<1?3:p<4?4:5;let W=Ot(p*57+143);u=Array.from({length:c*c},(te,j)=>Math.floor(j/c)%2?Math.floor(j/c)*c+c-1-j%c:j);for(let te=0;te<80;te++){W()<.5&&u.reverse();let j=u.map((Y,Me)=>Me).filter(Y=>Y>1&&M(u[0],u[Y]));if(j.length){let Y=j[Math.floor(W()*j.length)];u=[...u.slice(0,Y).reverse(),...u.slice(Y)]}}p>0&&u.splice(0,p%3),f=u.filter((te,j)=>!j||j===u.length-1||j%Math.ceil(u.length/(p<3?3:4))===0&&j<u.length-2),h=[u[0]],T=0,E=!1,d=(p<2?2:1)+Number(r.boost),N(),k(),r.hint("Light every tile once. Visit numbers in order.")}X();function q(W){let te=h.at(-1);if(W===te)return;if(h.at(-2)===W){h.pop();return}let j=f.indexOf(W),Y=h.filter(Me=>f.includes(Me)).length;if(h.includes(W)||!M(te,W)||j>=0&&j!==Y||W===u.at(-1)&&h.length!==u.length-1){(!E||M(te,W))&&(y=r.t+.35,r.say(j>=0&&j!==Y?"Find "+(Y+1)+" first":W===u.at(-1)?"Save the last number for the end":"One step sideways or up and down",.7));return}h.push(W),S=r.t+.29,T=0,h.length===u.length?(p++,r.mark(p),r.score("Circuits",p),r.stat(h.length+" / "+u.length+" lit"),r.prompt("Circuit restored","All "+u.length+" tiles lit in one path.",[["Next puzzle",X]])):u.every(Me=>h.includes(Me)||!M(Me,W)||Me===u.at(-1)&&h.length<u.length-1)&&r.say("Dead end \xB7 Undo or clear",1)}function G(W,te,j){if(W==="up"){E=!1,U=null;return}W==="down"&&(E=!1),U=[te,j];let Y=u.find(Me=>{let[be,Ae]=A(Me);return Math.hypot(be-te,Ae-j)<.46*v});Y!==void 0&&q(Y),E=!0}function $(W,te,j,Y,Me){e.beginPath(),e.moveTo(...W);for(let be=1;be<=9;be++){let Ae=be/9,Ge=be===9?0:v*.036*le(be*99.1+Math.floor(Y*18)*18.55);e.lineTo(W[0]+(te[0]-W[0])*Ae+Ge,W[1]+(te[1]-W[1])*Ae-Ge)}e.lineWidth=Me,e.strokeStyle=j,e.lineJoin="round",e.stroke()}function _e(W,te){i.time.value=te,a.clear(),o.clear(),l.clear();for(let Me of u){let[be,Ae]=A(Me),Ge=(be-x/2)/v,Q=(m/2-Ae)/v,oe=h.includes(Me),ee=Me===h.at(-1),ie=f.includes(Me);a.put(Ge,Q-.06,0,1,.986,.95,0,0,0,oe?103881:2367067),a.put(Ge,Q,.14,.96,.96,.94,0,0,0,oe?347537:ie?6894977:2368851),o.put(Ge,Q,.28,1,1,1,0,0,te,oe?5111798:ie?16757285:5659300),ie||l.put(Ge,Q,.41,1,1.35,1,.24,te+Me,.085,oe?1376252:11833087)}for(let Me of[a,o,l])Me.update();if(r.renderer.render(t,n),e.save(),e.globalCompositeOperation="lighter",T>te)for(let Me=1;Me<Ze(6,u.length);Me++)$(A(u[Me-1]),A(u[Me]),"#ffe083",te,3);for(let Me=1;Me<h.length;Me++){let be=A(h[Me-1]),Ae=A(h[Me]);$(be,Ae,"#08eeff86",te,v*.1),$(be,Ae,"#acffff",te,v*.035)}for(let Me of h)zt(e,...A(Me),.49*v,"#00ccee",.37);let[j,Y]=A(h.at(-1));zt(e,j,Y,v*.63,te<y?"#ff2952":"#22edff",.7),te<S&&Tt(e,j,Y,v*.46,"#fff",te*7),e.restore();for(let[Me,be]of f.entries()){let[Ae,Ge]=A(be);Yt(e,Me+1,Ae,Ge,v*.33,h.includes(be)?"#fff":"#ffe688",h.includes(be)?"#145a8e":"#5b2442")}r.score("Circuits",p),r.stat(h.length+" / "+u.length+" lit")}return{scene:t,input:G,resize:N,frame:_e}}var aT=`
uniform float depth;
void main(){
 vec2 p=(uv0-.5)*res/res.y;
 float r=length(p)-.014*sin(59.*p.y)-.009*cos(64.*p.x);
 vec3 col=mix(vec3(.083,.043,.18),vec3(.26,.119,.198),exp(-r*7.));
 col+=.023*sin(r*31.+depth);
 float top=uv0.y-depth;
 if(top>.699){
  float mountains=sin(p.x*27.)*.024+.011*sin(p.x*60.);
  col=mix(vec3(.86,.76,.96),vec3(.3,.66,1.),smoothstep(.72,1.,top));
  if(top<.827+mountains)col=vec3(.345,.36,.699);
  if(top<.766-.74*mountains)col=vec3(.187,.26,.51);
  if(top<.728)col=vec3(.61,.87,.23);
 }
 gl_FragColor=vec4(col,1.);
}`;function oT(){return Gt(({ball:r,box:e,rod:t,ring:n,cone:i})=>{e(1188435,0,-.07,0,.79,.47,.32,.1),e(16749856,0,.065,0,.76,.446,.48,.083),r(16768838,0,.23,0,.37,.25,.28,11),e(4272212,0,.156,.25,.558,.3,.132,.079),e(6485498,0,.168,.322,.437,.17,.049,.04);for(let s of[-1,1])e(22904,s*.111,.168,.36,.056,.127,.025,.012),n(2237001,.344*s,-.141,.17,.142,.083),r(16756520,s*.343,-.142,.215,.104,.104,.064);i(9549522,0,-.41,0,.278,0,.443,9);for(let s=0;s<3;s++)i(16776155,0,-.249-s*.11,0,.275-s*.065,.26-s*.065,.049,9,0,0,-.129);t(4662070,[0,.348,0],[0,.589,0],.03),r(16724803,0,.627,0,.09)})}function Fv(r){let e=r.ctx,t=new ue.Scene,n=new ue.OrthographicCamera(-1,1,1,-1,.01,50),i=pn(t,aT,{depth:{value:0}}),s=new ue.DirectionalLight(16768686,2.38);s.position.set(-3,7,8),t.add(s,new ue.HemisphereLight(15202559,16367612,1.8));let a=St(t,Kr(.984,.979,.584,.092),new ue.MeshPhongMaterial({shininess:17}),560),o=St(t,new ue.DodecahedronGeometry(.156),new ue.MeshLambertMaterial({flatShading:!0}),1250),l=St(t,new ue.OctahedronGeometry(.26),new ue.MeshPhongMaterial({flatShading:!0}),370),c=ci(t,oT(),hi()),h=r.recall("mine3",{ore:0,spent:0,tank:0,motor:0,holes:[],level:0}),{ore:u,spent:f,tank:d,motor:p,level:v}=h,x=new Set(h.holes),m=()=>r.boost?4:0,_=()=>17+m()+d*5,y=18+v*3,S=3,E=-1,T=3,U=-1,B=0,A=_(),M,N,k,X=-1,q=0,G=0,$=0,_e=(ie,ne)=>ne*7+ie,W=(ie,ne)=>{let pe=_e(ie,ne),Ue=Ot(170+pe*3017+v*194)();return ne<0||x.has(pe)?-1:ne===0&&ie===3?2:ne===y&&ie===3?25:Ue<.072?6:Ue<.148?3:Ue<.378?2:0};function te(){r.store("mine3",{ore:u,spent:f,tank:d,motor:p,holes:[...x],level:v})}function j(){N=r.w,k=r.h,M=Ze(.93*N/7,k/8.78,115),n.position.z=11,n.left=-N/(2*M),n.right=N/(2*M),n.top=k/(2*M),n.bottom=-n.top,n.updateProjectionMatrix(),i.res.value.set(N,k)}let Y=()=>6+d*5;function Me(){r.prompt("Drill shed",u-f+" ore to spend \xB7 Tank holds "+_()+" fuel. Mined tunnels stay open across visits.",[...u-f>=Y()?[["Tank +5 \xB7 "+Y()+" ore",()=>{f+=Y(),d++,A+=5,te(),Ae()}]]:[],...!p&&u-f>=14?[["Cut lift costs \xB7 14 ore",()=>{f+=14,p=1,te(),Ae()}]]:[],["Back to mine",()=>{},"Tank upgrades cost "+Y()+" ore. "+(p?"Express lift fitted.":"Express lift costs 14 ore.")]])}let be=()=>Math.max(0,Math.ceil((E+1)/(p?4:2)));function Ae(){r.tools([["Lift \xB7 "+be()+" fuel",()=>Ge(!0),B>0],["Shed \xB7 "+(u-f),Me]])}function Ge(ie){if(E<0)return r.say("Dig down to collect ore");if(ie&&A<be()&&B)return r.prompt("Too deep for the lift","Climb back through your tunnel for free, or leave "+B+" ore behind for a tow.",[["Keep climbing",()=>{}],["Leave cargo",()=>Ge(!1)]]);let ne=A>=be(),pe=ne?B:0;u+=pe,te(),pe&&r.mark(u);let Ue=B;A=_(),S=3,E=-1,B=0,G=0,Ae(),ne?r.say(pe?"Banked "+pe+" ore":"Tank refilled"):r.prompt("Tow to safety","Out of fuel. You lost "+Ue+" loose ore. Your tunnels and bank are safe.",[["Back down",()=>{}],["Drill shed",Me]])}function Q(ie,ne){if(ie<0||ie>6||ne<-1||ne>y||Math.abs(S-ie)+Math.abs(E-ne)!==1)return;let pe=W(ie,ne),Ue=pe===-1?0:1;if(A<Ue)return Ge(!1);if(G=ne<E?gt:ie>S?gt/2:ie<S?-gt/2:0,S=ie,E=ne,pe>=0&&(x.add(_e(S,E)),te(),A-=Ue,q=r.t+.26,pe===6?(A=Ze(_(),A+6),r.say("+6 fuel",.6)):pe&&(B+=pe,r.say("+"+pe+" ore",.5))),E===y&&S===3){u+=B,r.mark(u),v++,x.clear(),te(),r.prompt("Core recovered","You banked "+B+" ore. The next mine runs three cells deeper.",[["New mine",()=>r.retry()]]);return}if(A<=0&&E>=0)return Ge(!1);E===-1?(B&&(u+=B,r.mark(u),te(),r.say("Banked "+B),B=0),A=_()):A<=be()+1&&r.hint("Lift now or climb back through open tunnels.",2.2),Ae()}function oe(ie,ne,pe){if(ie!=="down")return;let Ue=ne-N*.5-(T-3)*M,Ne=pe-k*.335-(U-X)*M;Math.abs(Ue)<M*.41&&Math.abs(Ne)<M*.41?Q(S,E+1):Math.abs(Ue)>Math.abs(Ne)?Q(S+Math.sign(Ue),E):Q(S,E+Math.sign(Ne))}function ee(ie,ne){let pe=1-yt(-ie*16);T=Ut(T,S,pe),U=Ut(U,E,pe),X=Ut(X,Math.min(E,y-2),1-yt(-ie*9));let Ue=k*.165/M+X;i.depth.value=(X+1)*M/k,i.time.value=ne,a.clear(),o.clear(),l.clear();let Ne=Math.max(0,It(Ue-k/(2*M))-1),me=Ze(y,Math.ceil(Ue+k/(2*M))+1);for(let L=Ne;L<=me;L++)for(let xe=0;xe<7;xe++){let ve=xe-3,Ee=Ue-L,Te=_e(xe,L),se=W(xe,L),we=Ot(Te*13+659);if(se<0)continue;let ye=L>=11?[3352930,4534403,6368646]:L>=5?[7223381,8405060,7419465]:[11488819,12740412,10832689];a.put(ve,Ee,0,1,1,1,0,0,0,ye[It(we()*3)]),L||a.put(ve,Ee+.393,.1,1,.17,1,0,0,0,9295922);for(let R=0;R<3;R++){let g=.38+we()*.345;o.put(ve+we()*.68-.34,Ee+we()*.55-.275,.293,g,g*.7,g*.42,0,Te,we(),se===2?16755732:7091778)}if(se===2)for(let R=0;R<3;R++)o.put(ve+.168*Be(R*2.1+ne*.4),Ee+.14*le(R*2.1+ne*.4),.4,1,1,1,0,R+ne*.53,R,16760332);if(se===6||se===3||se===25){let R=se===25?1.38:.95;l.put(ve,Ee,.501,R,1.45*R,R,.17,ne+Te,0,se===25?16730254:se===3?651519:5502537)}}c.position.set(T-3,Ue-U+.025*le(ne*8),.89),c.rotation.z=G+.052*le(ne*16),c.scale.setScalar(1+Math.max(0,q-ne)*.43);for(let L of[a,o,l])L.update();r.renderer.render(t,n);for(let L=Ne;L<=me;L++)for(let xe=0;xe<7;xe++){let ve=W(xe,L),Ee=N*.5+(xe-3)*M,Te=k*.335+(L-X)*M;ve===6&&Yt(e,"+",Ee,Te,.42*M,"#fff","#146244"),ve===25&&Tt(e,Ee,Te,M*.37,"#ffffcf",ne),Math.abs(xe-S)+Math.abs(L-E)===1&&(e.beginPath(),e.roundRect(Ee-.452*M,Te-.452*M,M*.904,M*.904,.105*M),e.lineWidth=2.1,e.strokeStyle="#ffe38c",e.stroke())}Ne===0&&Yt(e,"\u2193  "+(y+1)+" m",N/2+2.24*M,k*.335+X*-M-M*.998,M*.33,"#fff3b8"),zt(e,N*.5+(T-3)*M,k*.335+(U-X)*M,M*.95,"#ffcc33",.17),r.score("Cargo",B),r.stat("Fuel "+A+"  \xB7  "+it(0,E+1)+" m")}return j(),Ae(),{scene:t,input:oe,resize:j,frame:ee}}var lT=[["helix","Helix Mine","#57f6ed","Tap numbered seams in order to save fuel.","m",[10,40,90],"drill","+4 fuel at each refill",lv],["thaw","First Spring","#ffacd6","Tap the ice to plant 5 warm springs.","%",[65,80,100],"kingdom","+6 home defenders per world",vv],["kingdom","Crown World","#ffdf73","Pick a blue fort, then tap a target. Drag to spin.","forts",[1,4,10],"charge","+3 starting knights",xv],["prism","Prism Vault","#70e7ff","Hold to fire. Bank your beam off the walls.","gems",[8,25,60],"helix","+3 starting fuel",Ev],["gold","Liquid Gold","#ffcd45","Drag to eat smaller drops. Avoid red.","oz",[7,20,42],"sands","An extra stick of dynamite",yv],["sands","Gold Rush","#ffb274","Dig to the cart. Save a blast for a blockage.","%",[35,75,100],"thaw","One extra spring",Uv],["ink","Scarlet Edge","#ffad9d","Tap each target as its ring turns gold.","combo",[3,7,14],"storm","One extra hint each puzzle",wv],["storm","Stormweaver","#ae9dff","Connect a path through every rune once.","circuits",[1,3,6],"gold","+4 seconds per round",Nv],["charge","Sky Charge","#cafa81","Choose a side. Keep enough knights to win.","peak",[18,85,240],"prism","An extra shield point",Dv],["drill","Deep Drift","#ffc24c","Mine adjacent rock. Surface before fuel runs out.","ore",[7,28,70],"ink","One extra guard",Fv]],kt=lT.map(([r,e,t,n,i,s,a,o,l])=>({id:r,name:e,color:t,guide:n,unit:i,marks:s,to:a,gift:o,create:l})),ti=new Map(kt.map(r=>[r.id,r]));var ut=r=>document.getElementById(r),hd=ut("world"),ad=ut("paint"),na=ad.getContext("2d"),gi=ut("stage"),mn=ut("sheet"),Xe=ut("content"),cT={up:"M12 21V3m-7 7 7-7 7 7",down:"M12 3v18m-7-7 7 7 7-7",history:"M4 6V2M4 6h4M4 6a9 9 0 1 1-1 8M12 7v6l4 2",library:"M3 4h7v7H3zM14 4h7v7h-7zM3 15h7v6H3zM14 15h7v6h-7z",share:"M21.5 3 15 21l-4.4-7.4L3 9.4 21.5 3ZM10.6 13.6 21.5 3",bookmark:"M5 4q0-1.6 1.6-1.6h10.8Q19 2.4 19 4v17.4l-7-4.8-7 4.8Z",heart:"M12 21C-4 11 4 0 12 7 20 0 28 11 12 21Z",close:"M5 5l14 14M5 19 19 5",retry:"M4 3v6h6M4 9a8.6 8.6 0 1 1 0 7",star:"M12 2 15 8.5 22 9.4 17 14.4 18.3 21.7 12 18.1 5.7 21.7 7 14.4 2 9.4 9 8.5Z"};function fm(r,e=""){return'<svg viewBox="0 0 24 24" aria-hidden="true" class="'+e+'"><path d="'+cT[r]+'" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" fill="'+(r==="star"?"currentColor":"none")+'"/></svg>'}for(let r of document.querySelectorAll("[data-icon]"))r.insertAdjacentHTML("afterbegin",fm(r.dataset.icon));function Nn(r,e){ut(r).textContent!==String(e)&&(ut(r).textContent=e)}function $e(r,e,t,n=""){let i=document.createElement(e);return i.className=n,t!==void 0&&(i.textContent=t),r.append(i),i}function mt(r,e,t,n="sub"){let i=$e(r,"button",e,n);return i.onclick=t,i}function ia(r,e){try{return JSON.parse(localStorage.getItem("flickvale.1."+r))??e}catch{return e}}var Bv;function ph(r){ut("msg").hidden=!1,Nn("msg",r),clearTimeout(Bv),Bv=setTimeout(()=>ut("msg").hidden=!0,2400)}function ts(r,e){try{localStorage.setItem("flickvale.1."+r,JSON.stringify(e))}catch{ph("Storage unavailable. This visit stays in memory.")}}var om=ia("records",{}),ea=ia("history",[]),pi=new Set(ia("saved",[])),di=new Set(ia("liked",[])),dh=ia("daily",{}),am=[...kt],ns=[...new Set((new URLSearchParams(location.search).get("mix")||"").slice(0,96).split(",").filter(r=>ti.has(r)))];ns.length>1&&kt.splice(0,kt.length,...ns.map(r=>ti.get(r)),...kt.filter(r=>!ns.includes(r.id)));var Ao=ns.length>1?"?mix="+ns.join(","):"",lm=r=>"https://berngames.com/games/flickvale/?mix="+r.map(e=>e.id).join(",")+"#"+r[0].id,fh=new Map,Di=r=>om[r.id]||0,vr=(r,e=Di(r))=>r.marks.filter(t=>t<=e).length,Vv=()=>kt.reduce((r,e)=>r+vr(e),0),mi=(r,e)=>e+(["%","m"].includes(r.unit)?"":" ")+r.unit,dm=r=>kt.find(e=>e.to===r.id),cm=r=>vr(dm(r))>0,sd=()=>new Date().toISOString().slice(0,10);function hT(){let r=Math.floor(Date.now()/864e5)%kt.length;return[am[r],am[(r+3)%10],am[(r+7)%10]]}var Nt,yr,Rt,dt,Ji=0,Eo=0,$i=null;var pm,Xn=null,xi=0,Ov="Library",mh=["helix","magma","candy"],Gv=location.hash.slice(1),od=ti.get(Gv)||kt[0],rd=Number(new URLSearchParams(location.search).get("beat")),gr=rd>0&&rd<1e8&&Number.isInteger(rd)?rd:0,Zi,Qr,es;var Hv=0;mn.addEventListener("click",r=>{performance.now()<Hv&&(r.preventDefault(),r.stopImmediatePropagation())},!0);function Ui(r,e=!1){Hv=e?performance.now()+270:0,mn.open||mn.showModal(),mn.dataset.lock=String(e),ut("close").hidden=e,Nn("sheetTitle",r),Xe.replaceChildren(),Xe.scrollTop=0,Xn&&(Nt?.cancel?.(),Xn=null,gi.style.transform="")}function is(){mn.close(),Eo=0}ut("close").onclick=is;mn.addEventListener("cancel",r=>{mn.dataset.lock==="true"&&r.preventDefault()});mn.onclick=r=>{if(r.target===mn&&mn.dataset.lock!=="true"){let e=mn.getBoundingClientRect();(r.clientX<e.left||r.clientX>e.right||r.clientY<e.top||r.clientY>e.bottom)&&is()}};var ld;function uT(){ld||(ld=setTimeout(ss,650))}function ss(){clearTimeout(ld),ld=0,$i&&($i.value=Math.max($i.value,dt.high),$i.secs=Math.round(dt.age-pm),ts("history",ea))}function fT(){pm=dt.age,$i={id:Rt.id,look:Rt.id==="helix"?xi:0,at:Date.now(),value:dt.high,secs:0},ea.push($i),ss()}function ud(){let r=vr(Rt);ut("stars").innerHTML=[0,1,2].map(e=>fm("star",e<r?"lit":"")).join(""),ut("stars").title=r+" of 3 stars \xB7 Goals and perks",ut("save").setAttribute("aria-pressed",pi.has(Rt.id)),ut("like").setAttribute("aria-pressed",di.has(Rt.id));for(let[e,t,n,i]of[["like",di.has(Rt.id),"Liked","Like"],["save",pi.has(Rt.id),"Saved","Save"]]){let s=ut(e);s.title=t?"Remove from "+n.toLowerCase():i+" game",s.querySelector("span").textContent=t?n:i}}function Co(r){return ia("journey."+r.id,null)}function ta(r,e=Xe,t=null,n=null,i=0){let s=mt(e,"",n||(()=>{is(),rs(kt.indexOf(r),0,!1,i)}),"row");r===Rt&&s.setAttribute("aria-current",!0);let a=$e(s,"img");a.src="covers/"+r.id+".jpg",a.alt="",a.loading="lazy";let o=$e(s,"span");$e(o,"b",r.name);let l=Co(r);$e(o,"small",t??(l?"Resume \xB7 "+l.label:(fh.has(r.id)?"Resume  \xB7  ":"")+(Di(r)?"Best "+mi(r,Di(r)):r.guide)));let c=vr(r);return $e(s,"span",c?"\u2605 "+c:"\u203A","medal"),s}function Wn(r="Library"){ss(),Ov=r,Ui("Flickvale");let e=$e(Xe,"div",void 0,"tabs");for(let t of["Library","History","Saved","Daily"])mt(e,t,()=>Wn(t),t===Ov?"current":"");if(r==="History"){let i=function(){n?.remove();let s=Math.max(t-30,0);for(;t>s;){let a=ea[--t],o=ti.get(a.id);if(!o)continue;let l=new Date(a.at).toLocaleString(void 0,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}),c=$e(Xe,"div",void 0,"visitLine");ta(o,c,l+" \xB7 "+mi(o,a.value||0)+(a.look?" \xB7 "+["","Magma","Sugar"][a.look]:""),null,a.look);let h=mt(c,"",()=>vm(o,a.look),"");h.innerHTML=fm("share"),h.setAttribute("aria-label","Share "+o.name)}t&&(n=mt(Xe,"Older visits",i))};$e(Xe,"p","Your visits on this browser, newest first. Live runs pause while you explore.","fine"),ea.length||$e(Xe,"p","No visits yet.");let t=ea.length,n;i(),ea.length&&mt(Xe,"Clear history",()=>{Ui("Clear recent visits?"),$e(Xe,"p","Saved games, stars and records will stay on this device."),mt(Xe,"Clear visits",()=>{ea.length=0,$i=null,ts("history",[]),Wn("History")},"primary"),mt(Xe,"Cancel",()=>Wn("History"))})}else if(r==="Saved"){let t=$e(Xe,"div",void 0,"filters");mt(t,"Bookmarks \xB7 "+pi.size,()=>Wn("Saved"),"current"),mt(t,"Liked \xB7 "+di.size,()=>Wn("Liked"),""),pi.size||$e(Xe,"p","Tap the bookmark to keep a game here.");let n=[...pi].reverse().map(i=>ti.get(i)).filter(Boolean);n.length>1?(mt(Xe,"Share my mix  \xB7  "+n.length+" games",()=>cd(lm(n),"Play my Flickvale mix"),"primary"),$e(Xe,"p","Your link starts with these games in this order, then the rest of Flickvale. Scores and history stay private.","fine")):n.length&&$e(Xe,"p","Save a second game to share a playable mix.");for(let i of n)ta(i);n.length>1&&mt(Xe,"Edit my mix",()=>gm(n))}else if(r==="Liked"){e.children[2].className="current";let t=$e(Xe,"div",void 0,"filters");mt(t,"Bookmarks \xB7 "+pi.size,()=>Wn("Saved"),""),mt(t,"Liked \xB7 "+di.size,()=>Wn("Liked"),"current"),di.size||$e(Xe,"p","Tap the heart on games you like. Your likes are private on this browser.");for(let n of[...di].reverse())ti.has(n)&&ta(ti.get(n))}else if(r==="Daily"){let t=hT(),n=t.filter(i=>dh[sd()]?.[i.id]>=i.marks[0]).length;$e(Xe,"h3",n===3?"Daily trio complete!":n+" / 3 games completed"),$e(Xe,"p","Hit the first star in these three games today. Everyone gets the same trio. New games at midnight UTC.");for(let i of t)ta(i,Xe,(dh[sd()]?.[i.id]>=i.marks[0]?"\u2713 Done":"Reach "+mi(i,i.marks[0]))+" \xB7 Best today "+mi(i,dh[sd()]?.[i.id]||0));mt(Xe,"Share the trio",()=>cd(lm(t),"Today\u2019s Flickvale trio \u2022 "+t.map(i=>i.name).join(", ")+" \u2022 "+n+"/3"))}else{let t=kt.filter(i=>vr(i)>0).length;$e(Xe,"div",Vv()+" / 30 stars   \xB7   "+t+(t===1?" perk":" perks")+" unlocked","trail"),Ao&&$e(Xe,"p","Shared mix \xB7 "+ns.length+" games first, then the full library.");let n=kt.filter(i=>Co(i)).sort((i,s)=>Co(s).at-Co(i).at);n.length&&!Ao&&$e(Xe,"h3","Continue playing");for(let i of Ao?kt:[...n,...kt.filter(s=>!n.includes(s))])n.length&&!Ao&&i===kt.find(s=>!n.includes(s))&&$e(Xe,"h3","Explore"),ta(i);mt(Xe,"Submit a game",mm),mt(Xe,"Controls & privacy",dT)}}function dT(){Ui("Controls & privacy"),$e(Xe,"p","Swipe up on the bottom bar or from a side edge. On a computer, scroll or press \u2191 and \u2193. R restarts. L opens the library and H shows your history."),$e(Xe,"p","Flickvale keeps visits, bookmarks, likes, skill settings, progress and scores in this browser. Returning in this tab resumes your run. Crown World saves battles. Prism Vault saves at wave boundaries. First Spring saves each planting. Other rounds restart when you reload. No account or purchase required."),$e(Xe,"p","Your share link includes a game and, if you choose, a score to beat. It does not include your history. Challenges use the honor system."),mt(Xe,"Report a problem",()=>{location.href="mailto:berngameshq@gmail.com?subject="+encodeURIComponent("Flickvale report \xB7 "+Rt.name)}),mt(Xe,"Submit a game",mm),mt(Xe,"Back to library",()=>Wn())}function mm(){Ui("Submit a game"),$e(Xe,"p","Anyone can pitch an original mobile browser game to Bern Games. Send a public HTTPS demo for review. Your demo stays out of the feed until we agree on permission and review it.");let r=$e(Xe,"form"),e={};for(let[n,i,s,a]of[["studio","Creator or studio","text","Your public name"],["game","Game title","text","Game name"],["demo","Playable link","url","https://\u2026"],["guide","How do you play?","text","One gesture and one objective"]]){let o=$e(r,"label",i),l=e[n]=$e(o,"input");l.type=s,l.placeholder=a,l.maxLength=n==="demo"?480:120,l.required=!0,s==="url"&&(l.pattern="https://.+")}$e(r,"p","Submit only games you can authorize. No login, downloads or sensitive data. Include any content warnings. Use your mail app to send the draft.","fine");let t=$e(r,"button","Create submission email","primary");r.onsubmit=n=>{n.preventDefault();let i=Object.fromEntries(Object.entries(e).map(([h,u])=>[h,u.value.trim()])),s="Creator: "+i.studio+`
Title: `+i.game+`
Demo: `+i.demo+`
Controls: `+i.guide+`
I have permission to submit this demo for review.
Content notes: `,a="berngameshq@gmail.com",o="mailto:"+a+"?subject="+encodeURIComponent("Flickvale submission \xB7 "+i.game)+"&body="+encodeURIComponent(s);Ui("Ready to send"),$e(Xe,"p","Send this pitch to "+a+". No submission has been sent yet.");let l=$e(Xe,"textarea");l.value=s,l.rows=7;let c=$e(Xe,"a","Open mail app","primary");c.href=o,mt(Xe,"Copy pitch",()=>xm(l.value,l))}}function pT(){Ui(Rt.name),$e(Xe,"p",Rt.guide),$e(Xe,"div","Best "+mi(Rt,Di(Rt))+"  \xB7  "+Vv()+" stars in your collection","trail");for(let t of Rt.marks)$e(Xe,"p",(t<=Di(Rt)?"\u2605  ":"\u2606  ")+mi(Rt,t)+(t===Rt.marks[0]?"  \xB7  Unlocks a perk":""));let r=dm(Rt),e=ti.get(Rt.to);$e(Xe,"h3","Perks travel between games"),ta(e,Xe,(vr(Rt)?"Unlocked  \xB7  ":"Earn your first star  \xB7  ")+Rt.gift),ta(r,Xe,(cm(Rt)?"Active on fresh runs  \xB7  ":"Get one star here  \xB7  ")+r.gift),mt(Xe,"Daily trio",()=>Wn("Daily")),mt(Xe,"Submit a game",mm)}var hm=(r,e=0,t=0)=>"https://berngames.com/games/flickvale/"+(t?"?beat="+t:"")+"#"+(r.id==="helix"&&mh[e]||r.id);async function xm(r,e){try{return await navigator.clipboard.writeText(r),e&&e.select(),!0}catch{if(e){e.select();try{return document.execCommand("copy")}catch{}}return!1}}async function cd(r,e){if(navigator.share)try{await navigator.share({title:"Flickvale",text:e,url:r});return}catch(a){if(a.name==="AbortError")return}let t=mn.open&&Xe.querySelector("[data-share]");t&&t.remove(),mn.open||Ui("Share");let n=$e(Xe,"section");n.dataset.share="yes",$e(n,"p",e);let i=$e(n,"input");i.readOnly=!0,i.value=r;let s=await xm(r,i);$e(n,"p",s?"Link copied.":"Select and copy this link."),n.scrollIntoView({block:"nearest"})}function gm(r){Ui("Make a mix"),$e(Xe,"p","Choose up to ten games. The first one opens immediately. Your bookmarks stay the same.");let e=()=>gm(r);for(let[n,i]of r.entries()){let s=$e(Xe,"div",void 0,"mixline"),a=$e(s,"img");a.src="covers/"+i.id+".jpg",a.alt="",$e(s,"b",i.name);for(let[o,l]of[["\u2191",-1],["\u2193",1],["\xD7",0]]){let c=mt(s,o,()=>{r.splice(n,1),l&&r.splice(n+l,0,i),e()},"");c.disabled=l!==0&&!r[n+l],c.setAttribute("aria-label",(l?l<0?"Move up ":"Move down ":"Remove ")+i.name)}}r.length>1&&mt(Xe,"Share "+r.length+" games",()=>um("My mix",lm(r),"Play my Flickvale mix",r[0],e),"primary");let t=$e(Xe,"div",void 0,"chooseMix");for(let n of kt)r.includes(n)||mt(t,"+ "+n.name,()=>{r.push(n),e()},"sub");mt(Xe,"Back to saved",()=>Wn("Saved"))}function um(r,e,t,n,i){Ui(r);let s=$e(Xe,"div",void 0,"sharePreview"),a=$e(s,"img");a.alt="",a.src="covers/"+n.id+".jpg";let o=$e(s,"canvas");o.setAttribute("aria-label","Scan to play"),kv.default.toCanvas(o,e,{margin:3,width:320,errorCorrectionLevel:"M"}).catch(()=>o.remove()),$e(Xe,"p","Scan to play or send the link. No account required.","fine");let l=$e(Xe,"input");l.value=e,l.readOnly=!0,l.onclick=()=>l.select();let c=$e(Xe,"div",void 0,"shareActions"),h=mt(c,"Copy link",async()=>{h.textContent=await xm(e,l)?"Copied!":"Select above"},"primary");navigator.share&&mt(c,"Share\u2026",()=>cd(e,t));let u=$e(c,"a","Save QR","sub");u.download=n.id+"-flickvale.png",u.href=o.toDataURL(),i&&mt(Xe,"Back",i)}function vm(r=Rt,e=xi){let t=hm(r,e);um("Share "+r.name,t,"Play "+r.name+" on Flickvale",r),Di(r)&&mt(Xe,"Challenge a friend  \xB7  "+mi(r,Di(r)),()=>um("Challenge a friend",hm(r,e,Di(r)),"Can you "+(r.unit==="%"&&Di(r)===100?"match":"beat")+" my "+mi(r,Di(r))+" in "+r.name+"?",r,()=>vm(r,e))),mt(Xe,"Make a mix",()=>gm([r,...[...pi].reverse().filter(n=>ti.has(n)&&n!==r.id).map(n=>ti.get(n))]))}function Wv(){Nn("unit",dt.label),Nn("score",dt.value),Nn("detail",dt.detail),Nn("guide",dt.guide),ut("tools").replaceChildren();for(let[r,e,t,n]of dt.buttons){let i=mt(ut("tools"),r,()=>e(),t?"picked":"");n&&i.setAttribute("aria-label",n)}}function mT(r){let e=Co(r),t={age:0,high:0,label:"",detail:"",value:"",guide:r.guide,buttons:[],noticeUntil:0,hintUntil:1/0,resume:e?.data||null,checkpoint(n,i){t.resume=i,ts("journey."+r.id,i?{at:Date.now(),label:n,data:i,high:t.high}:null)},more(n,i,s){Ui(n),i&&$e(Xe,"p",i);for(let[a,o,l,c]of s){let h=mt(Xe,void 0,()=>{is(),o()},c?"primary":l?"row":"sub"),u=$e(h,"span");$e(u,"b",a),l&&$e(u,"small",l)}},score(n,i){t.label=n,t.value=i,Nn("unit",n),Nn("score",i)},stat(n){t.detail=n,Nn("detail",n)},hint(n,i=1/0){t.guide=n,t.hintUntil=t.age+i,Nn("guide",n)},say(n,i=1.2){t.noticeUntil=t.age+i,Nn("notice",n),ut("notice").hidden=!1},tools(n){t.buttons=n,Wv()},toolLabel(n,i,s=!1){let a=ut("tools").children[n];!a||!t.buttons[n]||(t.buttons[n][0]!==i&&(a.textContent=i,t.buttons[n][0]=i),!!t.buttons[n][2]!==s&&(t.buttons[n][2]=s,a.classList.toggle("picked",s)))},prompt(n,i,s){t.reopen=()=>t.prompt(n,i,s),Ui(n,!0),$e(Xe,"p",i);for(let[a,[o,l,c]]of s.entries()){let h=mt(Xe,void 0,()=>{t.reopen=null,is(),l()},a===0&&!c?"primary":c?"row":"sub"),u=$e(h,"span");$e(u,"b",o),c&&$e(u,"small",c)}mt(Xe,"Next  \xB7  "+kt[(Ji+1)%kt.length].name,()=>{is(),Ro(1)}),mt(Xe,"Share "+r.name,()=>cd(hm(r,xi,t.high),t.high?"I got "+mi(r,t.high)+" in "+r.name+". Your turn!":"Play "+r.name)),!["kingdom","thaw","prism"].includes(r.id)&&!s.some(a=>a[1]===t.retry)&&mt(Xe,"Restart "+r.name,t.retry,"textOnly")},retry(){rs(Ji,0,!0,xi)},resetRun(){t.checkpoint("",null),rs(Ji,0,!0,xi)},mark(n){let i=Math.floor(n);if(!(i>t.high&&i<1e9))return;t.high=i;let s=vr(r),a=sd(),o=dh[a]??={};if(i>(o[r.id]||0)&&(o[r.id]=i,ts("daily",dh)),i>Di(r)&&(om[r.id]=i,ts("records",om),vr(r)>s)){ud();let l=ti.get(r.to);ph(s?"\u2605".repeat(vr(r))+"  "+r.name+" \xB7 "+mi(r,i):"\u2605 "+l.name+" unlocked perk \xB7 "+r.gift)}gr&&r===od&&(i>gr||gr===100&&i===100&&r.unit==="%")&&(ph("Challenge won! "+mi(r,i)),gr=0),uT()},recall:(n,i)=>ia(r.id+"."+n,i),store:(n,i)=>ts(r.id+"."+n,i),gain:cm(r),get boost(){return cm(r)},get t(){return t.age},reduced:matchMedia("(prefers-reduced-motion: reduce)").matches,renderer:yr,ctx:na,canvas:hd,screen:ad,clean:!0,w:Qr,h:es,pixel:Zi};return t}function xT(r){yr.shadowMap.enabled=["thaw","kingdom"].includes(r.id),yr.setRenderTarget(null),yr.setClearColor(854297)}function fd(){Qr=gi.clientWidth,es=gi.clientHeight,Zi=Math.min(devicePixelRatio||1,2,Math.sqrt(225e4/(Qr*es))),ad.width=Qr*Zi,ad.height=es*Zi,na.setTransform(Zi,0,0,Zi,0,0),yr&&(yr.setPixelRatio(Zi),yr.setSize(Qr,es,!1)),dt&&(Object.assign(dt,{w:Qr,h:es,pixel:Zi}),Nt?.resize?.())}function Xv(r){xi=r,Nt.setStyle?.(xi);try{history.replaceState({},"",location.pathname+location.search+"#"+mh[r])}catch{}$i&&($i.look=r,ss()),qv()}function qv(){let r=["Crystal","Magma","Sugar"];dt.tools(r.map((e,t)=>[e,()=>Xv(t),t===xi]))}function ym(){Xn?.playing&&!Xn.defer&&Nt?.cancel?.(),Xn=null,gi.style.transform=""}function rs(r,e=0,t=!1,n){if(!yr)return;ym(),t||Nt?.suspend?.(),ss(),t&&mn.open&&is(),Ji=(r+kt.length)%kt.length,Rt=kt[Ji];let i=Rt;if(t){let o=fh.get(i.id);o?.app.leave?.(),o?.app.scene&&Yf(o.app.scene),fh.delete(i.id)}Number.isInteger(n)&&i.id==="helix"&&(xi=n),document.body.dataset.view=i.id,document.body.style.setProperty("--accent",i.color),Nn("name",i.name);let s=kt[(Ji+1)%kt.length];Nn("coming",s.name),ut("poster").src="covers/"+s.id+".jpg",Nn("up",matchMedia("(pointer:coarse)").matches?"SWIPE UP":"NEXT"),Nn("guide",i.guide),ut("notice").hidden=!0,ut("msg").hidden=!0,ut("error").hidden=!0,document.title=i.name+" \xB7 Flickvale";try{history.replaceState({},"",location.pathname+(gr&&i===od?"?beat="+gr:Ao)+"#"+(i.id==="helix"?mh[xi]:i.id))}catch{}let a=fh.get(i.id);xT(i),dt=a?.run||mT(i),Nt=null,na.reset?.(),fd();try{Nt=a?.app||i.create(dt),fh.set(i.id,{run:dt,app:Nt}),Nt.resize?.(),i.id==="helix"&&(Nt.setStyle(xi),qv()),Wv(),ud(),Eo=0,!t||!$i?fT():pm=0,!a&&dt.resume&&Nt.restored&&(dt.high=Math.max(dt.high,Co(i)?.high||0)),dt.reopen?dt.reopen():gr&&i===od?dt.say((gr===100&&i.unit==="%"?"Match ":"Beat ")+mi(i,gr),3):Ao&&!a&&Ji<ns.length?dt.say("Shared mix \xB7 "+(Ji+1)+" of "+ns.length,1.6):!a&&dt.gain?dt.say("\u2605 "+dm(i).gift,2.1):a&&dt.boost&&!dt.gain&&dt.say("Perk ready on restart",2.3),e!==0&&!dt.reduced&&(gi.getAnimations().forEach(o=>o.cancel()),gi.animate([{transform:"translateY("+e*56+"%)",opacity:.2},{transform:"translateY(0)",opacity:1}],{duration:300,easing:"cubic-bezier(.19,1,.34,1)"}),ut("caption").animate([{transform:"translateY(9px)",opacity:.28},{transform:"translateY(0)",opacity:1}],{duration:255}))}catch(o){_m(o)}}function _m(r){console.error(r),ut("error").hidden=!1,Nt=null}function Ro(r){rs(Ji+r,r)}function Yv(r){let e=Eo?Math.min(.052,(r-Eo)/1e3):.001;if(Eo=r,!mn.open&&!document.hidden&&Nt){dt.age+=e,dt.age>dt.noticeUntil&&(ut("notice").hidden=!0),dt.age>dt.hintUntil&&dt.hint(Rt.guide),na.setTransform(Zi,0,0,Zi,0,0),na.clearRect(0,0,Qr,es),na.save();try{Nt.frame(e,dt.age)}catch(t){_m(t)}na.restore()}requestAnimationFrame(Yv)}var Zv=0,zv=-1e3;function bm(r,e){r.addEventListener("pointerdown",t=>{if(!t.isPrimary||t.button!==0||mn.open||!Nt||Xn||e&&t.target.closest("button"))return;let n=ut("play").getBoundingClientRect(),i=t.clientX-n.left,s=t.clientY-n.top,a=e&&["helix","charge","drill"].includes(Rt.id);Xn={id:t.pointerId,sx:i,sy:s,x:i,y:s,at:performance.now(),playing:e,defer:a},e&&(r.setPointerCapture(t.pointerId),a||Nt.input?.("down",i,s,dt.age))}),r.addEventListener("pointermove",t=>{if(!Xn||t.pointerId!==Xn.id)return;let n=Xn,i=ut("play").getBoundingClientRect();n.x=t.clientX-i.left,n.y=t.clientY-i.top,n.playing&&!n.defer?Nt.input?.("move",n.x,n.y,dt.age):Math.abs(n.y-n.sy)>12&&(r.hasPointerCapture(t.pointerId)||r.setPointerCapture(t.pointerId),dt.reduced||(gi.style.transform="translateY("+Ye((n.y-n.sy)*.5,-175,175)+"px)"))})}bm(gi,!0);bm(ut("dock"),!1);bm(ut("edges"),!1);function Jv(r){if(!Xn||Xn.id!==r.pointerId)return;let e=Xn;Xn=null,gi.style.transform="";let t=r.clientY-gi.getBoundingClientRect().top,n=t-e.sy;if(r.type==="pointercancel"){Nt?.cancel?.();return}if(e.playing&&!e.defer){Nt.input?.("up",e.x,e.y,dt.age);return}r.type==="pointerup"&&(Math.abs(n)>43&&Math.abs(n)>Math.abs(e.x-e.sx)*1.15?(Zv=performance.now()+270,Ro(n<0?1:-1)):e.playing&&e.defer&&(Nt.input?.("down",e.sx,e.sy,dt.age),Nt.input?.("up",e.sx,e.sy,dt.age)))}window.addEventListener("pointerup",Jv);window.addEventListener("pointercancel",Jv);ut("dock").addEventListener("click",r=>{performance.now()<Zv&&(r.stopImmediatePropagation(),r.preventDefault())},!0);window.addEventListener("wheel",r=>{if(mn.open||r.ctrlKey||Math.abs(r.deltaY)<12)return;r.preventDefault();let e=performance.now();e-zv>470&&Ro(r.deltaY>0?1:-1),zv=e},{passive:!1});window.addEventListener("keydown",r=>{if(r.metaKey||r.altKey||r.ctrlKey||r.repeat||mn.open)return;let e=r.key.toLowerCase();e==="r"&&$v(),e==="l"&&Wn(),e==="h"&&Wn("History"),e==="s"&&Rt.id==="helix"&&Xv((xi+1)%3),(e==="arrowup"||e==="arrowdown")&&(r.preventDefault(),Ro(e==="arrowup"?-1:1)),/^[0-9]$/.test(e)&&rs((+e+9)%10),r.code==="Space"&&Nt?.strike&&(r.preventDefault(),Nt.strike())});ut("next").onclick=()=>Ro(1);ut("previous").onclick=()=>Ro(-1);function $v(){Nt?.restart?Nt.restart():rs(Ji,0,!0)}ut("retry").onclick=$v;ut("library").onclick=ut("brand").onclick=()=>Wn();ut("history").onclick=()=>{ss(),Wn("History")};ut("like").onclick=()=>{let r=Rt.id;di.has(r)?di.delete(r):di.add(r),ts("liked",[...di]),ud(),di.has(r)&&!dt.reduced&&ut("like").querySelector("svg").animate([{transform:"scale(.81)"},{transform:"scale(1.34)"},{transform:"scale(1)"}],{duration:312}),ph(di.has(r)?"Liked \xB7 Find it in Saved \u2192 Liked":"Like removed")};ut("save").onclick=()=>{let r=Rt.id;pi.has(r)?pi.delete(r):pi.add(r),ts("saved",[...pi]),ud(),ph(pi.has(r)?"Saved to your library":"Removed from saved")};ut("stars").onclick=pT;ut("share").onclick=()=>vm();window.addEventListener("resize",fd);new ResizeObserver(()=>{(gi.clientWidth!==Qr||gi.clientHeight!==es)&&fd()}).observe(ut("play"));window.addEventListener("pagehide",()=>{Nt?.suspend?.(),ss()});window.addEventListener("hashchange",()=>{let r=location.hash.slice(1),e=ti.get(r)||kt[0];is(),rs(kt.indexOf(e),0,!1,Math.max(0,mh.indexOf(r)))});document.addEventListener("visibilitychange",()=>{Eo=0,document.hidden&&(ym(),Nt?.suspend?.(),ss())});hd.addEventListener("webglcontextlost",r=>{r.preventDefault(),ym(),Nt=null});hd.addEventListener("webglcontextrestored",()=>location.reload());try{yr=new ue.WebGLRenderer({canvas:hd,alpha:!1,antialias:!0,powerPreference:"high-performance",stencil:!1}),fd(),rs(kt.indexOf(od),0,!1,Math.max(0,mh.indexOf(Gv))),requestAnimationFrame(Yv)}catch(r){_m(r)}})();
