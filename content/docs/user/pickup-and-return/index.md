---
title: Abholung und Rückgabe
description: Material in Teilen abholen und zurückgeben und den Zustand mit Vermerk und Fotos festhalten.
audience: user
order: 43
---

# Abholung und Rückgabe

Abholung und Rückgabe werden je Position erfasst, nicht nur für die ganze Buchung.
So kann ein Teil schon abgeholt werden und der Rest später folgen.

## Abholung

- Die Buchung wechselt mit der **ersten** abgeholten Position von Genehmigt nach Abgeholt.
- Solange Positionen noch fehlen, zeigt die Buchung den Hinweis „Abholung unvollständig“.
  Die übrigen Positionen holst du im Status Abgeholt einzeln oder gesammelt ab.
- **Nicht mehr, als im Lager ist:** kramr lehnt die Abholung ab, wenn weniger Stück im Lager sind, als abgeholt werden sollen.
  Das passiert etwa nach einer beschädigten oder verlorenen Rückgabe.
  Gleiches gilt für eine archivierte Einheit oder eine, die noch nicht zurück ist.
  Es wird nichts gespeichert.
  Verringere dann die Menge in der Buchung oder entferne die Position.
- Die Erinnerung an die Abholung gilt nur für Buchungen im Status Genehmigt und endet mit der ersten Abholung.

## Fotos und Vermerk bei der Abholung

Hältst du den Zustand schon bei der Abholung fest, lässt er sich bei der Rückgabe vergleichen.
In der Buchung stehen dafür unter „Materialpositionen“ neben jeder Position zwei Symbole: die Kamera für Fotos und die Sprechblase für einen Vermerk.
Beides ist freiwillig.

- Nimm die Fotos auf und schreibe den Vermerk, **bevor** du die Position oder die ganze Buchung als abgeholt erfasst; beides wird mit der Abholung gespeichert.
- Fotos, die du vor der Abholung aufgenommen hast, bleiben 24 Stunden an der Position, auch wenn jemand anderes sie danach abholt.
- Fotos kannst du nachreichen, bis die Position vollständig zurück ist.
  Der Vermerk lässt sich nach der Abholung nicht mehr ändern.
- Je Position sind bis zu 10 Fotos möglich.

Bei der Rückgabe stehen Fotos und Vermerk als „Bei der Abholung“ an der Position.
Gibt es von beiden Anlässen Fotos, wechselst du in der großen Ansicht mit „Abholung“ und „Rückgabe“ hin und her.

Nimmst du die Abholung zurück, werden ihre Fotos und Vermerke gelöscht.
Alles Weitere zu Fotos steht unter [Fotos und Vermerk](#fotos-und-vermerk).

## Rückgabe

- Zurückgeben lässt sich ab der ersten Abholung, und nur Positionen, die abgeholt sind.
- Bis alles zurück ist, zeigt die Buchung „teilweise zurückgegeben“.
  Die Buchung wird erst Zurückgegeben, wenn **alle** Positionen zurück sind.
- Vorzeitig zurückgegebenes Material ist sofort wieder buchbar: Eine abgeholte Position belegt nur noch, was tatsächlich draußen ist.
- Entfernst du beim Bearbeiten die letzten offenen Positionen und ist alles Abgeholte schon zurück, schließt kramr die Buchung ab.

## Nachträglich erfassen

Trägst du eine Abholung oder Rückgabe erst später ein, gibst du an, wann sie tatsächlich war.
Unter „Als abgeholt erfassen“ und über „Erfasste Rückgaben buchen“ steht **Zeitpunkt: jetzt**; mit **ändern** dahinter wählst du Datum und Uhrzeit, mit **Jetzt** neben der Uhrzeit gehst du zurück.

- Der Zeitpunkt gilt für den ganzen Vorgang, also für alle Positionen, die du gemeinsam abholst oder zurücknimmst.
- Er gilt auch, wenn du eine einzelne Position mit **Als abgeholt markieren** abholst; unter dem Knopf steht dann „für …“ mit dem Zeitpunkt.
  Brauchen Positionen verschiedene Zeitpunkte, erfasse sie nacheinander und stelle dazwischen den Zeitpunkt um.
- Er darf nicht in der Zukunft liegen.
  Eine Rückgabe darf nicht vor der Abholung ihrer Position liegen.
- Die Auswertung rechnet mit diesem Zeitpunkt, und die Historie der Buchung nennt ihn als „erfasst für …“ neben dem Zeitpunkt des Eintragens.
- Ein erfasster Zeitpunkt lässt sich nicht bearbeiten.
  Nimm die Abholung oder Rückgabe zurück und erfasse sie neu.

## Zustand bei der Rückgabe

Bei jeder Rückgabe hältst du fest, in welchem Zustand das Material zurückkommt: **in Ordnung**, **beschädigt** oder **verloren**.

![Die Rückgabe zu einer Buchung, bei der 40 Heringe auf 37 in Ordnung, 2 beschädigt und 1 verloren aufgeteilt und mit einem Vermerk versehen sind](./return-split-hell.webp)

- Bei Mengenmaterial kannst du eine Position aufteilen, zum Beispiel 10 Stück in Ordnung, 1 beschädigt und 1 verloren.
  Jede Zeile trägt ihre Menge, einen Vermerk und den Zeitpunkt.
- Eine einzelne Einheit hat genau eine Zeile.
- Eine Rückgabe darf auf mehrere Tage verteilt sein.
- **Beschädigt und verloren** verringern beide den Bestand um ihre Menge oder archivieren die Einheit.
  Sie unterscheiden sich nur darin, was die Historie festhält.
- Wurde mehr als „verloren“ oder „beschädigt“ gemeldet, als im Bestand ist, geht der Bestand auf 0; die Rückgabe wird trotzdem gespeichert, und die Historie des Materials nennt die Fehlmenge.
- Sinkt der Bestand so, dass eine genehmigte Buchung mehr verlangt, als vorhanden ist, bekommt diese Buchung einen Konflikt-Hinweis, und die zuständige Person wird benachrichtigt.

Nimmst du „Zurückgegeben“ zurück, entfernt kramr die erfassten Rückgaben und gibt dem Bestand zurück, was sie abgezogen haben.
Die Fotos dieser Rückgaben werden dabei gelöscht.

Wurde Material beschädigt oder ist es verloren, kannst du die Kosten gleich vormerken: Im Reiter „Erfasst“ gibt es bei dem Vorgang die Schaltfläche „Zusatzkosten vormerken“.
Was dabei gilt, steht unter [Zusatzkosten](../pricing/index.md#zusatzkosten-bei-schaden-verunreinigung-und-verlust).

## Fotos und Vermerk

Bei der Rückgabe stehen an jeder Position oben rechts zwei Symbole: die Kamera für Fotos und die Sprechblase für einen Vermerk.
Beides ist freiwillig.

- **Foto aufnehmen:** Am Smartphone öffnet sich direkt die Kamera, am Rechner wählst du eine oder mehrere Dateien aus.
  Fotografiere nur das Material, keine Personen.
- Fotos werden im Hintergrund hochgeladen, du kannst währenddessen weiterarbeiten.
  „Erfasste Rückgaben buchen“ wartet, bis alle oben sind.
- Hat ein Foto einen Fehler, tippe auf „Erneut versuchen“ oder buche ohne das Foto.
- Hast du eine Menge auf mehrere Zustände aufgeteilt, legt „Nächstes Foto gehört zu“ fest, wozu das nächste Foto gehört.
- Je Rückgabevorgang sind bis zu 10 Fotos möglich.
- Vergessen? Unter „Erfasst“ kannst du Fotos auch nach dem Buchen hinzufügen.

Tippe auf ein Foto, um es groß zu sehen, herunterzuladen oder zu entfernen.
Ein entferntes Foto holst du mit „Rückgängig“ gleich wieder zurück.

Steht an einer Position **Fotos empfohlen**, hat jemand am Material hinterlegt, dass Fotos hier sinnvoll sind, oft mit einem Hinweis, was darauf zu sehen sein soll.
Abholen und zurücknehmen kannst du das Material auch ohne.

Alle, die die Buchung sehen dürfen, sehen auch ihre Fotos: in der Buchung, in der Historie des Materials und beim Vormerken von Zusatzkosten.
Nach außen zeigt kramr sie nie.
Nach einer Frist löscht kramr die Fotos von selbst, ab Werk 12 Monate nach der vollständigen Rückgabe.
Fotos von beschädigtem oder verlorenem Material bleiben, solange die Zahlung offen ist.

Siehst du keine Kamera, ist die Funktion für Abholung oder Rückgabe ausgeschaltet; ein Admin ändert das unter *Verwaltung › System › Funktionen*.

## Eine erfasste Rückgabe korrigieren

Die Rückgabe-Ansicht hat zwei Reiter, also zwei Ansichten zum Umschalten.
Unter „Offen“ gibst du die Rückgabe ein, unter „Erfasst“ siehst du alle bisher erfassten Rückgaben je Position, auch von vollständig zurückgegebenen Positionen.
Bei einer zurückgegebenen Buchung führt „Rückgabe ansehen“ in der Aktionsbox direkt auf „Erfasst“.

Hast du eine Rückgabe falsch erfasst, korrigierst du genau diese eine:

1. Öffne „Erfasst“ und wähle bei der Rückgabe „Korrigieren“.
2. kramr fragt nach und nennt die Rückgabe und was die Korrektur für den Bestand bedeutet, etwa „Bestand +2“ oder „Einheit wird reaktiviert“.
   Ist die Buchung schon zurückgegeben, steht dort auch, dass sie danach wieder Abgeholt ist.
3. Haben andere Buchungen das Material inzwischen abgeholt, warnt kramr und nennt sie.
   Du kannst trotzdem korrigieren.
4. Nach dem Bestätigen ist die Rückgabe entfernt, und ihre Werte stehen unter „Offen“ als Eingabe.
   Ändere sie und buche sie mit „Erfasste Rückgaben buchen“ neu.
   Fotos bleiben dabei erhalten.

Ist die Bezeichnung einer verlorenen oder beschädigten Einheit inzwischen an eine andere Einheit vergeben, bleibt die Einheit archiviert, und kramr weist darauf hin.
Eine archivierte Buchung lässt sich nicht korrigieren.

## Die Packliste drucken

Für eine Buchung oder Sperre im Status Genehmigt oder Abgeholt erzeugt kramr ein Arbeitsblatt zum Drucken.
Öffne die Buchung und wähle in der Aktionsbox „Packliste“; sie öffnet sich direkt in kramr, und du druckst sie dort mit „Drucken“.
Am schärfsten wird der Ausdruck, wenn du sie mit „Herunterladen“ speicherst und die Datei druckst.
Das können alle, die die Buchung sehen dürfen, auch mit der Rolle „Nur-Lesen“.
Für einen Entwurf, eine zurückgegebene und eine stornierte Buchung gibt es keine Packliste.

![Der obere Teil einer Packliste mit Terminen, Kontakt und den Kästchen für Ausgabe und Rückgabe](./packing-list-pdf.webp)

Das Blatt ist für den Schwarz-Weiß-Druck gemacht und enthält:

- Kopf mit Name und Logo der Organisation, Status und Buchungsnummer;
- Abholung und Rückgabe, Kontakt mit Name und Handynummer, zuständige Person, Art und Bemerkung, bei einem Konflikt einen Hinweis;
- alle Positionen in einer Tabelle, nach Standort gruppiert;
  - bei verschachtelten Standorten steht der ganze Pfad da, etwa „Keller › Waschraum“;
  - die Adresse steht unter dem Namen, wenn ein Admin eine eingetragen hat;
  - ein Unterstandort ohne eigene Adresse zeigt die des übergeordneten;
  - die Bestandteile eines Pflicht-Sets stehen eingerückt unter dem Set;
- zwei Kästchen je Position für die Ausgabe: „Gepackt“, wenn das Material bereitliegt, und „Mitgenommen“, wenn es übergeben wurde;
- drei schmale Spalten für die Rückgabe (in Ordnung, beschädigt, verloren) und eine Notiz; setze ein Kreuz, bei Teilmengen trägst du die Anzahl in die Notiz ein;
- auf der letzten Seite einer Ausleihe die Felder für die Bestätigung von Ausgabe und Rückgabe mit Name, Datum und Unterschrift.

Auf jeder Seite stehen ein QR-Code, der Stand des Ausdrucks mit der Person, die ihn erzeugt hat, und „Seite x / y“.
Eine Sperre hat keine Rückgabe und keine Bestätigungsfelder.

### Ist der Ausdruck noch aktuell?

Scanne den QR-Code mit dem Telefon.
Er öffnet die Buchung in kramr (nach der Anmeldung) und zeigt oben, ob der Ausdruck noch stimmt:

- **Ausdruck aktuell:** Die Buchung ist seit dem Ausdruck unverändert.
- **Seit dem Ausdruck geändert:** Termine, Kontakt, zuständige Person, Bemerkung, Status, Positionen oder die Adresse eines Standorts weichen vom Blatt ab.
  Erzeuge die Packliste neu und drucke sie noch einmal.

Eine erfasste Rückgabe oder Zahlung macht den Ausdruck nicht ungültig, ebenso wenig ein Konflikt.
kramr speichert nichts über Ausdrucke und zeigt deshalb nicht, was sich geändert hat.
Im QR-Code stehen keine personenbezogenen Daten, nur die Adresse der Buchung und eine Prüfsumme.
