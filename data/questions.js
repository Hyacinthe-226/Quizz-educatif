export const CLASSES = [
  { id: "cp1", label: "CP1", group: "Primaire", band: 0, grade: 0 },
  { id: "cp2", label: "CP2", group: "Primaire", band: 0, grade: 1 },
  { id: "ce1", label: "CE1", group: "Primaire", band: 1, grade: 2 },
  { id: "ce2", label: "CE2", group: "Primaire", band: 1, grade: 3 },
  { id: "cm1", label: "CM1", group: "Primaire", band: 2, grade: 4 },
  { id: "cm2", label: "CM2", group: "Primaire", band: 2, grade: 5 },
  { id: "6e", label: "6e", group: "Collège", band: 3, grade: 6 },
  { id: "5e", label: "5e", group: "Collège", band: 3, grade: 7 },
  { id: "4e", label: "4e", group: "Collège", band: 4, grade: 8 },
  { id: "3e", label: "3e", group: "Collège", band: 4, grade: 9 },
  { id: "seconde", label: "Seconde", group: "Lycée", band: 5, grade: 10 },
  { id: "premiere", label: "Première", group: "Lycée", band: 5, grade: 11 },
  { id: "terminale", label: "Terminale", group: "Lycée", band: 6, grade: 12 }
];

export const DIFFICULTIES = [
  { id: "facile", label: "Facile", icon: "sprout", description: "Calcul mental, observation et petites énigmes pour s’échauffer.", time: 35 },
  { id: "moyen", label: "Moyen", icon: "puzzle", description: "Logique, raisonnement et connaissances pour aller plus loin.", time: 30 },
  { id: "difficile", label: "Difficile", icon: "rocket", description: "Défis corsés, suites et problèmes pour te dépasser.", time: 25 }
];

const KNOWLEDGE = [
  [
    ["Quel animal miaule ?", "Le chat", ["Le cheval", "La poule", "Le mouton"], "Le chat miaule."],
    ["Quelle partie du corps nous sert à entendre ?", "Les oreilles", ["Les genoux", "Les mains", "Les cheveux"], "Les oreilles captent les sons."],
    ["Combien de pattes a une araignée ?", "8", ["6", "4", "10"], "Une araignée possède huit pattes."],
    ["Quel astre éclaire la Terre pendant la journée ?", "Le Soleil", ["La Lune", "Mars", "Une étoile filante"], "Le Soleil est notre étoile."],
    ["Quel animal pond des œufs et caquette ?", "La poule", ["Le chien", "La vache", "Le lapin"], "La poule pond des œufs et caquette."]
  ],
  [
    ["Quel est le contraire de « chaud » ?", "Froid", ["Rapide", "Lourd", "Lumineux"], "« Froid » est l’opposé de « chaud »."],
    ["Combien de côtés a un triangle ?", "3", ["4", "5", "6"], "Un triangle a trois côtés."],
    ["Quel animal vit dans une ruche ?", "L’abeille", ["Le dauphin", "Le renard", "La grenouille"], "Les abeilles vivent en colonie dans une ruche."],
    ["Quelle saison vient après l’hiver ?", "Le printemps", ["L’automne", "L’été", "L’hiver"], "L’ordre des saisons est hiver, printemps, été, automne."],
    ["Quelle planète habitons-nous ?", "La Terre", ["Jupiter", "Vénus", "Saturne"], "La Terre est notre planète."]
  ],
  [
    ["Quel est le plus grand océan du monde ?", "L’océan Pacifique", ["L’océan Arctique", "L’océan Indien", "L’océan Atlantique"], "Le Pacifique est le plus vaste océan."],
    ["Quel gaz les plantes absorbent-elles principalement ?", "Le dioxyde de carbone", ["L’hélium", "L’oxygène seulement", "L’azote pur"], "Les plantes absorbent du CO₂ pour la photosynthèse."],
    ["Combien de minutes y a-t-il dans une heure ?", "60", ["100", "30", "24"], "Une heure compte soixante minutes."],
    ["Quel est le satellite naturel de la Terre ?", "La Lune", ["Le Soleil", "Mars", "Vénus"], "La Lune orbite autour de la Terre."],
    ["Quel organe pompe le sang dans le corps ?", "Le cœur", ["L’estomac", "Le poumon", "Le foie"], "Le cœur fait circuler le sang."]
  ],
  [
    ["Quel est le symbole chimique de l’eau ?", "H₂O", ["CO₂", "O₂", "NaCl"], "Une molécule d’eau contient deux hydrogènes et un oxygène."],
    ["Quel est le plus grand continent ?", "L’Asie", ["L’Europe", "L’Océanie", "L’Antarctique"], "L’Asie est le plus vaste continent."],
    ["Quel instrument mesure la température ?", "Le thermomètre", ["Le baromètre", "La boussole", "Le chronomètre"], "Le thermomètre mesure la température."],
    ["Comment appelle-t-on un animal qui mange des végétaux ?", "Un herbivore", ["Un carnivore", "Un omnivore", "Un prédateur"], "Un herbivore se nourrit de végétaux."],
    ["Quel est le résultat de 3² ?", "9", ["6", "8", "12"], "3² signifie 3 × 3, donc 9."]
  ],
  [
    ["Quelle particule porte une charge électrique négative ?", "L’électron", ["Le proton", "Le neutron", "Le photon"], "L’électron porte une charge négative."],
    ["Quel est le nom du processus par lequel les plantes fabriquent leur matière grâce à la lumière ?", "La photosynthèse", ["La fermentation", "La digestion", "La condensation"], "La photosynthèse transforme l’énergie lumineuse en énergie chimique."],
    ["Quelle est l’unité de force du système international ?", "Le newton", ["Le joule", "Le watt", "Le pascal"], "La force se mesure en newtons."],
    ["Dans une cellule, quel organite contient la majorité de l’ADN ?", "Le noyau", ["Le ribosome", "La membrane", "La vacuole"], "Le noyau contient l’essentiel du matériel génétique."],
    ["Quelle valeur approche le nombre π au centième ?", "3,14", ["2,71", "1,62", "3,41"], "π vaut environ 3,14159."]
  ],
  [
    ["Quelle fonction associe à chaque réel son carré ?", "La fonction x ↦ x²", ["La fonction x ↦ 2x", "La fonction x ↦ 1/x", "La fonction x ↦ x + 2"], "Le carré de x est x multiplié par lui-même."],
    ["Quel est le rôle principal de l’ADN ?", "Porter l’information génétique", ["Produire directement l’énergie", "Transporter l’oxygène", "Digérer les protéines"], "L’ADN porte l’information héréditaire."],
    ["Quelle loi relie tension, intensité et résistance dans un conducteur ohmique ?", "La loi d’Ohm", ["La loi de Boyle", "La loi de Hooke", "La loi de Snell-Descartes"], "La loi d’Ohm s’écrit U = R × I."],
    ["Quelle est la dérivée de x² ?", "2x", ["x", "x³", "2"], "La dérivée de xⁿ est n xⁿ⁻¹."],
    ["Quel est le pH d’une solution neutre à 25 °C ?", "7", ["0", "1", "14"], "À 25 °C, une solution neutre a un pH égal à 7."]
  ],
  [
    ["Quelle est la limite de 1/n quand n tend vers l’infini ?", "0", ["1", "L’infini", "-1"], "Les termes 1/n se rapprochent de zéro."],
    ["Quelle molécule transporte l’oxygène dans les globules rouges ?", "L’hémoglobine", ["L’insuline", "La kératine", "La pepsine"], "L’hémoglobine fixe et transporte l’oxygène."],
    ["Quelle est la dérivée de sin(x) ?", "cos(x)", ["-cos(x)", "-sin(x)", "tan(x)"], "La dérivée de sin(x) est cos(x)."],
    ["En génétique, que désigne un allèle ?", "Une version d’un gène", ["Un type de cellule", "Une paire de chromosomes", "Un organe"], "Un allèle est une variante d’un même gène."],
    ["Quelle grandeur se conserve dans un système isolé lors d’une transformation ?", "L’énergie totale", ["La température", "La vitesse de chaque objet", "Le volume"], "L’énergie totale d’un système isolé se conserve."]
  ]
];

const VOCABULARY = [
  [
    ["Quel mot rime avec « bateau » ?", "Gâteau", ["Maison", "Soleil", "Lapin"], "« Bateau » et « gâteau » riment."],
    ["Quel mot désigne un tout petit chien ?", "Un chiot", ["Un chaton", "Un veau", "Un poulain"], "Un jeune chien s’appelle un chiot."],
    ["Quel mot complète : « Le soleil est très … » ?", "brillant", ["courir", "table", "doucement"], "« Brillant » décrit le soleil."],
    ["Quel est le pluriel de « un jeu » ?", "Des jeux", ["Des jeus", "Des jeu", "Des joue"], "Le pluriel de jeu s’écrit jeux."],
    ["Quel mot est un fruit ?", "Poire", ["Chaise", "Nuage", "Crayon"], "La poire est un fruit."]
  ],
  [
    ["Quel est un synonyme de « content » ?", "Joyeux", ["Fâché", "Fatigué", "Éloigné"], "« Joyeux » signifie heureux, content."],
    ["Quel est le féminin de « acteur » ?", "Actrice", ["Acteuse", "Acteure", "Acteresse"], "Le féminin usuel d’acteur est actrice."],
    ["Quel mot est un verbe ?", "Chanter", ["Chanson", "Chant", "Chanteur"], "« Chanter » exprime une action."],
    ["Quel est le contraire de « toujours » ?", "Jamais", ["Souvent", "Encore", "Parfois"], "« Jamais » s’oppose à « toujours »."],
    ["Dans « une grande maison », quel mot est l’adjectif ?", "Grande", ["Une", "Maison", "Dans"], "« Grande » précise le nom maison."]
  ],
  [
    ["Quel est un synonyme de « rapide » ?", "Véloce", ["Lent", "Fragile", "Lointain"], "« Véloce » signifie rapide."],
    ["Que signifie « observer » ?", "Regarder attentivement", ["Courir très vite", "Parler doucement", "Oublier quelque chose"], "Observer, c’est regarder avec attention."],
    ["Quel mot appartient à la même famille que « terre » ?", "Terrien", ["Terrain vague", "Terminer", "Terreur"], "« Terrien » est construit sur le radical terre."],
    ["Quel est le contraire de « augmenter » ?", "Diminuer", ["Additionner", "Grandir", "Améliorer"], "Diminuer signifie rendre moins grand."],
    ["Quel mot est un adverbe dans « Elle répond calmement » ?", "Calmement", ["Elle", "Répond", "Calme"], "« Calmement » précise la manière de répondre."]
  ],
  [
    ["Que signifie « éphémère » ?", "Qui ne dure pas longtemps", ["Qui est très ancien", "Qui est invisible", "Qui est immense"], "Éphémère signifie de courte durée."],
    ["Quel est le contraire de « implicite » ?", "Explicite", ["Complexe", "Secret", "Approximatif"], "Explicite est exprimé clairement."],
    ["Quel mot est un connecteur de cause ?", "Puisque", ["Cependant", "Ensuite", "Enfin"], "« Puisque » introduit une cause."],
    ["Que signifie « nuancer » une opinion ?", "En préciser les différents aspects", ["La répéter plus fort", "La supprimer", "La traduire"], "Nuancer, c’est apporter des distinctions."],
    ["Quel est un synonyme de « persévérer » ?", "Continuer malgré les difficultés", ["Abandonner rapidement", "Changer de sujet", "Se précipiter"], "Persévérer signifie poursuivre son effort."]
  ],
  [
    ["Que signifie « corroborer » une hypothèse ?", "La confirmer par des éléments", ["La contredire sans preuve", "La rendre plus simple", "L’ignorer"], "Corroborer, c’est apporter des éléments qui confirment."],
    ["Quel mot désigne une contradiction apparente ?", "Paradoxe", ["Métaphore", "Anaphore", "Hyperbole"], "Un paradoxe semble contradictoire mais invite à réfléchir."],
    ["Quel est le contraire de « inhérent » ?", "Extérieur", ["Indissociable", "Intrinsèque", "Naturel"], "Inhérent signifie lié à la nature même; extérieur s’y oppose."],
    ["Que signifie « concis » ?", "Exprimé en peu de mots", ["Très compliqué", "Sans ponctuation", "Répété plusieurs fois"], "Un texte concis va à l’essentiel."],
    ["Qu’est-ce qu’une prémisse dans un raisonnement ?", "Une proposition de départ", ["La conclusion finale", "Un exemple décoratif", "Une objection"], "Les prémisses servent de base au raisonnement."]
  ],
  [
    ["Que signifie « conjecture » ?", "Hypothèse que l’on cherche à démontrer", ["Résultat déjà vérifié", "Erreur de calcul", "Mesure exacte"], "Une conjecture est une proposition non encore démontrée."],
    ["Quel mot désigne un raisonnement qui semble valide mais ne l’est pas ?", "Sophisme", ["Axiome", "Théorème", "Corollaire"], "Un sophisme est un raisonnement trompeur."],
    ["Que signifie « ambivalent » ?", "Qui présente deux aspects opposés", ["Qui est parfaitement certain", "Qui est sans importance", "Qui n’a qu’une seule cause"], "Ambivalent qualifie des sentiments ou aspects contradictoires."],
    ["Quel est le sens de « parcimonieux » ?", "Qui utilise avec économie", ["Qui parle beaucoup", "Qui varie sans cesse", "Qui est irréversible"], "Parcimonieux signifie économe ou modéré."],
    ["Qu’est-ce qu’une conséquence « a fortiori » ?", "Une conclusion encore plus évidente", ["Une conclusion sans lien", "Une cause première", "Une opinion réfutée"], "A fortiori indique qu’un raisonnement vaut encore davantage dans un cas."]
  ],
  [
    ["Que signifie « fallacieux » ?", "Qui paraît juste mais induit en erreur", ["Qui est démontré avec certitude", "Qui est sans conséquence", "Qui est formulé en vers"], "Un argument fallacieux est trompeur malgré son apparence convaincante."],
    ["Quel terme désigne une explication fondée sur une ressemblance ?", "Une analogie", ["Une réfutation", "Une tautologie", "Un postulat"], "L’analogie éclaire une idée par comparaison."],
    ["Que signifie « inexorable » ?", "Qu’on ne peut empêcher ou fléchir", ["Qui change souvent d’avis", "Qui manque de précision", "Qui se comprend immédiatement"], "Inexorable qualifie ce qui ne peut être arrêté."],
    ["Quel mot désigne une affirmation qui se contredit elle-même ?", "Une antinomie", ["Une métonymie", "Une litote", "Une induction"], "Une antinomie est une contradiction entre deux principes ou propositions."],
    ["Que signifie « corroborer » dans un argumentaire ?", "Étayer par des éléments concordants", ["Remplacer par une hypothèse", "Écarter sans examen", "Résumer en une phrase"], "Corroborer consiste à soutenir une affirmation avec des preuves concordantes."]
  ]
];

const RIDDLES = [
  [
    ["J’ai des aiguilles mais je ne pique pas. Qui suis-je ?", "Une horloge", ["Un hérisson", "Un sapin", "Un cactus"], "Les aiguilles d’une horloge indiquent l’heure."],
    ["Plus on m’enlève, plus je grandis. Que suis-je ?", "Un trou", ["Une pile", "Une ombre", "Un ballon"], "En retirant de la terre, le trou devient plus grand."],
    ["Je suis plein de trous mais je retiens l’eau. Qui suis-je ?", "Une éponge", ["Une passoire", "Un filet", "Un panier"], "Une éponge absorbe l’eau malgré ses pores."],
    ["Je monte et je descends sans bouger. Qui suis-je ?", "Un escalier", ["Un ascenseur", "Une balançoire", "Un oiseau"], "Un escalier monte et descend entre les étages."],
    ["J’ai des dents mais je ne mange pas. Qui suis-je ?", "Un peigne", ["Un lion", "Un requin", "Un crocodile"], "Les dents d’un peigne démêlent les cheveux."]
  ],
  [
    ["Deux pères et deux fils pêchent trois poissons, chacun en prend un. Comment est-ce possible ?", "Ils sont trois : grand-père, père et fils", ["Un poisson s’est multiplié", "Un homme n’a rien attrapé", "Ils étaient quatre"], "Le père est à la fois fils et père."],
    ["Quel mois compte 28 jours ?", "Tous les mois", ["Février seulement", "Une semaine", "Un trimestre"], "Chaque mois compte au moins 28 jours."],
    ["Tu dépasses la personne en deuxième position dans une course. À quelle place es-tu ?", "Deuxième", ["Première", "Troisième", "Dernière"], "Tu prends la place de la personne dépassée."],
    ["Un coq pond un œuf au sommet d’un toit. De quel côté tombe-t-il ?", "Aucun, un coq ne pond pas", ["À gauche", "À droite", "Du côté le plus bas"], "Les coqs sont des mâles et ne pondent pas."],
    ["Qu’est-ce qui a des villes sans maisons et des rivières sans eau ?", "Une carte", ["Un rêve", "Un livre de cuisine", "Un calendrier"], "Une carte représente villes et rivières."]
  ],
  [
    ["Un nombre à deux chiffres a une somme de chiffres égale à 9. Son chiffre des dizaines est 3. Quel est-il ?", "36", ["27", "45", "63"], "9 − 3 = 6 : le nombre est 36."],
    ["Une bouteille et son bouchon coûtent 1,10 €. La bouteille coûte 1 € de plus. Prix du bouchon ?", "0,05 €", ["0,10 €", "0,15 €", "0,20 €"], "0,05 € + 1,05 € = 1,10 €."],
    ["Un escargot grimpe 3 m le jour et glisse 2 m la nuit. En combien de jours atteint-il 5 m ?", "3 jours", ["5 jours", "4 jours", "7 jours"], "Après deux nuits il est à 2 m; le troisième jour il atteint 5 m."],
    ["Dans une pièce carrée, il y a un chat dans chaque coin. Chaque chat voit trois chats. Combien y a-t-il de chats ?", "4", ["8", "12", "16"], "Les quatre chats sont chacun dans un coin."],
    ["Une famille a cinq filles, chacune a un frère. Combien d’enfants au minimum ?", "6", ["10", "5", "11"], "Les cinq filles partagent le même frère."]
  ],
  [
    ["Un père a 4 fois l’âge de son fils. Dans 20 ans, il aura 2 fois son âge. Quel âge a le fils ?", "10 ans", ["5 ans", "15 ans", "20 ans"], "Si le fils a x ans, 4x + 20 = 2(x + 20), donc x = 10."],
    ["Trois interrupteurs sont dehors, une ampoule est dedans. Une seule entrée est autorisée. Comment identifier le bon interrupteur ?", "Allumer un moment, l’éteindre puis toucher l’ampoule", ["Les actionner tous ensemble", "Regarder sous la porte", "C’est impossible"], "L’ampoule chaude correspond à l’interrupteur allumé puis éteint."],
    ["Un nénuphar double de surface chaque jour et couvre l’étang au 20e jour. Quand couvrait-il la moitié ?", "Au 19e jour", ["Au 10e jour", "Au 18e jour", "Au 20e jour"], "En doublant le lendemain, la moitié devient la totalité."],
    ["Tu as 8 boules identiques sauf une plus lourde. Combien de pesées minimum avec une balance à plateaux ?", "2", ["1", "3", "4"], "Pèse 3 contre 3 puis départage le groupe suspect en une pesée."],
    ["Un escargot est au fond d’un puits de 10 m, monte 3 m le jour et glisse 2 m la nuit. Quand sort-il ?", "Le 8e jour", ["Le 10e jour", "Le 9e jour", "Le 7e jour"], "Après 7 nuits, il est à 7 m; il sort au 8e jour avant de glisser."]
  ],
  [
    ["Trois boîtes portent les étiquettes « pommes », « poires », « mélange », toutes fausses. Quel est le minimum de fruits à tirer pour tout corriger ?", "Un", ["Deux", "Trois", "Aucun"], "Tirer dans la boîte étiquetée mélange révèle son contenu, puis les deux autres."],
    ["Un voyageur doit traverser avec un loup, une chèvre et un chou. Le bateau ne porte que lui et un seul objet. Que fait-il d’abord ?", "Il emmène la chèvre", ["Il emmène le loup", "Il emmène le chou", "Il traverse seul deux fois"], "La chèvre ne peut rester seule avec le loup ni le chou."],
    ["Une horloge sonne 6 coups en 5 secondes. Combien de temps pour 12 coups au même rythme ?", "11 secondes", ["10 secondes", "12 secondes", "15 secondes"], "Il y a 5 intervalles pour 6 coups; 11 intervalles durent 11 secondes."],
    ["Un nombre est multiplié par 2, augmenté de 6, puis divisé par 2 : on obtient 9. Quel était le nombre ?", "6", ["3", "9", "12"], "2x + 6 = 18, donc x = 6."],
    ["Dans une course, tu dépasses le dernier concurrent. Quelle place occupais-tu avant ?", "C’est impossible", ["Dernière", "Avant-dernière", "Première"], "On ne peut pas dépasser le dernier s’il est derrière personne."]
  ],
  [
    ["Deux dés équilibrés sont lancés. Quelle somme a le plus de chances d’apparaître ?", "7", ["2", "12", "11"], "Six combinaisons donnent 7, davantage que toute autre somme."],
    ["Une suite commence par 1, 1, 2, 3, 5. Quel est le terme suivant ?", "8", ["7", "9", "10"], "Chaque terme est la somme des deux précédents."],
    ["Dans une famille, chaque enfant a autant de frères que de sœurs; chaque fille a deux fois plus de frères que de sœurs. Combien d’enfants ?", "7 : 4 garçons et 3 filles", ["6 : 3 garçons et 3 filles", "8 : 4 garçons et 4 filles", "5 : 3 garçons et 2 filles"], "Pour un garçon, il y a 3 frères et 3 sœurs; pour une fille, 4 frères et 2 sœurs."],
    ["Une feuille est pliée en deux à chaque fois. Combien d’épaisseurs après 10 pliages ?", "1 024", ["20", "512", "100"], "Chaque pli double le nombre d’épaisseurs : 2¹⁰ = 1 024."],
    ["Un code à 3 chiffres utilise 1, 2 et 3 une fois chacun. Combien de codes différents ?", "6", ["3", "9", "27"], "Il y a 3! permutations, soit 6."]
  ],
  [
    ["Un prisonnier doit choisir une porte sur deux, gardée par deux gardiens : un ment toujours, l’autre dit toujours vrai. Quelle question garantit la bonne porte ?", "Demander à l’un quelle porte l’autre indiquerait, puis choisir l’opposée", ["Demander qui ment", "Choisir toujours la porte de gauche", "Demander si la porte est bonne"], "Les deux gardiens désignent la mauvaise porte avec cette question."],
    ["Avec 9 pièces et une plus légère, combien de pesées minimum faut-il pour la trouver ?", "2", ["1", "3", "4"], "Divise en trois groupes de trois et utilise une pesée par étape."],
    ["Un train électrique roule vers le nord. Dans quel sens va la fumée ?", "Il ne produit pas de fumée", ["Au nord", "Au sud", "À l’est"], "Un train électrique n’émet pas de fumée de combustion."],
    ["Cinq machines fabriquent cinq objets en cinq minutes. Combien de temps à 100 machines pour 100 objets ?", "5 minutes", ["100 minutes", "20 minutes", "1 minute"], "Chaque machine fabrique un objet en cinq minutes."],
    ["Une mère a 30 ans de plus que sa fille. Dans 5 ans, elle aura 3 fois son âge. Quel âge a la fille ?", "10 ans", ["5 ans", "15 ans", "20 ans"], "x + 30 + 5 = 3(x + 5), donc x = 10."]
  ]
];

const LEVEL_INDEX = { facile: 0, moyen: 1, difficile: 2 };
const CATEGORY_NAMES = {
  calcul: "Calcul mental",
  logique: "Logique",
  culture: "Culture générale",
  vocabulaire: "Vocabulaire",
  observation: "Observation",
  memoire: "Mémoire",
  raisonnement: "Raisonnement"
};

function seededShuffle(items, seed) {
  const result = [...items];
  let value = seed >>> 0;
  for (let i = result.length - 1; i > 0; i--) {
    value = (value * 1664525 + 1013904223) >>> 0;
    const j = value % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeQuestion(text, answer, wrongAnswers, explanation, category, seed) {
  const options = seededShuffle([answer, ...wrongAnswers], seed);
  return {
    text,
    options,
    answer: options.indexOf(answer),
    explanation,
    category,
    categoryLabel: CATEGORY_NAMES[category]
  };
}

function getKnowledge(classInfo, index, level) {
  const pool = KNOWLEDGE[classInfo.band];
  const item = pool[(index + Math.floor(index / 10) + level * 2 + classInfo.grade) % pool.length];
  return makeQuestion(...item, "culture", classInfo.band * 1000 + level * 100 + index);
}

function getVocabulary(classInfo, index, level) {
  const pool = VOCABULARY[classInfo.band];
  const item = pool[(index + Math.floor(index / 10) + level + classInfo.grade * 2) % pool.length];
  return makeQuestion(...item, "vocabulaire", classInfo.band * 2000 + level * 100 + index);
}

function getRiddle(classInfo, index, level) {
  const pool = RIDDLES[classInfo.band];
  const ordinal = index % 10 === 4 ? Math.floor(index / 10) * 2 : Math.floor(index / 10) * 2 + 1;
  const item = pool[(ordinal + level + classInfo.grade) % pool.length];
  return makeQuestion(...item, "logique", classInfo.band * 3000 + level * 100 + index);
}

function getArithmetic(classInfo, index, level) {
  const challenge = classInfo.band * 2 + level;
  const ordinal = Math.floor(index / 5);
  const a = 3 + ((ordinal * (1 + classInfo.band) + level * 2 + classInfo.grade) % (8 + challenge * 3));
  const b = 2 + ((ordinal * (2 + level) + classInfo.grade * 3) % (7 + challenge * 2));
  let text;
  let answer;
  let explanation;
  if (challenge < 2) {
    answer = a + b;
    text = `Combien font ${a} + ${b} ?`;
    explanation = `${a} + ${b} = ${answer}.`;
  } else if (challenge < 5) {
    answer = a * b;
    text = `Calcule mentalement : ${a} × ${b}.`;
    explanation = `${a} × ${b} = ${answer}.`;
  } else if (challenge < 8) {
    const factor = 2 + (index % 5);
    answer = factor * b;
    text = `Un paquet contient ${b} objets. Combien y en a-t-il dans ${factor} paquets ?`;
    explanation = `${factor} × ${b} = ${answer} objets.`;
  } else if (challenge < 11) {
    answer = 20 + ordinal * 3 + classInfo.grade;
    const whole = answer * 2;
    text = `La moitié de ${whole}, c’est combien ?`;
    explanation = `La moitié de ${whole} est ${answer}.`;
  } else {
    answer = a;
    text = `Une quantité x vérifie 2x + ${b} = ${2 * a + b}. Quelle est x ?`;
    explanation = `On retire ${b}, puis on divise par 2 : x = ${answer}.`;
  }
  const wrongs = [answer + 1, Math.max(0, answer - 2), answer + 3].map(String);
  return makeQuestion(text, String(answer), wrongs, explanation, "calcul", classInfo.band * 4000 + level * 100 + index);
}

function getSequence(classInfo, index, level) {
  const challenge = classInfo.band * 2 + level;
  const start = 1 + ((index * 3 + Math.floor(index / 10) * 7 + classInfo.grade * 5) % 12);
  const step = 1 + ((index + level + classInfo.grade) % (challenge < 3 ? 4 : 9));
  let terms;
  let answer;
  if (challenge < 3) {
    terms = [start, start + step, start + step * 2, start + step * 3];
    answer = start + step * 4;
  } else if (challenge < 7) {
    const ratio = 2 + (index % 2);
    terms = [start, start * ratio, start * ratio ** 2, start * ratio ** 3];
    answer = start * ratio ** 4;
  } else {
    const diff = 1 + (index % 4);
    terms = [start, start + diff, start + diff * 3, start + diff * 6];
    answer = start + diff * 10;
  }
  return makeQuestion(
    `Quel nombre complète cette suite : ${terms.join(", ")}, … ?`,
    String(answer),
    [String(answer + step), String(Math.max(0, answer - 1)), String(answer * 2)],
    `On ajoute ${terms[1] - terms[0]}, puis ${terms[2] - terms[1]}, puis ${terms[3] - terms[2]}. Le prochain nombre est ${answer}.`,
    "logique",
    classInfo.band * 5000 + level * 100 + index
  );
}

function getObservation(classInfo, index, level) {
  const words = classInfo.band < 3
    ? ["BANANE", "PAPILLON", "CHOCOLAT", "TOMATE", "ANANAS", "ELEPHANT", "CARAMEL"]
    : ["ALGORITHME", "SYMETRIE", "EQUATION", "PHOTOSYNTHESE", "GEOMETRIE", "PROBABILITE", "ASTRONOMIE"];
  const word = words[(index + level + classInfo.grade) % words.length];
  const letter = word[(index * 2 + level) % word.length];
  const count = [...word].filter((character) => character === letter).length;
  const choices = [String(count), String(count + 1), String(Math.max(0, count - 1)), String(count + 2)];
  return makeQuestion(
    `Observe le mot « ${word} » : combien de fois la lettre « ${letter} » apparaît-elle ?`,
    String(count),
    choices.filter((choice, i) => choice !== String(count) && choices.indexOf(choice) === i).slice(0, 3).length === 3
      ? choices.filter((choice) => choice !== String(count)).slice(0, 3)
      : [String(count + 1), String(count + 2), String(count + 3)],
    `La lettre « ${letter} » apparaît ${count} fois dans « ${word} ».`,
    "observation",
    classInfo.band * 6000 + level * 100 + index
  );
}

function getMemory(classInfo, index, level) {
  const start = 2 + ((index * 4 + Math.floor(index / 10) * 3 + classInfo.grade * 3 + level) % 13);
  const increment = 2 + ((index + Math.floor(index / 10) + classInfo.grade) % 5);
  const sequence = [start, start + increment, start + increment * 2];
  const answer = start + increment * 3;
  const distractors = [answer + increment, answer - 1, answer + increment + 2].map(String);
  return makeQuestion(
    `Mémorise cette petite suite : ${sequence.join(" — ")}. Quel nombre vient ensuite ?`,
    String(answer),
    distractors,
    `La suite augmente de ${increment} à chaque étape : le prochain nombre est ${answer}.`,
    "memoire",
    classInfo.band * 7000 + level * 100 + index
  );
}

function getWordProblem(classInfo, index, level) {
  const challenge = classInfo.band * 2 + level;
  const unit = classInfo.band < 2 ? "autocollants" : classInfo.band < 4 ? "pages" : "points";
  const initial = 3 + classInfo.band * 4 + (classInfo.grade % 3) * 2 + ((index * 3 + classInfo.grade) % (8 + classInfo.band * 2));
  const change = 2 + ((index * 5 + level * 3) % 12);
  const multiplier = 2 + (index % 4);
  let text;
  let answer;
  let explanation;
  if (challenge < 3) {
    answer = initial + change;
    text = `Lina a ${initial} ${unit} et en reçoit ${change}. Combien en a-t-elle maintenant ?`;
    explanation = `${initial} + ${change} = ${answer} ${unit}.`;
  } else if (challenge < 7) {
    answer = initial * multiplier;
    text = `Une équipe gagne ${initial} ${unit} par manche. Combien après ${multiplier} manches ?`;
    explanation = `${initial} × ${multiplier} = ${answer} ${unit}.`;
  } else if (challenge < 10) {
    answer = initial - change;
    text = `Il y a ${initial} ${unit}. On en utilise ${change}. Combien en reste-t-il ?`;
    explanation = `${initial} − ${change} = ${answer} ${unit}.`;
  } else {
    const total = initial * multiplier;
    answer = initial;
    text = `${total} ${unit} sont répartis également entre ${multiplier} groupes. Combien chaque groupe reçoit-il ?`;
    explanation = `${total} ÷ ${multiplier} = ${answer} ${unit} par groupe.`;
  }
  return makeQuestion(
    text,
    String(answer),
    [String(answer + 2), String(Math.max(0, answer - 3)), String(answer + 5)],
    explanation,
    "raisonnement",
    classInfo.band * 8000 + level * 100 + index
  );
}

function createQuestion(classInfo, level, index) {
  switch (index % 10) {
    case 0:
    case 5: return getArithmetic(classInfo, index, level);
    case 1:
    case 6: return index % 20 === 6 ? getRiddle(classInfo, index, level) : getSequence(classInfo, index, level);
    case 2: return getKnowledge(classInfo, index, level);
    case 3: return getVocabulary(classInfo, index, level);
    case 4: return getRiddle(classInfo, index, level);
    case 7: return getObservation(classInfo, index, level);
    case 8: return getMemory(classInfo, index, level);
    default: return getWordProblem(classInfo, index, level);
  }
}

export function getQuestionBank(classInfo, difficultyId) {
  const level = LEVEL_INDEX[difficultyId];
  return Array.from({ length: 25 }, (_, index) => createQuestion(classInfo, level, index));
}

export function getCategoryName(category) {
  return CATEGORY_NAMES[category] || "Réflexion";
}
