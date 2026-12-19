// vorraete.js: das Programm für die Vorräte-Seite.
// Die Zutaten und das Speichern stehen in daten.js, das vorher geladen wird.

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
    // Intern heisst die Kategorie weiter "Gemüse" (so ist sie auch gespeichert),
    // angezeigt wird aber "Gemüse und Obst".
    ueberschrift.textContent = kategorie === "Gemüse" ? "Gemüse und Obst" : kategorie;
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
