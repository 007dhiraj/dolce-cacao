"use client";
import {useEffect,useRef} from "react";
import * as THREE from "three";
export default function ChocolateScene(){
 const host=useRef(null);
 useEffect(()=>{
  const el=host.current;if(!el)return;
  let renderer,observer,frame=0,disposed=false;
  try{
   const scene=new THREE.Scene();
   const camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(0,0,6.4);
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
   renderer.setSize(el.clientWidth,el.clientHeight);
   renderer.outputColorSpace=THREE.SRGBColorSpace;
   renderer.toneMapping=THREE.ACESFilmicToneMapping;
   renderer.toneMappingExposure=1.25;
   renderer.domElement.setAttribute("aria-label","Interactive three-dimensional chocolate artwork");
   el.appendChild(renderer.domElement);
   scene.add(new THREE.AmbientLight(0xffd9b2,1.15));
   const key=new THREE.DirectionalLight(0xffc18b,3.4);key.position.set(-3,4,5);scene.add(key);
   const rim=new THREE.PointLight(0xd9a45d,35,12);rim.position.set(3,-1,3);scene.add(rim);
   const fill=new THREE.PointLight(0x8c4933,18,10);fill.position.set(-3,-2,2);scene.add(fill);
   const group=new THREE.Group();scene.add(group);
   const cocoa=new THREE.Mesh(new THREE.SphereGeometry(1.32,72,56),new THREE.MeshPhysicalMaterial({color:0x542719,roughness:.24,metalness:.04,clearcoat:1,clearcoatRoughness:.16}));
   cocoa.scale.set(1.12,.9,.48);group.add(cocoa);
   const ringMat=new THREE.MeshStandardMaterial({color:0xd5a365,metalness:.78,roughness:.25});
   for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.22-i*.13,.018,12,120),ringMat);ring.rotation.set(.9+i*.42,.35+i*.6,.3);ring.scale.set(1.06,.9,1);group.add(ring)}
   const mark=new THREE.Mesh(new THREE.TorusGeometry(.48,.025,12,80),new THREE.MeshStandardMaterial({color:0xe5bd83,metalness:.6,roughness:.3}));mark.position.z=.59;mark.rotation.z=.5;group.add(mark);
   const flecks=new THREE.BufferGeometry(),points=[];
   for(let i=0;i<110;i++){const a=Math.random()*Math.PI*2,r=1.65+Math.random()*.7;points.push(Math.cos(a)*r,(Math.random()-.5)*2.6,Math.sin(a)*r*.42)}
   flecks.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
   const dust=new THREE.Points(flecks,new THREE.PointsMaterial({color:0xe2bd8a,size:.025,transparent:true,opacity:.8}));scene.add(dust);
   const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
   let px=0,py=0;
   const move=e=>{const r=el.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*.35;py=((e.clientY-r.top)/r.height-.5)*.22};
   el.addEventListener("pointermove",move);
   const resize=()=>{if(!renderer||disposed)return;const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};
   observer=new ResizeObserver(resize);observer.observe(el);
   const tick=()=>{if(disposed)return;frame=requestAnimationFrame(tick);const scroll=window.scrollY||0;if(!reduce){group.rotation.y+=.003;dust.rotation.y-=.0015}group.rotation.x+=(py-group.rotation.x)*.035;group.rotation.y+=px*.006;group.position.y=Math.sin((reduce?0:performance.now()*.00055))*.055;renderer.render(scene,camera)};
   tick();
   return()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();el.removeEventListener("pointermove",move);scene.traverse(o=>{o.geometry?.dispose?.();if(o.material){if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material.dispose()}});renderer?.dispose();renderer?.domElement.remove()};
  }catch(err){console.warn("3D scene unavailable; CSS fallback remains visible.",err)}
 },[]);
 return <div className="scene3d" ref={host}><div className="scene-fallback"><span>DC</span></div></div>;
}
