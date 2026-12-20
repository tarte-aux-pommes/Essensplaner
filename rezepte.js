// rezepte.js: das Programm für die Rezepte-Seite.
// Die Rezepte, Zutaten und das Speichern stehen in daten.js.

// ---------------------------------------------------------------
// 1. ALLE REZEPTE ANZEIGEN
// ---------------------------------------------------------------
function zeigeRezepte() {
  const kasten = document.getElementById("rezept-liste");
  kasten.innerHTML = "";

  const liste = alleRezepte();
  document.getElementById("anzahl").textContent = liste.length + " Rezepte";

  for (const rezept of liste) {
    const karte = document.createElement("div");
    karte.className = "rezept";

    // Überschrift mit dem Namen
    const titel = document.createElement("h2");
    titel.textContent = rezept.name;
    karte.appendChild(titel);

    // Zutaten: Möglichkeiten mit "oder" verbinden, Zutaten mit Komma
    const zutatenText = rezept.zutaten.map((m) => m.join(" oder ")).join(", ");
    const absatz = document.createElement("p");
    absatz.textContent = "Zutaten: " + zutatenText;
    if (rezept.notiz) absatz.textContent += " · " + rezept.notiz;
    if (rezept.kosten) absatz.textContent += " · " + rezept.kosten;
    karte.appendChild(absatz);

    // Knopf zum Löschen
    const loeschen = document.createElement("button");
    loeschen.className = "rezept-loeschen";
    loeschen.textContent = "Löschen";
    loeschen.addEventListener("click", () => loescheRezept(rezept));
    karte.appendChild(loeschen);

    kasten.appendChild(karte);
  }
}

// ---------------------------------------------------------------
// 2. EIN REZEPT LÖSCHEN
// ---------------------------------------------------------------
function loescheRezept(rezept) {
  // confirm zeigt eine Frage mit "Abbrechen" und "OK".
  if (!confirm("„" + rezept.name + "“ wirklich löschen?")) return;

  if (eigeneRezepte.includes(rezept)) {
    // Eigenes Rezept: ganz aus der Liste entfernen
    eigeneRezepte = eigeneRezepte.filter((r) => r !== rezept);
    speichereListe(eigeneRezepteSpeicher, eigeneRezepte);
  } else {
    // Festes Rezept aus daten.js: nur den Namen als "gelöscht" merken
    geloeschteRezepte.push(rezept.name);
    speichereListe(geloeschteRezepteSpeicher, geloeschteRezepte);
  }
  zeigeRezepte();
}

// ---------------------------------------------------------------
// 3. NEUES REZEPT: ZUTATEN SAMMELN
// ---------------------------------------------------------------

// Vorschläge fürs Zutatenfeld: alle bekannten Zutaten
const vorschlaege = document.getElementById("zutaten-vorschlaege");
for (const zutat of alleZutaten()) {
  const option = document.createElement("option");
  option.value = zutat.name;
  vorschlaege.appendChild(option);
}

// Die Zutaten des neuen Rezepts, solange du es eingibst.
// Wie bei den festen Rezepten ist jede Zutat eine Liste von Möglichkeiten.
let neueZutaten = [];

// Findet eine Zutat, egal wie gross oder klein geschrieben.
// Gibt den richtig geschriebenen Namen zurück, oder undefined, wenn es sie nicht gibt.
function findeZutat(text) {
  const gefunden = alleZutaten().find((z) => z.name.toLowerCase() === text.toLowerCase());
  return gefunden ? gefunden.name : undefined;
}

function zeigeGewaehlte() {
  const ul = document.getElementById("gewaehlte-zutaten");
  ul.innerHTML = "";
  for (const moeglichkeiten of neueZutaten) {
    const li = document.createElement("li");
    li.textContent = moeglichkeiten.join(" oder ") + " ";
    const weg = document.createElement("button");
    weg.type = "button";
    weg.className = "loeschen";
    weg.textContent = "✕";
    weg.addEventListener("click", () => {
      neueZutaten = neueZutaten.filter((m) => m !== moeglichkeiten);
      zeigeGewaehlte();
    });
    li.appendChild(weg);
    ul.appendChild(li);
  }
}

function zutatDazu() {
  const feld = document.getElementById("zutat-eingabe");
  // "Lachs oder Lachs TK" wird an " oder " zerlegt: ["Lachs", "Lachs TK"]
  const teile = feld.value.split(" oder ").map((t) => t.trim()).filter((t) => t !== "");
  if (teile.length === 0) return;

  const moeglichkeiten = [];
  for (const teil of teile) {
    const name = findeZutat(teil);
    if (name === undefined) {
      alert("„" + teil + "“ kenne ich noch nicht. Lege die Zutat zuerst unter Vorräte an.");
      return;
    }
    moeglichkeiten.push(name);
  }

  neueZutaten.push(moeglichkeiten);
  feld.value = "";
  zeigeGewaehlte();
}

document.getElementById("zutat-dazu").addEventListener("click", zutatDazu);

// Enter im Zutatenfeld soll die Zutat dazunehmen, nicht das ganze Rezept speichern.
document.getElementById("zutat-eingabe").addEventListener("keydown", (ereignis) => {
  if (ereignis.key === "Enter") {
    ereignis.preventDefault();
    zutatDazu();
  }
});

// ---------------------------------------------------------------
// 4. NEUES REZEPT SPEICHERN
// ---------------------------------------------------------------
document.getElementById("rezept-formular").addEventListener("submit", (ereignis) => {
  ereignis.preventDefault();

  const name = document.getElementById("rezept-name").value.trim();
  const notiz = document.getElementById("rezept-notiz").value.trim();

  // Prüfen, ob alles da ist
  const alleNamen = [...rezepte, ...eigeneRezepte].map((r) => r.name.toLowerCase());
  if (name === "") {
    alert("Bitte gib dem Rezept einen Namen.");
    return;
  }
  if (alleNamen.includes(name.toLowerCase())) {
    alert("Ein Rezept mit dem Namen „" + name + "“ gibt es schon (vielleicht gelöscht).");
    return;
  }
  if (neueZutaten.length === 0) {
    alert("Bitte füge mindestens eine Zutat hinzu.");
    return;
  }

  const neuesRezept = { name: name, zutaten: neueZutaten };
  if (notiz !== "") neuesRezept.notiz = notiz;

  eigeneRezepte.push(neuesRezept);
  speichereListe(eigeneRezepteSpeicher, eigeneRezepte);

  // Formular leeren und zuklappen
  ereignis.target.reset();
  neueZutaten = [];
  zeigeGewaehlte();
  document.getElementById("neu-bereich").open = false;
  zeigeRezepte();
});

// Beim Öffnen der Seite alle Rezepte zeigen
zeigeRezepte();
