// vorraete.js: das Programm für die Vorräte-Seite.
// Zeilen, die mit // beginnen, sind Kommentare. Der Computer überspringt sie.

// ---------------------------------------------------------------
// 1. DIE DATEN
// Eine Liste (in eckigen Klammern [ ]) von Zutaten.
// Jede Zutat ist ein "Objekt" (in geschweiften Klammern { }) mit zwei Angaben:
//   name      = wie die Zutat heisst
//   kategorie = Protein, Sättigungsbeilage, Gemüse oder Sonstiges
// Drin sind deine Vorräte und alle Zutaten aus deinen Rezepten.
// ---------------------------------------------------------------
const zutaten = [
  { name: "Eier", kategorie: "Protein" },
  { name: "Tofu natur", kategorie: "Protein" },
  { name: "Tofu geräuchert", kategorie: "Protein" },
  { name: "Sardinen (Dose)", kategorie: "Protein" },
  { name: "Thon (Dose)", kategorie: "Protein" },
  { name: "Kichererbsen (Dose)", kategorie: "Protein" },
  { name: "Kidneybohnen", kategorie: "Protein" },
  { name: "rote Linsen", kategorie: "Protein" },
  { name: "braune Linsen", kategorie: "Protein" },
  { name: "Spalterbsen", kategorie: "Protein" },
  { name: "Linsenklösse", kategorie: "Protein" },
  { name: "Magerquark", kategorie: "Protein" },
  { name: "Lachs", kategorie: "Protein" },
  { name: "Lachs TK", kategorie: "Protein" },
  { name: "Hähnchenschnitzel", kategorie: "Protein" },
  { name: "Pouletschenkel", kategorie: "Protein" },
  { name: "Hackfleisch", kategorie: "Protein" },
  { name: "Speck", kategorie: "Protein" },
  { name: "Würstchen", kategorie: "Protein" },

  { name: "Reis", kategorie: "Sättigungsbeilage" },
  { name: "Risottoreis", kategorie: "Sättigungsbeilage" },
  { name: "Spaghetti", kategorie: "Sättigungsbeilage" },
  { name: "Spirellinudeln", kategorie: "Sättigungsbeilage" },
  { name: "Hörnli", kategorie: "Sättigungsbeilage" },
  { name: "Kartoffeln", kategorie: "Sättigungsbeilage" },
  { name: "Quinoa", kategorie: "Sättigungsbeilage" },
  { name: "Couscous", kategorie: "Sättigungsbeilage" },
  { name: "Polenta", kategorie: "Sättigungsbeilage" },
  { name: "Brot", kategorie: "Sättigungsbeilage" },

  { name: "Paprika / Peperoni", kategorie: "Gemüse" },
  { name: "grüne Bohnen (Dose)", kategorie: "Gemüse" },
  { name: "grüne Bohnen TK", kategorie: "Gemüse" },
  { name: "Passata / Dosentomaten", kategorie: "Gemüse" },
  { name: "Mais (Dose)", kategorie: "Gemüse" },
  { name: "Zwiebeln", kategorie: "Gemüse" },
  { name: "Knoblauch", kategorie: "Gemüse" },
  { name: "Karotten", kategorie: "Gemüse" },
  { name: "Lauch", kategorie: "Gemüse" },
  { name: "Sellerie", kategorie: "Gemüse" },
  { name: "Brokkoli", kategorie: "Gemüse" },
  { name: "Blumenkohl", kategorie: "Gemüse" },
  { name: "Chinakohl", kategorie: "Gemüse" },
  { name: "Spinat TK", kategorie: "Gemüse" },
  { name: "Randen", kategorie: "Gemüse" },
  { name: "Kürbis", kategorie: "Gemüse" },
  { name: "Zucchini", kategorie: "Gemüse" },
  { name: "Aubergine", kategorie: "Gemüse" },
  { name: "grüner Salat", kategorie: "Gemüse" },

  { name: "Sojasahne", kategorie: "Sonstiges" },
  { name: "Kokosmilch", kategorie: "Sonstiges" },
];

// Was beim allerersten Öffnen schon abgehakt ist: deine Vorratsliste.
const startVorrat = [
  "Eier", "Tofu natur", "Tofu geräuchert", "Sardinen (Dose)", "Kichererbsen (Dose)",
  "Reis", "Risottoreis", "Spaghetti", "Spirellinudeln",
  "grüne Bohnen (Dose)", "Passata / Dosentomaten", "Mais (Dose)", "Paprika / Peperoni",
];

const kategorien = ["Protein", "Sättigungsbeilage", "Gemüse", "Sonstiges"];

// ---------------------------------------------------------------
// 2. SPEICHERN UND LADEN
// localStorage ist ein kleiner Speicher im Browser des iPhones.
// Er bleibt erhalten, auch wenn du die App schliesst.
// Wir speichern dort die Namen aller Zutaten, die "da" sind.
// ---------------------------------------------------------------
const speicherName = "essensplaner-vorrat";

function ladeVorrat() {
  const gespeichert = localStorage.getItem(speicherName);
  if (gespeichert === null) {
    // Noch nie gespeichert: mit deiner Vorratsliste anfangen.
    return startVorrat;
  }
  // JSON ist ein Textformat für Daten. JSON.parse macht aus dem Text wieder eine Liste.
  return JSON.parse(gespeichert);
}

function speichereVorrat(liste) {
  // JSON.stringify macht aus der Liste einen Text, den localStorage speichern kann.
  localStorage.setItem(speicherName, JSON.stringify(liste));
}

// Die Namen aller Zutaten, die gerade da sind.
let vorrat = ladeVorrat();

// Deine eigenen Zutaten werden extra gespeichert, nach demselben Prinzip.
const eigeneSpeicherName = "essensplaner-eigene-zutaten";

function ladeEigene() {
  const gespeichert = localStorage.getItem(eigeneSpeicherName);
  if (gespeichert === null) return []; // noch keine: leere Liste
  return JSON.parse(gespeichert);
}

function speichereEigene() {
  localStorage.setItem(eigeneSpeicherName, JSON.stringify(eigene));
}

let eigene = ladeEigene();

// Alle Zutaten zusammen: die festen aus Abschnitt 1 plus deine eigenen.
// Die drei Punkte "..." packen die Einträge beider Listen in eine neue Liste.
function alleZutaten() {
  return [...zutaten, ...eigene];
}

// ---------------------------------------------------------------
// 3. DIE LISTE AUF DER SEITE ANZEIGEN
// Diese Funktion baut die Liste neu auf. "suchtext" ist das, was im Suchfeld steht.
// ---------------------------------------------------------------
function zeigeListe(suchtext) {
  const kasten = document.getElementById("liste");
  kasten.innerHTML = ""; // erst alles Alte wegräumen

  const suche = suchtext.trim().toLowerCase(); // Gross-/Kleinschreibung egal

  // Für jede Kategorie ...
  for (const kategorie of kategorien) {
    // ... die Zutaten heraussuchen, die zur Kategorie und zur Suche passen.
    const passende = alleZutaten().filter(
      (z) => z.kategorie === kategorie && z.name.toLowerCase().includes(suche)
    );
    if (passende.length === 0) continue; // nichts gefunden: Kategorie überspringen

    // Zwischenüberschrift
    const ueberschrift = document.createElement("h2");
    ueberschrift.textContent = kategorie;
    kasten.appendChild(ueberschrift);

    // Für jede passende Zutat eine Zeile mit Kästchen zum Abhaken
    for (const zutat of passende) {
      const zeile = document.createElement("label");
      zeile.className = "zutat";

      const kaestchen = document.createElement("input");
      kaestchen.type = "checkbox";
      kaestchen.checked = vorrat.includes(zutat.name);

      // Wenn jemand das Kästchen antippt, passiert das hier:
      kaestchen.addEventListener("change", () => {
        if (kaestchen.checked) {
          vorrat.push(zutat.name); // dazu
        } else {
          vorrat = vorrat.filter((n) => n !== zutat.name); // weg
        }
        speichereVorrat(vorrat);
      });

      zeile.appendChild(kaestchen);
      zeile.appendChild(document.createTextNode(" " + zutat.name));

      // Eigene Zutaten bekommen ein ✕ zum Löschen (z. B. bei einem Tippfehler).
      if (eigene.includes(zutat)) {
        const loeschen = document.createElement("button");
        loeschen.textContent = "✕";
        loeschen.className = "loeschen";
        loeschen.addEventListener("click", (ereignis) => {
          ereignis.preventDefault(); // sonst würde der Tipp auch das Kästchen umschalten
          eigene = eigene.filter((z) => z !== zutat);
          vorrat = vorrat.filter((n) => n !== zutat.name);
          speichereEigene();
          speichereVorrat(vorrat);
          zeigeListe(suchfeld.value);
        });
        zeile.appendChild(loeschen);
      }

      kasten.appendChild(zeile);
    }
  }

  if (kasten.innerHTML === "") {
    kasten.textContent = "Keine Zutat gefunden.";
  }
}

// ---------------------------------------------------------------
// 4. DAS SUCHFELD
// Bei jedem Buchstaben, den du tippst ("input"), wird die Liste neu gefiltert.
// ---------------------------------------------------------------
const suchfeld = document.getElementById("suche");
suchfeld.addEventListener("input", () => zeigeListe(suchfeld.value));

// ---------------------------------------------------------------
// 5. EIGENE ZUTAT HINZUFÜGEN
// "submit" passiert, wenn du auf "Hinzufügen" tippst (oder Enter drückst).
// ---------------------------------------------------------------
const formular = document.getElementById("neu-formular");
formular.addEventListener("submit", (ereignis) => {
  ereignis.preventDefault(); // Formulare laden sonst die Seite neu

  const nameFeld = document.getElementById("neu-name");
  const name = nameFeld.value.trim();
  const kategorie = document.getElementById("neu-kategorie").value;

  // Gibt es die Zutat schon? (Gross-/Kleinschreibung egal)
  const schonDa = alleZutaten().some((z) => z.name.toLowerCase() === name.toLowerCase());
  if (name === "" || schonDa) {
    alert(name === "" ? "Bitte einen Namen eingeben." : name + " steht schon in der Liste.");
    return; // hier aufhören
  }

  eigene.push({ name: name, kategorie: kategorie });
  vorrat.push(name); // Was du neu einträgst, hast du vermutlich gerade da.
  speichereEigene();
  speichereVorrat(vorrat);

  nameFeld.value = "";  // Feld leeren für die nächste Zutat
  suchfeld.value = "";  // Suche zurücksetzen, damit die neue Zutat sichtbar ist
  zeigeListe("");
});

// Beim Öffnen der Seite einmal die ganze Liste zeigen.
zeigeListe("");
