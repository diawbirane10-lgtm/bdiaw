import * as THREE from 'three';

// Illustrations of operating principles only. No solver results or live telemetry.
const C = { navy: 0x143954, blue: 0x297eb2, pale: 0xdcebf5, metal: 0x829cb0, green: 0x257469, white: 0xf8fcff, gold: 0xc99c4b };
const mat = (color,options={}) => new THREE.MeshStandardMaterial({ color, roughness: .45, metalness: .22,...options });
function mesh(parent, geometry, material, position = [0,0,0]) {
  const m = new THREE.Mesh(geometry, material); m.position.set(...position);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
const box = (p, s, pos, m) => mesh(p, new THREE.BoxGeometry(...s), m, pos);
const cyl = (p, r, h, pos, m) => mesh(p, new THREE.CylinderGeometry(r,r,h,32), m, pos);
function beam(parent, a, b, radius, material) {
  const start = new THREE.Vector3(...a), end = new THREE.Vector3(...b), d = end.clone().sub(start);
  const m = cyl(parent, radius, d.length(), start.clone().add(end).multiplyScalar(.5).toArray(), material);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), d.normalize()); return m;
}
function flow(parent, points, color = C.blue) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  mesh(parent, new THREE.TubeGeometry(curve,24,.026,5,false),mat(C.metal));
  const material = mat(color);
  const dots = Array.from({length:5},()=>mesh(parent,new THREE.SphereGeometry(.075,8,6),material));
  return (time, direction = 1, visible = true) => dots.forEach((dot,i)=> {
    dot.visible = visible;
    dot.position.copy(curve.getPoint(((time*.18*direction+i/5)%1+1)%1));
  });
}
function cabinet(parent, x, z, color = C.navy) {
  const g = new THREE.Group(); g.position.set(x,0,z); parent.add(g);
  box(g,[.85,1.35,.75],[0,.9,0],mat(color));
  box(g,[.58,.35,.035],[0,1.15,.395],mat(C.pale));
  for(let i=0;i<7;i++)box(g,[.55,.025,.04],[0,.47+i*.065,.395],mat(C.metal));
  for(const x of [-.27,.27])cyl(g,.035,.12,[x,1.64,0],mat(C.gold));
  box(g,[.07,.27,.045],[.29,.85,.4],mat(C.metal));
  return g;
}

export function waveWorld(world) {
  const navy=mat(C.navy), metal=mat(C.metal), blue=mat(C.blue), gold=mat(C.gold);
  const waterGeometry = new THREE.PlaneGeometry(4.65,4.2,36,32);
  waterGeometry.rotateX(-Math.PI/2);
  const water = mesh(world,waterGeometry,mat(0x4196bb,{roughness:.28,metalness:.16,transparent:true,opacity:.85}),[-2,.45,0]);
  const positions = waterGeometry.attributes.position;
  const buoy = new THREE.Group(); world.add(buoy); buoy.position.set(-2,.85,0);
  cyl(buoy,.68,.35,[0,0,0],mat(0xd58d36));
  mesh(buoy,new THREE.CylinderGeometry(.42,.66,.26,40),mat(0xe1a24e),[0,.30,0]);
  const belt=mesh(buoy,new THREE.TorusGeometry(.64,.065,12,48),navy,[0,.02,0]);belt.rotation.x=Math.PI/2;
  for(const x of [-.36,.36])for(const z of [-.3,.3])beam(buoy,[x,.22,z],[0,1.05,0],.035,metal);
  for(let i=0;i<3;i++){const ring=mesh(world,new THREE.TorusGeometry(.85+i*.36,.018,8,60),mat(0xb9e6f4,{transparent:true,opacity:.6}),[-2,.50,0]);ring.rotation.x=Math.PI/2;}
  cyl(buoy,.1,.9,[0,.7,0],metal);
  box(buoy,[.7,.08,.55],[0,1.19,0],navy);
  beam(world,[-2,.18,0],[-2,.6,0],.08,metal);
  const generator = cabinet(world,.25,-.65,C.blue);
  for(let i=0;i<6;i++)box(generator,[.04,.46,.48],[-.47-i*.065,.95,0],metal);
  // Rotor marker makes conversion visible without reporting a numerical output.
  const rotor = cyl(generator,.28,.08,[0,1.15,.46],gold); rotor.rotation.x=Math.PI/2;
  const mark=box(rotor,[.06,.13,.49],[0,0,0],navy); mark.rotation.y=.4;
  cabinet(world,1.65,.55);
  const tower = new THREE.Group();tower.position.set(3.1,0,-.7);world.add(tower);
  for(const z of [-.3,.3])for(const x of [-.3,.3])beam(tower,[x,.22,z],[x*.35,2.9,z*.35],.035,metal);
  for(const h of [1,1.75,2.5])beam(tower,[-.65,h,0],[.65,h,0],.035,metal);
  for(const z of [-.2,.2])beam(world,[2.85,2.5,z-.7],[3.65,2.65,z-.7],.015,navy);
  const ptoFlow=flow(world,[[-1.4,.68,0],[-.7,.3,0],[.25,.3,-.65]],C.gold);
  const generatorFlow=flow(world,[[.25,.3,-.3],[.25,.3,.55],[1.65,.3,.55]]);
  const gridFlow=flow(world,[[2.05,.3,.55],[3.1,.3,.55],[3.1,.3,-.7]]);
  const contact=box(world,[.32,.07,.12],[2.7,.4,.55],gold);
  return (time, delta, action, immediate, blend=Number(action)) => {
    for(let i=0;i<positions.count;i++) {
      const x=positions.getX(i),z=positions.getZ(i);
      positions.setY(i,.11*Math.sin(x*2.3-time*1.6)+.055*Math.sin(z*2.8+time));
    }
    positions.needsUpdate=true;waterGeometry.computeVertexNormals();
    buoy.position.y=.9+.15*Math.sin(time*1.6);buoy.rotation.z=.055*Math.sin(time*1.6+.4);
    rotor.rotation.y=-time*1.6;
    water.material.opacity=.79+.06*Math.sin(time*.7);
    ptoFlow(time);generatorFlow(time);gridFlow(time,1,!action);
    contact.rotation.z=-.7*blend;
  };
}

export function batteryWorld(world) {
  const shell=mat(0x293d4b,{metalness:.45}), metal=mat(0xc4cdd3,{metalness:.68,roughness:.28}), green=mat(0x1d765b), gold=mat(0xb97831,{metalness:.6,roughness:.27});
  const pack = new THREE.Group();pack.position.set(-.8,0,0);world.add(pack);
  box(pack,[4.2,.18,2.9],[0,.35,0],shell);
  box(pack,[4.2,.45,.1],[0,.64,-1.4],shell);
  for(const x of [-2.05,2.05])box(pack,[.1,.45,2.9],[x,.64,0],shell);
  const cells=new THREE.Group();pack.add(cells);
  const terminals=new THREE.Group();pack.add(terminals);
  for(let row=0;row<3;row++)for(let col=0;col<5;col++) {
    const x=-1.55+col*.77,z=-.88+row*.88;
    cyl(cells,.29,1.1,[x,1.03,z],green);
    cyl(cells,.29,.055,[x,.51,z],metal);
    cyl(cells,.27,.06,[x,1.57,z],metal);
    cyl(cells,.105,.045,[x,1.62,z],gold);
    box(terminals,[.65,.03,.13],[x,1.65,z],gold);
  }
  box(terminals,[1.25,.12,.5],[0,1.86,0],mat(C.blue));
  for(let i=0;i<5;i++)box(terminals,[.12,.045,.28],[-.48+i*.24,1.95,0],mat(C.navy));
  for(const x of [-1.95,1.95])for(const z of [-1.25,1.25])cyl(pack,.08,.13,[x,.48,z],metal);
  for(let i=0;i<7;i++)box(pack,[3.9,.05,.055],[0,.49,-1.24+i*.39],metal);
  for(const x of [-1.75,1.75])cyl(pack,.065,1.35,[x,1.16,1.1],metal);
  cabinet(world,2.7,-.2,C.blue);
  const wireFlow=flow(world,[[1.25,.68,.75],[1.9,.4,.75],[2.7,.4,.75],[2.7,.7,.25]],C.gold);
  const arrow=mesh(world,new THREE.ConeGeometry(.14,.4,8),mat(C.gold),[1.85,.6,.75]);
  const lid=new THREE.Group();pack.add(lid);
  box(lid,[4.2,.12,2.9],[0,2.1,0],new THREE.MeshStandardMaterial({color:C.metal,transparent:true,opacity:.24,depthWrite:false,roughness:.4}));
  let phase=0;
  return (time,delta,action,immediate,blend=Number(action),exploded=0) => {
    phase+=delta*(1-2*blend);wireFlow(phase,1);
    arrow.rotation.z=THREE.MathUtils.lerp(-Math.PI/2,Math.PI/2,blend);
    lid.position.y=1.12*exploded;lid.position.z=-.83*exploded;terminals.position.y=.49*exploded;cells.position.y=.13*exploded;
  };
}

export function driveWorld(world) {
  const navy=mat(0x29404e,{metalness:.45}),metal=mat(0xb9c4cc,{metalness:.72,roughness:.3}),copper=mat(0xb9652e,{metalness:.54,roughness:.27}),blue=mat(C.blue),dark=mat(0x1c2d38);
  const motor=new THREE.Group();motor.position.set(.1,1.52,0);world.add(motor);
  const housing=new THREE.Group(), stator=new THREE.Group(), rotor=new THREE.Group(), endbell=new THREE.Group();
  motor.add(housing,stator,rotor,endbell);
  const axisCylinder=(p,r,h,pos,m)=>{const item=cyl(p,r,h,pos,m);item.rotation.z=Math.PI/2;return item;};
  const axialRing=(p,r,t,pos,m)=>{const ring=mesh(p,new THREE.TorusGeometry(r,t,12,64),m,pos);ring.rotation.y=Math.PI/2;return ring;};
  // Open-sector finned housing: a conceptual machine, not the geometry of a manufactured motor.
  const shell=new THREE.CylinderGeometry(1.06,1.06,1.9,64,1,true,Math.PI*.38,Math.PI*1.5);shell.rotateZ(Math.PI/2);
  mesh(housing,shell,new THREE.MeshStandardMaterial({color:0x546c7a,metalness:.35,roughness:.38,side:THREE.DoubleSide}));
  for(const x of [-.95,.95])axialRing(housing,1.04,.075,[x,0,0],metal);
  for(let i=0;i<15;i++){const a=Math.PI*.4+i*Math.PI*1.45/14;const fin=box(housing,[1.65,.12,.055],[0,1.09*Math.cos(a),1.09*Math.sin(a)],navy);fin.rotation.x=a;}
  for(const x of [-.68,.68])box(world,[.6,.42,1.25],[x+.1,.43,0],navy);
  for(let i=0;i<12;i++) {const a=i*Math.PI/6;const coil=axisCylinder(stator,.12,1.58,[0,.81*Math.cos(a),.81*Math.sin(a)],copper);const tooth=box(stator,[1.58,.19,.16],[0,.69*Math.cos(a),.69*Math.sin(a)],metal);tooth.rotation.x=a;}
  for(const x of [-.82,.82]){axialRing(stator,.84,.10,[x,0,0],copper);axialRing(stator,.97,.045,[x,0,0],metal);}
  axisCylinder(rotor,.48,1.52,[0,0,0],metal);
  axisCylinder(rotor,.12,3.28,[.1,0,0],metal);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;const bar=box(rotor,[1.43,.055,.09],[0,.48*Math.cos(a),.48*Math.sin(a)],i%2?dark:copper);bar.rotation.x=a;}
  for(const x of [-.76,.76])axialRing(rotor,.45,.05,[x,0,0],copper);
  axisCylinder(endbell,.99,.12,[1.06,0,0],navy);axisCylinder(endbell,.24,.15,[1.15,0,0],metal);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;axisCylinder(endbell,.055,.04,[1.15,.87*Math.cos(a),.87*Math.sin(a)],metal);}
  const marker=box(rotor,[.15,.10,.36],[1.63,.15,0],copper);
  cabinet(world,-2.95,-.65);
  const energy=flow(world,[[-2.95,.3,-.1],[-2.95,.3,1],[-.7,.3,1],[-.7,.9,.5]]);
  const switchA=box(world,[.28,.1,.28],[-2.3,.38,.5],mat(C.gold)),switchB=box(world,[.28,.1,.28],[-2.3,.38,1.1],blue);
  let angle=0;
  return (time,delta,action,immediate,blend=Number(action),exploded=0) => {
    angle+=delta*(1-2*blend)*2;rotor.rotation.x=angle;
    housing.position.x=-1.12*exploded;stator.position.x=-.15*exploded;
    rotor.position.x=1.15*exploded;endbell.position.x=.92*exploded;
    energy(time);switchA.material.color.set(action?C.blue:C.gold);switchB.material.color.set(action?C.gold:C.blue);marker.visible=true;
  };
}
