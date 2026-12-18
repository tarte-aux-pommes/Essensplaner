# Essensplaner – Planungsdokument

Stand: Dezember 2026 · Projekt: https://github.com/tarte-aux-pommes/Essensplaner

## 1. Ziel des Projekts

Eine App für das iPhone, die hilft, **kostensparend und gesund** zu kochen:
- Rezepte aus dem eigenen Katalog vorschlagen
- prüfen, ob eine Mahlzeit **ausgewogen** ist (Protein + genug Gemüse)
- Vorräte im Blick behalten und zeigen, **was sich daraus kochen lässt**

Das Projekt ist ausserdem ein **Lernprojekt**: Beim Bauen sollen Grundlagen des Programmierens verständlich werden.

## 2. Zusammenarbeit (so haben wir es abgemacht)

- Claude schreibt den Code.
- Nach jedem Schritt erklärt Claude in **etwa 10 Sätzen**, was gemacht wurde und warum.
- Wir bauen in **kleinen Schritten**, jeder mit einem sichtbaren Ergebnis.
- Keine Programmiererfahrung vorausgesetzt: Fachbegriffe werden beim ersten Auftreten erklärt.

## 3. Rahmenbedingungen

| Thema | Festlegung |
|---|---|
| Nutzung | nur eine Person, nur auf dem iPhone |
| Internet | immer online, kein Offline-Betrieb nötig |
| Arbeitsgerät | Android-Tablet mit Tastatur, später Windows-PC (kein Mac) |
| Code-Ablage | GitHub, öffentliches Repository `tarte-aux-pommes/Essensplaner` |
| Veröffentlichung | GitHub Pages (kostenlos), App auf dem iPhone über „Zum Home-Bildschirm“ |

## 4. Technik

- **Web-App** aus HTML (Struktur), CSS (Aussehen) und JavaScript (Logik). Keine aufwendigen Werkzeuge, damit es verständlich bleibt.
- **Datenspeicherung im Browser** des iPhones (`localStorage`). Erwartete Datenmenge: weit unter 1 MB, also kein Problem.
- **Export/Import** aller Daten als Datei (z. B. nach iCloud Drive) von Anfang an, als Sicherungskopie.
- App auf dem **Home-Bildschirm** installieren, damit Safari die Daten nicht automatisch löscht.
- Vorerst **keine Fotos**, weil sie viel Speicher brauchen.
- Im Code stehen keine persönlichen Daten. Die Daten liegen nur auf dem iPhone.

## 5. Gesundheitsregeln (bewusst grob)

- Eine Mahlzeit ist **ausgewogen**, wenn sie
  1. mindestens **eine Proteinzutat** enthält und
  2. mindestens **ein Gemüse als „Hauptmenge“** enthält.
- Protein grob über Markierungen, z. B. Eier, Bohnen aller Art, Linsen, Lachs, Sardinen, Tofu, Speck.
- Ob Gemüse „Hauptmenge“ oder „nur wenig“ ist, wird **im Rezept** festgelegt, nicht bei der Zutat. Beispiel: Zwiebeln in Bratkartoffeln = wenig; in Zwiebelkuchen = Hauptmenge.
- Reicht das Gemüse nicht, schlägt die App eine **Ergänzung** vor (Zusatz oder Beilage).
- Vielfalt an Gemüse ist wichtig. Ein Vielfalts-Zähler ist für eine spätere Version vorgesehen.

## 6. Datenmodell (wie die App die Welt beschreibt)

**Zutat**
- Name (z. B. „Linsen“)
- Kategorie: Protein · Gemüse · Sättigungsbeilage · Sonstiges
- optional: „immer da“ (Grundzutaten wie Öl, Salz, Gewürze werden nicht gezählt)

**Rezept**
- Name
- Zutatenliste; je Zutat:
  - Rolle (Protein, Gemüse, Sättigungsbeilage, Sonstiges)
  - bei Gemüse: „Hauptmenge“ oder „wenig“
  - Alternativen möglich (z. B. „Speck **oder** Tofu“)
- Zusätze (optional, z. B. grüne Bohnen)
- Notiz (optional, z. B. „schnell“, „gut zum Vorkochen“)
- Mittag- und Abendessen nutzen denselben Rezept-Pool.

**Beilage**
- kleines eigenes Rezept (z. B. Salat, Ofengemüse), das sich mit jedem Gericht kombinieren lässt

**Vorrat**
- Liste der Zutaten mit „da / nicht da“ (offen: ob später Mengen nötig sind)

### Beispiel

**Bratkartoffeln**

| Zutat | Rolle | Gemüseanteil |
|---|---|---|
| Kartoffeln | Sättigungsbeilage | – |
| Speck oder Tofu | Protein | – |
| Eier | Protein | – |
| Zwiebeln | Gemüse | wenig |
| grüne Bohnen *(Zusatz)* | Gemüse | Hauptmenge |

Ohne Bohnen: nicht ausgewogen (zu wenig Gemüse). Mit Bohnen: ausgewogen.

## 7. Erste Version (Version 1)

1. **Rezeptkatalog**: Rezepte anlegen, ansehen, bearbeiten, löschen, mit Anzeige „ausgewogen / nicht ausgewogen“
2. **Vorräte**: einfache Liste „da / nicht da“
3. **„Was kann ich kochen?“**: Rezepte, die mit den Vorräten machbar sind, und solche, bei denen nur 1–2 Zutaten fehlen (mit Anzeige, was fehlt)
4. **Export/Import** der Daten

## 8. Spätere Ideen

- Wochenplan für Mittag- und Abendessen
- automatische Einkaufsliste (Plan minus Vorrat); abgehakte Einkäufe landen im Vorrat
- „Gekocht“-Knopf zieht Zutaten vom Vorrat ab
- Vielfalts-Zähler („diese Woche 12 verschiedene Gemüse“)
- saisonales Gemüse bevorzugen
- Ablaufdaten („muss bald weg“)
- Kosten bzw. Preise erfassen
- Barcode-Scan
- Fotos zu Rezepten
- Online-Datenbank statt Speicherung im Browser

## 9. Fahrplan / Lernschritte

| Schritt | Ergebnis | Lerninhalt |
|---|---|---|
| 0 | Planungsdokument im Repository | Was ist Git/GitHub, was ist ein Commit? |
| 1 | Eine Seite zeigt „Hallo“ auf dem iPhone | HTML-Grundgerüst, GitHub Pages |
| 2 | Rezepte werden als Liste angezeigt | Daten in JavaScript (Listen, Objekte) |
| 3 | Ansprechendes Aussehen | CSS-Grundlagen |
| 4 | Anzeige „ausgewogen“ je Rezept | Bedingungen und Funktionen |
| 5 | Neue Rezepte per Formular eingeben | Formulare, Ereignisse |
| 6 | Daten bleiben nach Neustart erhalten | localStorage |
| 7 | Vorratsliste | wiederverwenden, was wir gelernt haben |
| 8 | „Was kann ich kochen?“ | Daten vergleichen und filtern |
| 9 | Export/Import | Dateien, JSON |

## 10. Offene Punkte

- Wie viel Zeit pro Woche steht für das Projekt zur Verfügung?
- Vorräte: reicht „da / nicht da“ dauerhaft, oder später mit Mengen?
- Kosten: nur indirekt sparen (Vorräte aufbrauchen), oder später Preise erfassen?
- **Hausaufgabe:** 5–10 Rezepte im Format unten sammeln, plus eine Liste typischer Vorräte.

```
Name: Bratkartoffeln
Zutaten: Kartoffeln, Speck oder Tofu, Eier, Zwiebeln (wenig)
Zusatz: grüne Bohnen
Notiz: (optional)
```

## 11. Hinweis für die nächste Claude-Sitzung

Dieses Dokument fasst die bisherige Planung zusammen. Erste Aufgabe: diese Datei als `PLANUNG.md` ins Repository `tarte-aux-pommes/Essensplaner` legen und dabei erklären, was ein Commit ist (Schritt 0). Danach mit Schritt 1 weitermachen. Sprache: Deutsch, „du“, Schweizer Schreibweise (ss statt ß).
