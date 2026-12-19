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
    const passende = zutaten.filter(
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

// Beim Öffnen der Seite einmal die ganze Liste zeigen.
zeigeListe("");
