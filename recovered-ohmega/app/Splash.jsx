'use client';
import {useEffect,useRef} from 'react';
import {animate} from 'framer-motion';
export default function Splash(){
 const overlay=useRef(null);
 useEffect(()=>{
  const el=overlay.current;
  if(!el||document.documentElement.dataset.bdIntro!=='1')return;
  const paths=Array.from(el.querySelectorAll('path'));
  const elapsed=Math.max(0,performance.now()-(window.__bdIntroStart||performance.now()));
  // CSS starts at first paint. Motion takes over only while the trace is still early;
  // never restart a completed trace when hydration is delayed.
  const jobs=[];
  if(elapsed<200){
   paths.forEach((p,i)=>{
    const start=i===0?80:760,end=i===0?700:1420;
    const progress=Math.min(1,Math.max(0,(elapsed-start)/(end-start)));
    p.style.animation='none';p.style.strokeDasharray='1';p.style.strokeDashoffset=String(1-progress);
    jobs.push(animate(1-progress,0,{duration:Math.max(.05,(end-Math.max(start,elapsed))/1000),delay:Math.max(0,(start-elapsed)/1000),ease:[.42,0,.35,1],onUpdate:v=>{p.style.strokeDashoffset=String(v)}}));
   });
  }
  return()=>jobs.forEach(j=>j.stop());
 },[]);
 return <div className="bd-splash" ref={overlay} aria-hidden="true"><svg viewBox="0 0 64 64" width="140" height="140"><rect width="64" height="64" rx="14" fill="#151515"/><g transform="translate(5.6 12.8) scale(.6)" stroke="#fff" strokeWidth="5.8" fill="none" strokeLinejoin="miter"><path pathLength="1" d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path pathLength="1" d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></g></svg></div>;
}