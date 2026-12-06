/* Bibliothèque : muscles, exercices, aliments. Valeurs nutritionnelles pour 100 g d'aliment CRU (moyennes, type table Ciqual/USDA). */
window.TF_DATA = (function () {
  const MUSCLES = {
    pecs: {
      name: 'Pectoraux', view: 'front',
      role: 'Rapprochent le bras du corps et poussent devant toi (développés, pompes).',
      portions: [
        { name: 'Claviculaire (haut)', role: 'Flexion de l’épaule, bras vers le haut', exos: ['Développé incliné haltères', 'Écarté poulie basse vers le haut', 'Développé incliné barre'] },
        { name: 'Sternale (milieu)', role: 'Adduction horizontale, la plus grosse partie', exos: ['Développé couché barre', 'Pec deck', 'Écarté haltères'] },
        { name: 'Abdominale (bas)', role: 'Ramène le bras vers le bas', exos: ['Dips buste penché', 'Écarté poulie haute vers le bas', 'Développé décliné'] }
      ],
      exos: [['Développé couché barre', '4×5'], ['Développé incliné haltères', '3×10'], ['Écarté poulie', '3×12'], ['Dips buste penché', '3×10']]
    },
    epaules: {
      name: 'Épaules', view: 'both',
      role: 'Lèvent et tournent le bras. Le faisceau latéral donne la largeur (forme en V).',
      portions: [
        { name: 'Antérieur', role: 'Lever le bras devant', exos: ['Développé militaire', 'Développé haltères assis'] },
        { name: 'Latéral', role: 'Lever le bras sur le côté : largeur', exos: ['Élévations latérales', 'Élévations latérales poulie', 'Tirage menton prise large'] },
        { name: 'Postérieur', role: 'Tirer le bras en arrière, posture', exos: ['Face pull', 'Oiseau haltères', 'Reverse pec deck'] }
      ],
      exos: [['Développé militaire', '4×6'], ['Élévations latérales', '4×15'], ['Face pull', '3×15']]
    },
    trapeze: {
      name: 'Trapèzes', view: 'both',
      role: 'Haussent et rapprochent les omoplates. Donnent l’épaisseur du haut du dos.',
      portions: [
        { name: 'Supérieur', role: 'Hausser les épaules', exos: ['Shrugs haltères', 'Farmer walk'] },
        { name: 'Moyen et inférieur', role: 'Serrer et abaisser les omoplates', exos: ['Rowing poitrine appuyée', 'Face pull', 'Y-raise incliné'] }
      ],
      exos: [['Shrugs haltères', '3×12'], ['Face pull', '3×15'], ['Farmer walk', '3×30 m']]
    },
    dorsaux: {
      name: 'Dorsaux', view: 'back',
      role: 'Tirent le bras vers le bas et l’arrière. Ils font la largeur du dos (le V).',
      portions: [
        { name: 'Grand dorsal', role: 'Largeur : tirages verticaux', exos: ['Tractions', 'Tirage vertical', 'Pull-over poulie'] },
        { name: 'Rhomboïdes / grand rond', role: 'Épaisseur : tirages horizontaux', exos: ['Rowing barre', 'Rowing haltère', 'Tirage horizontal'] }
      ],
      exos: [['Tractions', '4×6'], ['Rowing barre', '4×6'], ['Tirage vertical', '3×10'], ['Rowing haltère', '3×10']]
    },
    lombaires: {
      name: 'Lombaires', view: 'back',
      role: 'Gardent le dos droit et transmettent la force des jambes au haut du corps.',
      portions: [{ name: 'Érecteurs du rachis', role: 'Extension et gainage du dos', exos: ['Soulevé de terre roumain', 'Extension lombaire', 'Bird dog'] }],
      exos: [['Soulevé de terre roumain', '3×6'], ['Extension lombaire', '3×12'], ['Bird dog', '3×10']]
    },
    biceps: {
      name: 'Biceps', view: 'front',
      role: 'Plient le coude et tournent l’avant-bras paume vers le haut.',
      portions: [
        { name: 'Chef long', role: 'Le « pic », travaillé bras en arrière', exos: ['Curl incliné', 'Curl barre EZ'] },
        { name: 'Chef court', role: 'L’épaisseur, travaillé bras devant', exos: ['Curl pupitre', 'Curl concentré'] },
        { name: 'Brachial', role: 'Sous le biceps, pousse le bras vers l’extérieur', exos: ['Curl marteau', 'Curl inversé'] }
      ],
      exos: [['Curl barre EZ', '3×8'], ['Curl marteau', '3×10'], ['Curl incliné', '3×12']]
    },
    triceps: {
      name: 'Triceps', view: 'back',
      role: 'Tendent le coude. C’est 2/3 du volume du bras.',
      portions: [
        { name: 'Chef long', role: 'Travaillé bras au-dessus de la tête', exos: ['Extension nuque poulie', 'Barre au front'] },
        { name: 'Chefs latéral et médial', role: 'Forme en fer à cheval', exos: ['Extension poulie corde', 'Dips', 'Développé couché prise serrée'] }
      ],
      exos: [['Développé couché prise serrée', '3×8'], ['Extension poulie corde', '3×12'], ['Extension nuque poulie', '3×12']]
    },
    avantbras: {
      name: 'Avant-bras', view: 'both',
      role: 'Serrent la main (grip) et plient le poignet.',
      portions: [{ name: 'Fléchisseurs et extenseurs', role: 'Grip et poignet', exos: ['Farmer walk', 'Curl inversé', 'Suspension barre'] }],
      exos: [['Farmer walk', '3×30 m'], ['Curl marteau', '3×10'], ['Suspension barre', '3×max']]
    },
    abdos: {
      name: 'Abdos', view: 'front',
      role: 'Enroulent et gainent le tronc. Visibles quand le taux de gras baisse.',
      portions: [{ name: 'Grand droit', role: 'Flexion du tronc, gainage', exos: ['Relevé de jambes suspendu', 'Crunch poulie', 'Roue abdominale'] }],
      exos: [['Relevé de jambes suspendu', '3×10'], ['Crunch poulie', '3×12'], ['Gainage', '3×45 s']]
    },
    obliques: {
      name: 'Obliques', view: 'front',
      role: 'Tournent et stabilisent le tronc. Importants pour le sprint et les frappes.',
      portions: [{ name: 'Obliques interne et externe', role: 'Rotation et anti-rotation', exos: ['Pallof press', 'Gainage latéral', 'Woodchopper'] }],
      exos: [['Pallof press', '3×10'], ['Gainage latéral', '3×30 s'], ['Woodchopper', '3×12']]
    },
    quads: {
      name: 'Quadriceps', view: 'front',
      role: 'Tendent le genou : sprint, saut, squat. Clé pour la course.',
      portions: [
        { name: 'Vaste latéral et médial', role: 'Extension du genou, stabilité', exos: ['Squat barre', 'Presse à cuisses', 'Leg extension'] },
        { name: 'Droit fémoral', role: 'Extension du genou + flexion de hanche', exos: ['Fentes bulgares', 'Leg extension', 'Sissy squat'] }
      ],
      exos: [['Squat barre', '4×5'], ['Fentes bulgares', '3×8'], ['Leg extension', '3×12']]
    },
    ischios: {
      name: 'Ischio-jambiers', view: 'back',
      role: 'Plient le genou et tendent la hanche. Protègent les genoux en course.',
      portions: [{ name: 'Biceps fémoral, semi-tendineux', role: 'Flexion du genou, extension de hanche', exos: ['Soulevé de terre roumain', 'Leg curl', 'Nordic curl'] }],
      exos: [['Soulevé de terre roumain', '3×6'], ['Leg curl', '3×12'], ['Nordic curl', '3×5']]
    },
    fessiers: {
      name: 'Fessiers', view: 'back',
      role: 'Tendent la hanche : moteur du sprint et du saut.',
      portions: [
        { name: 'Grand fessier', role: 'Extension de hanche, puissance', exos: ['Hip thrust', 'Squat barre', 'Fentes marchées'] },
        { name: 'Moyen fessier', role: 'Stabilité du bassin en course', exos: ['Abduction poulie', 'Marche latérale élastique'] }
      ],
      exos: [['Hip thrust', '4×8'], ['Fentes marchées', '3×10'], ['Abduction poulie', '3×15']]
    },
    mollets: {
      name: 'Mollets', view: 'back',
      role: 'Poussent sur la pointe du pied. Ressort de la foulée.',
      portions: [
        { name: 'Gastrocnémien', role: 'Travaillé jambe tendue', exos: ['Mollets debout', 'Sauts à la corde'] },
        { name: 'Soléaire', role: 'Travaillé genou plié, endurance', exos: ['Mollets assis'] }
      ],
      exos: [['Mollets debout', '4×10'], ['Mollets assis', '3×15'], ['Sauts à la corde', '3×1 min']]
    }
  };

  // Programme v2 hybride (déc. 2026) : bases de force + athlétique (puissance, gainage, finisher). ~1 h par séance.
  // Champs : n nom, m muscle, s séries, r reps, rir, rest (s), t cible, why, cues ; type 'bloc' = étape sans charge (échauffement, finisher).
  const WARMUP_HAUT = { type: 'bloc', n: 'Échauffement haut du corps (8 min)', m: 'epaules', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Épaules, haut du dos, cardio', why: 'Prépare les articulations et monte la température : meilleure perf, moins de blessures.', cues: '2 min de rameur facile. Puis 2 tours : 15 écartés élastique (band pull-apart), 10 rotations d’épaules avec bâton, 10 pompes scapulaires, 20 s de planche. Termine par 2 séries légères du premier exercice.' };
  const WARMUP_BAS = { type: 'bloc', n: 'Échauffement bas du corps (8 min)', m: 'fessiers', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Hanches, chevilles, cardio', why: 'Ouvre les hanches et les chevilles, active les fessiers.', cues: '2 min de vélo ou corde à sauter. Puis 2 tours : 10 squats poids du corps, 8 fentes arrière par jambe, 10 ponts fessiers, 10 balanciers de jambe par côté, 20 sautillements sur place.' };
  const PROGRAM_TEMPLATE = [
    { key: 'haut_force', name: 'Haut · Force + puissance', exos: [
      WARMUP_HAUT,
      { n: 'Lancer médecine-ball poitrine', m: 'pecs', s: 4, r: '5', rir: '-', rest: 60, t: 'Pecs, triceps, épaules (puissance)', why: 'Puissance de poussée : rend le haut du corps explosif.', cues: 'Ballon de 4 à 6 kg, face au mur à 2 m. Lance le plus fort possible depuis la poitrine, rattrape et relance. Qualité maximale, pas de fatigue.' },
      { n: 'Développé couché barre', m: 'pecs', s: 4, r: '4-6', rir: '2', rest: 180, t: 'Pecs (sternal), triceps, épaules avant', why: 'Base de la force du haut du corps.', cues: 'Omoplates serrées et basses, pieds ancrés. Barre au bas des pecs, coudes à environ 45°. Pousse fort et contrôle la descente.' },
      { n: 'Tractions', m: 'dorsaux', s: 4, r: '4-6', rir: '2', rest: 150, t: 'Grand dorsal, biceps', why: 'Force de tirage et dos large. Indispensable pour un corps athlétique.', cues: 'Bras tendus au départ, poitrine vers la barre, sans élan. Lesté si tu fais plus de 6 reps propres, élastique si moins de 4.' },
      { n: 'Développé militaire haltères debout', m: 'epaules', s: 3, r: '6-8', rir: '2', rest: 120, t: 'Épaules, triceps, gainage', why: 'Épaules fortes et stables, gainage en bonus.', cues: 'Debout, fessiers et abdos serrés, pas de cambrure. Pousse les haltères au-dessus de la tête, paumes face à face.' },
      { n: 'Rowing haltère', m: 'dorsaux', s: 3, r: '8-10', rir: '1-2', rest: 90, t: 'Milieu du dos, grand dorsal', why: 'Épaisseur du dos et équilibre des épaules.', cues: 'Main et genou sur le banc, dos plat. Tire le coude vers la hanche, pause 1 s en haut.' },
      { n: 'Farmer walk', m: 'avantbras', s: 3, r: '30 m', rir: '-', rest: 60, t: 'Avant-bras, trapèzes, gainage', why: 'Grip et gainage « en vrai » : solide et stable.', cues: 'Haltères ou kettlebells lourds, épaules basses, buste droit. Petits pas rapides.' },
      { type: 'bloc', n: 'Finisher EMOM 8 min', m: 'fessiers', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Cardio, fessiers, pecs', why: 'Brûle des calories et donne de la caisse sans épuiser.', cues: 'Chaque minute pendant 8 min. Minutes impaires : 12 kettlebell swings. Minutes paires : 10 pompes. Repos le temps qui reste dans la minute.' }
    ] },
    { key: 'bas_force', name: 'Bas · Force + explosivité', exos: [
      WARMUP_BAS,
      { n: 'Box jump', m: 'quads', s: 4, r: '3', rir: '-', rest: 90, t: 'Quadriceps, fessiers, mollets', why: 'Explosivité et réactivité.', cues: 'Saute à fond, atterris en douceur, genoux alignés avec les pieds. Redescends en marchant.' },
      { n: 'Squat barre', m: 'quads', s: 4, r: '4-6', rir: '2', rest: 180, t: 'Quadriceps, fessiers', why: 'Base de la force des jambes.', cues: 'Grande inspiration bloquée, genoux dans l’axe des pieds, au moins cuisses parallèles, dos neutre.' },
      { n: 'Soulevé de terre roumain', m: 'ischios', s: 3, r: '6-8', rir: '2', rest: 150, t: 'Ischios, fessiers, lombaires', why: 'Chaîne arrière solide : course, sprint et dos protégé.', cues: 'Genoux légèrement fléchis, fesses en arrière, barre collée aux cuisses. Descends jusqu’à l’étirement des ischios.' },
      { n: 'Fentes bulgares haltères', m: 'quads', s: 3, r: '8 / jambe', rir: '2', rest: 90, t: 'Quadriceps, fessiers', why: 'Équilibre et force sur une jambe, comme en course.', cues: 'Pied arrière sur le banc, descends droit, genou avant stable.' },
      { n: 'Pallof press', m: 'obliques', s: 3, r: '10 / côté', rir: '1', rest: 60, t: 'Obliques, gainage', why: 'Tronc qui résiste à la rotation : plus stable, plus agile.', cues: 'De profil à la poulie, pousse les mains devant toi sans que le buste tourne.' },
      { type: 'bloc', n: 'Finisher rameur 8 min', m: 'quads', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Cardio, jambes, dos', why: 'Cardio puissant qui garde le muscle.', cues: '4 tours : 250 m vite au rameur, puis 1 min de récupération. Pousse avec les jambes d’abord, puis tire avec les bras.' }
    ] },
    { key: 'haut_v', name: 'Haut · Esthétique + gainage (V)', exos: [
      WARMUP_HAUT,
      { n: 'Slam médecine-ball', m: 'abdos', s: 4, r: '6', rir: '-', rest: 60, t: 'Abdos, dorsaux, épaules', why: 'Puissance de tout le corps et gainage dynamique.', cues: 'Ballon au-dessus de la tête bras tendus, puis frappe-le au sol de toutes tes forces en fléchissant les hanches. Rattrape et enchaîne.' },
      { n: 'Développé incliné haltères', m: 'pecs', s: 3, r: '8-10', rir: '1-2', rest: 120, t: 'Haut des pecs', why: 'Le haut des pecs remplit le torse.', cues: 'Banc à 30°, haltères au niveau du haut des pecs, coudes un peu rentrés.' },
      { n: 'Tractions prise large', m: 'dorsaux', s: 3, r: '8-10', rir: '1-2', rest: 90, t: 'Grand dorsal (largeur)', why: 'Le V : un dos large.', cues: 'Si trop dur, fais du tirage vertical prise large. Poitrine sortie, coudes vers les hanches.' },
      { n: 'Élévations latérales', m: 'epaules', s: 4, r: '12-15', rir: '1', rest: 60, t: 'Épaules (latéral)', why: 'La largeur d’épaules.', cues: 'Charge légère, monte jusqu’à l’horizontale sans élan.' },
      { n: 'Rowing inversé TRX', m: 'dorsaux', s: 3, r: '10-12', rir: '1', rest: 60, t: 'Haut du dos, gainage', why: 'Dos et gainage au poids du corps.', cues: 'Corps gainé en planche, tire la poitrine vers les poignées. Plus tu es incliné, plus c’est dur.' },
      { n: 'Curl incliné haltères', m: 'biceps', s: 3, r: '10-12', rir: '1', rest: 60, t: 'Biceps', why: 'Des bras pleins.', cues: 'Banc à 45°, bras derrière le corps, monte sans avancer les coudes.' },
      { n: 'Extension poulie corde', m: 'triceps', s: 3, r: '10-12', rir: '1', rest: 60, t: 'Triceps', why: 'Le triceps fait 2/3 du bras.', cues: 'Coudes collés au corps, écarte la corde en bas.' },
      { type: 'bloc', n: 'Finisher battle rope 8 min', m: 'epaules', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Cardio, épaules, gainage', why: 'Cardio intense pour le haut du corps.', cues: '8 tours : 30 s de battle rope (vagues alternées), puis 30 s de repos. Sans corde : 8 burpees à chaque tour.' }
    ] },
    { key: 'bas_ath', name: 'Bas · Athlétique + agilité', exos: [
      { type: 'bloc', n: 'Échauffement + appuis (10 min)', m: 'mollets', s: 1, r: '10 min', rir: '-', rest: 0, t: 'Chevilles, hanches, coordination', why: 'Prépare aux sprints et travaille l’agilité.', cues: '3 min de footing léger. Puis 2 tours : montées de genoux 15 m, talons-fesses 15 m, pas chassés 15 m de chaque côté, 10 squats sautés légers. Ensuite 2 accélérations progressives.' },
      { n: 'Sprints 20 m', m: 'quads', s: 6, r: '1', rir: '-', rest: 90, t: 'Ischios, fessiers, mollets', why: 'Vitesse et puissance.', cues: 'À 90 % de ta vitesse. Récupère complètement entre chaque sprint.' },
      { n: 'Navette 5-10-5', m: 'fessiers', s: 4, r: '1', rir: '-', rest: 90, t: 'Agilité, appuis', why: 'Changements de direction : léger et agile.', cues: 'Trois plots à 5 m d’écart. Pars du centre, 5 m à droite, touche, 10 m à gauche, touche, 5 m pour revenir au centre. Reste bas sur les appuis.' },
      { n: 'Hip thrust', m: 'fessiers', s: 4, r: '6-8', rir: '2', rest: 120, t: 'Grand fessier', why: 'Moteur du sprint et du saut.', cues: 'Haut du dos sur le banc, menton rentré, serre les fessiers 1 s en haut.' },
      { n: 'Fentes marchées haltères', m: 'fessiers', s: 3, r: '10 / jambe', rir: '2', rest: 90, t: 'Fessiers, quadriceps', why: 'Force unilatérale et stabilité.', cues: 'Grands pas, buste droit, genou arrière qui frôle le sol.' },
      { n: 'Leg curl', m: 'ischios', s: 3, r: '10-12', rir: '1', rest: 75, t: 'Ischios', why: 'Prévention des blessures aux ischios.', cues: 'Descente contrôlée en 3 s.' },
      { n: 'Suitcase carry', m: 'obliques', s: 3, r: '20 m / côté', rir: '-', rest: 60, t: 'Obliques, gainage', why: 'Gainage anti-inclinaison, utile au quotidien et en course.', cues: 'Une seule kettlebell lourde d’un côté, reste parfaitement droit en marchant.' },
      { type: 'bloc', n: 'Finisher AMRAP 10 min', m: 'fessiers', s: 1, r: '10 min', rir: '-', rest: 0, t: 'Tout le corps, cardio', why: 'Condition physique « CrossFit-like » sans excès.', cues: 'Le plus de tours possible en 10 min : 10 kettlebell swings, 10 goblet squats, 200 m de rameur. Note ton nombre de tours. Si le sled est dispo : 6 × 20 m de poussée à la place.' }
    ] },
    { key: 'athlete', name: 'Athlète · Circuit léger', exos: [
      { type: 'bloc', n: 'Échauffement + mobilité (8 min)', m: 'fessiers', s: 1, r: '8 min', rir: '-', rest: 0, t: 'Hanches, épaules, chevilles', why: 'Séance légère : on bouge, on transpire, sans charge lourde pour bien récupérer.', cues: '3 min de rameur facile. Puis 2 tours : 10 squats poids du corps, 10 rotations d’épaules au bâton, 8 fentes arrière par jambe, 20 s de planche.' },
      { type: 'bloc', n: 'Circuit 4 tours (≈ 20 min)', m: 'fessiers', s: 1, r: '4 tours', rir: '-', rest: 0, t: 'Tout le corps, cardio', why: 'Cardio-muscu : condition physique et dépense calorique, sans fatiguer les gros muscles pour les séances lourdes.', cues: 'Enchaîne sans pause, puis 90 s de repos entre les tours : 15 kettlebell swings (charge moyenne), 250 m de rameur, 10 rowings TRX, 10 pompes, 30 s de mountain climbers.' },
      { n: 'Curl marteau haltères', m: 'biceps', s: 2, r: '12-15', rir: '2', rest: 60, t: 'Biceps, brachial, avant-bras', why: 'Un peu de volume pour les bras, léger.', cues: 'Paumes face à face, coudes fixes, descente contrôlée.' },
      { n: 'Pompes diamant', m: 'triceps', s: 2, r: 'max -2', rir: '2', rest: 60, t: 'Triceps, pecs', why: 'Triceps au poids du corps.', cues: 'Mains rapprochées sous la poitrine, coudes le long du corps. Arrête-toi 2 reps avant l’échec.' },
      { n: 'Roue abdominale', m: 'abdos', s: 3, r: '8-10', rir: '2', rest: 60, t: 'Abdos, gainage', why: 'Abdos solides et ventre gainé.', cues: 'À genoux, dos rond léger, avance tant que le bas du dos ne se creuse pas. Reviens en contractant les abdos.' },
      { n: 'Gainage latéral', m: 'obliques', s: 2, r: '30 s / côté', rir: '-', rest: 30, t: 'Obliques', why: 'Taille gainée, tronc stable.', cues: 'Corps aligné, hanches hautes, respire normalement.' },
      { type: 'bloc', n: 'Retour au calme + étirements (5 min)', m: 'ischios', s: 1, r: '5 min', rir: '-', rest: 0, t: 'Mobilité', why: 'Récupération et souplesse.', cues: '30 s par position : fléchisseurs de hanche (fente basse), ischios, pectoraux contre un mur, dorsaux (suspension ou étirement à la barre), mollets.' }
    ] }
  ];
  // Semaine type : 3 séances en semaine + 1 le week-end + footing. Index 0 = lundi.
  const WEEK_TEMPLATE = { 0: ['haut_force'], 1: ['bas_force'], 2: [], 3: ['haut_v'], 4: ['athlete'], 5: ['bas_ath'], 6: ['footing'] };
  const PROGRAM_VERSION = 3, PROGRAM_LABEL = 'programme v2 · 5 séances';

  // kcal, P, G, L pour 100 g cru ; cook = poids cuit / poids cru ; unit = poids d'une unité (g) si pertinent
  const FOODS = {
    riz: { name: 'Riz basmati', kcal: 350, p: 8, g: 78, l: 0.9, cook: 2.7, ben: 'Glucides pour l’énergie des séances.' },
    pates: { name: 'Pâtes', kcal: 357, p: 12.5, g: 71, l: 1.5, cook: 2.3, ben: 'Glucides, recharge du glycogène.' },
    patate_douce: { name: 'Patate douce', kcal: 86, p: 1.6, g: 20, l: 0.1, cook: 0.95, ben: 'Fibres, potassium, vitamine A.' },
    pdt: { name: 'Pomme de terre', kcal: 77, p: 2, g: 17, l: 0.1, cook: 0.95, ben: 'Très rassasiante pour peu de calories.' },
    avoine: { name: 'Flocons d’avoine', kcal: 372, p: 13.5, g: 58.7, l: 7, cook: 1, ben: 'Fibres (bêta-glucanes), énergie durable.' },
    pain_complet: { name: 'Pain complet', kcal: 247, p: 9, g: 41, l: 3.4, cook: 1, ben: 'Glucides et fibres.' },
    lentilles: { name: 'Lentilles', kcal: 352, p: 24.6, g: 52.7, l: 1.1, cook: 2.5, ben: 'Protéines végétales, fibres, fer.' },
    poulet: { name: 'Blanc de poulet', kcal: 110, p: 23, g: 0, l: 1.5, cook: 0.75, ben: 'Protéines complètes riches en leucine : construit le muscle.' },
    dinde: { name: 'Escalope de dinde', kcal: 105, p: 23.5, g: 0, l: 1.2, cook: 0.75, ben: 'Protéines maigres.' },
    boeuf5: { name: 'Steak haché 5 %', kcal: 125, p: 21, g: 0, l: 5, cook: 0.75, ben: 'Protéines, fer, zinc, B12.' },
    cabillaud: { name: 'Cabillaud', kcal: 82, p: 18, g: 0, l: 0.7, cook: 0.8, ben: 'Protéines très maigres, iode.' },
    saumon: { name: 'Saumon', kcal: 200, p: 20, g: 0, l: 13, cook: 0.8, ben: 'Oméga-3 (cœur, récupération).' },
    thon: { name: 'Thon au naturel', kcal: 116, p: 26, g: 0, l: 1, cook: 1, ben: 'Protéines pratiques et maigres.' },
    oeuf: { name: 'Œuf', kcal: 143, p: 12.6, g: 0.7, l: 9.5, cook: 1, unit: 55, ben: 'Protéines complètes, choline.' },
    skyr: { name: 'Skyr nature', kcal: 63, p: 11, g: 4, l: 0.2, cook: 1, ben: 'Beaucoup de protéines, peu de gras.' },
    fromage_blanc: { name: 'Fromage blanc 0 %', kcal: 49, p: 7.5, g: 4, l: 0.2, cook: 1, ben: 'Protéines lentes (caséine).' },
    banane: { name: 'Banane', kcal: 89, p: 1.1, g: 23, l: 0.3, cook: 1, unit: 120, ben: 'Glucides rapides, potassium.' },
    pomme: { name: 'Pomme', kcal: 52, p: 0.3, g: 14, l: 0.2, cook: 1, unit: 150, ben: 'Fibres, satiété.' },
    fruits_rouges: { name: 'Fruits rouges', kcal: 50, p: 1, g: 11, l: 0.3, cook: 1, ben: 'Antioxydants, vitamine C.' },
    brocoli: { name: 'Brocoli', kcal: 34, p: 2.8, g: 7, l: 0.4, cook: 0.9, ben: 'Fibres, vitamine C, satiété.' },
    haricots_verts: { name: 'Haricots verts', kcal: 31, p: 1.8, g: 7, l: 0.2, cook: 0.95, ben: 'Fibres, très peu caloriques.' },
    legumes: { name: 'Légumes variés', kcal: 30, p: 1.5, g: 6, l: 0.3, cook: 0.9, ben: 'Fibres, vitamines, satiété.' },
    huile_olive: { name: 'Huile d’olive', kcal: 884, p: 0, g: 0, l: 100, cook: 1, ben: 'Bons lipides (mono-insaturés).' },
    amandes: { name: 'Amandes', kcal: 579, p: 21, g: 9, l: 50, cook: 1, ben: 'Bons lipides, magnésium.' },
    avocat: { name: 'Avocat', kcal: 160, p: 2, g: 2, l: 15, cook: 1, ben: 'Bons lipides, potassium.' },
    pois_chiches: { name: 'Pois chiches (boîte, égouttés)', kcal: 135, p: 7.5, g: 18, l: 2.5, cook: 1, ben: 'Fibres et protéines végétales, satiété.' },
    semoule: { name: 'Semoule complète', kcal: 355, p: 12, g: 72, l: 1.5, cook: 2.5, ben: 'Glucides rapides à préparer, fibres.' },
    sauce_tomate: { name: 'Coulis de tomate', kcal: 35, p: 1.5, g: 6, l: 0.2, cook: 1, ben: 'Sauce légère, lycopène.' },
    whey: { name: 'Whey', kcal: 380, p: 78, g: 7, l: 5, cook: 1, ben: 'Protéines rapides, pratique.' }
  };

  // Plan repas semaine type (≈ 2 100 kcal, ≈ 170 g de protéines), chargé à la demande. Index 0 = lundi.
  const MEAL_PLAN = [[{"name": "Petit-déj · Bol avoine", "time": "07:45", "items": [{"food": "avoine", "g": 60}, {"food": "skyr", "g": 250}, {"food": "banane", "g": 120}, {"food": "amandes", "g": 15}]}, {"name": "Gamelle · Poulet riz brocoli", "time": "12:30", "items": [{"food": "riz", "g": 80}, {"food": "poulet", "g": 200}, {"food": "brocoli", "g": 200}, {"food": "huile_olive", "g": 10}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Cabillaud pommes de terre", "time": "20:30", "items": [{"food": "cabillaud", "g": 220}, {"food": "pdt", "g": 300}, {"food": "haricots_verts", "g": 200}, {"food": "huile_olive", "g": 10}]}], [{"name": "Petit-déj · Œufs & tartines", "time": "07:45", "items": [{"food": "oeuf", "g": 165}, {"food": "pain_complet", "g": 70}, {"food": "fromage_blanc", "g": 200}, {"food": "fruits_rouges", "g": 150}]}, {"name": "Gamelle · Bœuf patate douce", "time": "12:30", "items": [{"food": "boeuf5", "g": 200}, {"food": "patate_douce", "g": 350}, {"food": "haricots_verts", "g": 200}, {"food": "huile_olive", "g": 5}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Saumon riz brocoli", "time": "20:30", "items": [{"food": "saumon", "g": 170}, {"food": "riz", "g": 60}, {"food": "brocoli", "g": 200}]}], [{"name": "Petit-déj · Bol avoine", "time": "07:45", "items": [{"food": "avoine", "g": 60}, {"food": "skyr", "g": 250}, {"food": "banane", "g": 120}, {"food": "amandes", "g": 15}]}, {"name": "Gamelle · Pâtes dinde tomate", "time": "12:30", "items": [{"food": "pates", "g": 90}, {"food": "dinde", "g": 200}, {"food": "sauce_tomate", "g": 150}, {"food": "legumes", "g": 150}, {"food": "huile_olive", "g": 5}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Lentilles poulet tomate", "time": "20:30", "items": [{"food": "lentilles", "g": 60}, {"food": "poulet", "g": 150}, {"food": "legumes", "g": 200}, {"food": "sauce_tomate", "g": 100}, {"food": "huile_olive", "g": 10}]}], [{"name": "Petit-déj · Œufs & tartines", "time": "07:45", "items": [{"food": "oeuf", "g": 165}, {"food": "pain_complet", "g": 70}, {"food": "fromage_blanc", "g": 200}, {"food": "fruits_rouges", "g": 150}]}, {"name": "Gamelle · Couscous poulet pois chiches", "time": "12:30", "items": [{"food": "semoule", "g": 60}, {"food": "poulet", "g": 180}, {"food": "pois_chiches", "g": 100}, {"food": "legumes", "g": 200}, {"food": "huile_olive", "g": 10}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Steak haché pommes de terre", "time": "20:30", "items": [{"food": "boeuf5", "g": 150}, {"food": "pdt", "g": 300}, {"food": "legumes", "g": 200}, {"food": "huile_olive", "g": 10}]}], [{"name": "Petit-déj · Bol avoine", "time": "07:45", "items": [{"food": "avoine", "g": 60}, {"food": "skyr", "g": 250}, {"food": "banane", "g": 120}, {"food": "amandes", "g": 15}]}, {"name": "Gamelle · Poulet riz brocoli", "time": "12:30", "items": [{"food": "riz", "g": 80}, {"food": "poulet", "g": 200}, {"food": "brocoli", "g": 200}, {"food": "huile_olive", "g": 10}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Saumon riz brocoli", "time": "20:30", "items": [{"food": "saumon", "g": 170}, {"food": "riz", "g": 60}, {"food": "brocoli", "g": 200}]}], [{"name": "Petit-déj · Œufs & tartines", "time": "07:45", "items": [{"food": "oeuf", "g": 165}, {"food": "pain_complet", "g": 70}, {"food": "fromage_blanc", "g": 200}, {"food": "fruits_rouges", "g": 150}]}, {"name": "Gamelle · Pâtes dinde tomate", "time": "12:30", "items": [{"food": "pates", "g": 90}, {"food": "dinde", "g": 200}, {"food": "sauce_tomate", "g": 150}, {"food": "legumes", "g": 150}, {"food": "huile_olive", "g": 5}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Cabillaud pommes de terre", "time": "20:30", "items": [{"food": "cabillaud", "g": 220}, {"food": "pdt", "g": 300}, {"food": "haricots_verts", "g": 200}, {"food": "huile_olive", "g": 10}]}], [{"name": "Petit-déj · Bol avoine", "time": "07:45", "items": [{"food": "avoine", "g": 60}, {"food": "skyr", "g": 250}, {"food": "banane", "g": 120}, {"food": "amandes", "g": 15}]}, {"name": "Gamelle · Couscous poulet pois chiches", "time": "12:30", "items": [{"food": "semoule", "g": 60}, {"food": "poulet", "g": 180}, {"food": "pois_chiches", "g": 100}, {"food": "legumes", "g": 200}, {"food": "huile_olive", "g": 10}]}, {"name": "Collation · Skyr fruit amandes", "time": "16:30", "items": [{"food": "skyr", "g": 150}, {"food": "pomme", "g": 150}, {"food": "amandes", "g": 20}]}, {"name": "Dîner · Lentilles poulet tomate", "time": "20:30", "items": [{"food": "lentilles", "g": 60}, {"food": "poulet", "g": 150}, {"food": "legumes", "g": 200}, {"food": "sauce_tomate", "g": 100}, {"food": "huile_olive", "g": 10}]}]];

  const LEVELS = ['Débutant motivé', 'Régulier', 'Solide', 'Athlète en construction', 'Machine', 'Athlète', 'Élite', 'Légende'];

  const BADGES = [
    { id: 'first_session', name: '1re séance', test: (s) => s.history.length >= 1 },
    { id: 'ten_sessions', name: '10 séances', test: (s) => s.history.length >= 10 },
    { id: 'streak7', name: 'Série 7 jours', test: (s, c) => c.bestStreak >= 7 },
    { id: 'streak30', name: 'Série 30 jours', test: (s, c) => c.bestStreak >= 30 },
    { id: 'pr', name: '1er record', test: (s, c) => c.prs >= 1 },
    { id: 'minus2', name: '−2 kg', test: (s, c) => c.weightLoss >= 2 },
    { id: 'bilan4', name: '4 bilans', test: (s) => s.bilans.length >= 4 },
    { id: 'photo', name: '1re photo', test: (s, c) => c.photos >= 1 }
  ];

  return { MUSCLES, PROGRAM_TEMPLATE, WEEK_TEMPLATE, PROGRAM_VERSION, PROGRAM_LABEL, FOODS, MEAL_PLAN, LEVELS, BADGES };
})();
