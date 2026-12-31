// Scénarios des films, un par page. Chaque plan reprend une information écrite sur la page concernée :
// si une formule, une durée ou une étape change sur la page, la changer aussi ici.
type Any = any;
export type Plan = { d: number; t: string; s?: string; sc?: Any; plein?: string; off?: number; lie?: boolean };
const S = (d: number, t: string, s: string, gens: Any[], decor: Any[] = [], devant: Any[] = [], o: Any = {}): Plan => ({ d, t, s, sc: { gens, decor, devant, ...o } });
const k = (a: Any[]) => [[0, 1, a[0]], ...a.slice(1)];
const G = (r: string) => (x: Any, a: Any[], o: Any = {}) => ({ r, x, k: k(a), e: [[0, 1, .85]], ...o });
const Co = (x: Any, a: Any[], o: Any = {}) => ({ r: 'coach', x, f: -1, k: k(a), ...o });
const Cl = G('client'), Se = (x: Any, a: Any[], o: Any = {}) => G('senior')(x, a, { ech: .93, ...o }), So = G('soin'), Ar = G('artiste');
const gris = { e: [[0, 1, .12]] };
const va = (a: number, b: number, t = .2, d = 1.9) => [[0, 1, a], [t, d, b]];
const R = (a: string, b: string, per = 1.7, t0 = .3) => ({ a, b, per, t0 });
const Su = (suite: string[], per = .85, t0 = .3) => ({ suite, per, t0 });
const L = (d: number, t: string, s: string, i: Any[], o: Any = {}): Plan => S(d, t, s, [], [['lignes', { i, ...o }]], [], { ray: [[0, 1, 1000]] });
const N = (d: number, t: string, s: string, o: Any): Plan => S(d, t, s, [], [['chiffre', o]], [], { ray: [[0, 1, 950]] });
const RAY = { ray: [[0, 1, 780]] };
const onde = (t: number, x = 0) => ({ chocs: [[t, x]] });
const REP = 'Le premier appel est offert.', H48 = 'Réponse sous 48 h ouvrées.';

// décors propres aux pages
const c1 = '#14264f', c2 = '#1b3166', c3 = '#2d477f', c4 = '#5b82d8', cl = '#8fb8ff', bl = '#dbe7ff';
const arbre = (x: number, h = 300) => [['r', x - 9, -h * .5, 18, h * .5, 6, '#1f3363'], ['c', x, -h * .72, h * .27, c2], ['c', x - h * .16, -h * .56, h * .19, c1], ['c', x + h * .17, -h * .55, h * .2, '#1f3a78']];
const PARC = ['formes', { f: [...arbre(-540, 420), ...arbre(-300, 330), ...arbre(330, 380), ...arbre(560, 450), ['r', -900, -8, 1800, 16, 8, '#17305f']] }];
const LUNE = ['formes', { f: [['c', 230, -520, 44, '#dbe7ff'], ['c', 250, -530, 38, '#0a1531']] }];
const TENTE = (x: number) => [['p', [[x - 130, 0], [x, -190], [x + 130, 0]], '#2f5fc4'], ['p', [[x - 34, 0], [x, -150], [x + 34, 0]], '#0c1a3a']];
const CAMP = ['formes', { f: [...arbre(-560, 460), ...arbre(560, 430), ...TENTE(-330), ...TENTE(390)] }];
const LIT = (x: number, y = 0) => [['r', x - 170, y - 110, 340, 62, 16, c3], ['r', x - 170, y - 190, 26, 190, 10, c2], ['r', x - 140, y - 142, 90, 40, 16, bl], ['r', x - 40, y - 124, 204, 44, 14, '#3f63b4'], ['r', x + 150, y - 140, 22, 140, 10, c2]];
const CHAMBRE = ['formes', { f: [['r', -300, -560, 250, 300, 12, '#12254f', '#40609f', 4], ['l', [[-175, -560], [-175, -260]], '#40609f', 4], ['c', -110, -480, 26, '#dbe7ff'], ...LIT(-150), ['r', 250, -330, 12, 330, 6, c3], ['p', [[212, -330], [300, -330], [280, -400], [232, -400]], '#9cc3ff']] }];
const HOTEL = ['formes', { f: [['r', -300, -600, 600, 600, 8, c1], ['r', -120, -590, 240, 62, 12, '#2f6fed'], ['t', 'HÔTEL', 0, -545, 46], ...[0, 1, 2].flatMap((r) => [-250, -140, 70, 180].map((x) => ['r', x, -490 + r * 110, 70, 74, 6, (r * 3 + x) % 4 ? '#29468a' : '#9cbcf5'])), ['r', -60, -150, 120, 150, 8, '#9cbcf5'], ['l', [[0, -150], [0, 0]], c2, 5]] }];
const MAIRIE = ['formes', { f: [['p', [[-320, -400], [0, -540], [320, -400]], c2], ['r', -300, -400, 600, 400, 0, c1], ['t', 'MAIRIE', 0, -420, 40], ...[-250, -150, -50, 50, 150, 250].map((x) => ['r', x - 13, -390, 26, 390, 6, c3]), ['r', -340, -20, 680, 20, 0, c3], ['l', [[0, -540], [0, -620]], c3, 6], ['r', 3, -618, 22, 40, 0, '#3f86ff'], ['r', 25, -618, 22, 40, 0, '#f2f6ff'], ['r', 47, -618, 22, 40, 0, '#ff5a6b']] }];
const BAR = ['formes', { f: [['r', -320, -560, 640, 14, 6, c3], ['r', -320, -440, 640, 14, 6, c3], ...Array.from({ length: 11 }, (_, i) => ['r', -300 + i * 57, -546 - (i % 3) * 12 + 14, 22, 92 + (i % 3) * 12 - 14 + 0, 7, i % 3 ? '#29468a' : '#4c70bf'])] }];
const COMPTOIR = ['formes', { f: [['r', -330, -172, 660, 24, 10, c4], ['r', -310, -150, 620, 190, 8, c2], ...[-210, -40, 130].flatMap((x) => [['r', x, -226, 34, 54, 6, '#cfe0ff'], ['r', x + 4, -206, 26, 32, 4, '#f3c15a'], ['r', x, -230, 34, 12, 6, '#fff']])] }];
const TABLE = (x: number, w = 420) => [['r', x - w / 2, -168, w, 18, 9, bl], ['l', [[x - w / 2 + 40, -150], [x - w / 2 + 40, 0]], c3, 9], ['l', [[x + w / 2 - 40, -150], [x + w / 2 - 40, 0]], c3, 9], ...[-.3, 0, .3].flatMap((q) => [['r', x + q * w - 34, -178, 68, 10, 5, '#fff'], ['c', x + q * w, -190, 15, cl]])];
const DEPOT = ['formes', { f: [...[-320, 120].flatMap((x) => [['l', [[x, 0], [x, -520]], c3, 12], ['l', [[x + 200, 0], [x + 200, -520]], c3, 12], ...[-170, -340, -510].map((y) => ['l', [[x, y], [x + 200, y]], c3, 10]), ...[-170, -340].flatMap((y, i) => [['r', x + 20, y - 84, 74, 80, 6, '#3f63b4'], ['r', x + 108, y - 62, 70, 58, 6, '#29468a']])])] }];
const LOGE = ['formes', { f: [['r', -300, -520, 300, 300, 14, '#1b3166', '#40609f', 4], ...Array.from({ length: 5 }, (_, i) => ['c', -270 + i * 60, -520, 11, '#ffe9b8']), ...Array.from({ length: 4 }, (_, i) => ['c', -300, -470 + i * 66, 11, '#ffe9b8']), ...Array.from({ length: 4 }, (_, i) => ['c', 0, -470 + i * 66, 11, '#ffe9b8']), ['r', -320, -190, 340, 18, 8, c3], ['l', [[-290, -172], [-290, 0]], c3, 8], ['l', [[0, -172], [0, 0]], c3, 8]] }];
const LOGETXT = LOGE;
const STUDIO = ['formes', { f: [['l', [[-300, 0], [-250, -470]], c3, 7], ['l', [[-200, 0], [-250, -470]], c3, 7], ['p', [[-300, -470], [-200, -500], [-190, -400], [-290, -372]], '#dbe7ff'], ['l', [[250, 0], [290, -210]], c3, 7], ['l', [[330, 0], [290, -210]], c3, 7], ['r', 236, -262, 92, 62, 10, '#0c1a3a', cl, 4], ['c', 238, -231, 20, cl]] }];
const ROMAINE = ['formes', { f: [['r', -300, -520, 190, 130, 14, c1, cl, 3], ['r', 110, -560, 190, 130, 14, c1, cl, 3], ['t', '« »', -205, -432, 60, cl], ['t', '?', 205, -468, 80, cl]] }];
const escalier = (o: Any = {}) => ['marches', { x: -190, n: 10, L: 46, H: 27, ...o }];
const BUREAU = (xs: number[], leve: Any = undefined) => [['fenetres'], ['chaise', { xs }], ['bureau', { xs, leve }]];
const appel = (nom: string, s: string, gens: Any[], decor: Any[], devant: Any[] = [], o: Any = {}) => S(5.4, nom, s, gens, decor, devant, { ...onde(1.2), cam: [[0, 1, [0, 1.06]], [.3, 4.5, [0, .97]]], ...o });

// ---------- BOOST ENTREPRISE ----------
const entreprises: Plan[] = [
  S(4.6, 'Assis. Encore.', '1 adulte sur 5 passe plus de 7 h par jour assis.', [Cl(-225, ['tape', [1.8, .8, 'epuise']], { ...gris }), Cl(-35, ['tape', [2.6, .8, 'affale']], { ...gris, dec: .1, ch: 'q' })], [...BUREAU([-225, -35]), ['formes', { t0: .6, f: [['c', 250, -500, 58, c1], ['l', [[250, -500], [250, -540]], cl, 6], ['l', [[250, -500], [280, -486]], cl, 6]] }]]),
  N(4.6, '17 % seulement', 'des entreprises françaises proposent une offre sportive. Source : Harmonie Mutuelle.', { n: 17, suf: ' %', p: [30, 5], y: -380 }),
  S(5, 'Un coach entre dans vos locaux', 'Pas de vestiaire. Pas de salle de sport.', [Cl(-225, ['tape', [2.3, .5, 'avant'], [2.75, .6, 'debout'], [3.6, .7, 'bras']]), Cl(-60, ['tape', [2.5, .5, 'avant'], [2.95, .6, 'debout'], [3.75, .7, 'bras']], { ch: 'q' }), Co(va(760, 190), ['debout', [2, .6, 'salue'], [3.4, .7, 'bras']])], BUREAU([-225, -60], [[0, 1, 1], [2.4, .8, .15]]), [], { lum: [[0, 1, 200], [2.4, 1, 0]], ...onde(3.7) }),
  S(6.2, 'BOOST 30, offert', '30 minutes pour tester, chez vous, avec vos équipes.', [Cl(-215, ['debout', [1.8, .6, Su(['bras', 'genouD', 'bras', 'genouG'], .75, 1.8)], [5, .6, 'fier']]), Cl(-60, ['debout', [1.8, .6, Su(['bras', 'genouD', 'bras', 'genouG'], .75, 1.8)], [5, .6, 'fier']], { ch: 'q', dec: .1 }), Co(175, ['parle', [1.7, .6, Su(['bras', 'genouD', 'bras', 'genouG'], .75, 1.7)], [5, .7, 'montre']])], [['decoupe', { i: [[5, '5 min', 'On comprend'], [20, '20 min', 'On fait vivre la séance'], [5, '5 min', 'On conseille']], d: 5, y: -594 }]]),
  S(4.4, 'Lundi : BOOST Énergie', 'On démarre la semaine en mouvement.', [Cl(-190, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, 0)]), Cl(-40, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, .1)], { ch: 'q' }), Co(180, [Su(['bras', 'genouG', 'bras', 'genouD'], .7, 0)])], [['semaine', { on: [0], act: 0 }]]),
  { ...S(3.6, 'Mercredi : BOOST Renforcement', 'Au poids du corps, ou avec un petit matériel.', [Cl(-190, [R('debout', 'squat', 1.6, 0)]), Cl(-40, [R('debout', 'squat', 1.6, .1)], { ch: 'q' }), Co(180, [R('debout', 'squat', 1.6, 0)])], [['semaine', { on: [0, 1, 2], act: 2, pas: 0 }]]) },
  { ...S(3.6, 'Vendredi : BOOST Team', 'On termine ensemble. Challenges et jeux.', [Cl(-210, ['tireH', [.4, .5, R('tireH', 'debout', 1.5, .4)]]), Cl(-20, [Su(['danseG', 'danseD'], .55, 0)], { ch: 'q' }), Co(200, [R('debout', 'tireH', 1.5, 1.1)])], [['semaine', { on: [0, 1, 2, 3, 4], act: 4, pas: 0 }]], [['ballon', { a: -120, b: 110, per: .75, y: -250, h: 110 }]]) },
  L(5.8, 'Trois rythmes au choix', '30 minutes × régularité.', [['BOOST Essentiel', '1 séance par semaine, 299 € par mois'], ['BOOST Performance', '2 séances par semaine, 499 € par mois', '', 1], ['BOOST 5/7', 'Chaque jour ouvré, 999 € par mois']]),
  appel('BOOST ENTREPRISE™', 'BOOST 30 est offert. Testez-le avec vos équipes.', [Cl(-250, ['fier']), Cl(-110, ['fier', [2, .6, 'bras'], [3.2, .6, 'fier']], { ch: 'q' }), Cl(30, ['fier']), Co(200, ['fier', [2, .6, 'pousse'], [3.2, .6, 'fier']])], [['fenetres']]),
];
// ---------- BOOST SENIOR ----------
const ehpad: Plan[] = [
  S(4.6, 'Les journées se passent assis', 'La marche devient rare. Chaque semaine sans bouger complique la suivante.', [Se(-190, ['affale'], gris), Se(10, ['affale'], { ...gris, dec: .4 })], [['fenetres'], ['fauteuil', { xs: [-190, 10] }]]),
  S(4.6, 'Et puis il y a la peur de la chute', 'La prévenir demande un travail régulier.', [Se([[0, 1, -190], [.6, 2.6, -30]], ['debout', [3, .5, 'equilibre'], [3.7, .5, 'las']], gris)], [['fenetres'], ['formes', { f: [['l', [[-300, -190], [300, -190]], c3, 12], ['l', [[-200, -190], [-200, 0]], c3, 8], ['l', [[180, -190], [180, 0]], c3, 8]] }]]),
  S(5, 'Un coach vient chaque semaine', 'Diplômé, avec un programme construit avec votre équipe.', [Se(-210, ['affale', [2.3, .8, 'assis'], [3.3, .8, 'assisBras']]), Se(-20, ['affale', [2.5, .8, 'assis'], [3.5, .8, 'assisBras']]), Co(va(740, 200, .2, 2.1), ['debout', [2.1, .7, 'salue'], [3.2, .8, 'bras']])], [['fenetres'], ['fauteuil', { xs: [-210, -20] }]], [], onde(2.2, 200)),
  S(6, 'Assis ou debout, selon chacun', '45 minutes, 10 résidents maximum.', [Se(-210, ['assis', [.5, .7, R('assis', 'assisJambe', 1.9, .5)], [3.4, .7, R('assis', 'assisBras', 1.9, 3.4)]]), Se(-20, ['avant', [.5, .8, R('debout', 'assis', 3, .5)]]), Co(200, ['montre', [3.2, .8, R('debout', 'bras', 1.9, 3.4)]])], [['fenetres'], ['fauteuil', { xs: [-210, -20] }]]),
  S(5.4, 'Prévention des chutes', 'Équilibre, force des jambes, passages assis-debout.', [Se(-110, ['debout', [.6, 1, 'equilibre'], [2.9, .8, 'debout'], [3.5, .8, 'genouD'], [4.6, .6, 'debout']]), Co(110, ['tend'])], [['fenetres']], [['zones', { i: [[-118, -190, 'Appuis', -1], [-110, -100, 'Jambes', -1]], t0: 1.2, pas: .8 }]]),
  S(5, 'Des jeux, de la musique', 'Le plaisir de bouger ensemble.', [Se(-230, ['assis', [.4, .5, R('assis', 'assisPousse', 1.9, .2)]]), Se(215, ['assis', [.4, .5, R('assis', 'assisPousse', 1.9, 1.15)]], { f: -1 }), Co(0, [Su(['bras', 'danseG', 'bras', 'danseD'], .7, 0)], { f: 1 })], [['fenetres'], ['fauteuil', { xs: [-230] }], ['formes', { f: [['r', 134, -118, 106, 26, 13, c3], ['r', 215, -250, 46, 220, 22, '#1f3363']] }]], [['ballon', { a: -115, b: 105, per: .95, y: -200, h: 190, r: 28 }]]),
  L(6, 'Une mise en place en quatre étapes', 'Vos équipes gardent leur temps.', [['Un échange avec la direction', 'Résidents, créneaux, contraintes'], ['Un cadrage avec vos soignants', 'Précautions et résidents concernés'], ['Un programme sur mesure', 'Collectif ou individuel'], ['Des séances régulières', 'Et un point avec vous']], { num: 1, tour: 1.15 }),
  L(5.6, 'Trois formules', 'Pour démarrer simplement, puis ajuster.', [['EHPAD Essentiel, dès 260 € par mois', '1 séance collective par semaine'], ['EHPAD Actif, dès 600 € par mois', '2 collectives par semaine, 2 individuelles par mois', '', 1], ['EHPAD Résidence, sur devis', '3 séances ou plus, un coach attitré']]),
  appel('BOOST SENIOR', 'Rester actif, c\'est rester autonome plus longtemps. ' + REP, [Se(-190, ['fier']), Se(-20, ['fier', [2, .8, 'salue'], [3.6, .7, 'fier']]), Co(180, ['fier'])], [['fenetres'], ['fauteuil', { xs: [-215, -45] }]]),
];
// ---------- BOOST ASSO ----------
const association: Plan[] = [
  S(4.6, 'Un nouveau pousse la porte', 'Il ne sait pas par où commencer.', [Cl([[0, 1, -480], [.2, 2.1, -40]], ['debout', [2.3, .6, 'las']], gris)], [['salle']]),
  S(4.6, 'Personne pour corriger', 'Un mouvement mal appris, et la blessure arrive.', [Cl(-110, ['dosRond', [.6, .9, 'debout'], [1.7, .9, 'dosRond'], [2.9, .9, 'las']], { ...gris, tient: 'barre' }), Cl(150, ['tel'], { ...gris, f: 1, tient: 'tel' })], [['salle']], [['zones', { i: [[-60, -270, 'Dos', 1]], t0: 1.9 }]]),
  S(4.6, 'Des bénévoles partout à la fois', 'Accueillir, conseiller, ouvrir. Toujours les mêmes.', [Cl([[0, 1, -230], [.3, 1.1, 60], [1.7, 1.1, -180], [3.1, 1.1, 120]], ['debout', [4.1, .5, 'souffle']], { ...gris }), Cl(-290, ['salue'], gris), Cl(265, ['tel'], { ...gris, f: -1 })], [['salle']]),
  S(5, 'Un coach rejoint votre salle', 'Diplômé, sur vos créneaux, sans l\'embaucher.', [Cl(-210, ['las', [2.3, .8, 'debout']]), Cl(-60, ['las', [2.5, .8, 'debout']], { ch: 'q' }), Co(va(740, 170), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'parle']])], [['salle']], [], onde(2.1, 170)),
  S(5.4, 'Un questionnaire, deux minutes', 'Chaque adhérent répond depuis son téléphone.', [Cl(-235, ['tel'], { tient: 'tel' })], [['salle'], ['mobile', { x: 110, t: 'Mon programme', i: ['Objectif', 'Niveau', 'Matériel', 'Zones sensibles', 'C\'est parti'], pas: .7 }]]),
  S(5.4, 'Un programme à son nom', 'Sans limite d\'adhérents. Le coach ajuste les charges.', [Co(225, ['notes'], { tient: 'notes' })], [['salle'], ['fiche', { x: -110, t: 'Ton programme', i: ['Échauffement', 'Squat', 'Développé', 'Tirage', 'Gainage', 'Retour au calme'], pas: .55 }]]),
  S(5.4, 'Les créneaux encadrés', 'Le coach montre, corrige, encourage.', [Cl(-215, [R('epaules', 'pousse', 1.8, .2)], { tient: 'barre' }), Cl(-30, [R('debout', 'squat', 1.8, .3)], { ch: 'q' }), Co([[0, 1, 200], [2.4, 1.1, 120]], ['montre', [3.4, .6, 'tend']])], [['salle'], ['semaine', { j: ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'], on: [1], lab: '2 h', y: -594 }]]),
  L(5.6, 'Trois formats', 'De l\'accueil à l\'encadrement toute la saison.', [['Asso Essentiel, dès 260 € par mois', '2 créneaux de 2 h par mois, un programme chacun'], ['Asso Saison, dès 490 € par mois', '2 h par semaine et 1 séance collective par mois', '', 1], ['Asso Club Complet, sur devis', '2 créneaux par semaine ou plus, vos bénévoles formés']]),
  appel('BOOST ASSO', 'Une association qui encadre ses adhérents les garde. ' + REP, [Cl(-250, ['fier'], { tient: 'halteres' }), Cl(-110, ['fier', [2, .6, 'bras'], [3.2, .6, 'fier']], { ch: 'q' }), Cl(30, ['fier']), Co(200, ['fier'])], [['salle']]),
];
// ---------- BOOST CLUB ----------
const BUT = [['terrain']];
const club: Plan[] = [
  S(4.6, 'Vos joueurs ont la technique', 'Il manque parfois le physique, à la 80e minute.', [Cl([[0, 1, -380], [.1, 2.2, -60]], ['debout', [2.4, .5, 'souffle']], { ...gris, course: true }), Cl([[0, 1, -560], [.1, 2.5, -230]], ['debout', [2.7, .5, 'souffle']], { ...gris, course: true })], [...BUT, ['formes', { f: [['r', 110, -590, 200, 88, 14, '#0c1a3a', c4, 4], ['t', '80:00', 210, -528, 54, '#ffd37a']] }]]),
  S(4.6, 'L\'entraîneur fait tout, seul', 'Technique, tactique, collectif, condition physique.', [So(0, ['notes', [2, .6, 'epuise']], { r: 'client', ...gris, tient: 'notes' })], [...BUT, ['puces', { i: ['Technique', 'Tactique', 'Collectif', 'Condition physique'], y: -594 }], ['formes', { f: [['r', -120, -118, 220, 20, 8, c3], ['l', [[-90, -100], [-90, 0]], c3, 8], ['l', [[70, -100], [70, 0]], c3, 8]] }]]),
  S(5, 'Un préparateur physique arrive', 'En complément de l\'entraîneur, jamais à sa place.', [Cl(-90, ['notes', [2.2, .7, 'salue'], [3.4, .7, 'notes']], { tient: 'notes' }), Co(va(740, 130), ['debout', [2.1, .7, 'tend'], [3.4, .7, 'parle']])], BUT, [], onde(2.1, 130)),
  S(5, 'D\'abord, un diagnostic offert', 'On teste le groupe avant de programmer.', [Cl(-215, [R('accroupi', 'saut', 1.5, .2)]), Co(230, ['notes'], { tient: 'notes' })], [...BUT, ['fiche', { x: 30, y: -594, w: 330, t: 'Diagnostic', i: ['Force', 'Vitesse', 'Explosivité', 'Endurance', 'Mobilité'], e: 52, pas: .6 }]], [['formes', { f: [['l', [[-300, 0], [-300, -520]], c4, 5], ...[-100, -200, -300, -400, -500].map((y) => ['l', [[-300, y], [-280, y]], c4, 5])] }]]),
  S(4.8, 'Vitesse et appuis', 'Des séances sur votre terrain.', [Cl(-190, [{ course: 2.4 }]), Cl(-20, [{ course: 2.4 }], { dec: .15 }), Co(210, ['bras'])], BUT, [['plots', { xs: [-290, -170, -50, 70] }]], onde(.6, -100)),
  S(4.8, 'Force et explosivité', 'Pour garder l\'intensité jusqu\'au bout.', [Cl(-190, [Su(['accroupi', 'saut', 'debout'], .55, 0)]), Cl(-20, [R('debout', 'squat', 1.5, 0)], { tient: 'kettle' }), Co(190, ['montre'])], BUT),
  N(4.8, '30 à 50 % de blessures en moins', 'observé avec un échauffement structuré type FIFA 11+. Source : FIFA.', { n: 11, l: 'joueurs, un même échauffement', p: [11, 11], col: 11, y: -370 }),
  S(4.8, 'Le programme s\'adapte au sport', 'Votre discipline, votre calendrier, votre niveau.', [Cl(-150, [R('boxe', 'direct', .9, 0)]), Cl(60, [R('accroupi', 'saut', 1.5, 0)], { ch: 'q' }), Co(230, ['notes'], { tient: 'notes' })], [['puces', { i: ['Football', 'Basket', 'Handball', 'Rugby', 'Volley', 'Combat', 'Tennis', 'Padel', 'Athlétisme'], T: 25, y: -594 }]]),
  L(5.6, 'Quatre niveaux d\'accompagnement', 'Du groupe à tout le club.', [['Essentiel, dès 390 € par mois', '1 séance collective par semaine'], ['Performance, dès 690 € par mois', '2 séances par semaine et des tests chaque trimestre', '', 1], ['Haute Performance, dès 990 € par mois', 'Jusqu\'à 3 interventions par semaine'], ['BOOST 360, sur devis', 'Plusieurs équipes ou tout le club']]),
  appel('BOOST CLUB', 'Commencez par un diagnostic offert.', [Cl(-250, ['fier']), Cl(-110, ['fier', [2, .5, 'accroupi'], [2.4, .4, 'saut'], [2.9, .5, 'fier']]), Cl(30, ['fier', [2.1, .5, 'accroupi'], [2.5, .4, 'saut'], [3, .5, 'fier']], { ch: 'q' }), Co(200, ['fier'])], BUT),
];
// ---------- BOOST SANTÉ ----------
const CABINET = [['soin']];
const relais = (nom: string): Plan[] => [
  S(5, 'On définit le cadre avec vous', 'Vos consignes priment. Aucun diagnostic, aucune prescription.', [So(-215, ['notes'], { tient: 'notes' }), Co(215, ['notes'])], [['fiche', { x: 0, y: -594, w: 340, r: 0, t: 'Le cadre', i: ['Patients concernés', 'Précautions', 'Accord du patient', 'Retours utiles'], pas: .7 }]]),
  S(5.4, 'Le patient reprend, à son rythme', 'Un bilan en douceur, puis des séances adaptées.', [Cl([[0, 1, -210], [.2, 2.2, -70]], ['debout', [2.4, .8, R('debout', 'fente', 2.2, 2.4)]]), Co([[0, 1, 40], [.2, 2.2, 160]], ['tend'], {})], [['salle']], [['zones', { i: [[-70, -100, 'Progressif', -1]], t0: 3 }]]),
  S(5, 'Vous gardez la main', 'Un retour sur l\'assiduité et le ressenti, avec son accord.', [Co(-205, ['tel'], { f: 1, tient: 'tel' }), So(215, ['notes', [2.8, .7, 'salue']], { f: -1, tient: 'notes' })], [['fenetres'], ['mobile', { x: 0, t: nom, i: ['Séances suivies', 'Ressenti', 'Difficultés', 'En cas de doute : vous'], pas: .75 }]]),
];
const sante: Plan[] = [
  S(4.8, '« Il faudrait bouger »', 'Le conseil est donné tous les jours. L\'accompagnement manque souvent.', [So(-190, ['parle']), Cl(20, ['las'], { ...gris, f: -1 })], [['soin'], ['formes', { t0: .5, f: [['r', -150, -600, 300, 90, 30, '#f4f8ff'], ['p', [[-120, -515], [-60, -515], [-120, -470]], '#f4f8ff'], ['t', 'Il faut bouger.', 0, -545, 34, '#13203b']] }]]),
  S(4.6, 'Et ensuite ?', 'Peur de se faire mal. Peur d\'entrer dans une salle.', [Cl([[0, 1, -260], [.2, 1.8, -70]], ['debout', [2.1, .6, 'las']], gris)], [['formes', { f: [['r', 90, -470, 210, 470, 8, c2, c3, 6], ['r', 110, -450, 82, 450, 4, '#23407f'], ['r', 198, -450, 82, 450, 4, '#23407f'], ['t', 'SALLE', 195, -500, 40, cl]] }]]),
  S(5, 'Vous passez le relais', 'Un coach diplômé, près de chez votre patient.', [So(-270, ['parle', [1.5, .8, 'tend']]), Cl(-90, ['las', [2.6, .8, 'debout']]), Co(va(740, 170), ['debout', [2.1, .7, 'tend']])], CABINET, [], { ...onde(2.3, 170), lum: [[0, 1, -200], [1.8, 1.2, 90]] }),
  ...relais('Suivi patient'),
  S(4.8, 'Un kiné, un médecin, un ostéopathe', 'Et aussi infirmiers, diététiciens, ergothérapeutes, APA.', [So(-240, ['fier']), So(-80, ['fier', [1.5, .6, 'salue'], [3, .6, 'fier']], { ch: 'q' }), So(80, ['fier']), Co(240, ['fier'])], [['puces', { i: ['Médecins', 'Kinés', 'Ostéopathes', 'Infirmiers', 'Diététiciens', 'APA'], y: -594 }]]),
  L(5, 'Trois étapes, sans engagement', 'Pour commencer à travailler ensemble.', [['Un premier échange', 'Une vingtaine de minutes, en appel ou en visio'], ['On définit le cadre', 'Patients, précautions, orientation'], ['Les premiers patients', 'Un coach du réseau les accueille']], { num: 1, tour: 1.2 }),
  appel('BOOST SANTÉ', 'Après les soins, le mouvement continue.', [So(-200, ['fier']), Cl(-20, ['fier', [2, .7, 'bras'], [3.4, .7, 'fier']]), Co(170, ['fier'])], [['salle']]),
];
const clinique: Plan[] = [
  S(4.8, 'Les journées sont longues', 'Pendant une hospitalisation, on bouge très peu.', [Cl(40, ['assis', [1.8, .8, 'affale']], gris)], [CHAMBRE, ['formes', { f: [['r', 0, -118, 120, 24, 10, c3], ['l', [[10, -94], [10, 0]], c3, 8], ['l', [[108, -94], [108, 0]], c3, 8]] }]]),
  S(5, 'Un coach vient dans vos services', 'Avec l\'accord et les consignes de l\'équipe soignante.', [So(-215, ['parle']), Cl(-40, ['las', [2.4, .8, 'debout']]), Co(va(740, 170), ['debout', [2.1, .7, 'tend']])], CABINET, [], onde(2.2, 170)),
  S(5.4, 'Remise en mouvement', 'Des séances collectives douces, sur indication.', [Cl(-230, ['assis', [.4, .7, R('assis', 'assisBras', 2, .3)]]), Cl(-60, ['assis', [.4, .7, R('assis', 'assisJambe', 2, .4)]], { ch: 'q' }), Co(170, [R('debout', 'bras', 2, .3)])], [['fenetres'], ['chaise', { xs: [-230, -60] }]]),
  S(5, 'Ambulatoire, hôpital de jour', 'Des créneaux calés sur votre organisation.', [So(-160, ['notes'], { tient: 'notes' }), Co(160, ['parle'])], [['semaine', { on: [0, 2, 4], lab: 'séance', y: -594 }], ['soin']]),
  S(5, 'Et vos soignants aussi', 'Postures, gestes, récupération : des ateliers courts.', [So(-215, ['souleveBas', [.6, .8, R('souleveBas', 'porte', 2.2, .4)]], { tient: 'caisse' }), So(-20, [R('debout', 'etire', 2.2, .2)], { ch: 'q' }), Co(180, ['montre'])], [['fenetres']], [['zones', { i: [[-250, -230, 'Dos', -1]], t0: 1.2 }]]),
  S(5, 'Le jour de la sortie', 'Le patient n\'est pas laissé sans relais.', [Cl([[0, 1, -240], [.4, 2.6, 20]], ['debout', [3.1, .7, 'salue']], { tient: 'valise' }), Co(190, ['debout', [2.6, .7, 'salue']])], [['formes', { f: [['r', -330, -480, 220, 480, 8, c1, c3, 5], ['t', 'CLINIQUE', -220, -510, 38, cl], ['r', -280, -260, 120, 260, 6, '#9cbcf5']] }, ], PARC]),
  ...relais('Suivi patient').slice(1),
  L(5, 'Quatre formats', 'Pour les patients et pour les équipes.', [['Remise en mouvement', 'Séances collectives douces'], ['Relais après la sortie', 'Un coach en ville, avec l\'accord du patient'], ['Ambulatoire', 'Des créneaux sur vos temps de prise en charge'], ['Ateliers pour le personnel', 'Postures, gestes, récupération']]),
  appel('BOOST SANTÉ, en clinique', 'Une continuité après le séjour. Parlons-en.', [So(-200, ['fier']), Cl(-20, ['fier']), Co(170, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']])], CABINET),
];
const maisonSante: Plan[] = [
  sante[0],
  S(4.8, 'Une consultation, c\'est court', 'Impossible d\'encadrer la reprise semaine après semaine.', [So(-150, ['notes', [2.2, .7, 'epuise']], { ...gris }), Cl(150, ['assis'], { ...gris, f: -1 })], [['soin'], ['chrono', { x: 0, y: -480, t0: .4, d: 3 }], ['formes', { f: [['r', 90, -118, 116, 24, 10, c3], ['l', [[100, -94], [100, 0]], c3, 8], ['l', [[196, -94], [196, 0]], c3, 8]] }]]),
  S(5, 'Un coach aux côtés de votre équipe', 'En complément, jamais à votre place.', [So(-260, ['fier']), So(-110, ['fier']), Co(va(740, 130), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'fier']])], CABINET, [], onde(2.1, 130)),
  S(5.4, 'Des ateliers dans vos locaux', 'En petit groupe, au plus près de vos patients.', [Cl(-250, [R('debout', 'bras', 2, .2)]), Se(-110, [R('debout', 'bras', 2, .3)]), Cl(30, [R('debout', 'bras', 2, .4)], { ch: 'q' }), Co(200, [R('debout', 'bras', 2, .2)])], [['fenetres']]),
  S(5, 'La reprise progressive', 'Un programme sur plusieurs semaines.', [Cl(-110, [R('debout', 'fente', 2, .2)]), Co(130, ['tend'])], [['saison', { n: 24, d: 3.6, y: -594 }]]),
  ...relais('Suivi patient').slice(0, 1), ...relais('Suivi patient').slice(2),
  L(5, 'Pour toute votre structure', 'Maisons et pôles de santé, centres de santé, CPTS.', [['Ateliers collectifs', 'Petits groupes, dans vos locaux'], ['Reprise progressive', 'Semaine après semaine'], ['Prévention', 'Des actions concrètes pour vos patients']]),
  appel('BOOST SANTÉ, en maison de santé', 'Du conseil à la pratique. Parlons-en.', [So(-200, ['fier']), Se(-30, ['fier']), Co(170, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']])], CABINET),
];
// ---------- BOOST DOMICILE ----------
const MAIS: Any = [['maison']];
const domicile: Plan[] = [
  S(4.6, 'Pousser la porte d\'une salle ?', 'Le regard des autres. Les machines. Pas pour vous.', [Cl([[0, 1, -260], [.2, 1.8, -90], [3.1, 1.6, -300]], ['debout', [2, .6, 'las']], gris)], [['formes', { f: [['r', 60, -470, 240, 470, 8, c2, c3, 6], ['r', 80, -450, 98, 450, 4, '#23407f'], ['r', 182, -450, 98, 450, 4, '#23407f'], ['t', 'SALLE', 180, -500, 40, cl]] }]]),
  S(5, 'Alors le coach vient chez vous', 'À Orléans et dans le Loiret.', [Cl(-190, ['affale', [2.3, .7, 'assis'], [3.1, .5, 'avant'], [3.5, .6, 'salue']]), Co(va(700, 130, .3, 1.9), ['debout', [2.2, .6, 'salue']])], [...MAIS, ['canape', { x: -180 }]], [], onde(2.2, 130)),
  S(5.4, 'D\'abord, un Bilan Santé', 'Vous repartez avec un mini plan écrit.', [Cl(-225, ['debout', [.6, 1, 'equilibre'], [2.4, .8, R('debout', 'squat', 1.9, 2.4)]]), Co(225, ['notes'], { tient: 'notes' })], [['fiche', { x: 10, y: -594, w: 330, t: 'Bilan Santé', i: ['Équilibre', 'Mobilité', 'Force', 'Objectif réaliste', 'Mini plan écrit'], e: 54, pas: .65 }]]),
  S(5, '2 mètres sur 2 suffisent', 'Avec votre matériel, ou celui du coach.', [Cl(-90, [R('debout', 'squat', 1.7, .2)]), Co(115, [R('debout', 'squat', 1.7, .1)])], [...MAIS, ['canape', { x: -260 }]], [['formes', { t0: .6, f: [['l', [[-200, 26], [200, 26]], cl, 6], ['l', [[-200, 12], [-200, 40]], cl, 6], ['l', [[200, 12], [200, 40]], cl, 6]] }]], RAY),
  S(4.6, 'À 60 ans et plus', 'Équilibre, force des jambes, autonomie.', [Se(-90, ['assis', [.5, .8, R('assis', 'debout', 2.6, .5)]]), Co(120, ['tend'])], [...MAIS, ['chaise', { xs: [-90] }]]),
  S(4.8, 'Après une pause, en douceur', 'Un coach qui connaît vos limites.', [Cl(-90, [R('planche', 'pompe', 1.9, .3)], { ch: 'q' }), Co(190, ['accroupi', [2.6, .8, 'montre']])], [...MAIS]),
  S(4.8, 'Toujours le même coach', 'Il retient, il ajuste, il suit votre progression.', [Cl(-100, [R('curlB', 'curlH', 1.5, .2)], { tient: 'halteres' }), Co(120, ['montre'])], [['saison', { n: 24, d: 3.4, y: -594 }]]),
  L(6, 'Du bilan à l\'année', 'Un accompagnement, pas une séance au hasard.', [['Le Bilan Santé', 'Forme, logement, matériel, envies', 'Début'], ['Le programme', 'Séances chez vous et entre deux', 'S. 2-10'], ['Le bilan de fin', 'On mesure, on choisit la suite', 'S. 12'], ['L\'année', 'Un bilan chaque trimestre', 'Après']], { num: 1, tour: 1.2 }),
  L(4.6, 'Deux offres', 'Vous savez tout avant de vous engager.', [['Essai de 3 mois', '12 semaines, un objectif précis', '', 1], ['Offre annuelle', 'Un an, un programme qui évolue avec vous']]),
  appel('BOOST DOMICILE', 'Le sport chez vous. ' + REP, [Cl(-90, ['fier', [2, .7, 'pousse'], [3.4, .7, 'fier']]), Co(110, ['fier', [2, .7, 'pousse'], [3.4, .7, 'fier']])], [...MAIS, ['canape', { x: -240 }]]),
];
// ---------- CONFÉRENCES ----------
const SC = (f = .7, des: Any = undefined) => ['scene', { f: [[0, 1, f]], des }];
const conference: Plan[] = [
  S(4.4, 'Un public assis', 'Encore une présentation sur la santé ?', [Cl(0, ['parle'], { ...gris, tient: 'notes' })], [SC(.15)], [['foule', { leve: [[0, 1, 0]] }]]),
  S(5, 'Un coach prend le micro', 'Ce qu\'il vit tous les jours avec ses clients.', [Co(va(700, 0, .2, 2.1), ['micro', [2.3, .7, 'parle'], [3.6, .7, 'micro']], { tient: 'micro' })], [SC()], [['foule', { leve: [[0, 1, 0]] }]], onde(2.3)),
  S(6, 'Sept thèmes concrets', 'Adaptés à votre public.', [Co(0, ['micro', [2, .7, 'parle'], [4, .7, 'micro']], { tient: 'micro' })], [['puces', { i: ['Bouger au travail', 'Reprendre et tenir', 'Perte de poids sans régime', 'Sport-santé', 'Stress', 'Obésité sans juger', 'Métier de coach'], T: 25, pas: .55, y: -594 }]], [['foule', { leve: [[0, 1, 0]] }]]),
  S(5, 'Et toute la salle se lève', 'Des gestes simples, debout, sur place.', [Co(0, [R('micro', 'bras', 1.6, .8)], { tient: 'micro' })], [SC(.9)], [['foule', { leve: [[0, 1, 0], [.8, 1.4, 1]] }]], onde(1)),
  S(5, 'Conférence + atelier', 'Vos équipes repartent avec des gestes à refaire dès le lendemain.', [Cl(-230, [R('debout', 'etire', 2, .2)]), Cl(-80, [R('debout', 'etire', 2, .3)], { ch: 'q' }), Co(140, [R('debout', 'etire', 2, .2)])], [['fenetres']]),
  S(5, 'Une table ronde, un salon', 'Aux côtés d\'autres experts.', [Cl(-210, ['assis', [1, .7, 'assis']]), Cl(-30, ['assis'], { ch: 'q' }), Co(190, ['parle'], { tient: 'micro' })], [SC(.5), ['chaise', { xs: [-210, -30] }], ROMAINE]),
  L(5.6, 'Quatre formats', 'De 30 minutes à une demi-journée d\'équipe.'.replace('De 30 minutes à une demi-journée d\'équipe.', 'On s\'adapte à votre événement.'), [['Conférence', '30 minutes à 1 heure, avec un temps de questions'], ['Conférence + atelier', 'Une partie parole, une partie pratique', '', 1], ['Atelier pratique', 'En tenue de ville, accessible à tous'], ['Table ronde ou salon', 'Un coach GA parmi vos experts']]),
  S(4.8, 'Des coachs habitués aux médias', 'Garry sur RCF Loiret et Réunion La 1ère, des coachs GA sur France 3.', [Co(-10, ['parle', [2, .7, 'micro']], { f: 1, tient: 'micro' })], [STUDIO], [], RAY),
  appel('Conférences BOOST', 'Une conférence qui fait bouger, ça se retient. ' + H48, [Co(0, ['micro', [1.6, .8, 'microHaut']], { tient: 'micro' })], [SC(1)], [['foule', { leve: [[0, 1, 1]] }]]),
];
// ---------- BOOST COMMUNICATION ----------
const campagne: Plan[] = [
  S(4.8, '« Bougez plus. »', 'Tout le monde l\'a entendu. Très peu savent quoi faire.', [Cl(-200, ['tel', [2.5, .7, 'las']], { ...gris, tient: 'tel' }), Cl(200, ['tel'], { ...gris, f: -1, tient: 'tel', ch: 'q' })], [['formes', { t0: .3, f: [['r', -150, -590, 300, 110, 14, c1, c3, 5], ['t', 'Bougez plus.', 0, -522, 40, '#9db6ea']] }]]),
  N(4.6, '95 % des adultes', 'exposés à un risque par manque d\'activité ou excès de temps assis. Source : ANSES, 2022.', { n: 95, suf: ' %', p: [20, 19], y: -380 }),
  S(5, 'Un vrai coach devant la caméra', 'Sport, musculation, nutrition, santé, bien-être.', [Co(va(-700, 0, .2, 2), ['debout', [2.2, .6, 'salue'], [3.3, .7, 'parle']], { f: 1 })], [STUDIO], [], { ...onde(2.2), ...RAY }),
  S(5.4, 'Chaque geste est juste', 'Une vidéo est faite pour être refaite.', [Co(0, [R('debout', 'squat', 1.6, .8)], { f: 1, ech: .92 }), Cl(-265, [R('debout', 'squat', 1.6, 1.7)], { ech: .85 }), Cl(265, [R('debout', 'squat', 1.6, 1.9)], { ech: .85, f: -1, ch: 'q' })], [['formes', { f: [['r', -160, -570, 320, 600, 44, '#08122a', '#7fa4f0', 9], ['r', -140, -548, 280, 560, 28, '#12275a'], ['c', -110, -512, 9, '#ff5a6b'], ['t', 'REC', -66, -503, 24]] }]], [['coeurs', { x: 205 }]]),
  S(5.4, 'Good Moves, vu 704 397 fois', 'Fabien, coach GA, pour un programme européen de sport-santé. 3 pays.', [Co(0, [Su(['fente', 'bras', 'squat', 'bras'], .9, 0)], { f: 1, ech: .9 })], [['formes', { f: [['r', -160, -470, 320, 500, 44, '#08122a', '#7fa4f0', 9], ['r', -140, -448, 280, 460, 28, '#12275a']] }], ['vues', { x: 0, y: -540, n: 704397 }], ['formes', { t0: 1, f: [['t', 'France', -245, -330, 32, cl], ['t', 'Espagne', -245, -240, 32, cl], ['t', 'Pologne', -245, -150, 32, cl]] }]]),
  S(5, 'Pour tous vos réseaux', 'Format vertical, sous-titres, déclinaisons par pays.', [Co(0, ['tel', [2, .7, 'salue']], { f: 1, tient: 'tel' })], [['puces', { i: ['TikTok', 'Instagram', 'YouTube', 'Twitch', 'Facebook', 'LinkedIn', 'Snapchat'], y: -594 }]]),
  S(5, 'Ou le visage de votre marque', 'Dans vos vidéos, sur vos réseaux, à vos événements.', [Co(0, ['fier', [1.4, .7, 'hanche'], [3, .7, 'fier']], { f: 1 })], [['formes', { t0: .3, dy: -60, f: [['r', -310, -600, 620, 560, 18, c1, c4, 7], ['l', [[-200, -40], [-200, 0]], c3, 14], ['l', [[200, -40], [200, 0]], c3, 14], ['t', 'VOTRE MARQUE', 0, -520, 56]] }]], [['flashs', { ts: [1.6, 2.2, 3.1] }]], RAY),
  L(6, 'De votre brief à la diffusion', '30 minutes suffisent pour cadrer.', [['Votre brief', 'Public, message, canaux, calendrier'], ['Notre proposition', 'Le coach, les formats, un devis clair'], ['Le tournage', 'Chaque geste validé avant d\'être filmé'], ['La diffusion', 'Déclinée pour chaque réseau']], { num: 1, tour: 1.2 }),
  appel('BOOST COMMUNICATION', 'Un vrai coach rend vos contenus crédibles. ' + H48, [Co(0, ['fier', [2, .7, 'salue'], [3.6, .7, 'fier']], { f: 1 })], [STUDIO], [], RAY),
];
// ---------- BOOST MANNEQUIN ----------
const mannequin: Plan[] = [
  S(4.6, 'Tenir la pose, des heures durant', 'Shooting, défilé, gala : le corps travaille.', [Ar(0, ['hanche', [2.6, .8, 'las']], { ...gris, ch: 'q', f: 1 })], [STUDIO], [['flashs', { ts: [.6, 1.3, 2.1] }]], RAY),
  S(4.8, 'Un coach à vos côtés', 'Sur votre calendrier réel.', [Ar(-100, ['las', [2.4, .8, 'debout']], { ch: 'q' }), Co(va(740, 130), ['debout', [2.1, .7, 'salue'], [3.3, .7, 'parle']])], [['salle']], [], onde(2.1, 130)),
  S(4.8, 'Aucun régime. Aucun objectif de poids.', 'On parle de force, d\'énergie et de posture.', [Ar(-90, ['fier'], { ch: 'q' }), Co(110, ['parle'])], [['formes', { t0: .5, f: [['r', -110, -590, 220, 120, 24, c1, c3, 5], ['c', 0, -530, 36, '#dbe7ff'], ['l', [[0, -530], [14, -552]], '#13203b', 5]] }], ['formes', { t0: 1.5, d: .4, f: [['l', [[-120, -470], [120, -592]], '#ff6b7a', 13]] }]]),
  S(5, 'Posture et gainage', 'Pour rester droit et à l\'aise, longtemps.', [Ar(-60, ['planche'], { ch: 'q' }), Co(205, ['accroupi', [2.5, .8, 'montre']])], [['salle']], [['zones', { i: [[40, -105, 'Gainage', 1]], t0: 1 }]]),
  S(5, 'Équilibre et démarche', 'Marcher, tourner, enchaîner les passages.', [Ar([[0, 1, -290], [.2, 3, 120]], ['debout', [3.3, .7, 'hanche']], { ch: 'q' }), Co(255, ['montre'])], [['podium']], [], onde(3.5, 120)),
  S(4.8, 'Mobilité et récupération', 'Même entre deux fashion weeks, en chambre.', [Ar(20, [R('debout', 'etire', 2.2, .2)], { ch: 'q' }), Co(190, [R('debout', 'etire', 2.2, .2)])], [CHAMBRE]),
  L(6, 'Du bilan au jour J', 'Aucune mesure de poids n\'est demandée.', [['Le bilan', 'Vos dates, votre forme, vos douleurs', 'S. 1'], ['Le programme', 'En salle, à domicile ou à distance', 'S. 2-10'], ['La préparation du jour J', 'Échauffement et routine', 'Avant'], ['Le retour au calme', 'Récupération et sommeil', 'Après']], { num: 1, tour: 1.2 }),
  S(4.6, 'Le jour J', 'Prêt, à l\'aise, du premier au dernier passage.', [Ar([[0, 1, -330], [.1, 2.7, 0]], ['debout', [2.8, .6, 'hanche']], { ch: 'q' })], [['podium']], [['flashs', { ts: [2.4, 2.9, 3.3, 3.8] }]], onde(3)),
  L(4.4, 'Deux offres', 'Pour les mannequins et pour les agences.', [['Essai de 3 mois', '12 semaines, un objectif précis', '', 1], ['Offre annuelle', 'Chaque saison de mode, chaque date importante']]),
  appel('BOOST MANNEQUIN', 'Un corps qui tient la pose, sans régime. ' + H48, [Ar(-90, ['hanche'], { ch: 'q' }), Co(120, ['fier'])], [['podium']], [['flashs', { ts: [1, 1.6, 2.5] }]]),
];
// ---------- ÉCHAUFFEMENT DE COURSE ----------
const ARCHE = ['arche', {}];
const cinq = (a: Any, o: Any = {}) => [-290, -165, -40, 85].map((x, i) => Cl(x, typeof a === 'function' ? a(i) : a, { ech: .88, dec: i * .07, ...(i % 2 ? { ch: 'q' } : {}), ...o }));
const course: Plan[] = [
  S(4.4, 'Sur la ligne, tout le monde a froid', 'Des participants de tous niveaux.', cinq((i: number) => [i % 2 ? 'las' : 'debout', [1.4 + i * .3, .7, 'epaules'], [3.2, .6, 'las']], gris), [ARCHE]),
  S(5, 'Un coach monte sur le podium', '20 minutes avant : il capte la foule.', [...cinq(['debout', [2.6, .6, 'salue'], [3.8, .6, 'debout']]), Co(va(740, 235), ['micro', [2.3, .6, 'microHaut']], { tient: 'micro', z: -52 })], [ARCHE, ['formes', { f: [['r', 150, -52, 190, 52, 6, c4]] }]], [], onde(2.3, 235)),
  ...[['15 minutes avant : mobilité', 'Chevilles, genoux, hanches, épaules.', R('debout', 'etire', 1.9, .1), 1], ['10 minutes avant : cardio progressif', 'Montées de genoux légères, talons-fesses.', Su(['genouD', 'genouG'], .5, 0), 2], ['5 minutes avant : activation', 'Dynamique, respiration, compte à rebours.', Su(['accroupi', 'saut', 'debout'], .5, 0), 3]].map(([t, s, q, n]: Any) => S(4.8, t, s, [...cinq([q]), Co(235, [q], { z: -52 })], [['decoupe', { i: [[5, '20'], [5, '15'], [5, '10'], [5, '5']], d: .01 + 0, y: -594 }], ['formes', { f: [['r', 150, -52, 190, 52, 6, c4], ['r', -309 + n * 156, -597, 150, 98, 20, undefined, '#fff', 6]] }]])),
  S(4.6, '3, 2, 1… partez', 'Des coureurs prêts, une ambiance qui monte.', [...[-290, -165, -40, 85].map((x, i) => Cl([[0, 1, x], [1.6 + (3 - i) * .12, 2.6, x + 1000]], ['accroupi'], { ech: .88, course: true, ch: i % 2 ? 'q' : undefined })), Co(235, ['bras'], { z: -52 })], [ARCHE, ['formes', { f: [['r', 150, -52, 190, 52, 6, c4]] }]], [], onde(1.6)),
  S(4.8, 'Après l\'arrivée, le retour au calme', 'Une récupération douce sur le village.', [...[-250, -100, 40].map((x, i) => Cl(x, [R('etire', 'respire', 2.4, i * .1)], { ch: i % 2 ? 'q' : undefined })), Co(200, [R('etire', 'respire', 2.4, 0)])], [PARC]),
  S(5, 'Un échauffement par distance', 'Marches, 5 et 10 km, semi, marathon, trail, courses enfants.', [Cl(-170, [{ course: 2.2 }]), Cl(0, [{ course: 2.2 }], { ech: .68 }), Co(170, [{ course: 2.2 }], { f: 1 })], [['puces', { i: ['Marche', '5 km', '10 km', 'Semi', 'Marathon', 'Trail', 'Enfants', 'Entreprise'], T: 25, y: -594 }], PARC]),
  L(5.4, 'De votre côté, quatre choses', 'Le coach arrive avec le reste.', [['Un podium', 'Visible jusqu\'au fond du peloton'], ['Une sono et un micro', 'Sans fil de préférence'], ['Un créneau', 'Juste avant l\'appel au départ'], ['Un référent', 'À joindre le jour J']], { num: 1, tour: 1.05 }),
  appel('BOOST EVENT, courses et marches', 'Un départ bien échauffé, c\'est une course plus sûre. ' + H48, [...cinq(['fier', [2, .6, 'bras'], [3.3, .6, 'fier']]), Co(235, ['microHaut'], { tient: 'micro', z: -52 })], [ARCHE, ['formes', { f: [['r', 150, -52, 190, 52, 6, c4]] }]]),
];
// ---------- BOOST PRIVÉ ----------
const vip: Plan[] = [
  S(4.6, 'Tout le monde vous reconnaît', 'S\'entraîner devient un casse-tête.', [Ar([[0, 1, -180], [.3, 3.6, 80]], ['las'], { ...gris })], [['ville']], [['flashs', { ts: [.6, 1.1, 1.9, 2.6, 3.3] }]]),
  S(4.8, 'Un échange confidentiel, offert', 'Avec vous, ou avec votre équipe.', [Ar(-110, ['tel'], { tient: 'tel' }), Co(130, ['tel'], { tient: 'tel' })], [['formes', { f: [['l', [[0, -560], [0, 0]], '#40609f', 5]] }], ['relais', { a: -60, b: 90 }], LUNE]),
  S(5.2, 'La confidentialité, par écrit', 'Signée avant la première séance.', [Co(225, ['notes'], { tient: 'notes' })], [['fiche', { x: -100, w: 420, t: 'Engagement', i: ['Aucune photo, aucune vidéo', 'Jamais votre nom cité', 'Un seul coach', 'Agenda et adresse privés', 'Signé'], pas: .65 }]], [], onde(4.1, 0)),
  S(4.8, 'Chez vous', 'Le coach vient avec son matériel, à l\'heure qui vous arrange.', [Ar(-90, [R('epaules', 'pousse', 1.7, .3)], { tient: 'halteres' }), Co(120, ['montre'])], [['ville'], ['formes', { f: [['r', -330, -118, 120, 80, 18, c3], ['r', -330, -190, 34, 152, 14, c2]] }]]),
  S(4.8, 'À l\'hôtel', 'En chambre, ou dans la salle de l\'hôtel.', [Ar(40, [R('debout', 'squat', 1.7, .2)]), Co(210, ['montre'])], [CHAMBRE]),
  S(4.8, 'Sur un lieu privé', 'À l\'abri des regards.', [Ar(-110, [R('boxe', 'direct', .8, .2)]), Co(90, ['epaules'])], [PARC, LUNE]),
  S(5, 'On connaît votre réalité', 'Un rôle, une antenne, une saison, une tournée.', [Ar(0, ['fier', [1.6, .7, 'hanche'], [3.2, .7, 'fier']], { f: 1 })], [['puces', { i: ['Sportifs pros', 'Acteurs', 'Télé', 'Journalistes', 'Chanteurs', 'Élus', 'Dirigeants'], y: -594 }]], [['flashs', { ts: [2, 3.4] }]]),
  S(5, 'PRIVÉ 12', 'De 12 semaines à 1 an, sur votre agenda.', [Ar(-100, [R('debout', 'fente', 1.8, .2)]), Co(120, ['montre'])], [['saison', { n: 12, col: 12, d: 3, y: -590, l: '12 semaines pour commencer', fin: 11 }]]),
  L(5, 'La famille BOOST PRIVÉ', 'Un même niveau de discrétion.', [['BOOST PRIVÉ', 'Votre coach privé à l\'année', '', 1], ['BOOST SCÈNE', 'Pour préparer un show ou une grande date'], ['BOOST TOURNÉE', 'Un coach dédié, date après date']]),
  appel('BOOST PRIVÉ', 'Personne ne vous filme. Personne ne sait.', [Ar(-90, ['fier']), Co(110, ['fier'])], [['ville'], ['verrou', { x: 0 }]], [], { ray: [[0, 1, 480]] }),
];
// ---------- BOOST SCÈNE ----------
const scene: Plan[] = [
  S(4.6, 'La date est posée', 'Et la dernière chanson doit valoir la première.', [Ar(0, ['las', [2, .8, 'micro']], { ...gris, tient: 'micro' })], [SC(.15), ['rideau', { t: 99 }]]),
  S(5, 'Un show use comme un match', '87 % de la fréquence cardiaque maximale en plein concert. J Occup Med Toxicol, 2008.', [Ar(0, [Su(['danseG', 'danseD', 'microHaut'], .6, 0)], { tient: 'micro' })], [['onde', { y: -520, g: 'Premier titre', dr: 'Dernier titre', chute: 1 }]], [['foule', { leve: [[0, 1, .8]] }]]),
  S(4.8, 'Le bilan, 30 minutes offertes', 'Mobilité, cardio, force, posture, anciennes blessures.', [Ar(-110, ['debout', [.8, .9, 'equilibre'], [2.6, .8, 'fente']]), Co(130, ['notes'], { tient: 'notes' })], [LOGE]),
  S(5.4, 'On analyse votre show', 'Durée, titres, sauts, chorégraphies, chaleur.', [Co(225, ['notes'], { tient: 'notes' })], [['fiche', { x: -100, w: 420, t: 'Votre setlist', i: ['Ouverture : appuis', 'Le titre qui danse', 'La ballade : récupérer', 'Le final : sauts', 'Le rappel'], pas: .65 }]]),
  S(5, 'Le moteur : cardio et souffle', 'Chanter pendant l\'effort, récupérer entre deux morceaux.', [Ar(-120, [{ course: 2.1 }], { f: 1 }), Co(150, ['montre'])], [['tapis', { x: -120 }], ['onde', { y: -520, g: 'Votre souffle, titre après titre' }]]),
  S(5, 'La carrosserie : force et gainage', 'Des jambes pour sauter, un dos protégé.', [Ar(-120, [Su(['squat', 'debout', 'accroupi', 'saut'], .7, 0)]), Co(130, ['montre'])], [['salle']], [['zones', { i: [[-120, -90, 'Jambes', -1]], t0: 1 }]]),
  S(5, 'Le test : le filage physique', 'Votre set complet, enchaîné, en conditions.', [Ar([[0, 1, -150], [1, 1, 60], [2.6, 1, -120]], ['microHaut'], { tient: 'micro' }), Co(265, ['notes'], { tient: 'notes' })], [SC(.45), ['chrono', { x: 0, y: -470, t0: .2, d: 4 }]]),
  L(5.4, 'Quatre formules', 'Selon votre date et votre lieu.', [['Scène Date', 'Une grande salle, un festival, un plateau télé', '', 1], ['Scène Tournée', 'Plusieurs semaines avant la première'], ['Scène Résidence', 'Pendant vos répétitions'], ['À distance', 'Un programme et des points en visio']]),
  S(6, 'Le soir J', 'La même énergie, du premier au dernier titre.', [Ar(0, ['micro', [2, .35, 'accroupi'], [2.35, .35, 'saut'], [2.8, .5, 'microHaut'], [4, .6, Su(['danseG', 'danseD'], .5, 4)]], { tient: 'micro' }), Co(330, ['debout', [3, .6, 'bras']])], [['scene', { f: [[0, 1, 0], [.8, 1.2, 1]] }], ['rideau', { t: .5 }]], [['foule', { leve: [[0, 1, 0], [2.2, .8, 1]] }]], { ...onde(2.8), cam: [[0, 1, [0, 1.05]], [.4, 2.5, [0, .92]]] }),
  appel('BOOST SCÈNE', 'Arrivez prêt le soir J. Votre bilan de 30 minutes est offert.', [Ar(-90, ['fier']), Co(110, ['fier'])], [SC(.8)]),
];
// ---------- BOOST TOURNÉE ----------
const tournee: Plan[] = [
  S(4.6, 'Une ville. Puis une autre.', 'Une tournée, c\'est un marathon fait de sprints.', [], [['route', {}]], [], RAY),
  S(4.8, 'La fatigue s\'accumule', 'Trajets, horaires tardifs, sommeil court.', [Ar(-130, ['assis', [1.5, .9, 'epuise']], gris)], [CHAMBRE]),
  S(4.8, 'Votre coach part avec vous', 'Le même, avant et pendant la tournée.', [Ar([[0, 1, -330], [.4, 2.4, -60]], ['debout', [3, .6, 'salue']], { tient: 'valise' }), Co([[0, 1, -480], [.4, 2.4, -210]], ['debout', [3, .6, 'salue']], { f: 1, tient: 'valise' })], [['formes', { f: [['r', 40, -330, 460, 290, 34, '#1c3f94'], ['r', 70, -290, 240, 110, 14, '#0a142b'], ['r', 330, -290, 110, 210, 14, '#0a142b'], ['c', 130, -30, 46, '#0a1328'], ['c', 130, -30, 18, '#8aa6e2'], ['c', 400, -30, 46, '#0a1328'], ['c', 400, -30, 18, '#8aa6e2']] }]], [], RAY),
  S(4.8, 'Le matin : réveil musculaire', 'Adapté à la date de la veille.', [Ar(40, [R('debout', 'etire', 2.2, .2)]), Co(205, [R('debout', 'etire', 2.2, .1)])], [CHAMBRE]),
  S(4.8, 'L\'après-midi : séance courte', 'À l\'hôtel, en loge, avec un matériel qui voyage.', [Ar(-110, [R('tireH', 'tireB', 1.4, .2)], { tient: 'halteres' }), Co(120, ['montre'])], [['ville']]),
  S(5, 'Avant le show : l\'échauffement', 'Articulations, cardio, respiration, concentration.', [Ar(60, [Su(['genouD', 'genouG'], .5, 0), [2.6, .8, R('debout', 'respire', 2.2, 2.6)]]), Co(225, [Su(['genouG', 'genouD'], .5, 0), [2.6, .8, R('debout', 'respire', 2.2, 2.6)]])], [LOGE]),
  S(5.6, 'Sur scène, vous donnez tout', 'Le coach reste en coulisses.', [Ar(0, ['micro', [1.2, .35, 'accroupi'], [1.55, .35, 'saut'], [2, .5, 'microHaut'], [3.2, .6, Su(['danseG', 'danseD'], .5, 3.2)]], { tient: 'micro' }), Co(330, ['debout'])], [SC(1)], [['foule', { leve: [[0, 1, .2], [1.4, .8, 1]] }]], onde(2)),
  S(4.8, 'Après le show : retour au calme', 'Étirements doux, hydratation, puis dormir.', [Ar(40, [R('etire', 'respire', 2.6, .2)]), Co(210, [R('etire', 'respire', 2.6, .1)])], [LOGE, LUNE]),
  L(5.4, 'Quatre formules', 'En France et à l\'étranger.', [['Tournée complète', 'Un coach dédié sur toutes les dates', '', 1], ['Dates clés', 'Démarrage, grandes salles, dates parisiennes'], ['Saison festivals', 'Chaleur, plein air, longs trajets'], ['À distance', 'Le suivi entre les dates']]),
  appel('BOOST TOURNÉE', 'En forme sur toutes les dates. Votre bilan de 30 minutes est offert.', [Ar(-90, ['fier'], { tient: 'micro' }), Co(110, ['fier'])], [SC(.9)], [['foule', { leve: [[0, 1, .6]] }]]),
];
// ---------- ORGANISMES PUBLICS, GESTES ET POSTURES ----------
const collectivites: Plan[] = [
  S(4.6, 'Des journées devant un écran', 'Dans les services publics aussi, on bouge trop peu.', [Cl(-225, ['tape', [2, .8, 'affale']], gris), Cl(-35, ['tape'], { ...gris, ch: 'q', dec: .2 })], BUREAU([-225, -35])),
  S(5, 'Un coach vient auprès de vos agents', 'Mairies, préfectures, URSSAF, CAF, intercommunalités.', [Cl(-170, ['debout', [2.3, .7, 'salue'], [3.6, .7, 'debout']]), Co(va(740, 120), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'parle']])], [MAIRIE], [], onde(2.1, 120)),
  S(5.2, 'La pause active', '15 à 30 minutes, sur site, en tenue de travail.', [Cl(-220, [Su(['bras', 'etire', 'bras', 'respire'], .95, 0)]), Cl(-70, [Su(['bras', 'etire', 'bras', 'respire'], .95, .1)], { ch: 'q' }), Co(170, [Su(['bras', 'etire', 'bras', 'respire'], .95, 0)])], [['fenetres'], ['chrono', { x: 45, y: -500, t0: .2, d: 4.4 }]]),
  S(5, 'Mal de dos au bureau ?', 'Un atelier pour les postures et les gestes du quotidien.', [Cl(-120, ['epuise', [1.4, .9, 'assis'], [3.2, .8, 'assisBras']]), Co(200, ['montre'])], BUREAU([-120], [[0, 1, .4]]), [['zones', { i: [[-150, -235, 'Dos', -1]], t0: .8 }]]),
  S(5, 'Et pour vos habitants', 'Seniors, quartiers, journées sport santé.', [Se(-260, [R('debout', 'bras', 1.9, .1)]), Cl(-120, [R('debout', 'bras', 1.9, .2)], { ech: .7 }), Cl(10, [R('debout', 'bras', 1.9, .3)], { ch: 'q' }), Co(190, [R('debout', 'bras', 1.9, .1)])], [PARC]),
  S(5, 'Prêt pour votre procédure d\'achat', 'Un devis détaillé, un interlocuteur identifié.', [Co(225, ['notes'], { tient: 'notes' })], [['fiche', { x: -100, w: 420, t: 'Votre dossier', i: ['Devis détaillé', 'Interlocuteur unique', 'Dates et créneaux', 'Bilan de chaque action'], pas: .75 }]]),
  L(5, 'Des formats simples', 'Ponctuels ou réguliers.', [['Pauses actives', '15 à 30 minutes, sur site'], ['Ateliers de prévention', 'Postures, mal de dos, gestes au bureau'], ['Séances pour vos publics', 'Seniors, habitants, actions de quartier']]),
  S(4.8, 'Commencez par BOOST 30', 'Une séance découverte offerte, avec vos équipes.', [Cl(-190, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, 0)]), Cl(-40, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, .1)], { ch: 'q' }), Co(160, [Su(['bras', 'genouG', 'bras', 'genouD'], .7, 0)])], [['decoupe', { i: [[5, '5 min', 'On comprend'], [20, '20 min', 'On bouge'], [5, '5 min', 'On conseille']], d: 4 }]]),
  appel('Collectivités et administrations', 'Le sport trouve sa place dans la journée.', [Cl(-210, ['fier']), Cl(-60, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']], { ch: 'q' }), Co(140, ['fier'])], [MAIRIE]),
];
const gestes: Plan[] = [
  S(4.8, 'Lever, porter, pousser', 'Des gestes répétés qui fatiguent le dos et les épaules.', [Cl(-70, ['dosRond', [.7, .9, 'porte'], [2, .9, 'dosRond'], [3.3, .8, 'las']], { ...gris, tient: 'caisse' })], [DEPOT], [['zones', { i: [[-30, -270, 'Dos', 1]], t0: 2.4 }]]),
  S(4.6, 'Ou assis des heures', 'Nuque raide, dos voûté en fin de journée.', [Cl(-120, ['tape', [1.5, .9, 'epuise']], gris)], BUREAU([-120]), [['zones', { i: [[-108, -300, 'Nuque', 1]], t0: 2.2 }]]),
  S(4.6, 'Les consignes restent au mur', 'On les lit. On les pratique rarement.', [Cl(120, ['tel'], { ...gris, f: -1 })], [['formes', { f: [['r', -270, -560, 250, 340, 10, '#f4f8ff'], ['r', -270, -560, 250, 60, 10, '#2f6fed'], ['t', 'CONSIGNES', -145, -518, 32], ...[0, 1, 2, 3].map((i) => ['r', -245, -470 + i * 54, 200 - (i % 2) * 50, 16, 8, '#b9c9ea'])] }]]),
  S(5, 'Le coach observe le vrai poste', 'Sur votre site, au plus près des gestes réels.', [Cl(-120, [R('dosRond', 'porte', 2.4, .2)], { tient: 'caisse' }), Co(va(740, 175), ['debout', [2.1, .7, 'notes']])], [DEPOT], [], onde(2.1, 175)),
  S(5.6, 'On apprend le bon geste', 'Les jambes poussent, le dos reste droit, la charge près du corps.', [Cl(-130, ['souleveBas', [.8, .9, R('souleveBas', 'porte', 2.4, .8)]], { tient: 'caisse' }), Co(130, ['souleveBas', [.6, .9, R('souleveBas', 'porte', 2.4, .6)]], { tient: 'caisse' })], [DEPOT], [['zones', { i: [[-165, -110, 'Jambes', -1]], t0: 1.4 }]]),
  S(5, 'On répète, ensemble', 'En petit groupe : peu de théorie, beaucoup de pratique.', [Cl(-250, [R('debout', 'squat', 1.8, 0)]), Cl(-120, [R('debout', 'squat', 1.8, .1)], { ch: 'q' }), Cl(10, [R('debout', 'squat', 1.8, .2)]), Co(195, [R('debout', 'squat', 1.8, 0)])], [DEPOT]),
  S(4.8, 'L\'échauffement de prise de poste', 'Quelques minutes avant de commencer.', [Cl(-190, [Su(['bras', 'etire', 'genouD', 'genouG'], .75, 0)]), Cl(-40, [Su(['bras', 'etire', 'genouD', 'genouG'], .75, .1)], { ch: 'q' }), Co(170, [Su(['bras', 'etire', 'genouD', 'genouG'], .75, 0)])], [['chrono', { x: 60, y: -500, t0: 99, d: 1 }], ['fenetres']]),
  L(5.6, 'Quatre formats', 'Bureaux, logistique, commerce, artisanat, santé.', [['Atelier collectif', 'Une à deux heures, en petit groupe', '', 1], ['Au poste de travail', 'Le coach observe et ajuste sur place'], ['Prise de poste', 'Un échauffement avant l\'effort'], ['Suivi régulier', 'Des rappels sur plusieurs semaines']]),
  appel('Atelier gestes et postures', 'Des gestes simples, à garder au quotidien. ' + REP, [Cl(-200, ['porte'], { tient: 'caisse' }), Cl(-40, ['fier'], { ch: 'q' }), Co(150, ['fier'])], [DEPOT]),
];
// ---------- BOOST TOURISME ----------
const camping: Plan[] = [
  S(4.6, 'La haute saison, au camping', 'Chaque semaine, un programme d\'animations à remplir.', [Cl(-120, ['tel'], { ...gris, tient: 'notes' }), Cl(120, ['las'], { ...gris, f: -1, ech: .68 })], [CAMP]),
  S(5, 'Un coach prend l\'animation en main', 'Diplômé, sans recrutement à gérer.', [Cl(-200, ['las', [2.4, .7, 'salue']]), Cl(-70, ['las', [2.6, .7, 'salue']], { ech: .66 }), Co(va(740, 140), ['debout', [2.1, .7, 'salue']])], [CAMP], [], onde(2.1, 140)),
  S(5, 'Le matin : réveil musculaire', 'Une séance douce, ouverte à tous.', [Se(-250, [R('debout', 'etire', 2.2, .1)]), Cl(-110, [R('debout', 'etire', 2.2, .2)], { ch: 'q' }), Cl(20, [R('debout', 'etire', 2.2, .3)]), Co(190, [R('debout', 'etire', 2.2, .1)])], [CAMP, ['formes', { t0: .2, dy: 160, d: 3, f: [['c', 0, -500, 52, '#ffd98a']] }]]),
  S(5, 'Circuit training', 'Pour les ados et les adultes qui veulent se dépenser.', [Cl(-240, [R('planche', 'pompe', 1.1, 0)], { ech: .85 }), Cl(30, [Su(['accroupi', 'saut', 'debout'], .5, 0)], { ch: 'q' }), Co(195, ['bras'])], [CAMP], [['plots', { xs: [-60, 100] }]]),
  S(5, 'Parents-enfants', 'Des jeux à faire ensemble, adaptés aux plus jeunes.', [Cl(-200, [R('debout', 'tireH', 1.8, .1)]), Cl(120, [R('debout', 'tireH', 1.8, 1)], { f: -1, ech: .62 }), Co(255, ['bras'])], [CAMP], [['ballon', { a: -90, b: 60, per: .9, ya: -290, yb: -170, h: 130 }]]),
  S(5, 'Des rendez-vous toute la semaine', 'Ils rythment le séjour.', [Cl(-150, [Su(['danseG', 'danseD'], .5, 0)], { ch: 'q' }), Cl(0, [Su(['danseD', 'danseG'], .5, 0)], { ech: .66 }), Co(150, [Su(['danseG', 'danseD'], .5, 0)])], [['semaine', { j: ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'], on: [0, 1, 2, 3, 4], lab: 'séance', pas: .4 }], CAMP]),
  L(5, 'Vos formats', 'En plein air, sans matériel lourd.', [['Réveil musculaire', 'Le matin, pour tous'], ['Circuit training', 'Ados et adultes'], ['Parents-enfants', 'Des jeux à faire ensemble'], ['Renfort haute saison', 'Quand votre équipe tourne à plein']]),
  S(4.8, 'Le souvenir qu\'on ramène', 'Et une raison de revenir l\'an prochain.', [Cl(-180, ['bras'], {}), Cl(-60, [Su(['accroupi', 'saut', 'bras'], .6, .2)], { ech: .64 }), Cl(60, ['bras'], { ch: 'q' }), Co(190, ['pousse'])], [CAMP, LUNE], [['flashs', { ts: [2.4] }]]),
  appel('BOOST TOURISME, au camping', 'Des séjours plus actifs pour vos vacanciers.', [Cl(-180, ['fier']), Cl(-50, ['fier'], { ech: .66 }), Co(130, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']])], [CAMP]),
];
const hotel: Plan[] = [
  S(4.6, 'Une salle de fitness… vide', 'Elle est dans la brochure. Peu de clients s\'en servent.', [], [['salle'], ['tapis', { x: -80 }]], [], { ray: [[0, 1, 480]] }),
  S(5, 'Un coach vient dans votre hôtel', 'Un service premium, sans recrutement à gérer.', [Cl(-190, ['debout', [2.4, .7, 'salue']]), Co(va(740, 170), ['debout', [2.1, .7, 'salue']])], [HOTEL], [], onde(2.1, 170)),
  S(5, 'La réception propose la séance', 'À la demande de vos clients.', [So(-190, ['parle']), Cl(90, ['debout', [2.2, .7, 'salue']], { f: -1, tient: 'valise' })], [['formes', { f: [['t', 'RÉCEPTION', -60, -500, 48, cl], ['l', [[-250, -480], [130, -480]], c3, 5]] }]], [['formes', { f: [['r', -290, -190, 250, 22, 8, c4], ['r', -280, -168, 230, 200, 6, c2]] }]]),
  S(5, 'En chambre', 'Une séance privée, calée sur l\'agenda du client.', [Cl(40, [R('debout', 'fente', 1.8, .2)]), Co(215, ['montre'])], [CHAMBRE]),
  S(5, 'En salle, sur des créneaux fixes', 'Votre espace fitness devient un vrai service.', [Cl(-170, [{ course: 2.1 }], { f: 1 }), Cl(20, [R('curlB', 'curlH', 1.4, .2)], { tient: 'halteres', ch: 'q' }), Co(190, ['montre'])], [['salle'], ['tapis', { x: -170 }]]),
  S(5, 'Ou dehors, au réveil', 'Un réveil musculaire, plusieurs matins par semaine.', [Cl(-180, [R('debout', 'etire', 2.1, .1)]), Cl(-30, [R('debout', 'etire', 2.1, .2)], { ch: 'q' }), Co(160, [R('debout', 'etire', 2.1, .1)])], [PARC, ['formes', { t0: .2, dy: 160, d: 3, f: [['c', 60, -500, 52, '#ffd98a']] }]]),
  S(5, 'Un atout pour vos séminaires', 'Une pause active entre deux sessions.', [Cl(-220, ['assis', [1.1, .5, 'avant'], [1.5, .6, 'debout'], [2.4, .7, 'bras']]), Cl(-50, ['assis', [1.3, .5, 'avant'], [1.7, .6, 'debout'], [2.5, .7, 'bras']], { ch: 'q' }), Co(180, ['salue', [2.2, .7, 'bras']])], [['fenetres'], ['chaise', { xs: [-220, -50] }]]),
  L(5, 'À vous de composer', 'Hôtels, résidences hôtelières, hôtels de séminaire.', [['Séances privées', 'En chambre, en salle ou dehors'], ['Créneaux collectifs', 'Un réveil musculaire régulier'], ['Animation de séminaire', 'Réveil musculaire et pauses actives']]),
  appel('BOOST TOURISME, à l\'hôtel', 'Un service que vos clients citent dans leurs avis.', [Cl(-180, ['fier'], { tient: 'valise' }), Co(150, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']])], [HOTEL]),
];
// ---------- BOOST EVENT ----------
const bar: Plan[] = [
  S(4.6, 'Un mardi soir, au bar', 'Certains débuts de soirée, il reste à moitié vide.', [Cl(0, ['accoude'], { ...gris, z: 0 })], [BAR], [COMPTOIR]),
  S(5, 'Et si le départ était chez vous ?', 'Un coach donne rendez-vous devant votre bar.', [Cl(-200, ['las', [2.4, .7, 'salue']]), Cl(-60, ['las', [2.6, .7, 'salue']], { ch: 'q' }), Co(va(740, 140), ['debout', [2.1, .7, 'salue']])], [['formes', { f: [['r', -310, -560, 620, 560, 8, c1], ['r', -200, -550, 400, 80, 14, '#2f6fed'], ['t', 'VOTRE BAR', 0, -494, 50], ['r', -270, -420, 210, 300, 8, '#f3c15a55'], ['r', 40, -420, 210, 420, 8, '#23407f']] }]], [], onde(2.1, 140)),
  S(5.2, 'Le run club', 'Une boucle au départ du bar, plusieurs allures.', [Cl(-190, [{ course: 2.3 }]), Cl(-20, [{ course: 2.3 }], { ch: 'q', dec: .2 }), Co(160, [{ course: 2.3 }], { f: 1 })], [['route', { o: [[0, 1, 0]] }], ['formes', { f: [...arbre(-420, 380), ...arbre(420, 420)] }], LUNE], [['formes', { f: [['l', [[-900, 50], [900, 50]], '#3a5da8', 6]] }]]),
  S(5, 'Le défi avant l\'afterwork', 'Par équipes, avant de passer au comptoir.', [Cl(-250, [R('planche', 'pompe', .9, 0)], { ech: .85 }), Cl(60, [Su(['accroupi', 'saut'], .45, 0)], { ch: 'q' }), Co(220, ['bras'])], [['formes', { t0: .3, f: [['r', -200, -600, 180, 96, 16, '#2f6fed'], ['t', '12', -110, -532, 60], ['r', 20, -600, 180, 96, 16, c2], ['t', '11', 110, -532, 60]] }]]),
  S(4.8, 'Une séance avant le grand match', 'On transpire, puis on regarde ensemble.', [Cl(-190, [R('debout', 'squat', 1.4, 0)]), Cl(-30, [R('debout', 'squat', 1.4, .1)], { ch: 'q' }), Co(170, [R('debout', 'squat', 1.4, 0)])], [['formes', { f: [['r', -230, -610, 460, 176, 14, '#0c1a3a', cl, 6], ['r', -214, -594, 428, 144, 8, '#1f4a3f'], ['c', 0, -522, 34, '#2f6b5a'], ['l', [[0, -594], [0, -450]], '#5aa68e', 4]] }]]),
  S(5, 'Puis tout le monde reste', 'Vos clients deviennent une communauté.', [Cl(-240, ['accoude']), Cl(-90, ['parle'], { ch: 'q' }), Cl(60, ['pousse', [1.8, .7, 'accoude']], { f: -1 }), Co(220, ['accoude'])], [BAR], [COMPTOIR]),
  S(4.8, 'Chaque semaine, le même rendez-vous', 'Et de quoi animer vos réseaux.', [Cl(-120, ['pousse']), Cl(20, ['bras'], { ch: 'q' }), Co(160, ['pousse'])], [['semaine', { on: [1], lab: 'run club', j: ['LUN', 'MAR', 'MER', 'JEU', 'VEN'] }]], [['flashs', { ts: [1.6, 2.6] }]]),
  L(4.8, 'Quatre formats', 'Bars, pubs et brasseries d\'Orléans et du Loiret.', [['Run club', 'Départ et arrivée chez vous', '', 1], ['Défi avant l\'afterwork', 'Par équipes, ludique'], ['Soirée match', 'Une séance courte avant la diffusion'], ['Événement privé', 'Groupe, entreprise, association']]),
  appel('BOOST EVENT, au bar', 'Du monde en semaine, et des clients qui reviennent.', [Cl(-180, ['accoude']), Cl(-20, ['accoude'], { ch: 'q' }), Co(160, ['pousse'])], [BAR], [COMPTOIR]),
];
const SALLEREST = ['formes', { f: [['r', -300, -560, 270, 260, 14, '#12254f', '#40609f', 5], ['r', 30, -560, 270, 260, 14, '#12254f', '#40609f', 5], ['c', 0, -480, 18, '#ffe0a3'], ['l', [[0, -600], [0, -495]], c3, 4]] }];
const restaurant: Plan[] = [
  S(4.6, 'Des tables vides, certains jours', 'Il faut une raison de choisir la vôtre.', [So(200, ['las'], { ...gris, f: -1 })], [SALLEREST, ['formes', { f: TABLE(-90) }]]),
  S(5, 'Une séance, puis on passe à table', 'Le coach anime, vous servez.', [So(-170, ['porte'], { tient: 'plateau' }), Co(va(740, 150), ['debout', [2.1, .7, 'salue']])], [SALLEREST], [], onde(2.1, 150)),
  S(5.2, 'Dimanche matin, en plein air', 'On bouge ensemble avant le brunch.', [Cl(-250, [R('debout', 'fente', 1.6, 0)]), Cl(-110, [R('debout', 'fente', 1.6, .1)], { ch: 'q' }), Cl(30, [R('debout', 'fente', 1.6, .2)]), Co(200, [R('debout', 'fente', 1.6, 0)])], [PARC, ['formes', { t0: .2, dy: 140, d: 3, f: [['c', -20, -500, 52, '#ffd98a']] }]]),
  S(5.4, 'Puis le brunch, chez vous', 'Un groupe qui réserve, sur un créneau calme.', [Cl(-255, ['assis', [1.6, .7, 'assisPousse'], [3, .7, 'assis']]), Cl(235, ['assis'], { f: -1, ch: 'q' }), So([[0, 1, 520], [.6, 2, 0]], ['porte'], { tient: 'plateau' })], [SALLEREST, ['chaise', { xs: [-255] }]], [['formes', { f: TABLE(-10, 330) }]]),
  S(5, 'Le midi : déjeuner actif', 'Une entreprise voisine, une séance courte, un repas léger.', [Cl(-200, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, 0)]), Cl(-50, [Su(['bras', 'genouD', 'bras', 'genouG'], .7, .1)], { ch: 'q' }), Co(160, [Su(['bras', 'genouG', 'bras', 'genouD'], .7, 0)])], [['fenetres'], ['chrono', { x: 50, y: -500, t0: .2, d: 4.2 }]]),
  S(4.8, 'Pour fêter quelque chose', 'Anniversaire, séminaire, EVJF.', [Cl(-190, ['pousse']), Cl(-50, [Su(['accroupi', 'saut', 'bras'], .6, .2)], { ch: 'q' }), Cl(90, ['pousse'], { f: -1 }), Co(230, ['bras'])], [SALLEREST], [['flashs', { ts: [1.8, 2.7] }]]),
  S(4.6, 'Un brunch sportif par mois', 'À annoncer à l\'avance à vos clients.', [So(-120, ['fier']), Co(120, ['fier'])], [['saison', { n: 12, col: 12, d: 3, l: 'Douze rendez-vous dans l\'année' }]]),
  L(4.8, 'Quatre formats', 'Restaurants, brunchs et traiteurs.', [['Séance et brunch', 'Le dimanche matin', '', 1], ['Déjeuner actif', 'Le midi, avec une entreprise voisine'], ['Événement privé', 'L\'activité, puis le repas'], ['Rendez-vous mensuel', 'Une date fixe à annoncer']]),
  appel('BOOST EVENT, au restaurant', 'De nouveaux clients à votre table.', [So(-160, ['fier']), Cl(0, ['fier'], { ch: 'q' }), Co(160, ['fier', [2, .7, 'salue'], [3.4, .7, 'fier']])], [SALLEREST]),
];
const evjf: Plan[] = [
  S(4.8, 'Amis d\'enfance, collègues, cousins', 'Ils ne se connaissent pas. Il faut casser la glace.', [Cl(-250, ['tel'], { ...gris }), Cl(-90, ['las'], { ...gris, ch: 'q' }), Cl(80, ['epaules'], { ...gris, f: -1 }), Cl(230, ['tel'], { ...gris, f: -1, ch: 'q' })], [PARC]),
  S(5, 'Un coach s\'occupe de tout', 'Le déroulé, le matériel, l\'animation.', [Cl(-220, ['debout', [2.4, .7, 'bras']]), Cl(-80, ['debout', [2.5, .7, 'bras']], { ch: 'q' }), Co(va(740, 150), ['debout', [2.1, .7, 'bras']])], [PARC], [['plots', { xs: [-10, 60, 260] }]], onde(2.2, 150)),
  S(5, 'Bootcamp en plein air', 'Dans un parc, ou au bord de la Loire.', [Cl(-250, [Su(['squat', 'bras', 'fente', 'bras'], .7, 0)]), Cl(-110, [Su(['squat', 'bras', 'fente', 'bras'], .7, .1)], { ch: 'q' }), Cl(30, [Su(['squat', 'bras', 'fente', 'bras'], .7, .2)]), Co(200, [Su(['squat', 'bras', 'fente', 'bras'], .7, 0)])], [PARC, ['formes', { f: [['r', -900, -96, 1800, 88, 0, '#17326c'], ['l', [[-250, -60], [-160, -60]], '#86b1ff', 4], ['l', [[40, -40], [150, -40]], '#86b1ff', 4]] }]]),
  S(5.2, 'Défis par équipes', 'Relais, chrono, classement final.', [Cl([[0, 1, -290], [.4, 1.7, 150], [2.5, 1.7, -250]], ['debout'], { course: true }), Cl(-310, ['bras'], { ech: .85, ch: 'q' }), Co(255, ['bras'])], [['formes', { t0: .3, f: [['r', -200, -594, 180, 96, 16, '#2f6fed'], ['t', '3', -110, -526, 60], ['r', 20, -594, 180, 96, 16, c2], ['t', '2', 110, -526, 60]] }]], [['plots', { xs: [-180, -80, 20, 120] }]], onde(2.1, 150)),
  S(5, 'L\'épreuve spéciale', 'Pour la future mariée, ou le futur marié.', [Ar(0, [Su(['accroupi', 'saut', 'danseG', 'danseD'], .6, .2)], { ch: 'q', f: 1 }), Cl(-210, ['bras']), Co(210, ['bras'])], [], [['formes', { f: [['p', [[-34, -470], [-40, -520], [-16, -496], [0, -530], [16, -496], [40, -520], [34, -470]], '#ffd98a']], t0: .5, dy: -80 }], ['coeurs', { x: 0 }]]),
  S(5, 'Mini course façon Hyrox', 'Course et ateliers enchaînés, adaptés au groupe.', [Cl(-220, [{ course: 2.3 }]), Cl(-20, [R('souleveBas', 'porte', 1.4, 0)], { tient: 'kettle', ch: 'q' }), Co(180, ['montre'])], [['decoupe', { i: [[1, 'Course'], [1, 'Atelier'], [1, 'Course'], [1, 'Atelier']], d: 4.2, y: -594 }]]),
  L(4.8, 'Vous choisissez le format', 'Une à deux heures, tous niveaux.', [['Bootcamp', 'Ludique et collectif'], ['Défis par équipes', 'Relais et classement', '', 1], ['Façon Hyrox', 'Course et ateliers'], ['Avant le mariage', 'Quelques séances en amont']]),
  S(4.6, 'La photo de fin', 'Des fous rires et de beaux souvenirs.', [Cl(-240, ['pousse']), Cl(-110, ['bras'], { ch: 'q' }), Ar(20, ['fier'], { ch: 'q' }), Cl(150, ['bras'], { f: -1 }), Co(265, ['pousse'])], [PARC], [['flashs', { ts: [1.4, 2.6] }]]),
  appel('EVJF et EVG', 'Zéro organisation sportive à gérer.', [Cl(-190, ['fier']), Ar(-40, ['fier', [2, .6, 'bras'], [3.3, .6, 'fier']], { ch: 'q' }), Co(140, ['fier'])], [PARC]),
];
// ---------- PARTICULIER ----------
const CH = { ch: undefined };
const perte = {
  avant: S(4.8, 'Tu veux perdre du poids ?', 'L\'escalier qui essouffle. L\'envie qui ne tient pas.', [Cl([[0, 1, -330], [.1, 3, 10]], ['debout', [3.2, .6, 'souffle']], { g: 1, y: [[0, 1, 0], [.75, 2.35, -122]], ...gris, e: [[0, 1, .35]] })], [escalier()], [], { ray: [[0, 1, 640]] }),
  seance: S(4.8, 'Sans régime miracle', 'Du renforcement, du cardio, à ton niveau.', [Cl(-110, [R('debout', 'squat', 1.8, .3)], { g: .85 }), Co(125, [R('debout', 'squat', 1.8, .2)])], [['salle']], [], onde(.4, 0)),
  habitudes: S(5, 'Une à trois séances par semaine', 'Et des habitudes qui tiennent.', [Cl(-120, [{ course: 1.9 }], { g: [[0, 1, .8], [.6, 4, .45]], f: 1 }), Co(160, ['montre'])], [['saison', { n: 24, d: 3.8, y: -594, vide: [9] }], ['tapis', { x: -120 }]]),
  apres: S(5, 'Le même escalier, sans t\'arrêter', 'Chacun son rythme, chacun ses résultats.', [Cl([[0, 1, -330], [.1, 3.1, 230]], ['debout', [3.3, .6, 'bras']], { g: .3, y: [[0, 1, 0], [.65, 2.3, -270]], course: false })], [escalier()], [], { ray: [[0, 1, 700]] }),
};
const masse = S(4.6, 'Prendre de la masse', 'Des charges qui montent, un geste corrigé.', [Cl(-110, [R('epaules', 'pousse', 1.7, .2)], { tient: 'barre' }), Co(130, ['montre'])], [['salle']]);
const forme = S(3.8, 'Te remettre en forme', 'Reprendre en douceur, à ton rythme.', [Cl(-110, [Su(['fente', 'debout', 'genouD', 'debout'], .7, 0)], { ch: 'q' }), Co(130, [Su(['fente', 'debout', 'genouD', 'debout'], .7, 0)])], [['salle']]);
const dos = S(3.8, 'Soulager ton dos', 'Mobilité et renforcement progressif.', [Cl(-60, ['planche']), Co(200, ['accroupi'])], [['salle']], [['zones', { i: [[-10, -120, 'Dos', 1]], t0: .6 }]]);
const concours = S(3.8, 'Préparer un concours', 'Police, gendarmerie, pompiers, armée, CQP IF, BPJEPS.', [Cl(-180, [{ course: 2.5 }]), Co(130, ['notes'], { tient: 'notes' })], [['chrono', { x: 0, y: -480, t0: .1, d: 3.6 }]], [['plots', { xs: [-300, -60, 40] }]]);
const bilan = (tu = true) => S(5.4, 'Ton bilan santé, une heure', '30 minutes de séance, 30 minutes pour ton plan.', [Cl(-120, [R('debout', 'squat', 1.5, .2), [2.7, .7, 'debout']], { ch: 'q' }), Co(125, ['montre', [2.8, .7, 'notes']])], [['decoupe', { i: [[30, '30 min', 'On bouge ensemble'], [30, '30 min', 'On fait le point']], d: 4.6, y: -594 }]]);
const liste = (x: string[]) => (x.length > 1 ? x.slice(0, -1).join(', ') + ' et ' + x[x.length - 1] : x[0]);
const PAS = 2.3;
const court = (p: Plan, d: number): Plan => ({ ...p, d });
export const accueil = (salles: Any[], nbVilles: number): Plan[] => [
  { d: 4.8, t: 'À Orléans, au bord de la Loire', s: 'Il y a des coachs en bleu.', plein: 'orleans', off: .4 },
  court(perte.avant, 4.4), court(perte.seance, 4), court(perte.habitudes, 4.4), court(perte.apres, 4.5), court(masse, 3.6), court(forme, 2.9), court(dos, 2.9), court(concours, 3), court(bilan(), 4.6),
  ...salles.map((s, i) => ({ d: i === salles.length - 1 ? PAS + .3 : PAS, t: s.nom, s: liste(s.coachs.map((q: Any) => q.prenom)), plein: 'salles', off: i * PAS, lie: i > 0 })),
  { d: 6.6, t: `${nbVilles} villes autour d'Orléans`, s: 'Ton coach est tout près.', plein: 'villes' },
  { d: 5, t: 'Trouve ton coach', s: 'Le premier appel est offert.', plein: 'equipe' },
];
const coachs = (l: Any[], t: string, s: string) => S(5.2, t, s, [], [['photos', { i: l.map((q) => ({ prenom: q.prenom, photo: q.photo, salle: q.salle })) }]], [], { ray: [[0, 1, 1100]] });
const fin = (l: Any[], t: string, s = 'Le premier appel est offert.') => appel(t, s, [Cl(-100, ['fier', [2, .7, 'pousse'], [3.4, .7, 'fier']]), Co(110, ['fier', [2, .7, 'pousse'], [3.4, .7, 'fier']])], [['salle']]);
export const ville = (v: Any, salles: Any[], l: Any[]): Plan[] => [
  S(5, v.nom, `${salles.length > 1 ? 'Tes salles Basic-Fit avec un coach' : 'Ta salle Basic-Fit avec un coach'}, tout près.`, [], [['carte', { v, s: salles }]], [], { ray: [[0, 1, 1100]] }),
  { ...perte.avant }, perte.seance, perte.habitudes, perte.apres, masse, dos,
  coachs(l, l.length > 1 ? 'Tes coachs' : 'Ton coach', 'Un polo bleu dans la salle ? C\'est l\'équipe GA.'), bilan(),
  fin(l, `Ton coach sportif à ${v.nom}`),
];
export const salle = (s: Any, l: Any[]): Plan[] => [
  S(5, s.nom, l.length > 1 ? `${l.length} coachs GA dans ta salle.` : 'Un coach GA dans ta salle.', [], [['carte', { v: { nom: 'Orléans', lat: 47.9029, lng: 1.9093 }, s: [s] }]], [], { ray: [[0, 1, 1100]] }),
  S(4.6, 'Seul face aux machines ?', 'On ne sait pas toujours par où commencer.', [Cl(-60, ['las', [1.4, .8, 'squatRate'], [2.8, .8, 'las']], gris)], [['salle']]),
  S(4.8, 'Repère le polo bleu', 'Oui, il y a des coachs dans les Basic-Fit.', [Cl(-120, ['las', [2.4, .7, 'debout']]), Co(va(740, 130), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'parle']])], [['salle']], [], onde(2.1, 130)),
  coachs(l, l.length > 1 ? 'Tes coachs ici' : 'Ton coach ici', s.nom), perte.seance, perte.habitudes, masse, dos, bilan(), fin(l, s.nom),
];
export const objectif = (slug: string, l: Any[], nom: string): Plan[] => {
  const C = coachs(l, 'Les coachs qui t\'accompagnent', 'Dans 4 salles Basic-Fit autour d\'Orléans.'), F = fin(l, nom);
  if (slug === 'perte-de-poids') return [perte.avant,
    S(4.8, 'Les régimes, puis les kilos qui reviennent', 'Tu connais. On fait autrement.', [Cl(-60, ['las', [1.8, .7, 'epaules'], [3.2, .7, 'las']], { g: .9, ...gris, e: [[0, 1, .35]] })], [['formes', { f: [['l', [[-290, -470], [-190, -560], [-90, -455], [10, -575], [110, -450], [210, -590]], c4, 9]], t0: .3 }]]),
    S(5, '1. Comprendre ta situation', 'Habitudes, contraintes, ce qui a coincé avant.', [Cl(-190, ['parle'], { g: .85 }), Co(215, ['notes'], { tient: 'notes' })], [['fiche', { x: 10, y: -594, w: 320, t: 'Ton bilan', i: ['Habitudes', 'Activité', 'Sommeil', 'Ce qui coinçait'], pas: .7 }]]),
    { ...perte.seance, t: '2. Bouger mieux, et plus', s: 'Garder tes muscles pendant que tu perds du gras.' },
    S(4.8, 'Et entre deux séances', 'Marcher, prendre l\'escalier, dormir.', [Cl([[0, 1, -260], [.1, 4.2, 200]], ['debout'], { g: .65 })], [PARC]),
    { ...perte.habitudes, t: '3. Ancrer les habitudes' }, perte.apres, C, bilan(), F];
  if (slug === 'remise-en-forme') return [
    S(4.8, 'Ça fait longtemps ?', 'Le sac est resté dans l\'entrée.', [Cl(-60, ['affale', [2.2, .8, 'assis']], gris)], [['canape', { x: -50 }], ['formes', { f: [['r', 190, -76, 130, 76, 18, c4], ['l', [[215, -76], [235, -112], [275, -112], [295, -76]], cl, 7]] }]]),
    S(4.8, 'On reprend à ton niveau', 'Pas à celui d\'avant.', [Cl(-120, ['las', [2.4, .7, 'debout']]), Co(va(740, 130), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'parle']])], [['salle']], [], onde(2.1, 130)), forme,
    S(4.8, 'Le souffle revient', 'Séance après séance.', [Cl(-120, [{ course: 2 }], { f: 1, ch: 'q' }), Co(160, ['montre'])], [['tapis', { x: -120 }], ['onde', { y: -520 }]]),
    masse, dos, { ...perte.habitudes, sc: { ...perte.habitudes.sc, gens: [Cl(-120, [R('debout', 'fente', 1.6, 0)], { ch: 'q' }), Co(130, ['montre'])], decor: [['saison', { n: 24, d: 3.8, y: -594, vide: [9] }]] } }, C, bilan(), F];
  if (slug === 'mal-de-dos') return [
    S(4.8, 'Assis toute la journée', 'Et le dos qui se rappelle à toi.', [Cl(-120, ['tape', [1.6, .9, 'epuise']], gris)], BUREAU([-120]), [['zones', { i: [[-140, -230, 'Dos', -1]], t0: 2 }]]),
    S(4.8, 'La peur de bouger', 'Alors on bouge moins. Et ça se raidit.', [Cl(-40, ['dosRond', [1.2, .9, 'las']], gris)], [['salle']]),
    S(5, 'D\'abord, l\'avis médical', 'Le coach vient en complément, jamais à la place.', [So(-200, ['notes'], { tient: 'notes' }), Cl(0, ['debout']), Co(200, ['tend'])], [['soin']]),
    S(5, 'Mobilité', 'On redonne du mouvement, sans forcer.', [Cl(-110, [R('debout', 'etire', 2.2, .2)]), Co(120, [R('debout', 'etire', 2.2, .1)])], [['salle']]),
    { ...dos, d: 5, t: 'Renforcement progressif', s: 'Un dos qui tient, semaine après semaine.' },
    S(5, 'Les gestes de tous les jours', 'Soulever avec les jambes, pas avec le dos.', [Cl(-120, [R('souleveBas', 'porte', 2.2, .2)], { tient: 'caisse' }), Co(130, [R('souleveBas', 'porte', 2.2, .1)], { tient: 'caisse' })], [['salle']], [['zones', { i: [[-160, -110, 'Jambes', -1]], t0: 1 }]]),
    S(5, 'Prévenir la récidive', 'De la régularité, à ton rythme.', [Cl(-110, [R('debout', 'squat', 1.9, .2)]), Co(120, ['montre'])], [['saison', { n: 24, d: 3.8, y: -594 }]]), C, bilan(), F];
  if (slug === 'preparation-concours') return [
    S(4.6, 'La date tombe', 'Et il y a des épreuves physiques.', [Cl(-60, ['tel', [2.4, .7, 'las']], { ...gris, tient: 'tel' })], [['formes', { t0: .4, f: [['r', 60, -560, 220, 200, 18, '#101e42', c4, 5], ['r', 60, -560, 220, 52, 18, '#2f6fed'], ['t', 'JOUR J', 170, -522, 32], ['t', '!', 170, -396, 100]] }]]),
    S(5, 'Six concours préparés', 'Chacun ses épreuves, ses barèmes, ses dates.', [Cl(-90, ['fier']), Co(110, ['notes'], { tient: 'notes' })], [['puces', { i: ['Police', 'Gendarmerie', 'Pompiers', 'Armée', 'CQP IF', 'BPJEPS APSF'], pas: .4, y: -594 }]]),
    S(5, 'On cale tout sur la notice officielle', 'Celle de ta session.', [Co(225, ['notes'], { tient: 'notes' })], [['fiche', { x: -100, w: 420, t: 'Ta préparation', i: ['Épreuves', 'Barème', 'Ton niveau actuel', 'Tes semaines', 'Tests blancs'], pas: .65 }]]),
    { ...concours, d: 5, t: 'L\'endurance', s: 'Des allures, un chrono, une progression.' },
    S(5, 'La force', 'Pompes, gainage, tractions.', [Cl(-80, [R('planche', 'pompe', 1.1, .1)]), Co(200, ['accroupi'])], [['salle']]),
    S(5, 'Le parcours', 'Enchaîner, sans perdre ses appuis.', [Cl(-170, [Su(['accroupi', 'saut', 'fente', 'debout'], .5, 0)]), Co(190, ['bras'])], [['chrono', { x: 0, y: -480, t0: .1, d: 4.6 }]], [['plots', { xs: [-60, 30, 110] }]]),
    { ...masse, t: 'Les mouvements notés', s: 'Pour le CQP IF, chaque geste compte.' }, C, bilan(), F];
  if (slug === 'preparation-physique') return [
    S(4.6, 'Ton sport, un cran au-dessus', 'La technique ne suffit pas toujours.', [Cl([[0, 1, -360], [.1, 2.4, 0]], ['debout', [2.6, .5, 'souffle']], { ...gris, course: true })], BUT), 
    S(4.8, 'On part de ta discipline', 'Et de ton calendrier.', [Cl(-120, ['parle']), Co(130, ['notes'], { tient: 'notes' })], BUT),
    { ...club[4], s: 'Des appuis vifs, au bon moment.' }, { ...club[5] },
    S(4.8, 'Mobilité et prévention', 'Pour enchaîner sans casser.', [Cl(-110, [R('debout', 'etire', 2, .2)], { ch: 'q' }), Co(120, [R('debout', 'etire', 2, .1)])], [['salle']]),
    S(5, 'Une course en vue ?', 'Du premier 5 km à l\'ultra-trail.', [Cl(-140, [{ course: 2.4 }]), Co(110, [{ course: 2.4 }], { f: 1 })], [['puces', { i: ['5 km', '10 km', 'Semi', 'Marathon', 'Trail', 'Hyrox', 'Ironman', 'Ultra'], y: -594 }], PARC]),
    { ...club[7], t: 'Sportifs, jeunes, clubs, équipes', s: 'Seul ou à plusieurs.' }, C, bilan(), F];
  if (slug === 'sport-sante') return [
    S(4.6, 'On bouge trop peu', '95 % des adultes exposés à un risque. Source : ANSES, 2022.', [Cl(-60, ['affale'], { ...gris, g: .5 })], [['canape', { x: -50 }]]),
    S(4.8, 'Ton médecin t\'a dit de bouger ?', 'Un coach t\'aide à le faire vraiment.', [So(-200, ['parle']), Cl(0, ['las', [2.4, .7, 'debout']], { g: .5 }), Co(va(740, 190), ['debout', [2.1, .7, 'salue']])], [['soin']], [], onde(2.1, 190)),
    S(5, 'Reprendre en douceur', 'On part de ta forme du jour.', [Cl(-110, [R('debout', 'fente', 2.1, .2)], { g: .4 }), Co(120, ['tend'])], [['salle']]),
    S(4.8, 'Retrouver son souffle', 'Un peu plus loin à chaque séance.', [Cl(-120, [{ course: 1.6 }], { f: 1, g: .4 }), Co(160, ['montre'])], [['tapis', { x: -120 }], ['onde', { y: -520 }]]),
    S(4.8, 'À tout âge', 'Équilibre, force des jambes, autonomie.', [Se(-90, [R('debout', 'equilibre', 2.6, .3)]), Co(120, ['tend'])], [['salle']]),
    perte.habitudes, perte.apres, C, bilan(), F];
  return [perte.avant, perte.seance, perte.habitudes, perte.apres, masse, forme, dos, C, bilan(), F]; // coaching-sportif
};
const JANV = ['calendrier', { x: 0, y: -470 }];
export const janvier = (l: Any[]): Plan[] => [
  S(4.8, 'Janvier. L\'envie est là', 'Le plan, un peu moins.', [Cl(-40, ['las', [1.6, .7, 'epaules'], [3, .7, 'las']], gris)], [JANV]),
  S(4.8, 'L\'année dernière, tu as tenu…', 'Partir trop fort, puis tout arrêter.', [Cl(-60, [{ course: 2.8 }, [2.4, .5, 'souffle']], { ...gris, f: 1 })], [['saison', { n: 24, d: 1, vide: Array.from({ length: 20 }, (_, i) => i + 4), y: -594 }]]),
  S(4.8, 'Et si, en 2027, tu n\'y allais pas seul ?', 'Un coach t\'attend dans ta salle Basic-Fit.', [Cl(-120, ['las', [2.4, .7, 'debout']]), Co(va(740, 130), ['debout', [2.1, .7, 'salue'], [3.4, .7, 'parle']])], [['salle']], [], onde(2.1, 130)),
  L(6, 'Ton mois de janvier', 'Un seul objectif par semaine.', [['Planter le décor', 'Ta salle, tes deux créneaux', 'S. 1'], ['Installer le rythme', 'Deux semaines de suite', 'S. 2'], ['Monter un cran', 'Un seul paramètre à la fois', 'S. 3'], ['Faire le bilan', 'Garder, déplacer, ajuster', 'S. 4']], { num: 1, tour: 1.2 }),
  perte.seance, { ...perte.habitudes, t: 'Rater une séance ne change rien', s: 'Ce qui compte, c\'est la suivante.' }, perte.apres, masse, coachs(l, 'Ils t\'attendent', 'Dans 4 salles Basic-Fit.'), bilan(), fin(l, 'En 2027, fais différemment'),
];
export const FILMS: Record<string, { nom: string; plans: Plan[] }> = {
  entreprises: { nom: 'BOOST ENTREPRISE™', plans: entreprises }, ehpad: { nom: 'BOOST SENIOR', plans: ehpad }, association: { nom: 'BOOST ASSO', plans: association }, club: { nom: 'BOOST CLUB', plans: club },
  sante: { nom: 'BOOST SANTÉ', plans: sante }, clinique: { nom: 'BOOST SANTÉ', plans: clinique }, 'maison-sante': { nom: 'BOOST SANTÉ', plans: maisonSante }, domicile: { nom: 'BOOST DOMICILE', plans: domicile },
  conference: { nom: 'Conférences BOOST', plans: conference }, campagne: { nom: 'BOOST COMMUNICATION', plans: campagne }, mannequin: { nom: 'BOOST MANNEQUIN', plans: mannequin }, course: { nom: 'BOOST EVENT', plans: course },
  vip: { nom: 'BOOST PRIVÉ', plans: vip }, scene: { nom: 'BOOST SCÈNE', plans: scene }, tournee: { nom: 'BOOST TOURNÉE', plans: tournee }, collectivites: { nom: 'BOOST ENTREPRISE™', plans: collectivites }, gestes: { nom: 'BOOST ENTREPRISE™', plans: gestes },
  camping: { nom: 'BOOST TOURISME', plans: camping }, hotel: { nom: 'BOOST TOURISME', plans: hotel }, bar: { nom: 'BOOST EVENT', plans: bar }, restaurant: { nom: 'BOOST EVENT', plans: restaurant }, evjf: { nom: 'BOOST EVENT', plans: evjf },
};
