'use client';

import {UIIcon} from "../UIIcon";
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { animate as motionAnimate, motion, useReducedMotion } from 'framer-motion';
import { waveWorld, batteryWorld, driveWorld, circuitFlowWorld } from './additional-scenes';
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js';
import { initialStarter, starterStep, starterOutputs } from './circuitflow-starter.mjs';

// These procedural scenes illustrate a principle, rather than live measurements.
const fallbackImages = ['/project-images/smartsense/assembly-open.webp', '/project-images/ufls-smartgrid.svg', '/project-images/railway-traction-25kv.svg', '/project-images/wave-energy-conversion.svg', '/project-images/digital-twin-liion-battery.svg', '/project-images/digital-twin-electric-drive.svg', '/project-images/circuitflow/cover.svg'];
const palette = { navy: 0x143954, blue: 0x297eb2, pale: 0xdcebf5, white: 0xf8fcff, metal: 0x829cb0, green: 0x257469, amber: 0xdc943b };

function material(color, options = {}) { return new THREE.MeshStandardMaterial({ color, roughness: .39, metalness: .19, ...options }); }
function box(group, size, position, mat) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh); return mesh;
}
function cylinder(group, radius, length, position, mat, radialSegments = 20) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, radialSegments), mat);
  mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; group.add(mesh); return mesh;
}
function beam(group, start, end, radius, mat) {
  const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
  const mesh = cylinder(group, radius, a.distanceTo(b), a.clone().add(b).multiplyScalar(.5).toArray(), mat, 8);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize()); return mesh;
}
function wire(group, points, mat, radius = .025) {
  const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 36, radius, 6, false), mat); group.add(mesh); return curve;
}
function pulses(group, curve, mat, count = 4, radius = .065) {
  const dots = Array.from({ length: count }, () => {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), mat); group.add(dot); return dot;
  });
  return (time, direction = 1, visible = true) => dots.forEach((dot, i) => {
    dot.visible = visible;
    const t = ((time * .16 * direction + i / count) % 1 + 1) % 1;
    dot.position.copy(curve.getPoint(t));
  });
}

const views=[
{en:['IR / ultrasonic sensing','Conditioning PCB','Signal path'],fr:['Capteurs IR / ultrasons','PCB de conditionnement','Trajet du signal'],positions:[[-1.2,.7,2],[0,.8,0],[1,1.1,-.6]],accent:'#22846f'},
{en:['Transmission','Protection relay','Outgoing feeders'],fr:['Transport','Relais de protection','Départs'],positions:[[-2.4,3.5,-.9],[.1,1.4,-.7],[1.9,1.3,1.65]],accent:'#2879a9'},
{en:['25 kV overhead line','Pantograph','Traction & recovery'],fr:['Caténaire 25 kV','Pantographe','Traction et récupération'],positions:[[-2,3.05,0],[-.3,3.04,0],[.6,.8,.65]],accent:'#2879a9'},
{en:['Wave capture','PMSG / conversion','Grid connection'],fr:['Captage de la houle','PMSG / conversion','Raccordement réseau'],positions:[[-2,1.5,0],[.25,1.4,-.65],[3.1,2.7,-.7]],accent:'#147c91'},
{en:['Battery cells','Busbar / pack','Power interface'],fr:['Cellules','Busbar / pack','Interface de puissance'],positions:[[-1.8,1.6,0],[.2,1.8,.2],[2.7,1.2,-.2]],accent:'#22846f'},
{en:['Power bridge','Stator & windings','Rotor & shaft'],fr:['Pont de puissance','Stator et bobinages','Rotor et arbre'],positions:[[-2.8,1.35,-.6],[.25,2.0,0],[2.5,1.45,0]],accent:'#b56e32'},
{en:['Q1 · power breaker','K1 · power contacts','F1 · thermal relay','M1 · three-phase motor','Q2 · control breaker','24 V DC supply','S0 · stop / F1 auxiliary','S1 · start / K1 holding','K1 · coil'],fr:['Q1 · disjoncteur puissance','K1 · contacts de puissance','F1 · relais thermique','M1 · moteur triphasé','Q2 · disjoncteur commande','Alimentation 24 V CC','S0 · arrêt / auxiliaire F1','S1 · marche / auto-maintien K1','K1 · bobine'],positions:[[-2.30,2.53,.26],[-2.30,1.86,.26],[-2.22,1.35,.26],[-2.22,.56,.26],[-1.26,2.81,.26],[-.62,2.27,.26],[2.13,2.49,.29],[2.33,1.59,.29],[2.13,1.09,.26]],accent:'#22846f'}];
function sensorWorld(world) {
  const shell = material(0x2b3640,{roughness:.38,metalness:.25}), pcb = material(0x175c43,{roughness:.55}), metal = material(0xadb8c0, { metalness: .72,roughness:.3 });
  const gold = material(0xc6a050), blue = material(palette.blue), chip = material(0x13222b);
  box(world, [3.8, .13, 2.6], [0, .25, 0], shell);
  box(world, [3.8, .85, .13], [0, .72, -1.24], shell);
  box(world, [.13, .85, 2.6], [-1.84, .72, 0], shell);
  box(world, [.13, .85, 2.6], [1.84, .72, 0], shell);
  box(world, [3.8, .85, .13], [0, .72, 1.24], shell);
  const board = new THREE.Group(); world.add(board);
  box(board, [3.35, .08, 2.12], [0, .47, 0], pcb);
  box(board, [.58, .12, .58], [0, .59, -.02], chip);
  for(let i=0;i<8;i++){const x=-1.36+(i%4)*.42,z=.25+Math.floor(i/4)*.36;box(board,[.24,.09,.13],[x,.57,z],i%2?chip:metal);for(const side of [-1,1])box(board,[.06,.025,.14],[x+side*.13,.53,z],gold);}
  for(let i=0;i<5;i++)box(board,[.015,.018,.55],[.6+i*.075,.52,-.15],gold);
  for(const x of [-1.25,1.25])for(const z of [-.8,.8]){cylinder(board,.075,.025,[x,.53,z],gold);cylinder(board,.034,.03,[x,.545,z],chip);}
  for(const x of [-1.4,1.4]){const transducer=cylinder(world,.23,.14,[x,.8,1.39],metal,32);transducer.rotation.x=Math.PI/2;const face=cylinder(world,.16,.15,[x,.8,1.46],chip,32);face.rotation.x=Math.PI/2;}
  for(const x of [-1.7,1.7])for(const z of [-1.1,1.1]){cylinder(world,.12,.9,[x,.72,z],metal,16);}
  for (let i = 0; i < 6; i++) {
    box(board, [.04, .04, .2], [-.23 + i * .09, .59, -.4], metal);
    box(board, [.04, .04, .2], [-.23 + i * .09, .59, .38], metal);
  }
  for (let i = 0; i < 4; i++) {
    const x = -1.24 + i * .8;
    const port = cylinder(world, .17, .5, [x, .67, 1.43], metal); port.rotation.x = Math.PI / 2;
    const cable = cylinder(world, .065, .7, [x, .67, 1.98], chip); cable.rotation.x = Math.PI / 2;
    box(board, [.3, .18, .37], [x, .61, -.7], metal);
    wire(board, [[x, .53, -.3], [x, .53, .05], [.4, .53, .6]], gold, .012);
  }
  for (const x of [-1.55, 1.55]) for (const z of [-.94, .94]) cylinder(world, .07, .35, [x, .58, z], gold);
  for(let j=0;j<12;j++){const x=-1.42+j*.245;box(board,[.12,.055,.075],[x,.57,-.91],chip);for(const z of [-.97,-.85])box(board,[.065,.025,.035],[x,.53,z],gold);}for(const x of [-.57,.89]){cylinder(board,.115,.25,[x,.655,.54],metal,32);cylinder(board,.097,.012,[x,.788,.54],chip,32);}for(let j=0;j<10;j++){const x=-.85+j*.16;wire(board,[[x,.53,-.42],[x,.53,-.3],[x+.045,.53,-.22]],gold,.009);}
  const coil = new THREE.Mesh(new THREE.TorusGeometry(.43, .055, 8, 32), gold); coil.rotation.x = Math.PI / 2; coil.position.set(-.82, .65, -.03); board.add(coil);
  const lid = new THREE.Group(); world.add(lid);
  box(lid, [3.8, .16, 2.6], [0, 0, 0], shell);
  for(let i=0;i<9;i++)box(lid,[.075,.065,.48],[-1.48+i*.16,.11,.68],metal);
  for(const x of [-1.65,1.65])for(const z of [-1.1,1.1])cylinder(lid,.085,.035,[x,.11,z],metal);
  box(lid, [1.5, .04, .65], [0, .1, 0], chip);
  box(lid, [1.24, .02, .42], [0, .13, 0], material(0x96cadb, { emissive: 0x164358, emissiveIntensity: .25 }));
  const ringMat = new THREE.MeshBasicMaterial({ color: palette.blue, transparent: true, opacity: .5, depthWrite: false });
  const rings = Array.from({ length: 3 }, () => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.25, .018, 6, 48), ringMat.clone());
    ring.position.set(-1.2, .67, 2); world.add(ring); return ring;
  });
  const signal = wire(world, [[-1.2, .7, 1.5], [-1.2, 1, .2], [0, .8, 0], [1, 1.1, -.6]], material(0x70b7d8), .015);
  const updatePulses = pulses(world, signal, material(0x91d5f5, { emissive: 0x2e7b9d, emissiveIntensity: .8 }), 3, .05);
  let opening = 0;
  return (time, delta, action, immediate, blend = Number(action)) => {
    opening = blend;
    board.position.y = .55 * opening;
    lid.position.set(0, 1.24 + opening * 2.1, -opening * .75);
    lid.rotation.z = opening * -.12;
    rings.forEach((ring, index) => {
      const phase = (time * .45 + index / 3) % 1;
      ring.scale.setScalar(1 + phase * 3.5); ring.position.z = 2 + phase * 1.5; ring.material.opacity = (1 - phase) * .55;
    });
    updatePulses(time, 1, action);
  };
}

function gridWorld(world) {
  const metal = material(palette.metal, { metalness: .65 }), navy = material(palette.navy), pale = material(palette.pale), blue = material(palette.blue);
  const tower = new THREE.Group(); tower.position.set(-2.4, .2, -.9); world.add(tower);
  const top = 3.9;
  for (const x of [-1, 1]) for (const z of [-1, 1]) beam(tower, [x * .5, 0, z * .5], [x * .15, top, z * .15], .045, metal);
  for (let n = 0; n < 4; n++) {
    const y = n * .85, w = .5 - n * .075, w2 = w - .075;
    for (const z of [-1, 1]) { beam(tower, [-w, y, z * w], [w2, y + .85, z * w2], .025, metal); beam(tower, [w, y, z * w], [-w2, y + .85, z * w2], .025, metal); }
  }
  for (const y of [2.5, 3.3]) beam(tower, [-1, y, 0], [1, y, 0], .05, metal);
  for (const z of [-.3, .3]) wire(world, [[-2.4, 3.5, z - .9], [-1.1, 2.8, z - .9], [.2, 3.1, z - .9]], material(0x5f7a90), .018);
  box(world, [1, 1.6, 1], [.1, 1, -.7], navy);
  for(let i=0;i<3;i++){const x=-.22+i*.32;for(let k=0;k<5;k++)cylinder(world,.105,.055,[x,1.88+k*.1,-.7],pale,16);cylinder(world,.035,.55,[x,2.08,-.7],metal,10);}
  for(let k=0;k<7;k++)box(world,[.035,1.02,.68],[.62+k*.06,.96,-.7],metal);
  box(world,[1.52,.14,1.3],[.1,.24,-.7],metal);
  for(const x of [-3.25,3.25])for(const z of [-2.45,2.45]){cylinder(world,.045,.68,[x,.55,z],metal,8);}
  for(const z of [-2.45,2.45])for(const y of [.52,.77])beam(world,[-3.25,y,z],[3.25,y,z],.018,metal);
  box(world, [.76, .51, .04], [.1, 1.36, -.18], material(0x92c9de, { emissive: 0x24516a, emissiveIntensity: .4 }));
  for (let i = 0; i < 3; i++) box(world, [.64, .035, .06], [.1, .73 + i * .12, -.17], metal);
  for(const z of [-.55,-.9,-1.25]){for(let j=0;j<4;j++)cylinder(world,.065,.045,[-1.2,1.9-j*.105,z],pale,20);wire(world,[[-2.0,2.45,z],[-1.2,2.0,z],[.1,2.4,z]],metal,.013);} const states = [], flows = [];
  for (let i = 0; i < 3; i++) {
    const x = -1.7 + i * 1.9, z = 1.65;
    box(world, [.84, 1.05, .84], [x, .73, z], pale);
    box(world, [.95, .12, .95], [x, 1.32, z], metal);
    const lampMat = material(palette.blue, { emissive: palette.blue, emissiveIntensity: .45 });
    box(world, [.42, .29, .04], [x, .93, z + .44], lampMat);
    box(world, [.2, .36, .05], [x, .46, z + .44], navy);
    for(let k=0;k<4;k++)box(world,[.58,.035,.025],[x,.76+k*.06,z+.435],metal);
    for(const dx of [-.22,0,.22])cylinder(world,.05,.25,[x+dx,1.48,z],navy,12);
    const breaker = box(world, [.28, .06, .11], [x, .34, .83], blue);
    states.push({ lampMat, breaker });
    const path = wire(world, [[.1, .27, -.1], [.1, .27, .45], [x, .27, .75], [x, .27, 1.25]], material(0x87acc5), .025);
    flows.push(pulses(world, path, material(0x3993bf, { emissive: palette.blue, emissiveIntensity: .4 }), 3, .055));
  }
  let incidentTime = null;
  return (time, delta, action, immediate, blend = Number(action)) => {
    if (action && incidentTime === null) incidentTime = time;
    if (!action) incidentTime = null;
    states.forEach(({ lampMat, breaker }, i) => {
      const stage = i === 0 ? 0 : THREE.MathUtils.smoothstep(blend, (i-1)*.36, (i-1)*.36+.55);
      const disconnected = stage > .55;
      lampMat.color.set(disconnected ? palette.amber : palette.blue);
      lampMat.emissive.set(disconnected ? 0x6b3e0e : palette.blue);
      breaker.rotation.z = -.7 * stage;
      flows[i](time, 1, !disconnected);
    });
  };
}

function trainWorld(world) {
  const navy = material(palette.navy), metal = material(palette.metal, { metalness: .7 }), white = material(palette.white), blue = material(palette.blue);
  const ties = [];
  for (let i = 0; i < 17; i++) ties.push(box(world, [.1, .08, 1.8], [-3.6 + i * .45, .25, 0], material(0xabc0d0)));
  for (const z of [-.65, .65]) box(world, [8, .08, .08], [0, .33, z], metal);
  // Contact wire stays straight; the messenger sags between the two supports.
  const contactY = 3.05;
  const messengerY = x => 3.75 - .35 * (1 - (x / 3.6) ** 2);
  for (const x of [-3.6, 3.6]) {
    beam(world, [x, .2, -1.65], [x, 4, -1.65], .065, metal);
    beam(world, [x, 3.75, -1.65], [x, 3.75, .15], .045, metal);
    beam(world, [x, 3.1, -1.65], [x, 3.75, -.2], .035, metal);
    // Insulators and a steady arm support the contact wire from the side.
    cylinder(world, .075, .22, [x, 3.64, 0], material(0x586956));
    beam(world, [x, 3.1, -1.35], [x, contactY, 0], .022, metal);
  }
  wire(world, [[-4, contactY, 0], [0, contactY, 0], [4, contactY, 0]], navy, .018);
  wire(world, Array.from({length:17}, (_,i) => {const x=-3.6+i*.45;return [x,messengerY(x),0];}), metal, .018);
  for (const x of [-3, -2, -1, 0, 1, 2, 3]) beam(world, [x, contactY, 0], [x, messengerY(x), 0], .012, metal);
  const train = new THREE.Group(); world.add(train);
  const body=box(train,[4.4,.95,1.28],[0,1.15,0],white);
  const cutaway=new THREE.Group();train.add(cutaway);
  const equipment=[[-1.28,.99,0],[-.18,.99,0],[.94,.99,0]];
  equipment.forEach((p,i)=>{box(cutaway,[.67,.42,.83],p,i===0?metal:blue);for(let k=0;k<5;k++)box(cutaway,[.07,.05,.72],[p[0]-.25+k*.125,1.23,0],navy);});
  for(const x of [-1.45,1.35]){const axle=cylinder(train,.09,1.5,[x,.57,0],metal);axle.rotation.x=Math.PI/2;box(train,[.72,.22,.8],[x,.76,0],navy);}
  const sidePanels=[];
  box(train, [4.3, .14, 1.33], [0, .88, 0], blue);
  box(train, [3.6, .18, 1.12], [-.2, 1.72, 0], metal);
  const nose = box(train, [.68, .78, 1.2], [2.22, 1.08, 0], white); nose.rotation.z = -.24;
  box(train, [.05, .39, .97], [2.52, 1.25, 0], navy).rotation.z = -.24;
  for (let i = 0; i < 6; i++) for (const z of [-.655, .655]) sidePanels.push(box(train, [.4, .38, .025], [-1.67 + i * .57, 1.34, z], navy));
  for(const z of [-.66,.66]){box(train,[.08,.62,.025],[-.98,1.19,z],metal);box(train,[.08,.62,.025],[1.31,1.19,z],metal);for(let j=0;j<8;j++)box(train,[.19,.025,.03],[-1.72+j*.22,.99,z],navy);}
  const wheels = [];
  for (const x of [-1.45, 1.35]) for (const z of [-.66, .66]) {
    const wheel = cylinder(train, .25, .13, [x, .57, z], navy); wheel.rotation.x = Math.PI / 2;
    const marker = box(wheel, [.07, .14, .32], [0, .03, 0], metal); marker.rotation.y = .3; wheels.push(wheel);
  }
  // Single-arm articulated pantograph, with the contact strip exactly under the wire.
  box(train, [.75, .08, .65], [-.3, 1.85, 0], navy);
  for (const z of [-.17, .17]) {
    beam(train, [-.55, 1.9, z], [.35, 2.43, z], .035, navy);
    beam(train, [.35, 2.43, z], [-.3, 2.99, z], .028, navy);
  }
  beam(train, [.35, 2.43, -.22], [.35, 2.43, .22], .045, metal);
  box(train, [.16, .07, .85], [-.3, 3.015, 0], metal);
  box(train, [.10, .025, .72], [-.3, 3.0375, 0], navy);
  box(world, [.8, 1.1, .8], [-2.6, .78, 2.1], material(palette.pale));
  box(world, [.5, .25, .04], [-2.6, 1.01, 2.52], blue);
  const route = wire(world, [[-2.6, .28, 1.7], [-2.6, .28, 1.1], [.6, .28, 1.1], [.6, .28, .65]], material(0x97b8ce), .025);
  const moving = pulses(world, route, material(0x3a9cc6, { emissive: palette.blue, emissiveIntensity: .6 }), 6, .065);
  let distance = 0, wheelAngle = 0, flowPhase=0;
  return (time, delta, action, immediate, blend=Number(action),exploded=0) => {
    body.position.y=1.15+exploded*1.45; sidePanels.forEach(p=>p.position.y=1.34+exploded*1.45);cutaway.visible=exploded>.1;
    distance += delta * THREE.MathUtils.lerp(.9,.3,blend);
    wheelAngle -= delta * THREE.MathUtils.lerp(2.3,.9,blend);
    flowPhase += delta * (1-2*blend);
    wheels.forEach(wheel => { wheel.rotation.y = wheelAngle; });
    ties.forEach((tie, i) => { tie.position.x = -3.8 + ((i * .45 - distance) % 7.65 + 7.65) % 7.65; });
    moving(flowPhase, 1);
  };
}

export default function LiveScene({ index = 0, lang = 'en', onReady }) {
  const mount = useRef(null), runtime = useRef(null), configuration = useRef({ paused: false, action: false });
  const [paused, setPaused] = useState(false), [action, setAction] = useState(index===0), [exploded,setExploded]=useState(false), [failed, setFailed] = useState(false),[annotated,setAnnotated]=useState(true);
  const labelRefs=useRef([]), reduce=useReducedMotion(), view=views[index];
  const fr = lang === 'fr';
  const [starter,setStarter]=useState(initialStarter);
  const starterState=starterOutputs(starter);
  const circuitStatus=fr ? `Q1 ${starter.q1?'fermé':'ouvert'} · Q2 ${starter.q2?'fermé':'ouvert'} · F1 ${starter.trip?'déclenché':'armé'} · K1 ${starter.k1?'alimenté':'au repos'} · M1 ${starterState.motor?'en rotation (logique)':'arrêté'}` : `Q1 ${starter.q1?'closed':'open'} · Q2 ${starter.q2?'closed':'open'} · F1 ${starter.trip?'tripped':'reset'} · K1 ${starter.k1?'energized':'off'} · M1 ${starterState.motor?'running (logic)':'stopped'}`;
  configuration.current = { paused, action:index===6?starterState.motor:action, exploded, starter };

  useEffect(() => {
    const host = mount.current;
    if (!host || failed) return;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
    catch {
      try { renderer = new SVGRenderer(); renderer.setQuality('low'); }
      catch { setFailed(true); return; }
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) { configuration.current.paused = true; setPaused(true); }
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 60);
    const world = new THREE.Group(); scene.add(world);
    const floor = box(world, [9.4, .12, 6.8], [0, .09, .1], material(0xf4f6f8,{roughness:.72})); floor.castShadow = false;
    const stage=new THREE.GridHelper(9.1,18,0x9db4c2,0xc9d7df);stage.position.y=.161;stage.material.transparent=true;stage.material.opacity=.10;world.add(stage);
    const edges=new THREE.LineSegments(new THREE.EdgesGeometry(floor.geometry),new THREE.LineBasicMaterial({color:0xc4d0d8}));edges.position.copy(floor.position);world.add(edges);
    const anchors=view.positions.map(p=>new THREE.Vector3(...p));
    renderer.setPixelRatio?.(Math.min(window.devicePixelRatio || 1, 1.5));
    if (renderer.shadowMap) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    if(renderer.isWebGLRenderer){renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.03;}
    renderer.setClearColor(0xffffff, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true'); renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.display = 'block'; renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%';
    host.appendChild(renderer.domElement);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb0bf, 1.45));
    const fill=new THREE.DirectionalLight(0xe6eef8,1.2);fill.position.set(-6,4,-5);scene.add(fill);
    scene.add(new THREE.AmbientLight(0xffffff, .18));
    const light = new THREE.DirectionalLight(0xffffff, 3.6); light.position.set(4, 9, 6); light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048); light.shadow.camera.left = -7; light.shadow.camera.right = 7; light.shadow.camera.top = 7; light.shadow.camera.bottom = -7; light.shadow.normalBias = .04; if (renderer.domElement.tagName.toLowerCase() === 'svg') light.intensity = .65; scene.add(light);const rim=new THREE.DirectionalLight(0xffffff,1.7);rim.position.set(-4,5,6);scene.add(rim);
    const animate = [sensorWorld, gridWorld, trainWorld, waveWorld, batteryWorld, driveWorld, circuitFlowWorld][index](world);
    let yaw = .80, elevation = .62, elapsed = 0, last = 0, frame = 0, visible = false, disposed = false;
    const target = new THREE.Vector3(0, index === 0 ? 1.35 : 1.45, 0);
    let blend=Number(configuration.current.action), desired=blend, zoom=1, cameraJob=null, actionJob=null, explodedBlend=Number(configuration.current.exploded), explodedTarget=explodedBlend, explodeJob=null;
    const stopJobs=()=>{cameraJob?.stop();actionJob?.stop();explodeJob?.stop();cameraJob=null;actionJob=null;explodeJob=null;};
    function updateCamera() {
      const radius = (camera.aspect < .9 ? 16 : camera.aspect < 1.1 ? 14.4 : 11.9) / zoom;
      target.y=(index===0?1.35:1.45)+(index===0?.3*blend:0);
      camera.position.set(Math.sin(yaw) * Math.cos(elevation) * radius, Math.sin(elevation) * radius + target.y, Math.cos(yaw) * Math.cos(elevation) * radius);
      camera.lookAt(target);
    }
    function paint(delta = 0, immediate = false) { animate(elapsed, delta, configuration.current.action, immediate, blend, explodedBlend, configuration.current.starter); updateCamera(); renderer.render(scene, camera); anchors.forEach((anchor,i)=>{const el=labelRefs.current[i];if(!el)return;const p=anchor.clone().project(camera);el.style.left=(((p.x+1)/2)*100)+'%';el.style.top=(((1-p.y)/2)*100)+'%';el.style.visibility=(p.z<1&&p.z>-1&&Math.abs(p.x)<.94&&Math.abs(p.y)<.94)?'visible':'hidden';}); }
    function shouldRun() { return !disposed && visible && !document.hidden && !configuration.current.paused; }
    function tick(now) {
      frame = 0;
      if (!shouldRun()) return;
      const delta = Math.min((now - (last || now)) / 1000, .05); last = now; elapsed += delta;
      if(!drag&&!cameraJob&&index!==6)yaw+=delta*.065;
      paint(delta);
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      if (disposed) return;
      if (frame) cancelAnimationFrame(frame); frame = 0; last = 0;
      const next=Number(configuration.current.action);
      if(next!==desired || (configuration.current.paused && blend!==next)){
        desired=next;actionJob?.stop();
        if(preference.matches||configuration.current.paused||!visible){blend=next;}
        else {actionJob=motionAnimate(blend,next,{duration:index===1?1.55:1.0,ease:[.22,1,.36,1],onUpdate:v=>{if(!disposed){blend=v;}}});}
      }
      const nextExploded=Number(configuration.current.exploded);
      if(nextExploded!==explodedTarget || (configuration.current.paused&&explodedBlend!==nextExploded)){
        explodedTarget=nextExploded;explodeJob?.stop();
        if(preference.matches||configuration.current.paused||!visible){explodedBlend=nextExploded;}
        else {explodeJob=motionAnimate(explodedBlend,nextExploded,{duration:.95,ease:[.22,1,.36,1],onUpdate:v=>{if(!disposed)explodedBlend=v;}});}
      }
      paint(0, configuration.current.paused);
      if (shouldRun()) frame = requestAnimationFrame(tick);
    }
    const size = new ResizeObserver(() => {
      const width = host.clientWidth, height = host.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); sync();
    }); size.observe(host);
    const observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? false; sync(); }, { threshold: .03 }); observer.observe(host);
    let drag = null;
    const onDown = event => { if (event.button !== 0) return; cameraJob?.stop(); drag = { x: event.clientX, y: event.clientY }; renderer.domElement.setPointerCapture(event.pointerId); };
    const onMove = event => {
      if (!drag) return;
      yaw -= (event.clientX - drag.x) * .007;
      elevation = THREE.MathUtils.clamp(elevation + (event.clientY - drag.y) * .005, .2, 1.15);
      drag = { x: event.clientX, y: event.clientY }; paint(0, configuration.current.paused);
    };
    const onUp = () => { drag = null; };
    const onLost = event => { event.preventDefault(); setFailed(true); if (frame) cancelAnimationFrame(frame); frame = 0; };
    const onPreference = () => { if (preference.matches) { configuration.current.paused = true; setPaused(true); sync(); } };
    renderer.domElement.addEventListener('pointerdown', onDown); renderer.domElement.addEventListener('pointermove', onMove); renderer.domElement.addEventListener('pointerup', onUp); renderer.domElement.addEventListener('pointercancel', onUp); renderer.domElement.addEventListener('lostpointercapture', onUp); renderer.domElement.addEventListener('webglcontextlost', onLost);
    document.addEventListener('visibilitychange', sync); preference.addEventListener('change', onPreference);
    function moveCamera(nextYaw,nextElevation,nextZoom){
      cameraJob?.stop();const from=[yaw,elevation,zoom];
      if(preference.matches){yaw=nextYaw;elevation=nextElevation;zoom=nextZoom;paint(0,true);return;}
      cameraJob=motionAnimate(0,1,{duration:.65,ease:[.22,1,.36,1],onUpdate:v=>{if(disposed)return;yaw=THREE.MathUtils.lerp(from[0],nextYaw,v);elevation=THREE.MathUtils.lerp(from[1],nextElevation,v);zoom=THREE.MathUtils.lerp(from[2],nextZoom,v);if(!shouldRun())paint(0,configuration.current.paused);}});
    }
    runtime.current = { sync, reset() { moveCamera(.68,.53,1); }, rotate(direction) { moveCamera(yaw+direction*.42,elevation,zoom); }, inspect(){moveCamera(yaw,.44,zoom>1.1?1:1.32);} };
    sync();
    onReady?.();
    return () => {
      disposed = true; stopJobs(); cancelAnimationFrame(frame); observer.disconnect(); size.disconnect(); document.removeEventListener('visibilitychange', sync); preference.removeEventListener('change', onPreference);
      const canvas = renderer.domElement;
      canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp); canvas.removeEventListener('lostpointercapture', onUp); canvas.removeEventListener('webglcontextlost', onLost);
      const geometries = new Set(), materials = new Set();
      scene.traverse(object => { if (object.geometry) geometries.add(object.geometry); if (object.material) (Array.isArray(object.material) ? object.material : [object.material]).forEach(item => materials.add(item)); });
      geometries.forEach(item => item.dispose()); materials.forEach(item => item.dispose()); renderer.dispose?.(); renderer.forceContextLoss?.(); canvas.remove(); runtime.current = null;
    };
  }, [index, failed]);

  useEffect(() => { runtime.current?.sync(); }, [paused, action, exploded, starter]);
  const labels = fr ? ['Ouvrir le boîtier', 'Déclencher un incident', 'Passer en freinage', 'Couper l’injection réseau', 'Passer en charge', 'Inverser la rotation', 'Mettre en marche'] : ['Open the enclosure', 'Trigger an incident', 'Switch to braking', 'Disconnect grid injection', 'Switch to charging', 'Reverse rotation', 'Start motor'];
  const activeLabels = fr ? ['Fermer le boîtier', 'Restaurer les départs', 'Reprendre la traction', 'Rétablir l’injection réseau', 'Passer en décharge', 'Rétablir la rotation', 'Arrêter le moteur'] : ['Close the enclosure', 'Restore the feeders', 'Resume traction', 'Reconnect grid injection', 'Switch to discharging', 'Restore rotation', 'Stop motor'];
  const states = fr ? [action ? 'Boîtier ouvert · chaîne de mesure visible' : 'Boîtier fermé · scan du capteur', action ? 'Incident illustratif · délestage par étapes' : 'Réseau alimenté · départs disponibles', action ? 'Freinage · retour d’énergie illustratif' : 'Traction · énergie vers le train', action ? 'Houle active · injection réseau coupée' : 'Houle active · conversion et injection réseau', action ? 'Charge · énergie vers les cellules' : 'Décharge · énergie vers la charge', action ? 'Commande inversée · rotation inverse' : 'Commande directe · rotation du rotor', action ? 'Contacteur fermé · rotation illustrative' : 'Contacteur ouvert · moteur arrêté'] : [action ? 'Enclosure open · measurement chain exposed' : 'Enclosure closed · sensor scan', action ? 'Illustrative incident · staged shedding' : 'Grid supplied · feeders available', action ? 'Braking · illustrative energy return' : 'Traction · energy to the train', action ? 'Waves active · grid injection disconnected' : 'Waves active · conversion and grid injection', action ? 'Charging · energy into cells' : 'Discharging · energy to load', action ? 'Reversed control · reverse rotation' : 'Forward control · rotor rotation', action ? 'Contactor closed · illustrative rotation' : 'Contactor open · motor stopped'];
  if(index===6)states[index]=circuitStatus;
  return <div className="u-live-scene">
    {failed ? <div className="u-live-fallback"><img src={fallbackImages[index]} alt={fr ? 'Illustration du projet' : 'Project illustration'}/><p role="status">{fr ? 'La vue 3D est indisponible sur cet appareil. L’illustration et l’étude restent accessibles.' : 'The 3D view is unavailable on this device. The illustration and case study remain available.'}</p></div> : <>
      <div className="bd-viewport" style={{"--scene-accent":view.accent}}><div className="bd-viewport-header"><span>BD / 0{index+1}</span><span>{fr?"VUE TECHNIQUE":"ENGINEERING VIEW"}</span><span>3D · {fr?"PRINCIPE":"CONCEPT"}</span></div><div className="bd-canvas-wrap"><div className="u-live-canvas" ref={mount} role="img" aria-label={fr ? `Vue 3D conceptuelle interactive. ${states[index]}.` : `Interactive conceptual 3D view. ${states[index]}.`}/><div className="bd-anchors" aria-hidden="true" style={{opacity:annotated?1:0}}>{view[lang].map((label,i)=><span className="bd-anchor" key={i} ref={el=>{labelRefs.current[i]=el}}><b>{String(i+1).padStart(2,"0")}</b></span>)}</div></div><div className="bd-component-key">{view[lang].map((label,i)=><div key={label}><span>0{i+1}</span>{label}</div>)}</div></div>
      <div className="u-live-controls">{index===6?<><button type="button" onClick={()=>setStarter(s=>starterStep(s,'start'))} disabled={!starterState.commandReady||starter.k1}>S1 · {fr?'Marche':'Start'}</button><button type="button" onClick={()=>setStarter(s=>starterStep(s,'stop'))}>S0 · {fr?'Arrêt':'Stop'}</button><button type="button" aria-pressed={starter.q1} onClick={()=>setStarter(s=>starterStep(s,'q1'))}>Q1 · {starter.q1?(fr?'Ouvrir':'Open'):(fr?'Fermer':'Close')}</button><button type="button" aria-pressed={starter.q2} onClick={()=>setStarter(s=>starterStep(s,'q2'))}>Q2 · {starter.q2?(fr?'Ouvrir':'Open'):(fr?'Fermer':'Close')}</button><button type="button" aria-pressed={starter.trip} onClick={()=>setStarter(s=>starterStep(s,'f1'))}>F1 · {starter.trip?(fr?'Réarmer':'Reset'):(fr?'Déclencher':'Trip')}</button><button type="button" onClick={()=>setStarter(s=>starterStep(s,'reset'))}>{fr?'État initial':'Initial state'}</button></>:<button type="button" onClick={() => setAction(value => !value)} aria-pressed={action}>{action ? activeLabels[index] : labels[index]}</button>}<button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? fr ? 'Reprendre' : 'Play' : fr ? 'Pause' : 'Pause'}</button><button type="button" onClick={() => runtime.current?.rotate(-1)} aria-label={fr ? 'Tourner la vue vers la gauche' : 'Rotate the view left'}><UIIcon name="rotateLeft"/></button><button type="button" onClick={() => runtime.current?.rotate(1)} aria-label={fr ? 'Tourner la vue vers la droite' : 'Rotate the view right'}><UIIcon name="rotateRight"/></button>{(index===2||index===4||index===5)&&<button type="button" onClick={()=>setExploded(v=>!v)} aria-pressed={exploded}>{exploded?(fr?"Refermer":"Assemble"):(fr?"Vue éclatée":"Exploded view")}</button>}<button type="button" onClick={()=>setAnnotated(v=>!v)} aria-pressed={annotated}>{fr?"Repères":"Labels"}</button><button type="button" onClick={() => runtime.current?.inspect()}>{fr ? "Zoom / vue d’ensemble" : "Zoom / overview"}</button><button type="button" onClick={() => runtime.current?.reset()}>{fr ? 'Réinitialiser la vue' : 'Reset view'}</button></div>
      {index===6&&<p className="u-live-status">{fr?'Folios 03.1–03.2 · couleurs de disponibilité logique, pas de mesure. Q1 ne coupe pas la bobine : refermer Q1 peut remettre M1 en marche si K1 reste alimenté. Modèle dédié, pas une procédure de câblage.':'Sheets 03.1–03.2 · colours indicate logical availability, not measurements. Q1 does not interrupt the coil: closing Q1 can restart M1 if K1 remains energized. Dedicated model, not wiring instructions.'}</p>}<motion.p className="u-live-status" aria-live="polite" key={states[index]} initial={{opacity:reduce?1:.4}} animate={{opacity:1}} transition={{duration:reduce?0:.35}}>{states[index]} · {fr ? 'Faire glisser pour tourner' : 'Drag to rotate'}</motion.p>
    </>}
  </div>;
}
