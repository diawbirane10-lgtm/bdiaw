'use client';
import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';

export default function Splash(){
  const overlay=useRef(null);
  useEffect(()=>{
    const el=overlay.current;
    if(!el || document.documentElement.dataset.bdIntro!=='1')return;
    const finish=()=>{delete document.documentElement.dataset.bdIntro;};
    const remaining=Math.max(0,1900-(performance.now()-(window.__bdIntroStart||0)));
    if(remaining<300){finish();return;}
    const jobs=[];
    const logo=el.querySelector('svg');
    const paths=el.querySelectorAll('path');
    paths.forEach((path,i)=>{
      const len=path.getTotalLength();
      path.style.strokeDasharray=String(len);
      path.style.strokeDashoffset=String(len);
      jobs.push(animate(len,0,{duration:Math.min(.65,remaining/3000),delay:i*.10,ease:[.22,1,.36,1],onUpdate:v=>{path.style.strokeDashoffset=String(v)}}));
    });
    jobs.push(animate(.88,1,{duration:.5,ease:[.22,1,.36,1],onUpdate:v=>{logo.style.transform='scale('+v+')'}}));
    const timer=setTimeout(finish,remaining);
    return()=>{clearTimeout(timer);jobs.forEach(job=>job.stop());finish();};
  },[]);
  return <div className="bd-splash" ref={overlay} aria-hidden="true"><svg viewBox="0 0 120 120" width="120" height="120"><rect width="120" height="120" rx="23" fill="#151515"/><g transform="translate(16 28)" stroke="#fff" strokeWidth="5" fill="none" strokeLinejoin="miter"><path d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></g></svg></div>;
}
