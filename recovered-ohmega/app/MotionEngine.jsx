"use client";

import {useEffect} from "react";
import {usePathname} from "next/navigation";

// No hidden-by-default content. Motion is progressive enhancement, not a gate.
const targets=[
  ".pv-section-head",".pv-about-copy",".pv-education",".pv-strip",".pv-featured",
  ".pv-project",".pv-research-row",".pv-timeline",".pv-cert-grid>article",
  ".pv-subhead",".pv-tools","#engagement-details",".pv-contact .pv-wrap",
  ".detail-main .motionSection",".detail-main .motionItem",".detail-main .detailGrid>article",".detail-shell .projectHero",".detail-shell .bd-engineering-demo",".detail-shell .research-scene",".u-intro",".u-scene-copy"
].join(",");

export default function MotionEngine(){
  const pathname=usePathname();
  useEffect(()=>{
    const root=document.documentElement;
    let frame=0;
    const updateProgress=()=>{
      frame=0;
      const max=root.scrollHeight-window.innerHeight;
      const progress=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
      root.style.setProperty("--scroll-progress",String(progress));
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(updateProgress);};
    updateProgress();
    window.addEventListener("scroll",onScroll,{passive:true});
    window.addEventListener("resize",onScroll,{passive:true});
    return ()=>{
      window.removeEventListener("scroll",onScroll);
      window.removeEventListener("resize",onScroll);
      if(frame)cancelAnimationFrame(frame);
    };
  },[pathname]);

  useEffect(()=>{
    if(!("IntersectionObserver" in window))return;
    const preference=window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer,mutations;
    const observed=new WeakSet();
    const register=(node)=>{
      if(!observer || node.nodeType!==1)return;
      const elements=[...(node.matches(targets)?[node]:[]),...node.querySelectorAll(targets)];
      for(const element of elements){
        if(observed.has(element)||element.classList.contains("bd-reveal-active"))continue;
        observed.add(element);
        observer.observe(element);
      }
    };
    const stop=()=>{observer?.disconnect();mutations?.disconnect();observer=undefined;mutations=undefined;};
    const start=()=>{
      stop();
      if(preference.matches)return;
      observer=new IntersectionObserver(entries=>{
        for(const {target,isIntersecting} of entries){
          if(!isIntersecting)continue;
          observer?.unobserve(target);
          target.classList.add("bd-reveal-active");
        }
      },{rootMargin:"0px 0px -5% 0px",threshold:0});
      register(document.body);
      mutations=new MutationObserver(records=>{
        for(const record of records)for(const node of record.addedNodes)register(node);
      });
      mutations.observe(document.body,{childList:true,subtree:true});
    };
    // A preference change should not leave any element waiting for an observer.
    const change=()=>{
      if(preference.matches){
        stop();
        document.querySelectorAll(targets).forEach(el=>el.classList.add("bd-reveal-active"));
      }else start();
    };
    start();
    preference.addEventListener?.("change",change);
    return ()=>{stop();preference.removeEventListener?.("change",change);};
  },[pathname]);
  return <div className="scrollProgress" aria-hidden="true"/>;
}
