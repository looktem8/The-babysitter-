import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
const scene=new THREE.Scene();scene.background=new THREE.Color(0x090812);scene.fog=new THREE.Fog(0x090812,12,42);
const camera=new THREE.PerspectiveCamera(74,innerWidth/innerHeight,.1,100);camera.position.set(0,1.65,3.6);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xaaa0d0,0x21172b,1.25));const moon=new THREE.DirectionalLight(0xb9a5ff,2);moon.position.set(-7,10,5);moon.castShadow=true;scene.add(moon);
const lamp=new THREE.PointLight(0xb56aff,28,15);lamp.position.set(-2,2.5,-2);scene.add(lamp);
const M=(c,r=.85)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const floor=M(0x382e40),wall=M(0x574b60),wood=M(0x69452f),dark=M(0x17121e),purple=M(0x624078),silver=M(0xc5b8d4,.3);
function block(w,h,d,x,y,z,ma,group=scene){let o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),ma);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;group.add(o);return o;}
function room(cx,cz,w,d){block(w,.22,d,cx,-.12,cz,floor);block(w,3.8,.2,cx,1.8,cz-d/2,wall);block(.2,3.8,d,cx-w/2,1.8,cz,wall);block(.2,3.8,d,cx+w/2,1.8,cz,wall);block(w,.2,d,cx,3.75,cz,dark);}
room(0,0,12,12); // bedroom
// Hallway is joined beyond the bedroom's front wall.
block(12,.22,9,0,-.12,10.5,floor);block(12,3.8,.2,0,1.8,15,wall);block(.2,3.8,9,-6,1.8,10.5,wall);block(.2,3.8,9,6,1.8,10.5,wall);block(12,.2,9,0,3.75,10.5,dark);
block(2.2,1.25,.2,-3,2.45,5.9,wall);block(2.2,1.25,.2,3,2.45,5.9,wall);block(7,1.1,.2,0,3.35,5.9,wall);
const door=block(1.25,2.4,.16,0,1.2,5.78,wood);door.userData.door=true;
block(2.8,.42,3.3,-3,.25,-2.6,wood);block(2.65,.2,3.1,-3,.56,-2.6,purple);block(2.5,.2,.65,-3,.78,-4, M(0xd7cbe0));
block(1.3,1.2,1,4,.6,-4.5,wood);block(1.5,2.7,.18,4.2,1.5,-5.82,dark);block(1.5,2.5,.9,4.7,1.25,1.2,wood);
block(2,.1,1.2,-3,1.05,2.5,wood); // dresser
// Hall furniture and a visible exit door.
block(2,.8,.8,-4,.4,9,wood);block(1.6,2.5,.15,0,1.25,14.82,wood);block(.1,.1,.1,.6,1.2,14.7,silver);
// Key collectible.
const key=new THREE.Group();const ring=new THREE.Mesh(new THREE.TorusGeometry(.14,.035,8,20),silver);ring.rotation.y=Math.PI/2;key.add(ring);const stem=block(.05,.42,.05,0,-.22,0,silver,key);block(.15,.06,.06,.08,-.36,0,silver,key);key.position.set(-3,.98,2.5);scene.add(key);
// Raven-inspired outfit model: black bodysuit, red-gold gem, gold gem belt, gloves and purple furry boots.
const raven=new THREE.Group(), skin=M(0xbca7a8),hair=M(0x211b35),suit=M(0x090910,.38),purpleFur=M(0x54266f,.95),gold=M(0xd6a63b,.32),ruby=M(0xb51f46,.25),eye=M(0xb875ef,.2);
function part(g,w,h,d,x,y,z,ma,rx=0,ry=0,rz=0){let o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),ma);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.castShadow=true;g.add(o);return o;}
function ball(g,x,y,z,sx,sy,sz,ma){let o=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),ma);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;g.add(o);return o;}
function cyl(g,rt,rb,h,x,y,z,ma){let o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,12),ma);o.position.set(x,y,z);o.castShadow=true;g.add(o);return o;}
// Silhouette and fitted black one-piece outfit.
ball(raven,0,1.48,0,.34,.52,.22,suit);ball(raven,0,1.05,0,.39,.34,.23,suit);
cyl(raven,.105,.12,.45,0,1.93,0,suit);ball(raven,0,2.13,0,.28,.31,.27,skin);
// Long dark hair, side locks and rear fall.
ball(raven,0,2.2,-.055,.34,.37,.32,hair);
part(raven,.16,.72,.19,-.29,1.91,-.02,hair,.12,0,-.1);part(raven,.16,.72,.19,.29,1.91,-.02,hair,.12,0,.1);
part(raven,.5,.8,.13,0,1.83,-.25,hair,.1,0,0);
for(const x of [-.105,.105]){ball(raven,x,2.16,.25,.035,.025,.025,eye);}
// High-cut leg line and long legs.
for(const x of [-.17,.17]){cyl(raven,.105,.13,.62,x,.55,0,suit);cyl(raven,.17,.13,.36,x,.19,.02,purpleFur);ball(raven,x,.12,.13,.17,.14,.28,purpleFur);}
// Sleeveless shoulders, arms and fingerless gloves.
for(const x of [-.43,.43]){ball(raven,x,1.78,0,.14,.16,.15,suit);cyl(raven,.075,.09,.57,x,1.38,.01,skin);cyl(raven,.09,.075,.24,x,1.02,.01,suit);ball(raven,x,.88,.04,.09,.13,.08,suit);}
// Gold waist belt and red circular gems.
part(raven,.72,.12,.48,0,1.12,.015,gold);
for(const x of [-.27,-.09,.09,.27]){ball(raven,x,1.12,.27,.065,.065,.035,ruby);ball(raven,x,1.12,.30,.022,.022,.012,gold);}
// Halter collar, central red-and-gold throat jewel.
part(raven,.34,.09,.08,0,1.96,.21,gold);
ball(raven,0,1.91,.27,.105,.12,.055,gold);ball(raven,0,1.91,.32,.065,.075,.035,ruby);
// Purple furry boot cuffs and dark trim.
for(const x of [-.17,.17]){cyl(raven,.19,.17,.12,x,.34,.02,dark);cyl(raven,.18,.19,.27,x,.19,.02,purpleFur);for(let a=0;a<7;a++){let ang=a*Math.PI*2/7;ball(raven,x+Math.cos(ang)*.16,.2+Math.sin(ang)*.07,.02,.055,.07,.06,purpleFur);}}
raven.position.set(2,0,-1);scene.add(raven);
const player=camera.position,held={};let yaw=0,pitch=0,started=false,gotKey=false,doorOpen=false,caught=false,ended=false,last=performance.now(),look=null;
const mobile=matchMedia('(pointer:coarse)').matches;if(mobile)document.body.classList.add('mobile');
function msg(t){document.querySelector('#message').textContent=t;}
function interact(){if(!started||ended)return;if(player.distanceTo(key.position)<1.7&&!gotKey){gotKey=true;scene.remove(key);msg('You found the key! Get to the bedroom door.');return;}if(player.distanceTo(new THREE.Vector3(0,1.2,5.8))<2.5){if(!gotKey){msg('Locked. Search the bedroom for a key.');return;}doorOpen=true;door.rotation.y=-Math.PI/2;msg('Door unlocked! Get down the hallway to the exit.');return;}msg('Nothing useful here. Keep searching.');}
addEventListener('keydown',e=>{held[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact();});addEventListener('keyup',e=>held[e.key.toLowerCase()]=false);
document.querySelector('#play').onclick=()=>{started=true;document.querySelector('#start').style.display='none';if(!mobile)renderer.domElement.requestPointerLock?.();};
document.querySelector('#use').onclick=interact;
renderer.domElement.addEventListener('click',()=>{if(started&&!mobile)renderer.domElement.requestPointerLock?.();});
addEventListener('mousemove',e=>{if(document.pointerLockElement===renderer.domElement){yaw-=e.movementX*.002;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.002,-1.2,1.2);}});
renderer.domElement.addEventListener('touchstart',e=>{let t=e.changedTouches[0];if(started&&t.clientX>innerWidth*.4)look={x:t.clientX,y:t.clientY};},{passive:true});
renderer.domElement.addEventListener('touchmove',e=>{if(!look)return;let t=e.changedTouches[0];if(t.clientX>innerWidth*.4){yaw-=(t.clientX-look.x)*.008;pitch=THREE.MathUtils.clamp(pitch-(t.clientY-look.y)*.008,-1.2,1.2);look={x:t.clientX,y:t.clientY};}},{passive:true});
renderer.domElement.addEventListener('touchend',()=>look=null,{passive:true});
const move={forward:false,back:false,left:false,right:false};document.querySelectorAll('[data-move]').forEach(b=>{let k=b.dataset.move;b.onpointerdown=e=>{e.preventDefault();move[k]=true;};['pointerup','pointercancel','pointerleave'].forEach(v=>b.addEventListener(v,()=>move[k]=false));});
function catchPlayer(){if(caught||ended)return;caught=true;msg('Raven caught you and returned you to bed. Try again.');setTimeout(()=>{player.set(0,1.65,3.6);caught=false;yaw=0;pitch=0;},1600);}
function tick(dt){if(!started||ended)return;camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;
let f=(held.w||held.arrowup||move.forward?1:0)-(held.s||held.arrowdown||move.back?1:0),s=(held.d||held.arrowright||move.right?1:0)-(held.a||held.arrowleft||move.left?1:0);
let v=new THREE.Vector3(s,0,-f);if(v.lengthSq())v.normalize().applyAxisAngle(new THREE.Vector3(0,1,0),yaw);let speed=held.shift?4.3:2.6;
let nx=THREE.MathUtils.clamp(player.x+v.x*speed*dt,-5.45,5.45),nz=THREE.MathUtils.clamp(player.z+v.z*speed*dt,-5.4,14.5);
if(!doorOpen&&nz>5.0&&Math.abs(nx)<.75)nz=4.95;player.x=nx;player.z=nz;
if(!gotKey&&player.distanceTo(key.position)<1.1){gotKey=true;scene.remove(key);msg('KEY FOUND! Unlock the bedroom door.');}
const rp=new THREE.Vector3(raven.position.x,0,raven.position.z),pp=new THREE.Vector3(player.x,0,player.z),dist=rp.distanceTo(pp);
if(!caught){let dir=pp.sub(rp);if(dist>1.25){dir.normalize();let pace=dist<5?1.65:.85;raven.position.x+=dir.x*pace*dt;raven.position.z+=dir.z*pace*dt;raven.rotation.y=Math.atan2(dir.x,dir.z);}else catchPlayer();}
document.querySelector('#status').textContent=dist<4?'Raven: VERY CLOSE':'Raven: searching';
if(doorOpen&&player.z>13.8){ended=true;document.querySelector('#objective').textContent='BEDROOM ESCAPED!';msg('You made it into the hallway. More of the house is coming next!');}
}
function loop(t){requestAnimationFrame(loop);let dt=Math.min((t-last)/1000,.05);last=t;tick(dt);renderer.render(scene,camera);}requestAnimationFrame(loop);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
