const CLE = "memoire2046";
const total = SALLES.reduce((n, s) => n + s.oeuvres.length, 0);
let restaurees = charger();

function charger() {
  try { return new Set(JSON.parse(localStorage.getItem(CLE)) || []); }
  catch { return new Set(); }
}
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify([...restaurees])); }
  catch { /* stockage indisponible : on continue sans sauvegarder */ }
}

// Crée un élément HTML avec son texte et le place dans son parent
function creer(balise, parent, texte = "", classe = "") {
  const el = document.createElement(balise);
  el.textContent = texte;
  if (classe) el.className = classe;
  parent.appendChild(el);
  return el;
}

function creerCarte(o, parent) {
  const carte = creer("article", parent, "", "carte");
  creer("h3", carte, `${o.titre} (${o.annee})`).tabIndex = -1;
  const texte = creer("p", carte, o.texte, "texte");

  const quiz = creer("div", carte, "", "quiz");
  creer("p", quiz, o.question);
  const retour = document.createElement("p");
  retour.setAttribute("role", "status");
  o.choix.forEach((choix, i) => {
    const bouton = creer("button", quiz, choix);
    bouton.type = "button";
    bouton.onclick = () => {
      if (i !== o.bonne) { retour.textContent = "Ce souvenir résiste, essayez encore."; return; }
      restaurees.add(o.id);
      sauver();
      majCarte();
      majProgression();
      carte.querySelector("h3").focus();
    };
  });
  quiz.appendChild(retour);

  const ecouter = creer("button", carte, "Écouter", "ecouter");
  ecouter.type = "button";
  ecouter.onclick = () => {
    speechSynthesis.cancel();
    const voix = new SpeechSynthesisUtterance(o.texte);
    voix.lang = "fr-FR";
    speechSynthesis.speak(voix);
  };

  function majCarte() {
    const ok = restaurees.has(o.id);
    carte.classList.toggle("restauree", ok);
    texte.setAttribute("aria-hidden", String(!ok)); // caché aussi aux lecteurs d'écran
  }
  majCarte();
}

function majProgression() {
  const barre = document.getElementById("progression");
  barre.max = total;
  barre.value = restaurees.size;
  document.getElementById("compteur").textContent = `${restaurees.size} / ${total}`;
  document.getElementById("certificat").hidden = restaurees.size < total;
}

function afficher() {
  const musee = document.getElementById("musee");
  musee.textContent = "";
  SALLES.forEach(salle => {
    creer("h2", musee, salle.nom);
    const grille = creer("div", musee, "", "salle");
    salle.oeuvres.forEach(o => creerCarte(o, grille));
  });
  majProgression();
}

document.getElementById("tout").onclick = () => {
  SALLES.forEach(s => s.oeuvres.forEach(o => restaurees.add(o.id)));
  sauver(); afficher();
};
document.getElementById("reset").onclick = () => {
  restaurees.clear(); sauver(); afficher();
};

afficher();
