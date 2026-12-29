---
title: Restore
description: Datenbank und Bilder aus einem Backup wiederherstellen.
audience: admin
order: 32
---

# Restore

Dump und Bilder-Archiv mit **demselben Zeitstempel** gehören zusammen. Setze
das Image-Tag, unter dem der Dump entstanden ist. Die Schritte nehmen an, dass
die Variablen `KRAMR_DB_USER`, `KRAMR_DB_NAME` und `KRAMR_PUBLISH_PORT` in
deiner Shell gesetzt sind und der Proxy auf dem Host läuft.
Liegt das Backup verschlüsselt außer Haus, entschlüssele es zuerst nach `/var/backups/kramr`, zum Beispiel mit `rclone copy crypt-remote:kramr-backups /var/backups/kramr --include '*<Stempel>*'`.

```bash
# 1. Anwendung stoppen, Datenbank leer neu anlegen
docker compose stop app
docker compose exec -T db psql -U "$KRAMR_DB_USER" -d postgres \
  -c "DROP DATABASE IF EXISTS $KRAMR_DB_NAME WITH (FORCE)" \
  -c "CREATE DATABASE $KRAMR_DB_NAME OWNER $KRAMR_DB_USER"

# 1b. Bilder: Volume leeren und das Archiv einspielen
docker compose run --rm --no-deps -T --entrypoint sh -v uploads:/data db \
  -c 'find /data -mindepth 1 -delete && tar -xzf - -C /data' \
  < /var/backups/kramr/kramr-uploads-<Stempel>.tar.gz

# 2. Anwendung starten, bis die Migrationen das Schema gebaut haben, und wieder anhalten
docker compose up -d --wait app
docker compose stop app

# 3. Backup in SQL umwandeln; nur wenn das gelingt, vorbelegte Zeilen leeren und einspielen
docker compose exec -T db pg_restore --data-only --disable-triggers -f - \
    < /var/backups/kramr/kramr-<Stempel>.dump > /var/backups/kramr/restore.sql \
  && {
    printf '%s\n' "SELECT 'TRUNCATE ' || string_agg(format('%I.%I', schemaname, tablename), ', ') FROM pg_tables WHERE schemaname IN ('public', 'pgboss') AND tablename <> 'schema_migrations' \gexec"
    sed "s|SELECT pg_catalog.set_config('search_path', '', false);|SELECT pg_catalog.set_config('search_path', 'public, pg_catalog', false);|" \
      /var/backups/kramr/restore.sql
  } | docker compose exec -T db psql -U "$KRAMR_DB_USER" -d "$KRAMR_DB_NAME" \
      --single-transaction -v ON_ERROR_STOP=1 -q
rm /var/backups/kramr/restore.sql

# 4. Anwendung starten
docker compose up -d app
```

Die Migrationen und der erste Start legen einige Zeilen selbst an, etwa die Tarife „Intern“ und „Extern“, die Quelle der Rollen und die geplanten Hintergrundläufe.
Schritt 3 leert deshalb alle Tabellen außer der Liste der Migrationen, bevor die Zeilen des Backups kommen; sonst bricht das Einspielen mit `duplicate key value violates unique constraint` ab.
Leeren und Einspielen laufen in einer Transaktion: Bricht das Einspielen ab, bleibt die Datenbank, wie sie nach Schritt 2 war.
Ist der Dump nicht lesbar, wird gar nichts geleert.
`restore.sql` enthält wie der Dump Personendaten; lösche die Datei auch, wenn ein Schritt scheitert.
Die Anwendung steht dabei, damit sie zwischen Leeren und Einspielen nichts schreibt.

Der `sed`-Schritt setzt den von `pg_dump` leer gesetzten Suchpfad so, dass die
Suchspalten von Material und Kontakten beim Einspielen neu berechnet werden.

Prüfe danach `/healthz` (`"status": "ok"`), melde dich an und sieh Buchungen
und Materialliste durch. Die Anleitung zur Restore-Probe steht unter
[Backup](../backup/index.md).
