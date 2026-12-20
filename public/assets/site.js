const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const clouds=source.map(t=>{let s=atob(t),a=new Uint8Array(s.length);for(let k=0;k<s.length;k++)a[k]=s.charCodeAt(k);return {a,xyz:new Int16Array(a.buffer),n:a.length/8}});
source.length=0;
const N=clouds[0].n,PI=Math.PI,TAU=PI*2,{cos,sin,abs,pow,max,min,sqrt}=Math;
const clamp=x=>min(1,max(0,x)),ease=x=>x*x*(3-2*x);
let seed=17;const uniform=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const vars=new Float32Array(N*4);for(let i=0;i<N*4;i++)vars[i]=uniform();
const vertex=`
precision highp float;
attribute vec3 org;
attribute vec3 dest;
attribute vec2 fac;
attribute vec2 fac2;
attribute vec4 v;
uniform vec2 box;
uniform vec2 origin;
uniform vec2 rot;
uniform vec3 accent;
uniform float size;
uniform float tick;
uniform float mixin;
uniform float intro;
uniform float wave;
uniform float drift;
uniform float strength;
uniform float density;
uniform vec2 mouse;
uniform float hover;
uniform float aura;
uniform float ripple;
varying vec3 col;
mat2 turn(float a){float s=sin(a),c=cos(a);return mat2(c,s,-s,c);}
void main(){
 float x=clamp((mixin-.25*v.w)/.75,0.,1.);
 float m=x*x*(3.-2.*x);
 float spread=sin(3.14159265*m);
 float burst=(1.-intro);
 vec3 p=mix(org,dest,m)*.000064516129;
 vec2 shade=mix(fac,fac2,m);
 float a=6.283185*v.x;
 float phi=tick*.24+v.w*6.283185;
 float shift=sin(p.x*3.+tick*1.22+1.5*p.z);
 float wind=cos(2.*p.y-1.3*p.z-tick*.9);
 p.xyz+=drift*vec3(.028*wind,.031*shift,.046*wind);
 p.y+=wave*.027*sin(tick*2.5+9.*p.z+3.*p.x);
 p.xz=turn(rot.x)*p.xz;
 p.yz=turn(rot.y)*p.yz;
 float travel=spread+burst;
 p.xy+=ripple*.13*vec2(cos(15.*p.y+a),sin(16.*p.x-a))*v.y;
 p.xy=turn(travel*(v.z*3.8-1.5)+drift*.045*wind)*p.xy;
 p.xyz+=travel*vec3(cos(a),sin(a),sin(a+phi))*(.09+v.y*.74);
 float dust=pow(v.z,64.);
 p.xyz+=vec3(sin(phi*1.7+a),cos(phi*1.2),cos(phi+.4))*dust*(.35+v.y*.83);
 float z=1./(1.0-.105*p.z);
 vec2 xy=p.xy*z;
 vec2 d=xy-mouse;
 float near=exp(-dot(d,d)*32.)*hover;
 xy+=near*.38*d;
 float focus=clamp(.53+.54*p.z,.11,1.);
 float stripe=pow(max(0.,cos(4.5*p.x+2.8*p.y+1.6*p.z-tick*1.52)),12.);
 float intensity=(.3+.97*focus+.20*stripe)*(.68+.52*v.y)*strength;
 intensity*=mix(1.,.27,dust)*(1.-.24*spread);
 float glow=smoothstep(.984,1.,v.y);
 float pin=step(.998,v.y);
 float w=(.85+v.x*.68+.48*focus+glow*1.35+dust*1.26+near*.64);
 float point=min(11.,max(1.24,w*density));
 float color=clamp(shade.y+.14*stripe*drift+near*.44,0.,1.);
 vec3 ink=mix(vec3(.875,.925,1.),accent,color);
 col=ink*(shade.x*2.1074)*intensity*(1.+glow*.56+pin*.57+near*.3);
 col*=mix(.37,1.,intro);
 gl_Position=vec4((origin+xy*size)/box*2.-1.,0.,1.);
 col*=mix(1.,.034,aura);
 gl_PointSize=point*(1.+5.*aura);
}`;
const fragment=`precision mediump float;
varying vec3 col;
void main(){
 vec2 uv=2.*gl_PointCoord-1.;float r=dot(uv,uv);if(r>1.)discard;
 float falloff=1.-smoothstep(.03,1.,r);
 gl_FragColor=vec4(col*falloff,max(max(col.r,col.g),col.b)*falloff);
}`;
function setup(gl){
 const program=gl.createProgram();
 for(let [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,code);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader));
  gl.attachShader(program,shader);
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.disable(gl.DEPTH_TEST);
 const buffer=a=>{let b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return b};
 const set=(slot,b,count,type,norm,stride,offset)=>{const l=gl.getAttribLocation(program,slot);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,count,type,norm,stride,offset)};
 const V={},uni=key=>V[key]??(V[key]=gl.getUniformLocation(program,key)),buffers=clouds.map(c=>buffer(c.a));
 set('v',buffer(vars),4,gl.FLOAT,false,0,0);let prev=-1,next=-1;
 return s=>{
  if(prev!==s.from||next!==s.to){
   prev=s.from;next=s.to;
   for(let [i,pos,lit] of [[prev,'org','fac'],[next,'dest','fac2']]){
    set(pos,buffers[i],3,gl.SHORT,false,8,0);set(lit,buffers[i],2,gl.UNSIGNED_BYTE,true,8,6);
   }
  }
  for(let key of ['size','tick','mixin','intro','strength','wave','drift','density','hover','ripple'])gl.uniform1f(uni(key),s[key]);
  gl.uniform2f(uni('rot'),s.yaw,s.pitch);gl.uniform2f(uni('box'),s.W,s.H);gl.uniform2f(uni('origin'),s.cx,s.H-s.cy);
  gl.uniform2f(uni('mouse'),s.mx,s.my);gl.uniform3fv(uni('accent'),s.ink);
  gl.viewport(0,0,s.W,s.H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uni('aura'),1);gl.drawArrays(gl.POINTS,0,N/8);
  gl.uniform1f(uni('aura'),0);gl.drawArrays(gl.POINTS,0,N);
 };
}
function raster(ctx,s,thumb=false){
 const {W,H,cx,cy,tick,yaw,pitch,ink,strength}=s;
 const dest=clouds[s.to],org=clouds[s.from],X=org.xyz,Y=dest.xyz,a=org.a,b=dest.a;
 const pc=cos(pitch),ps=sin(pitch),yc=cos(yaw),ys=sin(yaw),sc=s.size/15500;
 let img=ctx.createImageData(W,H),d=img.data,limit=thumb?12500:N;
 for(let k=0,i=0,j=0;k<limit;k++,i+=4,j+=8){
  let t=ease(clamp((s.mixin-.25*vars[i+3])/.75)),f=1-t,e=sin(t*PI)+1-s.intro;
  let x=(X[i]*f+Y[i]*t)*sc,y=(X[i+1]*f+Y[i+1]*t)*sc,z=(X[i+2]*f+Y[i+2]*t)*sc;
  if(s.drift>.01){x+=s.size*s.drift*.03*cos((2*y-1.3*z)/s.size-tick*.9);y+=s.size*s.drift*.03*sin((x*3+z*1.5)/s.size+tick*1.22)}
  let p=yc*x-ys*z,r=ys*x+yc*z,q=pc*y-ps*r,depth=(ps*y+pc*r)/s.size,mag=1/(1-.105*depth);
  if(s.ripple){p+=s.ripple*(vars[i]-.5)*s.size*.17;q+=s.ripple*(vars[i+1]-.5)*s.size*.17}
  if(e>.001){let theta=e*(vars[i+2]*3.8-1.5),c=cos(theta),g=sin(theta),v=p;p=c*v-g*q+e*(vars[i]-.5)*s.size*1.21;q=c*q+g*v+e*(vars[i+1]-.5)*s.size*1.21}
  let dust=vars[i+2]>.95?pow(vars[i+2],64):0;
  if(dust){p+=dust*s.size*sin(vars[i]*45+tick*.3);q+=dust*s.size*cos(vars[i+3]*21+tick*.28)}
  let xx=cx+p*mag,yy=cy-q*mag,xi=xx|0,yi=yy|0;
  if(xi<0||yi<0||xi>=W-1||yi>=H-1)continue;
  const c=(a[j+7]*f+b[j+7]*t)/255,h=.29+clamp(.53+.54*depth),
        l=(a[j+6]*f+b[j+6]*t)*strength*(thumb?.36:1.42)*h*(.45+.87*vars[i+1])*(1-.75*dust)*(s.density**1.65)*(vars[i+1]>.984?2.2:1);
  const red=(.875+c*(ink[0]-.875))*l,gr=(.925+c*(ink[1]-.925))*l,bl=(1+c*(ink[2]-1))*l;
  let dx=xx-xi,dy=yy-yi,offset=(yi*W+xi)*4;
  for(let k2=0;k2<4;k2++){
   let r=(k2&1?dx:1-dx)*(k2&2?dy:1-dy),id=offset+(k2&1?4:0)+(k2&2?W*4:0);
   d[id]+=red*r;d[id+1]+=gr*r;d[id+2]+=bl*r;d[id+3]=255
  }
 }
 ctx.putImageData(img,0,0);
}
const cv=$('#scene');
let gl=cv.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,depth:false,powerPreference:'low-power',preserveDrawingBuffer:true});
let render=gl?setup(gl):s=>raster(cv.getContext('2d'),s);
cv.addEventListener('webglcontextlost',ev=>ev.preventDefault());
cv.addEventListener('webglcontextrestored',()=>{render=setup(gl);paint()});

const items=[
 {id:'inicio',name:'Inicio',shape:'Figura de partículas',cat:'Data Scientist en Mercado Libre',title:'Bruno<br>De Cruz',desc:'Estudio Ingeniería en IA en UdeSA. Me interesa cómo las máquinas interpretan señales, gestos y movimiento.'},
 {id:'vuelo',name:'Drones',shape:'Cuadricóptero',cat:'Aprendizaje por refuerzo',title:'Control<br>de vuelo',desc:'Simulamos la falla de un rotor y entrenamos una red para que el dron pierda menos altura mientras recupera el control.',val:'10,2 cm',what:'menos de caída máxima media en 976 vuelos simulados'},
 {id:'anomalias',name:'Anomalías',shape:'Vibraciones',cat:'Procesamiento de señales',title:'Detección de<br>anomalías',desc:'¿Se puede medir el daño de una hélice por cómo vibra? Entrenamos una red para estimar cuánto material perdió y cómo se distribuye el daño.',val:'SCIAA',what:'Mención especial al póster destacado · 2025'},
 {id:'lsa',name:'Señas',shape:'Mano y puntos clave',cat:'Visión por computadora',title:'Lengua<br>de señas',desc:'Estudiamos cómo reconocer señas aisladas en videos de Lengua de Señas Argentina y cómo traducir frases al español.',val:'93,6 %',what:'de aciertos al validar señas aisladas en LSA64'},
 {id:'posesion',name:'Pitch Dynamics',shape:'Pelota de fútbol',cat:'Aprendizaje automático · Fútbol',title:'Pitch<br>Dynamics',desc:'Cuando la pelota sale de vista, ¿quién la tiene? Estimamos la posesión a partir de los movimientos de los jugadores del Barcelona y el Athletic.',val:'199.319',what:'cuadros de video analizados'},
 {id:'cropilot',name:'Cropilot',shape:'Tierra y órbita',cat:'NASA Space Apps Challenge',title:'Cropilot',desc:'¿En qué etapa de un cultivo puede faltar agua? Con datos de la NASA y de suelos locales, comparamos rotaciones y fechas de siembra en Pergamino.',val:'1.170',what:'simulaciones históricas para tres rotaciones de cultivos'}
];
const localize = portfolioLocale.t;
for (const item of items) {
 for (const key of ['name','shape','cat','title','desc','val','what']) {
   if (item[key]) item[key] = localize(item[key]);
 }
}
const page=Number(document.body.dataset.project);const routes=['index','vuelo','anomalias','senas','pitch-dynamics','cropilot'];
const glyph={down:'M12 2.5V21m-7-7 7 7 7-7',up:'M12 21V3m-7 7 7-7 7 7',click:'m8 8 12 5-5 2-2 5-5-12M5 5l-2-2m5 1V1m-4 7H1m10-3 2-2M5 11l-2 2',out:'M5 19 19 5M5 5h14v14',next:'M2.5 12H21m-8-8 8 8-8 8',prev:'M21.5 12H3m8-8-8 8 8 8',close:'m5 5 14 14M5 19 19 5',play:'M6 3l14 9-14 9z',pause:'M8 4v16M16 4v16',expand:'M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7',shrink:'M9 3v6H3m18 0h-6V3m0 18v-6h6m-18 0h6v6',rotate:'M5 16c-5-2-5-6 0-8 9-4 18 1 17 4-.4 3-5 5-10 5H9m3-3-3 3 3 3',copy:'M7 7h14v14H7zM3 16V3h13'};
const icon=name=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+glyph[name]+'"/></svg>';
$$('[data-i]').forEach(x=>x.outerHTML=icon(x.dataset.i));
const root=$('#portfolio'), stage=$('#touch'),label=$('#label'),pop=$('dialog'),copy=$('.copy'),row=$('.row');
for(let k=0;k<12;k++){let t=TAU*k/12;for(let m=0;m<4;m++){let r=6+m*4.32,v=t+.122*m;$('#mark').innerHTML+='<circle cx="'+(r*cos(v))+'" cy="'+(r*sin(v))+'" r="'+(.95+m*.42)+'" fill="currentColor"/>'}}
const themeRGB=[1,.633,.053];let showing=true;
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
let selected=page,prev=page,to=page,stageTime=0,phase=1,opening=reduced.matches?1:0,zoom=false,frozen=reduced.matches,held=false;
let last=0,age=0,fx=0,fy=0,theta=0,tilt=0,goalX=0,goalY=0,show=0,em=0,mx=2,my=2,ratio=1,glow=0;
const span=()=>to?5500:5400, progress=()=>age/span();
const wide=matchMedia('(min-width:901px)');
const isAuto=()=>!selected&&!zoom&&!frozen&&!held&&!pop.open;
let flash=1;
const big=[1,1.14,1.07,.916,1.025,1];
const power=[.93,.78,1,.76,1.38,1.34];
const specs=i=>items[i].name;

function paint(){
 let W=cv.width,H=cv.height,k=ease(phase),m=1-k,t=stageTime;
 let drift=(prev===0?m:0)+(to===0?k:0),wave=(prev===2?m:0)+(to===2?k:0);
 let viewW=$('.visual').clientWidth*ratio,viewH=$('.visual').clientHeight*ratio;
 let radius=zoom?min(viewW*.411,viewH*.376):wide.matches?min(viewW*.387,viewH*.373):min(viewW*.342,viewH*.365);
 let cx=.50*W,cy=H*(zoom?.47:wide.matches?.458:.456);
 let size=radius*(big[prev]*m+big[to]*k)*(1+.043*em)*(1+.017*sin(t*1.69)*drift);
 let density=Math.pow(max(100,size)/251,.87);
 let strength=power[prev]*m+power[to]*k;
 if(!gl)strength*=1.16;
 let s={W,H,cx,cy,size,tick:t,ink:themeRGB,from:prev,to:to,mixin:phase,intro:opening,
  strength:strength*min(1.18,Math.pow(density,.43)),density,drift,wave,
  yaw:theta+fx*.21+sin(t*.55)*(.106+drift*.24)+drift*.29*sin(.42*t),
  pitch:tilt+fy*.14+.075*sin(.65*t),
  mx,my,hover:glow,ripple:sin(PI*flash)};

 render(s);
}
function size(){
 ratio=min(2,max(1,devicePixelRatio)*1.28,2190/cv.clientWidth,1830/cv.clientHeight);
 if(!gl)ratio=min(1.4,ratio);
 cv.width=max(1,Math.round(cv.clientWidth*ratio));cv.height=max(1,Math.round(cv.clientHeight*ratio));paint()
}
function thumbnails(){
 for(let el of $$('.row canvas')){
  let ind=Number(el.parentNode.dataset.go);
  raster(el.getContext('2d'),{W:168,H:140,cx:84,cy:70,size:big[ind]*59,tick:0,yaw:0,pitch:0,ink:themeRGB,from:ind,to:ind,mixin:1,intro:1,drift:0,strength:2.2*power[ind],density:1},true)
 }
 paint();
}
function chrome(){
 root.classList.toggle('detail',!!selected);root.classList.toggle('zoom',zoom);
 for(let el of $$('.row button')){if(+el.dataset.go===to)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current')}
 let has=selected||zoom;
 let txt=has?(page||zoom?localize('Arrastrá para girar'):localize('Ver proyecto')):to?items[to].name:localize('Explorar la figura');
 if(!has&&!to)txt=matchMedia('(pointer:fine)').matches?localize('Explorar en 3D'):localize('Tocá para explorar');
 label.innerHTML=has?icon('rotate')+'<span>'+txt+'</span>':'<span class="spin"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8" stroke="currentColor" opacity=".32" fill="none" stroke-width="1.6"/><circle id="ring" transform="rotate(-90 10 10)" cx="10" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-dasharray="50.266" stroke-dashoffset="50.266" stroke-linecap="round"/></svg></span><span>'+txt+'</span>'+icon('out');
 if(selected&&!page&&!zoom){label.innerHTML=icon('out')+'<span>' + localize('Ver proyecto') + '</span>';stage.ariaLabel=label.ariaLabel=localize('Abrir proyecto ')+items[selected].name}else {label.ariaLabel=has?localize('Volver a la orientación inicial'):to?localize('Ver ')+specs(to):localize('Explorar proyectos');
 stage.ariaLabel=has?localize('Girar ')+items[to].shape+localize(' o tocar para volver a la orientación inicial'):to?localize('Ver proyecto ')+specs(to):localize('Ver proyectos');}
 $('#full').innerHTML=icon(zoom?'shrink':'expand');
 $('#full').ariaLabel=$('#full').title=zoom?localize('Volver al portfolio'):localize('Ampliar figura');
 if(row&&!wide.matches && row.scrollWidth>row.clientWidth){const active=$('.row [aria-current]');if(active)row.scrollLeft=active.offsetLeft-row.clientWidth/2+active.offsetWidth/2;else row.scrollLeft=0}
}
function text(){
 const p=items[selected];
 let extra=selected?'<div class="stat"><strong>'+p.val+'</strong><span>'+p.what+'</span></div><div class="actions"><a class="cta" id="more" href="'+routes[selected]+'.html'+portfolioLocale.suffix+'">' + localize('Ver proyecto ') + icon('out')+'</a><button class="exit" data-home>'+icon('prev')+'Inicio</button></div>':'<button class="cta" id="start">' + localize('Explorar proyectos ') + icon('next')+'</button>';
 copy.innerHTML='<div class="enter"><div class="eyebrow">'+p.cat+'</div><h1 class="'+(selected===2?'long':'')+'">'+p.title.replace('<br>','<br><span class="gap"></span>')+'<span class="point"></span></h1><p>'+p.desc+'</p>'+extra+'</div>';
 if(selected){$('.exit').onclick=home}else $('#start').onclick=pick;
 document.title='Bruno De Cruz · '+(selected?p.name:localize('IA y ciencia de datos'))
}
function neutral(){
 theta=tilt=goalX=goalY=fx=fy=show=glow=0;
 if(frozen)paint()
}
function change(i){
 age=0;neutral();
 flash=1;
 if(i!==to){prev=phase>.46?to:prev;to=i;phase=reduced.matches||prev===to?1:0}
 else if(i&&phase>=.98&&!reduced.matches)flash=0;
 if(reduced.matches)em=selected?1:0;
 chrome();paint()
}
function go(i,log=true){
 if(pop.open)pop.close();if(zoom)expand();
 const focus=copy.contains(document.activeElement);
 selected=i;text();change(i);
 if(focus)$('#more,#start')?.focus({preventScroll:true});
 if(log)try{history.replaceState({},'',i?'#'+items[i].id:location.href.split('#')[0])}catch(e){}
}
function pick(){go(to||1)}
function home(){go(0);window.scrollTo({top:0,behavior:'instant'})}
function step(by){if(page){location.assign(routes[1+(page-1+by+5)%5]+'.html'+portfolioLocale.suffix);return}go(to?1+(to-1+by+5)%5:by>0?1:5)}
function expand(){zoom=!zoom;document.documentElement.classList.toggle('enlarged',zoom);if(zoom)window.scrollTo({top:0,behavior:'instant'});chrome();size();$('#full').focus({preventScroll:true})}
function tick(ms){
 let delta=min(last?ms-last:16,116);
 if(delta>=(gl?15:29)){
  last=ms;
  if(showing&&!pop.open&&!document.hidden){
   if(!frozen||phase<1||flash<1||Math.abs(em-(selected?1:0))>.001){
    if(!frozen)stageTime+=delta/1000;
    flash=min(1,flash+delta/810);
    fx+=(goalX-fx)*.1;fy+=(goalY-fy)*.1;glow+=(show-glow)*.11;
    opening=min(1,opening+delta/1150);phase=min(1,phase+delta/1290);
    em+=((selected?1:0)-em)*min(.96,delta/156);
    if(isAuto()){
     age+=delta;if(age>=span())change(to===5?0:to+1);
     const ring=$('#ring');if(ring)ring.setAttribute('stroke-dashoffset',50.266*(1-progress()))
    }
    paint()
   }
  }
 }
 requestAnimationFrame(tick)
}
let start=null;
stage.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;start=[e.clientX,e.clientY,theta,tilt,performance.now(),false];stage.setPointerCapture(e.pointerId);held=true};
stage.onpointermove=e=>{
 let r=cv.getBoundingClientRect();mx=(e.clientX-r.x-r.width/2)/(.35*min(r.width,r.height));my=-(e.clientY-r.y-r.height*.46)/(.35*min(r.width,r.height));
 if(!start){if(!frozen&&e.pointerType==='mouse'){goalX=mx;goalY=-my;show=1}return}
 let x=e.clientX-start[0],y=e.clientY-start[1];
 if(!start[5]&&Math.hypot(x,y)<7)return;
 start[5]=true;theta=start[2]-x*.0085;tilt=start[3]+y*.0085;show=0;
 paint()
};
stage.onpointerup=e=>{
 if(!start)return;
 let x=e.clientX-start[0],y=e.clientY-start[1],dragged=start[5],quick=performance.now()-start[4]<380;
 held=false;start=null;
 if(dragged&&e.pointerType==='touch'&&!zoom&&quick&&abs(x)>68&&abs(y)<abs(x)*.52){step(x>0?-1:1);return}
 if(dragged){age=0;}
};
stage.onpointercancel=()=>{start=null;held=false};
stage.onpointerleave=()=>goalX=goalY=show=0;
let moved=false;stage.addEventListener('pointerdown',()=>moved=false);stage.addEventListener('pointermove',()=>{if(start?.[5])moved=true});
label.onclick=()=>{if(zoom||page){neutral();flash=reduced.matches?1:0}else if(selected){location.href=routes[selected]+'.html'+portfolioLocale.suffix}else pick()};stage.onclick=e=>{if(!moved||!e.detail)label.click()};
$('#full').onclick=expand;
if(!page){row.innerHTML=items.slice(1).map((p,i)=>'<button data-go="'+(i+1)+'"><canvas width="168" height="140" aria-hidden="true"></canvas><span><small>0'+(i+1)+'</small>'+p.name+'</span></button>').join('');
$$('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));

$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);}
window.addEventListener('keydown',ev=>{
 if(!showing||pop.open||ev.target.matches('input,select,textarea')||ev.metaKey||ev.ctrlKey||ev.altKey)return;
 if(ev.key==='Escape'){if(zoom)expand();else if(selected&&!page)home();else neutral()}
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
  ev.preventDefault();let dir=ev.key==='ArrowRight'?1:-1;
  if(zoom){theta-=dir*.18;paint()}else step(dir)
 }

 if(!zoom&&/^[0-5]$/.test(ev.key)){if(page)location.href=routes[+ev.key]+'.html'+portfolioLocale.suffix;else go(+ev.key)}
});
function showPop(html){$('#inside').innerHTML=html;pop.showModal();pop.scrollTop=0;$('#close').focus({preventScroll:true})}
$('#close').onclick=()=>pop.close();
pop.addEventListener('click',e=>{const r=pop.getBoundingClientRect();if(e.target===pop&&!(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom))pop.close()});
const external=(url,txt)=>'<a target="_blank" rel="noopener" href="'+url+'">'+txt+' '+icon('out')+'</a>';
const links='<div class="dialog-links">'+external('https://github.com/BrunoDC-dev','GitHub')+external('https://www.linkedin.com/in/bruno-de-cruz/','LinkedIn')+'</div>';
const email='brunodecruz.05@gmail.com';
$('[data-mail]').onclick=()=>{
 showPop('<div class="tag">' + localize('Contacto') + '</div><h2 id="headline">' + localize('Escribime') + '</h2><a class="mail" href="mailto:'+email+'">'+email+' '+icon('out')+'</a><br><button class="cta copyemail">' + localize('Copiar email ') + icon('copy')+'</button>'+links);
 $('.copyemail').onclick=async e=>{let b=e.currentTarget,done=false;try{await navigator.clipboard.writeText(email);done=true}catch(err){let r=document.createRange();r.selectNodeContents($('.mail'));let s=getSelection();s.removeAllRanges();s.addRange(r);try{done=document.execCommand('copy')}catch{}} b.innerText=done?localize('Email copiado'):localize('Seleccioná el email para copiar')}
};

function route(){
 if(page){em=1;chrome();return}
 const id=items.findIndex(p=>'#'+p.id===location.hash);
 if(id>=0||!copy.firstElementChild||!location.hash)go(max(0,id),false)
}
if(!page){$('.brand').onclick=e=>{e.preventDefault();home()};window.addEventListener('hashchange',route)}
function observer(entries){showing=entries[0].isIntersecting;if(showing)paint()}
route();thumbnails();size();new ResizeObserver(size).observe(cv);
// Contact with a viewport edge does not mean the project is still visible.
new IntersectionObserver(observer,{rootMargin:'-1px 0px'}).observe(root);
reduced.addEventListener('change',()=>{frozen=reduced.matches;phase=opening=flash=1;paint()});
requestAnimationFrame(tick);
