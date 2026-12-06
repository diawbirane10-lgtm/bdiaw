import test from 'node:test';
import assert from 'node:assert/strict';
import { projects } from '../app/portfolio-data.js';
import { scenes, sceneForProject } from '../app/univers/catalog.mjs';

test('every featured project has a unique interactive chapter and case-study link', () => {
  assert.equal(scenes.length, projects.length);
  assert.equal(new Set(scenes.map(scene => scene.id)).size, scenes.length);
  for (const project of projects) {
    const scene = sceneForProject(project.slug);
    assert.ok(scene, `Missing 3D chapter for ${project.slug}`);
    for (const language of ['fr', 'en']) {
      for (const field of ['verb','title','text','caption','status']) assert.ok(scene[language][field]);
    }
  }
});

import {initialStarter, starterStep, starterOutputs} from '../app/univers/circuitflow-starter.mjs';
test('CircuitFlow: independent power and control branches, holding and trips',()=>{
  let s=initialStarter;const step=e=>{s=starterStep(s,e);return starterOutputs(s)};
  assert.equal(step('start').motor,true);
  assert.deepEqual(step('q1'),{supply24:true,commandReady:true,coil:true,motor:false});
  assert.equal(step('q1').motor,true);
  assert.equal(step('q2').coil,false);assert.equal(step('q2').motor,false);
  assert.equal(step('start').motor,true);
  assert.equal(step('f1').coil,false);assert.equal(step('start').motor,false);
  assert.equal(step('f1').motor,false);assert.equal(step('start').motor,true);
  assert.equal(step('stop').motor,false);
});
test('CircuitFlow: exhaustive reachable-state invariants',()=>{
  const key=s=>JSON.stringify(s);
  const seen=new Set([key(initialStarter)]), queue=[initialStarter];let checked=0;
  for(let i=0;i<queue.length;i++)for(const e of ['start','stop','q1','q2','f1']){
    const s=starterStep(queue[i],e);const o=starterOutputs(s);
    assert.ok(!s.k1||(s.q2&&!s.trip));assert.equal(o.motor,s.q1&&s.k1);
    checked++;if(!seen.has(key(s))){seen.add(key(s));queue.push(s);}
  }
  assert.equal(seen.size,10);assert.equal(checked,50);
});
