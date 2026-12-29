---
title: Installation
description: kramr mit Docker Compose, PostgreSQL und einem Reverse Proxy auf einem eigenen Server betreiben.
audience: admin
order: 10
---

# Installation

kramr läuft als ein Anwendungs-Container zusammen mit PostgreSQL.
Davor steht ein Reverse Proxy, der TLS beendet.
Die Anwendung selbst ist nie direkt aus dem Internet erreichbar.

Zum Ausprobieren ohne Installation gibt es die [Demo](../../user/demo/index.md).
Wer kramr nicht selbst betreiben will, findet unter [Hosting über kramr.de](../hosting/index.md), was es dafür gibt.

## Voraussetzungen

- Ein Server mit Docker und dem Compose-Plugin
- Ein Reverse Proxy (zum Beispiel Caddy oder NGINX Proxy Manager)
- Ein DNS-Eintrag, der auf den Server zeigt
- Ein OIDC-Anbieter für die Anmeldung, siehe [Anmeldung und Rollen](../configuration/anmeldung-und-rollen.md)

## Schritte

1. **Dateien holen:** Compose-Datei und Produktivvorlage von dieser Seite laden:

   ```bash
   mkdir -p /opt/kramr && cd /opt/kramr
   curl -fsSL -o compose.yaml \
     https://kramr.de/downloads/compose.yaml
   curl -fsSL -o .env \
     https://kramr.de/downloads/production.env.example
   ```

   Verwende die Produktivvorlage, nicht die Entwicklungsvorlage des Projekts: Diese enthält Werte, die hinter einem gemeinsam genutzten Proxy unsicher sind.

2. **Client beim OIDC-Anbieter anlegen:** Redirect-URI `<öffentliche-url>/api/auth/callback`, Post-Logout-URI `<öffentliche-url>/`, Scopes mindestens `openid profile email`.
3. **`.env` ausfüllen:** Datenbankpasswort (nur Buchstaben, Ziffern und `-` `.` `_` `~`, weil Compose es unkodiert in die Verbindungsadresse setzt), die drei OIDC-Werte (`KRAMR_OIDC_ISSUER_URL`, `KRAMR_OIDC_CLIENT_ID`, `KRAMR_OIDC_CLIENT_SECRET`), die öffentliche URL (`KRAMR_SERVER_PUBLIC_URL`) und `KRAMR_IMAGE_TAG` mit der gewünschten Version.
   Das Tag ist immer eine feste Version, nie `latest`, und steht ohne vorangestelltes `v` (zum Beispiel `1.8.0`).
   Die veröffentlichten Versionen führen die [Neuigkeiten](../../user/release-notes/index.md) auf; die Tags selbst liegen in der [Paketübersicht des Images](https://github.com/users/pxlfrk/packages/container/package/kramr).
   Alle Variablen: [Umgebungsvariablen](../configuration/umgebungsvariablen.md).
4. **Starten:**

   ```bash
   docker compose pull
   docker compose up -d
   docker compose ps
   ```

   Der Dienst `app` muss als `healthy` erscheinen.
   Die Datenbank-Migrationen laufen automatisch, bevor die Anwendung Anfragen annimmt.
5. **Ersten Administrator festlegen:** siehe [Erster Administrator](../runbooks/erster-administrator.md).
6. **Reverse Proxy einrichten:** siehe [Reverse Proxy](reverse-proxy.md).
7. **Sicherheit prüfen:** Gehe die Checkliste unter [Sicherheit](../sicherheit/index.md) durch.
8. **Backup einrichten und den Restore einmal proben:** siehe [Backup und Restore](../backup/index.md).
   Ein Backup, das sich nicht zurückspielen lässt, ist keines.

## Eigenschaften des Images

Das Image ist öffentlich abrufbar, siehe die [Paketübersicht](https://github.com/users/pxlfrk/packages/container/package/kramr).

- Ist signiert; wie man das prüft, steht unter [Updates](../upgrades/index.md#image-prüfen-empfohlen).
- Läuft als Nicht-Root-Benutzer.
- Nutzt einen Init-Prozess als PID 1, damit das Stoppsignal ankommt und die Anwendung ihre Datenbankverbindungen sauber schließt.
- Enthält nur den Build, die Weboberfläche und die Produktionsabhängigkeiten, keine Secrets; alles Vertrauliche kommt aus der Umgebung.
- Hat einen eigenen Health-Check auf `/healthz`.
- Enthält weder Shell noch `wget`; ein `docker compose exec` mit Shell-Befehl in den Anwendungs-Container schlägt daher fehl.

## Netz und Volumes

Die Datenbank hat keinen veröffentlichten Port.
Zwei benannte Volumes halten den Zustand: `db-data` (Datenbank) und `uploads` (Material-Bilder).
Beide gehören ins Backup.

## Auslieferung der Oberfläche

Die Anwendung liefert die Weboberfläche aus demselben Container und von derselben Adresse wie die API, CORS ist daher nicht nötig.
Alle API-Routen liegen unter `/api`; nur `/healthz` liegt daneben, weil Container-Check und Proxy darauf zeigen.
Jeder andere Pfad gehört der Oberfläche, damit ein Lesezeichen oder ein Neuladen in der Anwendung landet.

Dateien mit Fingerabdruck unter `/assets/` liefert die Anwendung mit einem Jahr Cache aus, `index.html` ohne Cache.
So läuft nach einem Update nie ein altes Bundle gegen die neue API.
Der Proxy darf diese Cache-Header nicht überschreiben.
