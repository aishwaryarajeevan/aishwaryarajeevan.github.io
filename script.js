/* Aishwarya P. portfolio - interactions. The 3D particle orb is the last block: shapes are defined in the T=[...] array. */
(function(){
var still=matchMedia("(prefers-reduced-motion:reduce)").matches;
// counters
document.querySelectorAll("[data-n]").forEach(function(el){
  var t=parseFloat(el.dataset.n),d=el.dataset.d!==undefined?+el.dataset.d:2;
  if(still){el.textContent=t.toFixed(d);return}
  var s=null;function f(ts){s=s||ts;var p=Math.min((ts-s)/1400,1);el.textContent=(t*p).toFixed(d);if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f)});
// tilt cards
document.querySelectorAll(".card").forEach(function(c){
  if(still)return;
  c.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    c.style.transform="perspective(800px) rotateY("+(x*10)+"deg) rotateX("+(-y*10)+"deg)"});
  c.addEventListener("pointerleave",function(){c.style.transform=""})});
})();

(function(){
var bar=document.getElementById('bar'),links=document.querySelectorAll('nav a');
addEventListener('scroll',function(){bar.style.width=(scrollY/Math.max(1,document.body.scrollHeight-innerHeight)*100)+'%'});
document.querySelectorAll('#skills td').forEach(function(td){td.innerHTML=td.textContent.split(', ').map(function(s){return '<span class="tag">'+s+'</span>'}).join('')});
document.querySelectorAll('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(function(s){io.observe(s)});
})();

(function(){
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;

var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('main section:not(#home) h2, main section:not(#home) .card, main section:not(#home) table').forEach(function(el){el.classList.add('rv');el.style.animationDelay=(Array.prototype.indexOf.call(el.parentNode.children,el)%4*.08)+'s';ro.observe(el)});
var hud=document.createElement('div');hud.className='hud';hud.textContent='data orb · touch the orb';document.body.appendChild(hud);
if(!window.THREE)return;
var N=5000,rnd=Math.random,PI=Math.PI,cos=Math.cos,sin=Math.sin,i,j,ND=[],LK=[],TW=[],SV=[];
function arr(f){var a=new Float32Array(N*3),p=[0,0,0],k;for(k=0;k<N;k++){f(k,p);a[k*3]=p[0];a[k*3+1]=p[1];a[k*3+2]=p[2]}return a}
for(i=0;i<28;i++)ND.push([(rnd()-.5)*4.4,(rnd()-.5)*3.2,(rnd()-.5)*2]);
for(i=0;i<28;i++)for(j=i+1;j<28;j++)if(Math.hypot(ND[i][0]-ND[j][0],ND[i][1]-ND[j][1],ND[i][2]-ND[j][2])<2)LK.push([ND[i],ND[j]]);
for(i=0;i<36;i++)TW.push([(i%6-2.5)*.62,((i/6|0)-2.5)*.62,.3+rnd()*rnd()*2.8]);
for(i=0;i<10;i++){var a0=i*PI/5-PI/2,r0=i%2?.5:1.15;SV.push([cos(a0)*r0,sin(a0)*r0])}
var T=[
arr(function(i,p){var y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.39996;p[0]=cos(t)*r*1.8;p[1]=y*1.8;p[2]=sin(t)*r*1.8}),
arr(function(i,p){var u=rnd()*2*PI,v=rnd()*2*PI,q=1.55+.55*cos(v);p[0]=q*cos(u);p[1]=.55*sin(v)*1.5;p[2]=q*sin(u)}),
arr(function(i,p){var f=(rnd()*6)|0,a=(rnd()-.5)*2.8,b=(rnd()-.5)*2.8,s=f%2?1.4:-1.4;if(f<2){p[0]=s;p[1]=a;p[2]=b}else if(f<4){p[0]=a;p[1]=s;p[2]=b}else{p[0]=a;p[1]=b;p[2]=s}}),
arr(function(i,p){var n,l,t;if(i%3==0){n=ND[(i/3|0)%28];p[0]=n[0]+(rnd()-.5)*.25;p[1]=n[1]+(rnd()-.5)*.25;p[2]=n[2]+(rnd()-.5)*.25}else{l=LK[(rnd()*LK.length)|0];t=rnd();p[0]=l[0][0]+(l[1][0]-l[0][0])*t;p[1]=l[0][1]+(l[1][1]-l[0][1])*t;p[2]=l[0][2]+(l[1][2]-l[0][2])*t}}),
arr(function(i,p){var w=TW[(rnd()*36)|0],s=rnd()<.5,e=rnd()<.5?.22:-.22;if(rnd()<.12){p[0]=w[0]+(rnd()-.5)*.44;p[1]=w[2]-1.4;p[2]=w[1]+(rnd()-.5)*.44}else{p[1]=-1.4+rnd()*w[2];p[0]=w[0]+(s?e:(rnd()-.5)*.44);p[2]=w[1]+(s?(rnd()-.5)*.44:e)}}),
arr(function(i,p){var t=rnd()*2-1,a=t*7,s=rnd()<.5?0:PI,r;if(rnd()<.22){r=(rnd()*2-1)*1.1;p[0]=cos(a)*r;p[2]=sin(a)*r}else{p[0]=cos(a+s)*1.1;p[2]=sin(a+s)*1.1}p[1]=t*2.2}),
arr(function(i,p){var a,e,t,u,v;if(rnd()<.55){a=rnd()*2*PI;p[0]=cos(a)*1.7+(rnd()-.5)*.08;p[1]=sin(a)*1.7;p[2]=(rnd()-.5)*.25}else{e=(rnd()*10)|0;u=SV[e];v=SV[(e+1)%10];t=rnd();p[0]=u[0]+(v[0]-u[0])*t;p[1]=u[1]+(v[1]-u[1])*t;p[2]=(rnd()-.5)*.2}}),
arr(function(i,p){var k=(rnd()*3)|0,x=(rnd()-.5)*2.6,y=(rnd()-.5)*1.7;if(rnd()<.35){if(rnd()<.5)x=x<0?-1.3:1.3;else y=y<0?-.85:.85}p[0]=x+(k-1)*.35;p[1]=y+(k-1)*.3;p[2]=(k-1)*.9}),
arr(function(i,p){var x=(rnd()-.5)*5.4,z=(rnd()-.5)*4;p[0]=x;p[1]=sin(x*1.6)*.35+cos(z*1.9)*.3;p[2]=z})
];
var col=new Float32Array(N*3),sp=new Float32Array(N),c1=new THREE.Color(0x8f86ff),c2=new THREE.Color(0x6ee7ff),c3=new THREE.Color(0xff7ad9),cc=new THREE.Color();
for(i=0;i<N;i++){var r=rnd();cc.copy(r<.55?c1:c2).lerp(r<.55?c2:c3,rnd());col[i*3]=cc.r;col[i*3+1]=cc.g;col[i*3+2]=cc.b;sp[i]=.02+rnd()*.045}
var M={home:[0,'data orb'],about:[1,'identity ring'],skills:[2,'tech lattice'],projects:[3,'neural network'],experience:[4,'circuit city'],education:[5,'knowledge helix'],achievements:[6,'achievement star'],certifications:[7,'certificate stack'],resume:[0,'data orb'],contact:[8,'signal wave']},order=Object.keys(M),tgt=T[0],sx=2.9;
try{
var cv=document.getElementById('gl'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
var S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,100),g=new THREE.Group(),cur=T[0].slice();C.position.z=8;S.add(g);
function glow(c){var q=document.createElement('canvas');q.width=q.height=64;var x=q.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,c);r.addColorStop(.3,c);r.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=r;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(q)}
var geo=new THREE.BufferGeometry(),out=cur.slice(),off=new Float32Array(N*3),vel=new Float32Array(N*3),pos=new THREE.BufferAttribute(out,3);geo.setAttribute('position',pos);geo.setAttribute('color',new THREE.BufferAttribute(col,3));
var szs=new Float32Array(N),q;for(q=0;q<N;q++)szs[q]=.5+rnd()*1.1;
geo.setAttribute('aCol',new THREE.BufferAttribute(col,3));geo.setAttribute('s',new THREE.BufferAttribute(szs,1));
var mat=new THREE.ShaderMaterial({uniforms:{t:{value:0},px:{value:Math.min(devicePixelRatio,2)}},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
vertexShader:'attribute float s;attribute vec3 aCol;varying vec3 vc;varying float va;uniform float t;uniform float px;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float tw=.7+.3*sin(t*2.+s*40.);gl_PointSize=s*55.*px/(-mv.z)*tw;gl_Position=projectionMatrix*mv;vc=aCol;va=smoothstep(15.,5.,-mv.z)*tw;}',
fragmentShader:'varying vec3 vc;varying float va;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vc*(.7+a),a*va);}'});
var pts=new THREE.Points(geo,mat);pts.frustumCulled=false;g.add(pts);
var ray=new THREE.Vector3(),pw=new THREE.Vector3(),pl=new THREE.Vector3(),px=0,py=0,act=false,pulse=0;
addEventListener('pointermove',function(e){px=e.clientX/innerWidth*2-1;py=-(e.clientY/innerHeight*2-1);act=true});
addEventListener('pointerdown',function(e){px=e.clientX/innerWidth*2-1;py=-(e.clientY/innerHeight*2-1);act=true;pulse=1});
addEventListener('pointerup',function(e){if(e.pointerType!=='mouse')act=false});
document.documentElement.addEventListener('mouseleave',function(){act=false});
var halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glow('rgba(139,92,246,.45)'),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));halo.scale.set(8,8,1);S.add(halo);
var mx=0,my=0;addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
function sz(){R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',sz);sz();
var so=new THREE.Vector3();
new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id,m=M[id];if(!m)return;tgt=T[m[0]];sx=order.indexOf(id)%2?-2.9:2.9;hud.textContent=m[1]}})},{rootMargin:'-45% 0px -50% 0px'}).observe=null;
var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var id=e.target.id,m=M[id];if(!m)return;tgt=T[m[0]];sx=order.indexOf(id)%2?-2.9:2.9;hud.textContent=m[1]+' · touch the orb'}})},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section').forEach(function(s){ob.observe(s)});
function tick(){var k,n=N*3,w=innerWidth>900;
for(k=0;k<n;k++)cur[k]+=(tgt[k]-cur[k])*(still?1:sp[(k/3)|0]);
ray.set(px,py,.5).unproject(C).sub(C.position).normalize();pw.copy(C.position).addScaledVector(ray,-C.position.z/ray.z);g.updateMatrixWorld();pl.copy(pw);g.worldToLocal(pl);
var ax=act&&!still,rr=1.15,bp=(pulse>.04&&!still)?pulse*.06:0,d2,dx,dy,dz,d,f,ii,i3,x,y,z,L;
for(ii=0;ii<N;ii++){i3=ii*3;x=cur[i3]+off[i3];y=cur[i3+1]+off[i3+1];z=cur[i3+2]+off[i3+2];
if(ax){dx=x-pl.x;dy=y-pl.y;dz=z-pl.z;d2=dx*dx+dy*dy+dz*dz;if(d2<rr*rr&&d2>1e-4){d=Math.sqrt(d2);f=1-d/rr;f=f*f*.09;vel[i3]+=dx/d*f-dy/d*f*.6;vel[i3+1]+=dy/d*f+dx/d*f*.6;vel[i3+2]+=dz/d*f}}
if(bp){L=Math.sqrt(x*x+y*y+z*z)||1;vel[i3]+=x/L*bp;vel[i3+1]+=y/L*bp;vel[i3+2]+=z/L*bp}
vel[i3]-=off[i3]*.03;vel[i3+1]-=off[i3+1]*.03;vel[i3+2]-=off[i3+2]*.03;
vel[i3]*=.9;vel[i3+1]*=.9;vel[i3+2]*=.9;
off[i3]+=vel[i3];off[i3+1]+=vel[i3+1];off[i3+2]+=vel[i3+2];
out[i3]=cur[i3]+off[i3];out[i3+1]=cur[i3+1]+off[i3+1];out[i3+2]=cur[i3+2]+off[i3+2]}
pulse*=.9;mat.uniforms.t.value=Date.now()/1000;pos.needsUpdate=true;
if(!still)g.rotation.y+=.004;g.rotation.x+=(my*.5-g.rotation.x)*.05;
g.scale.setScalar(w?1:.62);g.position.x+=((w?sx:0)+mx*.5-g.position.x)*.05;g.position.y+=((w?0:1.9)-g.position.y)*.05;
halo.position.copy(g.position);
R.render(S,C);requestAnimationFrame(tick)}
tick();
}catch(e){}
})();
