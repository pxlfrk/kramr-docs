---
title: CSV-Import und -Export
description: Bestehenden Bestand mit einer CSV-Datei anlegen und Bestand oder Buchungen als CSV weitergeben.
audience: user
order: 49
---

# CSV-Import und -Export

## Import

Der Import ist ein Werkzeug für den Einstieg: Du legst einen vorhandenen Bestand mit einer CSV-Datei an, statt jedes Material einzeln zu erfassen.
Dafür brauchst du die Rolle Sachbearbeitung oder Administration.

1. Öffne die Bestandsübersicht und wähle im Menü „Weitere Aktionen“ die Aktion „Material importieren (CSV)“.
2. Lade die **Vorlage** herunter.
   Sie legt die Spalten fest.
3. Fülle die Vorlage in einer Tabellenkalkulation aus, **eine Zeile je Material**.
4. Wähle die Datei und starte den Import.

Beachte:

- kramr liest nur die Spalten der Vorlage.
- Preis und Verleihbarkeit stehen je aktivem Tarif in zwei Spalten, `price_cents:<Tarif>` und `lendable:<Tarif>`; die Vorlage nennt die Tarife in ihrer Reihenfolge.
  Der Import ordnet die Spalte über die Bezeichnung zu.
  Eine Spalte zu einem unbekannten Tarif macht die Datei ungültig, eine fehlende Spalte heißt „verleihbar, kostenlos“.
- Der Import legt **nur neue** Materialien an.
  Bestehende Materialien ändert er nicht.
- Die Spalte `location` nimmt den Standort als Pfad („Keller › Waschraum“, Teile mit „›“ getrennt) oder als einzelnen Namen.
  Ein einzelner Name gilt nur, wenn genau ein Standort so heißt; heißen mehrere so („Waschraum“ unter „Keller“ und unter „Garage“), meldet der Import die Zeile als mehrdeutig, und du gibst den ganzen Pfad an.
  Unbekannte Standorte legt der Import nicht an; die Zeile wird übersprungen.
  Der Export schreibt immer den ganzen Pfad.
- Nach dem Import steht eine Zusammenfassung da, zum Beispiel „12 von 14 Zeilen angelegt, 2 übersprungen“.
  Eine Tabelle nennt für jede übersprungene Zeile die Zeile, die Spalte und das Problem.
  Korrigiere diese Zeilen und importiere die Datei erneut oder lege das Material von Hand an.
- Eine Datei darf höchstens 1000 Zeilen mit Material enthalten.
  Teile größere Bestände auf mehrere Dateien auf.
- Eine Datei aus dem Export lässt sich wieder importieren.
  Das Hochkomma („'“), das der Export vor einen Text setzt, der mit „=“, „+“, „-“ oder „@“ beginnt, entfernt der Import wieder.
- Wird die Datei gar nicht gelesen, nennt kramr das mit einer Meldung.

## Export

Bestand und Buchungen lassen sich als CSV-Datei weitergeben, etwa für eine Auskunft an eine Person.

Den **Bestand** exportierst du direkt in der Oberfläche, mit jeder Rolle:

1. Öffne die Bestandsübersicht und wähle im Menü „Weitere Aktionen“ die Aktion „Bestand exportieren (CSV)“.
2. Dein Browser lädt die Datei `kramr-bestand.csv` herunter.

Die Datei enthält alle Materialien, auch archivierte, eine Zeile je Material.
Sie ist in UTF-8 gespeichert (einer Schreibweise, die Umlaute richtig erhält) und mit Komma getrennt, damit sie dieselbe Form wie die Import-Vorlage hat.
Beginnt ein Text mit „=“, „+“, „-“ oder „@“ – auch erst nach einem Semikolon, etwa in der Liste der Positionen einer Buchung –, setzt der Export ein Hochkomma („'“) davor.
So liest die Tabellenkalkulation ihn als Text und führt keine Formel aus.
Excel und LibreOffice öffnen sie; ein deutsches Excel zeigt sie bei einem Doppelklick eventuell in einer einzigen Spalte, dann hilft „Daten → Aus Text/CSV“.

Die **Buchungen** exportierst du genauso, mit jeder Rolle:

1. Öffne die Buchungsübersicht und wähle im Menü „Weitere Aktionen“ die Aktion „Buchungen exportieren (CSV)“.
2. Dein Browser lädt die Datei `kramr-buchungen.csv` herunter.

Die Datei enthält alle Buchungen und Sperren, auch die stornierten und zurückgegebenen; die Filter der Übersicht gelten für sie nicht.
Archivierte Buchungen enthält sie nur für die Administration.
