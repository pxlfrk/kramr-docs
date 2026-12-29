---
title: Monitoring
description: Health-Endpunkt, Versionsabfrage und Logs von kramr.
audience: admin
order: 35
---

# Monitoring

## Health-Endpunkt

`GET /healthz` ist öffentlich erreichbar und beantwortet mit `200`:

```json
{ "status": "ok", "database": "up", "jobs": "ok", "schemaVersion": "0001", "version": "1.11.0" }
```

| Feld | Bedeutung |
| --- | --- |
| `status` | `ok`, oder `degraded`, wenn die Datenbank nicht antwortet oder ein Hintergrundjob verspätet ist. Auch dann kommt `200`, denn der Prozess lebt; die Unterscheidung steht im Body. |
| `database` | `up` oder `down`. |
| `jobs` | `ok`, oder `late`, wenn ein Hintergrundjob verspätet ist oder der Versand von Benachrichtigungen hängt (siehe unten). |
| `schemaVersion` | Höchste angewandte Migration. |
| `version` | Laufende Anwendungsversion. |

Der Endpunkt ist bewusst leichtgewichtig (ein einfaches `SELECT 1`) und wird vom Health-Check des Containers alle 30 Sekunden abgefragt.
Ein externer Monitor sollte auf `"status": "ok"` im Body prüfen, nicht nur auf den Statuscode, und braucht am Proxy eine Ausnahme vom Rate-Limit.

### Hintergrundjobs im Health-Endpunkt

kramr plant tägliche Jobs (zum Beispiel die Erinnerungen um 07:00 Uhr) und häufige Jobs (zum Beispiel den Versand der Benachrichtigungen jede Minute).
Alle fünf Minuten bewertet die Anwendung diese Jobs und merkt sich das Ergebnis; `/healthz` liest nur diesen gemerkten Wert und bleibt leichtgewichtig.
`jobs` steht auf `late`, und `status` damit auf `degraded`, wenn eines davon zutrifft:

- Ein täglicher Job war seit mehr als 26 Stunden nicht erfolgreich.
- Ein Job im Minuten- bis Halbstundentakt war seit mehr als einer Stunde nicht erfolgreich.
- Eine Benachrichtigung in der Outbox wartet seit mehr als 15 Minuten auf ihren fälligen Versand.

Gemessen wird ab dem letzten erfolgreichen Lauf, bei einem Job ohne Erfolg ab dem Zeitpunkt, an dem er angelegt wurde.
Ein einzelner fehlgeschlagener Lauf ändert daran nichts; erst das Ausbleiben von Erfolgen macht ihn verspätet.
Die Schwellen sind fest und lassen sich nicht einstellen.
Der Health-Check des Containers prüft nur den HTTP-Statuscode und startet den Container wegen eines verspäteten Laufs deshalb nicht neu.
Der Endpunkt nennt weder Namen noch Zahlen; die Einzelheiten sehen nur Admins.

Einige Jobs fangen ihre Fehler selbst ab und enden trotzdem erfolgreich, etwa der Abgleich mit amosWEB.
Die Karte zeigt sie dann als „Erfolgreich“; den Zustand des Abgleichs zeigt die Seite „Integrationen“.

### Karte „Systemzustand“

Unter *Einstellungen › Version und Updates* zeigt die Karte „Systemzustand“ je geplantem Job den Rhythmus, den letzten Lauf mit Zeitpunkt und Ergebnis und das Badge „Verspätet“.
Darunter stehen die offenen und die aufgegebenen Zeilen im Versand mit dem Alter der ältesten offenen Zeile; „Versand hängt“ erscheint unter derselben Bedingung wie oben.
Aufgegebene Zeilen führen zu den Zustellfehlern unter „Benachrichtigungen“.
Die Karte lädt beim Öffnen der Seite und aktualisiert sich nicht von selbst; zum Aktualisieren lädst du die Seite neu.

## Versionsinformation

`GET /api/system/info` liefert hinter der Anmeldung Version, Commit und Bauzeitpunkt des Images sowie `reportAvailable`.
Die ersten drei Werte stammen aus dem Image.
`reportAvailable` sagt, ob die Installation Meldungen annimmt, und kommt aus der [Konfiguration](../configuration/umgebungsvariablen.md).
Keiner der Werte stammt aus der Datenbank.

## Logs

kramr schreibt strukturierte Logs auf die Standardausgabe; abrufbar mit `docker compose logs app`.
Die Detailstufe stellt `KRAMR_LOG_LEVEL` ein.
Die Anwendung schreibt keine Anfragepfade ins Log.
Beachte, dass dein Proxy das tun kann; siehe [Reverse Proxy](../installation/reverse-proxy.md).

Aufgaben im Hintergrund melden Fehler als Warnung, etwa die stündliche Bereinigung abgelaufener Sitzungen (`Session cleanup failed`); der nächste Lauf holt die Arbeit nach.
