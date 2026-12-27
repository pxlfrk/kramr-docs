---
title: Anmeldung und Rollen
description: OIDC-Anbieter anbinden und Rollen entweder lokal oder aus Gruppen vergeben.
audience: admin
order: 23
---

# Anmeldung und Rollen

kramr hat keine eigenen Passwörter. Die Anmeldung läuft über OIDC; jeder
standardkonforme Anbieter funktioniert, zum Beispiel Pocket ID, Authentik,
Keycloak oder Zitadel. Die Endpunkte ermittelt kramr per Discovery aus der
Issuer-Adresse; ein Anbieterwechsel ist daher eine reine Konfigurationsänderung.

## Client beim Anbieter anlegen

- **Redirect-URI:** `<öffentliche-url>/api/auth/callback`
- **Post-Logout-Redirect-URI:** `<öffentliche-url>/`
- **Scopes:** mindestens `openid profile email`
- **Zugriff beschränken:** Begrenze beim Anbieter den Zugriff auf die
  berechtigte Gruppe. Sonst kann sich jeder authentifizierte Nutzer des
  Anbieters anmelden, nicht nur Mitglieder eurer Organisation.

## Rollen

Es gibt die Rollen `Admin`, `Staff`, `ReadOnly` und `Kein Zugriff`. Neue
Konten beginnen ohne Zugriff. Die Rollen haben **genau eine Quelle**, die der
Betreiber mit `KRAMR_OIDC_ROLES_SOURCE` festlegt:

- **`local`** (Standard): Admins vergeben Rollen in der Nutzerverwaltung.
- **`groups`**: Die Rolle wird bei jeder Anmeldung aus einem Gruppen-Claim im
  ID-Token abgeleitet; die lokale Rollenänderung ist dann gesperrt.

Die Rolle wird bei jeder Anfrage frisch aus der Nutzertabelle gelesen (kurz im Cache, etwa eine Minute); ein Rechteentzug wirkt also innerhalb etwa einer Minute.

### Gruppenmodus

1. Beim Anbieter je Rolle eine Gruppe anlegen, zum Beispiel `kramr_admin` und
   `kramr_staff`, und dafür sorgen, dass sie im ID-Token erscheinen.
2. Setzen:

   ```bash
   KRAMR_OIDC_ROLES_SOURCE=groups
   KRAMR_OIDC_ROLES_GROUP_ADMIN=kramr_admin
   KRAMR_OIDC_ROLES_GROUP_STAFF=kramr_staff
   KRAMR_OIDC_ROLES_GROUP_READ_ONLY=kramr_read
   ```

   Die Gruppe für `Admin` ist Pflicht, die anderen sind optional. Der Vergleich
   unterscheidet Groß- und Kleinschreibung. Zwei Rollen auf dieselbe Gruppe
   brechen den Start ab.
3. Optional `KRAMR_OIDC_ROLES_GROUPS_CLAIM` (Standard `groups`) anpassen, falls
   der Anbieter einen anderen Claim-Namen nutzt, und den Scope in
   `KRAMR_OIDC_SCOPES` ergänzen.

Wer in keiner zugeordneten Gruppe ist, hat keinen Zugriff. Da sich die Rolle
nur beim Anmelden aktualisiert, endet eine Sitzung im Gruppenmodus spätestens
nach `KRAMR_OIDC_ROLES_REFRESH_MINUTES` (Standard 60, mindestens 5) nach dem
Anmelden. Das ist die Frist, binnen der ein Rechteentzug beim Anbieter wirkt.
Ausgenommen ist ein [Kalender-Abo](externe-kalender.md#abos-des-buchungskalenders): Eine Kalender-App meldet sich nie an, deshalb endet es erst 30 Tage nach der letzten Anmeldung der Person oder wenn du es löschst.

**Ein Wechsel der Quelle** läuft beim Start in einer Transaktion, bevor die Anwendung Anfragen annimmt, stellt alle Rollen zurück und beendet alle Sitzungen. Für den Wechsel zurück auf `local` wird `KRAMR_AUTH_BOOTSTRAP_ADMIN_SUBJECT` benötigt, damit danach jemand Admin ist.
Der Admin-Bootstrap gilt nur für das Konto dieses Subjects beim konfigurierten Anbieter (`KRAMR_OIDC_ISSUER_URL`); ein gleichnamiges Konto eines früheren Anbieters wird nicht befördert.

Weitere Hinweise zum Gruppenmodus:

- Ist das Mapping falsch und niemand wird Admin, hilft nur der Weg zurück auf `local`.
- Beim Anbieter läuft die neue Anmeldung nach Ablauf der Frist meist ohne Klick durch.
- Eine Rolle, die ein Login erhöht (zum Beispiel von „Kein Zugriff“ auf Staff), gilt sofort für die nächste Anfrage der Person.
- Hat jemand mehrere zugeordnete Gruppen, gilt die höherwertige Rolle.
- Fehlt der Gruppen-Claim im Token, etwa weil der Scope nicht freigegeben ist, landen alle ohne Zugriff.
  Das Log der Anwendung nennt den Grund.
- Kann die Rolle beim Login nicht gespeichert werden, schlägt die Anmeldung fehl.
  Es entsteht keine Sitzung mit einer Rolle aus der Zeit davor.
- Liefert der Anbieter den Claim als einen Text statt als Liste, gilt der ganze Text als eine Gruppe, auch mit Leerzeichen.
  Mehrere Gruppen müssen als Liste kommen; ein Text wie „Gast kramr_admin“ ist die eine Gruppe „Gast kramr_admin“ und macht niemanden zum Admin.
- Sind die Gruppen-Variablen gesetzt, obwohl die Quelle `local` ist, nennt das Log sie einmal als ignoriert.

Scheitert der Wechsel der Quelle, startet die Anwendung nicht, und nichts ist verändert.
Das gilt auch für einen Wechsel zurück auf `local` ohne `KRAMR_AUTH_BOOTSTRAP_ADMIN_SUBJECT`.

## Anforderungen an die Anmeldung

Die drei OIDC-Pflichtvariablen werden beim Start geprüft.
Fehlt eine, startet die Anwendung nicht und nennt alle fehlenden Werte auf einmal.
Die Anmeldung ist der einzige Zugang zu kramr, eine Installation ohne Anbieter wäre unbenutzbar.

Die Discovery beim Anbieter läuft erst beim ersten Login, nicht beim Start.
Ein Neustart während einer Störung des Anbieters führt also nicht zu einem Container, der nicht einmal `/healthz` beantwortet.

Klartext-HTTP ist nur für eine Adresse auf demselben Rechner erlaubt, gedacht für Tests.
Jede andere `http://`-Adresse als `KRAMR_OIDC_ISSUER_URL` oder `KRAMR_SERVER_PUBLIC_URL` lehnt kramr beim Start ab und nennt die Variable.

**Der Anbieter muss die E-Mail-Adresse als bestätigt melden** (Ausnahme: siehe „Anbieter ohne bestätigte Adressen“ unten).
kramr nimmt die Adresse aus dem ID-Token nur über, wenn dort `"email_verified": true` steht und der Scope `email` freigegeben ist.
Sonst bleibt die Adresse des Kontos leer, auch eine früher gespeicherte verschwindet bei der nächsten Anmeldung, und die Person bekommt keine Mails.
Das Log nennt es mit dem Satz „carries an e-mail address that is not verified“ bzw. „not marked verified“.
Prüfen kannst du es, indem du dich einmal anmeldest und in der Nutzerverwaltung nachsiehst, ob die Adresse erscheint.
Liefert dein Anbieter den Claim nicht, stelle ihn dort ein (bei vielen heißt die Option „E-Mail bestätigt“ oder „Email verified“).

### Anbieter ohne bestätigte Adressen

Manche Anbieter können eine Adresse nur über einen eigenen Mailversand bestätigen, der in kleinen Installationen oft fehlt, oder liefern `email_verified` gar nicht.
Für diesen Fall gibt es `KRAMR_OIDC_TRUST_UNVERIFIED_EMAIL=true`.
Damit übernimmt kramr die Adresse aus `email` auch bei `"email_verified": false` und bei fehlendem Claim, unabhängig von der Rollenquelle.
Beim Start schreibt kramr einmal eine Warnung ins Log, dass die Variable gesetzt ist; die Warnung bei jeder Anmeldung entfällt.

**Das Risiko:** Die Adresse ist Ziel von Benachrichtigungen mit Buchungsdaten.
Kann sich jemand beim Anbieter selbst registrieren oder die Adresse seines Kontos selbst ändern und dabei eine beliebige Adresse eintragen, bekommt er die Mails dieser Adresse.
Setze die Variable deshalb nur, wenn ausschließlich du als Betreiber Konten und Adressen beim Anbieter anlegst und änderst.
Schalte dafür die Selbstregistrierung ab (bei Pocket ID etwa `ALLOW_USER_SIGNUPS` nicht auf `open`) und ebenso die Möglichkeit, das eigene Konto samt E-Mail-Adresse selbst zu bearbeiten.
Kann dein Anbieter Adressen bestätigen, ist das der bessere Weg.

Die Anmelde-Routen haben ein eigenes Rate-Limit (`KRAMR_AUTH_RATE_LIMIT`); die Abfrage der eigenen Sitzung (`GET /api/auth/session`) zählt nicht mit.
Der Zähler liegt im Arbeitsspeicher des Prozesses und läuft je Client-Adresse.
`KRAMR_SERVER_TRUST_PROXY` entscheidet, ob die weitergereichte oder die direkte Adresse zählt.
`/healthz` ist bewusst nicht begrenzt.

## Sitzungen

Sitzungen liegen serverseitig in der Datenbank. Sie enden nach acht Stunden
ohne Aktivität oder sieben Tage nach der Anmeldung, je nachdem, was zuerst
eintritt. Beide Werte sind fest und nicht konfigurierbar.
Die Frist von acht Stunden zählt ab der letzten Anfrage und beginnt bei jeder neuen von vorn, ein Arbeitstag unterbricht sich also nicht.
Die sieben Tage zählen ab der Anmeldung und werden nie verschoben.

Das automatische Abfragen der Glocke (ungelesene Benachrichtigungen, jede Minute) verlängert die Frist von acht Stunden nicht: Ein Tab, der nur offen herumliegt, hält die Sitzung nicht am Leben.
Meldet sich jemand im selben Browser neu an, endet dabei die Sitzung, die der Browser noch trug.

Eine abgelaufene Sitzung löscht kramr bei der nächsten Anfrage.
Sitzungen, zu denen nie wieder eine Anfrage kommt, räumt eine stündliche Aufgabe weg, im Gruppenmodus auch die, die älter sind als `KRAMR_OIDC_ROLES_REFRESH_MINUTES`.
Das ist reine Aufräumarbeit: Eine abgelaufene Zeile kann niemanden anmelden.

### Alle Sitzungen einer Person beenden

Bei einem verlorenen Gerät löschst du die Zeilen der Person in den Tabellen `sessions` und `calendar_subscriptions`; die zweite beendet ihr Kalender-Abo:

```sql
DELETE FROM sessions WHERE user_id = '<uuid>';
DELETE FROM calendar_subscriptions WHERE user_id = '<uuid>';
```

Die Abmeldung wirkt sofort, ohne Neustart.
Beim Anbieter bleibt die Person angemeldet und kann sich ohne neues Passwort wieder anmelden, solange dessen Sitzung läuft.

## Ansprechperson für Berechtigungen

Wer sich anmeldet und noch keine Rolle hat, sieht die Seite „Kein Zugriff“.
Damit sie sagt, an wen die Person sich wendet, markierst du in der Nutzerverwaltung einen oder mehrere Admins mit dem Kästchen **Ansprechperson für Berechtigungen**.
Die Markierung ist freiwillig und gilt nur für Admins: Name und E-Mail-Adresse sehen dann alle angemeldeten Personen ohne Rolle.
Wer die Rolle Admin verliert, verliert auch die Markierung.
Das Setzen und Entziehen steht im Änderungsverlauf.

Zusätzlich pflegst du in den Einstellungen unter Organisation › Auftritt den **Hinweis für Personen ohne Rolle** (`access.contact_note`, höchstens 500 Zeichen).
Im Gruppenmodus genügt dieser Text, zum Beispiel mit dem Namen der Gruppe beim Anmeldedienst.
Ohne Markierte und ohne Text zeigt die Seite nur den allgemeinen Hinweis.

## Nutzer als Kontakt anlegen

Wer in der eigenen Organisation Material für sich oder die Gruppe ausleiht,
braucht dafür einen Kontakt der Art **Eigene Organisation**. In der
Nutzerverwaltung legt die Aktion **Als Kontakt anlegen** ihn aus einem Konto
an: Name und E-Mail-Adresse werden einmal kopiert, danach besteht keine
Verbindung mehr. Hat das Konto keine E-Mail-Adresse, trägst du sie dabei ein. Hat ein Konto
schon einen solchen Kontakt, blendet kramr die Aktion in seiner Zeile aus.
kramr legt nicht von selbst Kontakte für alle Konten an. Einen solchen Kontakt
legst du auch direkt im Kontaktformular an; seine Handynummer ist freiwillig.
