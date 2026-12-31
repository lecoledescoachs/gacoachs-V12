// Contenu propre à chaque salle Basic-Fit : le coach du club d'abord.
// Les faits viennent des fiches coachs et de salles.json ; rien n'est chiffré ici.
export interface Club { accroche: string; portraitTitre: string; lieu: string; pour: Record<string, string[]>; etapesTitre: string; etapes: [string, string][]; faq: { q: string; r: string }[]; fin: string }
export const CLUBS: Record<string, Club> = {
  'basic-fit-saran': {
    accroche: "Le polo bleu avec le grand sourire, c'est lui. Yanis accompagne les débutants et ceux que le sport a toujours ennuyés.",
    portraitTitre: 'À Saran, le sport ressemble à un jeu.',
    lieu: "La salle est au bord de la Nationale 20, ouverte jour et nuit. Tu peux donc caler ta séance avant le travail, après, ou le week-end : Yanis te donne ses disponibilités et vous choisissez ensemble.",
    pour: { 'yanis-trepy-lujien': ["Tu n'as jamais mis un pied en salle, ou tu en es ressorti aussitôt.", "Tu veux perdre du poids sans compter les minutes sur un tapis.", "Tu t'ennuies vite et tu as besoin que ça change à chaque séance."] },
    etapesTitre: 'Ta première fois à Saran, sans stress.',
    etapes: [["Yanis t'appelle", "Dix minutes pour parler de toi, de ton objectif et de ce qui t'a fait décrocher avant."], ["Il t'accueille à la salle", "Tu cherches le polo bleu. Il te montre les lieux et les machines, tu n'es pas lâché dans le grand bain."], ["Vous bougez, puis vous faites le point", "Une demi-heure de séance adaptée, une demi-heure pour parler de la suite."]],
    faq: [{ q: 'Yanis est-il à Basic-Fit Saran 24h/24 ?', r: "La salle, oui. Yanis, lui, dort un peu. Vos séances se calent ensemble, sur des créneaux fixés à l'avance." }, { q: "Je débute complètement, est-ce que Yanis est le bon coach ?", r: "C'est sa spécialité. Il démarre doucement, adapte chaque séance à ton niveau du moment et varie les exercices pour éviter la routine." }],
    fin: 'Yanis t’attend à Saran.',
  },
  'basic-fit-fleury-les-aubrais': {
    accroche: "Tu as arrêté le sport depuis longtemps ? À Fleury, Thomas aide ceux qui reprennent à retrouver un corps qui répond.",
    portraitTitre: 'À Fleury, on reprend au bon endroit.',
    lieu: "La salle est dans le quartier des Andrillons, tout près du parc de la Hartière et du centre commercial. Séance avec Thomas, puis retour au calme en marchant dans le parc : l'enchaînement est vite trouvé.",
    pour: { 'thomas-das-neves': ["Tu n'as pas bougé depuis des mois ou des années.", "Tu as pris quelques kilos et tu te sens moins fort, moins endurant qu'avant.", "Tu as peur de te blesser en reprenant trop vite."] },
    etapesTitre: 'Reprendre à Fleury, étape par étape.',
    etapes: [["Thomas t'appelle", "Depuis quand tu as arrêté, ce que tu faisais avant, ce que tu voudrais retrouver : il part de là."], ["Il teste, sans te juger", "Mobilité, force, souffle : il regarde où tu en es aujourd'hui, pas où tu en étais à 20 ans."], ["Tu repars avec un cap", "Il te dit par quoi commencer et ce qu'il vaut mieux garder pour plus tard."]],
    faq: [{ q: 'Je n\'ai pas fait de sport depuis dix ans, Thomas peut-il m\'aider ?', r: "Oui, il accompagne surtout des adultes qui reprennent après une longue pause. En cas de problème de santé ou de douleur, demande d'abord l'avis de ton médecin." }, { q: 'Combien de temps avant de me sentir mieux ?', r: "Ça dépend de ton point de départ et de ta régularité. Thomas ajuste le programme après chaque séance, selon ce qui a fonctionné ou pas." }],
    fin: 'Thomas t’attend à Fleury.',
  },
  'basic-fit-orleans-sud': {
    accroche: "À deux pas du Zénith, Fabien prépare un autre genre de spectacle : ta transformation physique, avec méthode.",
    portraitTitre: 'À Orléans Sud, rien n\'est laissé au hasard.',
    lieu: "La salle est rue Anthelme Brillat-Savarin, dans la Zone Expo Sud, à côté du Zénith et du Co'Met. Elle ouvre à 6 h en semaine et à 9 h le week-end, avec un accès PMR.",
    pour: { 'fabien-rakotoarimanana': ["Tu t'entraînes déjà, mais ton physique ne change plus.", "Tu veux prendre du muscle ou te dessiner, avec un vrai plan.", "Tu préfères une progression solide à une promesse rapide."] },
    etapesTitre: 'Avec Fabien, ça se passe en trois temps.',
    etapes: [["Il t'appelle et te questionne", "Ton entraînement actuel, tes habitudes, le physique que tu vises : il lui faut le tableau complet."], ["Il te voit bouger", "Sur le plateau, il regarde ta technique et tes charges. C'est souvent là que se cachent les progrès."], ["Il construit ton programme", "Renforcement ciblé, progression mesurée, ajustements réguliers selon tes retours."]],
    faq: [{ q: 'Je m\'entraîne déjà seul à Orléans Sud, à quoi sert un coach ?', r: "À corriger ce que tu ne vois pas : une technique à reprendre, des charges qui stagnent, un programme qui n'évolue plus. Fabien part de ce que tu fais déjà." }, { q: 'Fabien coache-t-il aussi pour la prise de muscle ?', r: "Oui, la transformation physique et la musculation ciblée font partie de ses spécialités, comme la perte de poids." }],
    fin: 'Fabien t’attend à Orléans Sud.',
  },
  'basic-fit-olivet': {
    accroche: "Nathan, Garry et Brice : trois coachs, trois caractères, une seule salle. C'est à Olivet que tu les trouves, nulle part ailleurs.",
    portraitTitre: 'À Olivet, tu as le choix du coach.',
    lieu: "Plus de 1 340 m², sept zones d'entraînement et de grandes baies vitrées en arc de cercle : la salle est lumineuse et ouverte jour et nuit. De quoi trouver un coin tranquille, même à l'heure de pointe.",
    pour: {
      'garry-babaud': ["Tu as beaucoup de poids à perdre et tu crains le regard des autres.", "Tu veux de la douceur, pas des ordres."],
      'nathan-sapin': ["Entre le travail et la famille, ta semaine déborde.", "Tu veux que quelqu'un pense à tout à ta place."],
      'brice-chopin': ["Tu as passé 40 ans et les programmes classiques ne marchent plus.", "Tu reviens d'une blessure ou d'une reprise ratée."],
    },
    etapesTitre: 'Comment choisir entre les trois ?',
    etapes: [["Choisis au feeling", "Lis pour qui chacun est fait. Si deux te parlent, prends celui dont les horaires collent aux tiens."], ["Il t'appelle", "Dix minutes offertes. Si un collègue te convient mieux, il te le dit."], ["Vous vous voyez à Olivet", "Une demi-heure de séance, une demi-heure pour faire le point et décider de la suite."]],
    faq: [{ q: 'Puis-je changer de coach à Basic-Fit Olivet ?', r: "Oui, parles-en simplement à ton coach. Ils travaillent dans la même salle et se connaissent bien : le but est que tu avances." }, { q: 'Quel coach d\'Olivet choisir pour perdre du poids ?', r: "Les trois accompagnent la perte de poids. Garry aide surtout les femmes en situation d'obésité, Brice les 40 à 60 ans, Nathan ceux qui manquent de temps." }],
    fin: 'Ils t’attendent à Olivet.',
  },
};
