---
title: Updates und Migrationen
description: Eine neue Version einspielen, Datenbankmigrationen verstehen, bei Problemen zurückgehen.
audience: admin
order: 33
---

# Updates und Migrationen

Produktiv läuft immer eine **feste Version** (`KRAMR_IMAGE_TAG`).
Welche Versionen es gibt und was sich geändert hat, zeigt die Seite [Neuigkeiten](../../user/release-notes/index.md); die Tags selbst liegen in der [Paketübersicht des Images](https://github.com/users/pxlfrk/packages/container/package/kramr), geschrieben ohne vorangestelltes `v` (`X.Y.Z`).
Admins sehen in den Einstellungen außerdem, ob eine neuere Version vorliegt.

## Image prüfen (empfohlen)

Jedes Release-Image ist signiert und trägt eine Herkunftsangabe (Repository, Commit, Workflow, Lauf).
Die Prüfung ist eine Empfehlung, keine Voraussetzung der Installation.
Sie braucht [cosign](https://docs.sigstore.dev/cosign/installation/).
`<digest>` (`sha256:…`) liest du aus der Registry; die Zeile `Digest:` der Ausgabe ist es:

```bash
docker buildx imagetools inspect ghcr.io/pxlfrk/kramr:X.Y.Z
```

Die Echtheit belegt die Signatur, nicht die Herkunft dieser Angabe: stimmt die Signaturidentität unten nicht, ist das Image nicht das des Projekts.

```bash
cosign verify ghcr.io/pxlfrk/kramr@<digest> \
  --certificate-identity https://github.com/pxlfrk/kramr/.github/workflows/release.yml@refs/heads/main \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

```bash
cosign verify-attestation ghcr.io/pxlfrk/kramr@<digest> --type slsaprovenance1 \
  --certificate-identity https://github.com/pxlfrk/kramr/.github/workflows/release.yml@refs/heads/main \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com
```

Wurde die Version durch einen von Hand gesetzten Tag veröffentlicht, endet die Identität auf `@refs/tags/vX.Y.Z` statt auf `@refs/heads/main`.
Wer geprüft hat, setzt in der `.env` den Digest mit: `KRAMR_IMAGE_TAG=X.Y.Z@sha256:…`, damit nicht später ein umgehängter Tag geladen wird.

### Ungetaggte Einträge in der Paketübersicht

Neben den Versions-Tags zeigt die Paketübersicht ab Version 1.9.0 pro Release einige Einträge ohne Tag.
Das sind keine fehlgeschlagenen Releases: es sind die Signatur und die Herkunftsangabe des Images, die cosign als eigene Einträge ablegt und über einen Index mit dem Tag `sha256-…` verknüpft.
Lösche sie nicht, sonst scheitern die beiden Prüfungen oben.
Das Image selbst trägt weiterhin seine Tags `X.Y.Z`, `X.Y` und `latest`.

## Ablauf eines Updates

1. **Backup ziehen**, siehe [Backup](../backup/index.md).
2. **Änderungen lesen:** die [Neuigkeiten](../../user/release-notes/index.md) der Zielversion.
   Stammt deine Redirect-URI beim OIDC-Anbieter aus einer älteren Installation, vergleiche sie mit `<öffentliche-url>/api/auth/callback`, **bevor** du aktualisierst; sonst scheitert jede Anmeldung beim Anbieter.
3. In der `.env` `KRAMR_IMAGE_TAG` auf die neue Version setzen.
4. `docker compose pull`
5. **Konfiguration prüfen** mit `docker compose run --rm --no-deps app node dist/main.js --check-config`.
   Der Aufruf prüft die `.env` mit dem neuen Image, während der laufende Container weiterarbeitet.
   Nennt er Fehler, korrigiere die genannten Variablen und wiederhole ihn; Warnungen halten das Update nicht an.
   Er prüft nur die Werte, nicht ob Datenbank, OIDC-Anbieter und Mailserver erreichbar sind.
6. `docker compose up -d`
7. Warten, bis `docker compose ps` den Dienst `app` als `healthy` zeigt, und die Version prüfen, siehe [Monitoring](../monitoring/index.md).

## Migrationen

Datenbankänderungen sind nummerierte SQL-Dateien. Sie laufen beim Start
automatisch, **bevor** die Anwendung Anfragen annimmt. Es gelten feste Regeln:

- Sie laufen **nur vorwärts**; ein automatisches Zurückmigrieren gibt es nicht.
- Sie laufen **genau einmal**: Starten mehrere Instanzen, wartet die zweite.
- Jede Migration läuft in einer Transaktion; ein Fehler hinterlässt keinen
  halben Stand.
- Eine **angewandte Migration ist unveränderlich**. Wurde sie nachträglich
  geändert, verweigert der Start mit einer eindeutigen Meldung.

### Parameter-Spalten im Bestand

Die Migration `0075` setzt jeden vorhandenen Parameter darauf, dass die Bestandstabelle ihn **nicht** als Spalte anbietet.
Nach dem Update fehlen deshalb im Menü **Ansicht** alle Parameter-Spalten, bis die Sachbearbeitung oder die Administration bei den gewünschten Parametern den Schalter „Spalte im Bestand“ einschaltet.
Das ist gewollt und kein Fehler.

Schemaänderungen laufen in zwei Releases (erst ergänzen, später entfernen).
So läuft die vorherige Version noch gegen das neue Schema, was den Rückweg
einfach hält.

## Wenn eine Migration an vorhandenen Daten scheitert

Die meisten Migrationen legen nur Neues an.
Stellt eine Migration eine Bedingung an eine bereits gefüllte Tabelle, etwa einen eindeutigen Namen, und verletzen vorhandene Zeilen sie, bricht die Migration ab und der Container startet nicht.
Das ist Absicht: Welche von zwei Zeilen bleibt, ist eine fachliche Entscheidung, die eine Migration nicht still treffen darf.

1. Lies die Meldung in `docker compose logs app`. Sie nennt die verletzte Bedingung.
2. Finde die betroffenen Zeilen mit einer Abfrage, die dieselbe Vergleichsregel nutzt wie die Bedingung.
3. Entscheide, welche Zeile bleibt, und führe die Zeilen zusammen. Hängen andere Tabellen an der aufzugebenden Zeile, hänge sie zuerst um, sonst verweigert der Fremdschlüssel das Löschen.
4. Starte den Container neu. Die Migration läuft erneut.

Zwei Beispiele aus älteren Versionen:

- **Höchstlänge** (ab Migration `0070`): Namen von Material, Kategorien, Standorten, Einheiten und Parametern sind höchstens 200 Zeichen lang.
  Ist ein vorhandener Name länger, nennt die Meldung Art, ID und Länge.
  Kürze ihn mit `psql`, zum Beispiel `UPDATE locations SET name = left(name, 200) WHERE id = '…';` (für Einheiten heißt die Spalte `label`).
- **Zeichen „›“** (ab `0074`): Ein Standortname darf es nicht enthalten, weil es die Teile eines verschachtelten Standorts trennt („Keller › Waschraum“).
  Benenne den Standort um, zum Beispiel mit `UPDATE locations SET name = replace(name, '›', '-') WHERE id = '…';`.

Starte den Container danach neu.

Ziehe vorher ein Backup.

## Rollback

Siehe [Rollback](../runbooks/rollback.md).

Eine Ausnahme von der Zwei-Release-Regel bilden die **Tarife** (ab Migration `0090`):
Sie entfernen die früheren Preis- und Verleihbarkeitsfelder des Materials im selben Release, das die Tarife einführt.
Zurück auf eine Version vor den Tarifen geht es deshalb **nur über das Backup** vor dem Update.

Eine frühere Version kennt neuere Spalten und Tabellen nicht, ignoriert sie aber, und die Daten bleiben erhalten.
Nur Anzeige und Berechnung fallen auf den alten Stand zurück, bis du wieder auf die neue Version gehst.
Das betrifft vor allem:

- **Archivierte Buchungen** (ab Migration `0065`): Die alte Version zeigt sie wieder allen, und das Genehmigen eines archivierten Entwurfs scheitert an einer Tabellenbedingung.
- **Verschachtelte Standorte** (ab `0074`): Die alte Version zeigt alle Standorte als flache Liste.
- **Festgeschriebene Preise** (ab `0076`): Die alte Version schreibt Positionen ohne festgeschriebenen Preis; die neue zeigt sie als kostenlos mit dem Angebot „Preis übernehmen“.
- **Zusatzkosten** (ab `0077`): Die alte Version zeigt sie nicht an und rechnet sie nicht in den Betrag.

## PostgreSQL-Hauptversion wechseln

Mit Produktivdaten genügt es **nicht**, das Image-Tag zu ändern; das
Datenverzeichnis einer Hauptversion ist von der nächsten nicht lesbar.

1. Backup ziehen.
2. Anwendung stoppen.
3. Daten übertragen: `pg_dump` aus dem alten und `pg_restore` in einen
   frischen Container mit dem neuen Image, oder `pg_upgrade` auf einer Kopie.
4. Tag anheben, Stack starten, Health-Check und Migrationslauf abwarten.

Ab PostgreSQL 18 erwartet das offizielle Image das Volume eine Ebene höher
eingehängt (`/var/lib/postgresql`); die mitgelieferte Compose-Datei tut das
bereits.
