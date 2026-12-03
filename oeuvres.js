// Pour ajouter une œuvre : copier un bloc et changer le contenu.
// "bonne" = position de la bonne réponse (0 = la première).
// "id" doit être unique.
const SALLES = [
  { nom: "Aile 1 : 2006-2026 (réel)", oeuvres: [
    { id: "higgs", titre: "Le boson de Higgs", annee: 2012,
      texte: "Au CERN, des milliers de scientifiques confirment l'existence d'une particule prédite près de 50 ans plus tôt.",
      question: "Où a-t-il été observé ?", choix: ["Au CERN", "Sur la Lune"], bonne: 0 },
    { id: "ondes", titre: "Les ondes gravitationnelles", annee: 2015,
      texte: "Les détecteurs LIGO captent les vibrations de l'espace-temps produites par la fusion de deux trous noirs.",
      question: "Qu'est-ce qui les a produites ?", choix: ["Un orage", "Deux trous noirs"], bonne: 1 },
    { id: "jwst", titre: "Le télescope James Webb", annee: 2021,
      texte: "Un télescope spatial qui observe dans l'infrarouge certaines des galaxies les plus lointaines.",
      question: "Dans quel domaine observe-t-il surtout ?", choix: ["L'infrarouge", "Les rayons X"], bonne: 0 }
  ]},
  { nom: "Aile 2 : 2027-2046 (imaginé, fiction)", oeuvres: [
    { id: "eau", titre: "Le réseau d'eau autoréparant", annee: 2033,
      texte: "Des canalisations qui colmatent elles-mêmes leurs fuites.",
      question: "Que réparent-elles ?", choix: ["Leurs fuites", "Les routes"], bonne: 0 },
    { id: "animaux", titre: "Le traducteur du vivant", annee: 2041,
      texte: "Un appareil qui interprète les signaux d'alerte des animaux pour mieux protéger leurs milieux.",
      question: "Qu'interprète-t-il ?", choix: ["Les rêves", "Les signaux des animaux"], bonne: 1 }
  ]}
];
