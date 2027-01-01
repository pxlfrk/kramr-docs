---
title: Bestand verwalten
description: Material anlegen und ordnen, Standorte verschachteln, mehrere Materialien auf einmal ändern und den Bestand als Tabelle oder Raster ansehen.
audience: user
order: 22
---

# Bestand verwalten

Den Bestand findest du in der Hauptnavigation unter „Bestand“.
Anlegen und Ändern darf die Sachbearbeitung und die Administration, ansehen darf jede Rolle.

![Die Bestandsübersicht als Tabelle mit Suche, Filtern, Kategorie, Standort, Bestand und Preisen](./inventory-list-hell.webp)

## Mengen- und Einzelmaterial

Ein Material wird entweder über eine Stückzahl geführt (zum Beispiel 20 Schlafsäcke) oder als einzelne Einheiten mit eigener Bezeichnung (zum Beispiel jedes Zelt für sich).
Die Art legst du beim Anlegen fest.

## Das Materialdetail

Ein Klick auf den Namen eines Materials öffnet sein Detail mit den Karten Kernfelder, Ansprechperson, Bilder, Dokumente und Links, Verfügbarkeit und Preis, Bestandsart, Abholung und Rückgabe und Parameter.
Ein Klick auf die Überschrift einer Karte klappt sie zu oder wieder auf, über den Karten stehen „Alle aufklappen“ und „Alle zuklappen“.
Zugeklappt nennt eine Karte in ihrer Kopfzeile das Wichtigste, etwa die Preise je Tarif oder ob die Ansprechperson geerbt oder am Material gesetzt ist.

![Das Materialdetail eines Zelts mit geöffneter Karte „Kernfelder“ und zugeklappten Karten, die ihren Inhalt in der Kopfzeile nennen](./material-detail-hell.webp)

Die Kernfelder sind beim Öffnen immer aufgeklappt.
Bilder, Dokumente und Links, Abholung und Rückgabe und Parameter stehen zu, solange nichts darin ist.
Klappst du eine andere Karte zu, bleibt sie auf diesem Gerät auch bei den nächsten Materialien zu, bis du sie wieder aufklappst.
Hast du in einer zugeklappten Karte etwas geändert und noch nicht gespeichert, steht dort „geändert“.

### Beschreibung formatieren

Die Beschreibung kann fett, kursiv, Überschriften, Aufzählungen, nummerierte Listen und Links enthalten.
Markiere Text und wähle das Format über die Buttons über dem Feld; die Tastenkürzel nennt der Tooltip des Buttons.
Wer Markdown kennt, tippt es direkt, zum Beispiel `**fett**` oder einen Bindestrich mit Leerzeichen am Zeilenanfang, oder schaltet mit „Markdown“ auf den Quelltext um.
Links sind nur auf Webadressen mit `https://` und auf E-Mail-Adressen möglich.
In der Einbettung auf eurer Website erscheint die Beschreibung genauso formatiert.

### Fotos empfehlen

Bei manchem Material lohnt sich bei jeder Abholung oder Rückgabe ein Foto, etwa bei einem Anhänger oder einem Kühlschrank.
Schalte dafür in der Karte „Abholung und Rückgabe“ **Fotos bei der Abholung empfehlen** oder **Fotos bei der Rückgabe empfehlen** ein und schreibe bei Bedarf dazu, was zu sehen sein soll, zum Beispiel „Typenschild und Innenraum“.
Der Hinweis gilt für beide und steht dann an der Position, bis ein Foto da ist.
Er erinnert nur und verhindert weder Abholung noch Rückgabe, siehe [Fotos und Vermerk](../pickup-and-return/index.md#fotos-und-vermerk).

## Kategorien, Parameter und Bilder

Material wird nach Kategorien geordnet, mit eigenen Eigenschaften (Parametern) beschrieben und mit Fotos versehen.
Kategorien, Standorte und Parameter pflegst du unter „Verwaltung“ in der Gruppe „Stammdaten“.

In der Bestandsübersicht blendest du über „Ansicht“ Parameter als zusätzliche Spalten ein.
Angeboten werden die Parameter, die beim Parameter mit dem Schalter „Spalte im Bestand“ (Gruppe „Sichtbarkeit“) gekennzeichnet sind, und von ihnen die der gewählten Kategorie, ohne Kategorie alle.
Ist kein Parameter gekennzeichnet, fehlt dieser Abschnitt im Menü.
Welche Spalte du siehst, schaltest du selbst ein.

### Bildnachweis

Nutzt du ein fremdes Foto, etwa aus einer freien Bilddatenbank oder vom Hersteller, nennst du Urheber, Quelle und Lizenz am Bild.
Öffne dazu im Materialdetail an der Kachel des Bilds „Bildnachweis“ und fülle aus, was die Lizenz verlangt; jedes Feld ist optional.
Die Quelle muss mit `https://` beginnen, die Lizenz ist Freitext, etwa „CC BY 4.0“ oder „© alle Rechte vorbehalten“.
„Speichern“ wirkt sofort, und wer alle Felder leert, entfernt den Nachweis wieder.

Der Nachweis steht unter dem Bild, wenn du es mit „Ansehen“ öffnest, und im öffentlichen Materialdetail auf der Website, nicht in Listen.
Die Quelle öffnet sich über den Verweis „Quelle“ in einem neuen Tab.
Jede Änderung steht in der Historie des Materials.
Aus den Metadaten der Datei liest kramr den Nachweis nicht; die ausgelieferten Bilder enthalten keine Metadaten.

## Dokumente und Links

Bedienungsanleitungen, Prüfprotokolle oder die Seite des Herstellers hängst du direkt an das Material.
Die Karte „Dokumente und Links“ steht im Materialdetail unter den Bildern; solange sie leer ist, klappst du sie zuerst auf.

1. Wähle „Dokument hochladen“ für ein PDF (höchstens 10 MB) oder „Link hinzufügen“ für eine Adresse, die mit `https://` beginnt.
2. Gib einen Anzeigenamen an.
   Bei einem Dokument gilt ohne Angabe der Dateiname.
3. Schalte „Auch online anzeigen“ ein, wenn der Eintrag auch auf der Website im öffentlichen Materialdetail stehen soll.
   Ohne den Schalter sehen ihn nur angemeldete Personen.

Ein Material trägt höchstens 20 Dokumente und Links zusammen.
Ein Eintrag erscheint nur dann auf der Website, wenn auch das Material online sichtbar ist.
Ein Klick auf ein Dokument (am Handy: Tippen) öffnet es in kramr: Du blätterst, zoomst, suchst im Text, springst über die Seitenvorschau und druckst es.
„Herunterladen“ oben in der Anzeige speichert die Datei.
Links im Dokument öffnen sich in einem neuen Tab, und nur Adressen mit `https://` und E-Mail-Adressen sind klickbar.
Auf der Website öffnet sich ein Dokument in derselben Anzeige in einem neuen Tab.

Hochladen, ändern und entfernen kann die Sachbearbeitung; mit Lesezugriff siehst du die Liste, öffnest die Dokumente und lädst sie herunter.
„Entfernen“ löscht einen Eintrag endgültig, deshalb fragt kramr nach.
Eine neue Fassung eines Dokuments lädst du als neuen Eintrag hoch und entfernst die alte.
Jede Änderung steht in der Historie des Materials.
Bei einem Set stehen nur die Einträge des Sets selbst; die der Bestandteile findest du dort.

## Ansprechperson und Rücksprache

Zu jedem Material lässt sich festhalten, wen man fragt und ob vor der Genehmigung eine Rücksprache nötig ist, siehe [Ansprechpersonen und Rücksprache](../consultation/index.md).

## Standorte

Ein Standort lässt sich unter einen anderen hängen, etwa „Waschraum“ unter „Keller“.

- Die Bestandsübersicht zeigt und sortiert den ganzen Pfad, und der Filter nach einem Standort schließt alle Unterstandorte ein.
- Hat ein Unterstandort keine eigene Adresse, gilt die des übergeordneten; sie steht auch in der Packliste.
- Ein Standort mit Unterstandorten oder Material lässt sich nicht löschen.

## Archivieren statt löschen

Material wird nie gelöscht, sondern archiviert; die Historie bleibt erhalten.
Steckt das Material in aktiven Sets, fragt kramr vorher nach, siehe [Sets](../kits/index.md#einen-bestandteil-archivieren).

## Mehrere Materialien auf einmal ändern

In der Bestandsübersicht hakst du Materialien an und änderst dann Kategorie, Standort, Online-Sichtbarkeit oder Verleihbarkeit, oder du archivierst und reaktivierst die Auswahl.
Die Auswahl gilt für die angezeigte Seite, höchstens 100 Materialien.

- Die Änderung gilt für alle angehakten Materialien oder für keines.
- Gibt es in der neuen Kategorie schon ein Material mit demselben Namen, wird nichts gespeichert, und die Meldung nennt jedes betroffene Material.
- Gehen Werte verloren, fragt kramr vorher nach und nennt die betroffenen Materialien.
  Das betrifft Parameter, die in der neuen Kategorie nicht gelten, und den Preis eines Tarifs, in dem das Material nicht mehr verleihbar ist.
  Der bisherige Wert steht danach in der Historie des Materials.
- Machst du das Material in einem Tarif wieder verleihbar, bleibt der Preis leer, und leer heißt kostenlos.

## Tabelle und Raster

Neben „Ansicht“ schaltest du die Bestandsübersicht von der Tabelle auf ein Raster aus Karten mit Titelbild um.
Das Raster zeigt dieselben Treffer und behält Suche und Filter.
Eine Karte nennt Kategorie, Standort, Bestand und die Preise je Tarif, dessen Preisspalte du unter „Ansicht“ gewählt hast.
Ist ein Zeitraum gewählt, nennt sie auch, wie viele frei sind.
Im Raster wählst du im Menü „Ansicht“ die Sortierung und die Kartengröße.
Ankreuzen, Aufklappen und die Parameter-Spalten gibt es nur in der Tabelle.

## Weiterführend

- [Verleihbarkeit und Eigennutzung](../lending-restrictions/index.md): an wen ein Material verliehen wird
- [Preise und Tarife](../pricing/index.md)
- [Sets](../kits/index.md): Material, das andere Materialien bündelt
- [Auswertung der Nutzung](../usage/index.md): wie oft und wie lange Material verliehen war
- [CSV-Import und -Export](../export-and-import/index.md): Bestand aus einer Liste anlegen
- [Globale Suche](../search/index.md)
