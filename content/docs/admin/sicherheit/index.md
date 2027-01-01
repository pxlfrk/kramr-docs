---
title: Sicherheit
description: Das Sicherheitsmodell von kramr und was du als Betreiber dafür einrichten musst.
audience: admin
order: 40
---

# Sicherheit

Diese Seite beschreibt, wie kramr Zugang, Daten und öffentliche Seiten schützt.
Sie sagt auch, was davon in deiner Hand liegt.
Die Pflichten des Betreibers stehen am Ende als Checkliste.

## Anmeldung

kramr hat keine eigenen Passwörter.
Die Anmeldung läuft über OIDC bei einem Anbieter deiner Wahl, siehe [Anmeldung und Rollen](../configuration/anmeldung-und-rollen.md).
Damit gelten die Regeln deines Anbieters für Passwörter, zweiten Faktor und Sperren.

- **Zugriff beim Anbieter beschränken.** Sonst kann sich jedes Konto des Anbieters anmelden, nicht nur Mitglieder deiner Organisation.
  Es erhält zwar keine Rechte, legt aber ein Konto an.
- **Verschlüsselte Verbindung.** Die Adresse des Anbieters muss `https://` sein.
  Klartext erlaubt kramr nur für einen Anbieter auf demselben Rechner, gedacht für Tests.
  Jede andere `http://`-Adresse als Issuer oder als öffentliche Adresse (`KRAMR_SERVER_PUBLIC_URL`) lehnt kramr beim Start ab.
- **Begrenzung der Anmeldeversuche.** Die Anmelde-Routen haben ein eigenes Limit je Client-Adresse (`KRAMR_AUTH_RATE_LIMIT`), zusätzlich zum groben Limit deines Proxys.

## Sitzungen

Sitzungen liegen serverseitig in der Datenbank, nicht als Token im Browser.
Der Browser hält nur einen zufälligen Wert in einem Cookie.
Über `https://` trägt der Cookie das Präfix `__Host-`: Der Browser nimmt ihn nur an, wenn er verschlüsselt, ohne Domain-Angabe und für die ganze Adresse gesetzt wird, sodass eine Schwester-Subdomain (zum Beispiel `www.verein.de`) keinen gleichnamigen Cookie unterschieben kann.
Ein doppelt gesendeter Cookie gilt als nicht vorhanden.
Eine Sitzung endet nach acht Stunden ohne Aktivität oder sieben Tage nach der Anmeldung.
Beide Werte sind fest.
Ein Datenbank-Dump oder ein Backup enthält keine verwendbaren Anmeldungen.
Wie du alle Sitzungen einer Person sofort beendest, steht unter [Anmeldung und Rollen](../configuration/anmeldung-und-rollen.md).

## Rollen und Rechte

Es gibt vier Rollen: Kein Zugriff, ReadOnly, Staff und Admin.
Ein neues Konto beginnt immer ohne Zugriff.
Anmelden allein gibt keine Rechte.

- Jede Route der Anwendung legt ausdrücklich fest, wer sie aufrufen darf.
  Was nicht festgelegt ist, lehnt kramr ab.
- Die Rechte prüft der Server.
  Die Oberfläche blendet nur aus, was ohnehin abgelehnt würde.
- Die Rolle liest kramr bei jeder Anfrage frisch aus der Nutzerverwaltung (kurz im Cache, etwa eine Minute).
  Ein Rechteentzug wirkt also binnen etwa einer Minute.
- Im Gruppenmodus kommt die Rolle aus dem Anbieter und aktualisiert sich nur bei der Anmeldung.
  Ein Rechteentzug wirkt dort nach `KRAMR_OIDC_ROLES_REFRESH_MINUTES`, standardmäßig nach 60 Minuten.
  Wähle die Frist so kurz, wie dein Anbieter eine stille Neuanmeldung zulässt.
  Für ein Kalender-Abo gelten stattdessen 30 Tage, siehe [Externe Kalender](../configuration/externe-kalender.md#abos-des-buchungskalenders).

## Reverse Proxy und TLS

kramr ist nie direkt aus dem Internet erreichbar.
TLS endet an deinem Reverse Proxy, siehe [Reverse Proxy](../installation/reverse-proxy.md).
Dort liegt auch das grobe Rate-Limit.

`KRAMR_SERVER_TRUST_PROXY` entscheidet, ob kramr den Headern `X-Forwarded-*` vertraut:

- **Hinter einem Proxy `true`.** Sonst sieht kramr für alle Besucher die Adresse des Proxys.
  Das Rate-Limit und die Logs behandeln dann alle als einen Client.
- **Ohne Proxy `false`.** Sonst kann jeder Client seine Adresse und das Protokoll selbst bestimmen und damit das Rate-Limit umgehen.
- Der Proxy muss `X-Forwarded-For`, `X-Forwarded-Proto` und `X-Forwarded-Host` korrekt setzen und fremde Werte überschreiben.
- Eine IPv6-Adresse zählt kramr als ihr ganzes /64-Netz, weil ein Client darin beliebig die Adresse wechseln kann.
  Hinter einem Proxy gilt das für die weitergegebene Client-Adresse.
- Eine Abweisung durch das Limit steht je Client und Zeitfenster nur einmal im Log.

Die Datenbank hat keinen veröffentlichten Port.
Das soll so bleiben.

## Schutz vor fremden Schreibanfragen

Das Cookie der Sitzung schützt vor Anfragen von fremden Websites, nicht vor Anfragen von einer Schwester-Adresse derselben Organisation, etwa `www.verein.de` an `kramr.verein.de`.
Deshalb weist kramr jede schreibende Anfrage unter `/api` ab, die der Browser als fremd kennzeichnet.
Dazu liest es `Sec-Fetch-Site`; fehlt die Zeile, vergleicht es `Origin` mit `KRAMR_SERVER_PUBLIC_URL`.
Fehlen beide, lässt kramr die Anfrage durch: Ein Browser sendet sie bei einem solchen Angriff immer, Skripte und Werkzeuge gegen die API bleiben möglich.
Die öffentlichen Routen unter `/api/public/*` sind ausgenommen, weil Einbettungen auf fremden Websites sie aufrufen.

Das verlangt zwei Dinge von dir:

- **`KRAMR_SERVER_PUBLIC_URL` ist die Adresse, unter der die Leute kramr öffnen.** Bei einem Browser ohne `Sec-Fetch-Site` weist kramr sonst die eigene Oberfläche ab.
- **Der Proxy reicht `Origin` und `Sec-Fetch-Site` unverändert durch.** Er darf sie nicht entfernen oder umschreiben.

## Sicherheits-Header

Die Anwendung setzt selbst eine strenge Content-Security-Policy und weitere Header: Rahmen von fremden Seiten sind ausgeschlossen, Inhalte ohne erlaubte Herkunft werden nicht geladen, HSTS gilt ein Jahr einschließlich Subdomains.
Eine `Permissions-Policy` schaltet Kamera, Mikrofon, Standort und weitere Browser-Funktionen ab, die kramr nicht nutzt.
Antworten der API (`/api`, außer `/api/public`) bleiben nicht im Browser-Cache, damit Personendaten nicht auf einem geteilten Rechner liegen bleiben.
Die Oberfläche kommt aus derselben Adresse wie die API, deshalb gibt es keine CORS-Freigabe.

Dein Proxy darf diese Header nicht überschreiben oder ersetzen.
Für `/embed/*` darf er insbesondere weder `X-Frame-Options` noch eine eigene `Content-Security-Policy` setzen.

## Öffentliche Seiten und Einbettung

Ohne Anmeldung erreichbar sind nur die Seiten unter `/embed/*`, die öffentlichen API-Routen unter `/api/public/*`, die Anmelde-Routen und `/healthz`.
Die Sachbearbeitung der Anfragen ist nicht öffentlich.

- **Katalog:** Eine Einbettung zeigt nur Material, das als online sichtbar markiert ist, und nur Parameter, die als öffentlich gelten.
  Standorte, interne Parameter, Buchungen und Kontakte erscheinen nie.
  Einzeleinheiten erscheinen mit ihrer Bezeichnung und ihrem Zustand im Materialdetail und in einer Anfrage; wähle deshalb Bezeichnungen ohne Personenbezug, etwa „Nr. 3“ statt „Zelt der Familie Müller“.
  Der Katalog einer Einbettung ist für jeden lesbar, der ihre Kennung kennt.
  Markiere deshalb nur Material als online sichtbar, das jeder sehen darf.
- **Allow-List:** Die Einstellung für die Website-Einbindung bestimmt, welche Websites eine Einbettung einrahmen dürfen.
  Sie schützt vor Clickjacking und ist keine Zugriffskontrolle.
  Leer heißt: keine fremde Website darf einbetten.
  Trage nur Websites ein, die du kontrollierst, jeweils mit Schema, Host und optional Port, ohne Pfad und ohne Platzhalter.
- **Begrenzung:** Die öffentlichen Routen haben getrennte Limits für Lesen und Schreiben je Client-Adresse, siehe [Umgebungsvariablen](../configuration/umgebungsvariablen.md).
  Ein verstecktes Feld und die Obergrenzen schützen vor Missbrauch.
  Einen externen Captcha-Dienst nutzt kramr nicht.
- **Links in Mails:** Der Link einer Buchungsanfrage, der Bestätigung des Leihscheins und der Rücksprache ist jeweils der einzige Zugang.
  Er ist lang und zufällig, befristet und lässt sich widerrufen.
  Ein unbekannter, abgelaufener oder widerrufener Link antwortet immer gleich, sodass niemand erfährt, ob es ihn gibt.
  Antworten dazu werden nie gecacht, und die Anwendung schreibt keine Pfade ins Log.
- **Kalender-Abo:** Die Adresse, unter der eine Kalender-App Termine abruft, ist ebenfalls ein geheimer Link.
  Sie läuft nicht ab, endet aber mit einer neuen Adresse oder mit dem Abo, ruht ohne Rolle der Person und zeigt keine Kontaktdaten.
  Siehe [Externe Kalender](../configuration/externe-kalender.md#abos-des-buchungskalenders).
- **Was du beisteuern musst:** Dein Proxy darf diese Links nicht protokollieren, weder im Access- noch im Error-Log.
  Siehe [Reverse Proxy](../installation/reverse-proxy.md), Anforderung 5.
- **E-Mails:** Die Anfrage beginnt mit einer Mail an die angegebene Adresse.
  Damit wird die Adresse bestätigt, und die Antwort verrät nie, ob eine Adresse schon bekannt war.
  Das erfordert funktionierenden Mailversand, siehe [Benachrichtigungen](../configuration/benachrichtigungen.md).

## Uploads

- **Material-Bilder:** Höchstens 10 MB, genau eine Datei je Anfrage.
  Die Anwendung prüft das Dateiformat und kodiert jedes Bild neu.
  Ausgeliefert wird nie das Original, sondern verkleinerte Fassungen.
  Das Original bleibt im Volume `uploads` und gehört ins [Backup](../backup/index.md).
- **Fotos bei Abholung und Rückgabe:** Dieselben Grenzen und Prüfungen wie bei Material-Bildern.
  kramr behält kein Original und liefert die Fotos nur an angemeldete Personen, siehe [Datenschutz](../datenschutz/index.md#fotos-bei-abholung-und-rückgabe).
- **Dokumente am Material:** Nur PDF, höchstens 10 MB, geprüft am Inhalt der Datei.
  kramr liefert die Datei immer als Download aus (`Content-Disposition: attachment`), nie zur Anzeige im PDF-Programm des Browsers.
  Angezeigt wird sie nur in kramrs eigener PDF-Anzeige, die das Dokument selbst zeichnet.
  **Auf Schadsoftware prüft kramr nicht**; hochladen dürfen nur angemeldete Personen ab Sachbearbeitung.
  Öffentlich ist ein Dokument nur, wenn es als „Auch online“ gekennzeichnet und das Material online sichtbar ist.
- **Logo der Organisation:** Nur Admins laden es hoch, als SVG (höchstens 256 KiB) oder PNG (höchstens 2 MB).
  Ein PNG wird neu kodiert und verkleinert.
  Ein SVG darf keine Skripte, keine Verweise nach außen und keine eingebetteten Bilder enthalten; eine Verletzung lehnt kramr ab.
  Ausgeliefert wird das Logo immer als Bild in einer abgeschotteten Umgebung, nie als Teil der Seite.
- **Proxy:** Das Body-Limit des Proxys muss mindestens 11 MB zulassen, sonst scheitern Uploads von Bildern und Dokumenten schon dort.

## Webhooks und ausgehende Verbindungen

Die Webhook-Adresse in den Einstellungen lehnt kramr beim Speichern ab, wenn sie offensichtlich auf ein internes Ziel zeigt: den eigenen Rechner, private und Link-Local-Adressbereiche (einschließlich der Metadaten-Adresse von Cloud-Anbietern), Carrier-Grade-NAT, NAT64, Multicast, reservierte Bereiche und die IPv6-Entsprechungen.
Das schützt vor einer versehentlich oder böswillig eingetragenen internen Adresse.
Es ist ein Grundschutz.
kramr prüft die Adresse auch vor jedem Versand erneut.
Entfernst du einen Host aus `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS`, bekommt er keine Zustellungen mehr; sie erscheinen als Fehlschläge, bis du den Host wieder einträgst und kramr neu startest.
Ein Hostname, der erst beim Senden auf eine interne Adresse zeigt, wird nicht erkannt.
Für die Adressen externer Kalender (ICS) gilt dieselbe Prüfung, eine Ausnahme gibt es dort nicht.
Lass deshalb nur Admins die Einstellungen ändern und vergib die Rolle sparsam.
Jede Änderung einer Einstellung hält kramr in der Änderungshistorie fest: wer, wann, welcher Schlüssel, alter und neuer Wert.
So lässt sich nachvollziehen, wann die Webhook-Adresse umgestellt wurde.

`KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` ist die bewusste Ausnahme für ein legitimes internes Ziel, zum Beispiel einen Chat-Server im selben Docker-Netz.
Trage dort nur Hosts ein, die du wirklich meinst.

Die Versionsprüfung auf der Einstellungsseite „Version und Updates“ fragt die Image-Registry (`ghcr.io`) nach den Tags des Images.
Du kannst sie abschalten, siehe [Einstellungen](../configuration/einstellungen.md).
Die [anonyme Nutzungsstatistik](../datenschutz/index.md#anonyme-nutzungsstatistik) ruft die Annahmestelle auf, aber nur, wenn sie eingeschaltet ist.

Ist `KRAMR_REPORT_INTAKE_URL` gesetzt, sendet kramr außerdem jede Meldung aus „Fehler oder Feedback melden“ an diese Annahmestelle.
Was dabei übertragen wird, steht unter [Datenschutzbegehren](../datenschutz/index.md#fehler-und-feedback-aus-kramr).

## Daten und Löschung

kramr löscht Kontakte nie, sondern anonymisiert sie.
Dieselbe Anonymisierung erfasst Historien-Einträge, Benachrichtigungen und Buchungsanfragen der Person.
Material wird archiviert, nie gelöscht.
Anonymisiert wird nie automatisch, nur auf Vorschlag durch die Sachbearbeitung.
Die festen Aufbewahrungsfristen und der Ablauf eines Begehrens stehen unter [Datenschutzbegehren](../datenschutz/index.md).
Datensicherungen enthalten Daten bis zu ihrer eigenen Löschung weiter; wäge das gegen die Aufbewahrungsdauer deiner Backups ab.

## Secrets und Container

- Zugangsdaten (Datenbank, OIDC-Secret, Mail, Schlüssel für Anfrage-Links) stehen nur in der Umgebung, nie in der Datenbank und nie im Image.
- Das Image läuft als Nicht-Root-Benutzer und enthält nur das Nötige.
  Es enthält weder Shell noch Compiler.
- Veröffentlichte Images werden vor der Freigabe auf bekannte Schwachstellen geprüft.
  Aktualisiere regelmäßig, siehe [Updates und Migrationen](../upgrades/index.md).
- Setze keine Variable mit Zugangsdaten in einer Datei, die in ein Repository gelangt.

## Sicherheitshinweise in der Anwendung

Welche deiner Einstellungen den Schutz absenken, zeigt kramr Admins auf der Einstellungsseite „Version und Updates“ im Abschnitt „Sicherheitshinweise“.
Beim Start schreibt es für dieselbe Liste je Punkt eine Warnung ins Log.
Ändern lässt sich dort nichts: Die Werte sind Umgebungsvariablen.

## Checkliste für Betreiber

- [ ] Zugriff beim OIDC-Anbieter auf die berechtigte Gruppe beschränkt.
- [ ] Anbieter-Adresse mit `https://`.
- [ ] `KRAMR_SERVER_TRUST_PROXY` passt zur Aufstellung (hinter einem Proxy `true`).
- [ ] Datenbank ohne veröffentlichten Port; die Anwendung nur über den Proxy erreichbar.
- [ ] Proxy überschreibt keine Sicherheits-Header, vor allem nicht für `/embed/*`, und reicht `Origin` und `Sec-Fetch-Site` unverändert durch.
- [ ] `KRAMR_SERVER_PUBLIC_URL` ist die Adresse, unter der die Leute kramr öffnen.
- [ ] Proxy protokolliert keine Links aus Mails (Anfrage, Leihschein, Rücksprache) und keine Adressen von Kalender-Abos.
- [ ] Body-Limit des Proxys mindestens 11 MB.
- [ ] Allow-List der Einbettung enthält nur eigene Websites.
- [ ] Nur Material, das jeder sehen darf, ist online sichtbar.
- [ ] Erster Administrator festgelegt und `KRAMR_AUTH_BOOTSTRAP_ADMIN_SUBJECT` wieder entfernt.
- [ ] Admin-Rolle sparsam vergeben.
- [ ] Backup mit Datenbank und Bildern läuft, Restore geprobt.
- [ ] Aktuelle Version im Einsatz.
