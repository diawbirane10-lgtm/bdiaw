export const scenes = [
  { id: 'mesurer', project: 'SmartSense', href: '/projects/smartsense', tag: 'KiCad · Fusion · Instrumentation',
    fr: { verb: 'Mesurer.', eyebrow: 'Du monde physique au signal', title: 'Comprendre ce que le capteur voit.', text: 'Entrer dans le boîtier, suivre la chaîne de mesure et distinguer une perturbation réelle d’un défaut de capteur.', caption: 'Vue 3D interactive de principe. Les vues CAO originales sont disponibles dans l’étude.', status: 'Conception CAO · validation logicielle ; caractérisation physique à venir', points: ['Capteurs IR / ultrasons', 'Conditionnement du signal', 'Diagnostic de la chaîne de mesure'] },
    en: { verb: 'Sense.', eyebrow: 'From the physical world to a signal', title: 'Understand what the sensor sees.', text: 'Step inside the enclosure, follow the measurement chain and distinguish a real disturbance from a sensor fault.', caption: 'Interactive conceptual 3D view. Original CAD views are available in the case study.', status: 'CAD design · software validation; physical characterisation pending', points: ['IR / ultrasonic sensors', 'Signal conditioning', 'Measurement-chain diagnostics'] } },
  { id: 'proteger', project: 'Smart-grid UFLS', href: '/projects/ufls-smartgrid', tag: 'MATLAB · Simulink · Stateflow',
    fr: { verb: 'Protéger.', eyebrow: 'Du signal à la décision', title: 'Préserver l’équilibre du réseau.', text: 'Observer la fréquence, décider d’un délestage par étapes, puis organiser la restauration : la logique de protection devient lisible.', caption: 'Évocation du réseau et de ses départs : schéma de principe illustratif.', status: 'Modèle UFLS · automate Stateflow à six états', points: ['Surveillance de fréquence', 'Délestage sélectif', 'Restauration supervisée'] },
    en: { verb: 'Protect.', eyebrow: 'From a signal to a decision', title: 'Preserve the balance of the grid.', text: 'Monitor frequency, decide on staged load shedding, then organise restoration: make the protection logic understandable.', caption: 'An illustrative view of the grid and its feeders, not live telemetry.', status: 'UFLS model · six-state Stateflow automaton', points: ['Frequency monitoring', 'Selective load shedding', 'Supervised restoration'] } },
  { id: 'convertir', project: 'Railway traction · 25 kV AC', href: '/projects/railway-traction-25kv', tag: 'MATLAB · Power electronics · Control',
    fr: { verb: 'Convertir.', eyebrow: 'De l’énergie au mouvement', title: 'Faire circuler l’énergie dans les deux sens.', text: 'De la caténaire au moteur, explorer la conversion et la commande. Au freinage, étudier le retour d’énergie quand le réseau peut l’absorber.', caption: 'Évocation de la chaîne de traction ; les flux représentés sont illustratifs.', status: 'Modèle de traction 25 kV AC · freinage régénératif', points: ['Alimentation par caténaire', 'Conversion et commande', 'Récupération au freinage'] },
    en: { verb: 'Convert.', eyebrow: 'From energy to motion', title: 'Let energy flow in both directions.', text: 'From the overhead line to the motor, explore conversion and control. Under braking, study energy return when the network can absorb it.', caption: 'An illustrative traction chain; the depicted energy flows are conceptual.', status: '25 kV AC traction model · regenerative braking', points: ['Overhead-line supply', 'Conversion and control', 'Regenerative braking'] } },
{"id": "houle", "project": "Wave energy · Grid injection", "href": "/projects/wave-energy-conversion", "tag": "MATLAB · PMSG / FOC · Grid injection", "fr": {"verb": "Capter.", "eyebrow": "De la houle au réseau", "title": "Transformer les vagues en énergie électrique.", "text": "Suivre le mouvement de la bouée, la génératrice à aimants permanents et la conversion électronique, jusqu’à l’injection côté réseau.", "caption": "Chaîne houlomotrice 3D de principe : les flux animés sont illustratifs.", "status": "Modèle houlomoteur · commande vectorielle · injection réseau", "points": []}, "en": {"verb": "Harvest.", "eyebrow": "From waves to the grid", "title": "Turn wave motion into electrical energy.", "text": "Follow the buoy, permanent-magnet generator and power converters through to grid-side injection.", "caption": "Conceptual wave-energy chain; animated flows are illustrative.", "status": "Wave-energy model · field-oriented control · grid injection", "points": []}},
{"id": "batterie", "project": "Digital twin · Li-ion battery", "href": "/projects/digital-twin-liion-battery", "tag": "Python · ECM 2RC / EKF · Diagnostics CSV", "fr": {"verb": "Stocker.", "eyebrow": "Du pack au jumeau numérique", "title": "Explorer le stockage dans les deux sens.", "text": "Observer les cellules et le circuit de puissance, puis passer de la charge à la décharge. Le dossier distingue simulation du pack et diagnostic des données CSV.", "caption": "Pack 3D conceptuel ; aucune mesure ni estimation d’état de charge réelle n’est affichée.", "status": "Jumeau numérique · modèle électrique · diagnostic de télémétrie", "points": []}, "en": {"verb": "Store.", "eyebrow": "From a pack to its digital twin", "title": "Explore storage in both directions.", "text": "Inspect the cells and power circuit, then switch between charging and discharging. The study separates pack simulation from CSV diagnostics.", "caption": "Conceptual 3D pack; no real measurements or state-of-charge estimates are displayed.", "status": "Digital twin · electrical model · telemetry diagnostics", "points": []}},
{"id": "entrainement", "project": "Digital twin · Electric drive", "href": "/projects/digital-twin-electric-drive", "tag": "Python · State-space · H-bridge / PI", "fr": {"verb": "Piloter.", "eyebrow": "De la commande à la rotation", "title": "Relier conversion, commande et mouvement.", "text": "Explorer le pont électronique, le stator et le rotor, puis inverser le sens de rotation pour visualiser le rôle de la commande.", "caption": "Entraînement 3D de principe ; la vitesse animée ne représente pas un résultat de calcul.", "status": "Modèle d’état · pont en H · commande PI en cascade", "points": []}, "en": {"verb": "Drive.", "eyebrow": "From control to rotation", "title": "Connect conversion, control and motion.", "text": "Explore the power bridge, stator and rotor, then reverse rotation to visualise the role of control.", "caption": "Conceptual 3D drive; animated speed is not a computed engineering result.", "status": "State-space model · H-bridge · cascaded PI control", "points": []}},
{
  "id": "circuitflow",
  "project": "CircuitFlow",
  "href": "/projects/circuitflow",
  "tag": "QElectroTech · Python · JavaScript",
  "fr": {
    "verb": "Vérifier.",
    "eyebrow": "Du schéma à la commande",
    "title": "Vérifier la logique avant le câblage.",
    "text": "Explorer une chaîne de démarrage direct et observer le principe de l’alimentation du moteur après fermeture du contacteur.",
    "caption": "Vue 3D schématique des folios 03.1 et 03.2 : Q1, Q2, alimentation 24 V CC, K1, F1, S0, S1 et M1. Les états logiques suivent un modèle dédié vérifié contre les essais CircuitFlow ; ni calcul physique ni plan de câblage d’armoire.",
    "status": "Prototype logiciel · essais de logique · aucune qualification industrielle",
    "points": [
      "Protection",
      "Contacteur",
      "Moteur"
    ]
  },
  "en": {
    "verb": "Verify.",
    "eyebrow": "From schematic to control logic",
    "title": "Check the logic before wiring.",
    "text": "Explore a direct-on-line motor starter and see how closing the contactor permits motor operation.",
    "caption": "Schematic 3D view of sheets 03.1 and 03.2: Q1, Q2, 24 V DC supply, K1, F1, S0, S1 and M1. A dedicated logic model checked against CircuitFlow tests drives the states; no physical calculation or panel wiring drawing.",
    "status": "Software prototype · logic tests · no industrial qualification",
    "points": [
      "Protection",
      "Contactor",
      "Motor"
    ]
  }
}
];

export function sceneForProject(slug) { return scenes.find(scene => scene.href === `/projects/${slug}`); }
