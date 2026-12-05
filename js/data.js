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

  // Programme v1 (déc. 2026) : 4 séances, blocs de 5 semaines (semaine 5 allégée + tests).
  // Champs : n nom, m muscle, s séries, r reps, rir, rest (s), t cible, why, cues (consignes)
  const PROGRAM_TEMPLATE = [
    { key: 'haut_force', name: 'Haut · Force', exos: [
      { n: 'Développé couché barre', m: 'pecs', s: 4, r: '4-6', rir: '2', rest: 180, t: 'Pecs (sternal), triceps, épaules avant', why: 'Mouvement roi pour la force du haut du corps.', cues: 'Omoplates serrées et basses, pieds ancrés au sol. Barre qui touche le bas des pecs, coudes à environ 45°. Pousse vers le haut et légèrement vers l’arrière.' },
      { n: 'Tractions lestées', m: 'dorsaux', s: 4, r: '4-6', rir: '2', rest: 180, t: 'Grand dorsal, biceps', why: 'Force de tirage vertical : la base d’un dos large.', cues: 'Pars bras tendus, poitrine vers la barre, sans élan. Ajoute du poids seulement si tu fais 6 propres au poids du corps.' },
      { n: 'Développé militaire barre', m: 'epaules', s: 3, r: '5-6', rir: '2', rest: 150, t: 'Épaules (antérieur, latéral), triceps', why: 'Épaules fortes et pleines.', cues: 'Debout, fessiers et abdos serrés, pas de cambrure. La tête passe sous la barre puis revient dessous en haut.' },
      { n: 'Rowing barre', m: 'dorsaux', s: 3, r: '6-8', rir: '2', rest: 120, t: 'Milieu du dos, grand dorsal', why: 'Épaisseur du dos, équilibre avec le développé.', cues: 'Buste à environ 45°, dos neutre. Tire la barre vers le nombril, serre les omoplates 1 seconde.' },
      { n: 'Dips', m: 'triceps', s: 3, r: '6-8', rir: '2', rest: 120, t: 'Triceps, bas des pecs', why: 'Gros volume de triceps et bas des pecs.', cues: 'Descends jusqu’à bras à 90°, épaules basses. Lesté si plus de 10 reps au poids du corps.' },
      { n: 'Curl barre EZ', m: 'biceps', s: 2, r: '8-10', rir: '1', rest: 75, t: 'Biceps', why: 'Entretien des bras sans fatiguer le reste.', cues: 'Coudes fixes le long du corps, pas de balancier. Descente contrôlée en 2 secondes.' }
    ] },
    { key: 'bas_force', name: 'Bas · Force + explosivité', exos: [
      { n: 'Box jump', m: 'quads', s: 4, r: '3', rir: '-', rest: 90, t: 'Quadriceps, fessiers, mollets', why: 'Explosivité : réveille ton côté footballeur.', cues: 'Après l’échauffement, à chaque rep tu sautes à fond et tu atterris en douceur, genoux alignés. Redescends en marchant, pas en sautant.' },
      { n: 'Squat barre', m: 'quads', s: 4, r: '4-6', rir: '2', rest: 180, t: 'Quadriceps, fessiers', why: 'Force de base des jambes.', cues: 'Gaine-toi (grande inspiration bloquée). Genoux dans l’axe des pieds, descends au moins cuisses parallèles, dos neutre.' },
      { n: 'Soulevé de terre roumain', m: 'ischios', s: 3, r: '6-8', rir: '2', rest: 150, t: 'Ischios, fessiers, lombaires', why: 'Ischios solides : protège les genoux en course.', cues: 'Genoux légèrement fléchis et fixes. Pousse les fesses en arrière, barre collée aux cuisses, descends jusqu’à sentir l’étirement des ischios.' },
      { n: 'Fentes bulgares', m: 'quads', s: 3, r: '6-8 / jambe', rir: '2', rest: 90, t: 'Quadriceps, fessiers', why: 'Travail unilatéral : corrige les déséquilibres.', cues: 'Pied arrière sur le banc. Descends droit, le genou avant ne rentre pas vers l’intérieur.' },
      { n: 'Mollets debout', m: 'mollets', s: 3, r: '8-10', rir: '1', rest: 60, t: 'Gastrocnémiens', why: 'Ressort de la foulée.', cues: 'Amplitude complète : pause 1 s en bas étiré et 1 s en haut.' },
      { n: 'Relevé de jambes suspendu', m: 'abdos', s: 3, r: '8-12', rir: '1', rest: 60, t: 'Abdos (bas)', why: 'Gainage et abdos visibles.', cues: 'Enroule le bassin vers le haut, sans balancer. Genoux pliés si trop dur.' }
    ] },
    { key: 'haut_v', name: 'Haut · Esthétique (V)', exos: [
      { n: 'Développé incliné haltères', m: 'pecs', s: 3, r: '8-10', rir: '1-2', rest: 120, t: 'Haut des pecs (claviculaire)', why: 'Le haut des pecs remplit le torse.', cues: 'Banc à 30°. Coudes un peu rentrés, haltères qui descendent au niveau du haut des pecs.' },
      { n: 'Tirage vertical prise large', m: 'dorsaux', s: 3, r: '10-12', rir: '1-2', rest: 90, t: 'Grand dorsal (largeur)', why: 'Élargit le dos : forme en V.', cues: 'Poitrine sortie, tire la barre vers le haut des pecs en pensant « coudes vers les hanches ».' },
      { n: 'Élévations latérales', m: 'epaules', s: 4, r: '12-15', rir: '1', rest: 60, t: 'Épaules (latéral)', why: 'La largeur d’épaules, clé du V.', cues: 'Charge légère, buste un peu penché. Monte jusqu’à l’horizontale, coudes légèrement pliés, sans élan.' },
      { n: 'Rowing haltère', m: 'dorsaux', s: 3, r: '10-12', rir: '1-2', rest: 90, t: 'Grand dorsal, milieu du dos', why: 'Volume de dos, un côté à la fois.', cues: 'Main et genou sur le banc, dos plat. Tire le coude vers la hanche.' },
      { n: 'Écarté poulie basse vers le haut', m: 'pecs', s: 3, r: '12-15', rir: '1', rest: 60, t: 'Haut des pecs', why: 'Finition du haut des pecs.', cues: 'Bras légèrement fléchis, ramène les mains vers le haut et le centre, serre 1 s.' },
      { n: 'Face pull', m: 'epaules', s: 3, r: '15', rir: '1', rest: 60, t: 'Épaules (postérieur), trapèzes', why: 'Posture et santé des épaules.', cues: 'Corde au niveau du visage, tire vers les yeux en écartant les mains, coudes hauts.' },
      { n: 'Curl incliné haltères', m: 'biceps', s: 3, r: '10-12', rir: '1', rest: 60, t: 'Biceps (chef long)', why: 'Le « pic » du biceps.', cues: 'Banc à 45°, bras qui pendent derrière le corps. Monte sans avancer les coudes.' },
      { n: 'Extension poulie corde', m: 'triceps', s: 3, r: '10-12', rir: '1', rest: 60, t: 'Triceps', why: 'Le triceps fait 2/3 du bras.', cues: 'Coudes collés au corps, écarte la corde en bas, contrôle la remontée.' }
    ] },
    { key: 'bas_ath', name: 'Bas · Athlétique + gainage', exos: [
      { n: 'Sprints courts 20 m', m: 'quads', s: 6, r: '1', rir: '-', rest: 90, t: 'Ischios, fessiers, mollets', why: 'Vitesse et puissance, comme au foot.', cues: 'Après un vrai échauffement (10 min). Accélération progressive les 2 premiers, puis 90 % maximum. Récupère complètement entre chaque.' },
      { n: 'Hip thrust', m: 'fessiers', s: 4, r: '6-8', rir: '2', rest: 120, t: 'Grand fessier', why: 'Moteur du sprint et du saut.', cues: 'Haut du dos sur le banc, menton rentré. Monte jusqu’à l’alignement épaules-hanches-genoux et serre les fessiers 1 s.' },
      { n: 'Fentes marchées haltères', m: 'fessiers', s: 3, r: '10 / jambe', rir: '2', rest: 90, t: 'Fessiers, quadriceps', why: 'Force unilatérale et stabilité.', cues: 'Grands pas, buste droit, le genou arrière frôle le sol.' },
      { n: 'Leg curl', m: 'ischios', s: 3, r: '10-12', rir: '1', rest: 75, t: 'Ischios', why: 'Prévention des blessures aux ischios.', cues: 'Contrôle la descente en 3 secondes.' },
      { n: 'Mollets assis', m: 'mollets', s: 3, r: '12-15', rir: '1', rest: 60, t: 'Soléaire', why: 'Endurance des mollets pour la course.', cues: 'Pause 1 s en bas et 1 s en haut.' },
      { n: 'Pallof press', m: 'obliques', s: 3, r: '10 / côté', rir: '1', rest: 60, t: 'Obliques, gainage', why: 'Gainage anti-rotation : tronc solide.', cues: 'De profil à la poulie, pousse les mains devant toi sans laisser le buste tourner.' },
      { n: 'Fractionné 10 × 30 s / 60 s', m: 'quads', s: 1, r: '10 tours', rir: '-', rest: 0, t: 'Cardio', why: 'Brûle des calories et améliore le cardio sans abîmer le muscle.', cues: 'Vélo, rameur ou tapis : 30 s vite (8/10) puis 60 s lent. 15 min au total.' }
    ] }
  ];
  // Semaine type : 3 séances en semaine + 1 le week-end + footing. Index 0 = lundi.
  const WEEK_TEMPLATE = { 0: ['haut_force'], 1: ['bas_force'], 2: [], 3: ['haut_v'], 4: [], 5: ['bas_ath'], 6: ['footing'] };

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

  return { MUSCLES, PROGRAM_TEMPLATE, WEEK_TEMPLATE, FOODS, MEAL_PLAN, LEVELS, BADGES };
})();
