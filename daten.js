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
// kosten und notiz sind nur zum Anzeigen (Kosten = grobe Schätzung pro Portion).
// ---------------------------------------------------------------
const tofu = ["Tofu natur", "Tofu geräuchert"];
const teigwaren = ["Spaghetti", "Spirellinudeln", "Hörnli"];
const gruenBohnen = ["grüne Bohnen TK", "grüne Bohnen (Dose)"];

const rezepte = [
  { name: "Randen-Kartoffel-Gratin", kosten: "ca. 1.80 €", 
    zutaten: [["Linsenklösse", "Eier"], ["Kartoffeln"], ["Randen"], ["Sojasahne"]] },
  { name: "Hähnchenschnitzel mit Kartoffeln und grünen Bohnen", kosten: "ca. 2.50 €", 
    zutaten: [["Hähnchenschnitzel"], ["Kartoffeln"], gruenBohnen] },
  { name: "Kartoffelpuffer mit Lachs", kosten: "ca. 3.00 €", 
    zutaten: [["Lachs", "Lachs TK"], ["Kartoffeln"], [...gruenBohnen, "grüner Salat"]] },
  { name: "Quinoa mit Mittelmeergemüse und Tofu", kosten: "ca. 2.80 €", notiz: "Gemüse austauschbar; im Winter teurer", 
    zutaten: [[...tofu, "Sardinen (Dose)"], ["Quinoa"], ["Paprika / Peperoni"], ["Aubergine"], ["Zucchini"]] },
  { name: "Bratkartoffeln mit Spiegelei", kosten: "ca. 1.80 €", notiz: "schnell", 
    zutaten: [["Kartoffeln"], ["Speck", ...tofu], ["Eier"], ["Zwiebeln"], gruenBohnen] },
  { name: "Linsen-Dal mit Reis", kosten: "ca. 1.20 €", notiz: "gut zum Vorkochen", 
    zutaten: [["rote Linsen"], ["Reis"], ["Karotten"], ["Spinat TK"], ["Zwiebeln"], ["Knoblauch"]] },
  { name: "Chili sin oder con carne", kosten: "ca. 1.80 €", notiz: "Hackfleisch optional; gut zum Vorkochen", 
    zutaten: [["Kidneybohnen"], ["Reis"], ["Paprika / Peperoni"], ["Passata / Dosentomaten"], ["Zwiebeln"]] },
  { name: "Kichererbsen-Curry", kosten: "ca. 1.60 €", notiz: "gut zum Vorkochen", 
    zutaten: [["Kichererbsen (Dose)"], ["Reis"], ["Blumenkohl"], ["Spinat TK"], ["Zwiebeln"], ["Kokosmilch"]] },
  { name: "Linseneintopf", kosten: "ca. 1.50 €", notiz: "Würstchen optional; gut zum Vorkochen", 
    zutaten: [["braune Linsen"], ["Kartoffeln"], ["Karotten"], ["Lauch"], ["Sellerie"]] },
  { name: "Pasta mit Thon oder Sardinen", kosten: "ca. 1.60 €", notiz: "schnell", 
    zutaten: [["Thon (Dose)", "Sardinen (Dose)"], teigwaren, ["Brokkoli"], ["Passata / Dosentomaten"]] },
  { name: "Tofu-Gemüsepfanne", kosten: "ca. 1.80 €", notiz: "schnell", 
    zutaten: [tofu, ["Reis"], ["Chinakohl"], ["Karotten"], ["Paprika / Peperoni"]] },
  { name: "Ofenkartoffeln mit Kräuterquark", kosten: "ca. 1.30 €", notiz: "alles auf einem Blech", 
    zutaten: [["Magerquark"], ["Kartoffeln"], ["Karotten"], ["Randen"], ["Kürbis"]] },
  { name: "Erbsensuppe", kosten: "ca. 0.80 €", notiz: "Speck optional, dazu Brot; gut zum Vorkochen", 
    zutaten: [["Spalterbsen"], ["Karotten"], ["Lauch"], ["Zwiebeln"]] },
  { name: "Ofenlachs mit Kartoffeln", kosten: "ca. 3.00 €", 
    zutaten: [["Lachs TK", "Lachs"], ["Kartoffeln"], ["Brokkoli"]] },
  { name: "Ghackets mit Hörnli", kosten: "ca. 2.20 €", notiz: "dazu Blattsalat; mit Linsen günstiger", 
    zutaten: [["Hackfleisch", "braune Linsen"], ["Hörnli"], ["Karotten"], ["Zwiebeln"]] },
  { name: "Couscous mit Kichererbsen und Ofengemüse", kosten: "ca. 1.50 €", notiz: "kalt gut als Mittagessen", 
    zutaten: [["Kichererbsen (Dose)"], ["Couscous"], ["Zucchini"], ["Paprika / Peperoni"], ["Zwiebeln"]] },
  { name: "Polenta mit Linsen-Bolognese", kosten: "ca. 1.20 €", notiz: "gut zum Vorkochen", 
    zutaten: [["braune Linsen"], ["Polenta"], ["Passata / Dosentomaten"], ["Karotten"], ["Sellerie"], ["Zwiebeln"]] },
  { name: "Pouletschenkel aus dem Ofen", kosten: "ca. 2.20 €", notiz: "alles auf einem Blech", 
    zutaten: [["Pouletschenkel"], ["Kartoffeln"], ["Karotten"], ["Zwiebeln"]] },
];

// ---------------------------------------------------------------
// 4. EIGENE UND GELÖSCHTE REZEPTE
// Neue Rezepte, die du in der App anlegst, werden im Browser gespeichert.
// Von den festen Rezepten oben merken wir uns nur die Namen der gelöschten,
// denn die Datei daten.js selbst kann die App nicht verändern.
// ---------------------------------------------------------------
const eigeneRezepteSpeicher = "essensplaner-eigene-rezepte";
const geloeschteRezepteSpeicher = "essensplaner-geloeschte-rezepte";

// Eine Hilfsfunktion für beide: lädt eine Liste oder gibt eine leere zurück.
function ladeListe(speicher) {
  const gespeichert = localStorage.getItem(speicher);
  if (gespeichert === null) return [];
  return JSON.parse(gespeichert);
}

function speichereListe(speicher, liste) {
  localStorage.setItem(speicher, JSON.stringify(liste));
}

let eigeneRezepte = ladeListe(eigeneRezepteSpeicher);
let geloeschteRezepte = ladeListe(geloeschteRezepteSpeicher);

// Alle Rezepte, die gerade gelten: die festen (ohne die gelöschten) plus deine eigenen.
// Ein bearbeitetes festes Rezept gilt als gelöscht und kommt als eigenes neu dazu.
function alleRezepte() {
  const festeUebrig = rezepte.filter((r) => !geloeschteRezepte.includes(r.name));
  return [...festeUebrig, ...eigeneRezepte];
}
