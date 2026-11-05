// @ts-nocheck
import './style.css';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
window.gsap=gsap;
(()=>{
const $=s=>document.querySelector(s),root=document.documentElement;
const panels=[...document.querySelectorAll('.panel')],links=[...document.querySelectorAll('[data-go]')],navLinks=[...document.querySelectorAll('nav .links a[data-go]')];
// Camera stops: one Z per section; camera rests 10 units in front of each.
const V=(x,y,z)=>new THREE.Vector3(x,y,z),PZ=[-98,-126,-154],SCR=[4,6,8];
// Camera path: stops[] are rest poses; curves[i] replaces the straight run stops[i]->stops[i+1] with a bespoke zoom route.
const stops=[],curves=[],addStop=(p,l)=>stops.push({p,l:l||V(p.x,p.y,p.z-20)});
const bay=(z,fn,lf)=>{const O=V(-4.2,0,z),Sc=V(8.7,1,z-11),E=V(3.5,1,z-11),P0=V(0,0,z+10),pts=fn(z);
const L=[V(0,0,z-10),...pts.map((p,i)=>i==pts.length-1?O.clone().lerp(Sc,.6):(lf?lf(p,i):O.clone())),Sc];
addStop(P0);addStop(E,Sc);curves[stops.length-2]={a:new THREE.CatmullRomCurve3([P0,...pts,E]),b:new THREE.CatmullRomCurve3(L)}};
addStop(V(0,0,10));addStop(V(0,0,-20));addStop(V(0,0,-52));
bay(PZ[0],z=>[V(-2,3.6,z+5),V(-8.6,1.5,z),V(-1.6,-2,z-4.8),V(1.8,.4,z-8.5)]);                       // server: orbit + dive
bay(PZ[1],z=>[V(-9,.3,z+5),V(-7.5,.465,z+.2),V(-4.2,.465,z),V(-1.2,.465,z-1),V(1.8,.5,z-8.5)],(p,i)=>i<1?V(-4.2,0,PZ[1]):V(p.x+3,.3,PZ[1]-(i>2?3:0))); // net: fly through the layers
bay(PZ[2],z=>[V(1.3,2.5,z+2),V(-4.2,3.5,z+5.5),V(-9.7,1.5,z),V(-1.8,.5,z-5.2),V(1.2,.5,z-9)]);      // bot: spiral
addStop(V(0,0,-178));addStop(V(0,0,-212));addStop(V(0,0,-248));
const N=stops.length-1,PI=[0,1,2,3,-1,4,-1,5,-1,6,7,8];
// Timeline in SECONDS: HOLD[i] = rest at stop i, MOVE[i] = travel i->i+1. Scroll length is proportional to time (PXS px/s),
// so pacing is uniform and autopilot is just a constant-speed scroll that always lands exactly on each rest pose.
const HOLD=[4,4,4,4,4,4,4,4,4,4,4,4],MOVE=[3,3.5,4,7,4,7,4,7,4,3.5,4],PXS=200,TL=[];let TOT=0;
for(let i=0;i<=N;i++){TL.push(TOT);TOT+=HOLD[i]+(i<N?MOVE[i]:0)}
const camAt=c=>{const i=Math.min(N-1,Math.floor(c)),t=Math.min(1,c-i),cu=curves[i],a=stops[i],b=stops[i+1];return cu?[cu.a.getPoint(t),cu.b.getPoint(t)]:[a.p.clone().lerp(b.p,t),a.l.clone().lerp(b.l,t)]};
const A=0x00f5ff,B=0xa78bfa,G=0x22ff88;
if(matchMedia('(prefers-reduced-motion: reduce)').matches||typeof THREE==='undefined'||typeof gsap==='undefined')return;
let renderer;try{renderer=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true})}catch(e){return}
try{
const low=root.clientWidth<760||(navigator.hardwareConcurrency||8)<=4;
renderer.setPixelRatio(Math.min(devicePixelRatio,low?1.5:2));
const scene=new THREE.Scene(),fog=new THREE.FogExp2(0x05070d,.014);scene.background=new THREE.Color(0x05070d);scene.fog=fog;
const cam=new THREE.PerspectiveCamera(60,1,.1,400);
const own=[],keep=o=>(own.push(o),o);
const mat=(c,e=.35)=>keep(new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:e,roughness:.35,metalness:.5}));
const wire=(c,o=.7)=>keep(new THREE.MeshBasicMaterial({color:c,wireframe:true,transparent:true,opacity:o}));
const mesh=(g,m)=>new THREE.Mesh(keep(g),m);
const place=(o,x,y,z)=>{o.position.set(x,y,z);scene.add(o);return o};
const pick=[],mark=(o,l)=>{o.userData.label=l;o.userData.s=1;pick.push(o);return o};
const sphere=keep(new THREE.SphereGeometry(.24,16,12));
scene.add(new THREE.AmbientLight(0x7788aa,.7));
const key=new THREE.PointLight(A,2.4,70),warm=new THREE.PointLight(B,1.6,70);scene.add(key,warm);

// Starfield — depth cue for Z-axis parallax
{const n=low?900:1800,p=new Float32Array(n*3);for(let i=0;i<n;i++){p[i*3]=(Math.random()-.5)*90;p[i*3+1]=(Math.random()-.5)*60;p[i*3+2]=30-Math.random()*340}
const g=keep(new THREE.BufferGeometry());g.setAttribute('position',new THREE.BufferAttribute(p,3));
scene.add(new THREE.Points(g,keep(new THREE.PointsMaterial({size:.14,color:0xe6edf3,transparent:true,opacity:.8}))))}

// 0 Hero + shatter shell
const hero=new THREE.Group(),halo=new THREE.Group(),cBr=new THREE.Color(0xffffff),cDim=new THREE.Color(0xaab4bd);
halo.add(mesh(new THREE.IcosahedronGeometry(3.6,1),wire(A,.3)));const ring=mesh(new THREE.TorusGeometry(3.5,.03,8,120),mat(B,1));ring.rotation.x=1.15;halo.add(ring);hero.add(halo);
// ID-card portrait (as on satvat.pro): photo + corner brackets + scan line
const portraitFrame=new THREE.Group(),tex=keep(new THREE.TextureLoader().load('./mypic.jpg')),portrait=mesh(new THREE.PlaneGeometry(2.5*1.5,3*1.5),keep(new THREE.MeshBasicMaterial({map:tex,color:0xaab4bd})));portraitFrame.add(portrait);
const bp=[];[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx,sy])=>{const x=sx*1.85,y=sy*2.25;bp.push(x,y,.02,x-sx*.5,y,.02,x,y,.02,x,y-sy*.5,.02)});
const bg2=keep(new THREE.BufferGeometry());bg2.setAttribute('position',new THREE.Float32BufferAttribute(bp,3));portraitFrame.add(new THREE.LineSegments(bg2,keep(new THREE.LineBasicMaterial({color:A}))));
const scan=new THREE.Mesh(keep(new THREE.PlaneGeometry(2.56,.06)),keep(new THREE.MeshBasicMaterial({color:A,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false})));scan.position.z=.03;portraitFrame.add(scan);hero.add(portraitFrame);
place(hero,-4,0,0);mark(hero,'SCANNING_ID');hero.userData.hv=1.05;
const SN=low?70:130,sd=[];for(let i=0;i<SN;i++)sd.push({a:Math.random()*6.283,r:3.8+Math.random()*2.8,z:(Math.random()-.5)*7,s:.5+Math.random()*1.1,x:Math.random()});
const shards=new THREE.InstancedMesh(keep(new THREE.TetrahedronGeometry(.45)),mat(0x8ff9ff,.25),SN);shards.frustumCulled=false;scene.add(shards);
const dm=new THREE.Object3D();
const shatter=k=>{shards.visible=k<1;if(k>=1)return;sd.forEach((d,i)=>{const o=d.r+k*k*34;dm.position.set(-4+Math.cos(d.a)*o,Math.sin(d.a)*o,d.z-k*10);dm.rotation.set(d.x*k*6,d.x*k*3,0);dm.scale.setScalar(d.s*(1-k*.3));dm.updateMatrix();shards.setMatrixAt(i,dm.matrix)});shards.instanceMatrix.needsUpdate=true};

// 1 About — torus knot
const knot=new THREE.Group();knot.add(mesh(new THREE.TorusKnotGeometry(1.5,.42,140,18),mat(A,.3)),mesh(new THREE.TorusKnotGeometry(1.62,.5,100,12),wire(B,.35)));place(knot,-4,0,-30);mark(knot,'About');

// 2 Skills — orbital system, one orbit per category
const SK=[['Languages',A,['Python','SQL','C++','Bash']],['GenAI & LLMs',B,['LangChain','RAG','Pinecone','Groq LPU','Agentic workflows']],['Deep Learning',0x22ff88,['TensorFlow','Keras','Computer Vision','NLP']],['Infrastructure',0xe6edf3,['Linux','Docker','Nginx','Cloudflare Tunnels','Asterisk','Redis']]];
const nodes=[],sys=new THREE.Group(),orbits=[];place(sys,-4.5,0,-62);sys.add(mesh(new THREE.SphereGeometry(.7,24,16),mat(0xffffff,.5)));
SK.forEach(([name,col,items],i)=>{const g=new THREE.Group(),R=1.7+i*.62;g.rotation.x=.5+i*.45;g.add(mesh(new THREE.TorusGeometry(R,.008,6,90),mat(col,1)));
items.forEach((t,j)=>{const a=j/items.length*6.283,m=new THREE.Mesh(sphere,mat(col,.6));m.position.set(Math.cos(a)*R,Math.sin(a)*R,0);mark(m,name+': '+t);nodes.push(m);g.add(m)});sys.add(g);orbits.push(g)});

// Tunnel / wormhole between skills and projects
const hexG=keep(new THREE.TorusGeometry(4.2,.05,6,6)),hexM=mat(A,1),tun=[];
for(let i=0;i<14;i++){const h=new THREE.Mesh(hexG,hexM);h.position.z=-74-i*1.4;scene.add(h);tun.push(h)}

// 3 Projects — pass-through gates (camera flies through each) + one object per project
const gateG=keep(new THREE.TorusGeometry(3.2,.09,4,4)),gateM=mat(B,.9),paneG=keep(new THREE.PlaneGeometry(4.5,4.5)),paneM=keep(new THREE.MeshBasicMaterial({color:A,transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));
[-98,-126,-154].forEach(z=>{const g=new THREE.Mesh(gateG,gateM);g.rotation.z=Math.PI/4;place(g,0,0,z-6);place(new THREE.Mesh(paneG,paneM),0,0,z-6)});
const leds=[],srv=new THREE.Group();[0,1,2].forEach(i=>{const y=i*.8-.8,b=mesh(new THREE.BoxGeometry(2.8,.6,1.8),mat(0x0b1424,.25));b.position.y=y;const l=mesh(new THREE.BoxGeometry(.12,.12,.05),mat(i==1?B:A,1));l.position.set(1.1,y,.93);leds.push(l);srv.add(b,l)});
place(srv,-4.2,0,-98);mark(srv,'Bare-Metal Linux Home Server');
const net=new THREE.Group(),pts=[],lp=[],layerN=[[],[],[],[]];[7,5,4,3].forEach((c,i)=>{pts[i]=[];for(let j=0;j<c;j++){const p=new THREE.Vector3((i-1.5)*1.3,(j-(c-1)/2)*.62,0),s=new THREE.Mesh(sphere,mat(i==3?B:A,.7));s.userData.b=.55;s.position.copy(p);pts[i].push(p);layerN[i].push(s);net.add(s)}});
for(let i=0;i<3;i++)pts[i].forEach(a=>pts[i+1].forEach(b=>lp.push(a.x,a.y,0,b.x,b.y,0)));
const lg=keep(new THREE.BufferGeometry());lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));net.add(new THREE.LineSegments(lg,keep(new THREE.LineBasicMaterial({color:A,transparent:true,opacity:.22}))));
place(net,-4.2,0,-126);mark(net,'Digit Scanner · 784→128→64→10');
const bot=new THREE.Group(),docs=[];bot.add(mesh(new THREE.IcosahedronGeometry(1.2,1),mat(0x14183a,.4)),mesh(new THREE.IcosahedronGeometry(1.35,1),wire(B,.6)));
for(let i=0;i<5;i++){const d=mesh(new THREE.BoxGeometry(.9,1.2,.05),mat(A,.4));docs.push(d);bot.add(d)}
place(bot,-4.2,0,-154);mark(bot,'AKGEC Bot · RAG over college documents');
// 4th project from satvat.pro: Gyan-Dhwani (voice-first AI telephony) — waveform bars + call pulse
const wv4=new THREE.Group(),bars=[],barG=keep(new THREE.BoxGeometry(.14,1,.14));
for(let i=0;i<26;i++){const b=new THREE.Mesh(barG,mat(i%3?A:B,.9));b.position.x=(i-12.5)*.2;bars.push(b);wv4.add(b)}
const pulse=mesh(new THREE.TorusGeometry(2.2,.02,8,80),mat(G,1));wv4.add(pulse);place(wv4,-4.2,0,-188);mark(wv4,'Gyan-Dhwani · Voice-first AI telephony');

// 4 Experience — helix timeline + depth-peeling glass panes
const helix=new THREE.Group(),hp=[];for(let i=0;i<4;i++){const a=i*1.6,m=mesh(new THREE.SphereGeometry(.38,20,14),mat(i%2?A:B,.8));m.position.set(Math.cos(a)*2,(i-1.5)*.9,-i*6);helix.add(m);hp.push(m.position)}
helix.add(new THREE.Line(keep(new THREE.BufferGeometry().setFromPoints(hp)),keep(new THREE.LineBasicMaterial({color:A}))));place(helix,-4.5,0,-222);mark(helix,'Experience');
const glass=[-204,-209,-214].map(z=>{const m=new THREE.Mesh(keep(new THREE.PlaneGeometry(11,7)),keep(new THREE.MeshBasicMaterial({color:A,transparent:true,opacity:.1,side:THREE.DoubleSide,depthWrite:false})));
m.add(new THREE.LineSegments(keep(new THREE.EdgesGeometry(m.geometry)),keep(new THREE.LineBasicMaterial({color:A,transparent:true,opacity:.5}))));return place(m,0,0,z)});

// 5 Contact beacon
const beacon=new THREE.Group();[3.2,2.4,1.6].forEach((r,i)=>{const t=mesh(new THREE.TorusGeometry(r,.05,8,100),mat(i%2?A:B,1));t.rotation.set(i*.9,i*.5,0);beacon.add(t)});
beacon.add(mesh(new THREE.SphereGeometry(.7,24,16),mat(0xffffff,.9)));place(beacon,-4,0,-258);mark(beacon,'Let’s talk');

// Layout: content shifts left on desktop (panel on right) / up on mobile (panel below)
let sw=0;
const applyOff=()=>{const w=root.clientWidth,h=root.clientHeight,k=1-sw;w<760?cam.setViewOffset(w,h,0,h*.17*k,w,h):cam.setViewOffset(w,h,w*.1*k,0,w,h)};
const resize=()=>{const w=root.clientWidth,h=root.clientHeight;$('#track').style.height=(TOT*PXS+h)+'px';renderer.setSize(w,h,false);cam.aspect=w/h;applyOff();cam.updateProjectionMatrix()};
addEventListener('resize',resize);resize();root.classList.add('fx');

// GSAP ScrollTrigger drives st.p (scroll fraction); warp() eases it between stops so the camera dwells at each section.
gsap.registerPlugin(ScrollTrigger);const st={p:0};
gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#track',start:'top top',end:'bottom bottom',scrub:1.1}})
.to(st,{p:1,duration:1},0).to(fog,{density:.034,duration:MOVE[2]*.3/TOT},(TL[2]+HOLD[2]+MOVE[2]*.55)/TOT).to(fog,{density:.014,duration:2.5/TOT},(TL[2]+HOLD[2]+MOVE[2])/TOT);
const warp=s=>{const T=Math.min(s,.99999)*TOT;let i=N;while(TL[i]>T)i--;const m=T-TL[i]-HOLD[i];if(m<=0||i>=N)return i;const t=m/MOVE[i];return i+t*t*(3-2*t)};
const stopY=i=>(TL[i]+HOLD[i]/2)/TOT;
links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goTo(+a.dataset.go)}));

// Pointer + hover
const tip=$('#tip'),ray=new THREE.Raycaster(),ptr=new THREE.Vector2(),mp={x:0,y:0},wv=new THREE.Vector3();let hov=null,moved=false;
addEventListener('pointermove',e=>{mp.x=e.clientX/root.clientWidth*2-1;mp.y=-(e.clientY/root.clientHeight*2-1);ptr.set(mp.x,mp.y);moved=true;tip.style.transform=`translate(${e.clientX+14}px,${e.clientY+14}px)`});
const setPanels=c=>{panels.forEach((p,k)=>{const i=PI.indexOf(k),o=Math.max(0,Math.min(1,1-(Math.abs(c-i)-.12)/.25));
if(Math.abs(o-(p._o??-1))>.01){p._o=o;p.style.opacity=o;p.style.visibility=o<.04?'hidden':'visible';p.style.setProperty('--d',(1-o)*30+'px')}});
const activeGo=c<.5?0:c<1.5?1:c<2.5?2:c<9.5?3:c<10.5?10:11;
navLinks.forEach(a=>a.classList.toggle('hot',+a.dataset.go===activeGo))};
const updatePanelScroll=p=>{const overflow=p.scrollHeight>p.clientHeight+1;p.classList.toggle('has-overflow',overflow);p.classList.toggle('has-scrolled',p.scrollTop>2)};
panels.forEach(p=>{let scrollTimer;p.addEventListener('scroll',()=>{updatePanelScroll(p);if(p.scrollHeight>p.clientHeight+1){p.classList.add('is-scrolling');clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>p.classList.remove('is-scrolling'),800)}},{passive:true});updatePanelScroll(p)});
const syncPanelScroll=()=>panels.forEach(updatePanelScroll);
addEventListener('resize',syncPanelScroll);document.fonts.ready.then(syncPanelScroll);

const clock=new THREE.Clock();let prev=0,first=true,orbT=0,spinT=0,curScr=-1,engaged=false;
const sway={x:0,y:0},fx={smash:0,spin:1,flash:0,orb:1,wave:0};
const hit=()=>{ray.setFromCamera(ptr,cam);let o=ray.intersectObjects(pick,true).map(h=>h.object).find(x=>{let r=x;while(r&&!r.userData.label)r=r.parent;return r&&Math.abs(r.getWorldPosition(wv).z-cam.position.z)<45});while(o&&!o.userData.label)o=o.parent;return o||null};
const setPtr=e=>ptr.set(e.clientX/root.clientWidth*2-1,-(e.clientY/root.clientHeight*2-1));
addEventListener('pointerdown',setPtr);addEventListener('pointermove',e=>{const g=$('.bg-grid');if(g)g.style.transform=`translate(${e.clientX/root.clientWidth*15}px,${e.clientY/root.clientHeight*15}px)`});
addEventListener('click',e=>{if(e.target.closest('.panel,nav,#hud,#screenbar,#screens'))return;setPtr(e);const o=hit();o&&o.userData.onClick&&o.userData.onClick(o)});

// ---- Playables ----
const toastEl=$('#toast');let tt;
const toast=m=>{toastEl.textContent=m;toastEl.style.opacity=1;clearTimeout(tt);tt=setTimeout(()=>toastEl.style.opacity=0,2400)};
let got=0;
nodes.forEach(m=>{m.userData.onClick=()=>{const u=m.userData;if(u.done)return;u.done=true;u.k=1.6;m.material.emissiveIntensity=2.4;got++;toast('+ '+u.label.split(': ')[1]);
if(got===nodes.length){toast('Full stack unlocked! 🎉');gsap.fromTo(fx,{orb:1},{orb:10,duration:.8,yoyo:true,repeat:1})}}});
hero.userData.onClick=()=>{toast('💥 Shatter!');gsap.fromTo(fx,{smash:0},{smash:.9,duration:.6,ease:'power2.out',yoyo:true,repeat:1})};
knot.userData.onClick=()=>toast('Head of ML Centre of Excellence · 50+ students mentored');
srv.userData.onClick=()=>{toast('ping sn.satvat.pro → 200 OK');gsap.fromTo(fx,{flash:1},{flash:0,duration:1.2})};
bot.userData.onClick=()=>{toast('Retrieving documents… grounded answer ready');gsap.fromTo(fx,{spin:7},{spin:1,duration:2})};
beacon.userData.onClick=()=>goTo(0);wv4.userData.onClick=()=>{toast('📞 Incoming call → STT → LLM → TTS in 2–4 s');gsap.fromTo(fx,{wave:1},{wave:0,duration:1.6})};
const W=[0,1,2].map(i=>pts[i].map(()=>pts[i+1].map(()=>Math.random()*2.4-1.2))),act=layerN.map(l=>l.map(()=>0)),sig=x=>1/(1+Math.exp(-x));act[0]=[1,0,1,0,0,1,0];
const run=()=>{for(let i=0;i<3;i++)act[i+1]=act[i+1].map((_,k)=>sig(act[i].reduce((s,a,j)=>s+a*W[i][j][k],0)*1.6-.4));
layerN.forEach((l,i)=>l.forEach((n,j)=>{n.material.emissiveIntensity=.2+act[i][j]*2.2;n.userData.k=.8+act[i][j]*.8}));return act[3].indexOf(Math.max(...act[3]))};
layerN[0].forEach((n,j)=>{mark(n,'Input neuron · click to toggle');n.userData.onClick=()=>{act[0][j]=act[0][j]?0:1;toast('Forward pass → output neuron '+run()+' fires')}});run();

// ---- Projector screens: 3D frame + beam; iframe is HTML placed from the projected corners ----
const SC=[['https://sn.satvat.pro','Bare-Metal Linux Home Server'],['https://ann.satvat.pro','Digit Scanner'],['https://chat.satvat.pro','AKGEC Bot']];
const scrG=keep(new THREE.BoxGeometry(8.5,5,.25)),scrM=mat(0x0b0f19,.15),glowG=keep(new THREE.PlaneGeometry(8,4.5)),glowM=mat(0x063a40,.6),pjG=keep(new THREE.BoxGeometry(1,.4,.8)),pjM=mat(0x0b1424,.3);
const screens=PZ.map(z=>{const g=new THREE.Group();g.position.set(8.7,1,z-11);g.rotation.y=-Math.PI/2;g.add(new THREE.Mesh(scrG,scrM));const gl=new THREE.Mesh(glowG,glowM);gl.position.z=.14;g.add(gl);scene.add(g);
const P=V(2.5,4.2,z-11),d=g.position.clone().sub(P),L=d.length(),beam=new THREE.Mesh(keep(new THREE.ConeGeometry(2.6,L,24,1,true)),keep(new THREE.MeshBasicMaterial({color:A,transparent:true,opacity:.06,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending})));
beam.position.copy(P).add(g.position).multiplyScalar(.5);beam.quaternion.setFromUnitVectors(V(0,-1,0),d.normalize());scene.add(beam);const pj=new THREE.Mesh(pjG,pjM);pj.position.copy(P);scene.add(pj);return g});
const frames=SC.map(([u,n])=>{const f=document.createElement('iframe');f.title=n+' — live demo';f.dataset.src=u;f.referrerPolicy='no-referrer';f.allow='fullscreen';f.sandbox='allow-scripts allow-same-origin allow-forms allow-popups';$('#screens').append(f);return f});
// Exact projector alignment: project the screen's 4 corners and map the iframe's 1280x720 box onto that quad with a homography (CSS matrix3d).
const QC=[V(-4,2.25,.14),V(4,2.25,.14),V(4,-2.25,.14),V(-4,-2.25,.14)],FW=1280,FH=720,SRC=[[0,0],[FW,0],[FW,FH],[0,FH]];
const solveH=(s,d)=>{const A=[];for(let i=0;i<4;i++){const[x,y]=s[i],[u,v]=d[i];A.push([x,y,1,0,0,0,-u*x,-u*y,u],[0,0,0,x,y,1,-v*x,-v*y,v])}
for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];
for(let r=0;r<8;r++){if(r===c)continue;const k=A[r][c]/A[c][c];for(let j=c;j<9;j++)A[r][j]-=k*A[c][j]}}return A.map((r,i)=>r[8]/r[i])};
const layFrames=c=>screens.forEach((g,i)=>{const d=Math.abs(c-SCR[i]),o=Math.max(0,Math.min(1,1-(d-.08)/.28)),f=frames[i];
if(d<.9&&!f.src)f.src=f.dataset.src;if(o<.02){f.style.visibility='hidden';return}
g.updateMatrixWorld();const W=root.clientWidth,H=root.clientHeight,P=QC.map(q=>g.localToWorld(q.clone()).project(cam));
if(P.some(p=>p.z>1)){f.style.visibility='hidden';return}
const h=solveH(SRC,P.map(p=>[(p.x+1)/2*W,(1-p.y)/2*H]));
f.style.transform=`matrix3d(${h[0]},${h[3]},0,${h[6]},${h[1]},${h[4]},0,${h[7]},0,0,1,0,${h[2]},${h[5]},0,1)`;f.style.opacity=o;f.style.visibility='visible'});
const bar=$('#screenbar'),setEng=on=>{engaged=on&&curScr>=0;frames.forEach(f=>f.style.pointerEvents='none');if(engaged){stopAuto();frames[curScr].style.pointerEvents='auto'}$('#barPlay').textContent=engaged?'Release (Esc)':'Interact'};
$('#barPlay').onclick=()=>setEng(!engaged);addEventListener('keydown',e=>{if(e.key==='Escape')setEng(false)});
const hudUpdate=c=>{const cs=SCR.findIndex(j=>Math.abs(c-j)<.15);if(cs===curScr)return;curScr=cs;bar.classList.toggle('on',cs>=0);if(cs>=0){$('#barUrl').textContent=SC[cs][0].slice(8);$('#barOpen').href=SC[cs][0]}else if(engaged)setEng(false)};

// ---- Autopilot: scrolls through every stop, dwells, pauses on any user input ----
const auto={tw:null,tm:null,on:false,y:{v:0},hoverPaused:false,hoverResume:false},aBtn=$('#autoBtn'),maxY=()=>root.scrollHeight-root.clientHeight;
const stopAuto=(clearHoverPause=true)=>{if(clearHoverPause){auto.hoverPaused=false;auto.hoverResume=false}auto.on=false;auto.tw&&auto.tw.kill();clearTimeout(auto.tm);aBtn.textContent='▶ Autopilot';aBtn.setAttribute('aria-pressed','false')};
const pps=()=>maxY()/TOT;
const startAuto=()=>{auto.on=true;aBtn.textContent='❚❚ Autopilot';aBtn.setAttribute('aria-pressed','true');
const run=()=>{auto.y.v=scrollY;auto.tw=gsap.to(auto.y,{v:maxY(),duration:Math.max(.1,(maxY()-scrollY)/pps()),ease:'none',onUpdate:()=>scrollTo(0,auto.y.v),onComplete:stopAuto})};
if(maxY()-scrollY<5){auto.y.v=scrollY;auto.tw=gsap.to(auto.y,{v:0,duration:3,ease:'power2.inOut',onUpdate:()=>scrollTo(0,auto.y.v),onComplete:run})}else run()};
const goTo=i=>{stopAuto();scrollTo({top:stopY(i)*maxY(),behavior:'smooth'})};
aBtn.onclick=()=>auto.on?stopAuto():startAuto();
panels.forEach(p=>{
p.addEventListener('pointerenter',()=>{if(!auto.hoverPaused){auto.hoverPaused=true;auto.hoverResume=auto.on}stopAuto(false)});
p.addEventListener('pointerleave',e=>{if(e.relatedTarget?.closest('.panel'))return;const resume=auto.hoverResume;auto.hoverPaused=false;auto.hoverResume=false;if(resume)startAuto()});
});
['wheel','touchstart'].forEach(ev=>addEventListener(ev,stopAuto,{passive:true}));addEventListener('keydown',e=>{if(/^(Arrow|Page|Home|End| )/.test(e.key))stopAuto()});

// ---- Fullscreen toggle (corner button) ----
const fsBtn=$('#fsBtn'),de=document.documentElement,fsOn=()=>document.fullscreenElement||document.webkitFullscreenElement,fsOk=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
const fsReq=()=>{const r=de.requestFullscreen||de.webkitRequestFullscreen;try{const p=r&&r.call(de,{navigationUI:'hide'});p&&p.catch&&p.catch(()=>{})}catch(e){}};
const fsExit=()=>{const x=document.exitFullscreen||document.webkitExitFullscreen;try{const p=x&&x.call(document);p&&p.catch&&p.catch(()=>{})}catch(e){}};
const fsSync=()=>{fsBtn.textContent=fsOn()?'✕ Exit fullscreen':'⛶ Fullscreen';fsBtn.setAttribute('aria-label',fsOn()?'Exit fullscreen':'Enter fullscreen')};
if(fsOk){fsBtn.classList.add('ok');fsBtn.onclick=()=>fsOn()?fsExit():fsReq();['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,fsSync));fsSync()}
setTimeout(()=>{if(scrollY<10)startAuto()},2500);
renderer.setAnimationLoop(()=>{
const dt=Math.min(clock.getDelta(),.05),t=clock.elapsedTime,c=warp(st.p),[pp,ll]=camAt(c);
let w=0;SCR.forEach(j=>w=Math.max(w,Math.max(0,Math.min(1,1-(Math.abs(c-j)-.1)/.4))));sw=w;applyOff();
cam.fov+=(60+Math.min(14,Math.abs(c-prev)/Math.max(dt,.001)*20)-cam.fov)*.08;cam.updateProjectionMatrix();prev=c;
sway.x+=(mp.x*.4-sway.x)*.05;sway.y+=(mp.y*.25-sway.y)*.05;
const homeT=Math.max(0,Math.min(1,c/.7)),mobileHome=root.clientWidth<=560?1-homeT*homeT*(3-2*homeT):0;
cam.position.set(pp.x-4*mobileHome+sway.x*(1-w),pp.y+sway.y*(1-w),pp.z+17*mobileHome);
cam.lookAt(ll.x-4*mobileHome,ll.y,ll.z+10*mobileHome);cam.updateMatrixWorld();const z=pp.z;
portraitFrame.position.set(0,0,.7*mobileHome);
key.position.set(pp.x-2,pp.y+2,z-3);warm.position.set(pp.x+5,pp.y+3,z-14);
const k0=Math.min(1,c/.3),k=Math.max(k0*k0*(3-2*k0),fx.smash);shatter(k);
hero.rotation.y=Math.sin(t*.4)*.2;halo.rotation.y=t*.2;ring.rotation.z=t*.3;scan.position.y=Math.sin(t*1.2)*1.5;knot.rotation.set(t*.15,t*.25,0);
orbT+=dt*fx.orb;orbits.forEach((g,i)=>g.rotation.z=orbT*(.25+i*.08));tun.forEach((h,i)=>h.rotation.z=i*.12+t*.2*(i%2?1:-1));
srv.rotation.y=.5+Math.sin(t*.4)*.3;leds.forEach(m=>m.material.emissiveIntensity=1+fx.flash*3);bars.forEach((b,i)=>b.scale.y=.25+Math.abs(Math.sin(t*3+i*.55))*(.9+fx.wave*2.2));pulse.scale.setScalar(1+Math.sin(t*2)*.08);net.rotation.y=Math.sin(t*.3)*.4;bot.rotation.y=t*.2;
spinT+=dt*fx.spin;docs.forEach((d,i)=>{const a=spinT*.6+i*1.257;d.position.set(Math.cos(a)*2.5,Math.sin(a*2)*.6,Math.sin(a)*2.5);d.rotation.y=-a});
helix.rotation.y=t*.15;beacon.children.forEach((c,i)=>c.rotation.x+=dt*(.2+i*.1));
glass.forEach(m=>{const f=Math.max(0,Math.min(1,(z-m.position.z-1.5)/8));m.material.opacity=.1*f;m.children[0].material.opacity=.5*f});
if(moved){moved=false;const o=hov=hit();tip.textContent=o?o.userData.label:'';tip.style.opacity=o?1:0;document.body.style.cursor=o?'pointer':''}
pick.forEach(o=>{const u=o.userData;u.s+=((o===hov?(u.hv||1.25):1)*(u.k||1)-u.s)*.15;o.scale.setScalar(u.s*(u.b||1))});portrait.material.color.lerp(hov===hero?cBr:cDim,.08);
layFrames(c);hudUpdate(c);setPanels(c);renderer.render(scene,cam);
if(first){first=false;const l=$('#load');l.classList.add('out');setTimeout(()=>l.remove(),700)}});

// Lifecycle + fallback
$('#gl').addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.setAnimationLoop(null);root.classList.remove('fx')});
addEventListener('pagehide',()=>{renderer.setAnimationLoop(null);ScrollTrigger.getAll().forEach(s=>s.kill());own.forEach(o=>o.dispose&&o.dispose());renderer.dispose()});
}catch(err){console.error(err);root.classList.remove('fx')}
})();
