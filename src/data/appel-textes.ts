// Textes du bloc « appel offert de 10 minutes » : un texte différent par page, calculé à partir
// du profil du coach, de la ville, de la salle et du trajet estimé.
import villes from './villes.json';
import salles from './salles.json';
import vc from './villes-coordonnees.json';
import sc from './salles-coordonnees.json';

// --- Pages des programmes : [accroche, précision] ---
export const PROS: Record<string, [string, string]> = {
  entreprises: ["C'est Garry Babaud qui vous appelle. Pas un standard, pas un commercial.", "Votre effectif, vos horaires, vos locaux : il vous dit quelle formule vous correspond."],
  ehpad: ["Parlez directement à Garry, avant d'en parler à vos résidents.", "Vos créneaux, vos contraintes de soin, vos équipes : il vous dit par quoi commencer."],
  association: ["Garry a été adhérent d'une asso de muscu pendant des années. Il connaît vos mardis soir.", "Vos adhérents, votre budget, vos bénévoles : il vous dit quel format tient la route."],
  club: ["Dix minutes, c'est moins long qu'une mi-temps.", "Discipline, effectif, calendrier : Garry vous dit quelle préparation prévoir, et quand la démarrer."],
  sante: ["Un échange de professionnel à professionnel, avec Garry au bout du fil.", "Vos patients, vos consignes, votre secteur : vous voyez ensemble comment travailler."],
  clinique: ["Garry vous rappelle entre deux réunions, à l'heure que vous choisissez.", "Patients, soignants, organisation du service : vous repartez avec une première piste concrète."],
  'maison-sante': ["Plusieurs praticiens, un seul interlocuteur : Garry.", "Vos locaux, vos patients, vos habitudes de travail : il vous propose un point de départ simple."],
  conference: ["Le conférencier vous appelle lui-même. Vous saurez vite s'il endort une salle.", "Votre public, votre date, votre thème : Garry vous dit quel format choisir."],
  campagne: ["Un vrai coach au téléphone, avant d'en mettre un devant la caméra.", "Votre campagne, vos formats, vos délais : Garry vous dit ce qui est faisable."],
  mannequin: ["Garry a fait des shootings et des défilés. Il sait ce que vous vivez.", "Votre date, vos contraintes, votre emploi du temps : il vous dit comment vous préparer."],
  course: ["Départ de la course à 9 h ? On en parle avant, au calme.", "Parcours, participants, horaires : Garry cale l'échauffement avec vous."],
  vip: ["Un seul interlocuteur, dès le premier appel : Garry. Et ça reste entre vous.", "Votre agenda, vos lieux, votre besoin de discrétion : il vous dit comment on s'organise."],
  scene: ["Avant le grand soir, dix minutes avec Garry.", "Votre date, votre setlist, votre forme du moment : il vous dit combien de temps prévoir."],
  tournee: ["Entre deux villes ou deux balances, Garry vous appelle quand ça vous arrange.", "Vos dates, vos trajets, votre équipe : il vous dit comment un coach peut suivre."],
  collectivites: ["Pas de dossier de douze pages pour commencer : juste un appel avec Garry.", "Vos agents, vos habitants, vos projets : il vous dit quelle action lancer d'abord."],
  gestes: ["Racontez à Garry ce que vos équipes portent, tirent et poussent toute la journée.", "Métiers, postes, effectifs : il vous dit quel atelier prévoir."],
  camping: ["La saison se prépare maintenant, et ça commence par un appel avec Garry.", "Vos vacanciers, vos emplacements, vos semaines fortes : il vous dit quelles séances proposer."],
  hotel: ["Garry vous appelle, vous gardez un œil sur la réception.", "Vos clients, vos espaces, vos périodes creuses : il vous dit quelles séances proposer."],
  bar: ["Une idée de soirée sportive ? Garry prend l'appel avant le coup de feu.", "Votre lieu, votre clientèle, votre soir de la semaine : vous imaginez le format ensemble."],
  restaurant: ["Le sport d'abord, le brunch ensuite. Garry vous explique comment.", "Votre salle, vos services, votre clientèle : vous trouvez ensemble le bon rendez-vous."],
  evjf: ["Vous organisez la surprise, Garry garde le secret.", "La date, le groupe, le niveau de folie : vous imaginez le défi ensemble."],
  boost: ["Vous hésitez entre plusieurs programmes ? Demandez à celui qui les a créés.", "Vous racontez votre projet, Garry vous oriente vers le bon, ou vous dit que ce n'est pas pour vous."],
};

// --- Fiches coachs ---
const FICHES: Record<string, [string, string]> = {
  'garry-babaud': ["Un premier appel sans balance et sans jugement.", "Tu racontes ton parcours avec les kilos, Garry t'écoute et te dit par où commencer, à ton rythme."],
  'nathan-sapin': ["Ton agenda déborde ? Ça tombe bien, l'appel dure dix minutes.", "Travail, famille, horaires : Nathan te dit comment caser tes séances sans que tu aies à y réfléchir."],
  'thomas-das-neves': ["Tu n'as pas bougé depuis des années ? Thomas a l'habitude.", "Dis-lui depuis quand, et ce qui te fait peur dans la reprise. Il te dit comment repartir sans te blesser."],
  'fabien-rakotoarimanana': ["Viens avec un objectif, repars avec une stratégie.", "Fabien te demande où tu en es, où tu veux aller, et t'explique les étapes entre les deux."],
  'yanis-trepy-lujien': ["Promis, il ne te fera pas courir pendant l'appel.", "Tu débutes, tu veux perdre du poids sans subir : Yanis t'explique à quoi ressemblent ses séances."],
  'brice-chopin': ["Tu as passé 40 ans et déjà tout essayé ? Raconte-lui tout.", "Ton dos, ta famille, tes tentatives ratées : Brice part de ta vraie vie, pas d'un programme tout fait."],
};

// --- Accroches par coach, pour les pages villes ---
const ACCROCHES: Record<string, string[]> = {
  'garry-babaud': ["Garry t'appelle, et il commence par t'écouter.", "Pas de jugement au bout du fil, juste Garry.", "Raconte à Garry ce que les régimes n'ont pas réglé.", "Dix minutes avec Garry pour repartir sans pression.", "Tu n'as rien à prouver à Garry, surtout pas au téléphone.", "Garry te demande d'abord comment tu vas."],
  'nathan-sapin': ["Nathan t'appelle quand toi, tu es disponible.", "Dix minutes avec Nathan, entre le boulot et les enfants.", "Tu manques de temps ? Nathan s'occupe du reste.", "Dis à Nathan à quoi ressemble ta semaine.", "Nathan prépare tout, toi tu décroches.", "Avec Nathan, tu n'as pas à réfléchir à ton programme."],
  'thomas-das-neves': ["Longue pause ? Thomas t'aide à reprendre au bon endroit.", "Thomas t'appelle, ton canapé ne lui en voudra pas.", "Dis à Thomas ce que tu n'arrives plus à faire.", "Dix minutes avec Thomas pour reprendre sans te blesser.", "Thomas part de ton niveau d'aujourd'hui, pas de celui d'avant.", "Tu veux retrouver de l'énergie ? Parles-en à Thomas."],
  'fabien-rakotoarimanana': ["Fabien t'appelle avec une méthode, pas avec des promesses.", "Dis à Fabien le physique que tu vises.", "Dix minutes avec Fabien pour y voir clair.", "Fabien ne laisse rien au hasard, même au téléphone.", "Un objectif, un plan : c'est la spécialité de Fabien.", "Fabien t'explique ce qui te sépare de ton objectif."],
  'yanis-trepy-lujien': ["Yanis t'appelle, et tu vas sûrement rire.", "Tu n'as jamais mis un pied en salle ? Dis-le à Yanis.", "Dix minutes avec Yanis pour casser la glace.", "Le sport t'ennuie ? Yanis relève le défi.", "Débuter avec Yanis, c'est commencer doucement.", "Yanis t'explique tout, même les questions que tu n'oses pas poser."],
  'brice-chopin': ["Brice t'appelle et part de ta vraie vie.", "Ton corps a vécu ? Brice sait quoi en faire.", "Dis à Brice ce qui n'a pas marché jusqu'ici.", "Dix minutes avec Brice, sans calculer une seule calorie.", "Brice remet les choses dans l'ordre, une par une.", "Une vieille blessure, une reprise ratée ? Commence par en parler à Brice."],
};
const de = (n: string) => (/^[AEIOUYHÉÈÊ]/i.test(n) ? `d'${n}` : `de ${n}`);
type C = { v: string; s: string; m: number | null };
// 10 précisions locales, avec ou sans trajet
const LOCAL: ((c: C) => string)[] = [
  ({ v, s, m }) => m ? `Il coache à ${s}, à environ ${m} minutes ${de(v)} en voiture. Vous regardez ensemble si ça colle à ta semaine.` : `Il coache à ${s}, chez toi. Vous regardez ensemble quel créneau te va.`,
  ({ v, s, m }) => m ? `Depuis ${v}, compte environ ${m} minutes jusqu'à ${s}. Demande-lui les horaires les plus tranquilles.` : `Tu habites ${v}, il est à ${s} : demande-lui les horaires les plus tranquilles.`,
  ({ v, s, m }) => !m ? `Ton objectif, tes horaires, ton niveau : tu sauras vite si ${s} est la bonne salle pour toi, qui habites ${v}.` : `Ton objectif, tes horaires, ton trajet depuis ${v} : tu sauras vite si ${s} est la bonne salle pour toi.`,
  ({ v, m }) => m ? `Tu lui donnes ton objectif, il te dit combien de séances prévoir pour que ${m} minutes de route depuis ${v} vaillent le coup.` : `Tu lui donnes ton objectif, il te dit combien de séances prévoir, à deux pas de chez toi, à ${v}.`,
  ({ v, s }) => `Par quoi commencer quand on habite ${v} ? Pose-lui la question : il te répond, puis te présente ${s}.`,
  ({ v, s }) => `Tu habites ${v} et tu n'as jamais vu ${s} ? Il t'explique comment se passe la première séance.`,
  ({ v, s, m }) => m ? `Entre ${v} et ${s}, il y a environ ${m} minutes. Entre toi et ton premier pas, il y a un appel.` : `${s} est à côté. Ton premier pas aussi : c'est un appel.`,
  ({ v }) => `Poids, dos, souffle, énergie : dis-lui ce qui te gêne au quotidien à ${v}, il te dit ce qu'il ferait à ta place.`,
  ({ v, s }) => `Matin, midi ou soir : tu lui donnes tes disponibilités à ${v}, il te propose un premier rendez-vous à ${s}.`,
  ({ v, s, m }) => m ? `Pas encore inscrit en salle ? Il t'explique comment ça marche à ${s} quand on vient ${de(v)}.` : `Pas encore inscrit en salle ? Il t'explique comment ça marche à ${s}, dans ta ville.`,
];
// Pages avec plusieurs coachs
const EQUIPE: ((c: { v: string; n: number }) => [string, string])[] = [
  ({ v, n }) => [`${n} coachs GA à portée ${de(v)}.`, "Choisis celui qui te parle, c'est lui qui t'appelle."],
  ({ v }) => ["Un visage te plaît ? Commence par là.", `Tu lui racontes ton objectif, il te dit comment il travaille près ${de(v)}.`],
  ({ v, n }) => [`${n} coachs, ${n} façons de travailler.`, `Lis leur prénom, choisis au feeling, et parle-lui de tes journées à ${v}.`],
  ({ v }) => ["Tu ne signes rien, tu discutes.", `Le coach que tu choisis t'appelle et regarde avec toi la salle la plus pratique depuis ${v}.`],
  ({ v }) => ["Perdre du poids, prendre du muscle, soulager ton dos ?", `Choisis ton coach : il te dit ce qui est réaliste, et où le retrouver depuis ${v}.`],
];

const R = (a: number) => (a * Math.PI) / 180;
const km = (a: any, b: any) => 2 * 6371 * Math.asin(Math.sqrt(Math.sin(R(b.lat - a.lat) / 2) ** 2 + Math.cos(R(a.lat)) * Math.cos(R(b.lat)) * Math.sin(R(b.lng - a.lng) / 2) ** 2));
export const texteFiche = (coach: any): [string, string] => FICHES[coach.slug] ?? [`${coach.prenom} t'appelle, pas un standard.`, "Tu racontes ton objectif, il te dit comment il travaille. Tu décides après."];
export const texteVille = (coach: any, nom: string, seul = false): [string, string] => {
  const i = (villes as any[]).findIndex((v) => v.nom === nom), v = (villes as any[])[i];
  const salle = (salles as any[]).find((s) => s.slug === coach.salleSlug), a = v && (vc as any)[v.slug], b = (sc as any)[coach.salleSlug];
  const m = a && b && salle.ville !== nom ? Math.max(5, Math.round(((km(a, b) * 1.3) / 45) * 60 / 5) * 5) : null;
  const l = ACCROCHES[coach.slug] ?? [texteFiche(coach)[0]], k = Math.max(0, i) + (seul ? 4 : 0);
  return [l[k % l.length], LOCAL[(k + coach.slug.length) % LOCAL.length]({ v: nom, s: salle.nom, m })];
};
export const texteEquipe = (nom: string, n: number): [string, string] => { const i = (villes as any[]).findIndex((v) => v.nom === nom); return EQUIPE[Math.max(0, i) % EQUIPE.length]({ v: nom, n }); };
const SALLES: Record<string, [string, string]> = {
  'basic-fit-olivet': ["Tu les as sûrement déjà croisés sur le plateau, en polo bleu.", "Choisis ton coach à Olivet, il t'appelle et vous calez la suite."],
  'basic-fit-orleans-sud': ["Tu t'entraînes seul à Orléans Sud ? Plus pour longtemps.", "Dis à ton coach ce que tu fais en salle aujourd'hui, il te dit ce qu'il changerait."],
  'basic-fit-saran': ["Yanis est chez lui à Saran, et bientôt toi aussi.", "Machines, horaires, premiers exercices : pose-lui tes questions avant de venir."],
  'basic-fit-fleury-les-aubrais': ["Thomas t'attend à Fleury, mais il préfère t'appeler d'abord.", "Tu lui dis ce que tu veux retrouver, il te dit comment se passent ses séances."],
};
export const texteSalle = (slug: string) => SALLES[slug];
