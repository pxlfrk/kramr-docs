---
title: Umgebungsvariablen
description: Die wichtigsten Umgebungsvariablen von kramr mit Bedeutung und Standardwert.
audience: admin
order: 21
---

# Umgebungsvariablen

Die [Produktivvorlage](https://kramr.de/downloads/production.env.example) enthält die Variablen, die du für den Betrieb setzt.
Diese Seite führt alle auf.
Echte Werte gehören nur in die `.env` auf dem Server.
Ungültige Werte führen zu einem Startabbruch mit einer klaren Meldung.

## Secrets als Dateien

Statt eines Werts in der `.env` kannst du ein Secret als Datei übergeben, etwa als [Docker-Secret](https://docs.docker.com/compose/how-tos/use-secrets/).
Dafür setzt du die Variable mit dem Zusatz `_FILE` auf den Pfad der Datei, zum Beispiel `KRAMR_OIDC_CLIENT_SECRET_FILE=/run/secrets/oidc_client_secret`.
Der Inhalt der Datei ist dann der Wert, ein abschließender Zeilenumbruch entfällt.

Das gilt für diese Variablen: `KRAMR_DB_URL`, `KRAMR_OIDC_CLIENT_SECRET`, `KRAMR_NOTIFICATION_SMTP_PASSWORD`, `KRAMR_SECRETS_KEY`, `KRAMR_REQUEST_LINK_KEY`, `KRAMR_AMOSWEB_APP_TOKEN` und `KRAMR_AMOSWEB_APP_KEY`.

- Setze je Secret nur eines von beiden.
  Sind Variable und Datei gesetzt, bricht der Start mit einer Meldung ab.
- Eine fehlende, nicht lesbare oder leere Datei bricht den Start ebenfalls ab.
  Die Meldung nennt die Variable und den Pfad, nie den Inhalt.
- Die Datei wird einmal beim Start gelesen.
  Nach einem Wechsel des Secrets startest du den Container neu.
- `KRAMR_DB_URL_FILE` enthält die fertige Verbindungs-URL.
  Anders als bei Compose baust du sie selbst aus Benutzer, Passwort und Datenbankname.
- Compose reicht `_FILE`-Variablen nur durch, wenn sie im `environment`-Block des Dienstes stehen.
  Ein Beispiel in einer eigenen Override-Datei:

```yaml
services:
  db:
    environment:
      POSTGRES_PASSWORD: ''
      POSTGRES_PASSWORD_FILE: /run/secrets/kramr_db_password
    secrets:
      - kramr_db_password
  app:
    environment:
      KRAMR_DB_URL: ''
      KRAMR_DB_URL_FILE: /run/secrets/kramr_db_url
      KRAMR_OIDC_CLIENT_SECRET: ''
      KRAMR_OIDC_CLIENT_SECRET_FILE: /run/secrets/kramr_oidc_client_secret
    secrets:
      - kramr_db_url
      - kramr_oidc_client_secret

secrets:
  kramr_db_password:
    file: /srv/kramr/secrets/db_password
  kramr_db_url:
    file: /srv/kramr/secrets/db_url
  kramr_oidc_client_secret:
    file: /srv/kramr/secrets/oidc_client_secret
```

Die mitgelieferte `compose.yaml` verlangt `KRAMR_OIDC_CLIENT_SECRET` und `KRAMR_DB_PASSWORD` weiterhin in der `.env`.
Mit dem Override erreichen beide Werte keinen Dienst mehr, ein Platzhalter in der `.env` genügt also.

- Die Datei `db_password` und die Datei `db_url` tragen dasselbe Passwort.
- Die Datenbank liest ihr Passwort nur bei der ersten Initialisierung; bei einer bestehenden Installation tragen beide Dateien das bisherige Passwort, erst danach kommt der Platzhalter in die `.env`.
- Die Datenbank liest die Datei als Benutzer `postgres` (UID 70), und ein Docker-Secret behält die Rechte der Datei auf dem Host: `chown 70 db_password && chmod 0400 db_password`.
- `KRAMR_DB_PASSWORD_FILE` gibt es nicht als Variable der Anwendung; die Datei geht an `POSTGRES_PASSWORD_FILE` des Datenbank-Images.

<!-- env-registry:start - generated from ops/env-registry.yaml, do not edit -->

## Pflicht im Compose-Betrieb

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_DB_NAME` | ja | - | Name der Datenbank. Kein Standardwert; der Stack startet lieber nicht, als mit einem eingebauten Namen zu laufen. |
| `KRAMR_DB_USER` | ja | - | Benutzer der Datenbank. |
| `KRAMR_DB_PASSWORD` | ja | - | Passwort der Datenbank. Kein Standardwert. Setze es vor dem ersten Start; die Datenbank behält das, mit dem sie angelegt wurde. Nur Buchstaben, Ziffern und `-` `.` `_` `~`, weil Compose es unkodiert in `KRAMR_DB_URL` setzt. |
| `KRAMR_IMAGE_TAG` | ja | - | Zu startende Version, zum Beispiel `1.2.1`. Kein Standardwert, nie `latest`. |
| `KRAMR_SERVER_PUBLIC_URL` | ja (mit Compose) | - | Externe Adresse der Anwendung. Basis der Redirect-URI `<Adresse>/api/auth/callback`. Compose verlangt sie, damit eine vergessene Adresse den Start verhindert. |
| `KRAMR_OIDC_ISSUER_URL` | ja | - | Issuer des OIDC-Anbieters, zeichengenau wie im `iss`-Claim (ein abschließender Schrägstrich bleibt erhalten). Alle weiteren Adressen ermittelt die Anwendung per Discovery. |
| `KRAMR_OIDC_CLIENT_ID` | ja | - | Client-ID der Anwendung beim Anbieter. |
| `KRAMR_OIDC_CLIENT_SECRET` | ja | - | Client-Secret der Anwendung. Steht nur in der Umgebung, nie in der Datenbank. |

## Server

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_SERVER_TRUST_PROXY` | nein | `false` (Vorlage: `true`) | `X-Forwarded-*` vertrauen. Hinter einem Proxy `true`, bei direkter Erreichbarkeit `false`, sonst kann ein Client seine Adresse und das Protokoll fälschen. |
| `KRAMR_SERVER_FORCE_HTTPS` | nein | `false` | HTTP auf die öffentliche Adresse umleiten. Normalerweise Aufgabe des Proxys. |
| `KRAMR_SERVER_BODY_LIMIT` | nein | `1mb` | Größe von JSON- und Formular-Anfragen; größere werden mit `413` abgelehnt. Bild-Uploads haben ein eigenes Limit von 10 MB je Datei. |
| `KRAMR_SERVER_PORT` | nein | `3000` | Port, auf dem die Anwendung im Container lauscht. Das Image setzt ihn; der Compose-Stack ändert ihn nicht. |
| `KRAMR_DB_URL` | ja (ohne Compose) | - | PostgreSQL-Verbindungsstring. Compose baut ihn aus `KRAMR_DB_NAME`, `KRAMR_DB_USER` und `KRAMR_DB_PASSWORD`. |
| `KRAMR_PUBLISH_PORT` | nein | `3000` | Port auf der Loopback-Adresse des Hosts, nur nötig, wenn der Proxy auf dem Host läuft. |
| `KRAMR_LOG_LEVEL` | nein | `info` | `fatal`, `error`, `warn`, `info`, `debug` oder `trace`. Wirkt nach einem Neustart des Containers. |
| `KRAMR_ENVIRONMENT` | nein | `production` | `production`, `development` oder `demo`. Bei `development` und `demo` zeigt die Oberfläche dauerhaft eine Leiste über der Kopfzeile und ein Präfix im Tab-Titel, damit niemand eine Test- oder Demoinstanz für die echte hält. Ein anderer Wert verhindert den Start. Wirkt nach einem Neustart des Containers. |
| `KRAMR_PATH_UPLOADS` | nein | im Image `/app/uploads` | Ort der Material-Bilder und Dokumente; im Compose-Stack das Volume `uploads`. Gehört ins Backup. |
| `KRAMR_TELEMETRY_URL` | nein | `https://intake.kramr.de` | Basisadresse der Annahmestelle für die anonyme Nutzungsstatistik; kramr hängt `/v1/usage` an. Nur `https://`, `http://` nur zum eigenen Rechner. Gesendet wird nur, wenn die Statistik eingeschaltet ist. |
| `KRAMR_UPDATE_IMAGE` | nein | `ghcr.io/pxlfrk/kramr` | Image (`Registry/Eigentümer/Name`, ohne Tag), dessen höchster Versions-Tag die Versionsprüfung mit der laufenden Version vergleicht. Forks tragen ihr eigenes ein. |
| `KRAMR_REPORT_INTAKE_URL` | nein | - | Basisadresse der Annahmestelle für Fehler und Feedback. Gesetzt, können angemeldete Personen ab Nur-Lesen Meldungen senden; leer bleibt die Funktion aus. Nur `https`, `http` nur für Loopback. Bei `KRAMR_ENVIRONMENT=demo` wird sie ignoriert. Was gesendet wird, steht unter [Datenschutzbegehren](../datenschutz/index.md#fehler-und-feedback-aus-kramr). |
| `KRAMR_SEARCH_RATE_LIMIT` | nein | `120` | Anfragen je angemeldetem Nutzer und Zeitfenster an die globale Suche in der Kopfzeile. |
| `KRAMR_SEARCH_RATE_WINDOW_SECONDS` | nein | `60` | Länge dieses Zeitfensters in Sekunden. |

## Anmeldung

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_OIDC_SCOPES` | nein | `openid profile email` | Angeforderte Scopes. Im Gruppenmodus den Scope ergänzen, der die Gruppen liefert. |
| `KRAMR_OIDC_ROLES_SOURCE` | nein | `local` | Quelle der Rollen: `local` (eingebaute Nutzerverwaltung) oder `groups` (OIDC-Gruppen). Ein Wechsel setzt beim Start alle Rollen um und beendet alle Sitzungen. |
| `KRAMR_OIDC_ROLES_GROUPS_CLAIM` | nein | `groups` | Name des Claims im ID-Token, der die Gruppen trägt. Nur im Gruppenmodus gelesen. |
| `KRAMR_OIDC_ROLES_GROUP_ADMIN` | im Gruppenmodus | - | Name der Gruppe, die auf die Rolle Admin abgebildet wird. Groß- und Kleinschreibung zählen. |
| `KRAMR_OIDC_ROLES_GROUP_STAFF` | nein | - | Gruppe für die Rolle Staff. |
| `KRAMR_OIDC_ROLES_GROUP_READ_ONLY` | nein | - | Gruppe für die Rolle ReadOnly. Zwei Rollen auf dieselbe Gruppe brechen den Start ab; wer keine gemappte Gruppe hat, bekommt keine Rechte. |
| `KRAMR_OIDC_ROLES_REFRESH_MINUTES` | nein | `60` | Nur im Gruppenmodus. Höchstalter einer Sitzung ab Anmeldung; danach ist eine neue Anmeldung nötig. Das ist die Frist, binnen der ein Rechteentzug beim Anbieter wirkt; ein Kalender-Abo endet erst nach 30 Tagen ohne Anmeldung. Ganze Zahl ab `5`. |
| `KRAMR_OIDC_TRUST_UNVERIFIED_EMAIL` | nein | `false` | Bei `true` übernimmt die Anmeldung die E-Mail-Adresse aus dem ID-Token auch dann, wenn der Anbieter sie nicht als bestätigt meldet (`email_verified` fehlt oder ist `false`). Nur setzen, wenn ausschließlich der Betreiber Konten und Adressen beim Anbieter anlegt und ändert, also weder Selbstregistrierung noch das Ändern der eigenen Adresse möglich ist. |
| `KRAMR_AUTH_BOOTSTRAP_ADMIN_SUBJECT` | nein | leer | `sub` des ersten Administrators, nur für die Ersteinrichtung. Im Gruppenmodus wirkungslos, für den Wechsel zurück auf `local` aber Pflicht. |
| `KRAMR_AUTH_RATE_LIMIT` | nein | `20` | Anfragen je Client und Zeitfenster auf den Anmelde-Routen. |
| `KRAMR_AUTH_RATE_WINDOW_SECONDS` | nein | `60` | Länge dieses Zeitfensters in Sekunden. |

Die Variablen für Rollen aus Gruppen stehen mit Beispiel unter [Anmeldung und Rollen](anmeldung-und-rollen.md).

## Öffentliche Anfragen (Einbettung)

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_PUBLIC_RATE_LIMIT_READ` | nein | `600` | Lesende Anfragen je Client-Adresse und Zeitfenster auf `/api/public/*`. Eine Seite der eingebetteten Materialliste sind eine Listen-Anfrage und bis zu 24 Vorschaubilder. |
| `KRAMR_PUBLIC_RATE_LIMIT_WRITE` | nein | `20` | Schreibende Anfragen je Client-Adresse und Zeitfenster, getrennt gezählt. |
| `KRAMR_PUBLIC_RATE_WINDOW_SECONDS` | nein | `60` | Länge des Zeitfensters beider Budgets in Sekunden. |

Ohne `KRAMR_SERVER_TRUST_PROXY=true` teilen sich alle Besucher die Adresse des Proxys und damit ein Budget.

## Mail und Webhook

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_NOTIFICATION_SMTP_HOST` | nein | - | Mailserver. Ohne diese Variable ist der Mailversand nicht eingerichtet; die Anwendung startet trotzdem. Die übrigen `KRAMR_NOTIFICATION_SMTP_*` wirken nur, wenn sie gesetzt ist. |
| `KRAMR_NOTIFICATION_SMTP_PORT` | nein | `587` | Port des Mailservers. |
| `KRAMR_NOTIFICATION_SMTP_SECURE` | nein | `false` | Verbindung von Anfang an verschlüsseln (üblich bei Port 465). |
| `KRAMR_NOTIFICATION_SMTP_REQUIRE_TLS` | nein | `true` | Ohne `KRAMR_NOTIFICATION_SMTP_SECURE` nur über STARTTLS senden; bietet der Server es nicht an, scheitert die Mail. Nur für ein Relay ohne Verschlüsselung im eigenen Netz auf `false` stellen; die Anwendung warnt dann beim Start. |
| `KRAMR_NOTIFICATION_SMTP_USER` | nein | - | Benutzer am Mailserver; leer für ein Relay ohne Anmeldung. |
| `KRAMR_NOTIFICATION_SMTP_PASSWORD` | nein | - | Passwort am Mailserver. |
| `KRAMR_NOTIFICATION_SMTP_FROM` | sobald der Mailserver gesetzt ist | - | Absenderadresse jeder ausgehenden Mail. |
| `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` | nein | leer | Kommagetrennte Hostnamen, die der Schutz der Webhook-Adresse zulässt. Die Einstellung lehnt sonst offensichtlich interne Ziele ab; diese Variable ist die bewusste Ausnahme für ein legitimes internes Ziel, zum Beispiel einen Chat-Server im selben Compose-Netz. Keine allgemeine Freigabeliste. |

Einrichtung und Fehlersuche stehen unter [Benachrichtigungen](benachrichtigungen.md).

## Weitere Secrets

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_REQUEST_LINK_KEY` | nein | - | 32 Zufallsbytes, Base64 (`openssl rand -base64 32`). Mit diesem Schlüssel legt die Anwendung ausgestellte Anfrage-Links verschlüsselt ab, damit die Kontakt-Detailansicht sie erneut kopieren kann. Ohne Schlüssel startet die Anwendung wie bisher, Links sind nur einmalig sichtbar und „Link kopieren“ erscheint nicht. Ein Wert, der keine 32 Bytes ergibt, bricht den Start ab. Bei einem Wechsel lassen sich bereits abgelegte Links nicht mehr kopieren; ausgegebene Links bleiben gültig. |
| `KRAMR_SECRETS_KEY` | nein | - | 32 Zufallsbytes, Base64 (`openssl rand -base64 32`). Mit diesem Schlüssel legt die Anwendung Secrets, die sie später wieder lesen muss, verschlüsselt in der Datenbank ab; heute den Mandantenschlüssel der amosWEB-Verbindung. Ohne Schlüssel startet die Anwendung, das amosWEB-Modul lässt sich aber nicht einschalten. Ein Wert, der keine 32 Bytes ergibt, bricht den Start ab. Den Schlüssel zusammen mit der Umgebung sichern, bevor das Modul eingeschaltet wird; bei einem Wechsel oder Verlust lässt sich die Verbindung nur in kramr trennen und muss neu hergestellt werden. |
| `KRAMR_AMOSWEB_APP_TOKEN` | nein | - | Das App-Token, das amosWEB für kramr ausstellt. Zusammen mit `KRAMR_AMOSWEB_APP_KEY` und `KRAMR_SECRETS_KEY` Voraussetzung dafür, das amosWEB-Modul einzuschalten. Wird nur eines der beiden amosWEB-Geheimnisse gesetzt, bricht der Start ab. |
| `KRAMR_AMOSWEB_APP_KEY` | nein | - | Ein selbst gewählter Schlüssel von mindestens 32 Zeichen (`openssl rand -base64 32`), mit dem sich amosWEB gegenüber kramr ausweist (Prüfaufruf beim Verbinden) und den kramr beim Trennen mitschickt. Muss zum Eintrag der App in amosWEB passen. |
| `KRAMR_AMOSWEB_ALLOWED_HOSTS` | nein | `*.amosweb.de` | Kommagetrennte Hosts, an die kramr App-Token, `KRAMR_AMOSWEB_APP_KEY` und Mandantenschlüssel senden darf; ein genauer Hostname oder `*.<Domain>` für jede Subdomain dieser Domain (nicht die Domain selbst). Eine Adresse der amosWEB-Instanz außerhalb der Liste wird nicht gespeichert, und kein Aufruf geht an sie hinaus. Die Liste engt nur ein; offensichtlich interne Ziele lehnt kramr auch dann ab, wenn sie hier stehen. Wer amosWEB selbst betreibt, trägt dessen Host ein, zum Beispiel `amos.example.org`. `*` allein, ein `*` an anderer Stelle als am Anfang und `*.de` brechen den Start ab. |

## Startwerte fachlicher Einstellungen

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_DEFAULT_REMINDER_LEAD_TIME_DAYS` | nein | `2` | Startwert der Einstellung `reminder.lead_time_days`. Vorlauf der Abhol-Erinnerung in Tagen. Ganze Zahl ab `0`. |
| `KRAMR_DEFAULT_CONTACT_INACTIVITY_PERIOD_DAYS` | nein | `1095` | Startwert der Einstellung `contacts.inactivity_period_days`. Nach so vielen Tagen ohne Buchung wird ein Kontakt zum Anonymisieren vorgeschlagen. Ganze Zahl ab `0`. |
| `KRAMR_DEFAULT_UPDATE_CHECK_ENABLED` | nein | `true` | Startwert der Einstellung `update_check.enabled`. Ob die Einstellungsseite „Version und Updates“ bei der Image-Registry nach einer neueren Version fragen darf. `false` für Server ohne ausgehende Verbindung. |
| `KRAMR_DEFAULT_TELEMETRY_ENABLED` | nein | `false` | Startwert der Einstellung `telemetry.enabled`. Ob die anonyme Nutzungsstatistik von Anfang an gesendet wird. Bei `KRAMR_ENVIRONMENT=demo` immer aus. |
| `KRAMR_DEFAULT_BOOKING_PHOTOS_PICKUP_ENABLED` | nein | `true` | Startwert der Einstellung `booking_photos.pickup_enabled`. Ob sich bei der Abholung Fotos vom Material aufnehmen lassen. |
| `KRAMR_DEFAULT_BOOKING_PHOTOS_RETURN_ENABLED` | nein | `true` | Startwert der Einstellung `booking_photos.return_enabled`. Ob sich bei der Rückgabe Fotos vom Material aufnehmen lassen. |
| `KRAMR_DEFAULT_BOOKING_PHOTOS_RETENTION_MONTHS` | nein | `12` | Startwert der Einstellung `booking_photos.retention_months`. Wie viele Monate nach der vollständigen Rückgabe kramr die Fotos einer Buchung löscht, 0 bis 120. `0` löscht nie. |
| `KRAMR_DEFAULT_ADDRESS_FORM` | nein | `informal` | Startwert der Einstellung `ui.address_form`. Ob die deutschen Texte „Du“ (`informal`) oder „Sie“ (`formal`) sagen, in E-Mails, Einbettung und Anfrageseiten. |

Diese Variablen gelten nur, solange die Einstellung in der Oberfläche noch nicht gespeichert wurde.
Die Einstellungen stehen unter [Einstellungen](einstellungen.md).

## Backup-Skript

| Variable | Pflicht | Standard | Bedeutung |
| --- | --- | --- | --- |
| `KRAMR_BACKUP_DIR` | nein | `backups` im Projektverzeichnis | Verzeichnis, in das das Skript die Backups schreibt. |
| `KRAMR_BACKUP_RETENTION_DAYS` | nein | `14` | Lokale Backups, die älter sind, löscht das Skript. |
| `KRAMR_BACKUP_SYNC_CMD` | nein | - | Befehl, der die Backups nach dem Anlegen an einen zweiten Ort kopiert, zum Beispiel mit `rclone`. |

Diese Variablen liest nur das Skript `ops/backup.sh`, nicht die Anwendung.
Siehe [Backup](../backup/index.md).

<!-- env-registry:end -->
