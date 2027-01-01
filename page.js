// The map: every road of the valley, and one stage at a time on top.
const SVG = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const mille = n => String(n).replace(/\B(?=(\d{3})+$)/g, "’");

function trait(d, classe, largeur) {
  const p = document.createElementNS(SVG, "path");
  p.setAttribute("d", d);
  p.setAttribute("class", classe);
  if (largeur) p.setAttribute("stroke-width", largeur);
  $("routes").append(p);
}
for (const [d, rang] of ROUTES) if (rang) trait(d, "route-bord", rang === 2 ? 15 : 11);
for (const [d, rang] of ROUTES) rang ? trait(d, rang === 2 ? "route large" : "route", rang === 2 ? 9 : 6) : trait(d, "piste");

const boutons = SPECIALES.map((s, i) => {
  const b = document.createElement("button");
  b.type = "button";
  const nom = document.createElement("span"), long = document.createElement("span");
  nom.textContent = s.nom;
  long.textContent = mille(s.m) + " m";
  b.append(nom, long);
  b.addEventListener("click", () => montrer(i));
  $("liste").append(b);
  return b;
});

const calme = matchMedia("(prefers-reduced-motion: reduce)");
function montrer(i) {
  const s = SPECIALES[i];
  boutons.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  $("fond").setAttribute("d", s.trace);
  $("trace").setAttribute("d", s.trace);
  const [x, y] = s.trace.slice(1).split("L")[0].split(" ");
  $("depart").setAttribute("cx", x);
  $("depart").setAttribute("cy", y);
  const long = $("trace").getTotalLength();
  if (!calme.matches) $("trace").animate([{ strokeDasharray: `0 ${long}` }, { strokeDasharray: `${long} 0` }], { duration: 900, easing: "ease-out" });
  $("nom").textContent = s.nom;
  const temps = `${Math.floor(s.ref / 60)} min ${String(Math.floor(s.ref % 60)).padStart(2, "0")}`;
  $("fiche").textContent = `${mille(s.m)} m sur ${s.sol}, ${s.notes} notes de copilote. Temps de référence : ${temps}.`;
  const haut = Math.max(...s.h), n = s.h.length - 1;
  // the same metres for every stage, so that the slopes can be compared
  $("profil").firstElementChild.setAttribute("d", "M0 130L" + s.h.map((h, k) => `${(k / n * 600).toFixed(1)} ${(126 - h).toFixed(1)}`).join("L") + "L600 130Z");
  $("echelle").textContent = `Du départ à l’arrivée : ${Math.abs(s.haut)} m ${s.haut > 0 ? "plus haut" : "plus bas"}` + (haut - Math.abs(s.haut) > 8 ? `, avec un sommet entre les deux.` : ".");
}
montrer(3);

// The radio: one voice at a time.
let son = null, bouton = null;
function silence() {
  if (son) son.pause();
  if (bouton) { bouton.textContent = "Écouter"; bouton.setAttribute("aria-pressed", "false"); }
  son = bouton = null;
}
for (const b of document.querySelectorAll("#radio button")) {
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => {
    const deja = b === bouton;
    silence();
    if (deja) return;
    son = new Audio(`son/${b.dataset.son}.mp3`);
    bouton = b;
    b.textContent = "Arrêter";
    b.setAttribute("aria-pressed", "true");
    son.addEventListener("ended", silence);
    son.play().catch(silence);
  });
}
