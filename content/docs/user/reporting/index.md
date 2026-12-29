---
title: Fehler oder Feedback melden
description: Einen Fehler oder eine Rückmeldung direkt aus kramr senden, und was dabei übertragen wird.
audience: user
order: 55
---

# Fehler oder Feedback melden

Geht etwas schief oder fehlt dir etwas, meldest du es direkt aus kramr.
Du brauchst dafür kein weiteres Konto.
Den Menüpunkt gibt es nur, wenn der Betrieb eurer Installation ihn eingerichtet hat.
In der Demo gibt es ihn nicht.

## So meldest du etwas

1. Wähle oben in der Leiste „Fehler oder Feedback melden“, auf schmalen Bildschirmen im Menü deines Kontos.
2. Wähle „Fehler“ oder „Feedback“ und beschreibe, was passiert ist oder was du dir wünschst.
   Schreibe **keine Namen oder andere Angaben zu Personen** hinein.
3. Prüfe die Liste „Das wird gesendet“ und sende die Meldung ab.

Kann kramr eine Seite nicht laden, steht neben der Fehlermeldung die Schaltfläche „Fehler melden“.
Er öffnet dasselbe Formular, mit der Fehlerkennung (Request-ID), sofern es eine gibt; damit findet der Betrieb den Fehler im Log.

kramr stellt die Meldung in seine Warteschlange und sendet sie kurz darauf.
Deshalb steht danach dort, dass sie gesendet wird.
Eine Antwort bekommst du nicht, und du kannst die Meldung nicht zurückholen.
Je Konto gehen fünf Meldungen in zehn Minuten.

## Was gesendet wird

- ob es ein Fehler oder Feedback ist,
- dein Text,
- die Version von kramr,
- die Art der Seite, zum Beispiel `/bookings/:id`, ohne die Nummer der Buchung oder andere Kennungen,
- Browser und Betriebssystem in Kurzform, zum Beispiel „Firefox 141, Android“,
- der Zeitpunkt,
- bei einem Fehler die Fehlerkennung (Request-ID), sofern es eine gibt.

Mehr wird nicht gesendet: weder dein Name noch deine E-Mail-Adresse, weder der Name eurer Organisation noch die Adresse eurer Installation.
Die Meldung geht an eine Annahmestelle, die aus ihr einen Eintrag (Issue) im GitHub-Repository der kramr-Entwicklung macht.
Rechne damit, dass andere deinen Text lesen können.
