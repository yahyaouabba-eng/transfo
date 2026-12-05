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

  // Programme MODÈLE (proposé, pas encore validé) : chargé seulement si l'utilisateur le demande.
  const PROGRAM_TEMPLATE = [
    { name: 'Haut · Force', exos: [['Développé couché barre', 'pecs', 4, '5', 180], ['Rowing barre', 'dorsaux', 4, '6', 150], ['Développé militaire', 'epaules', 3, '6', 150], ['Tractions', 'dorsaux', 3, '6', 150], ['Curl barre EZ', 'biceps', 3, '8', 90], ['Extension poulie corde', 'triceps', 3, '10', 90]] },
    { name: 'Bas · Force + explosivité', exos: [['Squat barre', 'quads', 4, '5', 180], ['Soulevé de terre roumain', 'ischios', 3, '6', 150], ['Box jump', 'quads', 4, '3', 90], ['Fentes bulgares', 'quads', 3, '8', 90], ['Mollets debout', 'mollets', 4, '10', 60], ['Gainage', 'abdos', 3, '45 s', 60]] },
    { name: 'Haut · Esthétique (V)', exos: [['Développé incliné haltères', 'pecs', 3, '10', 90], ['Tirage vertical', 'dorsaux', 3, '10', 90], ['Élévations latérales', 'epaules', 4, '15', 60], ['Rowing haltère', 'dorsaux', 3, '10', 90], ['Face pull', 'epaules', 3, '15', 60], ['Curl incliné', 'biceps', 3, '12', 60], ['Dips', 'triceps', 3, '10', 90]] },
    { name: 'Bas · Athlétique + fractionné', exos: [['Hip thrust', 'fessiers', 4, '8', 120], ['Leg curl', 'ischios', 3, '12', 75], ['Fentes marchées', 'fessiers', 3, '10', 90], ['Leg extension', 'quads', 3, '12', 75], ['Mollets assis', 'mollets', 3, '15', 60], ['Fractionné 30 s / 90 s', 'quads', 6, '1', 90]] }
  ];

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

  return { MUSCLES, PROGRAM_TEMPLATE, FOODS, MEAL_PLAN, LEVELS, BADGES };
})();
