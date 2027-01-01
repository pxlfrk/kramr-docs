---
title: Backup und Restore
description: Datenbank und Bilder gemeinsam sichern und beides wieder einspielen.
audience: admin
order: 31
---

# Backup und Restore

Backup und Restore sind Aufgabe des Betreibers, keine Funktion der Anwendung.
Auf einem einzelnen Server ohne Ausfallsicherung gilt: **Ohne einen einmal geprobten Restore besteht das Risiko eines Totalverlusts.** Spiele den Restore deshalb vor dem Go-Live einmal durch, danach vierteljährlich.

## Was gesichert wird

- **Die Datenbank** als `pg_dump` im Custom-Format.
- **Das Bilder-Volume `uploads`**: Das Original eines Material-Bildes, jedes Dokument am Material und jedes Foto einer Abholung oder Rückgabe liegen nur dort.

Beide müssen vom **selben Zeitpunkt** stammen.
Das mitgelieferte Skript `ops/backup.sh` sichert beide in einem Lauf mit gleichem Zeitstempel (`kramr-<Stempel>.dump` und `kramr-uploads-<Stempel>.tar.gz`) und veröffentlicht sie nur gemeinsam.
Scheitert ein Schritt, bleibt das vorige Paar unberührt.

## Das Bilder-Volume

Das Original eines Bildes steht nur im Volume `uploads`.
Die beiden Ableitungen (`large.webp`, `thumb.webp`) ließen sich aus dem Original neu erzeugen, die Anwendung tut das aber nicht von selbst.
Das Skript archiviert das Volume deshalb mit.
Es nutzt dafür einen einmaligen Container des Dienstes `db`, der das Volume schreibgeschützt einhängt; die Anwendung läuft dabei weiter.

Datenbank und Volume passen nur zusammen, wenn beide vom selben Zeitpunkt stammen.
Beim Einspielen gehören die Dateien mit gleichem Zeitstempel zusammen.
Ist eine Bildzeile da, die Datei aber nicht (oder umgekehrt), zeigt die Karte das Bild als „noch nicht verfügbar“.
Entfernen und erneutes Hochladen behebt das.
Ein täglicher Aufräum-Job löscht Dateien erst sieben Tage nach dem Entfernen eines Bildes.
Ein Volume aus einem älteren Backup ist deshalb nie zu voll, nur womöglich um solche Bilder reicher.

Fotos von Abholungen und Rückgaben liegen im selben Volume, ohne Original und in zwei verkleinerten Fassungen.
Rechne sie beim Speicherplatz ein: höchstens 10 Fotos je abgeholter Position und 10 je Rückgabe, ab Werk bis zwölf Monate nach der Rückgabe.
Fehlt nach dem Einspielen die Datei zu einem Foto, lässt sie sich nicht neu erzeugen.

Dokumente am Material (PDF) liegen im selben Volume und sind ohne weitere Einstellung im Backup.
Sie werden beim Entfernen sofort gelöscht, ohne die sieben Tage der Bilder.
Rechne sie beim Speicherplatz ein: höchstens 20 Dokumente mit je 10 MB pro Material.
Fehlt nach dem Einspielen die Datei zu einem Dokument, steht der Eintrag noch in der Liste, das Herunterladen scheitert aber; entfernen und neu hochladen behebt das.

Beim Entpacken bleiben die Eigentümer der Dateien erhalten, sodass die Anwendung sie weiter lesen und schreiben kann.

## Automatisieren

Verzeichnis, Aufbewahrung und Ablage außerhalb des Servers stellst du mit `KRAMR_BACKUP_DIR`, `KRAMR_BACKUP_RETENTION_DAYS` und `KRAMR_BACKUP_SYNC_CMD` ein, siehe [Backup-Skript](../configuration/umgebungsvariablen.md#backup-skript).
Das Skript kopiert nicht selbst nach außen; das Ziel ist Sache des Betreibers.
Ein nächtlicher Cron-Eintrag genügt:

```cron
15 3 * * *  KRAMR_BACKUP_DIR=/var/backups/kramr \
            KRAMR_BACKUP_SYNC_CMD='rclone copy /var/backups/kramr remote:kramr-backups' \
            /opt/kramr/ops/backup.sh >> /var/log/kramr-backup.log 2>&1
```

Der Dump enthält nur Hashes der Sitzungen, keine verwendbaren Anmeldungen.

## Backups schützen

Der Dump enthält Personendaten der Kontakte.
Das Skript legt Verzeichnis und Dateien deshalb nur für den Betreiber lesbar an (`umask 077`).
Es setzt auch das Backup-Verzeichnis auf `700`; nimm deshalb ein eigenes Verzeichnis nur für kramr, kein gemeinsam genutztes wie `/var/backups`.
Lasse das Verzeichnis keiner anderen Person und keinem Dienst offen.

Verschlüssele die Dateien, bevor sie den Server verlassen.
Das geht im Sync-Befehl selbst, zum Beispiel mit einem `crypt`-Remote von `rclone`, der Namen und Inhalte verschlüsselt, bevor sie das Ziel erreichen:

```bash
KRAMR_BACKUP_SYNC_CMD='rclone copy /var/backups/kramr crypt-remote:kramr-backups'
```

Alternativ verpackt ein Befehl mit `age` oder `gpg` die Dateien vor dem Kopieren.

Bewahre den Schlüssel bzw. das Passwort getrennt vom Server auf.
Ohne ihn lässt sich das Backup nicht mehr einspielen; probe das mit der Restore-Probe unten.

Das Skript liest nur `KRAMR_DB_USER` und `KRAMR_DB_NAME` aus der `.env` und führt sie nicht als Shell-Skript aus.

## Restore

Der Dump enthält **nur Daten**, kein Schema.
Das Schema baut die Anwendung beim Start aus ihren Migrationen auf.
Ein Restore besteht daher aus: leere Datenbank und leeres Bilder-Volume → Anwendung starten und wieder anhalten → vorbelegte Zeilen leeren und Zeilen einspielen.
Verwende dabei das Image-Tag, unter dem der Dump entstanden ist.
Die einzelnen Schritte stehen im Ablauf [Restore](../runbooks/restore.md).

## Restore-Probe

1. Mit Demodaten einen bekannten Datenbestand erzeugen.
2. Das Backup-Skript laufen lassen.
3. Datenbank verwerfen und wiederherstellen.
4. Zeilenzahlen von Material, Buchungen, Kontakten und Buchungspositionen mit der Quelle vergleichen, anmelden, Buchungsübersicht und Materialliste prüfen und eine Kontaktsuche mit Umlaut-Ersatzschreibung (`mueller`) ausführen.
   Ein Treffer belegt, dass die Suchspalten neu berechnet wurden.

Halte Datum und Ergebnis der Probe fest.
