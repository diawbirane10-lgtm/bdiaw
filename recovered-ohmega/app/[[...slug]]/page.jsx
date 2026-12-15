"use client";
import {UIIcon,SectionSignal} from "../UIIcon";
import {useEffect,useMemo,useRef,useState} from "react";
import {motion, useReducedMotion} from "framer-motion";
import {usePathname} from "next/navigation";
import { sceneForProject } from "../univers/catalog.mjs";
import EventsSection from "../EventsSection";
import {ProjectMotion,ResearchMotion,MenaraMotion} from "../EngineeringDemos";
import {copy as sharedCopy, projects as sharedProjects, projectTags as sharedProjectTags} from "../portfolio-data";
import {readLanguage,saveLanguage} from "../browser-preferences.mjs";
import {reportDownloadHref} from "../report-catalog.mjs";
import {Aircraft,ControlHero,CountryFlag} from "../ImmersiveVisuals";
import ResearchScene from "../HVDCScene";
import {PublicHeader,PublicFooter,PublicDetail} from "../PublicChrome";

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
      {name:"Simscape / Stateflow",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Matlab_icon.png"},
      {name:"DIgSILENT PowerFactory",logo:"https://appsforbtc.com/wp-content/uploads/2018/02/DIgSILENT-Logo_InDesign2_transparent.png"},
      {name:"LTspice",logo:"https://cdn.simpleicons.org/analogdevices/000000"},
      {name:"Siemens TIA Portal",logo:"https://cdn.simpleicons.org/siemens/009999",fit:"wide"},
      {name:"Factory I/O",logo:"https://edu4industry.com/wp-content/uploads/2020/10/Factory-I_O-.png"},
      {name:"OpenPLC Editor",logo:"https://i0.wp.com/www.moreware.org/wp/wp-content/uploads/2022/12/openplc-editor-runtime-logo-v2.jpg?ssl=1&w=500",fit:"boost"},
      {name:"CODESYS",logo:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Codesys_Logo.svg"},
      {name:"QElectroTech",logo:"https://raw.githubusercontent.com/qelectrotech/qelectrotech-source-mirror/6d5e9385dba1ea87eb2596edb1c680fcc55f8752/ico/app/hicolor/256x256/apps/qelectrotech.png"},
      {name:"AutoCAD Electrical",logo:"https://cdn.simpleicons.org/autocad/E51050"},
      {name:"Altium Designer",logo:"/altium-designer.svg"},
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
function ExtLink({href,children,className=""}){const external=!href.startsWith("/")&&!href.startsWith("mailto:");return <a className={className} href={reportDownloadHref(href)} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}>{children}{external?<span aria-hidden="true"> <UIIcon name="external"/></span>:null}</a>}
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


function PremiumSection({id,no,title,kicker,subtitle,children}){return <section id={id} className="pv-section"><div className="pv-section-head"><div><div className="pv-mono pv-muted bd-section-kicker">{no} / {kicker}<SectionSignal index={Number(no)-1}/></div><h2>{title}</h2></div><p>{subtitle}</p></div>{children}</section>}
function VoltageControlVisual({fr,disabled}){
 const [introFinished,setIntroFinished]=useState(false);
 useEffect(()=>{
  const root=document.documentElement;
  const sync=()=>{if(root.dataset.bdIntro!=="1")setIntroFinished(true)};
  const observer=new MutationObserver(sync);
  observer.observe(root,{attributes:true,attributeFilter:["data-bd-intro"]});
  sync();
  return()=>observer.disconnect();
 },[]);
 const active=introFinished&&!disabled;
 // A visual walkthrough, not a simulated waveform or real control timing.
 const highlight=(d,key,delay,duration,color)=><motion.path key={key} d={d} fill="none" stroke={color} strokeWidth="2.8" strokeLinecap="round" pointerEvents="none" initial={{pathLength:0,opacity:0}} animate={{pathLength:[0,1,1],opacity:[0,.9,0]}} transition={{duration,delay,times:[0,.68,1],ease:"easeInOut",repeat:Infinity,repeatType:"loop",repeatDelay:3.2-duration}}/>;
 const signal=(d,key,delay)=><g key={key}><path d={d} fill="none" stroke="#276553" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#pv-signal-arrow)"/>{active&&highlight(d,key,delay,1.25,"#276553")}</g>;
 const power=(d,key,delay)=><g key={key}><path d={d} fill="none" stroke="#263b33" strokeWidth="2" markerEnd="url(#pv-energy-arrow)"/>{active&&highlight(d,key,delay,1.1,"#64796e")}</g>;
 return <figure className="pv-panel pv-system-panel pv-voltage-panel"><div className="pv-panel-head pv-mono"><span>{fr?"Régulation de tension DC":"DC voltage regulation"}</span><span>{fr?"01 / PRINCIPE":"01 / CONCEPT"}</span></div>
 <svg className="pv-voltage-svg" viewBox="0 0 480 314" role="img" aria-label={fr?"Exemple fonctionnel : une source DC alimente un convertisseur abaisseur et une charge. La mesure de tension de sortie est comparée à la consigne dans le correcteur PI. La tension d’entrée mesurée fournit une compensation anticipatrice. La modulation PWM pilote le convertisseur.":"Functional example: a DC source supplies a buck converter and a load. The PI controller compares measured output voltage with the reference. Measured input voltage provides feedforward compensation. PWM drives the converter."}>
 <defs><pattern id="pv-v-grid" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#cdd8d1"/></pattern><marker id="pv-energy-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 8 4 0 8" fill="#263b33"/></marker><marker id="pv-signal-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 8 4 0 8" fill="#276553"/></marker></defs>
 <rect width="480" height="314" fill="url(#pv-v-grid)" opacity=".5"/>
 <text x="16" y="30" fontSize="10" letterSpacing="1.2" fill="#52665d">{fr?"CHAÎNE DE PUISSANCE":"POWER PATH"}</text>
 {power("M116 96H174","source-power",.1)}{power("M306 96H366","load-power",.35)}
 <g><rect x="16" y="57" width="100" height="78" rx="3" fill="white" stroke="#bac8c0"/><path d="M47 84H61M54 77V91M73 84H87" fill="none" stroke="#33443c" strokeWidth="1.7"/><text x="66" y="116" textAnchor="middle" className="pv-v-node">{fr?"Source DC":"DC source"}</text></g>
 <g><rect x="174" y="57" width="132" height="78" rx="3" fill="white" stroke="#bac8c0"/><path d="M214 77H266V99H214ZM214 99L266 77M223 84H235M229 90H235M247 92H259" fill="none" stroke="#33443c" strokeWidth="1.5"/><text x="240" y="116" textAnchor="middle" className="pv-v-node">{fr?"Convertisseur buck":"Buck converter"}</text></g>
 <g><rect x="366" y="57" width="98" height="78" rx="3" fill="white" stroke="#bac8c0"/><path d="M397 88H403L407 81L414 95L421 81L428 95L433 88H438" fill="none" stroke="#33443c" strokeWidth="1.7"/><text x="415" y="116" textAnchor="middle" className="pv-v-node">{fr?"Charge DC":"DC load"}</text></g>
 <circle cx="145" cy="96" r="3" fill="#276553"/><circle cx="336" cy="96" r="3" fill="#276553"/>
 <text x="145" y="83" textAnchor="middle" className="pv-v-var">vᵢₙ</text><text x="336" y="83" textAnchor="middle" className="pv-v-var">vₒ</text>
 {signal("M145 99V224H174","in",.85)}{signal("M336 99V248H306","out",.85)}{signal("M36 264H174","ref",.85)}{signal("M240 208V135","pwm",2.1)}
 <text x="134" y="170" textAnchor="end" className="pv-v-label">vᵢₙ,ₘ</text><text x="134" y="185" textAnchor="end" className="pv-v-small">{fr?"Anticipation":"Feedforward"}</text>
 <text x="346" y="170" className="pv-v-label">vₒ,ₘ</text><text x="346" y="185" className="pv-v-small">{fr?"Mesure":"Feedback"}</text>
 <text x="45" y="253" className="pv-v-label">v*</text><text x="45" y="283" className="pv-v-small">{fr?"Consigne":"Reference"}</text><text x="251" y="173" className="pv-v-small">PWM</text>
 <rect x="174" y="208" width="132" height="82" rx="3" fill="#edf3ef" stroke="#829e8d"/><text x="240" y="228" textAnchor="middle" className="pv-v-node">{fr?"Correcteur PI":"PI controller"}</text><text x="240" y="249" textAnchor="middle" className="pv-v-var">e = v* − vₒ,ₘ</text><text x="240" y="272" textAnchor="middle" className="pv-v-small">+ {fr?"anticipation & PWM":"feedforward & PWM"}</text>
 </svg><figcaption className="pv-panel-foot pv-mono"><span><i className="pv-system-legend"/> {fr?"Puissance":"Power path"}</span><span><i className="pv-system-legend pv-system-dashed"/> {fr?"Signaux":"Signals"}</span><a href="https://www.mathworks.com/help/mcb/ug/desing-and-simulate-nonisolated-converter-control.html" target="_blank" rel="noreferrer">{fr?"Référence":"Reference"} <UIIcon name="external"/></a></figcaption><div className="pv-voltage-motion-note"><span>{fr?"Animation illustrative, hors échelle temporelle":"Illustrative animation · not to time scale"}</span></div></figure>;
}

function AeroVoltSynoptic({fr}){
 const L=fr?["Stockage 900 V","Contacteur / protection","Distribution HVDC","Propulsion A","Propulsion B","DC/DC HT → 28 V","Distribution 28 V","Réserve régulée","Cockpit","Zone avant","Batterie locale A","Batterie locale B"]:["900 V battery storage","Contactor / protection","HVDC distribution","Propulsion A","Propulsion B","HV / 28 V DC/DC","28 V distribution","Regulated reserve","Cockpit","Forward zone","Local battery A","Local battery B"];
 const nodes=[[240,15,200,42,L[0]],[240,78,200,39,L[1]],[240,138,200,43,L[2]],[20,206,164,42,L[3]],[496,206,164,42,L[4]],[240,206,200,42,L[5]],[240,272,200,42,L[6]],[20,272,164,42,L[7]],[136,340,168,42,L[8]],[376,340,168,42,L[9]],[20,405,164,38,L[10]],[496,405,164,38,L[11]]];
 return <figure className="bd3-schematic"><div className="bd3-diagram-head"><span>AEROVOLT / EL-01</span><span>{fr?"ARCHITECTURE DC":"DC ARCHITECTURE"}</span></div><svg viewBox="0 0 680 460" role="img" aria-label={fr?"Synoptique fonctionnel du réseau électrique intégré AeroVolt":"Functional overview of the integrated AeroVolt electrical network"}><defs><pattern id="bd3-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#e9e9e9" strokeWidth=".7"/></pattern><marker id="bd3-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L8 4L0 8Z" fill="#0016d7"/></marker></defs><rect width="680" height="460" fill="url(#bd3-grid)"/><g fill="none" stroke="#0016d7" strokeWidth="2" strokeLinejoin="round" markerEnd="url(#bd3-arrow)"><path d="M340 57V78"/><path d="M340 117V138"/><path d="M340 181V194H102V206"/><path d="M340 194H578V206"/><path d="M340 194V206"/><path d="M340 248V272"/><path d="M340 314V327H220V340"/><path d="M340 327H460V340"/></g><g fill="none" stroke="#0016d7" strokeDasharray="5 5" strokeWidth="1.8" markerEnd="url(#bd3-arrow)"><path d="M184 293H240"/><path d="M184 424H220V382"/><path d="M496 424H460V382"/></g>{nodes.map(([x,y,w,h,l],i)=><g key={i}><rect x={x} y={y} width={w} height={h} rx="4" fill={i===2?"#0016d7":"#fff"} stroke={i===2?"#0016d7":"#d6d6d6"}/><text x={x+w/2} y={y+h/2+5} textAnchor="middle" fontSize="14" fontWeight="600" fill={i===2?"#fff":"#1e1e1e"}>{l}</text></g>)}<circle cx="340" cy="194" r="3.4" fill="#0016d7"/><circle cx="340" cy="327" r="3.4" fill="#0016d7"/></svg><figcaption><span>{fr?"Puissance principale":"Main power"}</span><span>{fr?"Chemin de secours":"Reserve path"}</span></figcaption></figure>
}
function BD3ProjectCard({p,lang}){
 const fr=lang==="fr";return <a className="bd3-card" href={"/projects/"+p.slug}><div className="bd3-card-visual"><img src={p.slug==="smartsense"?"/project-images/smartsense/assembly-open.webp":p.image} alt="" loading="lazy" decoding="async"/></div><div className="bd3-card-copy"><span className="bd3-mono">{p.field[lang]}</span><h3>{p.slug==="ufls-smartgrid"?"Smart Grid UFLS":p.slug==="circuitflow"?"CircuitFlow":p.title}</h3><p>{p.body[lang]}</p><span className="bd3-textlink">{fr?"Ouvrir le projet":"Open project"} <UIIcon name="external"/></span></div></a>
}
function BD3Aero({lang,full=false}){
 const fr=lang==="fr";
 return <article className="bd3-feature"><div className="bd3-feature-copy"><span className="bd3-mono bd3-feature-kicker">{fr?"01 / PROJET PHARE":"01 / FLAGSHIP PROJECT"}</span><h2>AeroVolt</h2><p className="bd3-lede">{fr?"Architecture électrique embarquée pour aéronef électrifié":"Electrical power architecture for electrified aircraft"}</p><p>{fr?"Étude de la distribution HVDC, des entraînements électriques et de la continuité d’alimentation 28 V. MathWorks Global Student Challenge 2026, projet 200.":"HVDC distribution, electric drives and 28 V power continuity. MathWorks Global Student Challenge 2026, Project 200."}</p><div className="bd3-tags"><span>MATLAB</span><span>Simscape</span><span>HVDC</span></div>{!full&&<a className="bd3-button bd3-primary" href="/projects/aerovolt">{fr?"Découvrir AeroVolt":"Explore AeroVolt"} <UIIcon name="external"/></a>}{full&&<a className="bd3-button bd3-primary" href="https://github.com/diawbirane10-lgtm/aerovolt" target="_blank" rel="noopener noreferrer">GitHub <UIIcon name="external"/></a>}</div><AeroVoltSynoptic fr={fr}/></article>
}
function BD3Metrics({lang,projectCount}){
 const fr=lang==="fr",ref=useRef(null),[progress,setProgress]=useState(1);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches||!("IntersectionObserver" in window))return;
  let frame=0,observer=null,started=false,visible=false,mutation=null;
  const start=()=>{if(started||!visible||document.documentElement.dataset.bdIntro==="1")return;started=true;observer?.disconnect();mutation?.disconnect();const startAt=performance.now();setProgress(0);const tick=now=>{const t=Math.min(1,(now-startAt)/950);setProgress(1-Math.pow(1-t,3));if(t<1)frame=requestAnimationFrame(tick)};frame=requestAnimationFrame(tick)};
  observer=new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);start()},{threshold:.25});if(ref.current)observer.observe(ref.current);
  mutation=new MutationObserver(start);mutation.observe(document.documentElement,{attributes:true,attributeFilter:["data-bd-intro"]});
  return()=>{observer?.disconnect();mutation?.disconnect();cancelAnimationFrame(frame)};
 },[]);
 const items=[{value:projectCount,label:fr?"Projets d’ingénierie":"Engineering projects",href:"/projects"},{value:Object.keys(researchPublications).length,label:fr?"Travaux de recherche acceptés":"Accepted research works",href:"/research"},{value:sharedCopy[lang].experience.items.length,label:fr?"Expériences professionnelles":"Professional experiences",href:"/experience"}];
 return <section ref={ref} className="bd3-metrics" aria-label={fr?"Profil en chiffres":"Profile in numbers"}>{items.map(item=><a href={item.href} key={item.href} aria-label={item.value+" "+item.label}><strong aria-hidden="true">{String(Math.round(item.value*progress)).padStart(2,"0")}</strong><span>{item.label}</span><span className="bd3-metric-arrow" aria-hidden="true"><UIIcon name="external"/></span></a>)}</section>
}
function Home({t,lang,setLang,navOpen,setNavOpen,route=""}){
 const fr=lang==="fr",home=route==="",catalog=route==="projects",aero=route==="projects/aerovolt";
 const [filter,setFilter]=useState("all"),[query,setQuery]=useState("");
 const categories={"circuitflow":["control","automation"],"smartsense":["control","automation"],"ufls-smartgrid":["power","control"],"wave-energy-conversion":["power","control"],"railway-traction-25kv":["power","control"],"digital-twin-liion-battery":["power","twin"],"digital-twin-electric-drive":["control","twin"]};
 const published=projects.filter(p=>p.slug!=="voltgate"&&!p.slug.startsWith("voltgate"));
 const selected=["ufls-smartgrid","circuitflow"].map(id=>published.find(p=>p.slug===id)).filter(Boolean);
 const titleMap={projects:fr?"Projets":"Projects",research:fr?"Recherche":"Research",experience:fr?"Expérience":"Experience",certifications:fr?"Certifications":"Certifications",software:fr?"Logiciels":"Software",engagement:fr?"Engagement":"Engagement",contact:"Contact",about:fr?"À propos":"About","projects/aerovolt":"AeroVolt"};
 useEffect(()=>{if(!home)return;const name=location.hash.slice(1);if(["research","experience","certifications","software","engagement","contact"].includes(name))location.replace("/"+name)},[home]);
 return <div className="pv-root bd3-site" id="top">
 <PublicHeader {...{lang,setLang,navOpen,setNavOpen}} home={home}/>
 <main className="bd3-wrap">
 {home&&<><section className="bd3-hero"><div className="bd3-mono bd3-eyebrow"><span className="bd3-dot"/>{fr?"ÉLÈVE-INGÉNIEUR · RABAT, MAROC":"ENGINEERING STUDENT · RABAT, MOROCCO"}</div><h1>Birane DIAW</h1><h2>{fr?"Ingénierie des systèmes électriques de puissance et de commande":"Electrical Power and Control Systems Engineering"}</h2><p>{fr?"Modélisation, simulation et conception de systèmes électriques complexes.":"Modelling, simulation and design of complex electrical systems."}</p><div className="bd3-actions"><a href="#projects" className="bd3-button bd3-primary">{fr?"Découvrir mes projets":"Explore my work"} <UIIcon name="downRight"/></a><a href="/contact" className="bd3-button">{fr?"Me contacter":"Get in touch"} <UIIcon name="external"/></a></div></section></>}
 {!home&&<div className="bd3-breadcrumb"><a href="/">{fr?"Accueil":"Home"}</a> <span>/</span> {aero&&<><a href="/projects">{titleMap.projects}</a><span>/</span></>}{titleMap[route]}</div>}
 {(home||route==="about")&&<section id="about" className="bd3-about"><div><div className="bd3-mono">01 / {fr?"PROFIL":"PROFILE"}</div><h2>{fr?"À propos":"About"}</h2><p>{fr?"Élève-ingénieur en quatrième année de Génie Électrique et Systèmes Intelligents (GESI) à l’EMSI Rabat. Je travaille sur les réseaux électriques, la conversion d’énergie et la commande avancée, avec des applications dans les systèmes critiques et l’automatisation industrielle.":"Fourth-year state engineering student in Electrical Engineering & Intelligent Systems (GESI) at EMSI Rabat. My work focuses on power systems, energy conversion and advanced control, with applications in critical systems and industrial automation."}</p><div className="bd3-tags"><span>Power systems</span><span>Control</span><span>Applied AI</span></div>{home&&<a href="/about" className="bd3-textlink" style={{marginTop:16}}>{fr?"Parcours et affiliation":"Background & affiliation"} <UIIcon name="external"/></a>}</div><aside className="bd3-school"><a href="https://emsi.ma/" target="_blank" rel="noopener noreferrer"><img src="https://emsi.ma/wp-content/uploads/2024/03/logo-vert.png" alt="EMSI"/><div><strong>EMSI Rabat</strong><span>{fr?"Cycle ingénieur · 4e année":"Engineering cycle · 4th year"}</span></div><UIIcon name="external"/></a><div className="bd3-location"><span><CountryFlag country="sn"/> Dakar, Senegal</span><span><CountryFlag country="ma"/> Rabat, Morocco</span></div></aside></section>}
 {route==="about"&&<div id="gefes-affiliation" className="school-current" style={{marginTop:24,marginBottom:24}}><div className="pv-mono pv-muted">{fr?"Affiliation professionnelle":"Professional affiliation"}</div><a href="https://www.gefesasso.org/" target="_blank" rel="noopener noreferrer"><img src="data:image/webp;base64,UklGRkIEAABXRUJQVlA4IDYEAADwFACdASpkACMAPp1CnEolo6Khp7M9eLATiUAaBrIFwfQV+YD9TfXV0wDee68Z/E+E/lS9F+1GVb/WeDt4i+5hOgXJfTu8o/nfRXTtaAH6J9Ab/e82H1KYma5rjbBQxzQp+JdlOakwzTTAZXvQP03WoHjR1blby/Tt7oq3YPLkw76MC6Z311O8WGYqUhggktL6wqq9p4hEPSqk9LZmnf05UEbeOGn+PB3nFp1W8bTEAAD+/i+xf7HJLLJaGLb0pF6HhHpmG2vSdHbtDPBMtkfndMwuMNOVanDTsxnH/2W80YDlaHzgM9bSz97rnDganzZXj13J+m5JeWG8z/4M4zF6Kf/zIo/Yf+KtdVMMFIxb8rQTRutbyP8pzG1CxIbUufKSQNQ+29liSgL3HolIfIum/hkt8ypOIjyUrrqEgddKrZ2f4mjr3CHac4febsA1yy0+1ZICgHz9yjdMj8IHbaJnRy1uNWstCFuPuXUDcL52X8eeoSPOf3qnMbZOa8JkpUvpdnbWudLPm/UafcnuLYpZM9/7/Mnl33U45xnXRa1USXAD9FKc5n9lSIKdcVsPs97Aq7W3oIJ3S7d8dQzP5KN6ydJR7jcW4N8o4Hu1RjFh/cihlNq0Wdbv9z2aM33ZE59Ubg5oE59ieZ4MUGITfRj8TI7lhOWzNx2aLn26vJzvEzdHqbF+GslhYGTfcngmfPhnA/diJWqpNJMw4v1VYLP7mmCdEJmN73Ozg0F+RnBdFoyKwnn2ZLxKJQ9fBxD+d0H2msxofCe9snm1GUz8GdaJtnzfwevInt3vuYUDGwVanPZKTSCLi9rSMPrUh8Y7MfabZECfHfK4Q1g/LPxpV8nHyTUf1yL/LI793KJRFlof9r03IKtrlmjKP2PDiDkW23Jxl3Hhn3+oYwPsuddkhWS5aHLh0mR1zYsAXQh9LvDU+OvNylJamw/uAQcPOT7+LDbeMvBHJlv5wLERkBv4hB7X4+XrRKtKFFL+KWQReIfR8ZDu0GTavmXVPKAfqv12cIbS9cj5KcxTy3/f7jlEaVNGT/URQ9y5Kozz+VeUJsHOKyWW5PEE0eORc5GJWpFxidENfkq3r8BNw+d0O2jMVQyDXmC24jWo9xC0S7P2Z9ghXEzpPtfGV2IdphmmX0CWB/lYJ7EK/oQjQwueHn4b6RH1tS8sD9LzIto45hUTic+8DDcmr/1vEobYPA2cAhzSjSQMy60kmbUO+jsFtoeyxn7IZmqSI8X2B6Xn9YeJevPVBoZA4Aj0cRnX8UTwIechIWVGKdSQ4ZscACKeyeWS60WucSd2M9R1DfcOg4AlOJmdAmwP4cSJZnrhwLYM9wBBq1yVn0mSGvyri3Ryy+rZWpH02ZQzIPJoA5nOgzVbfCGHkypW56U0595TuK1gT1aVwrrIRqnT5zYhIGkMs9qmOZYwLlhQAAAA" alt="GEFES" style={{objectFit:"contain"}}/><div style={{minWidth:0}}><h3 lang="fr">Groupement des Experts Ferroviaires Sénégalais (GEFES)</h3><p>{fr?"Membre":"Member"} · {fr?"Décembre 2026 – Aujourd’hui":"December 2026 – Present"} <UIIcon name="external"/></p></div></a></div>}
 {home&&<BD3Metrics lang={lang} projectCount={published.length+1}/>}
 {home&&<section id="projects" className="bd3-section"><div className="bd3-section-head"><div><span className="bd3-mono">02 / {fr?"TRAVAUX":"WORK"}</span><h2>{fr?"Projets sélectionnés":"Selected projects"}</h2></div><a href="/projects" className="bd3-textlink">{fr?"Tous les projets":"View all projects"} <UIIcon name="external"/></a></div><BD3Aero lang={lang}/><div className="bd3-cards">{selected.map(p=><BD3ProjectCard key={p.slug} p={p} lang={lang}/>)}</div><div className="bd3-bottomlink"><a className="bd3-button" href="/projects">{fr?"Tous les projets":"View all projects"} <UIIcon name="external"/></a></div></section>}
 {catalog&&<section className="bd3-section bd3-route"><div className="bd3-section-head"><div><h1>{titleMap.projects}</h1><p>{fr?"Études, simulations et prototypes d’ingénierie.":"Engineering studies, simulations and prototypes."}</p></div></div><label className="bd3-search"><span>{fr?"Rechercher un projet":"Search projects"}</span><input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="HVDC, MATLAB, control…"/></label><div className="bd3-filters">{[["all",fr?"Tous":"All"],["power","Power systems"],["control","Control"],["automation","Automation"],["twin","Digital twins"]].map(([id,label])=><button type="button" key={id} aria-pressed={filter===id} onClick={()=>setFilter(id)}>{label}</button>)}</div>{["all","power","control"].includes(filter)&&("aerovolt hvdc aircraft electrical power matlab simscape "+(fr?"aéronautique":"")).includes(query.toLowerCase().trim())&&<BD3Aero lang={lang}/>}<div className="bd3-cards">{published.filter(p=>(filter==="all"||categories[p.slug]?.includes(filter))&&(p.title+" "+p.field[lang]+" "+p.body[lang]+" "+(projectTags[p.slug]?.tools||[]).join(" ")).toLowerCase().includes(query.toLowerCase().trim())).map(p=><BD3ProjectCard key={p.slug} p={p} lang={lang}/>)}</div><a className="bd3-textlink" href={github} target="_blank" rel="noreferrer">GitHub <UIIcon name="external"/></a></section>}
 {aero&&<section className="bd3-section bd3-route"><BD3Aero lang={lang} full/><p className="bd3-note">{fr?"Schéma fonctionnel simplifié du modèle DC intégré : retours, détails de protection et commandes locales omis. Modèle de recherche, non architecture Airbus certifiée.":"Simplified functional overview of the integrated DC model: returns, detailed protection and local controls omitted. Research model, not a certified Airbus architecture."}</p><div className="bd3-detail-grid"><div><h2>{fr?"Architecture et validation":"Architecture and validation"}</h2><p>{fr?"Le modèle relie un stockage fini de classe 900 V, deux groupes propulsifs et deux zones 28 V. La réserve régulée puis les batteries zonales maintiennent les charges essentielles en cas de perte successive des sources.":"The model connects finite 900 V-class storage, two propulsion groups and two 28 V zones. Regulated reserve followed by local batteries supports essential loads after successive source losses."}</p><a className="bd3-textlink" href="https://github.com/diawbirane10-lgtm/aerovolt/blob/main/docs/aerovolt_circuit_integre.md" target="_blank" rel="noreferrer">{fr?"Documentation technique":"Technical documentation"} <UIIcon name="external"/></a></div><div className="pv-feature-data"><div className="pv-mono pv-muted">{fr?"Simulation initiale / 30 nov. 2026":"Initial simulation / 30 Nov 2026"}</div><strong className="pv-chart-title">{fr?"Énergie · mission simulée de 75 km":"Energy use · 75 km modelled mission"}</strong><div className="pv-chart" aria-label="DC 216.65 kWh; AC 219.64 kWh; Mixed 218.50 kWh">{[["DC",216.65],["AC",219.64],[fr?"Mixte":"Mixed",218.50]].map(([label,v])=><div className="pv-barline" key={label}><span>{label}</span><div className="pv-track"><div className="pv-bar" style={{width:(v/219.64*100)+"%"}}/></div><b>{v.toFixed(2).replace(".",fr?",":".")} kWh</b></div>)}</div><div className="pv-callout"><strong>26.84 / 26.85 V</strong>{fr?"Tension minimale simulée des deux zones 28 V après double perte de source.":"Minimum simulated voltage across the two 28 V zones under double source loss."}<p>{fr?"Résultats préliminaires, dépendants du modèle. Aucune validation matérielle.":"Preliminary, model-dependent results. No hardware validation yet."}</p></div>
   <div className="pv-callout" style={{marginTop:16}}>
     <div className="pv-mono pv-muted">{fr?"Banc Simscape à faible charge · 6 déc. 2026":"Low-charge Simscape bench · 6 Dec 2026"}</div>
     <div>{fr
       ?"À 20,1 % de charge initiale et 0,165 Ω de résistance série équivalente (+10 %), le banc demande 65 kW par voie à 3 000 tr/min. Le DC livre 65,00 kW à l’arbre, l’AC 54,26 kW et le mixte 54,99 kW. L’AC et le mixte utilisent un réglage nominal de 600 V."
       :"At 20.1% initial charge and 0.165 Ω equivalent series resistance (+10%), the bench requests 65 kW per channel at 3,000 rpm. Shaft output reaches 65.00 kW in DC, 54.26 kW in AC and 54.99 kW in mixed. AC and mixed use nominal 600 V settings."}</div>
     <p>{fr?"Résultat sur banc simulé à vitesse imposée. Les limites de réserve et de sous-tension peuvent réduire la puissance en mission.":"Fixed-speed simulation bench. Reserve and undervoltage limits can reduce available shaft power in the integrated mission."}</p>
   </div>
 </div></div></section>}
 {route==="research"&&<PremiumSection id="research" no="03" title={fr?"Recherche":"Research"} kicker={fr?"Publications sélectionnées":"Selected publications"} subtitle={fr?"Travaux de recherche acceptés pour publication.":"Research works accepted for publication."}>
 {Object.entries(researchPublications).map(([slug,p])=><article key={slug} className="pv-research-row"><a href={p.publisherUrl} className="pv-pubmark" target="_blank" rel="noreferrer"><img src={p.logo} alt={p.logoAlt}/></a><div><div className="pv-mono pv-muted">{p.type[lang]} · {p.status[lang]}</div><h3>{p.title}</h3><p>{p.venue[lang]}</p><div className="pv-pub-links"><a className="pv-link" href={"/research/"+slug}>{fr?"Voir le résumé":"View abstract"} <UIIcon name="external"/></a><a className="pv-link" href={p.publisherUrl} target="_blank" rel="noreferrer">{fr?"Éditeur":"Publisher"} <UIIcon name="external"/></a><a className="pv-link" href={orcid} target="_blank" rel="noreferrer">ORCID <UIIcon name="external"/></a></div></div></article>)}</PremiumSection>}
{route==="experience"&&<PremiumSection id="experience" no="04" title={fr?"Expérience":"Experience"} kicker={fr?"Expérience professionnelle":"Engineering experience"} subtitle={t.experience.heading}>
 {sharedCopy[lang].experience.items.map(([role,company,date,description,tags,logoKey,standards,id])=><article className="pv-timeline" key={id} id={id}><div className="pv-mono pv-muted">{date}</div><div><h3>{role}</h3>{description.split("\n\n").map(p=><p key={p}>{p}</p>)}<div className="pv-tags">{tags.split(" · ").slice(0,5).map(tag=><span key={tag}>{tag}</span>)}</div>{logoKey==="menara"&&<a className="pv-link" href="/experience/quadra-asrs">{fr?"Visualiser le système AS/RS":"Visualize the AS/RS system"} <UIIcon name="external"/></a>}</div><div className="pv-location"><img src={experienceLogos[logoKey]} alt={company.split(" · ")[0]+" logo"}/><b>{company}</b></div></article>)}</PremiumSection>}
{route==="certifications"&&<PremiumSection id="certifications" no="05" title={fr?"Certifications & formations":"Certifications & Training"} kicker={fr?"Formation continue":"Continuous learning"} subtitle={fr?"Attestations et formations validées.":"Verified certificates and completed programmes."}>      <div className="pv-cert-grid">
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
</PremiumSection>}
{route==="software"&&<PremiumSection id="software" no="06" title={fr?"Logiciels d’ingénierie":"Engineering Software"} kicker={fr?"Environnements techniques":"Engineering tools"} subtitle={fr?"Environnements de conception, simulation et travail.":"Modelling, simulation, design and productivity environments."}>{softwareGroups.map(group=><div key={group.key}><h3 className="pv-subhead">{group.title[lang]}</h3><div className="pv-tools">{group.items.map(item=><div className="pv-tool" key={item.name}><span className="pv-tool-image"><img src={item.logo} alt="" loading="lazy" onError={e=>{e.currentTarget.style.visibility="hidden"}}/></span><span>{item.name}{item.primary&&<small>{fr?"Environnement principal":"Main environment"}</small>}</span></div>)}</div></div>)}</PremiumSection>}
{route==="engagement"&&<PremiumSection id="engagement" no="07" title={fr?"Engagement institutionnel":"Institutional Engagement"} kicker={fr?"Engagement institutionnel":"Institutional engagement"} subtitle={fr?"7–11 septembre 2026 · Participant · Dakar":"7–11 September 2026 · Participant · Dakar, Senegal"}><EventsSection lang={lang} sectionId="engagement-details"/></PremiumSection>}
 {route==="contact"&&<section className="bd3-section bd3-route"><h1>Contact</h1><p className="bd3-lede">{fr?"Stages, collaborations d’ingénierie et recherche.":"Internships, engineering collaborations and research."}</p><div className="bd3-actions"><a className="bd3-button bd3-primary" href={mail}>Email <UIIcon name="external"/></a><a className="bd3-button" href="https://form.jotform.com/263254975530058" target="_blank" rel="noreferrer">{fr?"Formulaire":"Message form"} <UIIcon name="external"/></a></div><div className="bd3-social">{[["LinkedIn",linkedin],["GitHub",github],["ORCID",orcid],["X",x]].map(([name,href])=><a key={name} href={href} target="_blank" rel="noreferrer">{name} <UIIcon name="external"/></a>)}</div></section>}
 </main><footer className="bd3-footer"><div className="bd3-wrap"><span>© Birane DIAW</span><nav aria-label={fr?"Liens de pied de page":"Footer links"}><a href="/research">{fr?"Recherche":"Research"}</a><a href="/experience">{fr?"Expérience":"Experience"}</a><a href="/software">{fr?"Logiciels":"Software"}</a><a href="/contact">Contact</a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></nav></div></footer></div>
}
function ResearchDetail({publication,lang}){return <>
  <header className="projectHero researchHero">
    <ExtLink href="/#research"><UIIcon name="left"/> {lang==="fr"?"Retour à la recherche":"Back to Research"}</ExtLink>
    <p>{publication.type[lang]} · {publication.status[lang]}</p>
    <h1>{publication.title}</h1>
    <h2>{publication.venue[lang]}</h2>
    <div className="researchDetailBrand"><img src={publication.logo} alt={publication.logoAlt}/></div>
  </header>
  <ResearchScene kind={publication.key==="iet"?"wind":"multiterminal"} fr={lang==="fr"}/><ResearchMotion kind={publication.key} lang={lang}/>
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
  const isCircuitFlow=project.slug==="circuitflow";
  useEffect(()=>{
    if(!activeImage)return;
    const onEscape=(event)=>{if(event.key==="Escape")setActiveImage(null);};
    window.addEventListener("keydown",onEscape);
    return ()=>window.removeEventListener("keydown",onEscape);
  },[activeImage]);
  return <><header className="projectHero"><ExtLink href="/">{t.detail[0]}</ExtLink><p>{project.no} · {project.field[lang]}{project.stage ? <span className="projectStageLabel">{project.stage[lang]}</span> : null}</p><h1>{project.title}</h1><h2>{project.body[lang]}</h2>{sceneForProject(project.slug) && <a className="projectAnimationLink" href={`/univers#${sceneForProject(project.slug).id}`}>{lang==="fr"?"Explorer l’animation 3D":"Explore the 3D animation"}</a>}{projectTags[project.slug]?.standards?.length?<div className="caseStudyStandards" aria-label={lang==="fr"?"Normes de référence":"Reference standards"}>{projectTags[project.slug].standards.map(tag=><span className="projectTag standardTag" key={tag}>{tag}</span>)}</div>:null}</header>{sceneForProject(project.slug)?<ProjectMotion key={project.slug} slug={project.slug} lang={lang}/>:null}{project.image?<figure className={project.gallery?.length?"projectVisual smartSenseLeadVisual motionSection":"projectVisual motionSection"}><div className="projectVisualFrame">{project.gallery?.length?
  <button type="button" className="smartSenseCoverOpen" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})} aria-label={isCircuitFlow?(lang==="fr"?"Agrandir la couverture":"Enlarge project cover"):(lang==="fr"?"Agrandir la vue PCB principale":"Enlarge main PCB view")}>
    <img src={project.image} alt={project.title}/>
  </button>:
  <img src={project.image} alt={project.title}/>
}</div><figcaption><span>{isCircuitFlow ? (lang==="fr"?"FOLIOS RÉELS DU PROJET":"ACTUAL PROJECT SCHEMATIC VIEWS") : project.slug==="smartsense" ? (lang==="fr"?"VUE CAO DU PCB":"PCB CAD VIEW") : project.stage ? (lang==="fr"?"VUE CAO DU PROTOTYPE":"PROTOTYPE CAD VIEW") : (lang==="fr"?"VUE CONCEPTUELLE DU PROJET":"PROJECT CONCEPT VIEW")}</span><p>{project.visualNote?.[lang]}</p></figcaption></figure>:null}{project.gallery?.length ? <section className="smartSenseGallery motionSection" aria-label={isCircuitFlow?(lang==="fr"?"14 folios électriques":"14 electrical schematic sheets"):(lang==="fr"?"Schémas électroniques, PCB et mécanique":"Electronics schematics, PCB and mechanical design")}>
  <div className="smartSenseGalleryHeading">
    <p className="category">{lang==="fr"?"DOCUMENTATION DE CONCEPTION":"ENGINEERING DESIGN DOCUMENTATION"}</p>
    <h2>{isCircuitFlow?(lang==="fr"?"Les 14 folios électriques":"All 14 electrical schematic sheets"):(lang==="fr"?"Schémas électroniques et routage PCB":"Electronic schematics & PCB layout")}</h2>
    <p>{isCircuitFlow?(lang==="fr"?"Rendus vectoriels du dossier électrique CircuitFlow. Chaque folio est consultable en grand, avec ses connexions et repères.":"Vector views of the CircuitFlow electrical project. Each sheet opens at full size, including connections and component references."):(lang==="fr"?"Vues issues des fichiers CAO KiCad. Elles illustrent la conception en cours et ne constituent pas des photographies du matériel fabriqué.":"Figures derived from KiCad CAD files. These document ongoing design, not photographs of assembled hardware.")}</p>
  </div>
  <div className="smartSenseGalleryGrid">
    {!isCircuitFlow && <figure className="smartSenseGalleryItem smartSenseCoverCard">
      <button type="button" className="smartSenseImageOpen" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})} aria-label={lang==="fr"?"Agrandir l'aperçu PCB principal":"Enlarge main PCB preview"}>
        <img src={project.image} alt={project.title} loading="lazy" decoding="async"/>
      </button>
      <figcaption><span>01</span><span className="smartSenseGalleryCaption">{lang==="fr"?"PCB V1 — vue générale CAO":"PCB V1 — CAD design overview"}</span>
        <button type="button" className="smartSenseFullsizeLink" onClick={()=>setActiveImage({src:project.image,caption:project.visualNote?.[lang]||project.title})}>{lang==="fr"?"Ouvrir en grand":"View full size"} <UIIcon name="external"/></button>
      </figcaption>
    </figure>}
    {project.gallery.map((item,index)=><figure className={`smartSenseGalleryItem${isCircuitFlow || index < 2 ? " is-diagram" : ""}${!isCircuitFlow && index === 1 ? " is-hierarchy" : ""}`} key={item.src}>
      <button type="button" className="smartSenseImageOpen" onClick={()=>setActiveImage({src:item.src,caption:item.caption[lang]})} aria-label={item.caption[lang]}>
        <img src={item.src} alt={item.caption[lang]} loading="lazy" decoding="async"/>
      </button>
      <figcaption><span>{String(index+(isCircuitFlow?1:2)).padStart(2,"0")}</span><span className="smartSenseGalleryCaption">{item.caption[lang]}</span><button type="button" className="smartSenseFullsizeLink" onClick={()=>setActiveImage({src:item.src,caption:item.caption[lang]})}>{lang==="fr"?"Ouvrir en grand":"View full size"} <UIIcon name="external"/></button></figcaption>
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
export default function Portfolio(){const pathname=usePathname();const[lang,setLang]=useState("en");const[navOpen,setNavOpen]=useState(false);useEffect(()=>{setLang(readLanguage());document.documentElement.dataset.theme="light"},[]);useEffect(()=>{document.documentElement.dataset.theme="light";document.documentElement.lang=lang;saveLanguage(lang)},[lang]);useEffect(()=>{setNavOpen(false)},[pathname]);const t=useMemo(()=>copy[lang],[lang]);const projectSlug=pathname?.startsWith("/projects/")?pathname.split("/projects/")[1]?.split("/")[0]:null;const researchSlug=pathname?.startsWith("/research/")?pathname.split("/research/")[1]?.split("/")[0]:null;const project=projects.find(p=>p.slug===projectSlug);const publication=researchSlug?researchPublications[researchSlug]:null;if(pathname==="/experience/quadra-asrs"){const e=sharedCopy[lang].experience.items.find(x=>x[5]==="menara");return <PublicDetail lang={lang} setLang={setLang} navOpen={navOpen} setNavOpen={setNavOpen}><header className="projectHero"><a className="pv-link" href="/experience"><UIIcon name="left"/> {lang==="fr"?"Retour aux expériences":"Back to experience"}</a><p>{e?.[1]} · {e?.[2]}</p><h1>QUADRA 10 — AS/RS</h1><p>{e?.[3]}</p></header><MenaraMotion lang={lang}/></PublicDetail>}if(!project&&!publication)return <Home key={pathname} route={(pathname||"/").replace(/^\//,"")} t={t} lang={lang} setLang={setLang} navOpen={navOpen} setNavOpen={setNavOpen}/>;return <PublicDetail lang={lang} setLang={setLang} navOpen={navOpen} setNavOpen={setNavOpen}>{project?<ProjectDetail project={project} t={t} lang={lang}/>:publication?<ResearchDetail publication={publication} lang={lang}/>:null}</PublicDetail>}
