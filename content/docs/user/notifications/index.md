---
title: Posteingang und Benachrichtigungen
description: Die Glocke in der Kopfzeile, deine Einstellungen und die E-Mails an Anfragende und Ausleihende.
audience: user
order: 50
---

# Posteingang und Benachrichtigungen

## Die Glocke

Nutzer mit der Rolle Administration oder Sachbearbeitung sehen in der Kopfzeile eine Glocke.
Die Zahl daran sind deine ungelesenen Benachrichtigungen.

- Ein Klick öffnet die letzten Einträge.
  „Alle anzeigen“ führt auf die Seite „Benachrichtigungen“.
- Ein Eintrag nennt das Ereignis und die Buchung, zum Beispiel eine anstehende Abholung, eine überfällige Rückgabe, einen Konflikt oder eine neue Buchung.
  Den Namen der ausleihenden Person nennt er nie.
- Ein Klick auf einen Eintrag springt zur Buchung und markiert ihn als gelesen.
  „Alle als gelesen markieren“ erledigt alle auf einmal.
- Gelesene Einträge verschwinden nach 30 Tagen, ungelesene nach 180 Tagen.
- Die Glocke fragt etwa einmal pro Minute nach.
  Es gibt kein sofortiges Anzeigen und keine Mitteilungen des Browsers.

Wer eine Benachrichtigung erhält, folgt aus der Rolle und der Zuständigkeit für die Buchung.
Die Administration kann zusätzlich einstellen, dass die Person, die eine Buchung angelegt hat, oder alle Administratoren benachrichtigt werden.

## Selbst einstellen, was du bekommst

In deinem Profil schaltest du je Ereignis und getrennt für **Posteingang** und **E-Mail** ein oder aus, was du selbst erhältst.
Vorgabe ist überall an.

- Es lässt sich nur einstellen, was dir nach deiner Rolle und Zuständigkeit zusteht.
- Deine Wahl gilt nur für deine eigene Zustellung.
  Adressen ohne Konto bleiben davon unberührt, ebenso der Webhook der Organisation (eine Meldung an ein anderes System, etwa einen Chat).
- Bei „Überfällige Rückgabe“ und „Konflikt nach Schaden oder Verlust“ warnt dich ein Hinweis: Schaltest du sie aus, erfährst du davon nichts mehr.

Erinnerungen und Prüfungen auf überfällige Rückgaben laufen einmal täglich am Morgen.

## Welche E-Mails Anfragende und Ausleihende bekommen

Diese E-Mails gehen nach außen, nicht an dich.
Jede geht sofort mit der Aktion in die Warteschlange.

| E-Mail | Auslöser |
| --- | --- |
| Link zur Anfrage (selbst angefordert) | Die anfragende Person fordert in der Einbettung den Link an |
| Link zur Anfrage (ausgestellt) | Die Sachbearbeitung stellt einen Anfrage-Link aus und sendet ihn per E-Mail |
| Anfrage übernommen | Die Sachbearbeitung übernimmt eine eingereichte Anfrage |
| Anfrage abgelehnt | Die Sachbearbeitung lehnt eine eingereichte Anfrage ab |
| Buchung genehmigt (Leihschein) | Die Sachbearbeitung genehmigt eine Ausleihe in einem Tarif |
| Buchung geändert (neuer Leihschein) | Die Sachbearbeitung wählt „Ausleihende informieren“ nach einer Änderung |
| Zusatzkosten erfasst | Die Sachbearbeitung wählt „Ausleihende informieren“ nach einer Änderung |
| Buchung storniert | Die Sachbearbeitung storniert eine Ausleihe, für die ein Leihschein festgelegt wurde |

Die E-Mail an eine Ansprechperson beschreibt [Ansprechpersonen und Rücksprache](../consultation/index.md#was-die-ansprechperson-bekommt).
