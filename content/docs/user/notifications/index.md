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

![Der geöffnete Posteingang unter der Glocke mit ungelesenen Meldungen zu Konflikten, fehlendem Bestand und neuen Buchungen](./notification-inbox-hell.webp)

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
Die Administration kann zusätzlich einstellen, dass die Person, die eine Buchung angelegt hat, oder alle Admins benachrichtigt werden.

## Selbst einstellen, was du bekommst

In deinem Profil schaltest du je Ereignis und getrennt für „Posteingang“ und „E-Mail“ ein oder aus, was du selbst erhältst.
Vorgabe ist überall an.

- Es lässt sich nur einstellen, was dir nach deiner Rolle und Zuständigkeit zusteht.
- Deine Wahl gilt nur für deine eigene Zustellung.
  Adressen ohne Konto bleiben davon unberührt, ebenso der Webhook der Organisation (eine Meldung an ein anderes System, etwa einen Chat).
- Bei „Überfällige Rückgabe“ und „Konflikt nach Schaden oder Verlust“ warnt dich ein Hinweis: Schaltest du sie aus, erfährst du davon nichts mehr.

Erinnerungen und die Prüfung auf überfällige Rückgaben laufen einmal täglich gegen 7 Uhr.

## Welche E-Mails Anfragende und Ausleihende bekommen

Diese E-Mails gehen nach außen, nicht an dich.
Jede geht sofort mit der Aktion in die Warteschlange, nur die Erinnerungen verschickt kramr am Morgen von selbst.

| E-Mail | Auslöser |
| --- | --- |
| Link zur Anfrage (selbst angefordert) | Die anfragende Person fordert in der Einbettung den Link an |
| Link zur Anfrage (ausgestellt) | Die Sachbearbeitung stellt einen Anfrage-Link aus und sendet ihn per E-Mail |
| Anfrage übernommen | Die Sachbearbeitung übernimmt eine eingereichte Anfrage |
| Anfrage abgelehnt | Die Sachbearbeitung lehnt eine eingereichte Anfrage ab |
| Buchung genehmigt (Leihschein) | Die Sachbearbeitung genehmigt eine Ausleihe in einem Tarif |
| Buchung geändert (neuer Leihschein) | Die Sachbearbeitung wählt „Ausleihende informieren“ nach einer Änderung an Zeitraum, Tarif, ausleihender Person, Positionen oder Beträgen |
| Zusatzkosten erfasst | Die Sachbearbeitung wählt „Ausleihende informieren“, und seit der letzten Mitteilung haben sich nur Zusatzkosten geändert |
| Buchung storniert | Die Sachbearbeitung storniert eine Ausleihe, für die ein Leihschein festgelegt wurde |
| Erinnerung an die Abholung | Die eingestellte Zahl an Tagen vor der Abholung einer genehmigten Ausleihe |
| Erinnerung an die Rückgabe | Die eingestellte Zahl an Tagen vor der Rückgabe |
| Rückgabe überfällig | Der Tag nach dem Rückgabetermin und noch einmal nach der eingestellten Zahl an Tagen |

### Erinnerungen an Ausleihende

Die drei Erinnerungen sind ausgeschaltet, bis ein Admin sie einschaltet.
Sie gehen nur bei Ausleihen in einem Tarif hinaus und nur, wenn am Kontakt eine E-Mail-Adresse steht.
Die E-Mail nennt Zeitraum, Material, Öffnungszeiten und Ansprechperson; vor der Rückgabe steht nur darin, was noch nicht zurück ist.

Trage Rückgaben deshalb zeitnah ein: Eine nicht erfasste Rückgabe gilt als überfällig, und die ausleihende Person bekommt eine Erinnerung, obwohl alles zurück ist.

Ist etwas anders abgesprochen, schaltest du die Erinnerungen für eine einzelne Buchung ab: in der Buchung unter „Mitteilungen“ mit dem Schalter „Erinnerungen senden“.
Das gilt sofort, steht in der Historie und ändert am Leihschein nichts.
Deine eigenen Benachrichtigungen zur Buchung laufen weiter.
Unter „Mitteilungen“ siehst du auch, welche Erinnerung wann hinausging.

Die E-Mail an eine Ansprechperson beschreibt [Ansprechpersonen und Rücksprache](../consultation/index.md#was-die-ansprechperson-bekommt).
