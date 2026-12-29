import{a as Me,b as ce}from"./chunk-BOUCHKXK.js";import{a as U,b as ze}from"./chunk-M3LZPIJS.js";import{A as K,B as be,C as ne,H as we,e as h,f as F,g as ae,h as A,i as ie,k as E,l as ue,m as J,n as ve,q as he,r as me,u as ge,w as ye}from"./chunk-JX2GMXTY.js";var le=[30,100,205,355,580],Le=[0,8,27,70,138,255],Q=[1,3,8,15,32,70],B=[.21,.38,.56,.77,1.18,1.75],se=["villagers","cars","trees","cottages","halls","castles"];function Te(t){let b=[],s=5937+t;function f(r,e,n){let u=b.length;if(n===1){let v=Math.abs(e-Math.round(e/5.8)*5.8)>Math.abs(r-Math.round(r/5.8)*5.8),p=u%3?1:-1;if(v?e=(Math.floor(e/5.8)+.5)*5.8+p*.36:r=(Math.floor(r/5.8)+.5)*5.8-p*.36,b.some(m=>m.id===1&&Math.hypot(m.x-r,m.z-e)<1.48))return;b.push({x:r,z:e,id:n,i:u,dir:p,horizontal:v})}else b.push({x:r,z:e,id:n,i:u,ox:r,oz:e})}for(let r=0;r<12;r++){let e=r*Math.PI/6+.14,n=1.74,[u,v]=[n*Math.cos(e),n*Math.sin(e)],p=r%6*.7-1.75,m=r<6?1.42:-1.42,k=[[u,v],[p,m],[m,p],[u*1.13,v*(r%2?.82:1.2)],[p*.77+m*.42,m-p*.37]][t-1];f(...k,0)}for(let r=0;r<4;r++){let e=r*Math.PI/2;f(3*Math.cos(e),3*Math.sin(e),1)}for(let r=-4;r<=4;r++)for(let e=-4;e<=4;e++){if(!e&&!r)continue;s=Math.imul(s,1664525)+1013904223>>>0;let n=e*5.8,u=r*5.8,v=Math.hypot(e,r),p=[2,e===0?3:2,r===0?2:3,e*r===0?2:4,e===0?2:r===0?3:5][t-1],m=v<1.8?p:Math.min(5,Math.floor(v)+ +(s%3===1));f(n,u,m),m<5&&(f(n-1.63,u+1.51,0),f(n+1.45,u-1.5,1)),m<4&&(f(n+1.48,u+1.44,2),f(n-1.46,u-1.34,0)),(e+r)%2===0&&e<4&&f(n+2.8,u+.15,1)}return{level:t,items:b,score:0,x:0,z:0,r:.54,tier:0}}function Ce(t,b){t.time=(t.time||0)+b;for(let s of t.items)if(!(s.eaten||s.pulled))if(s.id===1){let f=s.horizontal?"x":"z";s[f]+=s.dir*b*(1.05+.14*t.level),Math.abs(s[f])>26.6&&(s[f]*=-.99)}else s.id===0&&(s.x=s.ox+.23*Math.sin(t.time*1.57+s.i),s.z=s.oz+.17*Math.cos(t.time*1.57+s.i))}function ke(t,b,s,f,r){let e=(5.35+2.36*t.r)*f;t.x=Math.min(25,Math.max(-25,t.x+e*b)),t.z=Math.min(25,Math.max(-25,t.z+e*s));for(let n of t.items)if(!n.eaten&&n.id>t.tier&&n.id>=2){let u=t.x-n.x,v=t.z-n.z,p=Math.hypot(u,v),m=t.r*.78+B[n.id]*.86;p<m&&p>1e-4&&(t.x+=u*(m/p-1),t.z+=v*(m/p-1))}for(let n of t.items){if(n.eaten||n.id>t.tier)continue;let u=Math.hypot(t.x-n.x,t.z-n.z);if(u>t.r+B[n.id]*.8+.39){n.pulled=!1;continue}if(u>t.r*.74+B[n.id]*.69){n.pulled=!0;let v=1-Math.exp(-f*9);n.x+=(t.x-n.x)*v,n.z+=(t.z-n.z)*v;continue}n.eaten=!0,t.score+=Q[n.id],r(n)}for(t.r=.54+Math.sqrt(t.score)*.127;t.score>=Le[t.tier+1];)t.tier++}var Ve=`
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
 if(z<.286){discard;}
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
 gl_FragColor=vec4(col,1.);
}`;function rt(t){let b=new h.Scene,s=new h.Scene,f=new h.OrthographicCamera(-1,1,1,-1,.1,10);f.position.z=3;let r=t.renderer,e=t.ctx,n=ge(4883),u=r.extensions.has("EXT_color_buffer_float"),v=new h.WebGLRenderTarget(256,256,{type:u?h.HalfFloatType:h.UnsignedByteType,depthBuffer:!1}),p=be(b,Ve,{field:{value:v.texture},texel:{value:new h.Vector2},center:{value:new h.Vector2},scale:{value:1},hit:{value:0}}),m=K(s,new h.PlaneGeometry(2,2),new h.ShaderMaterial({transparent:!0,depthTest:!1,depthWrite:!1,blending:h.AdditiveBlending,vertexShader:`varying vec2 p;varying vec3 tint;
  void main(){tint=instanceColor;p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;varying vec3 tint;void main(){
   float f=max(0.,1.-dot(p,p));gl_FragColor=vec4(tint*f*f*f,1.);
  }`}),260),k,I,g,P,q,Ee,Ne,Pe=new h.Color(1,0,0),Oe=new h.Color(0,1,0),fe=new h.Color(.46,0,0),M=t.stage,qe=Te(M),X=le[M-1],L=new h.Scene,j=new h.OrthographicCamera(-1,1,1,-1,.1,150),xe=ze(22),je=[8045622,2801556,16758860,8834547,15108295][M-1],De=[3359848,4351095,8537688,5267362,5716357][M-1],_e=U(({box:c})=>{c(2808312,0,-1,0,180,.1,180),c(De,0,-.41,0,53,1,53);for(let a=-4;a<=4;a++)for(let w=-4;w<=4;w++){let y=a*5.8,x=w*5.8;if(c(16769448,y,.11,x,4.44,.19,4.44,.18),c(je,y,.215,x,4.11,.095,4.11,.12),a===0&&w===0){for(let d=-2;d<=2;d++)c(16775915,y+2.88,.124,x+d*.158,.57,.024,.084),c(16775915,y+d*.158,.124,x+2.88,.084,.024,.57);for(let d=0;d<6;d++){let z=d*F/3+.2+M;c(16377015,1.12*ie(z),.28,1.12*A(z),.37,.053,.22,.03,0,-z,0)}}if(a<4)for(let d=-2;d<3;d++)c(15925210,y+2.9,.115,x+d,.072,.012,.43);if(w<4)for(let d=-2;d<3;d++)c(15925210,y+d,.115,x+2.9,.43,.012,.072)}}),Ue=ye(L,_e,xe),de=new h.DirectionalLight(16772313,2.35);de.position.set(5,12,5),L.add(de,new h.HemisphereLight(16775935,13549565,1.89));let $=(c,a,w)=>U(({box:y,ball:x,cone:d})=>{y(c,0,.315,0,.34,.34,.265,.068),y(1650776,0,.178,0,.307,.105,.226,.027),x(w,0,.608,0,.235,.229,.221),x(a,0,.746,-.058,.248,.154,.218),x(a,-.142,.73,.093,.107,.104,.086);for(let z of[-1,1])x(2364462,.088*z,.63,.207,.028,.046,.021),x(16777215,.088*z-.005,.65,.224,.011),x(2234433,.099*z,.072,.04,.086,.087,.108),x(c,.183*z,.367,0,.085,.102,.103),x(w,.199*z,.267,.061,.066,.076,.072)}),S=c=>U(({box:a,ball:w,cone:y})=>{a(1054263,0,.133,0,.57,.19,1.04,.046),a(c,0,.252,0,.664,.247,1.16,.074),a(1590644,0,.421,-.051,.577,.281,.7,.089),a(7064820,0,.469,.246,.532,.188,.131,.033,.28),a(c,0,.584,-.06,.57,.079,.501,.037),a(14674157,0,.166,.571,.46,.058,.08,.017);for(let x of[-1,1]){a(16776368,x*.191,.288,.567,.156,.081,.038,.013),a(16590669,x*.21,.291,-.574,.13,.094,.024,.012),a(c,x*.29,.464,-.093,.035,.195,.062);for(let d of[-1,1])y(1120305,x*.301,.15,d*.363,.152,.152,.128,10,0,0,F/2),y(13495551,x*.367,.15,d*.363,.078,.078,.019,8,0,0,F/2)}}),Ie=U(({cone:c,ball:a})=>{c(10634532,0,.39,0,.11,.16,.79),a(624473,0,.89,0,.57,.76,.53),a(4975191,0,1.23,0,.53,.63,.53),a(12255043,.11,1.53,.06,.31,.39,.33)}),ee=[$(2644967,5711421,16757366),S(16329798),Ie,ce(),ce(),Me(!0),$(16726901,16621851,16765605),$(16764707,3282987,12082229),S(16759560),S(2938871)].map(c=>K(L,c,xe,168)),Re=[1,1,1,2.5,3.75,2.21],te=K(L,new h.CircleGeometry(1,15),new h.MeshBasicMaterial({color:1917277,transparent:!0,opacity:.31}),500),i=qe,N=.727,C=null,O=10+(M-1)*3+(t.gain&&M>1?2:0),oe=!1,R=0,Y=8.2,Ae=0,Ye=0,Ze=0,V=[],G=[];function Be(){k=t.w,I=t.h,P=k*.5,q=I*.5;let c=ue(t.pixel,1080/J(k,I));v.setSize(Math.round(k*c),Math.round(I*c)),p.texel.value.set(1/v.width,1/v.height),p.center.value.set(P,I-q),p.res.value.set(k,I),f.left=-P,f.right=P,f.top=q,f.bottom=-q,f.updateProjectionMatrix()}t.hint("Hold toward villagers. Grow big enough to swallow the town.");function Ge(c,a,w){if(c==="up"){C=null;return}R||(oe=!0,C={x:a,y:w})}function He(c,a){Ae=a,R||Ce(i,c);let w=C?C.x-P:0,y=C?(C.y-q)/N:0,x=J(k*.163,Math.hypot(w,y));if(oe&&!R){let o=i.tier;ke(i,w/x,y/x,c,l=>{G.push({...l,time:a}),t.fx(l.id>=3?"blast":"pop")}),i.tier!==o&&(t.say("Now eat "+se[i.tier]+"!",.9),t.hint("Aim for "+se[i.tier]+" \xB7 +"+Q[i.tier]+" each. Hold to move.")),t.mark(i.score),O=J(0,O-c),(i.score>=X||!O)&&(R=a,C=null)}R&&a-R>.69&&(R=1/0,i.score<X?t.prompt("Time up",i.score+" / "+X+" points. Swallow bigger objects as soon as you grow.",[["Retry town "+M,t.retry]]):t.clear(M,i.score+" points in the final town.")||t.prompt("Town "+M+" cleared",i.score+" points. The next feast needs "+le[M]+" points.",[["Enter town "+(M+1),t.retry]])),Y=me(Y,8.2+(i.r-.54)*5.9,1-ve(-c*4.2)),g=k/Y,j.left=-k*.5/g,j.right=-j.left,j.top=I*.5/g,j.bottom=-j.top,j.updateProjectionMatrix(),j.position.set(i.x,37.3,i.z+35),j.lookAt(i.x,.32,i.z),te.clear();for(let o of ee)o.clear();function d(o,l=0){let _=o.x+(i.x-o.x)*l,H=o.z+(i.z-o.z)*l;if(E(_-i.x)>Y*.68||E(H-i.z)>I/g*.77)return;let T=o.id,W=Re[T]*(1-l),re=o.i*3.42,We=T===1?o.horizontal?F*.5*o.dir:o.dir===1?0:F:.55*A(re+a*1.54),Fe=T<2&&o.i%3?5+T*2+o.i%3:T;ee[Fe].put(_,(T===1?.118:.28)+(T===0?.061*E(A(a*8+re)):0)+l*.47,H,W,W,W,l*1.36,We+l*3,T===0?.14*A(a*9+re):0,16777215),te.put(_+.06,.275,H+.09,B[T]*1.04,B[T]*.86,1,-F/2,0,0)}let z,pe=1/0;for(let o of i.items)if(!o.eaten){if(d(o),o.id!==i.tier)continue;let l=Math.hypot(o.x-i.x,o.z-i.z);l<pe&&(z=o,pe=l)}for(;G.length&&a-G[0].time>.4;)G.shift();for(let o of G)a-o.time<.22&&d(o,(a-o.time)/.22);te.update();for(let o of ee)o.update();r.render(L,j),m.clear();let D=g*i.r*.86;function Z(o,l,_,H=Pe){m.put(o,l,0,_*1.65,_*1.65,1,0,0,0,H)}V.unshift([i.x,i.z]),V.length>8&&V.pop();for(let o=1;o<V.length;o++)Z((V[o][0]-i.x)*g,(i.z-V[o][1])*g*N,D*(.62-o*.056),fe);Z(0,0,D);for(let o of G){let l=1-he((a-o.time)/.29);l>0&&Z((o.x-i.x)*g*l,(i.z-o.z)*g*l*N,D*(.33+.17*l))}for(let o=0;o<7;o++){let l=a*1.64+o*ae/7;Z(.78*D*ie(l),.76*D*A(l),D*(.32+.09*A(a*5+o)),fe)}p.scale.value=D*5,p.time.value=a,r.setRenderTarget(v),r.setClearColor(0,0),m.update(),r.render(s,f),r.setRenderTarget(null),r.setClearColor(854297),r.autoClear=!1;try{r.render(b,f)}finally{r.autoClear=!0}for(let o of G){let l=(a-o.time)/.4;we(e,"+"+Q[o.id],P+(o.x-i.x)*g,q+(o.z-i.z)*g*N-l*60,18,"#fff9b3","#67350b")}if(oe&&z&&!R){let o=(z.x-i.x)*g,l=(z.z-i.z)*g*N,_=Math.min(1,(P-25)/E(o),(q-111)/E(l)),H=P+o*_,T=q+l*_,W=A(a*7)*2;e.save(),e.translate(H,T),e.lineWidth=2.6,e.strokeStyle="#073851cc",e.fillStyle="#edff85",_===1?(e.beginPath(),e.ellipse(0,0,9+B[i.tier]*g+W,8+B[i.tier]*g*.8+W,0,0,ae),e.stroke(),e.lineWidth=1.5,e.strokeStyle="#f8ffac",e.stroke()):(e.rotate(Math.atan2(l,o)),e.beginPath(),e.moveTo(12+W,0),e.lineTo(-6,-10),e.lineTo(-3,0),e.lineTo(-6,10),e.closePath(),e.fill(),e.stroke()),e.restore()}C&&(e.save(),e.translate(P,q),e.rotate(Math.atan2(C.y-q,C.x-P)),e.beginPath(),e.moveTo(D*1.42,-7),e.lineTo(D*1.42+11,0),e.lineTo(D*1.42,7),e.fillStyle="white",e.fill(),e.restore()),t.score("",i.score+"/"+X),t.stat(Math.ceil(O)+"s"),t.urgent(O<=3)}return{scene:b,frame:He,input:Ge,resize:Be,cancel(){C=null},leave(){p.field.value=null,v.dispose(),ne(s),ne(L)}}}export{rt as gold};
