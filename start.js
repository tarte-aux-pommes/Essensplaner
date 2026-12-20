// start.js: das Programm für die Startseite.
// Es läuft bei JEDEM Öffnen der Startseite, also auch, wenn du unten auf
// "Start" tippst. Darum ist das Ergebnis immer auf dem Stand deiner Häkchen.
// Die Rezepte und deine Vorräte kommen aus daten.js.

// ---------------------------------------------------------------
// 1. WAS FEHLT BEI EINEM REZEPT?
// Diese Funktion bekommt ein Rezept und gibt eine Liste der fehlenden Zutaten zurück.
// ---------------------------------------------------------------
function fehlendeZutaten(rezept) {
  const fehlt = [];
  for (const moeglichkeiten of rezept.zutaten) {
    // "some" fragt: Ist mindestens EINE der Möglichkeiten im Vorrat?
    const vorhanden = moeglichkeiten.some((name) => vorrat.includes(name));
    if (!vorhanden) {
      // Das ! heisst "nicht". Fehlt alles, schreiben wir die erste Möglichkeit auf.
      fehlt.push(moeglichkeiten[0]);
    }
  }
  return fehlt;
}

// ---------------------------------------------------------------
// 2. REZEPTE SORTIEREN
// Zwei leere Listen, die wir gleich füllen.
// ---------------------------------------------------------------
const kochbar = [];
const fastKochbar = [];

for (const rezept of alleRezepte()) {
  const fehlt = fehlendeZutaten(rezept);
  if (fehlt.length === 0) {
    kochbar.push(rezept.name);
  } else if (fehlt.length === 1) {
    fastKochbar.push(rezept.name + " (es fehlt: " + fehlt[0] + ")");
  }
}

// ---------------------------------------------------------------
// 3. ANZEIGEN
// Eine Hilfsfunktion: füllt eine nummerierte Liste mit Einträgen,
// oder schreibt "keines", wenn die Liste leer ist.
// ---------------------------------------------------------------
function fuelleListe(id, eintraege) {
  const liste = document.getElementById(id);
  if (eintraege.length === 0) {
    liste.outerHTML = "<p>Im Moment leider keines.</p>";
    return;
  }
  for (const text of eintraege) {
    const punkt = document.createElement("li");
    punkt.textContent = text;
    liste.appendChild(punkt);
  }
}

fuelleListe("kochbar", kochbar);
fuelleListe("fast-kochbar", fastKochbar);

// Falls das iPhone die Seite aus einem Zwischenspeicher zurückholt
// (z. B. mit der Zurück-Geste), lädt sie sich neu, damit sie frisch rechnet.
window.addEventListener("pageshow", (ereignis) => {
  if (ereignis.persisted) location.reload();
});
