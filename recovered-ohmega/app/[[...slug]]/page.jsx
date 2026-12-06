"use client";
import {useEffect,useMemo,useState} from "react";
import {motion, useReducedMotion} from "framer-motion";
import {usePathname} from "next/navigation";
import { sceneForProject } from "../univers/catalog.mjs";
import EventsSection from "../EventsSection";
import {ProjectMotion,ResearchMotion,MenaraMotion} from "../EngineeringDemos";
import {copy as sharedCopy, projects as sharedProjects, projectTags as sharedProjectTags} from "../portfolio-data";
import {readLanguage,saveLanguage} from "../browser-preferences.mjs";
import {reportDownloadHref} from "../report-catalog.mjs";

const github="https://github.com/diawbirane10-lgtm";
const linkedin="https://www.linkedin.com/in/birane-diaw-b83b47374";
const x="https://x.com/epsilonp0";
const mail="mailto:diawbirane10@gmail.com";
const juri="https://www.journalssystem.com/juri/";
const orcid="https://orcid.org/0009-0003-4015-7854";

const researchAbstracts={
  juri:{
    en:`Converter-dominated renewable power systems are increasingly vulnerable to rapid frequency excursions because the displacement of synchronous generation reduces effective system inertia. This study evaluates a grid-forming (GFM) control strategy based on a Virtual Synchronous Machine (VSM) supported by a direct-current (DC)-coupled Battery Energy Storage System (BESS) in a representative three-terminal voltage-source converter high-voltage DC renewable power system. The main contribution is a compact, five-state, reduced-order model that simultaneously captures the alternating current (AC) frequency, common DC bus voltage, governor response, BESS active power, and state-of-charge dynamics while enabling a reproducible assessment of coupled AC/DC stability under multiple contingency conditions. The model was independently cross-verified in the software using adaptive BDF, fixed-step fourth-order Runge–Kutta, and Radau solvers, with the existing Simulink implementation retained as an additional check. Three disturbances were considered: a 280 MW load increase, 400 MW wind-generation loss, and 300 MW solar-power ramp over 100 ms. Compared with the grid-following baseline, the GFM-BESS improved the frequency nadir by 1.615–1.616 Hz across all the tested scenarios and reduced the 200 ms Rate of Change of Frequency (RoCoF) in the severe wind-trip case from 2.186 to 1.244 Hz/s. The common DC-bus voltage remained within the ±5% study benchmark. The BESS reached 99% of its 200 MW rating within 0.117–0.166 s and delivered only 0.141–0.144 MWh up to the nadir, demonstrating that short-term performance is constrained primarily by power capability rather than energy capacity. These results highlight the effectiveness and limitations of the DC-coupled storage for coordinated frequency and DC voltage support in low-inertia multiterminal DC systems.`,
    fr:`Les réseaux électriques fortement dominés par des convertisseurs deviennent plus sensibles aux variations rapides de fréquence, car le recul de la production synchrone réduit l’inertie globale disponible. Cette étude évalue une stratégie de commande grid-forming (GFM) reposant sur une machine synchrone virtuelle (Virtual Synchronous Machine, VSM), associée à un système de stockage d’énergie par batterie (Battery Energy Storage System, BESS) couplé côté courant continu (DC), dans un système renouvelable à trois terminaux fondé sur des convertisseurs de source de tension et des liaisons HVDC (VSC-HVDC). La contribution principale réside dans un modèle réduit compact à cinq états, capable de représenter simultanément la fréquence côté AC, la tension du bus continu commun, la réponse de la régulation primaire, la puissance active du BESS et l’évolution de l’état de charge. Cette formulation permet d’analyser de manière reproductible les interactions entre dynamique de fréquence et dynamique du bus DC sous plusieurs scénarios de perturbation. Le modèle a été vérifié indépendamment à l’aide de trois solveurs numériques — BDF adaptatif, Runge–Kutta d’ordre 4 à pas fixe et Radau — tandis que l’implémentation Simulink existante a été conservée comme validation complémentaire. Trois événements ont été étudiés : une augmentation de charge de 280 MW, une perte de 400 MW de production éolienne et une rampe solaire de 300 MW appliquée sur 100 ms. Par rapport à la configuration de référence grid-following, le GFM-BESS améliore le nadir de fréquence de 1,615 à 1,616 Hz selon le scénario et réduit, dans le cas sévère de perte éolienne, le taux de variation de fréquence (Rate of Change of Frequency, RoCoF) mesuré sur 200 ms de 2,186 à 1,244 Hz/s. La tension du bus DC commun reste dans la plage de ±5 % retenue pour l’étude. Le BESS atteint 99 % de sa puissance nominale de 200 MW en seulement 0,117 à 0,166 s, tout en ne délivrant que 0,141 à 0,144 MWh jusqu’au nadir. Ce résultat montre que, pour ce type d’événement court, la contrainte déterminante est avant tout la puissance disponible du stockage plutôt que sa capacité énergétique. L’étude met ainsi en évidence à la fois l’intérêt et les limites d’un BESS couplé côté DC pour assurer conjointement le soutien en fréquence et la maîtrise de la tension continue dans les systèmes HVDC multiterminaux à faible inertie.`
  }
};

const researchPublications={
  "synthetic-inertia-hvdc-wind-bess":{
    key:"iet",
    type:{en:"Book chapter",fr:"Chapitre d’ouvrage"},
    status:{en:"Accepted for publication · Forthcoming",fr:"Accepté pour publication · À paraître"},
    title:"Risk-Aware Co-Design of Synthetic Inertia and Battery Support for HVDC-Connected Wind Power Plants under Grid and Wind Uncertainty",
    venue:{en:"The Institution of Engineering and Technology (IET) · Cybersecurity and Control of Microgrids with Wind, PV, and Battery Systems · Chapter 9 · Edited by Prof. Badre Bossoufi",fr:"The Institution of Engineering and Technology (IET) · Cybersecurity and Control of Microgrids with Wind, PV, and Battery Systems · Chapitre 9 · Sous la direction du Prof. Badre Bossoufi"},
    abstract:{en:"Replacing synchronous generation with converter-interfaced wind, solar, and storage resources reduces the natural kinetic response available after a power imbalance. Offshore wind power plants connected via voltage-source converter (VSC) high-voltage direct current (HVDC) links can provide fast active power. Still, the available support is spread across different physical reserves. Wind rotors, the HVDC link, and battery storage differ in response speed, usable energy, recovery behavior, and sensitivity to weak-grid conditions. A controller tuned at one operating point may therefore improve the frequency nadir while drawing excessive rotor energy, depressing direct current (DC) voltage, or using battery energy inefficiently. This chapter develops a reduced-order, risk-aware co-design framework for an aggregated Type-4 offshore wind power plant, a VSC-HVDC link, and an alternating current (AC)-coupled battery energy storage system (BESS). The nonlinear model retains grid frequency, primary response, rotor speed, wind-power actuation, DC-link energy, HVDC transfer, battery power, state of charge, and filtered frequency measurement. Three strategies are assessed: an uncoordinated reference, fixed supplementary gains, and an adaptive controller whose wind, HVDC, and battery participation changes with rotor reserve, DC-voltage headroom, state of charge, converter margin, and grid strength. The gain vector is selected by minimizing expected composite loss together with conditional value-at-risk (CVaR). Numerical linearization, Jacobian eigenvalues, and spectral abscissa maps are used for local stability screening, while Latin-hypercube Monte Carlo scenarios quantify performance under uncertainty. In the reported 120-scenario validation, the adaptive strategy reduces mean loss by 10.4% and 90%-CVaR by 6.4% relative to fixed gains, with no violations of the sampled constraint. The results also reveal a practical trade-off: faster frequency containment requires greater use of kinetic and battery energy and may reduce the local damping margin.",fr:"Le remplacement de la production synchrone par des ressources éoliennes, solaires et de stockage interfacées par des convertisseurs réduit la réponse cinétique naturelle disponible après un déséquilibre de puissance. Les parcs éoliens offshore raccordés par des liaisons à courant continu haute tension (HVDC) à convertisseurs de source de tension (VSC) peuvent fournir rapidement de la puissance active. Cependant, le soutien disponible se répartit entre différentes réserves physiques. Les rotors éoliens, la liaison HVDC et le stockage par batteries diffèrent par leur vitesse de réponse, leur énergie utilisable, leur comportement lors de la récupération et leur sensibilité aux réseaux faibles. Un contrôleur réglé pour un seul point de fonctionnement peut ainsi améliorer le nadir de fréquence tout en prélevant une énergie rotorique excessive, en abaissant la tension continue ou en utilisant inefficacement l’énergie des batteries. Ce chapitre développe un cadre de co-conception à ordre réduit intégrant le risque pour un parc éolien offshore agrégé de type 4, une liaison VSC-HVDC et un système de stockage d’énergie par batteries (BESS) couplé côté alternatif. Le modèle non linéaire conserve la fréquence du réseau, la réponse primaire, la vitesse rotorique, l’actionnement de la puissance éolienne, l’énergie du bus continu, le transfert HVDC, la puissance de la batterie, son état de charge et la mesure filtrée de fréquence. Trois stratégies sont évaluées : une référence non coordonnée, des gains supplémentaires fixes et un contrôleur adaptatif dont la participation de l’éolien, du HVDC et du stockage varie selon la réserve rotorique, la marge de tension continue, l’état de charge, la marge du convertisseur et la robustesse du réseau. Le vecteur de gains est déterminé en minimisant la perte composite espérée et la valeur à risque conditionnelle (CVaR). La linéarisation numérique, les valeurs propres du Jacobien et les cartes d’abscisse spectrale servent à évaluer la stabilité locale, tandis que des scénarios Monte-Carlo par hypercube latin quantifient les performances sous incertitude. Dans la validation sur 120 scénarios, la stratégie adaptative réduit la perte moyenne de 10,4 % et la CVaR à 90 % de 6,4 % par rapport aux gains fixes, sans violation de la contrainte dans les scénarios échantillonnés. Les résultats mettent également en évidence un compromis pratique : une maîtrise plus rapide de la fréquence nécessite davantage d’énergie cinétique et de stockage et peut réduire la marge d’amortissement local."},
    logo:"/iet-logo.png",
    logoAlt:"The Institution of Engineering and Technology (IET) logo",
    publisherUrl:"https://www.theiet.org/",
    publisherLabel:{en:"IET website",fr:"Site de l’IET"}
  },
  "grid-forming-vsm-hvdc-bess":{
    key:"juri",
    type:{en:"Journal article",fr:"Article de revue"},
    status:{en:"Accepted for publication · DOI forthcoming",fr:"Accepté pour publication · DOI à venir"},
    title:"Grid-Forming Virtual Synchronous Machine Control with Battery Storage for Frequency Stability in Multiterminal High-Voltage Direct-Current Systems",
    venue:{en:"Journal of Undergraduate Research International, KFUPM · JURI-00314-2026-02",fr:"Journal of Undergraduate Research International, KFUPM · JURI-00314-2026-02"},
    abstract:researchAbstracts.juri,
    logo:"https://www.journalssystem.com/juri/_static/juri-head5.jpg",
    logoAlt:"Journal of Undergraduate Research International logo",
    publisherUrl:juri,
    publisherLabel:{en:"Journal website",fr:"Site de la revue"}
  }
};

const schoolLinks={
  emsi:"https://emsi.ma/",
  fst:"https://www.fstg-marrakech.ac.ma/",
  csmh:"https://www.mariste.sn/"
};

const logos={
  juri:"https://www.journalssystem.com/juri/_static/juri-head5.jpg",
  emsi:"https://emsi.ma/wp-content/uploads/2024/03/logo-vert.png",
  fst:"https://stagiairesdocs.s3.eu-west-3.amazonaws.com/wp-content/uploads/2024/02/09171154/FST-MARRAKECH-900x420-1.png",
  csmh:"https://static.wixstatic.com/media/4756a4_faa0a0d9af674babb0e0633405535241~mv2.png"
};

const experienceLogos={
  s4e:"/brand-s4e.svg",
  menara:"/brand-menara.svg"
};

const softwareGroups=[
  {
    key:"engineering",
    title:{en:"Core Engineering",fr:"Ingénierie — logiciels principaux"},
    items:[
      {name:"MathWorks MATLAB & Simulink",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Matlab_icon.png",primary:true},
      {name:"DIgSILENT PowerFactory",logo:"https://appsforbtc.com/wp-content/uploads/2018/02/DIgSILENT-Logo_InDesign2_transparent.png"},
      {name:"Siemens TIA Portal",logo:"https://cdn.simpleicons.org/siemens/009999",fit:"wide"},
      {name:"Factory I/O",logo:"https://edu4industry.com/wp-content/uploads/2020/10/Factory-I_O-.png"},
      {name:"OpenPLC Editor",logo:"https://i0.wp.com/www.moreware.org/wp/wp-content/uploads/2022/12/openplc-editor-runtime-logo-v2.jpg?ssl=1&w=500",fit:"boost"},
      {name:"CODESYS",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Codesys_Logo.svg"},
      {name:"Autodesk AutoCAD Electrical",logo:"https://cdn.simpleicons.org/autocad/E51050",fit:"boost"},
      {name:"Autodesk Fusion",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Fusion360_Logo.svg",fit:"boost"},
      {name:"KiCad",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/KiCad_logo_square.svg"}
    ]
  },
  {
    key:"work",
    title:{en:"Work Tools",fr:"Outils de travail"},
    items:[
      {name:"Microsoft Word",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Microsoft_Office_Word_(2025%E2%80%93present).svg"},
      {name:"Microsoft Excel",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Microsoft_Office_Excel_(2025%E2%80%93present).svg"},
      {name:"Microsoft Access",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Microsoft_Office_Access_(2025-present).svg"},
      {name:"Microsoft PowerPoint",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Microsoft_Office_PowerPoint_(2025%E2%80%93present).svg"},
      {name:"Python",logo:"https://s3.dualstack.us-east-2.amazonaws.com/pythondotorg-assets/media/files/python-logo-only.svg",fit:"boost"},
      {name:"Visual Studio Code",logo:"https://code.visualstudio.com/assets/branding/code-stable.png",fit:"boost"}
    ]
  }
];


// Single canonical project catalogue: ordering and IDs are derived in portfolio-data.js.
const projects=sharedProjects;
const projectTags=sharedProjectTags;

const copy={en:{lang:"FR",title:"Birane DIAW",subtitle:"Electrical Power Systems & Control Systems Engineer-to-be",intro:"Electrical Engineering & Intelligent Systems Student at EMSI",nav:["About","Selected Projects","Research","Experience","Contact"],research:{eyebrow:"Research",heading:"Accepted manuscript",summary:"This paper studies how grid-forming virtual synchronous machine control, supported by DC-coupled battery storage, can improve frequency stability in a renewable multi-terminal VSC-HVDC system. It connects converter behaviour, storage response and disturbance scenarios while keeping the control assumptions explicit.",meta:"Journal of Undergraduate Research International, KFUPM · JURI-00314-2026-02 · DOI forthcoming",link:"Journal website"},projects:{eyebrow:"Selected projects",heading:"Engineering projects",open:"Open case study",more:"More projects",moreBody:"Additional prototypes and code repositories are available on GitHub.",github:"Open GitHub"},experience:{heading:"Engineering internships & field work",items:[["Final-Year Project Intern — Industrial Automation","Menara Préfa · Marrakech, Morocco","Apr — Jun 2026","Designed an intelligent AS/RS concept for automated mold changes on the QUADRA 10 press, with GRAFCET sequencing, RFID identification, PLC/HMI integration and simulation.","TIA Portal · GRAFCET · RFID · PLCSIM · Factory I/O","menara","IEC 61131-3 · IEC 60204-1 · ISO 12100"],["Intern — Engineering Office & Works Supervision","S4E SARL · Dakar, Senegal","Jul — Aug 2024","Contributed to an EDG tender file, LV sizing with Camelia, AutoCAD drawing updates, and field commissioning of a 225 kV / 20 MVA transformer at Manantali.","AutoCAD · Camelia · 225 kV · Commissioning","s4e"],["High-Voltage Engineering Intern","S4E SARL · Dakar, Senegal","Jul — Aug 2023","Observed and documented HV-substation operations, updated single-line diagrams and applied HSE procedures during field visits in Senegal, Mali and Mauritania.","HV substations · Single-line diagrams · HSE","s4e","IEC 61850"]]},path:{eyebrow:"Academic path",heading:"Engineering education",site:"School website",items:[["State Engineering Student — Electrical Engineering & Intelligent Systems","EMSI Rabat","Oct 2026 — Jun 2028","Engineering cycle focused on electrical engineering, intelligent systems and industrial technologies. The path connects power systems, smart grids, automation, supervision, embedded systems and applied engineering projects.",logos.emsi,schoolLinks.emsi],["Bachelor in Science and Techniques — Industrial Computing, Electronics, Electrical Engineering and Automation (IEEA)","FST Marrakech · Université Cadi Ayyad","Oct 2022 — Jun 2026","Four-year path combining a common scientific core in mathematics, computer science, physics and chemistry, followed by applied mathematics and a final-year reorientation toward electrical engineering. The degree now bridges modelling, industrial computing, electronics, electrotechnics and automatic control.",logos.fst,schoolLinks.fst],["Baccalauréat S2, Experimental Sciences","Cours Sainte Marie de Hann, Dakar","Jul 2022","Senegalese scientific track centred on experimental sciences, physics and mathematics. It built the base for scientific reasoning, observation, quantitative analysis and the transition toward engineering studies.",logos.csmh,schoolLinks.csmh]]},skills:{eyebrow:"Skills",heading:"Tools and methods",groups:[["Power systems, power electronics & smart grids","Smart grids · UFLS · VSC-HVDC · Grid-forming control · Virtual Synchronous Machine (VSM) · Droop control · Newton-Raphson power flow · PV conversion · Railway traction · Wave energy · Battery systems · Electric drives"],["Control & simulation","MATLAB/Simulink · Simscape Electrical · Stateflow · Clarke transform · Park transform · dq control · FOC · PLL / SRF-PLL · PID · MPC · Numerical simulation"],["Industrial automation & SCADA","Siemens TIA Portal · Siemens PLCs · CODESYS 3.5 · GRAFCET · OpenPLC · SCADA concepts"],["Embedded & electronics","KiCad · PCB design · ESP32 · C/C++ basics · Sensors · Telemetry · RF concepts"],["Engineering software","Python · FastAPI · Streamlit · CustomTkinter · Git/GitHub · Data processing · Technical documentation"],["Standards & industrial practices","IEC 61131-3 · IEC 60204-1 · IEC 61508 · IEC 62443 · IEC 61850 · IEC 61000 · ISO 12100 · ISO 13849-1 · ISA-101 · ISA-95 / IEC 62264"]]},contact:{heading:"Systems should remain understandable when they become complex.",body:"For internships, engineering collaboration or research discussions, email is the simplest entry point."},detail:["Back to portfolio","Problem","Solution","Build path","Discussion","Reports and links"]},fr:{lang:"EN",title:"Birane DIAW",subtitle:"Futur ingénieur en systèmes électriques de puissance et commande",intro:"Élève ingénieur en Génie électrique et systèmes intelligents à l’EMSI",nav:["À propos","Projets sélectionnés","Recherche","Expérience","Contact"],research:{eyebrow:"Recherche",heading:"Manuscrit accepté",summary:"Cet article étudie comment une commande grid-forming de type machine synchrone virtuelle, appuyée par un stockage batterie couplé côté DC, peut améliorer la stabilité fréquentielle d’un système VSC-HVDC multi-terminal à forte part renouvelable. Il relie le comportement des convertisseurs, la réponse du stockage et les scénarios de perturbation, avec des hypothèses de commande explicites.",meta:"Journal of Undergraduate Research International, KFUPM · JURI-00314-2026-02 · DOI à venir",link:"Site du journal"},projects:{eyebrow:"Projets sélectionnés",heading:"Projets d’ingénierie",open:"Ouvrir la fiche projet",more:"Autres projets",moreBody:"D’autres prototypes et dépôts de code sont disponibles sur GitHub.",github:"Ouvrir GitHub"},experience:{heading:"Stages & expérience terrain",items:[["Stagiaire PFE — Maintenance & automatismes industriels","Menara Préfa · Marrakech, Maroc","Avr. — Juin 2026","Conception d’un concept AS/RS intelligent pour automatiser le changement de moules sur la presse QUADRA 10, avec séquencement GRAFCET, identification RFID, intégration automate/IHM et simulation.","TIA Portal · GRAFCET · RFID · PLCSIM · Factory I/O","menara","IEC 61131-3 · IEC 60204-1 · ISO 12100"],["Stagiaire — Bureau d’études et suivi de travaux","S4E SARL · Dakar, Sénégal","Juil. — Août 2024","Participation à un dossier d’appel d’offres EDG, dimensionnement BT avec Camelia, mise à jour de plans AutoCAD et mise en service terrain d’un transformateur 225 kV / 20 MVA à Manantali.","AutoCAD · Camelia · 225 kV · Mise en service","s4e"],["Stagiaire — Haute tension","S4E SARL · Dakar, Sénégal","Juil. — Août 2023","Observation et documentation d’installations HT, mise à jour de schémas unifilaires et application des procédures HSE lors de visites terrain au Sénégal, au Mali et en Mauritanie.","Postes HT · Schémas unifilaires · HSE","s4e","IEC 61850"]]},path:{eyebrow:"Parcours académique",heading:"Formation d’ingénieur",site:"Site de l’école",items:[["Élève ingénieur d\'État — Génie électrique & systèmes intelligents","EMSI Rabat","Oct. 2026 — Juin 2028","Cycle ingénieur orienté vers le génie électrique, les systèmes intelligents et les technologies industrielles. Le parcours relie réseaux électriques, smart grids, automatisation, supervision, systèmes embarqués et projets d’ingénierie appliquée.",logos.emsi,schoolLinks.emsi],["Bachelor en sciences et techniques — IEEA : informatique industrielle, électronique, électrotechnique et automatique","FST Marrakech · Université Cadi Ayyad","Oct. 2022 — Juin 2026","Parcours de quatre ans avec un cycle commun en mathématiques, informatique, physique et chimie, puis une spécialisation en mathématiques appliquées et une réorientation en dernière année vers le génie électrique. La formation relie aujourd’hui modélisation, informatique industrielle, électronique, électrotechnique et automatique.",logos.fst,schoolLinks.fst],["Baccalauréat S2, Sciences expérimentales","Cours Sainte Marie de Hann, Dakar","Juil. 2022","Série scientifique sénégalaise centrée sur les sciences expérimentales, les sciences physiques et les mathématiques. Elle a posé les bases du raisonnement scientifique, de l’observation, de l’analyse quantitative et du passage vers les études d’ingénierie.",logos.csmh,schoolLinks.csmh]]},skills:{eyebrow:"Compétences",heading:"Outils et méthodes",groups:[["Réseaux électriques, électronique de puissance & smart grids","Smart grids · UFLS · VSC-HVDC · Commande grid-forming · Machine synchrone virtuelle (VSM) · Commande droop · Calcul de flux Newton-Raphson · Conversion photovoltaïque · Traction ferroviaire · Énergie houlomotrice · Systèmes de batteries · Entraînements électriques"],["Commande & simulation","MATLAB/Simulink · Simscape Electrical · Stateflow · Transformée de Clarke · Transformée de Park · Commande dq · FOC · PLL / SRF-PLL · PID · MPC · Simulation numérique"],["Automatisation industrielle & SCADA","Siemens TIA Portal · Automates Siemens · CODESYS 3.5 · GRAFCET · OpenPLC · Concepts SCADA"],["Systèmes embarqués & électronique","KiCad · Conception de PCB · ESP32 · Bases C/C++ · Capteurs · Télémétrie · Concepts RF"],["Logiciels d’ingénierie","Python · FastAPI · Streamlit · CustomTkinter · Git/GitHub · Traitement de données · Documentation technique"],["Normes & pratiques industrielles","IEC 61131-3 · IEC 60204-1 · IEC 61508 · IEC 62443 · IEC 61850 · IEC 61000 · ISO 12100 · ISO 13849-1 · ISA-101 · ISA-95 / IEC 62264"]]},contact:{heading:"Les systèmes doivent rester compréhensibles même quand ils deviennent complexes.",body:"Pour un stage, une collaboration technique ou une discussion de recherche, l’email reste le point d’entrée le plus simple."},detail:["Retour au portfolio","Problème","Solution","Étapes","Discussion","Rapports et liens"]}};

function resourceLabel(label,lang){
  if(lang!=="fr")return label;
  const labels={
    "Project report":"Rapport du projet",
    "Report":"Rapport",
    "Report EN":"Rapport EN",
    "Rapport FR":"Rapport FR",
    "Live app":"Application en ligne",
    "Streamlit — primary app":"Streamlit — application principale",
    "Vercel — alternative dashboard":"Vercel — dashboard alternatif",
    "Validation evidence":"Résultats de validation",
    "GitHub":"GitHub"
  };
  return labels[label]||label;
}
function ExtLink({href,children,className=""}){const external=!href.startsWith("/")&&!href.startsWith("mailto:");return <a className={className} href={reportDownloadHref(href)} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}>{children}{external?<span aria-hidden="true"> ↗</span>:null}</a>}
function Top({t,lang,setLang,navOpen,setNavOpen}){
  const navTargets=["/#about","/#projects","/#research","/#experience","/#contact"];
  const navItems=[...t.nav.slice(0,4).map((label,i)=>({label,href:navTargets[i]})),{label:"Certifications",href:"/#certifications"},{label:t.nav[4],href:navTargets[4]}];
  return <div className="topbar">
    <a className="brand" href="/" aria-label="Birane DIAW — BD"><span className="brandMark" aria-hidden="true"><svg viewBox="0 0 88 64" width="76%" height="76%" aria-hidden="true" focusable="false" style={{display:"block",flexShrink:0}}><g stroke="currentColor" strokeWidth="5" fill="none" strokeLinejoin="miter"><path d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></g></svg></span></a>
    <nav className="topNavDesktop" aria-label={lang==="fr"?"Navigation du portfolio":"Portfolio navigation"}>
      {navItems.map(({label,href})=><a href={href} key={href}>{label}</a>)}
    </nav>
    <div className="topbarActions">
      <div className="switches"><button type="button" onClick={()=>setLang(lang==="en"?"fr":"en")}>{t.lang}</button></div>
      <button className="topbarMenuButton" type="button" aria-expanded={navOpen} aria-controls="mobile-portfolio-navigation" onClick={()=>setNavOpen(v=>!v)}>
        <span className="hamburgerIcon" aria-hidden="true"><span></span><span></span><span></span></span>
        <span className="menuLabel">{lang==="fr"?"Menu":"Menu"}</span>
      </button>
    </div>
    <nav id="mobile-portfolio-navigation" className={`topNavMobile${navOpen?" isOpen":""}`} aria-label={lang==="fr"?"Navigation mobile du portfolio":"Mobile portfolio navigation"}>
      {navItems.map(({label,href})=><a href={href} key={href} onClick={()=>setNavOpen(false)}>{label}</a>)}
    </nav>
  </div>
}
function Section({id,title,subtitle,children,cut=false}){return <section id={id} className={`section${cut?" cut":""}`}><div className="sectionHead"><h2 className="sectionTitle">{title}</h2><p className="sectionSubtitle">{subtitle}</p></div><div className="sectionBody">{children}</div></section>}

// 17 total previously reported = five featured projects + 12 archived studies.
// New featured projects increase the total automatically, without manual edits.
const archivedProjectCount=12;
const engineeringProjectTotal=archivedProjectCount+projects.length;

function AnimatedCount({value,suffix=""}){
  const[display,setDisplay]=useState(0);
  useEffect(()=>{
    let frame=0;
    const duration=700;
    const started=performance.now();
    const tick=(now)=>{
      const progress=Math.min(1,(now-started)/duration);
      const eased=1-Math.pow(1-progress,3);
      setDisplay(Math.round(value*eased));
      if(progress<1) frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return()=>cancelAnimationFrame(frame);
  },[value]);
  return <>{display}{suffix}</>;
}

function ProfileStats({lang,experienceCount}){
  const metrics=[
    {value:engineeringProjectTotal,suffix:"+",label:lang==="fr"?"Projets d’ingénierie":"Engineering projects"},
    {value:Object.keys(researchPublications).length,suffix:"",label:lang==="fr"?"Publications de recherche":"Research publications"},
    {value:experienceCount,suffix:"",label:lang==="fr"?"Expériences d’ingénierie":"Engineering experiences"}
  ];
  return <dl className="profileStats">{metrics.map(metric=><div className="profileStat" key={metric.label}><dt><AnimatedCount value={metric.value} suffix={metric.suffix}/></dt><dd>{metric.label}</dd></div>)}</dl>
}

function Home({t,lang}){const [filter,setFilter]=useState("all");const reduced=useReducedMotion();const categories={"smartsense":["control","automation"],"ufls-smartgrid":["power","control"],"wave-energy-conversion":["power","control"],"railway-traction-25kv":["power","control"],"digital-twin-liion-battery":["power","twin"],"digital-twin-electric-drive":["control","twin"]};return <>
    <header className="hero heroReveal" id="top">
      <div className="heroPanel heroPrimaryPanel">
        <div className="heroKicker">
          <span>{lang==="fr"?"PORTFOLIO · GÉNIE ÉLECTRIQUE":"PORTFOLIO · ELECTRICAL ENGINEERING"}</span>
        </div>
        <h1>{t.title}</h1>
        <p className="lead">{t.subtitle}</p>
        <p className="introCopy">{t.intro}</p>
        <a href="/univers" className="heroUniverseLink">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10M7.5 4.5l9 5v5"/></svg>
          <span>{lang==="fr"?"Explorer mon univers d’ingénierie":"Explore my engineering world"}</span>
        </a>
        <a href="#certifications" className="heroCertificationLink" style={{display:"inline-flex",alignItems:"center",gap:10,marginTop:18,border:"1px solid currentColor",padding:"11px 15px",fontSize:12,fontWeight:800,letterSpacing:".04em",textTransform:"uppercase",textDecoration:"none"}}>{lang==="fr"?"Certifications & formations":"Certifications & Training"} <span aria-hidden="true">↗</span></a>
        <a className="heroScrollCue" href="#about" aria-label={lang==="fr"?"Découvrir le portfolio":"Explore the portfolio"}>
          <span>{lang==="fr"?"Découvrir":"Explore"}</span><span aria-hidden="true">↓</span>
        </a>
      </div>

      <aside className="heroPanel heroProfilePanel" aria-label={lang==="fr"?"Profil et disponibilité":"Profile and availability"}>
        <span className="heroIdentityStack">
          <span className="senegalMark">
            <svg className="senegalFlag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
              <rect x="0" y="0" width="10" height="20" fill="#00853F"/>
              <rect x="10" y="0" width="10" height="20" fill="#FDEF42"/>
              <rect x="20" y="0" width="10" height="20" fill="#E31B23"/>
              <polygon fill="#00853F" points="15,5.2 16.2,8.8 20,8.8 16.9,11 18.1,14.6 15,12.4 11.9,14.6 13.1,11 10,8.8 13.8,8.8"/>
            </svg>
            <span><span className="identityLead">ORIGINALLY FROM</span> — DAKAR, SENEGAL, WEST AFRICA</span>
          </span>
          <span className="moroccoMark">
            <svg className="moroccoFlag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">
              <rect x="0" y="0" width="30" height="20" fill="#C1272D"/>
              <polygon points="15,4.2 16.7,9.1 21.9,9.2 17.8,12.2 19.3,17 15,14.1 10.7,17 12.2,12.2 8.1,9.2 13.3,9.1"
                fill="none" stroke="#006233" stroke-width="1.15" stroke-linejoin="round"/>
            </svg>
            <span><span className="identityLead">BASED IN</span> — RABAT, MOROCCO, NORTH AFRICA</span>
          </span>
        </span>

        <div className="availabilityBar" aria-label={lang==="fr"?"Disponibilités":"Availability"}>
          <span className="availabilityDot" aria-hidden="true"></span>
          <div className="availabilityCopy">
            <span className="availabilityLabel">{lang==="fr"?"DISPONIBLE À L’INTERNATIONAL POUR":"AVAILABLE WORLDWIDE FOR"}</span>
            <strong className="availabilityValue">{lang==="fr"?"STAGES · COLLABORATIONS DE RECHERCHE · FELLOWSHIPS":"INTERNSHIPS · RESEARCH COLLABORATIONS · FELLOWSHIPS"}</strong>
          </div>
        </div>
      </aside>

    </header>

    <Section id="about" title={lang==="fr"?"À propos":"About"} subtitle={lang==="fr"?"Profil d’ingénierie":"Engineering profile"}>
      <div className="aboutGrid">
        <div className="aboutStatement motionItem">
          <p>{lang==="fr"?"Je suis élève ingénieur en quatrième année de Génie électrique et systèmes intelligents à l’EMSI, au Maroc. Mes intérêts couvrent les réseaux électriques, l’électronique de puissance, l’électrification, la commande avancée, l’automatisation industrielle et l’IA appliquée, avec un intérêt pour la modélisation, la conception et la commande de systèmes électriques et électromécaniques complexes.":"I’m a fourth-year Electrical Engineering and Intelligent Systems student at EMSI, Morocco. My interests span power systems, power electronics, electrification, advanced control, industrial automation and applied AI, with a focus on modelling, design and control of complex electrical and electromechanical systems."}</p>
        </div>
        <ProfileStats lang={lang} experienceCount={sharedCopy[lang].experience.items.length}/>
      </div>
      <a className="educationStrip motionItem" href="https://emsi.ma/" target="_blank" rel="noreferrer" aria-label={lang==="fr"?"École Marocaine des Sciences de l’Ingénieur — site officiel":"École Marocaine des Sciences de l’Ingénieur — official website"}>
        <span className="educationLogo" aria-hidden="true"><img src="https://emsi.ma/wp-content/uploads/2024/03/favicon.svg" alt=""/></span>
        <span className="educationCopy">
          <span className="educationEyebrow">{lang==="fr"?"FORMATION ACTUELLE":"CURRENT EDUCATION"}</span>
          <strong>École Marocaine des Sciences de l’Ingénieur · Rabat</strong>
          <span>{lang==="fr"?"Génie Électrique & Systèmes Intelligents":"Electrical Engineering & Intelligent Systems"}</span>
        </span>
        <span className="educationArrow" aria-hidden="true">↗</span>
      </a>
    </Section>

    <Section id="projects" title={lang==="fr"?"Projets sélectionnés":"Selected Projects"} subtitle={lang==="fr"?`Une sélection parmi plus de ${engineeringProjectTotal} projets`:`A selection from ${engineeringProjectTotal}+ engineering projects`}>
      <div className="workList premiumWorkGrid">
        <article className="workRow motionItem" key="aerovolt-preview" id="aerovolt-preview">
          <div className="workRowIndex">01</div>
          <div className="workRowMain">
            <p className="workField">{lang==="fr"?"Électrification aéronautique · Systèmes de puissance":"Aircraft electrification · Electrical power systems"}<span className="workProgressLabel aeroOngoing" aria-label={lang==="fr"?"Projet en cours":"Project ongoing"}><span className="aeroOngoingDot" aria-hidden="true"/>{lang==="fr"?"EN DÉVELOPPEMENT":"IN DEVELOPMENT"}</span></p>
            <h3>AeroVolt — Aircraft Electrification</h3>
          </div>
          <div className="aeroPreviewSummary"><p className="workRowSummary">{lang==="fr"?"Projet en cours pour le MathWorks Global Student Challenge 2026 (sujet 200). Un premier modèle intégré sous Simulink/Simscape permet d’étudier les architectures électriques embarquées, le stockage et la continuité d’alimentation. Les simulations initiales sont réalisées ; la commande et la validation se poursuivent.":"Ongoing project for the MathWorks Global Student Challenge 2026 (Project 200). An initial integrated Simulink/Simscape model explores aircraft electrical architectures, energy storage and power continuity. Initial simulations have been run; control development and validation are ongoing."}</p>
            <div className="aeroEarlyResults">
              <p className="aeroResultsLabel">{lang==="fr"?"Premiers résultats · Simulation · 30 nov. 2026":"First results · Simulation · Nov. 30, 2026"}</p>
              <p>{lang==="fr"?"Profil de mission simulé de 75 km — énergie consommée à service modélisé égal :":"75 km simulated mission — energy consumption at equal modeled service:"}</p>
              <dl className="aeroResultsGrid">
                {[["DC","216.65"],["AC","219.64"],[lang==="fr"?"Mixte":"Mixed","218.50"]].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{lang==="fr"?value.replace(".",","):value} <small>kWh</small></dd></div>)}
              </dl>
              <p>{lang==="fr"?"En simulation de double perte de source, tension minimale des deux zones 28 V : 26,84 / 26,85 V.":"In a simulated double source-loss scenario, minimum voltage across the two 28 V zones: 26.84 / 26.85 V."}</p>
              <p className="aeroResultsNote">{lang==="fr"?"Résultats provisoires, dépendants du modèle et susceptibles d’évoluer. Validation matérielle non réalisée.":"Preliminary, model-dependent results; subject to revision. No hardware validation yet."}</p>
            </div>
          </div>
          <style>{`
            #aerovolt-preview .aeroOngoing{display:inline-flex;align-items:center;gap:6px;color:#b45309;font-weight:800;white-space:nowrap}
            #aerovolt-preview .aeroOngoingDot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#f97316;flex:none;animation:aeroOngoingPulse 1.8s ease-in-out infinite}
            @keyframes aeroOngoingPulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(249,115,22,.25)}50%{opacity:.4;box-shadow:0 0 0 4px rgba(249,115,22,.10)}}
            @media(prefers-reduced-motion:reduce){#aerovolt-preview .aeroOngoingDot{animation:none}}
            #aerovolt-preview .aeroPreviewSummary{min-width:0}
            #aerovolt-preview .aeroEarlyResults{margin-top:12px;padding-top:10px;border-top:1px solid rgba(127,127,127,.3);font-size:12px;line-height:1.5}
            #aerovolt-preview .aeroEarlyResults p{margin:0 0 7px}
            #aerovolt-preview .aeroResultsLabel{font-weight:750;text-transform:uppercase;letter-spacing:.04em}
            #aerovolt-preview .aeroResultsGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:8px 0 10px}
            #aerovolt-preview .aeroResultsGrid div{border-left:2px solid #f97316;padding-left:6px;min-width:0}
            #aerovolt-preview .aeroResultsGrid dt{font-size:10px;font-weight:700}
            #aerovolt-preview .aeroResultsGrid dd{margin:0;font-size:14px;font-weight:800;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
            #aerovolt-preview .aeroResultsGrid small{font-size:10px;font-weight:500}
            #aerovolt-preview .aeroResultsNote{font-size:11px;opacity:.82}
          `}</style>
          <div className="workRowMeta">
            <div className="projectTags" aria-label={lang==="fr"?"Compétences et logiciels":"Skills and software"}>
              <span className="projectTag">{lang==="fr"?"Systèmes de puissance":"Power systems"}</span>
              <span className="projectTag">{lang==="fr"?"Électronique de puissance":"Power electronics"}</span>
              <span className="projectTag toolTag">MATLAB / Simulink</span>
            </div>
            <p className="workField">{lang==="fr"?"Premier aperçu · Dépôt privé":"Early preview · Private repository"}</p>
            <ExtLink href="https://github.com/mathworks/MATLAB-Simulink-Challenge-Project-Hub/tree/main/projects/Electrification%20of%20Aircraft" className="workRowLink">{lang==="fr"?"Sujet officiel MathWorks":"MathWorks challenge brief"}</ExtLink>
          </div>
        </article>
        <div className="premiumFilters" aria-label={lang==="fr"?"Filtrer les projets":"Filter projects"}>{[["all",lang==="fr"?"Tous":"All"],["power",lang==="fr"?"Puissance":"Power systems"],["control",lang==="fr"?"Commande":"Control"],["automation",lang==="fr"?"Automatisation":"Automation"],["twin",lang==="fr"?"Jumeaux numériques":"Digital twins"]].map(([id,label])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div>
        {projects.map((p,index)=>({p,index})).filter(({p})=>filter==="all"||categories[p.slug]?.includes(filter)).map(({p,index})=><article className="workRow motionItem premiumProjectCard" key={p.slug}>
          {p.image&&<a className="premiumProjectVisual" href={"/projects/"+p.slug} aria-label={p.title}><motion.img src={p.image} alt={p.title} loading="lazy" decoding="async" whileHover={reduced?undefined:{scale:1.025}} transition={{duration:.35,ease:"easeOut"}}/></a>}
          <p className="premiumVisualCaption">{p.slug==="smartsense"?(lang==="fr"?"Vue CAO originale":"Original CAD view"):(lang==="fr"?"Illustration conceptuelle originale":"Original concept illustration")}</p>
          <div className="workRowIndex">{String(index+2).padStart(2,"0")}</div>
          <div className="workRowMain">
            <p className="workField">{p.field[lang]}{p.stage ? <span className="workProgressLabel">{p.stage[lang]}</span> : null}</p>
            <h3><ExtLink href={`/projects/${p.slug}`} className="titleLink">{p.title}</ExtLink></h3>
          </div>
          <p className="workRowSummary">{p.body[lang]}</p>
          <div className="workRowMeta">
            <div className="projectTags" aria-label={lang==="fr"?"Compétences et logiciels":"Skills and software"}>
              {projectTags[p.slug]?.skills[lang].slice(0,2).map(tag=><span className="projectTag" key={`skill-${tag}`}>{tag}</span>)}
              {projectTags[p.slug]?.tools.slice(0,1).map(tag=><span className="projectTag toolTag" key={`tool-${tag}`}>{tag}</span>)}
            </div>
            {sceneForProject(p.slug) && <a className="workAnimationLink" href={`/univers#${sceneForProject(p.slug).id}`} aria-label={`${lang==="fr"?"Animation 3D":"3D animation"} — ${p.title}`}>{lang==="fr"?"Animation 3D interactive":"Interactive 3D animation"}</a>}
            <ExtLink href={`/projects/${p.slug}`} className="workRowLink">{lang==="fr"?"Ouvrir l’étude de cas":"Open case study"} <span aria-hidden="true">↗</span></ExtLink>
          </div>
        </article>)}
      </div>
      <div className="workArchive motionItem">
        <div><strong><AnimatedCount value={engineeringProjectTotal} suffix="+"/></strong><span>{lang==="fr"?"projets d’ingénierie":"engineering projects"}</span></div>
        <p>{lang==="fr"?"Cette page n’en montre qu’une sélection. Le reste est disponible sur GitHub.":"This page shows only a selection. More projects are available on GitHub."}</p>
        <ExtLink href={github}>{lang==="fr"?"Explorer GitHub":"Explore GitHub"}</ExtLink>
      </div>
    </Section>

    <Section id="research" title={lang==="fr"?"Recherche":"Research"} subtitle={lang==="fr"?"Publications sélectionnées":"Selected publications"}>
      <div className="researchList">
        {Object.entries(researchPublications).map(([slug,publication])=><article key={slug} className={`researchFeature motionItem ${publication.key}Publication`}>
          <div className="researchBrand"><a href={publication.publisherUrl} target="_blank" rel="noreferrer"><img src={publication.logo} alt={publication.logoAlt}/></a></div>
          <div className="researchContent">
            <p className="meta">{publication.key==="juri"?publication.status[lang]:publication.type[lang]+" · "+publication.status[lang]}</p>
            <h3>{publication.title}</h3>
            <ExtLink href={`/research/${slug}`} className="abstractPageLink">{lang==="fr"?"Voir l’abstract":"View abstract"} <span aria-hidden="true">↗</span></ExtLink>
            <p className="journal">{publication.key==="juri"?t.research.meta:publication.venue[lang]}</p>
            <nav className="researchActions">
              <ExtLink href={publication.publisherUrl}>{publication.key==="juri"?t.research.link:publication.publisherLabel[lang]}</ExtLink>
              <ExtLink href={orcid}>ORCID 0009-0003-4015-7854</ExtLink>
            </nav>
          </div>
        </article>)}
      </div>
    </Section>

    <Section id="experience" title={lang==="fr"?"Expérience":"Experience"} subtitle={t.experience.heading}>
      <div className="experienceList">{sharedCopy[lang].experience.items.map(([role,company,date,description,tags,logoKey,standards,id])=><article id={id} className="experienceItem motionItem" key={id}>
        <span className="experienceDate">{date}</span>
        <div className="experienceContent">
          <div className="experienceHeader"><div><h3>{role}</h3><p className="experienceMeta">{company}</p></div><div className={`experienceLogo ${logoKey==="menara"?"menaraLogo":"s4eLogo"}`}><img src={experienceLogos[logoKey]} alt={`${company.split(" · ")[0]} logo`}/></div></div>
          {description.split("\n\n").map(paragraph=><p className="experienceBody" key={paragraph}>{paragraph}</p>)}{logoKey==="menara"?<MenaraMotion lang={lang}/>:null}
          <div className="experienceTags">{tags.split(" · ").slice(0,5).map(tag=><span className="experienceTag" key={tag}>{tag}</span>)}{standards?.split(" · ").slice(0,2).map(tag=><span className="experienceTag standardTag" key={`standard-${tag}`}>{tag}</span>)}</div>
        </div>
      </article>)}</div>
    </Section>


    <Section id="certifications" title={lang==="fr"?"Certifications & formations":"Certifications & Training"} subtitle={lang==="fr"?"Attestations, formations validées et apprentissages en cours":"Verified certificates, completed programmes and ongoing learning"}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(min(100%, 340px), 1fr))",gap:16}}>
        {[
          {title:"AI Foundations: How Artificial Intelligence Works",issuer:"IBM · Coursera",date:"19 Nov 2026",frDate:"19 nov. 2026",kind:"course",verify:"https://coursera.org/verify/EVF66W43MKQA",pdf:"/certificates/IBM_AI_Foundations_2026.pdf"},
          {title:"Explore Electrical Engineering Job Simulation",issuer:"GE Aerospace · Forage",date:"10 Jun 2026",frDate:"10 juin 2026",kind:"simulation",pdf:"/certificates/GE_Aerospace_Forage_2026.pdf"},
          {title:"Engineering for New Energy Job Simulation",issuer:"APA Group · Forage",date:"11 Jun 2026",frDate:"11 juin 2026",kind:"simulation",pdf:"/certificates/APA_Group_Forage_2026.pdf"},
          {title:"EF SET English Certificate · C2 Proficient (71/100)",issuer:"EF SET",date:"29 Mar 2026",frDate:"29 mars 2026",kind:"language",verify:"https://cert.efset.org/gkZ4r8",pdf:"/certificates/EF_SET_C2_2026.pdf"},
          {title:"Python Programming",issuer:"GoMyCode",date:"Feb 2024",frDate:"févr. 2024",kind:"course",pdf:"/certificates/GoMyCode_Python_2024.pdf"},
        ].map((cert)=>(
          <article key={cert.title} className="motionItem" style={{border:"1px solid #c8cdd2",padding:"22px",background:"#fff",display:"flex",flexDirection:"column",gap:12,minHeight:205}}>
            <span style={{fontSize:11,fontWeight:800,textTransform:"uppercase",letterSpacing:1,color:"#b64b10"}}>{cert.kind==="simulation"?(lang==="fr"?"Simulation professionnelle · Terminée":"Job simulation · Completed"):cert.kind==="language"?(lang==="fr"?"Certification linguistique":"Language certificate"):(lang==="fr"?"Formation terminée":"Completed course")}</span>
            <h3 style={{fontSize:"clamp(18px, 2vw, 23px)",lineHeight:1.2,margin:0,color:"#171b21"}}>{cert.title}</h3>
            <p style={{fontSize:13,color:"#505c68",margin:0}}>{cert.issuer} · {lang==="fr"?cert.frDate:cert.date}</p>
            <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:"auto",fontSize:13,fontWeight:700}}>
              {cert.pdf&&<a href={cert.pdf} download style={{color:"#9b3f09",textDecoration:"underline"}}>{lang==="fr"?"Télécharger le PDF":"Download PDF"}</a>}
              {cert.verify&&<a href={cert.verify} target="_blank" rel="noopener noreferrer" style={{color:"#273b52",textDecoration:"underline"}}>{lang==="fr"?"Vérifier l’attestation":"Verify credential"}</a>}
              {!cert.pdf&&!cert.verify&&<span style={{color:"#67717b",fontWeight:500}}>{lang==="fr"?"Justificatif à ajouter":"PDF evidence pending"}</span>}
              {!cert.pdf&&cert.verify&&<span style={{color:"#67717b",fontWeight:500}}>{lang==="fr"?"PDF à ajouter":"PDF pending"}</span>}
            </div>
          </article>
        ))}
        <article className="motionItem" style={{border:"1px solid #c8cdd2",padding:"22px",background:"#fff",display:"flex",flexDirection:"column",gap:12,minHeight:205}}>
          <span style={{fontSize:11,fontWeight:800,textTransform:"uppercase",letterSpacing:1,color:"#b64b10"}}>{lang==="fr"?"Formation terminée":"Completed course"}</span>
          <h3 style={{fontSize:"clamp(18px, 2vw, 23px)",lineHeight:1.2,margin:0,color:"#171b21"}}>Sensors and Sensor Circuit Design</h3>
          <p style={{fontSize:13,color:"#505c68",margin:0}}>University of Colorado Boulder · Coursera · {lang==="fr"?"19 nov. 2026":"19 Nov 2026"}</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:"auto",fontSize:13,fontWeight:700}}>
            <a href="/certificates/Colorado_Boulder_Sensors_Circuit_Design_2026.pdf" download style={{color:"#9b3f09",textDecoration:"underline"}}>{lang==="fr"?"Télécharger le PDF":"Download PDF"}</a>
            <a href="https://coursera.org/verify/C1MTKZR9DOY3" target="_blank" rel="noopener noreferrer" style={{color:"#273b52",textDecoration:"underline"}}>{lang==="fr"?"Vérifier l’attestation":"Verify credential"}</a>
          </div>
        </article>
      </div>
    </Section>

    <Section id="software" title={lang==="fr"?"Logiciels d’ingénierie":"Engineering Software"} subtitle={lang==="fr"?"Environnements techniques & outils de travail":"Engineering environments & work tools"}>
      <div className="softwareGroups">
        {softwareGroups.map(group=><article className="softwareGroup motionItem" key={group.key}>
          <h3 className="softwareGroupTitle">{group.title[lang]}</h3>
          <div className="softwareList">
            {group.items.map(item=><div className="softwareItem" key={item.name}>
              <span className={`softwareLogo${item.fit?` is-${item.fit}`:""}`} aria-hidden="true"><img src={item.logo} alt=""/></span>
              <span className="softwareName">{item.name}{item.primary?` (${lang==="fr"?"environnement principal":"main environment"})`:""}</span>
            </div>)}
          </div>
        </article>)}
      </div>
    </Section>

    <EventsSection lang={lang}/>

    <footer id="contact" className="footer motionSection">
      <div className="footerIndex">07</div>
      <h2 className="footerSectionTitle">Contact</h2>
      <div className="footerContactGrid">
        <div><h3 className="footerHeadline">{t.contact.heading}</h3><span className="footerIntro">{t.contact.body}</span></div>
        <div className="contactDetails">
          <div className="contactDetail"><span className="contactLabel">{lang==="fr"?"Localisation":"Location"}</span><div className="contactValue">{lang==="fr"?"Rabat, Maroc / Dakar, Sénégal":"Rabat, Morocco / Dakar, Senegal"}</div></div>
          <div className="contactDetail"><span className="contactLabel">Email</span><div className="contactValue"><a href={mail}>diawbirane10@gmail.com</a></div></div>
        </div>
      </div>
      <section className="jotformContact" aria-labelledby="jotform-contact-title">
        <div className="jotformContactCopy">
          <span className="jotformContactEyebrow">{lang==="fr"?"MESSAGE DIRECT":"DIRECT MESSAGE"}</span>
          <h3 id="jotform-contact-title">{lang==="fr"?"Écrivez-moi.":"Send a message."}</h3>
          <p>{lang==="fr"?"Pour un projet, un stage ou une collaboration de recherche, laissez-moi quelques mots.":"For a project, internship or research collaboration, feel free to leave a note."}</p>
          <a href="https://form.jotform.com/263254975530058" target="_blank" rel="noopener noreferrer">
            {lang==="fr"?"Ouvrir le formulaire séparément":"Open the form in a new tab"}
            <span aria-hidden="true"> ↗</span>
          </a>
        </div>
        <div className="jotformContactFrame">
          <iframe
            src="https://form.jotform.com/263254975530058"
            title={lang==="fr"?"Formulaire de contact pour Birane Diaw":"Contact form for Birane Diaw"}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
      <div className="footerBottom">
        <a className="footerBrand" href="#top" aria-label={lang==="fr"?"Retour en haut":"Back to top"}><span className="footerOmega" aria-hidden="true"><svg viewBox="0 0 88 64" width="76%" height="76%" aria-hidden="true" focusable="false" style={{display:"block",flexShrink:0}}><g stroke="currentColor" strokeWidth="5" fill="none" strokeLinejoin="miter"><path d="M8 54 V10 H26 L38 21 L26 32 H8 M26 32 L40 43 L26 54 H8"/><path d="M49 10 H62 L79 27 V37 L62 54 H49 V10"/></g></svg></span></a>
        <nav className="contactLinks" aria-label="Professional profiles">
          <a href={mail} aria-label="Email">
            <span className="contactIcon brandIcon gmailIcon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <path fill="#4285F4" d="M6 38V16.5l8 6.1V38H6Z"/>
                <path fill="#34A853" d="M34 38V22.6l8-6.1V38h-8Z"/>
                <path fill="#EA4335" d="M6 16.5V11c0-3.1 3.6-4.9 6.1-3L24 17l11.9-9c2.5-1.9 6.1-.1 6.1 3v5.5l-18 13.7L6 16.5Z"/>
                <path fill="#FBBC04" d="M34 22.6 42 16.5v-5.2l-8 6.1v5.2Z"/>
                <path fill="#C5221F" d="M6 11.3v5.2l8 6.1v-5.2l-8-6.1Z"/>
              </svg>
            </span>
            <span>Email</span>
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <span className="contactIcon brandIcon linkedinIcon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="22" fill="#0A66C2"/>
                <path fill="#fff" d="M16.2 19.4h-5.1V35h5.1V19.4Zm-2.5-7.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM35.9 26c0-4.8-2.6-7-6.1-7-2.8 0-4.1 1.6-4.8 2.7v-2.3h-5.1V35H25v-7.7c0-2 .4-4 3-4 2.6 0 2.7 2.5 2.7 4.2V35h5.1l.1-9Z"/>
              </svg>
            </span>
            <span>LinkedIn</span>
          </a>
          <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <span className="contactIcon brandIcon githubIcon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="22" fill="#000"/>
                <path fill="#fff" d="M24 10.5A13.5 13.5 0 0 0 19.7 36.8c.7.1.9-.3.9-.7v-2.6c-4 .9-4.9-1.7-4.9-1.7-.6-1.7-1.6-2.2-1.6-2.2-1.3-.9.1-.9.1-.9 1.5.1 2.2 1.5 2.2 1.5 1.3 2.2 3.4 1.6 4.2 1.2.1-.9.5-1.6.9-2-3.2-.4-6.6-1.6-6.6-7.2 0-1.6.6-2.9 1.5-4-.2-.4-.7-1.9.1-4 0 0 1.2-.4 4.1 1.5a14 14 0 0 1 7.4 0c2.8-1.9 4-1.5 4-1.5.8 2.1.3 3.6.2 4 .9 1.1 1.5 2.4 1.5 4 0 5.6-3.4 6.8-6.7 7.2.5.5 1 1.4 1 2.8v4c0 .4.2.8.9.7A13.5 13.5 0 0 0 24 10.5Z"/>
              </svg>
            </span>
            <span>GitHub</span>
          </a>
          <a href={x} target="_blank" rel="noreferrer" aria-label="X">
            <span className="contactIcon brandIcon xIcon" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <rect x="2" y="2" width="44" height="44" rx="2" fill="#fff"/>
                <path fill="#11161C" d="M31.2 10h6.5L27 22.2 39.5 38H29.7l-7.6-9.8L13.5 38H7l11.9-13.6L6.9 10h10.1l6.8 8.7L31.2 10Zm-2.3 25.2h3.6L15.1 12.6h-3.9l17.7 22.6Z"/>
              </svg>
            </span>
            <span>X</span>
          </a>
          <a href={orcid} target="_blank" rel="noreferrer" aria-label="ORCID">
            <span className="contactIcon brandIcon orcidIcon" aria-hidden="true">
              <img src="https://commons.wikimedia.org/wiki/Special:Redirect/file/ORCID_iD.svg" alt=""/>
            </span>
            <span>ORCID</span>
          </a>
        </nav>
      </div>
    </footer>
  </>
}
function ResearchDetail({publication,lang}){return <>
  <header className="projectHero researchHero">
    <ExtLink href="/#research">{lang==="fr"?"← Retour à Research":"← Back to Research"}</ExtLink>
    <p>{publication.type[lang]} · {publication.status[lang]}</p>
    <h1>{publication.title}</h1>
    <h2>{publication.venue[lang]}</h2>
    <div className="researchDetailBrand"><img src={publication.logo} alt={publication.logoAlt}/></div>
  </header>
  <ResearchMotion kind={publication.key} lang={lang}/>
  <section className="detailGrid researchDetailGrid">
    <article className="wide researchAbstractArticle">
      <div className="abstractFrame">
        <div className="abstractFrameHeader">
          <span className="abstractKicker">{lang==="fr"?"Résumé":"Abstract"}</span>
        </div>
        <div className="researchAbstractBody">{publication.abstract[lang]}</div>
      </div>
    </article>
    <article className="wide">
      <p>{lang==="fr"?"Publication & profils":"Publication & profiles"}</p>
      <nav className="inline">
        <ExtLink href={publication.publisherUrl}>{publication.publisherLabel[lang]}</ExtLink>
        <ExtLink href={orcid}>ORCID 0009-0003-4015-7854</ExtLink>
      </nav>
    </article>
  </section>
</>}
function ProjectDetail({project,t,lang}) {
  const [activeImage,setActiveImage]=useState(null);
  useEffect(()=>{
    if(!activeImage)return;
    const onEscape=(event)=>{if(event.key==="Escape")setActiveImage(null);};
    window.addEventListener("keydown",onEscape);
    return ()=>window.removeEventListener("keydown",onEscape);
  },[activeImage]);
  return <><header className="projectHero"><ExtLink href="/">{t.detail[0]}</ExtLink><p>{project.no} · {project.field[lang]}{project.stage ? <span className="projectStageLabel">{project.stage[lang]}</span> : null}</p><h1>{project.title}</h1><h2>{project.body[lang]}</h2>{sceneForProject(project.slug) && <a className="projectAnimationLink" href={`/univers#${sceneForProject(project.slug).id}`}>{lang==="fr"?"Explorer l’animation 3D":"Explore the 3D animation"}</a>}{projectTags[project.slug]?.standards?.length?<div className="caseStudyStandards" aria-label={lang==="fr"?"Normes de référence":"Reference standards"}>{projectTags[project.slug].standards.map(tag=><span className="projectTag standardTag" key={tag}>{tag}</span>)}</div>:null}</header>{sceneForProject(project.slug)?<ProjectMotion key={project.slug} slug={project.slug} lang={lang}/>:null}{project.image?<figure className={project.gallery?.length?"projectVisual smartSenseLeadVisual motionSection":"projectVisual motionSection"}><div className="projectVisualFrame">{project.gallery?.length?
  <button type="button" className="smartSenseCoverOpen" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})} aria-label={lang==="fr"?"Agrandir la vue PCB principale":"Enlarge main PCB view"}>
    <img src={project.image} alt={project.title}/>
  </button>:
  <img src={project.image} alt={project.title}/>
}</div><figcaption><span>{project.slug==="smartsense" ? (lang==="fr"?"VUE CAO DU PCB":"PCB CAD VIEW") : project.stage ? (lang==="fr"?"VUE CAO DU PROTOTYPE":"PROTOTYPE CAD VIEW") : (lang==="fr"?"VUE CONCEPTUELLE DU PROJET":"PROJECT CONCEPT VIEW")}</span><p>{project.visualNote?.[lang]}</p></figcaption></figure>:null}{project.gallery?.length ? <section className="smartSenseGallery motionSection" aria-label={lang==="fr"?"Schémas électroniques, PCB et mécanique":"Electronics schematics, PCB and mechanical design"}>
  <div className="smartSenseGalleryHeading">
    <p className="category">{lang==="fr"?"DOCUMENTATION DE CONCEPTION":"ENGINEERING DESIGN DOCUMENTATION"}</p>
    <h2>{lang==="fr"?"Schémas électroniques et routage PCB":"Electronic schematics & PCB layout"}</h2>
    <p>{lang==="fr"?"Vues issues des fichiers CAO KiCad. Elles illustrent la conception en cours et ne constituent pas des photographies du matériel fabriqué.":"Figures derived from KiCad CAD files. These document ongoing design, not photographs of assembled hardware."}</p>
  </div>
  <div className="smartSenseGalleryGrid">
    <figure className="smartSenseGalleryItem smartSenseCoverCard">
      <button type="button" className="smartSenseImageOpen" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})} aria-label={lang==="fr"?"Agrandir l'aperçu PCB principal":"Enlarge main PCB preview"}>
        <img src={project.image} alt={project.title} loading="lazy" decoding="async"/>
      </button>
      <figcaption><span>01</span><span className="smartSenseGalleryCaption">{lang==="fr"?"PCB V1 — vue générale CAO":"PCB V1 — CAD design overview"}</span>
        <button type="button" className="smartSenseFullsizeLink" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})}>{lang==="fr"?"Ouvrir en grand":"View full size"} ↗</button>
      </figcaption>
    </figure>
    {project.gallery.map((item,index)=><figure className={`smartSenseGalleryItem${index < 2 ? " is-diagram" : ""}${index === 1 ? " is-hierarchy" : ""}`} key={item.src}>
      <button type="button" className="smartSenseImageOpen" onClick={()=>setActiveImage({src:item.src,caption:item.caption[lang]})} aria-label={item.caption[lang]}>
        <img src={item.src} alt={item.caption[lang]} loading="lazy" decoding="async"/>
      </button>
      <figcaption><span>{String(index+2).padStart(2,"0")}</span><span className="smartSenseGalleryCaption">{item.caption[lang]}</span><button type="button" className="smartSenseFullsizeLink" onClick={()=>setActiveImage({src:item.src,caption:item.caption[lang]})}>{lang==="fr"?"Ouvrir en grand":"View full size"} ↗</button></figcaption>
      {index === 1 && project.hierarchyGroups?.length ? (
        <div className="smartSenseMobileHierarchy" aria-label={lang==="fr"?"Liste complète des sous-schémas KiCad":"Full list of KiCad schematic sheets"}>
          <p className="smartSenseMobileIntro">{lang==="fr"
            ?"28 feuilles réelles du projet KiCad, regroupées par fonction pour une lecture confortable sur téléphone."
            :"28 actual KiCad project sheets, grouped by function for mobile readability."}</p>
          {project.hierarchyGroups.map(group=><section className="smartSenseMobileSheetGroup" key={group.title.en}>
            <h3>{group.title[lang]}</h3>
            <ul>{group.sheets.map(sheet=><li key={sheet}>{sheet}</li>)}</ul>
          </section>)}
        </div>
      ) : null}
    </figure>)}
  </div>
</section> : null}{activeImage&&(
  <div className="smartSenseLightbox" role="dialog" aria-modal="true" aria-label={lang==="fr"?"Aperçu du schéma":"Image preview"}>
    <button type="button" className="smartSenseLightboxBackdrop" onClick={()=>setActiveImage(null)} aria-label={lang==="fr"?"Fermer l'aperçu":"Close preview"}/>
    <div className="smartSenseLightboxPanel">
      <button type="button" className="smartSenseLightboxClose" onClick={()=>setActiveImage(null)} aria-label={lang==="fr"?"Fermer":"Close"}>×</button>
      <div className="smartSenseLightboxImage"><img src={activeImage.src} alt={activeImage.caption}/></div>
      <p className="smartSenseLightboxCaption">{activeImage.caption}</p>
    </div>
  </div>
)}<section className="detailGrid"><article><p>{t.detail[1]}</p><h2>{project.problem[lang]}</h2></article><article><p>{t.detail[2]}</p><h2>{project.solution[lang]}</h2></article><article><p>{t.detail[3]}</p><ol>{project.steps[lang].map(s=><li key={s}>{s}</li>)}</ol></article><article><p>{t.detail[4]}</p><h2>{project.discussion[lang]}</h2></article><article className="wide"><p>{t.detail[5]}</p><nav className="inline">{project.links.map(([label,href])=><ExtLink href={href} key={label}>{resourceLabel(label,lang)}</ExtLink>)}</nav></article></section></>}
export default function Portfolio(){const pathname=usePathname();const[lang,setLang]=useState("en");const[navOpen,setNavOpen]=useState(false);useEffect(()=>{setLang(readLanguage());document.documentElement.dataset.theme="light"},[]);useEffect(()=>{document.documentElement.dataset.theme="light";document.documentElement.lang=lang;saveLanguage(lang)},[lang]);useEffect(()=>{setNavOpen(false)},[pathname]);const t=useMemo(()=>copy[lang],[lang]);const projectSlug=pathname?.startsWith("/projects/")?pathname.split("/projects/")[1]?.split("/")[0]:null;const researchSlug=pathname?.startsWith("/research/")?pathname.split("/research/")[1]?.split("/")[0]:null;const project=projects.find(p=>p.slug===projectSlug);const publication=researchSlug?researchPublications[researchSlug]:null;return <main className={`site${!project&&!publication?" premiumHome":""}`}><Top t={t} lang={lang} setLang={setLang} navOpen={navOpen} setNavOpen={setNavOpen}/>{project?<ProjectDetail project={project} t={t} lang={lang}/>:publication?<ResearchDetail publication={publication} lang={lang}/>:<Home t={t} lang={lang}/>}</main>}
