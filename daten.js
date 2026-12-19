// daten.js: die gemeinsamen Daten der App.
// Mehrere Seiten laden diese Datei, damit die Daten nur an EINER Stelle stehen.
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
// 3. DIE REZEPTE
// Jedes Rezept hat einen Namen und eine Liste von Zutaten.
// Jede Zutat ist selbst eine kleine Liste von Möglichkeiten:
//   ["Kartoffeln"]                  = man braucht Kartoffeln
//   ["Lachs", "Lachs TK"]           = frischer ODER tiefgekühlter Lachs reicht
// Optionale Zutaten (z. B. Hackfleisch im Chili) und Zusätze stehen nicht drin,
// weil man das Gericht auch ohne sie kochen kann.
// Die Namen müssen genau so geschrieben sein wie oben in der Zutatenliste.
// ---------------------------------------------------------------
const tofu = ["Tofu natur", "Tofu geräuchert"];
const teigwaren = ["Spaghetti", "Spirellinudeln", "Hörnli"];
const gruenBohnen = ["grüne Bohnen TK", "grüne Bohnen (Dose)"];

const rezepte = [
  { name: "Randen-Kartoffel-Gratin",
    zutaten: [["Linsenklösse", "Eier"], ["Kartoffeln"], ["Randen"], ["Sojasahne"]] },
  { name: "Hähnchenschnitzel mit Kartoffeln und grünen Bohnen",
    zutaten: [["Hähnchenschnitzel"], ["Kartoffeln"], gruenBohnen] },
  { name: "Kartoffelpuffer mit Lachs",
    zutaten: [["Lachs", "Lachs TK"], ["Kartoffeln"], [...gruenBohnen, "grüner Salat"]] },
  { name: "Quinoa mit Mittelmeergemüse und Tofu",
    zutaten: [[...tofu, "Sardinen (Dose)"], ["Quinoa"], ["Paprika / Peperoni"], ["Aubergine"], ["Zucchini"]] },
  { name: "Bratkartoffeln mit Spiegelei",
    zutaten: [["Kartoffeln"], ["Speck", ...tofu], ["Eier"], ["Zwiebeln"], gruenBohnen] },
  { name: "Linsen-Dal mit Reis",
    zutaten: [["rote Linsen"], ["Reis"], ["Karotten"], ["Spinat TK"], ["Zwiebeln"], ["Knoblauch"]] },
  { name: "Chili sin oder con carne",
    zutaten: [["Kidneybohnen"], ["Reis"], ["Paprika / Peperoni"], ["Passata / Dosentomaten"], ["Zwiebeln"]] },
  { name: "Kichererbsen-Curry",
    zutaten: [["Kichererbsen (Dose)"], ["Reis"], ["Blumenkohl"], ["Spinat TK"], ["Zwiebeln"], ["Kokosmilch"]] },
  { name: "Linseneintopf",
    zutaten: [["braune Linsen"], ["Kartoffeln"], ["Karotten"], ["Lauch"], ["Sellerie"]] },
  { name: "Pasta mit Thon oder Sardinen",
    zutaten: [["Thon (Dose)", "Sardinen (Dose)"], teigwaren, ["Brokkoli"], ["Passata / Dosentomaten"]] },
  { name: "Tofu-Gemüsepfanne",
    zutaten: [tofu, ["Reis"], ["Chinakohl"], ["Karotten"], ["Paprika / Peperoni"]] },
  { name: "Ofenkartoffeln mit Kräuterquark",
    zutaten: [["Magerquark"], ["Kartoffeln"], ["Karotten"], ["Randen"], ["Kürbis"]] },
  { name: "Erbsensuppe",
    zutaten: [["Spalterbsen"], ["Karotten"], ["Lauch"], ["Zwiebeln"]] },
  { name: "Ofenlachs mit Kartoffeln",
    zutaten: [["Lachs TK", "Lachs"], ["Kartoffeln"], ["Brokkoli"]] },
  { name: "Ghackets mit Hörnli",
    zutaten: [["Hackfleisch", "braune Linsen"], ["Hörnli"], ["Karotten"], ["Zwiebeln"]] },
  { name: "Couscous mit Kichererbsen und Ofengemüse",
    zutaten: [["Kichererbsen (Dose)"], ["Couscous"], ["Zucchini"], ["Paprika / Peperoni"], ["Zwiebeln"]] },
  { name: "Polenta mit Linsen-Bolognese",
    zutaten: [["braune Linsen"], ["Polenta"], ["Passata / Dosentomaten"], ["Karotten"], ["Sellerie"], ["Zwiebeln"]] },
  { name: "Pouletschenkel aus dem Ofen",
    zutaten: [["Pouletschenkel"], ["Kartoffeln"], ["Karotten"], ["Zwiebeln"]] },
];
