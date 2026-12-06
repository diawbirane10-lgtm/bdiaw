'use client';
import {useEffect,useRef} from 'react';
import {animate} from 'framer-motion';
export default function Splash(){
 const overlay=useRef(null);
 useEffect(()=>{
  const el=overlay.current;
  if(!el||document.documentElement.dataset.bdIntro!=='1')return;
  const paths=Array.from(el.querySelectorAll('path'));
  const jobs=[];
  paths.forEach((p,i)=>{p.style.animation='none';p.style.strokeDasharray='1';p.style.strokeDashoffset='1';jobs.push(animate(1,0,{duration:i===0?.62:.66,delay:i===0?.08:.73,ease:[.42,0,.35,1],onUpdate:v=>{p.style.strokeDashoffset=String(v)}}));});
  const fade=setTimeout(()=>{jobs.push(animate(1,0,{duration:.28,onUpdate:v=>{el.style.opacity=String(v)}}));},1730);
  const done=setTimeout(()=>{delete document.documentElement.dataset.bdIntro;},2030);
  return()=>{clearTimeout(fade);clearTimeout(done);jobs.forEach(j=>j.stop());};
 },[]);
 return <div className="bd-splash" ref={overlay} aria-hidden="true"><svg viewBox="0 0 64 64" width="140" height="140"><rect width="64" height="64" rx="14" fill="#151515"/><g transform="translate(5.6 12.8) scale(.6)" stroke="#fff" strokeWidth="5.8" fill="none" strokeLinejoin="miter"><path pathLength="1" d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path pathLength="1" d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></g></svg></div>;
}