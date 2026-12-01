"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { groupVisits, periodStart, TIME_ZONES } from "../../lib/visit-model.mjs";
import { countryOptions, matchesCountry, UNKNOWN_COUNTRY } from "../../lib/countries.mjs";

const periods = [[1,"Aujourd’hui"],[7,"7 jours"],[30,"30 jours"],[0,"Tout l’historique"]];
const titles = { "/":"Accueil", "/projects/ufls-smartgrid":"UFLS · Smart grid", "/projects/wave-energy-conversion":"Énergie houlomotrice", "/projects/railway-traction-25kv":"Traction ferroviaire", "/projects/digital-twin-liion-battery":"Jumeau numérique · Batterie", "/projects/digital-twin-electric-drive":"Jumeau numérique · Entraînement", "/research/grid-forming-vsm-hvdc-bess":"Recherche · Grid forming" };
const number = value => value == null ? "—" : new Intl.NumberFormat("fr-FR").format(Number(value));
function stamp(value, zone, type) {
  return new Intl.DateTimeFormat("fr-FR", { timeZone: zone, ...(type === "date" ? { day:"2-digit", month:"short", year:"numeric" } : { hour:"2-digit", minute:"2-digit", second:"2-digit", hourCycle:"h23" }) }).format(new Date(value));
}
function Brand() { return <a className="adminBrand" href="/" aria-label="OHMEGA — retour au portfolio"><span aria-hidden="true">Ω</span><span><b>OHMEGA</b><small>Administration privée</small></span></a>; }
function Ranking({ title, items, pageLinks = false }) {
  return <section className="adminPanel rankingPanel"><div className="panelHead"><h2>{title}</h2><span>Pages vues</span></div>{items?.length ? <ol className="rankingList">{items.map((item,i) => <li key={item.key || item.name}><span className="rankNumber">{String(i+1).padStart(2,"0")}</span>{pageLinks && item.name.startsWith("/") ? <a href={item.name} target="_blank" rel="noreferrer">{titles[item.name] || item.name}</a> : <span>{item.name}</span>}<strong>{number(item.pageviews)}</strong></li>)}</ol> : <p className="adminEmpty">Aucune donnée disponible pour cette période.</p>}</section>;
}

export default function AdminDashboard() {
  const [auth,setAuth] = useState(null);
  const [password,setPassword] = useState("");
  const [loggingIn,setLoggingIn] = useState(false);
  const [loginError,setLoginError] = useState("");
  const [days,setDays] = useState(7);
  const [zone,setZone] = useState("Africa/Casablanca");
  const [records,setRecords] = useState([]);
  const [cursor,setCursor] = useState(null);
  const [historyLoading,setHistoryLoading] = useState(true);
  const [moreLoading,setMoreLoading] = useState(false);
  const [historyError,setHistoryError] = useState("");
  const [historyReady,setHistoryReady] = useState(false);
  const [partial,setPartial] = useState(false);
  const [updatedAt,setUpdatedAt] = useState(null);
  const [summary,setSummary] = useState(null);
  const [audience,setAudience]=useState(null);
  const [audienceError,setAudienceError]=useState("");
  const [summaryError,setSummaryError] = useState("");
  const [summaryLoading,setSummaryLoading] = useState(true);
  const [downloadSummary,setDownloadSummary] = useState(null);
  const [downloadError,setDownloadError] = useState("");
  const [search,setSearch] = useState("");
  const [country,setCountry] = useState("");
  const [countrySearch,setCountrySearch]=useState("");
  const [liveRecords,setLiveRecords]=useState([]);
  const [liveIncomplete,setLiveIncomplete]=useState(true);
  const [clock,setClock]=useState(Date.now());
  const [auto,setAuto]=useState(true);
  const moreLoaded=useRef(false);
  const polling=useRef(false);
  const generation = useRef(0);
  const moreInFlight = useRef(false);

  const refresh = useCallback(async () => {
    const current = ++generation.current;
    setHistoryLoading(true); setSummaryLoading(true); setHistoryError(""); setSummaryError(""); setHistoryReady(false);
    setRecords([]); setCursor(null); setSummary(null); setAudience(null); setAudienceError(""); setDownloadSummary(null); setDownloadError(""); setMoreLoading(false); moreInFlight.current=false; moreLoaded.current=false; setLiveRecords([]); setLiveIncomplete(true); setUpdatedAt(null);
    const params = `days=${days}&tz=${encodeURIComponent(zone)}`;
    await Promise.allSettled([
      (async()=>{try{const response=await fetch(`/api/admin/audience?${params}`,{cache:"no-store"});const result=await response.json();if(current!==generation.current)return;if(response.status===401){setAuth(false);return;}if(!response.ok||!result.ok)throw new Error("Compteur d’audience indisponible.");setAudience(result);}catch(error){if(current===generation.current)setAudienceError(error.message);}})(),
      (async () => {
        try {
          const response=await fetch(`/api/admin/downloads?${params}`,{cache:"no-store"});
          const result=await response.json();
          if(current!==generation.current)return;
          if(response.status===401){setAuth(false);return;}
          if(!response.ok||!result.ok)throw new Error("Les compteurs PDF sont temporairement indisponibles.");
          setDownloadSummary(result);
        }catch(error){if(current===generation.current)setDownloadError(error.message);}
      })(),
      (async () => {
        try {
          const response = await fetch(`/api/admin/visits?${params}&country=${encodeURIComponent(country)}`, { cache:"no-store" });
          const result = await response.json();
          if (current !== generation.current) return;
          if (response.status === 401) { setAuth(false); return; }
          setAuth(true);
          if (!response.ok || !result.ok) throw new Error(result.error || "Le journal ne peut pas être chargé.");
          setRecords(result.events); setLiveRecords(result.events); setLiveIncomplete(Boolean(result.partial||result.nextCursor)); setCursor(result.nextCursor); setPartial(result.partial); setUpdatedAt(result.generatedAt); setHistoryReady(true);
        } catch(error) { if (current === generation.current) setHistoryError(error.message || "Connexion indisponible."); }
        finally { if (current === generation.current) setHistoryLoading(false); }
      })(),
      (async () => {
        try {
          const response = await fetch(`/api/admin/analytics?days=${days || 30}&tz=${encodeURIComponent(zone)}`, { cache:"no-store" });
          const result = await response.json();
          if (current !== generation.current) return;
          if (response.status === 401) { setAuth(false); return; }
          setAuth(true);
          if (!response.ok || !result.ok) throw new Error("Le bilan global est temporairement indisponible.");
          setSummary(result);
        } catch(error) { if (current === generation.current) setSummaryError(error.message); }
        finally { if (current === generation.current) setSummaryLoading(false); }
      })(),
    ]);
  }, [days,zone,country]);

  useEffect(() => { refresh(); return () => { generation.current++; }; }, [refresh]);

  useEffect(()=>{const id=setInterval(()=>setClock(Date.now()),1000);return()=>clearInterval(id);},[]);
  useEffect(()=>{
    if(auth!==true||!auto||historyLoading)return;
    let stopped=false,tick=0;
    const current=generation.current;
    const params=`days=${days}&tz=${encodeURIComponent(zone)}`;
    const valid=()=>!stopped&&current===generation.current;
    async function read(url){
      const response=await fetch(url,{cache:"no-store",signal:AbortSignal.timeout(20000)});
      if(response.status===401){if(valid())setAuth(false);throw new Error("Session expirée.");}
      const data=await response.json();
      if(!response.ok||!data.ok)throw new Error(data.error||"Synchronisation indisponible.");
      return data;
    }
    async function run(){
      if(stopped||polling.current||moreInFlight.current||document.visibilityState==="hidden")return;
      polling.current=true;tick++;
      try{
        const tasks=[(async()=>{
          try{
            const r=await read(`/api/admin/visits?${params}&country=${encodeURIComponent(country)}`);
            if(!valid())return;
            setLiveRecords(r.events);setLiveIncomplete(Boolean(r.partial||r.nextCursor));
            setRecords(previous=>{
              if(!moreLoaded.current||!r.nextCursor)return r.events;
              const since=periodStart(days,zone);
              return [...new Map([...previous.filter(e=>Date.parse(e.occurredAt)>=since),...r.events].map(e=>[e.id,e])).values()].sort((a,b)=>b.occurredAt.localeCompare(a.occurredAt));
            });
            if(!moreLoaded.current||!r.nextCursor){setCursor(r.nextCursor);setPartial(r.partial);}
            else setPartial(previous=>previous||r.partial);
            setUpdatedAt(r.generatedAt);setHistoryReady(true);setHistoryError("");
          }catch(e){if(valid())setHistoryError("Journal : "+e.message+" — dernières données conservées.");}
        })()];
        if(tick===1||tick%3===0)tasks.push((async()=>{try{const r=await read(`/api/admin/audience?${params}`);if(valid()){setAudience(r);setAudienceError("");}}catch(e){if(valid())setAudienceError("Audience : "+e.message+" — dernières données conservées.");}})());
        if(tick%6===0){
          tasks.push((async()=>{try{const r=await read(`/api/admin/analytics?days=${days||30}&tz=${encodeURIComponent(zone)}`);if(valid()){setSummary(r);setSummaryError("");}}catch(e){if(valid())setSummaryError(e.message);}})());
          tasks.push((async()=>{try{const r=await read(`/api/admin/downloads?${params}`);if(valid()){setDownloadSummary(r);setDownloadError("");}}catch(e){if(valid())setDownloadError(e.message);}})());
        }
        await Promise.allSettled(tasks);
      }finally{polling.current=false;}
    }
    const id=setInterval(run,10000);
    const resume=()=>{if(document.visibilityState==="visible")run();};
    document.addEventListener("visibilitychange",resume);
    return()=>{stopped=true;clearInterval(id);document.removeEventListener("visibilitychange",resume);};
  },[auth,auto,historyLoading,days,zone,country]);

  async function loadMore() {
    if (!cursor || moreInFlight.current) return;
    moreInFlight.current=true; setMoreLoading(true); setHistoryError("");
    const current=generation.current;
    try {
      const response=await fetch(`/api/admin/visits?days=${days}&tz=${encodeURIComponent(zone)}&cursor=${encodeURIComponent(cursor)}&country=${encodeURIComponent(country)}`,{cache:"no-store"});
      const result=await response.json();
      if(current!==generation.current)return;
      if(response.status===401){setAuth(false);return;}
      if(!response.ok||!result.ok)throw new Error(result.error||"Impossible de charger la suite.");
      setRecords(previous=>[...new Map([...previous,...result.events].map(row=>[row.id,row])).values()]);
      moreLoaded.current=true; setCursor(result.nextCursor); setPartial(previous=>previous||result.partial);
    }catch(error){if(current===generation.current)setHistoryError(error.message);}
    finally{if(current===generation.current){setMoreLoading(false);moreInFlight.current=false;}}
  }

  async function login(event) {
    event.preventDefault(); setLoggingIn(true); setLoginError("");
    try {
      const response=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});
      if(!response.ok)throw new Error(response.status===401?"Mot de passe incorrect.":response.status===429?"Trop de tentatives. Réessayez plus tard.":"Connexion indisponible. Réessayez.");
      setPassword(""); setAuth(true); await refresh();
    }catch(error){setLoginError(error.message);}
    finally{setLoggingIn(false);}
  }
  async function logout() {
    try {
      const response=await fetch("/api/admin/logout",{method:"POST"});
      if(!response.ok)throw new Error();
      generation.current++; setAuth(false); setRecords([]); setSummary(null); setDownloadSummary(null);
    } catch { setHistoryError("La déconnexion a échoué. Réessayez."); }
  }

  const visits=useMemo(()=>groupVisits(records),[records]);
  const countries=useMemo(()=>countryOptions(records,country),[records,country]);
  const visible=useMemo(()=>{
    const term=search.trim().toLocaleLowerCase("fr");
    return visits.filter(visit=>matchesCountry(visit,country)&&(!term||[visit.country,visit.city,visit.region,visit.source,visit.channel,visit.campaign,visit.campaignContent,visit.referrer,...visit.pages,...visit.downloads.map(x=>x.file)].filter(Boolean).join(" ").toLocaleLowerCase("fr").includes(term)));
  },[visits,search,country]);
  const total=summary?.totals?.[days===1?"today":days===7?"week":"month"];
  const age=updatedAt?Math.max(0,Math.floor((clock-Date.parse(updatedAt))/1000)):null;
  const liveFresh=auto&&age!==null&&age<=35&&!historyError;
  const windows=useMemo(()=>{
    const until=Date.parse(updatedAt||"");
    if(!Number.isFinite(until))return [];
    const earliest=Math.min(...liveRecords.map(e=>Date.parse(e.occurredAt)));
    return [5,15,60].map(minutes=>{
      const start=Math.max(until-minutes*60000,periodStart(days,zone,until));
      const events=liveRecords.filter(e=>e.kind!=="download"&&Date.parse(e.occurredAt)>=start&&Date.parse(e.occurredAt)<=until);
      return {minutes,views:events.length,sessions:new Set(events.map(e=>e.sessionId)).size,partial:liveIncomplete&&(earliest>start||partial)};
    });
  },[liveRecords,liveIncomplete,updatedAt,days,zone,partial]);
  const audienceRows=(audience?.countries||[]).filter(row=>!countrySearch.trim()||[row.name,row.key].join(" ").toLocaleLowerCase("fr").includes(countrySearch.trim().toLocaleLowerCase("fr")));
  const unknown=audience?.countries?.find(row=>row.key==="ZZ")?.pageviews||0;
  const countryCount=audience?.countries?.filter(row=>row.key!=="ZZ").length||0;
  const maxHour=Math.max(1,...(audience?.hourly||[]).map(row=>row.pageviews));

  if(auth===false)return <main className="adminShell adminLogin"><section className="loginCard"><Brand/><p className="adminEyebrow">ESPACE PROPRIÉTAIRE</p><h1>Bienvenue,<br/>Birane.</h1><p>Connectez-vous pour consulter les visites de votre portfolio.</p><form onSubmit={login}><label htmlFor="admin-password">Mot de passe</label><input id="admin-password" type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required/>{loginError&&<p className="adminNotice adminError" role="alert">{loginError}</p>}<button className="adminButton primaryButton" disabled={loggingIn||!password}>{loggingIn?"Connexion…":"Ouvrir le tableau de bord →"}</button></form><a className="adminBack" href="/">← Retour au portfolio</a></section></main>;
  if(auth===null)return <main className="adminShell"><Brand/><p className="adminNotice" role="status">Connexion à votre espace…</p>{historyError&&<><p className="adminNotice adminError" role="alert">{historyError}</p><button className="adminButton" onClick={refresh}>Réessayer</button></>}</main>;

  return <main className="adminShell">
    <header className="adminTop"><Brand/><nav aria-label="Administration"><a className="adminButton" href="/" target="_blank" rel="noreferrer">Voir le site ↗</a><button className="adminButton" onClick={logout}>Se déconnecter</button></nav></header>
    <section className="adminIntro"><div><p className="adminEyebrow">ADMINISTRATION DU PORTFOLIO</p><h1>Audience en direct.</h1><p>Suivi des pages vues, des sessions consenties et de la provenance du trafic.</p></div><button className="adminButton refreshButton" onClick={refresh} disabled={historyLoading}>↻ {historyLoading?"Actualisation…":"Actualiser"}</button></section>
    <section className="adminPanel" aria-label="État de synchronisation" style={{marginBottom:16}}>
      <div className="panelHead"><div><p className="adminEyebrow">MONITEUR TEMPS RÉEL</p><h2><span style={{display:"inline-block",width:10,height:10,borderRadius:"50%",background:liveFresh?"#16803c":"#b45309",marginRight:8}}/>{liveFresh?"LIVE · journal":auto?"Synchronisation en attente":"En pause"}</h2><p>Journal : 10 s · audience anonyme : environ 30 s · bilan Vercel et PDF : environ 60 s, lorsque cet onglet est visible.</p></div><button className="adminButton" aria-pressed={!auto} onClick={()=>setAuto(v=>!v)}>{auto?"Mettre en pause":"Reprendre le direct"}</button></div>
      <p role="status">Dernier journal réussi : {updatedAt?stamp(updatedAt,zone,"time"):"—"} {age!==null?`· il y a ${number(age)} s`:""} · Audience : {audience?.generatedAt?stamp(audience.generatedAt,zone,"time"):"—"} · Vercel : {summary?.generatedAt?stamp(summary.generatedAt,zone,"time"):"—"}</p>
      <div className="adminMetrics" aria-label="Activité récente consentie">{windows.map(w=><div key={w.minutes}><span>{w.minutes} dernières minutes</span><strong>{w.partial?"≥ ":""}{number(w.views)}</strong><small>Pages vues · {w.partial?"≥ ":""}{number(w.sessions)} sessions observées</small></div>)}</div>
      <p className="historyPrecision">Activité consentie dans la période et le pays sélectionnés. Ce ne sont pas des personnes actuellement connectées. Une borne minimale est affichée si le journal chargé ne couvre pas la fenêtre.</p>
    </section>
    <section className="adminControls" aria-label="Période et heure"><div className="periodSwitch" role="group" aria-label="Période">{periods.map(([n,label])=><button key={n} aria-pressed={days===n} onClick={()=>{setDays(n);setCountry("");}}>{label}</button>)}</div><label className="zoneControl">Heures affichées en<select value={zone} onChange={e=>setZone(e.target.value)}>{TIME_ZONES.map(value=><option key={value} value={value}>{value.replace("Africa/","").replace("America/","").replace("Europe/","").replaceAll("_"," ")}</option>)}</select></label></section>
    <section className="adminMetrics" aria-label="Résumé"><div><span>Sessions consenties chargées</span><strong>{number(historyReady?visits.length:null)}</strong><small>Sessions de navigation chargées</small></div><div><span>Visiteurs distincts (consentement)</span><strong>{number(total?.visitors)}</strong><small>Vercel · {days===0?"30 derniers jours":"période sélectionnée"}</small></div><div><span>Pages vues (consentement)</span><strong>{number(total?.pageviews)}</strong><small>Vercel · {days===0?"30 derniers jours":"période sélectionnée"}</small></div></section>
    <section className="adminPanel" aria-labelledby="audience-title">
      <div className="panelHead"><div><p className="adminEyebrow">AUDIENCE ANONYME · PÉRIODE SÉLECTIONNÉE</p><h2 id="audience-title">Trafic par pays</h2><p>Pages vues mesurées, indépendamment des cookies optionnels. Ne pas additionner au journal consenti ni au bilan Vercel.</p></div><strong className="historyCount">{audience?`${audience.complete?"":"≥ "}${number(audience.total)} pages vues`:"—"}</strong></div>
      {audienceError&&<p className="adminNotice adminError" role="alert">{audienceError}</p>}
      {audience&&<>
        <div className="adminMetrics"><div><span>Pays et territoires identifiés</span><strong>{audience.complete?"":"≥ "}{number(countryCount)}</strong></div><div><span>Origine inconnue</span><strong>{audience.complete?"":"≥ "}{number(unknown)}</strong></div><div><span>Couverture géographique</span><strong>{audience.total?((audience.total-unknown)/audience.total*100).toLocaleString("fr-FR",{maximumFractionDigits:1})+" %":"—"}</strong><small>{audience.complete?"Période complète":"Échantillon chargé"}</small></div></div>
        <label className="historyFilters" style={{display:"block",margin:"16px 0"}}>Rechercher un pays<input type="search" value={countrySearch} onChange={e=>setCountrySearch(e.target.value)} placeholder="Nom ou code ISO"/></label>
        <div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left",fontVariantNumeric:"tabular-nums"}}><thead><tr>{["Pays / code","Pages vues","Part du trafic","Aujourd’hui*","Heure en cours*","Heure précédente*","Journal"].map(h=><th key={h} scope="col" style={{padding:"12px 8px",whiteSpace:"nowrap",borderBottom:"1px solid #aaa"}}>{h}</th>)}</tr></thead><tbody>{audienceRows.map(row=><tr key={row.key} style={{borderBottom:"1px solid #ddd"}}><td style={{padding:"10px 8px"}}><b>{row.name}</b> · {row.key}</td>{[row.pageviews,audience.total?(100*row.pageviews/audience.total).toLocaleString("fr-FR",{maximumFractionDigits:2})+" %":"—",row.today,row.currentHour,row.previousHour].map((v,i)=><td key={i} style={{padding:"10px 8px",whiteSpace:"nowrap"}}>{typeof v==="number"?(audience.complete?"":"≥ ")+number(v):v??"—"}</td>)}<td><button className="adminButton" onClick={()=>{setCountry(row.key==="ZZ"?UNKNOWN_COUNTRY:row.key);document.getElementById("history-title")?.scrollIntoView({behavior:"smooth"});}}>Détail ↗</button></td></tr>)}</tbody></table></div>
        {!audienceRows.length&&<p className="adminEmpty">Aucun pays correspondant.</p>}
        <p className="historyPrecision">* Dans la période choisie uniquement. Les anciens événements sont horodatés à l’heure UTC, pas à la minute. Les parts sont calculées sur le total chargé, origine inconnue incluse.{!audience.complete?" Lecture limitée : les compteurs sont des minimums, les parts ne décrivent que les données chargées.":""}</p>
        {!!audience.hourly?.length&&<div style={{marginTop:24}}><h3>Activité par heure · jusqu’à 24 h</h3><div style={{display:"flex",alignItems:"end",gap:4,height:116,overflowX:"auto"}}>{audience.hourly.map(row=><div key={row.at} title={stamp(row.at,zone,"time")+" : "+number(row.pageviews)} style={{flex:"1 0 22px",textAlign:"center",fontSize:10}}><span>{row.pageviews}</span><div style={{height:Math.round(80*row.pageviews/maxHour),minHeight:row.pageviews?2:0,background:"#55758a",borderRadius:3}}/><span>{stamp(row.at,zone,"time").slice(0,5)}</span></div>)}</div></div>}
      </>}
      {!audience&&!audienceError&&<p className="adminEmpty">Chargement du compteur…</p>}
      <p className="downloadExplanation">Le stockage historique existant est conservé. Aucune donnée ancienne n’est reconstruite. Localisation IP approximative ; les villes et régions sont disponibles dans le journal consenti uniquement.</p>
    </section>
    <section className="adminPanel historyPanel" aria-labelledby="history-title">
      <div className="panelHead"><div><p className="adminEyebrow">HISTORIQUE INDIVIDUEL</p><h2 id="history-title">Les dernières visites</h2><p>Une ligne par session ayant accepté les statistiques optionnelles. Ouvrez une visite pour voir les pages et les rapports demandés.</p></div><span className="historyCount">{historyReady?number(visible.length):"—"} {visible.length===1?"visite":"visites"}</span></div>
      <div className="historyFilters"><label>Rechercher dans les visites chargées<input type="search" placeholder="Pays, ville, source, campagne ou page…" value={search} onChange={e=>setSearch(e.target.value)}/></label><label>Pays<select value={country} onChange={e=>setCountry(e.target.value)}><option value="">Tous les pays du monde</option>{countries.map(({code,name})=><option key={code} value={code}>{name}</option>)}<option value={UNKNOWN_COUNTRY}>Pays non renseigné</option></select></label></div>
      <p className="historyPrecision">Localisation approximative du réseau : elle peut correspondre à un VPN ou à l’opérateur. Une ville absente reste « Non disponible ».</p>
      {historyLoading&&<p className="adminNotice" role="status">Chargement du journal…</p>}
      {historyError&&<p className="adminNotice adminError" role="alert">{historyError}</p>}
      {partial&&<p className="adminNotice" role="status">Certaines entrées ne sont pas encore disponibles. Actualisez pour réessayer.</p>}
      {historyReady&&!historyLoading&&visible.length===0&&<div className="adminEmpty historyEmpty"><span aria-hidden="true">↗</span><h3>{country||search.trim()||visits.length?"Aucune visite ne correspond à ce filtre.":"Votre historique commence ici."}</h3><p>{country||search.trim()||visits.length?"Aucune entrée correspondante dans l’historique chargé. Essayez une autre période ou chargez la suite si elle est disponible.":"Les nouvelles visites apparaîtront avec leur date et leur localisation disponible. Les anciennes statistiques ne permettent pas de reconstituer ce journal."}</p></div>}
      {visible.length>0&&<><div className="visitColumns" aria-hidden="true"><span>Dernier passage</span><span>Localisation</span><span>Pages consultées</span><span>Provenance</span></div><ol className="visitList">{visible.map(visit=><li key={visit.sessionId}><details className="visitRow"><summary><span className="visitTime"><time dateTime={visit.lastSeen}><b>{stamp(visit.lastSeen,zone,"time")}</b><span>{stamp(visit.lastSeen,zone,"date")}</span></time></span><span className="visitLocation"><b>{visit.country||"Pays non disponible"}</b><span>{visit.city||"Ville non disponible"}{visit.region?` · ${visit.region}`:""}</span></span><span className="visitPages"><b>{visit.pages.length} {visit.pages.length===1?"page":"pages"}{visit.downloads.length?` · ${visit.downloads.length} PDF`:""}</b><span>{titles[visit.pages[0]]||visit.downloads[0]?.file||visit.pages[0]}</span></span><span className="visitSource"><b>{visit.source&&visit.source!=="Unknown"?visit.source:visit.referrer||"Direct / inconnu"}</b>{visit.channel&&<span>{visit.channel}{visit.campaign?` · ${visit.campaign}`:""}{visit.campaignContent?` · ${visit.campaignContent}`:""}</span>}<span>{visit.device} · {visit.browser}</span>{visit.automated&&<small className="automationBadge">Automatisation probable</small>}<i aria-hidden="true">⌄</i></span></summary><div className="visitDetail"><div><h3>Parcours de cette visite</h3><p>Horaires en {zone}. Session terminée après 30 minutes d’inactivité.</p></div><ol>{[...visit.events].reverse().map(event=><li key={event.id}><time dateTime={event.occurredAt}>{stamp(event.occurredAt,zone,"date")} · {stamp(event.occurredAt,zone,"time")}</time><span><a href={event.kind==="download"?`/api/reports/${event.reportId}`:event.page} target="_blank" rel="noreferrer">{event.kind==="download"?event.file:titles[event.page]||event.page} ↗</a>{event.kind==="download"&&<small className="downloadEventLabel">PDF demandé · sauvegarde et lecture non vérifiables</small>}</span></li>)}</ol></div></details></li>)}</ol></>}
      <div className="historyFoot"><p>Les visites antérieures à l’activation du journal ne sont pas reconstituées. Les parcours se complètent lorsque vous chargez la suite.</p>{cursor&&<button className="adminButton" onClick={loadMore} disabled={moreLoading}>{moreLoading?"Chargement…":"Charger les visites précédentes ↓"}</button>}</div>
    </section>
    <section className="adminPanel downloadPanel" aria-labelledby="downloads-title"><div className="panelHead"><div><p className="adminEyebrow">RAPPORTS & PDF</p><h2 id="downloads-title">Téléchargements de rapports</h2><p>Demandes de PDF servies par le site · {periods.find(([n])=>n===days)?.[1].toLowerCase()}.</p></div><span className="historyCount">{downloadSummary?`${downloadSummary.complete?"":"Au moins "}${number(downloadSummary.total)} PDF`:"—"}</span></div><p className="downloadExplanation">Les nouvelles demandes ne sont comptées qu’avec consentement aux statistiques. Le compteur confirme la demande de fichier, pas sa sauvegarde ni sa lecture. Les demandes automatiques peuvent être incluses. Les accès directs aux anciennes URL GitHub ne sont pas mesurés.</p>{downloadError?<p className="adminNotice adminError" role="alert">{downloadError}</p>:downloadSummary?<><ul className="downloadRanking">{downloadSummary.reports.map(report=><li key={report.id}><span><b>{report.title}</b><small>{report.file}</small></span><strong>{downloadSummary.complete?"":"≥ "}{number(report.count)}</strong></li>)}</ul>{!downloadSummary.complete&&<p className="adminNotice">Le volume dépasse la fenêtre de calcul. Ces compteurs sont des minimums.</p>}</>:<p className="adminEmpty">Chargement des compteurs PDF…</p>}</section>
    <section className="summarySection" aria-labelledby="summary-title"><div className="sectionHeading"><p className="adminEyebrow">VUE D’ENSEMBLE</p><h2 id="summary-title">Ce qui attire les visiteurs</h2><p>Bilan global Vercel · {days===0?"30 derniers jours":periods.find(([n])=>n===days)?.[1].toLowerCase()}. Les comptes du bilan et du journal peuvent différer. Ce bilan Vercel et le journal individuel restent soumis au consentement. Le compteur de pages vues par pays ci-dessus est indépendant des cookies optionnels.</p></div>{summaryError&&<p className="adminNotice" role="status">{summaryError} Le journal reste indépendant.</p>}{summaryLoading?<p className="adminNotice" role="status">Chargement du bilan global…</p>:<div className="adminGrid"><Ranking title="Pages les plus consultées" items={summary?.pages} pageLinks/><Ranking title="Sites et moteurs d’origine" items={summary?.referrers}/></div>}</section>
    <footer className="adminFoot"><span>OHMEGA · Birane DIAW</span><span>{updatedAt?`Journal actualisé le ${stamp(updatedAt,zone,"date")} à ${stamp(updatedAt,zone,"time")}`:""} · {zone}</span></footer>
  </main>;
}
