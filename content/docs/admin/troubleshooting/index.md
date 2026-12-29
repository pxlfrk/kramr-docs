---
title: Fehlerbehebung
description: Typische Startprobleme und Fehlerbilder und wie du sie einordnest.
audience: admin
order: 36
---

# Fehlerbehebung

## Der Container startet nicht

Prüfe zuerst `docker compose logs app`. kramr bricht den Start mit einer
klaren Meldung ab, wenn eine Pflichtvariable fehlt oder ein Wert ungültig ist:

- Fehlende Pflichtwerte: Datenbank-Zugang, `KRAMR_IMAGE_TAG`,
  `KRAMR_SERVER_PUBLIC_URL`, die drei `KRAMR_OIDC_*`-Werte.
- Im Gruppenmodus fehlt `KRAMR_OIDC_ROLES_GROUP_ADMIN`, oder zwei Rollen
  teilen eine Gruppe.
- Ist `KRAMR_NOTIFICATION_SMTP_HOST` gesetzt, ist auch
  `KRAMR_NOTIFICATION_SMTP_FROM` Pflicht.
- Eine Variable hat ein ungültiges Format (Zahl, `true`/`false`, Repository
  als `Eigentümer/Name`).

Dieselbe Meldung zeigt der Prüfaufruf aus [Upgrades](../upgrades/index.md#ablauf-eines-updates) ohne Neustart.

Startet der Dienst `db` immer wieder neu und meldet `docker compose logs db` `there appears to be PostgreSQL data in: /var/lib/postgresql/18/docker`, hast du die `compose.yaml` von Version 1.11 oder später übernommen, ohne die Datenbank auf PostgreSQL 19 umzuziehen.
Wie du die Daten umziehst oder vorerst bei 18 bleibst, steht unter [Von PostgreSQL 18 auf 19](../upgrades/index.md#von-postgresql-18-auf-19).

Eine Variable, die in der `.env` steht, aber nicht im Compose-Dienst `app`
aufgeführt ist, kommt im Container nicht an. Nutze die mitgelieferte
`compose.yaml` und ergänze eigene Variablen dort.

## Die Migration verweigert den Start

Meldet kramr eine **veränderte, bereits angewandte Migration**, wurde eine
Datei nachträglich geändert. Das ist beabsichtigt: Es geht um ein Schema, das
niemand mehr rekonstruieren könnte. Spiele die unveränderte Version ein.
Scheitert eine neue Migration an vorhandenen Daten, nennt die Meldung die
betroffene Bedingung; behebe die Daten und starte neu. Die Migration läuft in
einer Transaktion und hinterlässt keinen halben Stand.

## Anmeldung schlägt fehl

- **Redirect-URI:** Beim Anbieter muss `<öffentliche-url>/api/auth/callback` genau eingetragen sein.
- **Issuer:** `KRAMR_OIDC_ISSUER_URL` wird zeichengenau mit dem `iss`-Claim
  verglichen, einschließlich eines abschließenden Schrägstrichs.
  Trage den Wert genau so ein, wie der Anbieter ihn im Feld `issuer` seines Discovery-Dokuments (`/.well-known/openid-configuration`) nennt; kramr hängt nichts an.
  Bekommt das Bootstrap-Konto deshalb keine Admin-Rolle, nennt das Log bei seiner Anmeldung beide Issuer („is not KRAMR_OIDC_ISSUER_URL“).
- **Konto ohne E-Mail-Adresse:** Der Anbieter meldet die Adresse nicht als bestätigt.
  Schalte die Bestätigung beim Anbieter ein, oder lies den Abschnitt „Anbieter ohne bestätigte Adressen“ unter [Anmeldung und Rollen](../configuration/anmeldung-und-rollen.md).
- **Alle Anfragen erscheinen mit derselben Adresse?** Hinter einem Proxy
  muss `KRAMR_SERVER_TRUST_PROXY=true` gesetzt sein, und der Proxy muss die
  `X-Forwarded-*`-Header liefern.
- **Angemeldet, aber ohne Rechte:** Neue Konten beginnen ohne Rolle. Im
  Gruppenmodus fehlt die Gruppe im ID-Token, oder der Scope fehlt.
- **Zu viele Anmeldeversuche:** `KRAMR_AUTH_RATE_LIMIT` begrenzt Anfragen je
  Client und Zeitfenster.

## Bilder werden nicht hochgeladen

Der Proxy lässt weniger als 11 MB zu. Hebe sein Body-Limit an.

## Ein Bild zeigt „noch nicht verfügbar“

Nach einem Restore stimmen Datenbank und Bilder-Volume nicht vom selben
Zeitpunkt überein. Entferne das Bild und lade es erneut hoch.

## Einbettung bleibt leer

- Die Website steht nicht in der Liste unter *Verwaltung → System →
  Website-Einbindung*.
- Der Proxy setzt `X-Frame-Options` oder eine eigene
  `Content-Security-Policy` für `/embed/*`.
- Zu enges Rate-Limit am Proxy; siehe [Reverse Proxy](../installation/reverse-proxy.md).

## Mails kommen nicht an

Sende zuerst unter *Verwaltung → System → Benachrichtigungen* eine Testmail; die Zeile am Knopf nennt die Ursache.

| Meldung | Ursache |
| --- | --- |
| Mailversand ist nicht eingerichtet | `KRAMR_NOTIFICATION_SMTP_HOST` ist nicht gesetzt. |
| enthält `STARTTLS` | Der Mailserver verschlüsselt nicht, siehe unten. |
| enthält `535` oder `authentication` | Benutzername oder Passwort wurden abgelehnt; kramr ersetzt beide in der Meldung durch `[redacted]`. |
| enthält `timeout` oder `ECONNREFUSED` | Host oder Port stimmen nicht, oder eine Firewall sperrt die Verbindung. |
| Ziel nicht zulässig (Webhook) | Das Ziel ist intern und steht nicht in `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS`. |
| webhook target responded … (Webhook) | Das Ziel hat die Nachricht mit diesem HTTP-Status abgelehnt. |

Ohne `KRAMR_NOTIFICATION_SMTP_HOST` startet die Anwendung zwar, markiert
Mails aber als fehlgeschlagen. Prüfe Host, Port, Zugangsdaten und Absender.

Steht in der Fehlermeldung STARTTLS, bietet dein Mailserver keine verschlüsselte Verbindung an.
Was dann zu tun ist, steht unter [Benachrichtigungen](../configuration/benachrichtigungen.md) im Abschnitt „Verschlüsselte Verbindung“.

## Eine Person abmelden

Wie du alle Sitzungen einer Person sofort beendest, steht unter [Anmeldung und Rollen](../configuration/anmeldung-und-rollen.md#alle-sitzungen-einer-person-beenden).
