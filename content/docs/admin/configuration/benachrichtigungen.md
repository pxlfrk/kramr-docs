---
title: Benachrichtigungen
description: E-Mail und Webhook einrichten, Erinnerungen und Zustellung verstehen.
audience: admin
order: 24
---

# Benachrichtigungen

kramr kennt zwei Wege: **E-Mail** und **Webhook** (JSON per POST).
Versendet wird nie direkt bei der Änderung, sondern über eine Warteschlange in der Datenbank.
Ein Ausfall des Mailservers verliert daher nichts.
Buchungsanfragen von Websites funktionieren nur mit Mailversand, weil der Link zur Anfrage per E-Mail kommt.

## Einrichtung prüfen

Prüfe beide Wege direkt nach der Einrichtung unter *Verwaltung › System › Benachrichtigungen*, ohne auf die erste Erinnerung zu warten.

- **„Testmail senden“** schickt eine Mail an die Adresse deines eigenen Kontos, im Aussehen deiner Organisation.
- **„Test-Webhook senden“** schickt eine mit 🧪 beginnende Nachricht an das gespeicherte Ziel.
  Sie ist in einem echten Kanal für alle sichtbar, die dort mitlesen.
  Speichere eine Änderung am Ziel, bevor du testest.

An der Schaltfläche steht sofort, ob die Nachricht angenommen wurde, und sonst die Meldung des Mailservers oder der Status des Ziels.
Was die Meldungen bedeuten, steht unter [Fehlerbehebung](../troubleshooting/index.md#mails-kommen-nicht-an).
„Gesendet“ heißt, dass der Server die Nachricht angenommen hat; ob sie im Postfach ankommt, prüfst du dort.
Je Person sind fünf Tests in der Minute möglich.

## E-Mail

Der Zugang zum Mailserver steht nur in Umgebungsvariablen, siehe [Mail und Webhook](umgebungsvariablen.md#mail-und-webhook).
Ohne `KRAMR_NOTIFICATION_SMTP_HOST` ist der Mailversand aus; die Anwendung startet trotzdem.
Sobald ein Mailserver gesetzt ist, ist auch `KRAMR_NOTIFICATION_SMTP_FROM` Pflicht.

Die Mails an die Sachbearbeitung zu einer Buchung enden mit der Schaltfläche „Buchung öffnen“.
Im Klartext steht dieselbe Adresse darunter.
Eine Adresse ohne Konto in kramr, etwa auf der Liste der ständigen Empfänger oder als zusätzlicher Empfänger einer Buchung, bekommt die Mail ohne Schaltfläche und Adresse, weil sie die Buchung nicht öffnen kann.

### Verschlüsselte Verbindung

kramr schickt Zugangsdaten und Mails nur verschlüsselt an den Mailserver.
Bei `KRAMR_NOTIFICATION_SMTP_SECURE=true` ist die Verbindung von Anfang an verschlüsselt.
Sonst verlangt kramr, dass der Server die Verbindung per STARTTLS verschlüsselt.
Bietet er das nicht an, scheitert der Versand.
kramr versucht jede Mail fünfmal innerhalb von knapp anderthalb Stunden.
Korrigierst du die Einstellung in dieser Zeit, gehen die wartenden Mails von selbst raus.
Danach ist eine Mail endgültig fehlgeschlagen: Sie steht mit der Fehlermeldung in der Übersicht der fehlgeschlagenen Benachrichtigungen und wird nicht erneut gesendet.
Prüfe deshalb vor der Aktualisierung von einer älteren Version, ob dein Mailserver STARTTLS anbietet.

Ein Relay ohne Verschlüsselung, etwa ein Postfix im selben Docker-Netz, verlangt eine ausdrückliche Entscheidung: `KRAMR_NOTIFICATION_SMTP_REQUIRE_TLS=false`.
kramr schreibt dann beim Start eine Warnung ins Log.
Nutze das nur in einem Netz, dem du vertraust.

## Webhook

Das Ziel und die Auswahl der Ereignisse stellt ein Admin unter *Verwaltung › System › Benachrichtigungen* ein.
Beim Speichern lehnt kramr offensichtlich interne Ziele ab (lokale Adressen, private Netze).
Für ein bewusst internes Ziel, etwa einen Chat-Dienst im selben Docker-Netz, trägt der Betreiber den Host in `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` ein (kommagetrennt).
Das ist eine Ausnahme, keine allgemeine Freigabeliste.

kramr schickt je Ereignis einen POST mit genau einem Feld, `text`, auf Deutsch.
Der Text beginnt mit einem Symbol für das Ereignis, es folgen Betreff und Einzelheiten, und die letzte Zeile ist die Adresse der Buchung:

```json
{
  "text": "🆕 Neue Buchung B27-42\n\nEine neue Buchung wurde angelegt.\n\nBuchung: B27-42\nZeitraum: 10.06.2027, 08:00 – 12.06.2027, 18:00\nAusleihende: Hanna Müller\nMaterial: Gaskocher (3)\nZuständig: Sam Weber\n\nhttps://kramr.example.org/bookings/3f2c…"
}
```

Die Adresse baut kramr aus `KRAMR_SERVER_PUBLIC_URL`.
Sie steht ohne Markdown-Auszeichnung da, damit sie in jedem Ziel lesbar bleibt.
Namen von Ausleihenden, Material und zuständigen Personen tragen ein unsichtbares Zeichen hinter `@` und `<` und zwischen `]` und `(`, damit ein Name keinen Kanal anpingt und keinen Link setzt.

| Symbol | Ereignis |
| --- | --- |
| 🆕 | Buchung angelegt |
| ⏰ | Erinnerung vor der Abholung |
| ⚠️ | Überfällige Rückgabe |
| 🔀 | Konflikt bei einer Buchung oder durch eine Bestandsminderung |
| ✅ | Buchung trotz Konflikt genehmigt |

Eine Nachricht entsteht nur, wenn das Ereignis mindestens einen Mail-Empfänger hat.
Die Bestandsminderung meldet kramr je Prüflauf in einer Nachricht mit allen betroffenen Buchungen und je einer Adresse.
Eine Buchung, die dabei in Konflikt geraten ist, erscheint nur in dieser Nachricht und nicht zusätzlich als eigene 🔀-Nachricht.

### Rocket.Chat

1. In Rocket.Chat unter *Administration › Integrationen* einen **eingehenden Webhook** für den gewünschten Kanal anlegen und dessen Adresse kopieren.
2. Die Adresse als `notification.webhook_url` in den Einstellungen eintragen.
3. Läuft Rocket.Chat im selben Docker-Netz oder unter einer privaten Adresse, den Host zusätzlich in `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` eintragen, sonst lehnt kramr das Ziel beim Speichern ab.

Microsoft Teams ist nicht unterstützt.
Teams erwartet eine Adaptive Card statt eines einfachen `text`-Feldes.

## Erinnerungen an Ausleihende

Unter *Verwaltung › System › Benachrichtigungen* schaltest du ein, dass kramr Ausleihende selbst per E-Mail erinnert: vor der Abholung, vor der Rückgabe und bei überfälliger Rückgabe.
Jeder Anlass hat seinen eigenen Schalter und seine eigene Zahl an Tagen; die Texte stehen unter *Verwaltung › Organisation › E-Mail-Texte*.
Alle drei sind zuerst aus.

- Überfällige Rückgaben erinnert kramr höchstens zweimal, danach nicht mehr.
  Schaltest du den Anlass ein, bekommen Ausleihen, die schon lange überfällig sind, keine E-Mail.
- Über den Webhook gehen diese Erinnerungen nicht.
- Die Ansprechperson steht nur mit den Angaben in der E-Mail, die für Außenstehende freigegeben sind, siehe [Ansprechpersonen](einstellungen.md#ansprechpersonen).
- Die Sachbearbeitung kann die Erinnerungen an einer einzelnen Buchung abschalten, siehe [Erinnerungen an Ausleihende](../../user/notifications/index.md#erinnerungen-an-ausleihende).

Nenne die Erinnerungen in der Datenschutzerklärung deiner Organisation, bevor du sie einschaltest.

## Erinnerungen an das Team

Unabhängig davon erinnert kramr das Team an eine Abholung: die zuständige Sachbearbeitung und alle, die zur Buchung benachrichtigt werden, per Mail, im Posteingang und über den Webhook.
Wie viele Tage vorher, stellst du auf derselben Seite unter „Erinnerungen an das Team“ ein.
Eine überfällige Rückgabe meldet kramr dem Team immer, einmal, beim ersten täglichen Job nach dem Rückgabetermin.
Die Erinnerungen an Ausleihende ändern daran nichts.

## Zeitplan

Erinnerungen vor der Abholung und Meldungen zu überfälligen Rückgaben werden einmal täglich gegen 7 Uhr (Europe/Berlin) geprüft.
Pro Buchung, Ereignis und Kalendertag wird höchstens einmal gesendet; ein Neustart sendet nichts doppelt.
Zur selben Zeit gehen die Erinnerungen an Ausleihende hinaus.
Die Zustellung der Warteschlange und die Bereinigung alter Einträge laufen nachts.
