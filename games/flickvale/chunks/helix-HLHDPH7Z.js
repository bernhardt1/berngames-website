import{A as N,D as nt,F as ce,G as st,H as ve,e as L,f as S,g as I,h as g,i as C,l as re,m as qe,n as ge,o as We,q as je,r as at,s as lt,t as rt,u as ct,v as ee,x as it,y as de}from"./chunk-JX2GMXTY.js";var ft=`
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
}`;function D(l,F,e,p,q=.15,_=.018,te=1){let U=[],v=[],ie=(a,u)=>{U.push(...a),v.push(u)},W=(a,u,x,y)=>{ie(a,y),ie(u,y),ie(x,y)},A=(a,u,x)=>[C(a)*u,g(a)*u,x],w=[[-p,0],[-.08,0],[.035,q*.38],[.11,q],[.16,q*1.35]],f=I/l,m=w.map(([a,u])=>{let x=[];for(let y of[0,1])for(let d=0;d<=te;d++){let J=y?te-d:d,be=at(-f/2+_+u*.22,f/2-_-u*.22,J/te);x.push(A(be,y?F+u:e-u,a))}return x});for(let a=0;a<m.length-1;a++){let u=m[a],x=m[a+1];for(let y=0;y<u.length;y++){let d=(y+1)%u.length;W(u[y],u[d],x[y],[.45,.9,1,.92][a]),W(x[y],u[d],x[d],[.39,.72,.92,1][a])}}let Y=m.at(-1);for(let a=0;a<Y.length;a++)W(Y[a],Y[(a+1)%Y.length],A(.018,(F+e)*.51,.16+q*.58),a%2?.96:.86);for(let a=0;a<m[0].length;a++)W(m[0][(a+1)%Y.length],m[0][a],A(0,(F+e)/2,-p),.45);return nt(U,null,"tone",v)}var yt=`
attribute float tone;varying vec3 P,N,C;varying float cutV;
void main(){
 mat4 mat=modelViewMatrix*instanceMatrix;
 vec4 p=mat*vec4(position,1.);
 P=p.xyz;N=normalize(mat3(mat)*normal);C=instanceColor;cutV=tone;
 gl_Position=projectionMatrix*p;
}`;function mt(l,F){return new L.ShaderMaterial({uniforms:l,side:L.DoubleSide,vertexShader:yt,fragmentShader:`
 ${ft}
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
  ${F?`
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
  if(look==1)finalColor=magma(C,n,V,P,f,gleam,cutV,t,halo,${F?"true":"false"});
  if(look==2)finalColor=sugar(C,n,V,P,f,gleam,cutV,t,halo,${F?"true":"false"});
  gl_FragColor=vec4(finalColor,1.);
 }`})}var xe=["#00dcea","#ff4420","#ffaf08","#9837fb","#14e28c","#ff3381"].map(ee);function Tt(l){let{renderer:F,ctx:e}=l,p=new L.Scene,q=new L.PerspectiveCamera(60,1,.16,94),_=20,te=2.98,U=6,v=ct(667),ie=5,W=I/_,A=1,w=1,f=0,m=0,Y=null,a=1,u=0,x=0,y=-4,d=ee("#fea531"),J=ee("#445788"),be=ee("#17253f"),K={look:{value:0},t:{value:0},hit:{value:rt(80,80,-6)}},ye=mt(K,!0),H=mt(K,!1),Fe=N(p,D(_,2.16,3.73,.47,.19,.009,2),ye,240),Ge=N(p,D(_,2.54,3.89,.58,.088,.012,2),H,240),_e=N(p,D(_,3.84,5.9,2.1,.12,.004,2),H,260),$e=N(p,D(_,3.86,4.07,.36,.022,.008,2),H,240),Ee=N(p,D(40,4.3,4.99,1.52,.085,.009,1),H,520),Le=N(p,D(40,5.16,5.25,.44,.02,.001,1),H,520),De=N(p,D(40,2.04,2.16,.3,.015,.003,1),H,520),He=N(p,D(32,3.78,5.96,.75,.08,.004,2),H,160),Ie=N(p,D(32,5.56,8.37,.96,.13,.02,1),H,160),ke=new L.OctahedronGeometry(.125);ke.setAttribute("tone",new L.Float32BufferAttribute(new Array(ke.getAttribute("position").count).fill(.93),1));let Ce=N(p,ke,ye,560),ze=new L.IcosahedronGeometry(1,0);ze.setAttribute("tone",new L.Float32BufferAttribute(new Array(ze.getAttribute("position").count).fill(.9),1));let Oe=N(p,ze,ye,1450),Qe=[Fe,Ge,_e,$e,Ee,Le,De,He,Ie,Ce,Oe],Pe=it(),Ue=de(p,Pe,3443967,0,0,-30,16,16,1.8),ut=de(p,Pe,11202303,0,0,-30,4,4,2),we=de(p,Pe,16753458,0,0,1,4,4,0),O=0;function ht(o){O=o,K.look.value=o,F.setClearColor([854297,3214873,16287917][o]),Ue.material.color.set([3443967,16744737,16755403][o]),ut.material.color.set([11202303,16760359,16765975][o])}let Ye=0,R=[],ne=[],se=[],G=-1,kt=0,Ct=0,Ve=0,pt=Array.from({length:96},()=>[v()*I,v(),v()+.2,v()]);function Ae(o){return{i:o,twist:o*.386,active:new Set([0,1,2,3,4]),phase:v(),shades:Array.from({length:5},(k,s)=>[0,2,3,4,5][(o+s)%5])}}for(let o=0;o<11;o++)R.push(Ae(o));let Re=o=>o.twist+Ve;function gt(){A=l.w,w=l.h,f=re(A*.491,w*(l.clean?.405:.32),A<750?qe(95,(w*.5-(w<550?101:120))/.78):w*.417),q.aspect=A/w,q.fov=2*Math.atan(w*.5*3.85/(U*f))*180/S,q.updateProjectionMatrix()}function Je(o,k,s){let b=C(o)*3,t=g(o)*3;for(let n=0;n<k;n++){let r=1+v()*4,V=I*v(),T=v(),c=2.5+v()*.82;ne.push({x:c*C(o),y:c*g(o),z:.06,dx:-b*(.48+v()*.4)+C(V)*r,dy:-t*.85+g(V)*r,dz:3+v()*10,size:.036+v()**3*.224,turn:v()*10,life:.4+v()*.61,age:0,k:T<.18?d:T<.31?ee("#fffacf"):xe[s]})}se.push({x:b,y:t,age:0})}let fe=1,Q=!1,$=-2.75,me=-2,M=0,E=0,X=!1,z=0,P=1,j=-S/2,Me=-5,Te=0,h=0,oe=["Slow","Medium","Fast","Hell"],dt=[1.36,2.05,2.92,4.16],Ke=[.64,.55,.47,.38],ae=()=>h?8:[5,6,7][a-1],ue=()=>j,he=()=>h?qe(Ke[M]*.72,Ke[M]-.0013*E):[.63,.57,.5][a-1]+(l.gain?.05:0),vt=()=>h?re([3.8,4.4,5.1,5.85][M],dt[M]+.014*E):[1.45,1.68,2.03][a-1]+z*.018,Z=()=>h?(z*7+h*11)%13<6:a===1?z===2:a===2?z%3===1:z%3!==2,Xe=()=>j+(Z()?-1:1)*P*[2.22,1.99,2.4,2.23,1.89,2.52][(z+h)%6],Be=()=>l.recall("pb."+M,0);function Ze(){let o=Q;l[o?"prompt":"more"]("Endless mine","Three sparks. Pass a target or miss a tap and you lose one. Each pace keeps its own best.",oe.map((k,s)=>[k,()=>Ne(s),"Best  "+l.recall("pb."+s,0)+" taps  \xB7  "+["Wide arcs","Steady climb","Quick turns","Narrow arcs"][s],M===s]).concat(o?[["Back to campaign",l.resetRun]]:[]))}function pe(){P=a===2?-1:1,z=0,j=[-S/2,.47,-2.6][a-1],h&&(P=h%2?1:-1,j=-S/2+h*1.57),$=j-P*2.21}let Se=()=>Math.abs(Math.atan2(g($-ue()),C($-ue())))<=he();a=l.stage,pe(),l.hint("Tap anywhere when the spark enters the gold arc.");function et(o,k){o.active.delete(k);for(let b=k*4;b<k*4+4;b++)Je(Re(o)+b*W,24,o.shades[k]);let s=Re(o)+(k*4+1.5)*W;K.hit.value.set(C(s)*2.8,g(s)*2.8,-U),we.position.set(C(s)*2.85,g(s)*2.85,1.3),we.material.opacity=1.25,y=m,u=1}l.autoEndless=()=>Ne(0);function Ne(o=M){l.boardMode=oe[o].toLowerCase(),l.endless=!0,M=o,E=0,X=!1,Me=-5,l.unpause?.(),R.splice(0,R.length,...Array.from({length:R.length},(k,s)=>Ae(s))),Q=!1,h=1,Te=0,fe=3,me=-2,pe()}function tt(){l.fx("fall"),me=m,u=.58,Te=0,--fe?(h&&($=j-P*3.4),l.say("Miss \xB7 "+fe+" left",.57)):(Q=!0,h?l.prompt(oe[M]+" \xB7 "+E+" taps","Best here \xB7 "+Be()+" taps",[["Try endless again",()=>Ne()],["Change pace",Ze],["Play from ring 1",l.resetRun]]):l.prompt("Spark lost","Strike when the spark touches the gold arc.",[["Retry ring "+a,l.retry]]))}function xt(o){if(o!=="down"||G>0||Q||m-me<.36||m-Me<.116)return;if(h&&!X){X=!0,l.fx("pop");return}if(!Se()){tt();return}let k=Xe(),s=Z();if(h&&(E++,E>Be()&&(l.store("pb."+M,E),l.record?.(oe[M],E))),Me=m,Te++,z++,z<ae()){l.fx("checkpoint",z),x=.42,u=.47;let b=R[0],t=[...b.active][0];z*5/ae()>=5-b.active.size+1&&t!==void 0?et(b,t):Je($,32,d),s&&(P*=-1),j=k;return}for(let b of[...R[0].active])et(R[0],b);l.fx("blast"),G=.001,x=1}function bt(o,k){if(m=k,K.t.value=m,Ve+=o*(.18+.047*re(15,a))*(a%4===0?-1:1),G<0&&!Q){let t=(j-$)*P;(!h||X)&&($+=o*vt()*P),h&&t>=-he()&&(j-$)*P<-he()&&tt()}u*=ge(-o*11),x*=ge(-o*3),we.material.opacity*=ge(-o*10),m-y>.27&&(K.hit.value.z=50);let s=0;if(G>0&&(G+=o*1.75,s=lt(je(G)),G>=1))if(G=-1,s=0,R.shift(),R.push(Ae(R.at(-1).i+1)),h){h++;let t=20+h*10;l.fx("pop"),pe()}else l.mark(a*10),l.clear(a,"You broke through 30 metres.")||(a++,pe());q.position.set(0,0,U-(l.reduced?0:u*.24)),q.rotation.z=l.reduced?0:g(m*60)*u*.025+s*.34,s===0&&Ye>.8&&(Ve-=.34),Ye=s;for(let t of Qe)t.clear();for(let t=0;t<R.length;t++){let n=R[t],r=(-t+s)*te,V=Re(n),T=t===0?1:0;if(!(t===0&&G>0&&s>.94)){for(let c=0;c<_;c++){let i=c*W+V,B=We(c/4);if(n.active.has(B)){let le=T?.03*g(m*3+c*.7):0;Fe.put(0,0,r+le,1,1,1,0,0,i,xe[n.shades[B]]),Ge.put(0,0,r-.35,1,1,1,0,0,i,d)}if(_e.put(0,0,r-.23,1,1,1,0,0,i,J),$e.put(0,0,r+.02,1,1,1,0,0,i,d),t<3){let le=c%4===0?1.46:.74,ot=i-W/2;Ce.put(3.97*C(ot),3.97*g(ot),r+.26,le,le,le,0,0,i,c%4===0?xe[0]:d)}}for(let c=0;c<40;c++){let i=c*W*.5+V-.37*m;t<4&&Ee.put(0,0,r+.26,1,1,c%2?1:1.65,0,0,i,c%2?d:J),t<3&&Le.put(0,0,r+.39,1,1,1,0,0,i,d),n.active.has(We(c/8))&&De.put(0,0,r-.09,1,1,1,0,0,c*W*.5+V-.07,d)}}}for(let t=0;t<32;t++){let n=t*I/32-m*.13;He.put(0,0,1.31,1.22,1.22,1,0,0,n,t%2?J:be),Ie.put(0,0,1.82,1.2,1.2,1,0,0,n+.03,J);let r=t%2?1.5:.83;Ce.put(5.07*C(n),5.07*g(n),1.63,r,r,r,0,0,n,t%4===0?d:xe[0])}for(let t of ne){t.age+=o;let n=t.age/t.life;if(t.x+=t.dx*o,t.y+=t.dy*o,t.z+=t.dz*o,t.dy-=o*3.2,n>1||t.z>5.3)continue;let r=t.size*re(1,(1-n)*3);Oe.put(t.x,t.y,t.z,r,r*(1+t.size*4),r*.73,t.turn+n*4,t.turn+n*13,n*7,t.k)}ne=ne.filter(t=>t.age<t.life&&t.z<5.3);for(let t of Qe)t.update();Ue.scale.setScalar(15+g(m*3)*1.5+x*6),F.render(p,q),e.save(),e.translate(A/2,w/2);let b=e.createRadialGradient(0,0,f*.72,0,0,f*1.61);b.addColorStop(0,"#02072b00"),b.addColorStop(.57,["#02062751","#2404134a","#85265931"][O]),b.addColorStop(1,["#060620c9","#0e0313c6","#58274b6a"][O]),e.fillStyle=b,e.fillRect(-A/2,-w/2,A,w),e.globalCompositeOperation="lighter";for(let[t,n,r,V]of pt){let T=(n+k*r*.14)%1,c=t+T*.33,i=f*(.12+T*T*1.8);if(e.globalAlpha=g(T*S)*.8,V<.23)ce(e,i*C(c),i*g(c),r*4,O===1?"#ff7d1b":"#ffedab",t);else{let B=r*(3+(l.reduced?0:x*f*.34));e.beginPath(),e.moveTo(i*C(c),i*g(c)),e.lineTo((i+B)*C(c),(i+B)*g(c)),e.lineWidth=r*1.6,e.strokeStyle=O===1?V<.67?"#ff6814":"#ffd24a":V<.55?"#efd997":"#94f4ff",e.stroke()}}for(let t of se){t.age+=o;let n=je(1-t.age*3.7);e.globalAlpha=n;let r=f/3.85;ce(e,t.x*r,t.y*-r,n*f*.35,"#ffd899",-.57)}if(se=se.filter(t=>t.age<.29),e.globalAlpha=1,st(e,0,0,f*(O===1?.42:.25),["#4578ff","#ff5f02","#ffacba"][O],.84),ce(e,0,0,f*(.06+.2*x),"#f0feff",m*.6),e.restore(),G<0&&!Q){let t=A/2,n=w/2,r=f*.79,V=he(),T=Se();if(e.save(),e.translate(t,n),e.lineCap="round",e.beginPath(),e.arc(0,0,r,0,I),e.lineWidth=f*.1,e.strokeStyle="#120b40a3",e.stroke(),e.beginPath(),e.arc(0,0,r,ue()-V,ue()+V),e.lineWidth=f*.118,e.strokeStyle="#613007",e.stroke(),e.strokeStyle=T?"#ffffb4":"#ffbd18",e.lineWidth=f*.086,e.stroke(),z+1<ae()){let i=Xe(),B=Z()?-P:P;e.save(),e.setLineDash([3,6]),e.strokeStyle="#82ffef",e.lineWidth=3,e.beginPath(),e.arc(0,0,r*.83,Math.min(j,i),Math.max(j,i)),e.stroke(),e.restore(),e.save(),e.rotate(i),e.translate(r*.83,0),e.scale(1,B),e.beginPath(),e.moveTo(-8,-7),e.lineTo(0,5),e.lineTo(8,-7),e.strokeStyle="#172345",e.lineWidth=9,e.stroke(),e.lineWidth=4,e.strokeStyle="#84ffef",e.stroke(),e.restore()}for(let i=10;i>=0;i--){let B=$-P*i*.044;e.beginPath(),e.arc(r*C(B),r*g(B),f*(i?.053-i*.004:.077),0,I),e.fillStyle=i?"#65fff2":"white",e.fill(),i||(e.lineWidth=3,e.strokeStyle="#053764",e.stroke(),ce(e,r*C(B),r*g(B),f*.144,"#fff",m))}let c=h&&!X;ve(e,c?"Start":T?"TAP":m-me<.36?"Miss":z+"/"+ae(),0,0,f*.16,"#fff499","#39174f"),ve(e,c?"Tap to begin":z+1===ae()?"Break through":(Z()?"Reverse ":"Continue ")+((Z()?-P:P)>0?"\u21BB":"\u21BA"),0,f*.22,f*.094,Z()?"#fff4a9":"#95fffa","#17123b"),h&&ve(e,"Best "+Be(),0,-f*.22,f*.09,"#fff","#17123b"),e.restore()}l.vitals(fe),h?l.score(oe[M],E+" taps"):l.score("Ring",a+"/3")}return{scene:p,frame:bt,resize:gt,input:xt,setStyle:ht,menu:Ze,get running(){return h>0&&X&&!Q}}}export{Tt as helix};
