'use client';
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import {motion,useReducedMotion} from 'framer-motion';
import {scenes} from './univers/catalog.mjs';
const LiveScene=dynamic(()=>import('./univers/LiveScene'),{ssr:false,loading:()=> <p role="status">3D…</p>});

export function ProjectMotion({slug,lang}){
 const index=scenes.findIndex(s=>s.href==='/projects/'+slug);
 const [enabled,setEnabled]=useState(false),ref=useRef(null);
 useEffect(()=>{if(!ref.current||index<0)return;const observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting){setEnabled(true);observer.disconnect();}},{rootMargin:'180px'});observer.observe(ref.current);return()=>observer.disconnect();},[index]);
 if(index<0)return null;
 const fr=lang==='fr';
 return <section className="bd-engineering-demo" ref={ref}><h3>{fr?'Explorer le système en 3D':'Explore the system in 3D'}</h3>{enabled?<LiveScene index={index} lang={lang}/>:<button type="button" className="bd-control" onClick={()=>setEnabled(true)}>{fr?'Charger la vue 3D':'Load 3D view'}</button>}<p className="bd-caption">{scenes[index][lang].caption}</p></section>;
}
function Node({x,y,w=112,h=42,label,active=false}){
 return <g><rect x={x} y={y} width={w} height={h} rx="5" fill={active?'#e0eff8':'#ffffff'} stroke={active?'#24678f':'#819aaa'} strokeWidth={active?2:1}/><text x={x+w/2} y={y+h/2+4} fontSize="12" textAnchor="middle" fill="#17344a">{label}</text></g>;
}
function Flow({d,active,reduce,delay=0}){
 return <g><path d={d} fill="none" stroke="#b2c4d0" strokeWidth="2"/><motion.path d={d} fill="none" stroke={active?'#24678f':'#778e9e'} strokeWidth="3" strokeLinecap="round" initial={false} animate={{pathLength:active?1:.45,opacity:active?1:.45}} transition={{duration:reduce?0:.75,delay:reduce?0:delay}}/></g>;
}
function Metric({label,base,adaptive,unit,fr,normalized=false}){
 const reduce=useReducedMotion(),max=Math.max(base,adaptive);
 const fmt=v=>v.toLocaleString(fr?'fr-FR':'en-US',{maximumFractionDigits:3})+(unit?' '+unit:'');
 return <div className="bd-metric"><strong>{label}</strong><span>{fr?'Référence':'Baseline'}: {fmt(base)}</span><div className="bd-bar"><motion.span initial={{scaleX:0}} whileInView={{scaleX:base/max}} viewport={{once:true}} transition={{duration:reduce?0:.6}} style={{background:'#8499a7'}}/></div><span>{fr?'Stratégie étudiée':'Proposed strategy'}: {fmt(adaptive)}</span><div className="bd-bar"><motion.span initial={{scaleX:0}} whileInView={{scaleX:adaptive/max}} viewport={{once:true}} transition={{duration:reduce?0:.8}}/></div>{normalized&&<small>{fr?'Indice normalisé : référence = 100':'Normalized index: baseline = 100'}</small>}</div>;
}
export function ResearchMotion({kind,lang}){
 const fr=lang==='fr',juri=kind==='juri',reduce=useReducedMotion(),[active,setActive]=useState(false);
 return <section className="bd-engineering-demo" aria-label={fr?'Représentation scientifique':'Research visualization'}>
 <h3>{fr?'Architecture et résultats de l’étude':'Study architecture and results'}</h3>
 <div className="bd-demo-controls"><button type="button" className="bd-control" aria-pressed={!active} onClick={()=>setActive(false)}>{fr?'Architecture':'Architecture'}</button><button type="button" className="bd-control" aria-pressed={active} onClick={()=>setActive(true)}>{juri?(fr?'Soutien GFM–BESS':'GFM–BESS support'):(fr?'Coordination adaptative':'Adaptive coordination')}</button></div>
 <svg className="bd-diagram" viewBox="0 0 540 252" role="img" aria-label={juri?'Three-terminal VSC-HVDC system with DC-coupled battery storage':'Offshore wind VSC-HVDC with AC-coupled battery storage'}>
 {juri?<><Flow d="M120 45 H180 V112 H260" active={active} reduce={reduce}/><Flow d="M120 112 H260" active={active} reduce={reduce}/><Flow d="M120 179 H180 V112 H260" active={active} reduce={reduce}/><Flow d="M316 133 V177" active={active} reduce={reduce} delay={.1}/><Flow d="M372 112 H416" active={active} reduce={reduce}/><Node x={8} y={24} label="VSC 1"/><Node x={8} y={91} label="VSC 2"/><Node x={8} y={158} label="VSC 3"/><Node x={260} y={91} label="DC bus" active={active}/><Node x={260} y={177} label="DC BESS" active={active}/><Node x={416} y={91} label={fr?'Réseau AC':'AC grid'} active={active}/><text x="316" y="239" fontSize="11" textAnchor="middle" fill="#526270">VSM / GFM</text></>:<><Flow d="M128 82 H161" active={active} reduce={reduce}/><Flow d="M273 82 H313" active={active} reduce={reduce} delay={.08}/><Flow d="M425 82 H480 V142 H371" active={active} reduce={reduce} delay={.15}/><Flow d="M315 163 H208 V103" active={active} reduce={reduce}/><Node x={16} y={61} label={fr?'Éolien type 4':'Type-4 wind'} active={active}/><Node x={161} y={61} label="VSC-HVDC" active={active}/><Node x={313} y={61} label={fr?'Réseau AC':'AC grid'} active={active}/><Node x={315} y={142} label="AC BESS" active={active}/><Node x={95} y={183} w={180} label={fr?'Coordination adaptative':'Adaptive coordination'} active={active}/><path d="M185 183 V164 H315 M185 183 V124 H72 V103" fill="none" stroke="#819aaa" strokeDasharray="4 5"/></>}
 </svg>
 <p className="bd-caption">{fr?'Schéma fonctionnel simplifié basé sur le résumé public. Les mouvements représentent la coordination des ressources, pas des trajectoires physiques simulées.':'Simplified functional diagram based on the public abstract. Motion illustrates resource coordination, not simulated physical trajectories.'}</p>
 <div className="bd-metrics">{juri?<><Metric label={fr?'RoCoF · perte éolienne 400 MW':'RoCoF · 400 MW wind loss'} base={2.186} adaptive={1.244} unit="Hz/s" fr={fr}/><div className="bd-metric"><strong>+1.615–1.616 Hz</strong>{fr?'Amélioration du nadir, trois scénarios.':'Nadir improvement across three scenarios.'}<p>{fr?'BESS : 99 % de 200 MW en 0,117–0,166 s.':'BESS: 99% of 200 MW in 0.117–0.166 s.'}</p></div></>:<><Metric label={fr?'Perte moyenne':'Mean loss'} base={100} adaptive={89.6} unit="" fr={fr} normalized/><Metric label="CVaR 90%" base={100} adaptive={93.6} unit="" fr={fr} normalized/></>}</div>
 <p className="bd-caption">{juri?(fr?'Résultats numériques du résumé : RoCoF sur 200 ms, référence grid-following. Pas de courbe temporelle reconstruite.':'Numerical results from the abstract: 200 ms RoCoF, grid-following baseline. No reconstructed time series.'):(fr?'Résultats numériques du résumé : 120 scénarios, stratégie adaptative comparée aux gains fixes. Indices calculés à partir des réductions publiées de 10,4 % et 6,4 %.':'Numerical results from the abstract: 120 scenarios, adaptive strategy compared with fixed gains. Indices calculated from the reported 10.4% and 6.4% reductions.')}</p>
 </section>;
}
export function MenaraMotion({lang}){
 const fr=lang==='fr',reduce=useReducedMotion(),[step,setStep]=useState(0);
 const labels=fr?['Identification RFID','Séquence GRAFCET','Commande PLC/IHM','Changement de moule']:['RFID identification','GRAFCET sequence','PLC/HMI command','Mould change'];
 return <section id="quadra-motion" className="bd-engineering-demo"><h3>QUADRA 10 — AS/RS</h3>
 <svg className="bd-diagram" viewBox="0 0 460 170" role="img" aria-label={fr?'Concept de changement de moule':'Mould-change concept'}><rect x="12" y="20" width="104" height="128" rx="4" fill="#e3edf3" stroke="#819aaa"/>{[0,1,2].map(i=><rect key={i} x="22" y={32+i*37} width="84" height="24" rx="2" fill="#819aaa"/>)}<path d="M112 128H344" stroke="#819aaa" strokeWidth="5"/><rect x="342" y="20" width="100" height="125" rx="4" fill="#173954"/><rect x="356" y="42" width="72" height="84" fill="#fff"/><motion.rect x="120" y="100" width="57" height="23" fill="#24678f" rx="2" animate={{x:step===3?234:0}} transition={{duration:reduce?0:1,ease:[.22,1,.36,1]}}/><Node x={164} y={20} w={125} label="PLC / HMI" active={step===2}/><Flow d="M226 62V93H342" active={step>=2} reduce={reduce}/><text x="64" y="161" fontSize="11" textAnchor="middle">AS/RS</text><text x="392" y="161" fontSize="11" textAnchor="middle">QUADRA 10</text></svg>
 <div className="bd-demo-controls">{labels.map((label,i)=><button key={i} type="button" className="bd-control" aria-pressed={step===i} onClick={()=>setStep(i)}>{i+1}. {label}</button>)}</div>
 <p className="bd-caption">{fr?'Illustration du concept AS/RS et de ses fonctions documentées, pas le GRAFCET détaillé ni une validation sur presse.':'Illustration of the documented AS/RS concept and functions, not the detailed GRAFCET or validation on the press.'}</p></section>;
}
