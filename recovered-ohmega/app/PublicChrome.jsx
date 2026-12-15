"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {UIIcon} from "./UIIcon";
import {readLanguage,saveLanguage} from "./browser-preferences.mjs";
export function PublicHeader({lang,setLang,navOpen,setNavOpen,home=false}){
 const fr=lang==="fr",pathname=usePathname(),[more,setMore]=useState(false);
 const nav=[["/#about",fr?"À propos":"About"],["/projects",fr?"Projets":"Projects"],["/research",fr?"Recherche":"Research"],["/experience",fr?"Expérience":"Experience"]];
 const extras=[["/certifications","Certifications"],["/software",fr?"Logiciels":"Software"],["/engagement","Engagement"],["/univers",fr?"Univers d’ingénierie":"Engineering universe"]];
 const close=()=>{setNavOpen(false);setMore(false)};
 useEffect(()=>{close()},[pathname]);
 useEffect(()=>{const onKey=e=>{if(e.key==="Escape")close()};document.addEventListener("keydown",onKey);return()=>document.removeEventListener("keydown",onKey)},[]);
 return <header className="bd3-header"><div className="bd3-header-inner"><Link href="/" className="bd3-brand" aria-label="Birane DIAW — Home"><img src="/bd-mark-blue.svg" alt="BD" width="36" height="36"/></Link><nav id="bd3-nav" className={"bd3-nav"+(navOpen?" is-open":"")} aria-label={fr?"Navigation principale":"Main navigation"}>{nav.map(([href,label])=><Link key={href} href={href} aria-current={pathname===href?"page":undefined} onClick={close}>{label}</Link>)}<div className="bd3-more"><button type="button" onClick={()=>setMore(v=>!v)} aria-expanded={more}>{fr?"Plus":"More"} <span aria-hidden="true">⌄</span></button>{more&&<div className="bd3-menu-pop">{extras.map(([href,label])=><Link key={href} href={href} onClick={close}>{label}</Link>)}</div>}</div><Link href="/contact" className="bd3-mobile-contact" onClick={close}>Contact</Link></nav><div className="bd3-header-actions"><button type="button" className="bd3-language" onClick={()=>setLang(fr?"en":"fr")} aria-label={fr?"Switch to English":"Passer en français"}>{fr?"EN":"FR"}</button><Link className="bd3-header-contact" href="/contact">Contact <UIIcon name="external"/></Link><button type="button" className="bd3-menu-toggle" aria-expanded={navOpen} aria-controls="bd3-nav" aria-label={fr?"Menu":"Menu"} onClick={()=>{setNavOpen(v=>!v);setMore(false)}}><UIIcon name={navOpen?"close":"menu"}/></button></div></div></header>
}
export function PublicFooter({lang}){const fr=lang==="fr";return <footer className="pv-footer"><div className="pv-wrap"><span>© Birane DIAW</span><a href="#top">{fr?"Retour en haut":"Back to top"} <UIIcon name="up"/></a></div></footer>}
export function PublicDetail({lang,setLang,navOpen,setNavOpen,children}){return <div className="pv-root detail-shell" id="top"><PublicHeader {...{lang,setLang,navOpen,setNavOpen}}/><main className="detail-main pv-wrap">{children}</main><PublicFooter lang={lang}/></div>}
export function PublicStaticDetail({children}){const [lang,setLang]=useState("en"),[navOpen,setNavOpen]=useState(false);useEffect(()=>{setLang(readLanguage())},[]);function change(v){setLang(v);saveLanguage(v)}return <PublicDetail lang={lang} setLang={change} navOpen={navOpen} setNavOpen={setNavOpen}>{children}</PublicDetail>}
