---
title: Datenschutzbegehren
description: Löschung, Speicherbegrenzung und Auskunft für Kontakte und Buchungsanfragen, mit den festen Aufbewahrungsfristen.
audience: admin
order: 41
---

# Datenschutzbegehren

Rechtsgrundlage und Ablauf bei einem Begehren gehören in die Datenschutzerklärung deiner Organisation, nicht in die Software.
Diese Seite beschreibt, was kramr dafür bereithält.

## Löschbegehren

kramr löscht einen Kontakt nie, sondern **anonymisiert** ihn, weil Buchungen auf ihn verweisen.
Die Sachbearbeitung oder die Administration führt das aus, wie unter [Kontakte anonymisieren](../../user/anonymisation/index.md) beschrieben; einen Eingriff in die Datenbank braucht es nicht.
Was die Anonymisierung zusätzlich erfasst:

- Die entfernten Angaben verschwinden auch aus der Historie der zugehörigen Buchungen, ohne Rücksicht auf Groß- und Kleinschreibung.
  Für jede betroffene Buchung vermerkt die Historie ohne Einzelheiten, dass Kontaktdaten entfernt wurden.
- In den Freitexten der Buchungen ersetzt kramr sie durch „[redacted]“: in Bemerkung, Stornogrund, Erlassgrund, den Notizen zu Rückgaben, den Bezeichnungen der Zusatzkosten, den Vermerken zur Rücksprache und den Antworten der Ansprechperson.
  Was der Text sonst enthält, bleibt stehen.
  Würde ein Text durch das Ersetzen länger als sein Feld erlaubt, kürzt kramr sein Ende und setzt „…“ dahinter; ein Kontaktwert bleibt nie stehen, und die Anonymisierung gelingt trotzdem.
- Die zusätzlichen Empfänger einer Buchung werden gelöscht, sobald die Buchung zurückgegeben oder storniert ist, und auch aus der Historie der Buchung entfernt.
  Offene Buchungen behalten sie bis dahin, damit Erinnerungen noch ankommen.

Die Aktion ist nicht umkehrbar.

## Leihscheine und Bestätigungen

Ist eine Ausleihe genehmigt worden, hat kramr ihren Leihschein als Revision festgehalten, und ein Kontakt kann ihn bestätigt haben.
Beim Anonymisieren ersetzt kramr darin Name und E-Mail-Adresse des Kontakts, ebenso seine Angaben in den Bezeichnungen der Zusatzkosten und in Vermerken zu einer Bestätigung vor Ort.
Als Nachweis bleiben die Buchungsnummer, der Zeitpunkt, die Fassung der Ausleihbedingungen und die Prüfsumme auf dem Leihschein.
Die Prüfsumme bleibt dieselbe wie bei der Genehmigung; sie beweist daher nicht mehr den Inhalt, sondern nur noch, dass es diesen Leihschein gab.
Die Bestätigungslinks der Person enden mit der Anonymisierung, auch an Buchungen, die inzwischen jemand anderem gehören; ein Link der früheren Person bleibt dagegen gültig, wenn nur die neue Person anonymisiert wird.
kramr löscht dabei nichts.
Wie lange die Organisation Nachweise aufbewahrt, legt sie selbst fest und lässt es rechtlich prüfen; der Hinweis dazu steht unter [Ausleihbedingungen](../configuration/einstellungen.md#ausleihbedingungen).

## Rücksprache

Die Zusammenfassung, die kramr einer Ansprechperson per Mail schickt, nennt die ausleihende Person mit Name, Organisation, Telefon und E-Mail.
Beim Anonymisieren ersetzt kramr diese Angaben in der Zusammenfassung jeder Anfrage, die für diese Person gesendet wurde, auch wenn die Buchung inzwischen jemand anderem gehört.
Der Link der Antwortseite bleibt, zeigt dann aber nur den anonymisierten Namen.
Anfragen, die für eine frühere Person gesendet wurden, bleiben unverändert, wenn die neue Person anonymisiert wird.

## Speicherbegrenzung

Kontakte ohne neue Buchung seit einer einstellbaren Frist listet *Kontakte › Inaktive Kontakte* als Vorschlag.
Die Frist beträgt standardmäßig drei Jahre und ist in Tagen einstellbar, siehe [Einstellungen](../configuration/einstellungen.md).
Anonymisiert wird nie automatisch, sondern nur durch die Sachbearbeitung.
Gehe die Liste regelmäßig durch, zum Beispiel einmal im Jahr.

## Fotos bei Abholung und Rückgabe

Die Sachbearbeitung kann bei der Abholung und bei der Rückgabe Fotos vom Material aufnehmen, zum Beispiel von einem Schaden.
kramr speichert davon nur zwei verkleinerte Fassungen ohne Metadaten wie Aufnahmeort oder Gerät und löscht die hochgeladene Datei gleich nach der Verarbeitung.
Die Fotos sehen nur angemeldete Personen mit Lesezugriff, bei einer archivierten Buchung nur Admins; auf der Website und in E-Mails erscheinen sie nie.

kramr löscht sie endgültig:

- **24 Stunden** nach dem Hochladen, wenn niemand die Abholung oder Rückgabe dazu erfasst hat,
- **7 Tage** nach dem Entfernen; so lange lässt sich ein Foto zurückholen,
- **12 Monate** nach der vollständigen Rückgabe der Buchung; ein später nachgereichtes Foto zählt ab dem Nachreichen.
  Die Frist stellst du unter *Verwaltung › System › Funktionen* ein, `0` löscht nie.
  Fotos von beschädigtem oder verlorenem Material bleiben darüber hinaus, solange die Zahlung der Buchung offen ist.

Beim Anonymisieren eines Kontakts bleiben die Fotos bis zu dieser Frist.
Fotografiert deshalb nur das Material und keine Personen.
Der Vermerk bei der Abholung ist freier Text; kommt darin ein bekannter Wert des Kontakts vor, ersetzt ihn die Anonymisierung wie beim Vermerk der Rückgabe.
Wer die Fotos nicht braucht, schaltet sie auf derselben Seite aus, für Abholung und Rückgabe getrennt: Vorhandene Fotos sind dann verborgen, und die Frist läuft weiter.
Den Startwert vor der ersten Änderung setzen `KRAMR_DEFAULT_BOOKING_PHOTOS_PICKUP_ENABLED`, `KRAMR_DEFAULT_BOOKING_PHOTOS_RETURN_ENABLED` und `KRAMR_DEFAULT_BOOKING_PHOTOS_RETENTION_MONTHS`, siehe [Umgebungsvariablen](../configuration/umgebungsvariablen.md).

## Auskunftsbegehren

Einen eigenen Auskunftsbericht gibt es nicht.
Die Angaben zu einer Person stehen im Kontakt und in dessen Buchungen.
Für die Weitergabe steht der [CSV-Export](../../user/export-and-import/index.md#export) der Buchungen zur Verfügung.
Geht ein Begehren darüber hinaus, bedienst du es über deinen Zugriff auf die Datenbank.

## Benachrichtigungen

Der Text einer Benachrichtigung nennt die ausleihende Person.
Beim Anonymisieren eines Kontakts löscht kramr deshalb in derselben Transaktion alle Benachrichtigungen zu seinen Buchungen, auch ausstehende.
Bekommt eine Buchung einen anderen Kontakt, löscht kramr die [Erinnerungen](../configuration/benachrichtigungen.md#erinnerungen-an-ausleihende), die an den bisherigen gingen.
Ein täglicher Job (gegen 03:45 Uhr Europe/Berlin) löscht versendete und endgültig fehlgeschlagene Benachrichtigungen nach **180 Tagen**.
Der Wert ist fest.

## Fehler und Feedback aus kramr

Ist `KRAMR_REPORT_INTAKE_URL` gesetzt, können angemeldete Personen ab der Rolle Nur-Lesen [Fehler oder Feedback melden](../../user/reporting/index.md).
Ohne die Variable gibt es weder den Menüpunkt noch den Versand.
Bei `KRAMR_ENVIRONMENT=demo` bleibt die Funktion aus.

Gesendet werden nur die Art der Meldung, der Freitext, die Version von kramr, das Muster der Seite ohne Kennungen, Browser und Betriebssystem in Kurzform, der Zeitpunkt und bei einem Fehler die Fehlerkennung (Request-ID).
Das Formular zeigt jedes dieser Felder vor dem Absenden.
Name, E-Mail-Adresse, Organisation und Adresse eurer Installation sind nicht dabei.
Der Freitext kann trotzdem Angaben zu Personen enthalten, auch wenn das Formular darum bittet, keine hineinzuschreiben.

Empfänger ist die Annahmestelle unter der eingetragenen Adresse.
Die Annahmestelle von kramr.de ist unter `https://intake.kramr.de` erreichbar.
Sie legt aus jeder Meldung einen Eintrag (Issue) im Repository der Entwicklung von kramr an, das bei GitHub liegt; gleiche Fehler sammelt sie als Kommentare an einem Eintrag, höchstens zehn am Tag; weitere verwirft sie.
Sie speichert selbst keine Meldung und protokolliert weder den Text noch eine IP-Adresse.
Damit sie niemand mit Anfragen überlastet, zählt sie, wie viele Anfragen je Absender in einer Stunde kommen.
Als Merkmal dafür dient nicht die IP-Adresse selbst, sondern ein daraus berechneter Hash (HMAC-SHA-256; bei IPv6 aus dem /64-Netz).
Der Schlüssel dazu ist zufällig, liegt nur im Arbeitsspeicher und entsteht bei jedem Start des Dienstes neu.
Hash und Zähler liegen ebenfalls nur im Arbeitsspeicher und werden nach spätestens 65 Minuten gelöscht.
Die Einträge bleiben in der Fehlerverwaltung, bis der Betreiber von kramr.de sie löscht.
Wie bei jeder Verbindung sieht sie dabei die IP-Adresse eures Servers, nicht die der meldenden Person.
Bei Instanzen im [Hosting über kramr.de](../hosting/index.md) ist die Funktion eingeschaltet.
Wenn ihr sie einschaltet, nennt Inhalt und Empfänger in der Datenschutzerklärung eurer Organisation.

kramr speichert dazu keine Angabe, wer gemeldet hat.
Der Text liegt nur so lange in der Warteschlange, bis die Meldung gesendet ist; scheitert der Versand endgültig, löscht kramr ihn ebenfalls.
Ins Log schreibt kramr ihn nicht.

## Buchungsanfragen von der Website

Eine Anfrage von der Website trägt Name, E-Mail-Adresse, Handynummer und Gruppe der anfragenden Person, bevor es einen Kontakt gibt.
Ein täglicher Job (gegen 03:50 Uhr Europe/Berlin) räumt auf:

- Abgelaufene offene Anfragen setzt er auf „Verfallen“.
- Nicht übernommene Anfragen (abgelehnt, zurückgezogen, verfallen) **löscht** er **90 Tage** nach ihrem Abschluss vollständig.
- Übernommene Anfragen **anonymisiert** er **30 Tage** nach der Übernahme.
  Die Angaben stehen dann im Kontakt und in der Buchung.

Die Fristen sind fest.
Der Link einer Anfrage gilt bis 30 Tage nach der Entscheidung, höchstens 180 Tage ab Erstellung.
Ein nie geöffneter Link, den eine Person selbst angelegt hat, gilt 7 Tage.
Die E-Mail mit dem Link liegt bis zum Versand im Klartext in der Warteschlange und wird danach gelöscht.
Wer einen Kontakt anonymisiert, löscht oder anonymisiert in demselben Vorgang dessen Anfragen.

## Adresse eines Standorts

Ein Standort kann eine Adresse tragen, zum Beispiel wenn Material bei einem Mitglied zu Hause lagert.
Die Adresse steht in der gedruckten Packliste jeder Buchung, die Material von diesem Standort enthält, und ist für alle Rollen sichtbar, die Standorte lesen.
Auf der Website, in der Einbindung und in den E-Mails zu Anfragen erscheint sie nie.
Trage bei einer Privatadresse nur ein, was die Person dafür freigegeben hat; ein ausgedrucktes Blatt lässt sich nicht zurückholen.
Die Bemerkung zu einem Standort bleibt intern und steht nicht in der Packliste.

## Anonyme Nutzungsstatistik

kramr kann einmal täglich einen anonymen Bericht über Version und grobe Größe der Installation an die Annahmestelle von kramr.de senden.
Selbst betrieben ist das **ab Werk aus**; bei Installationen, die über kramr.de gehostet werden, ist es ab Werk an.
Ein Admin schaltet es unter *Verwaltung › System › Version und Updates* jederzeit ab und ein; dort steht auch der Bericht genau so, wie er gesendet wird, und wann er zuletzt ging.
Bei `KRAMR_ENVIRONMENT=demo` wird nie gesendet.
Spielst du die Datenbank in eine zweite Installation ein, etwa zum Testen, schalte die Statistik dort aus: Sonst senden beide unter derselben Instanz-ID.

**Inhalt:**

- die Version von kramr und eine Schema-Version des Berichts,
- eine zufällige Instanz-ID aus 12 Zeichen,
- ob die Rollen lokal oder aus OIDC-Gruppen kommen,
- als Stufe (0, 1–5, 6–20, 21–50, 51–100, 101–200, 201–1000, über 1000): alle Nutzerkonten, die in den letzten 30 Tagen angemeldeten, die nicht archivierten Materialien und Einzelstücke, die Ausleihen ohne stornierte (ohne Sperren) und die davon in den letzten 30 Tagen angelegten,
- die Namen der eingeschalteten Funktionen ohne deren Werte: `amosweb`, `booking_pickup_photos` (Fotos bei der Abholung, ab Werk an), `booking_return_photos` (Fotos bei der Rückgabe, ab Werk an), `borrower_reminders` (Erinnerungen an Ausleihende), `calendar_subscriptions` (Kalender-Abos, ab Werk erlaubt), `embeds` (Website-Einbindung), `external_calendars`, `lending_terms` (veröffentlichte Ausleihbedingungen), `mail` (SMTP eingerichtet), `webhook`.

Nie dabei sind Domain oder Hostname, Namen, E-Mail-Adressen, Texte, Inhalte von Buchungen oder Kontakten und genaue Zahlen.

**Empfänger** ist der Betreiber von kramr.de, ab Werk unter `https://intake.kramr.de`; mit `KRAMR_TELEMETRY_URL` lässt sich das Ziel ändern.
Die Annahmestelle hält je Instanz-ID nur den letzten Bericht mit dem Tag seines Eingangs und löscht ihn nach 60 Tagen ohne neuen.
Der Betreiber sieht **Summen über alle Installationen und je Instanz-ID den einzelnen anonymen Bericht**.
Die täglichen Summen enthalten keine Instanz-ID und bleiben gespeichert.
Die Annahmestelle protokolliert keine IP-Adresse.
Wie sie zu viele Anfragen eines Absenders abwehrt, steht unter [Fehler und Feedback aus kramr](#fehler-und-feedback-aus-kramr).
Wie bei jedem Aufruf sieht der Empfänger beim Verbindungsaufbau die IP-Adresse deines Servers.

**Abschalten:** den Schalter auf der Seite ausschalten; dabei wird auch die Instanz-ID verworfen.
Den Startwert vor der ersten Änderung setzt `KRAMR_DEFAULT_TELEMETRY_ENABLED`, siehe [Umgebungsvariablen](../configuration/umgebungsvariablen.md).
Enthält eine neue Version mehr Angaben, sendet eine Installation, auf der ein Admin die Statistik eingeschaltet hat, erst nach dessen Bestätigung wieder.
Kommt der Startwert aus der Umgebungsvariable und hat kein Admin den Schalter berührt, gilt der neue Umfang ohne Bestätigung.

## Was außerhalb von kramr bleibt

- Das Access- und das Error-Log des Reverse Proxys, siehe [Reverse Proxy](../installation/reverse-proxy.md), Anforderung 5.
- Das Postfach der anfragenden Person.
- Datensicherungen, die vor einer Löschung entstanden sind.
  Das gilt für jede Löschung, auch für Fotos.
  Wäge es gegen die Aufbewahrungsdauer deiner Backups ab, siehe [Backup](../backup/index.md).

Nenne in der Datenschutzerklärung deiner Organisation die Anfrage über die Website samt diesen Fristen.
Die Seite „Anfrage stellen“ zeigt sie den Anfragenden bereits in Kurzform.
