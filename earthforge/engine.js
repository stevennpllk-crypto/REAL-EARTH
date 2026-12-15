import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';

const canvas=document.querySelector('#view');
const output=document.querySelector('#console');
const tree=document.querySelector('#tree');
const properties=document.querySelector('#properties');
const log=(message)=>{output.textContent+='\\n'+message;output.scrollTop=output.scrollHeight;};

const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;

const scene=new THREE.Scene();
scene.background=new THREE.Color(0x111720);
const camera=new THREE.PerspectiveCamera(55,1,.1,200);
const hemi=new THREE.HemisphereLight(0xbad7ff,0x202b3b,1.8);scene.add(hemi);
const keyLight=new THREE.DirectionalLight(0xffffff,2.5);keyLight.position.set(5,8,5);keyLight.castShadow=true;scene.add(keyLight);
const grid=new THREE.GridHelper(30,30,0x52647b,0x2b3a4c);grid.position.y=-1.15;scene.add(grid);
const axes=new THREE.AxesHelper(1.5);scene.add(axes);

let yaw=.7,pitch=.32,distance=7,dragging=false,lastX=0,lastY=0,pinchDistance=0,nextId=1,selected=null;
const objects=new Map();

function updateCamera(){camera.position.set(distance*Math.sin(yaw)*Math.cos(pitch),distance*Math.sin(pitch),distance*Math.cos(yaw)*Math.cos(pitch));camera.lookAt(0,0,0);}
function resize(){const r=canvas.getBoundingClientRect();renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);camera.aspect=r.width/Math.max(1,r.height);camera.updateProjectionMatrix();}
new ResizeObserver(resize).observe(canvas);resize();updateCamera();

function addObject(kind){
 const id='entity-'+nextId++;
 let object;
 if(kind==='Cube')object=new THREE.Mesh(new THREE.BoxGeometry(1.25,1.25,1.25),new THREE.MeshStandardMaterial({color:0x659de0,roughness:.55}));
 if(kind==='Sphere')object=new THREE.Mesh(new THREE.SphereGeometry(.75,32,24),new THREE.MeshStandardMaterial({color:0x58b5a5,roughness:.45}));
 if(kind==='Cylinder')object=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,1.3,32),new THREE.MeshStandardMaterial({color:0xb18be8,roughness:.5}));
 if(kind==='Light'){object=new THREE.PointLight(0xffd59a,18,15);object.position.set(1.5,2,1);}
 object.name=kind+'_'+nextId;
 object.position.x=(Math.random()-.5)*2;object.position.z=(Math.random()-.5)*2;
 if(object.isMesh){object.castShadow=true;object.receiveShadow=true;}
 scene.add(object);objects.set(id,{id,name:object.name,type:kind,object});
 const button=document.createElement('button');button.dataset.id=id;button.textContent='◇ '+object.name;tree.appendChild(button);
 choose(id);log('Created '+object.name);
}
function choose(id){selected=id;tree.querySelectorAll('[data-id]').forEach(b=>b.classList.toggle('selected',b.dataset.id===id));renderInspector();}
function renderInspector(){
 const item=objects.get(selected);
 if(!item){properties.innerHTML='<p class="muted">اختر عنصراً قابلاً للتحرير من تسلسل المشهد.</p>';return;}
 const p=item.object.position;
 properties.innerHTML='<div class="object-name">'+item.name+'</div>'+['x','y','z'].map(axis=>'<div class="field"><label>Position '+axis.toUpperCase()+'</label><input type="number" step="0.1" data-axis="'+axis+'" value="'+p[axis].toFixed(2)+'"></div>').join('')+'<button class="delete" id="delete">حذف العنصر</button>';
 properties.querySelectorAll('[data-axis]').forEach(input=>input.addEventListener('change',()=>{p[input.dataset.axis]=Number(input.value)||0;}));
 properties.querySelector('#delete').onclick=()=>{scene.remove(item.object);objects.delete(idSafe(selected));tree.querySelector('[data-id="'+selected+'"]')?.remove();selected=null;renderInspector();log('Deleted '+item.name);};
}
function idSafe(id){return String(id).replace(/[^a-zA-Z0-9_-]/g,'');}

tree.addEventListener('click',event=>{const b=event.target.closest('button[data-id]');if(b)choose(b.dataset.id);});
document.querySelector('#addCube').onclick=()=>addObject('Cube');
document.querySelector('#addSphere').onclick=()=>addObject('Sphere');
document.querySelector('#addCylinder').onclick=()=>addObject('Cylinder');
document.querySelector('#addLight').onclick=()=>addObject('Light');
document.querySelectorAll('[data-system]').forEach(b=>b.addEventListener('click',()=>{tree.querySelectorAll('button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');selected=null;renderInspector();}));

canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;yaw-=(e.clientX-lastX)*.008;pitch=Math.max(-1.35,Math.min(1.35,pitch+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;updateCamera();});
canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
canvas.addEventListener('wheel',e=>{distance=Math.max(2.2,Math.min(25,distance+e.deltaY*.008));updateCamera();},{passive:true});
canvas.addEventListener('touchmove',e=>{if(e.touches.length!==2)return;const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);if(pinchDistance)distance=Math.max(2.2,Math.min(25,distance+(pinchDistance-d)*.014));pinchDistance=d;updateCamera();},{passive:true});
canvas.addEventListener('touchend',()=>pinchDistance=0);

document.querySelector('#newScene').onclick=()=>{for(const item of objects.values())scene.remove(item.object);objects.clear();tree.querySelectorAll('[data-id]').forEach(b=>b.remove());selected=null;renderInspector();log('Created new empty scene');};
document.querySelector('#saveScene').onclick=()=>{const data={format:'EarthForgeScene',version:1,objects:[...objects.values()].map(item=>({name:item.name,type:item.type,position:item.object.position.toArray()}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='earthforge-scene.json';a.click();URL.revokeObjectURL(url);log('Scene exported to JSON');};

function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);}animate();
log('3D viewport ready. Touch controls enabled.');
