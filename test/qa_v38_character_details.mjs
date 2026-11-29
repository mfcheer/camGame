import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import * as THREE from 'three';
import {ANIMAL_MODELS,RescueAnimal} from '../src/rescueAnimal.js';import {HappyPerformance} from '../src/happyPerformance.js';import {GAME_CONFIG} from '../src/config.js';
const features={wolf:['Wolf_Long_Muzzle','Tall_Wolf_Ear','Bushy_Wolf_Tail','Tail_White_Tip','Patched_Hat','Hat_Patch','Face_Stitch','Yellow_Scarf','Belly_Cross','Right_Ear_Notch'],chase:['Police_Cap','Cap_Badge','Blue_Rescue_Vest','Rescue_Backpack','Chase_Lower_Jaw'],jett:['Helmet_Brow','Jet_Engine','Airplane_Wing','Tail_Fin'],peppa:['Pink_Pig_Head','Pig_Snout','Red_Dress','Curly_Pig_Tail'],thomas:['Blue_Boiler','Boiler_Stripe','Smokebox_Ring','Train_Funnel','Wheel_Spoke','Brow_L','Side_Tank','Round_Buffer'],tayo:['Blue_Bus_Body','White_Bus_Roof','Bus_Windshield','Route_Badge_120'],triceratops:['Dino_Plump_Body','Neck_Frill','Horn_Brow_L','Horn_Brow_R','Horn_Nose'],krashy:['Krashy_Ball_Body','Krashy_Belly_Spot','Ear_L','Ear_R','Krashy_Tail_Pom'],maiqi:['Round_Yellow_Head','Brown_V_Crown','Red_Check_Scarf','Orange_Beak','Warm_Brown_Iris','Wing_Feathers']};
const camera=()=>{const c=new THREE.PerspectiveCamera(48,1194/834,.1,100);c.position.z=7.5;c.updateMatrixWorld();return c;};
test('each rebuilt model and shipped GLB contain the right distinctive details',()=>{for(const [id,names] of Object.entries(features)){const model=ANIMAL_MODELS[id]();const data=fs.readFileSync(`public/models/${GAME_CONFIG.animals[id].asset}.glb`);const gltf=JSON.parse(data.toString('utf8',20,20+data.readUInt32LE(12)).trim());for(const name of names){assert.ok(model.getObjectByName(name),`${id} native: ${name}`);assert.ok(gltf.nodes.some(n=>n.name===name),`${id} glb: ${name}`);}assert.ok(model.getObjectByName('Head'));assert.ok(model.getObjectByName('Eye_L'));assert.ok(model.getObjectByName('Tail'));}});
test('each updated character reacts, resets and completes its signature performance',()=>{for(const id of Object.keys(features)){const scene=new THREE.Scene(),c=camera(),a=new RescueAnimal(scene,c,id);a.setEnergy(2);for(let n=0;n<30;n++)a.update(1/60,n/60);assert.equal(a.happyMouth.visible,true,id);a.reset();assert.equal(a.happyMouth.visible,false,id);const show=new HappyPerformance(scene,c,a,{playAnimalSound(){}});show.start();assert.ok(show.plan.some(x=>x.animals?.includes(id)),id);for(let n=0;n<600&&show.active;n++){a.update(1/60,n/60);show.update(1/60);}assert.equal(show.active,false,id);show.clear();}});

test('Thomas keeps his face anchored through whistle, celebration and rightward drive',()=>{
 const scene=new THREE.Scene(),cam=camera(),a=new RescueAnimal(scene,cam,'thomas');
 assert.equal(a.headGroup.parent,a.bodyMesh);
 const rest=a.headRestPosition.clone(),originalRandom=Math.random;
 let show;
 try{Math.random=()=>.999;show=new HappyPerformance(scene,cam,a,{playAnimalSound(){}});show.start();}
 finally{Math.random=originalRandom;}
 assert.equal(show.plan[0].id,'trainWhistle');
 for(let n=0;n<600&&show.active;n++){
  a.update(1/60,n/60);show.update(1/60);
  assert.ok(Math.abs(a.headGroup.position.y-rest.y)<.023,`face dropped during ${show.currentAction()}`);
 }
 assert.equal(show.active,false);show.clear();
 a.startEscape();
 let drove=false;
 for(let n=0;n<270&&a.state!=='ESCAPED';n++){
  a.update(1/60,n/60);
  if(a.state==='ESCAPING')drove=true;
  assert.ok(a.headGroup.position.distanceTo(rest)<.002,`face detached during ${a.state}`);
 }
 assert.equal(drove,true);
 assert.equal(a.state,'ESCAPED');
});

// Both native fallback and shipped GLB must swap mouth outlines, never layer them.
test('Thomas has one mouth outline through energy replies, pause, reset and farewell',async()=>{
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const bytes=fs.readFileSync('public/models/thomas-train.glb');
 const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 for(const reduced of [false,true])for(const model of [ANIMAL_MODELS.thomas(),gltf.scene.clone(true)]){
  const a=new RescueAnimal(new THREE.Scene(),camera(),'thomas');a.installModel(model);a.reducedMotion=reduced;
  const smile=a.model.getObjectByName('Train_Smile');
  const check=()=>assert.equal(Number(smile.visible)+Number(!!a.happyMouth.visible),1,'exactly one mouth outline');
  check();
  for(let score=1;score<=3;score++){
   a.setEnergy(score);
   for(let n=0;n<100;n++){a.update(1/60,n/60);check();}
  }
  a.setEnergy(4);a.update(1/60,0);assert.equal(smile.visible,false);assert.ok(a.happyMouth.visible);
  a.setPaused(true);a.update(2,0);check();assert.equal(smile.visible,false);
  a.setPaused(false);a.reset();check();assert.equal(smile.visible,true);
  a.startFriendPlay();a.startEscape();
  for(let n=0;n<280;n++){a.update(1/60,n/60);check();}
  assert.equal(a.state,'ESCAPED');a.reset();check();assert.equal(smile.visible,true);
 }
});

test('Frog mouth parts stay anchored flush to Frog_Wide_Head in both native and GLB models',async()=>{
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const bytes=fs.readFileSync('public/models/pond-frog.glb');
 const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const raycaster=new THREE.Raycaster();
 for(const model of [ANIMAL_MODELS.frog(),gltf.scene.clone(true)]){
  model.updateMatrixWorld(true);
  const head=model.getObjectByName('Head'),headMesh=model.getObjectByName('Frog_Wide_Head');
  const invHead=head.matrixWorld.clone().invert();
  const hitZ=(x,y)=>{
   raycaster.set(new THREE.Vector3(x,y,1).applyMatrix4(head.matrixWorld),new THREE.Vector3(0,0,-1));
   const hits=raycaster.intersectObject(headMesh,false);
   return hits.length?hits[0].point.clone().applyMatrix4(invHead).z:null;
  };
  for(const partName of ['Smile','Happy_Mouth','Happy_Tongue']){
   const part=model.getObjectByName(partName),pos=part.geometry.attributes.position;
   let minDz=Infinity,maxDz=-Infinity;
   for(let i=0;i<pos.count;i++){
    const v=new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(part.matrixWorld).applyMatrix4(invHead);
    const hz=hitZ(v.x,v.y);
    if(hz===null)continue;
    minDz=Math.min(minDz,v.z-hz);maxDz=Math.max(maxDz,v.z-hz);
   }
   assert.ok(minDz<=0,`${partName} must anchor into Frog_Wide_Head (minDz=${minDz})`);
   assert.ok(maxDz>0&&maxDz<.025,`${partName} must sit flush on Frog_Wide_Head (maxDz=${maxDz})`);
  }
 }
});

test('McQueen uses pure line mouths anchored flush to Front_Bumper in both native and GLB models',async()=>{
 const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');
 const bytes=fs.readFileSync('public/models/lightning-mcqueen.glb');
 const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 const raycaster=new THREE.Raycaster();
 for(const model of [ANIMAL_MODELS.mcqueen(),gltf.scene.clone(true)]){
  model.updateMatrixWorld(true);
  const body=model.getObjectByName('Torso'),bumper=model.getObjectByName('Front_Bumper'),carMouth=model.getObjectByName('Car_Mouth');
  assert.equal(carMouth.parent,body,'Car_Mouth must attach to Torso so Head gaze rotation does not detach it');
  assert.equal(model.getObjectByName('Happy_Tongue'),undefined,'McQueen must not have an anthropomorphic tongue');
  const invBody=body.matrixWorld.clone().invert();
  const hitZ=(x,y)=>{
   raycaster.set(new THREE.Vector3(x,y,2).applyMatrix4(body.matrixWorld),new THREE.Vector3(0,0,-1));
   const hits=raycaster.intersectObject(bumper,false);
   return hits.length?hits[0].point.clone().applyMatrix4(invBody).z:null;
  };
  for(const partName of ['Smile','Happy_Mcqueen_Arc','Happy_Mcqueen_Corner_L','Happy_Mcqueen_Corner_R']){
   const part=model.getObjectByName(partName);
   assert.ok(part?.isMesh,`${partName} must be a line mesh`);
   const pos=part.geometry.attributes.position;
   let minDz=Infinity,maxDz=-Infinity,hits=0;
   for(let i=0;i<pos.count;i++){
    const v=new THREE.Vector3().fromBufferAttribute(pos,i).applyMatrix4(part.matrixWorld).applyMatrix4(invBody);
    const bz=hitZ(v.x,v.y);
    if(bz===null)continue;
    hits++;
    minDz=Math.min(minDz,v.z-bz);maxDz=Math.max(maxDz,v.z-bz);
   }
   assert.ok(hits>0,`${partName} must project onto Front_Bumper`);
   assert.ok(minDz<=0,`${partName} must anchor into Front_Bumper (minDz=${minDz})`);
   assert.ok(maxDz>0&&maxDz<.025,`${partName} must sit flush on Front_Bumper (maxDz=${maxDz})`);
  }
 }
 for(const reduced of [false,true])for(const model of [ANIMAL_MODELS.mcqueen(),gltf.scene.clone(true)]){
  const a=new RescueAnimal(new THREE.Scene(),camera(),'mcqueen');a.installModel(model);a.reducedMotion=reduced;
  const smile=a.model.getObjectByName('Smile');
  const check=()=>assert.equal(Number(smile.visible)+Number(!!a.happyMouth.visible),1,'exactly one McQueen mouth outline');
  check();
  for(let score=1;score<=3;score++){a.setEnergy(score);for(let n=0;n<100;n++){a.update(1/60,n/60);check();}}
  a.setEnergy(4);a.update(1/60,0);assert.equal(smile.visible,false);assert.ok(a.happyMouth.visible);
  a.setPaused(true);a.update(2,0);check();assert.equal(smile.visible,false);
  a.setPaused(false);a.reset();check();assert.equal(smile.visible,true);
  a.startFriendPlay();a.startEscape();
  for(let n=0;n<280;n++){a.update(1/60,n/60);check();}
  assert.equal(a.state,'ESCAPED');a.reset();check();assert.equal(smile.visible,true);
 }
});
