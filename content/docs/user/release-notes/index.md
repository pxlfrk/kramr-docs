---
title: Neuigkeiten
description: Was sich in den Versionen von kramr für Anwender geändert hat.
audience: user
order: 80
---

# Neuigkeiten

Diese Seite führt die veröffentlichten Versionen ab 1.0 auf, die neueste zuerst.
Dieselbe Liste zeigt kramr Admins in den Einstellungen unter „Changelog“.
Das Symbol vor jedem Eintrag nennt den Bereich: 📦 Material, 📋 Buchung, 👤 Kontakt, ⚙️ Verwaltung, 🖥️ Allgemein.

<!-- release-notes:start - generated from CHANGELOG.md, do not edit -->

## Version 1.12.0 (01.01.2027)

Schlagworte: Dokumente · Kalender · Erinnerungen · Formatierung · Preishinweise · Feedback

### Neue Funktionen

- 📦 An jedes Material lassen sich PDF-Dokumente und Links hängen, etwa die Bedienungsanleitung oder die Seite des Herstellers; je Eintrag legst du fest, ob er auch auf der Website erscheint.
- 📦 PDF-Dokumente am Material öffnen sich mit einem Tipp direkt in kramr, auch auf der Website und am Handy: mit Suche im Text, Zoom, Seitenübersicht, Drucken und einem Knopf „Herunterladen“.
- 📦 Neben dem allgemeinen Preishinweis kann jeder Tarif eines Materials einen eigenen Preishinweis tragen, etwa „zzgl. 50 € Kaution“ nur für Externe; du legst ihn mit dem Knopf „Hinweis“ am Ende der Tarifzeile an, und die Website zeigt ihn unter dem Preis des Tarifs.
- 📦 Materialbeschreibungen lassen sich formatieren, mit Fett, Kursiv, Überschriften, Listen und Links; die Website zeigt sie genauso an.
- 📋 Der Leihschein öffnet sich in der Buchung und auf der Bestätigungsseite für Ausleihende in kramrs eigener PDF-Anzeige statt im Browser, mit einem Knopf „Herunterladen“.
- 📋 Abholungen und Rückgaben lassen sich in der eigenen Kalender-App abonnieren: Im Profil erzeugst du dafür eine persönliche Adresse, wahlweise für alle Buchungen oder nur für deine eigenen; Kontaktdaten stehen nicht darin, und ein Admin kann die Abos abschalten.
- 📋 kramr erinnert Ausleihende auf Wunsch per E-Mail an Abholung, Rückgabe und überfälliges Material: Ein Admin schaltet das je Anlass unter „Benachrichtigungen“ ein, gleich neben den Erinnerungen an das Team, legt die Tage fest und passt die Texte unter „E-Mail-Texte“ an; an einer einzelnen Buchung lässt es sich unter „Mitteilungen“ abschalten. Ohne Einschalten ändert sich nichts.
- 📋 Wer eine Abholung oder Rückgabe erst später einträgt, gibt an, wann sie tatsächlich war; Historie und Auswertung rechnen mit diesem Zeitpunkt.
- ⚙️ Ausleihbedingungen lassen sich formatieren und erscheinen so auch auf dem Leihschein; bereits veröffentlichte Fassungen ändern sich nicht.
- ⚙️ Unter „Version und Updates“ lässt sich eine anonyme Nutzungsstatistik einschalten, die einmal täglich Version und grobe Größe an kramr.de meldet und genau zeigt, was gesendet wird; selbst betrieben ist sie ab Werk aus.
- ⚙️ Wie die Stelle heißt, die Anfragen und Buchungen bearbeitet, lässt sich unter „Auftritt“ wählen: Geschäftsstelle, Büro, Verleih, Materialausgabe oder Team. Das Wort erscheint mit passendem Artikel überall in kramr, auf der Website und in den E-Mails; selbst geschriebene E-Mail-Texte bleiben, wie sie sind.
- 🖥️ Betreiber: Der Reverse Proxy muss auch die Adressen der Kalender-Abos vom Protokoll ausnehmen; die Vorlagen in der Anleitung sind angepasst und sollten übernommen werden.
- 🖥️ Fehler und Feedback lassen sich direkt aus kramr melden, mit sichtbarer Liste dessen, was gesendet wird; der Menüpunkt erscheint nur, wenn der Betreiber eine Annahmestelle eingetragen hat.

### Verbesserungen

- 📦 Wer die Ansprechperson eines Materials ändert, steht jetzt mit der Person vorher und nachher in der Historie des Materials.
- 📦 Im Materialdetail lassen sich die Karten auf- und zuklappen: Leere Karten wie Bilder oder Dokumente sind zugeklappt, die Kernfelder immer offen, und eine zugeklappte Karte nennt in ihrer Kopfzeile das Wichtigste, etwa die Preise je Tarif oder ob die Ansprechperson geerbt ist.
- 📦 In der Sortierung der Rasteransicht heißen die Tarife jetzt „Preis Intern“, „Preis Extern“ usw., damit klar ist, dass nach dem Preis sortiert wird.
- 📋 Die Packliste öffnet sich wie alle anderen Dokumente direkt in kramr und lässt sich dort drucken, statt am Handy oder je nach Browser erst im Download-Ordner zu landen.
- 📋 In der Bezahlung einer Buchung zeigt ein Info-Symbol neben dem Material dessen Preishinweise, den allgemeinen und den des Tarifs der Buchung, damit sie beim Schreiben der Rechnung zur Hand sind.
- ⚙️ Die Erklärung unter jeder Einstellung in der Verwaltung ist auf einen Satz gekürzt.
- ⚙️ Am Handy steht auf Seiten wie Parameter, Kategorien, Standorte und Website-Einbindung der Knopf zum Anlegen jetzt unter der Beschreibung, wie auf den übrigen Seiten der Verwaltung, statt die Beschreibung auf eine schmale Spalte zu drücken.
- 🖥️ In den Neuigkeiten bleibt die Liste der Versionen am Rand beim Scrollen stehen und hebt die Version hervor, bei der man gerade liest, sodass man jederzeit zu einer anderen springen kann.
- 🖥️ Die eigene Rolle steht in der Kopfzeile als Symbol vor dem Namen statt als Abzeichen dahinter, damit der Name mehr Platz hat; ausgeschrieben erscheint sie beim Darüberfahren.
- 🖥️ Aktionen in Tabellen und Listen sehen überall gleich aus: Bearbeiten, Löschen, Archivieren, Verschieben und Kopieren als umrandetes Symbol, das beim Darüberfahren seinen Namen zeigt, seltenere Aktionen wie „Link widerrufen“ oder „Hinweis“ am Tarif mit Text.
- 🖥️ Wiederkehrende Teile der Oberfläche sehen überall gleich aus: „Wird sofort gespeichert“ steht immer mit Blitz neben dem Kartentitel, „Weitere Aktionen“ öffnet sich über „…“ statt über ein Zahnrad, Dialoge schließen mit demselben umrandeten Kreuz, Aufklappmenüs haben einen Rahmen, und im Anfragedetail und im Profil steht die Beschriftung wie im Buchungsdetail über dem Wert.
- 🖥️ In den Filterzeilen bleibt „Ansicht“ rechts in der ersten Zeile, Kategoriepfade stehen überall als „Zelte › SG20“, und die öffentlichen Seiten zeigen ohne eigenes Logo das Zeichen von kramr statt eines grauen Pakets.
- 🖥️ Am Handy lassen sich die Ankreuzkästchen in Tabellen leichter treffen, „Alle als gelesen markieren“ erscheint nur bei ungelesenen Einträgen, das Profil kommt ohne Seitenleiste aus, und es heißt „Speichern und neu“, „Recht und Datenschutz“ und „Version und Updates“.
- 🖥️ Die Dokumentation auf kramr.de ist in der Seitenleiste nach Themen gegliedert, zeigt aktuelle und zusätzliche Bildschirmfotos, und breite Tabellen und lange Variablennamen bleiben auch am Handy in der Textspalte; Fachbegriffe für den Betrieb heißen durchgehend gleich, etwa „Secret“, „Backup“ und „Log“.
- 🖥️ Die Startseite von kramr.de zeigt den heutigen Funktionsumfang: neue Bildschirmfotos aus der Demo, hell und dunkel, ein Abschnitt zu Leihschein und Rücksprache, die Einbettung mit Dokumenten am Material und ein Verweis auf das Hosting über kramr.de.

### Fehlerbehebungen

- 📦 Im Raster der Bestandsübersicht lässt sich im Menü „Ansicht“ wählen, welche Tarife die Karten nennen; bisher waren es bei mehr als zwei Tarifen immer nur die ersten beiden.
- 📋 Die Positionen einer Buchung stehen überall in der Reihenfolge, in der sie eingetragen wurden, später hinzugefügte am Ende; bisher war die Reihenfolge zufällig.
- 📋 In der Buchungsübersicht bricht die Buchungsnummer nicht mehr um, und der Zeitraum steht kompakter: am selben Tag als „11.01.2027, 10:00–17:00“, sonst Beginn und Ende je in einer Zeile.
- 📋 Beim Anlegen und Bearbeiten einer Buchung steht am Handy der Papierkorb zum Entfernen direkt neben dem Feld seiner Position, und „Material hinzufügen“ ist so groß wie die übrigen Knöpfe und durch eine Linie von den Positionen getrennt.
- 🖥️ Verweise in farbigen Hinweiskästen und im Titel einer Buchung sind jetzt unterstrichen und kräftiger gefärbt, damit sie gut lesbar und als Verweis erkennbar sind.
- 🖥️ Filter wie „Auch archivierte anzeigen“ brechen in einer vollen Filterzeile nicht mehr mitten im Wort um, sondern rücken als Ganzes in die nächste Zeile.
- 🖥️ Die Reiter der amosWEB-Einrichtung lassen sich am Handy seitlich verschieben, statt über den Rand zu ragen.
- 🖥️ In den Neuigkeiten steht die Zahl hinter der Kategorie („Fehlerbehebungen 1“) statt davor, „kramr“ ist überall klein geschrieben, und das Profil nennt den Anmeldedienst statt „SSO-Provider“.
- 🖥️ Am Handy überdecken die Knöpfe der Startseite die Überschrift nicht mehr, die Suche nutzt die ganze Breite, die Filter brechen ordentlich um, Hinweise wie „Nicht in allen Tarifen verleihbar“ stehen unter dem Namen, und Tabellen zeigen am rechten Rand, dass sie weitergehen.
- 🖥️ Bestand, Buchungen und Kontakte rutschen beim Laden nicht mehr ein Stück nach unten, sobald die Anzahl unter dem Titel erscheint.
- 🖥️ Betreiber: Die Anleitung zum Restore leert vor dem Einspielen die Zeilen, die kramr beim ersten Start selbst anlegt; bisher brach das Einspielen eines Backups in eine neue Datenbank mit einer Fehlermeldung ab.

### Unter der Haube

- 🖥️ Für kramr.de gibt es jetzt die Annahmestelle, die gemeldete Fehler, Feedback und die Nutzungsstatistik entgegennimmt; an eurer Installation ändert sich dadurch nichts.
- 🖥️ Betreiber: Meldungen und Nutzungsstatistik lassen sich auch in einer Entwicklungsumgebung einschalten, um sie zu testen; in einer Demo bleiben sie immer aus.
- 🖥️ Betreiber: kramr wird jetzt gegen PostgreSQL 19 getestet, das die mitgelieferte `compose.yaml` seit 1.11.0 nennt; wie eine Datenbank von PostgreSQL 18 umzieht, steht in der Betreiberdoku unter „Updates und Migrationen“.
- 🖥️ Die eingebundenen Bibliotheken, die Basis-Images und die Werkzeuge für Entwicklung und Tests sind aktualisiert.

## Version 1.11.1 (20.12.2026)

Schlagworte: Demo · Cloud-Hosting · Dokumentation · Bildnachweise

### Neue Funktionen

- 📦 Jedes Materialbild kann einen Bildnachweis mit Urheber, Quelle und Lizenz tragen; er steht unter dem Bild in „Ansehen“ und im öffentlichen Materialdetail auf der Website, die Quelle öffnet sich über einen eigenen Verweis.

### Verbesserungen

- ⚙️ Die Demo zeigt einen Bestand wie ein Jugendwerk mit Zeltlagern: rund 75 Materialien mit gezeichneten Bildern, Sets, Standorten, Tarifen, Ausleihbedingungen, Öffnungszeiten und einem Buchungsjahr mit Überschneidungen und Verlusten, und sie wird jede Woche neu angelegt.

### Fehlerbehebungen


### Unter der Haube

- 🖥️ Werkzeuge für Entwicklung, Tests und die Dokumentations-Website sind aktualisiert (Sicherheitslücken geschlossen; die ausgelieferte Anwendung war nicht betroffen).

## Version 1.11.0 (11.12.2026)

Schlagworte: Buchungs-Export · Systemzustand · Sicherheitshinweie · Benachrichtigungen · Vereinheitlichung

### Neue Funktionen

- 📋 Die Buchungsübersicht lädt über „Weitere Aktionen“ → „Buchungen exportieren (CSV)“ alle Buchungen als Tabelle herunter, ohne dass man dafür eine Adresse eintippen muss.
- ⚙️ Die Einstellungen zeigen unter „Version & Updates“ den Systemzustand: welche Hintergrundläufe wann zuletzt erfolgreich waren, ob einer verspätet ist und ob der Versand von Benachrichtigungen hängt; der Health-Endpunkt meldet verspätete Läufe jetzt auch einem externen Monitor.
- ⚙️ Administratoren sehen unter „Version & Updates“ im Abschnitt „Sicherheitshinweise“, welche Einstellungen des Betriebs den Schutz absenken; dieselben Punkte stehen beim Start als Warnungen im Log.
- ⚙️ Unter „Benachrichtigungen“ prüfen Administratoren den Mailversand und den Webhook mit „Testmail senden“ und „Test-Webhook senden“ und sehen sofort, ob es geklappt hat oder woran es liegt.
- ⚙️ Betreiber: Vor dem Neustart bei einem Update prüft `--check-config` die geänderte Konfiguration und nennt alle ungültigen Werte, ohne den laufenden Container anzuhalten.

### Verbesserungen

- ⚙️ Betreiber: Das Beispiel für Docker-Secrets übergibt jetzt auch der Datenbank ihr Passwort als Datei, sodass es nicht mehr in der Konfigurationsdatei stehen muss (Anleitung in der Betreiberdoku).
- ⚙️ Betreiber: kramr sendet die Zugangsdaten von amosWEB nur noch an Adressen, die die neue Variable `KRAMR_AMOSWEB_ALLOWED_HOSTS` erlaubt, ohne Wert an jede Adresse unter amosweb.de; wer amosWEB unter einer anderen Adresse betreibt, muss sie dort eintragen, sonst scheitert die Verbindung.
- 📋 Nach der Antwort auf eine Rücksprache zeigt der Link nur noch Buchungsnummer, Zeitraum und die gegebene Antwort, nicht mehr die ausleihende Person und das Material, und er endet wie ein offener Link mit Stornierung, Abholung oder neuer Anfrage.
- 🖥️ Betreiber: Der Reverse Proxy muss jetzt auch die Links zur Bestätigung des Leihscheins und zur Rücksprache vom Protokoll ausnehmen; die Vorlagen in der Anleitung sind angepasst und sollten übernommen werden.
- 🖥️ Oberfläche, E-Mails und Ausdrucke verwenden für jedes Ding denselben Begriff, etwa „Ausleihende“ statt „Ausleiher“, „Standort“ statt „Lagerort“ und „Entfällt“ statt „Gesperrt“ bei der Bezahlung einer stornierten Buchung.
- 🖥️ Die Anwenderdokumentation beginnt mit Schritt-für-Schritt-Wegen und hat eigene Seiten für „Leihschein und Bestätigung“ und „Ansprechpersonen und Rücksprache“.
- 🖥️ Die Anleitungen auf der Produktseite zeigen jetzt Bildschirmfotos der wichtigsten Seiten, hell und dunkel.

### Fehlerbehebungen

- 📦 Ein Materialpreis über 21.474.836,47 € wird im Formular und beim Import abgelehnt, statt erst beim Speichern zu scheitern.
- 📋 Eine Buchung, deren Betrag 21.474.836,47 € je Position, für die Zusatzkosten oder insgesamt übersteigen würde, wird mit einem Hinweis abgelehnt, statt danach nicht mehr zu öffnen zu sein.
- 📋 In der Filterleiste der Buchungsübersicht haben „Zeitraum“ und die Tarifauswahl jetzt dieselbe Form und Höhe wie die übrigen Filter.
- 👤 Das Anonymisieren eines Kontakts entfernt seine Daten auch aus Rücksprachen und Leihschein-Links von Buchungen, die inzwischen jemand anderem gehören, und scheitert nicht mehr an einer sehr langen Bemerkung.
- ⚙️ Namen in Webhook-Nachrichten können keinen Kanal mehr anpingen und keinen Link unterschieben.
- ⚙️ Preise aus amosWEB werden auf den Cent genau übernommen (0,285 € wird 29 Cent statt 28), und ein einzelner Artikel, den kramr nicht übernehmen kann, hält den Abruf der übrigen nicht mehr auf.

### Unter der Haube

- 🖥️ Der Leihschein hinter einem Link wird je Fassung nur einmal erzeugt und ist je Link auf zehn Abrufe pro Minute begrenzt.
- 🖥️ Dokumentation und Neuigkeiten liegen jetzt unter kramr.de; die bisherige Adresse leitet dorthin weiter.
- 🖥️ Antworten von amosWEB und der Update-Prüfung werden höchstens bis 1 MB gelesen.
- 🖥️ Betreiber: Die mitgelieferte `compose.yaml` nennt jetzt PostgreSQL 19 statt 18; wer sie über eine bestehende Installation übernimmt, muss die Datenbank vorher umziehen, sonst startet sie nicht (Anleitung in der Betreiberdoku unter „Updates und Migrationen“, nachgetragen am 29.12.2026).

## Version 1.10.0 (27.11.2026)

Schlagworte: Tarife · Leihschein · Rücksprache · Ansprechpersonen · amosWEB

### Neue Funktionen

- 📦 Jedes Material hat je Tarif einen eigenen Preis und eine eigene Verleihbarkeit; Formular, Bestandsübersicht (Preisspalten im Menü „Ansicht“), Sammelbearbeitung, CSV, Einbettung und amosWEB-Zuordnung folgen der Tarifliste, und ein neuer Tarif ist zunächst überall verleihbar und kostenlos.
- 📦 An Kategorien und Material lässt sich eine Ansprechperson aus dem Verzeichnis eintragen, keine Person wählen oder die der übergeordneten Kategorie erben; das Material zeigt, wer gilt und woher, und beim Löschen einer Person nennt kramr, wie viele Stellen danach wieder erben.
- 📦 Das Material zeigt unter den Preisen, mit welchem amosWEB-Artikel es abgerechnet wird.
- 📋 Jede Ausleihe wählt einen Tarif oder die Eigennutzung, ohne Vorgabe; ihr Preis bleibt, auch wenn der Tarif später umbenannt oder archiviert wird, und ein Tarifwechsel vor der Abholung legt die Positionen neu fest. Übersicht, Kalender, Packliste, Anfrage-Übernahme und Historie nennen den Tarif, und hinter dem Ausleiher steht seine Organisation.
- 📋 Wer Material anfragt, wählt seinen Tarif selbst anhand der öffentlichen Beschreibung; die Geschäftsstelle sieht den Wunsch bei der Übernahme vorbelegt und bestätigt oder ändert ihn.
- 📋 Die Genehmigung einer Ausleihe hält den Leihschein als Revision fest; er lässt sich im Buchungsdetail als PDF mit Unterschriftsfeld und Ausleihbedingungen ansehen, nach „Zurück zu Entwurf“ als „nicht mehr gültig“.
- 📋 Bei der Genehmigung bekommt der Ausleihkontakt den Leihschein per E-Mail und bestätigt ihn mit einem Klick; das Buchungsdetail zeigt, ob und wie bestätigt wurde, die Sachbearbeitung kann eine Bestätigung vor Ort (Papier oder mündlich) eintragen, und ohne Bestätigung bleibt die Abholung mit Hinweis möglich.
- 📋 Ändert sich eine genehmigte Ausleihe, zeigt das Buchungsdetail die Änderungen vorher und nachher, und „Kontakt informieren“ schickt genau eine Mail mit dem neuen Leihschein; Zusatzkosten und Stornierungen erfährt der Kontakt ebenfalls per Mail, ohne neu bestätigen zu müssen.
- 📋 Braucht Material eine Rücksprache (festgelegt an Kategorie und Material), zeigt die Buchung die Karte „Rücksprache“ mit der Ansprechperson; „Rücksprache gehalten“ vermerkt das Gespräch mit Notiz, wer ohne Vermerk genehmigt, bestätigt das ausdrücklich, und die Übernahme einer Anfrage weist darauf hin.
- 📋 Statt anzurufen, schickt die Geschäftsstelle der Ansprechperson eine Zusammenfassung ihrer Positionen per Mail; die Person bestätigt oder lehnt über den Link ab (mit Begründung), gibt bei Bedarf eine Anmerkung und eine Auflage für die Packliste mit, und die Geschäftsstelle wird benachrichtigt.
- 📋 Ändern sich nach Antwort oder Vermerk Zeitraum, Ausleiher oder die Positionen der Person, zeigt die Rücksprache „Veraltet“ mit den Änderungen und verlangt beim Genehmigen wieder die Bestätigung; bei der Abholung ist eine ungeklärte Rücksprache nur ein Hinweis, und die Einbettung sagt am Material, dass eine Rücksprache die Bearbeitung verlängern kann.
- 📋 Unter „Öffnungszeiten“ hinterlegt ein Admin, wann die Geschäftsstelle besetzt ist, mit Bundesland, kirchlichen Feiertagen und Ausnahmen wie Betriebsferien. Fällt ein Abhol- oder Rückgabetermin nicht hinein, nennt kramr den Grund und verlangt beim Setzen, Ändern, Genehmigen und Übernehmen eine Bestätigung; die Buchungsübersicht zeigt den Hinweis und filtert danach.
- 📋 Wer eine Anfrage übernimmt, ablehnt oder einen Anfrage-Link ausstellt, sieht vorher, welche E-Mail an wen hinausgeht; das Buchungsdetail zeigt unter „Mitteilungen“, wann sie gesendet wurde, und die Einstellungen erklären unter „Wann erfährt der Kontakt was?“ alle Anlässe.
- ⚙️ Unter „Tarife“ pflegt ein Admin bis zu sechs Tarife (anfangs „Intern“ und „Extern“): umbenennen, ergänzen, ordnen, archivieren und wieder aktivieren; ein schon verwendeter Tarif wird beim Löschen archiviert.
- ⚙️ Jeder Tarif trägt eine öffentliche Beschreibung, für wen er gilt, und einen internen Hinweis, wie die Sachbearbeitung im Zweifel entscheidet; die Tarifwahl in Buchung und Anfrage-Übernahme zeigt beides, und der Hinweis erreicht nie die Rolle „nur lesen“.
- ⚙️ Unter „Ausleihbedingungen“ pflegen Admins einen Bedingungstext in Fassungen, mit Entwurf, Vorschau und Veröffentlichen; wer eine Anfrage einreicht, bestätigt die gültige Fassung, und Fassung und Zeitpunkt stehen an der Anfrage.
- ⚙️ Unter „Ansprechpersonen“ pflegt ein Admin ein Verzeichnis von Personen, die zu Material Auskunft geben (Name, Funktion, E-Mail, Handynummer, Foto), mit einer Standardperson, die sich erst löschen lässt, wenn eine andere gewählt ist.
- ⚙️ Eine Einbettung kann im Materialdetail unter „Bei Fragen“ die Ansprechperson zeigen: Der Admin schaltet das je Einbettung ein (Vorgabe aus) und hakt an der Person an, ob Name, Foto, E-Mail und Handynummer öffentlich sind; gezeigt wird nur, was beides erlaubt.
- ⚙️ Wer ohne Rolle angemeldet ist, sieht auf der Seite „Kein Zugriff“, an wen er sich wenden kann: Admins lassen sich in der Nutzerverwaltung als Ansprechperson für Berechtigungen markieren, und in den Einstellungen steht ein Hinweistext der Organisation.
- ⚙️ Unter „Integrationen“ schaltet ein Admin das amosWEB-Modul ein, verbindet kramr mit einem Mandanten, erneuert oder beendet die Verbindung und hinterlegt die Angaben für Rechnungen; ohne Zugangsdaten in der Umgebung bleibt das Modul aus.
- ⚙️ In den amosWEB-Einstellungen trägt ein Admin Artikelgruppen mit Bezeichner ein, wählt einen Fallback-Artikel und Artikel für Beschädigung, Verschmutzung und Verlust und ordnet jedem Material mit Preis einen Artikel zu; kramr gleicht jeden Morgen ab und meldet, wenn ein verwendeter Artikel nicht mehr nutzbar ist.

### Verbesserungen

- 📦 Die Kategorien stehen wie die Standorte als Tabelle mit Verbindungslinien, und „Unterkategorie“ legt direkt eine Kategorie unter der gewählten an.
- 📋 Die Karte „Status“ oben in der Buchung zeigt den Verlauf von Entwurf bis Zurückgegeben samt Bezahlung; Konflikt, überfällig und unvollständig stehen am betroffenen Schritt und führen zur passenden Karte. Termine nennen den Wochentag, die Bemerkung steht bei „Wer und wann“, beim Bearbeiten kommen die Stammdaten zuerst, und eine Position mit zu wenig Bestand trägt ein Warnzeichen.
- 📋 In den Materialpositionen einer Buchung mit Konflikt trägt jede betroffene Position das Kennzeichen „Konflikt“, auch wenn dasselbe Material mehrfach gebucht ist oder in einem Set steckt.
- 📋 Die Aktionen einer Buchung stehen in Gruppen (vorwärts, bearbeiten, zurück) mit „Stornieren“ zuletzt und ohne Symbole; „Wird sofort gespeichert“ steht als ruhiger Text hinter der Kartenüberschrift.
- 📋 Beim Speichern eines unvollständigen Buchungs- oder Kontaktformulars meldet jedes fehlende Pflichtfeld sich in der eingestellten Sprache, die Aktionsbox nennt die Zahl, und der Cursor springt ins erste Feld.
- 📋 Dialoge mit Eingabe sind breiter, bauen ihr Feld wie jedes Formular auf und nennen im Titel, worauf sie wirken – „Buchung B26-3 stornieren“, „Anfrage von … ablehnen“, „Kontakt … anonymisieren“.
- 📋 E-Mail-Adressen und Telefonnummern in Tabellen stehen in Textfarbe und werden erst beim Darüberfahren oder Fokussieren unterstrichen; Buchungsnummer und Ausleiher bleiben fette Verweise.
- 👤 Beim Anonymisieren eines Kontakts werden auch Name und E-Mail auf Leihscheinen und Bestätigungen ersetzt; Buchungsnummer, Zeitpunkt, Fassung und Prüfsumme bleiben als Nachweis.
- ⚙️ Der Betreiber kann die Instanz als „development“ oder „demo“ kennzeichnen; dann zeigt die Oberfläche dauerhaft eine Leiste über der Kopfzeile und der Tab-Titel ein Präfix, damit niemand sie für die echte Instanz hält.
- ⚙️ Die Einbettung zeigt in der Verwaltung ihre Adresse zum Kopieren, und mit `?single` öffnet sich die Seite eines Materials ohne „Zurück zur Übersicht“; so lässt sich beides ohne iFrame verlinken.
- ⚙️ Kann der Anmeldedienst E-Mail-Adressen nicht als bestätigt melden, kann der Betreiber kramr ausdrücklich erlauben, sie trotzdem zu übernehmen, damit die Personen ihre Mails bekommen; die Betreiberdoku nennt das Risiko.
- 🖥️ kramr hat ein neues Zeichen: ein orangefarbener Anhänger, dessen Spitze ein „k“ bildet, in der Kopfzeile, auf der Anmeldeseite, im Browser-Tab und in den E-Mails.
- 🖥️ Kartenüberschriften stehen größer und kräftiger, alle Tabellenköpfe haben denselben Stil, und nur die sortierte Spalte ist hervorgehoben.
- 🖥️ Tabellen in Karten (Materialpositionen, Bezahlung, Sets) laufen bis zum Kartenrand, und im Material trennen Linien statt Kästen die Parameter und Preisgruppen.
- 🖥️ In Tabellen hebt sich die Zeile unter dem Mauszeiger und beim Tastaturfokus ab, Mengen, Preise und Beträge stehen rechtsbündig mit gleich breiten Ziffern, und im Bestand ist eine ausgewählte Zeile eingefärbt.
- 🖥️ Blau steht nur noch für Bedienbares und Aktuelles: Tarif-Kennzeichen und gleichbleibende Hinweise im Buchungsformular sind neutral, und die gewählte Ansicht („Tabelle“ oder „Kalender“) ist hell hinterlegt statt gefüllt.
- 🖥️ Auswahlfelder, Filter-Chips und Schaltflächen sind einheitlicher: ein Auswahlbaustein, eckigere Chips mit deutlichem Zustand „an“, das Sperren-Filter trägt sein Wort, die Buchungssuche eine Lupe, und Farbwechsel laufen kurz und entfallen bei reduzierter Bewegung.
- 🖥️ Eingabefelder haben einen deutlicheren Rahmen, und deaktivierte Schaltflächen, Filter und Felder bleiben lesbar.
- 🖥️ Buchungen, Bestand, Kontakte und Anfragen zeigen Titel, Suche und „… anlegen“ sofort und behalten sie beim Laden und bei einem Fehler; nur die Tabelle weicht dem Platzhalter oder der Fehlermeldung.
- 🖥️ Auch Material und der kurze Kontaktdialog melden fehlende Pflichtfelder am Feld, nach dem ersten Speichern erneut beim Verlassen des Feldes, und alle einzeiligen Tabellenzeilen sind gleich hoch.
- 🖥️ Auf dem Smartphone verschiebt sich das Changelog nicht mehr seitlich, „Als abgeholt markieren“ bleibt einzeilig, und im Buchungsformular stehen Abhol- und Rückgabetermin untereinander statt sich zu überlappen.
- 🖥️ Das Changelog nutzt die ganze Breite: links springt eine Leiste zu jeder Version ab 1.0, Einträge stehen enger, der Fachbereich ist ein Symbol mit Legende unter dem Titel, „Läuft gerade“ steht hervorgehoben im Seitenkopf, und eine Version kann Schlagworte tragen, die auch eingeklappt zu sehen sind.

### Fehlerbehebungen

- 📋 Eine Anfrage für eine Person der eigenen Organisation lässt sich jetzt übernehmen; die Buchung erhält die Verleihart Eigennutzung und die gewählte zuständige Person.
- 📋 Mehrere Hinweise in der Karte „Status“ einer Buchung überlappen sich nicht mehr: Jeder bricht innerhalb seines Schritts um und bleibt vollständig lesbar.
- ⚙️ Im Dialog „Artikelgruppe hinzufügen“ bricht die Schaltfläche „Artikel anzeigen“ nicht mehr um.
- ⚙️ Bei Anmeldediensten, deren Adresse keinen Pfad hat (etwa Pocket ID oder Google), wird der erste Administrator wieder eingerichtet, und beim Wechsel der Rollenquelle zurück auf die eingebaute Nutzerverwaltung behält er seine Rolle.

### Unter der Haube

- ⚙️ Die alten Preis- und Verleihbarkeitsfelder des Materials sind entfernt, weil alles über Tarife läuft; zurück auf eine Version vor den Tarifen geht es nur über das Backup.

## Version 1.9.0 (29.10.2026)

### Neue Funktionen

- 📋 Der Betrag einer Buchung ist die Summe ihrer Positionen: Die Karte „Bezahlung“ zeigt je Position den Rechenweg, jede Summe lässt sich anpassen und zurücksetzen, das freie Betragsfeld entfällt.
- 📋 Eine Position behält den Preis vom Anlegen; ändert sich der Preis des Materials, bietet sie „Preis übernehmen“ an. Ein früher von Hand erfasster Betrag einer zurückgegebenen oder stornierten Buchung steht nur noch lesend als „Erfasster Betrag (alt)“.
- 📋 Zusatzkosten für Schaden, Verunreinigung und Verlust erfasst man in der Karte „Bezahlung“ oder auf dem Rückgabe-Bildschirm („Zusatzkosten vormerken“); sie gehen in die Summe ein, und solange sie bestehen, lässt sich die Abholung nicht zurücknehmen.
- 📋 „Alle auswählen“ in der Materialauswahl wählt alles aus, was die Filter zeigen; bei vielen Positionen fragt der Dialog vorher nach, die Schwelle stellt die Verwaltung unter „Auftritt“ ein.
- 📦 Standorte lassen sich verschachteln („Waschraum“ unter „Keller“); Bestandsübersicht, Filter, CSV und Packliste arbeiten mit dem ganzen Pfad, ein Unterstandort übernimmt die Adresse des übergeordneten.
- 📦 Admins geben je Parameter frei, ob er im Menü „Ansicht“ der Bestandsübersicht als Spalte erscheint; nach dem Update ist keiner freigegeben.
- ⚙️ Admins wählen unter „Auftritt“ einen Parameter in € als Reinigungsgebühr; sein Wert belegt den Einzelpreis bei Zusatzkosten „verunreinigt“ vor.

### Verbesserungen

- 📋 In einer Buchungsanfrage tauscht man die Einheit direkt in der Zeile, und mehrere Positionen desselben Materials stehen unter einer Überschrift – im Einreichen-Dialog, auf der Statusseite und in der Anfragen-Ansicht.
- 📋 Eine Sperre darf auch Material enthalten, das sonst nur im Set buchbar ist.
- 📋 Die Karte „Bezahlung“ gleicht der Tabelle der Materialpositionen und listet nur Positionen mit Preis oder geändertem Preis; der Bezahlt-Status steht in der Summenzeile und speichert sofort, und beschädigte oder verlorene Rückgaben tragen in den Materialpositionen ein Warnzeichen.
- 📦 Ein Pflicht-Set lässt sich mit „Bestandteile einzeln berechnen“ so einstellen, dass jeder Bestandteil seinen eigenen Preis zählt; nach dem Update ist das bei Sets ohne eigenen Preis mit bepreisten Bestandteilen schon an, damit bestehende Buchungen nicht kostenlos werden.
- 📦 Ein Standort trägt eine Adresse und eine interne Bemerkung; die Adresse steht in der Packliste.
- 📦 Die Bestandsübersicht nennt unter einem Set seine ersten drei Bestandteile, „Sets aufklappen“ öffnet alle Sets der Seite, und die Suche findet ein Set über den Namen eines Bestandteils.
- 📦 Aufgeklappte Bestandteile stehen eingerückt unter dem Set, bei einem Pflicht-Set mit durchgezogener, bei einem losen mit gestrichelter Linie.
- 📦 Die Materialhistorie nennt das Anlegen und Umbenennen von Einheiten und Änderungen an den Bestandteilen eines Sets.
- ⚙️ Das Anlegen und Entfernen eines externen Kalenders steht im Änderungsprotokoll.
- ⚙️ Die Versionsprüfung fragt die Image-Registry statt GitHub; wer `KRAMR_UPDATE_GITHUB_REPO` gesetzt hatte, trägt `KRAMR_UPDATE_IMAGE` mit dem Image-Namen ein, sonst warnt der Start.
- ⚙️ Installationsanleitung, Updateseite und Produktivvorlage nennen nur öffentlich erreichbare Adressen; Image-Tags stehen ohne „v“ (`1.8.0`).

### Fehlerbehebungen

- 📋 Erinnerung vor der Abholung und Hinweis auf eine überfällige Rückgabe erreichen alle vorgesehenen Empfänger und den Webhook, nicht nur den ersten.
- 📋 Eine überfällige Rückgabe wird auch gemeldet, wenn die Anwendung am Folgetag nicht lief – einmal und bis zu sieben Tage rückwirkend.
- 📋 Eine Konflikt-Benachrichtigung geht auch nach einem Speicherfehler nicht doppelt hinaus.
- 📋 Kalender und Buchungsübersicht zeigen für einen Zeitraum auch bei mehr als 2000 Buchungen alle; bisher fehlten ältere.
- 📋 Teilweise zurückgegebenes Material belegt nur, was draußen ist; falsche Konfliktwarnungen nach einer Verlustmeldung entfallen, und ein Entwurf, dessen Positionen zusammen mehr verlangen als der Bestand, ist markiert (bestehende werden beim nächsten Abgleich gemeldet).
- 📋 Abhol- und Rückgabezeiten, Zeitraumfilter und der Jahreswechsel der Buchungsnummer gelten immer in Berliner Zeit, unabhängig von der Zeitzone des Rechners.
- 📋 Eine Buchungsanfrage per Link nimmt nur Zeiträume ab heute an, höchstens 90 Tage lang und höchstens zwei Jahre im Voraus; der Kalender bietet nur solche Tage an.
- 📋 Die CSV-Datei der Buchungen zeigt Umlaute in Excel richtig an.
- 📦 Der CSV-Export öffnet in der Tabellenkalkulation keine Formeln mehr, auch nicht nach einem Semikolon; beim Re-Import kommen die Texte unverändert zurück.
- 📦 Der Materialimport nimmt höchstens 1000 Zeilen je Datei an und nennt das.
- 📦 Namen von Material, Kategorien, Lagerorten, Einheiten und Parametertypen sind auf 200 Zeichen begrenzt, ein überlanger Name legt die Packliste nicht mehr lahm; bestehende längere Namen vor dem Update kürzen.
- 👤 Beim Anonymisieren eines Kontakts verschwinden seine Daten auch aus Bemerkungen, Gründen und Zusatzkosten-Bezeichnungen seiner Buchungen, unabhängig von der Schreibweise; zusätzliche Empfänger abgeschlossener Buchungen werden gelöscht, die offener beim Abschluss.
- ⚙️ Lehnt das Speichern der E-Mail-Texte einen Text ab, nennt der Hinweis E-Mail und Fassung (Du/Sie), und der Cursor steht im ersten fehlerhaften Feld.
- ⚙️ Hängt der Mailserver, bleibt der Versand nicht stecken, und dieselbe Benachrichtigung geht nicht doppelt hinaus.
- ⚙️ Ein eingebundener Kalender, dessen Auslesen zu lange dauert, wird nach fünf Sekunden abgewiesen, statt die Anwendung auszubremsen.
- 🖥️ Bei abgelaufener Sitzung zeigen Nutzerverwaltung, Profil und weitere Seiten „Erneut anmelden“ statt „nicht abrufbar“; auf Formularen öffnet die Anmeldung in einem neuen Tab, damit das Eingegebene bleibt.

### Unter der Haube

- 📋 Der Konfliktabgleich alle fünf Minuten lädt Buchungen gesammelt und prüft nur Buchungen mit bevorstehender Rückgabe; wird eine Buchung nach ihrer Rückgabezeit verlängert und gerät in Konflikt, wird das erneut gemeldet.
- 📦 Scheitert der CSV-Export, antwortet kramr mit der neutralen Fehlermeldung und protokolliert den Fehler.
- ⚙️ Löschen und Bereinigen von Benachrichtigungen ist bei großem Bestand schneller.
- ⚙️ Neue Versionen sind signiert und tragen eine Herkunftsangabe; die Prüfung steht in der Betreiberdoku unter „Updates“.
- ⚙️ Der Start verweigert `http://`-Adressen für öffentliche Adresse und Anmeldedienst (außer auf dem eigenen Rechner); der Admin-Bootstrap gilt nur beim konfigurierten Anmeldedienst, ein Gruppen-Claim als Text zählt als eine Gruppe.
- ⚙️ Die Sperrliste für Webhook- und Kalenderziele ist länger (lokale Rechnernamen, Multicast, reservierte und Testbereiche, 6to4); ein Webhook-Ziel wird vor jedem Versand geprüft, ein aus `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` entfernter Host bekommt nichts mehr.
- ⚙️ Die SVG-Logo-Prüfung ist strenger, das Logo kommt ohne Ladeerlaubnis, das Protokoll nennt bei Einstellungen keine Werte, und Antworten der Schnittstelle landen nicht im Browser-Cache.
- ⚙️ Die Abmelde-Adresse des Anmeldedienstes wird nur mit `https://` angenommen (`http://` nur auf dem eigenen Rechner), sonst führt die Abmeldung auf die Startseite.
- ⚙️ Backups sind nur für den Betreiber lesbar (vor dem Kopieren außer Haus verschlüsseln, siehe Betreiberdoku), das Backup-Skript führt die `.env` nicht mehr als Skript aus, und das Datenbankpasswort darf nur Buchstaben, Ziffern und `-` `.` `_` `~` enthalten.
- ⚙️ Die Compose-Vorlage vertraut `X-Forwarded-*` nur mit `KRAMR_SERVER_TRUST_PROXY=true` (die Produktionsvorlage setzt es; läuft kramr hinter einem Proxy und fehlt die Zeile, vor dem Update ergänzen); das Caddy-Beispiel hat kein nicht lauffähiges Rate-Limit mehr, das Image keine Frontend-Abhängigkeiten.
- ⚙️ Die Bibliothek für Datei-Uploads ist aktualisiert (Sicherheitslücke geschlossen; kramr war nicht betroffen).
- 🖥️ Nach dem Update meldet sich jede Person einmal neu an: Der Sitzungs-Cookie hat einen neuen Namen und ist besser gegen untergeschobene Cookies von Schwester-Subdomains geschützt.
- 🖥️ E-Mail-Adressen werden nur übernommen, wenn der Anmeldedienst sie als bestätigt meldet; Einrichtung prüfen, sonst bekommen Betroffene keine Mails (Betreiberdoku „Anmeldung und Rollen“).
- 🖥️ Eine Anmeldung beendet die vorige Sitzung desselben Browsers, die Glocke hält keine Sitzung mehr am Leben, und das Abfragen der eigenen Sitzung zählt nicht gegen die Begrenzung der Anmeldeversuche.
- 🖥️ Die größten Oberflächenseiten sind intern aufgeteilt, und Verwaltungsseiten, Import, Auswertung und Versionshinweise laden erst beim Öffnen (bei Fehler mit „Erneut versuchen“).
- 🖥️ Neue Softwarepakete werden erst nach drei Tagen Wartezeit vorgeschlagen, und die Automatisierung für Release und Aufräumen übergibt Eingaben nicht mehr als Text an die Shell.

## Version 1.8.0 (20.10.2026)

### Neue Funktionen

- ⚙️ Unter den Einstellungen gibt es die neue Seite „E-Mail-Texte“: Ein Administrator passt dort Betreff und Text der vier E-Mails an Anfragende an, je in einer Du- und einer Sie-Fassung, und sieht vorab, wie die E-Mail aussieht.
- ⚙️ Unter den Einstellungen pflegt ein Administrator jetzt die Datenschutzerklärung und bis zu vier weitere Links wie das Impressum; sie erscheinen als Fußzeile auf den Seiten für Buchungsanfragen und der Anmeldeseite sowie unter den E-Mails an Anfragende, und der Datenschutzhinweis beim Anfordern des Links verweist auf die Datenschutzerklärung.
- 📋 Zu einer genehmigten oder abgeholten Buchung und zu einer Sperre gibt es jetzt eine Packliste als PDF zum Drucken: mit Kästchen zum Abhaken beim Packen und bei der Übergabe, Spalten für den Zustand bei der Rückgabe und Feldern für die Unterschrift. Ein QR-Code auf jeder Seite öffnet die Buchung und zeigt, ob der Ausdruck noch aktuell ist.
- 📋 Eine falsch erfasste Rückgabe lässt sich einzeln korrigieren, auch während einer Teilrückgabe und nach der Rückgabe der ganzen Buchung; die Rückgabe-Ansicht trennt dazu „Offen“ und „Erfasst“, und bei einer zurückgegebenen Buchung führt „Rückgabe ansehen“ direkt dorthin.
- 📋 Ein Pflicht-Set lässt sich in einer bestehenden Buchung hinzufügen, entfernen und in der Menge ändern, solange nichts davon abgeholt ist; die Bestandteile folgen beim Speichern, und die Historie nennt sie mit ihrem Set.

### Fehlerbehebungen

- 📦 „Nur im Set buchbar“ gibt es nur noch bei den Bestandteilen eines Pflicht-Sets; bei einer losen Gruppe ist die Einstellung nicht mehr sichtbar, denn dort wäre der Bestandteil nirgends buchbar gewesen.
- 📦 Ein Material, das nur im Set buchbar ist, trägt jetzt das Badge „Nur im Set“, und die Karte „Bestandteil von“ nennt das Set dazu.
- 📋 Die Materialauswahl sperrt Material, das nur im Set buchbar ist, mit diesem Grund; eine trotzdem abgelehnte Position meldet es auf Deutsch.
- 📋 Lose Sets sehen in der Buchung jetzt aus wie Pflicht-Sets, mit Set-Symbol und Kennzeichnung am Set selbst; in der Bearbeitung stehen die Mengen eines Sets und seiner Bestandteile in einer Spalte.
- 📋 Nach dem Bearbeiten einer Buchung stehen neu hinzugefügte Materialien, zum Beispiel die Bestandteile eines losen Sets, sofort mit Namen da und nicht erst nach einem Neuladen.
- 📋 Scheitert das Abholen, weil Material nicht im Lager ist, nennt die Meldung jetzt das Material, den Bestand und die Buchung, in der es noch ausgeliehen ist.
- 📋 In der Buchung steht an einer offenen Position schon vor dem Abholen, wenn das Material noch in einer anderen Buchung ausgeliehen ist oder der Bestand nicht reicht.
- 📋 Die Historie einer Buchung nennt bei jeder erfassten oder zurückgenommenen Rückgabe das Material, das verloren, beschädigt oder in Ordnung zurückkam.
- 📋 Beim Bearbeiten einer Buchung steht bei archiviertem Material wieder der Name, und archiviertes Material lässt sich nicht mehr abholen; der Konflikt nennt archiviertes Material jetzt als Ursache.

### Verbesserungen

- ⚙️ Die Einstellungen sind auf eigene Seiten verteilt – Auftritt, Recht & Datenschutz, Benachrichtigungen, Externe Kalender und Version & Updates – in den Verwaltungsgruppen „Organisation“ und „System“, und jede Seite speichert nur ihre eigenen Felder; auf schmalen Bildschirmen steht die Navigation der Verwaltung als Leiste über dem Inhalt.
- 📋 Ändert man in einer Buchung die Menge eines losen Sets, bietet die Zeile „Bestandteile anpassen“ an: Die Mengen der Bestandteile folgen auf Knopfdruck, und ein Hinweis nennt, was sich geändert hat. Das gilt beim Anlegen und beim Bearbeiten.

## Version 1.7.1 (16.10.2026)

### Verbesserungen

- 📦 Ein Material zeigt jetzt, in welchen Sets es Bestandteil ist: als Badge „In n Sets“ in der Bestandsübersicht, das die Sets aufklappt, und als Karte „Bestandteil von“ im Materialdetail.
- 📦 Archivierst du ein Material, das Bestandteil aktiver Sets ist, fragt kramr vorher nach und nennt die Sets – auch in der Sammelbearbeitung; gesperrt ist nichts.
- 📋 Bestandteile, die mit einem losen Set ausgewählt wurden, stehen in Buchung, Rückgabe, Übersicht, Kalender und Anfrage eingerückt unter ihrem Set, und beim Entfernen des Sets fragt kramr, ob sie mit entfernt werden sollen.
- 📋 Die Materialauswahl der Buchungsanfrage hat den Knopf „Bestandteile mit auswählen“ für lose Sets.
- 📋 In der Materialauswahl einer Buchung und einer Buchungsanfrage zeigt „Nur Ausgewählte“ jetzt auch das Material, das schon in der Buchung bzw. Anfrage steht.
- 📋 Die Materialauswahl der Buchungsanfrage hat den Schalter „Bilder anzeigen“, mit dem sich die Bilder ausblenden lassen.
- 📋 Bei Material mit Einzeleinheiten können Anfragende die Einheiten jetzt selbst wählen: schon im Materialdetail der Einbettung und in der Materialauswahl der Anfrage, mit dem Zustand jeder Einheit im gewählten Zeitraum. Die Geschäftsstelle sieht die gewählten Einheiten in der Anfrage und übernimmt sie in die Buchung.

### Fehlerbehebungen

- 🖥️ Ein geöffneter Auswahldialog hat nur noch eine Rollleiste; die Seite dahinter rollt nicht mehr mit.

## Version 1.7.0 (14.10.2026)

### Neue Funktionen

- 🖥️ In der Kopfzeile sucht ein Suchfeld (Strg + K) in Buchungen, Material und Kontakten zugleich und springt mit einem Treffer direkt auf die Buchung, das Material oder den Kontakt.

### Verbesserungen

- 📋 In der Materialauswahl einer Buchung nimmt der Button „Bestandteile mit auswählen“ an einem angehakten losen Set dessen Bestandteile mit - was übersprungen wurde, steht mit Grund darunter.
- 📋 Administratoren können eine Buchung oder Sperre archivieren, statt sie zu löschen: Sie verschwindet aus Listen, Kalender und Auswertung, belegt kein Material mehr und lässt sich über „Archivierte anzeigen“ wiederfinden und reaktivieren.

### Unter der Haube

- 📋 Die Buchungsübersicht prüft Konflikte für alle Zeilen gemeinsam und bleibt dadurch auch mit vielen Buchungen zügig.

## Version 1.6.0 (12.10.2026)

### Neue Funktionen

- 📦 Die Bestandsübersicht lässt sich neben der Tabelle als Raster aus Karten mit Titelbild anzeigen, wobei Suche, Filter und Sortierung bleiben und die Kartengröße im Menü „Ansicht“ gewählt wird.
- 📦 In der Bestandsübersicht lassen sich über „Ansicht“ die Parameter eines Materials als zusätzliche Spalten einblenden, angeboten werden die Parameter der gewählten Kategorie oder ohne Kategorie alle.
- 📦 In der Bestandsübersicht lassen sich mehrere angehakte Materialien auf einmal in eine andere Kategorie oder an einen anderen Lagerort legen, online ein- oder ausblenden, für Personenkreise verleihbar oder nicht verleihbar machen sowie archivieren und reaktivieren.
- 📦 Neu ist die Auswertung der Nutzung: Sie zeigt je Material, wie oft und wie lange es im gewählten Zeitraum verliehen war, wie stark es ausgelastet war, wann es zuletzt verliehen wurde und wie oft es beschädigt oder verloren zurückkam.
- 📦 Die Auswertung der Nutzung öffnet sich in der Bestandsübersicht unter „Weitere Aktionen“, steht je Material im Abschnitt „Nutzung“ (bei Einzelmaterial je Einheit) und lässt sich als CSV herunterladen.

### Verbesserungen

- 📦 Bei Sammelaktionen fragt die Anwendung vorher mit den betroffenen Materialien nach, wenn dabei ein Wert verloren geht, und speichert nichts, sobald ein Material gegen eine Regel verstößt.
- 📦 Die Bestandsübersicht bietet im Menü „Weitere Aktionen“ jetzt „Bestand exportieren (CSV)“, die Datei enthält alle Materialien samt archivierter, öffnet sich in Excel mit richtigen Umlauten und steht auch Nutzern mit der Rolle „Nur-Lesen“ zur Verfügung.
- 📦 Im Material-Formular stehen „Online sichtbar“, die Verleihbarkeit und die Preise jetzt gemeinsam in der Karte „Verfügbarkeit und Preis“, die Kontrollkästchen sind zu Schaltern geworden, und ein kostenloser Tarif zeigt im Preisfeld „kostenlos“.
- 📋 Material kommt in eine Buchung oder Sperre jetzt über den Dialog „Material hinzufügen“, in dem sich mit Suche, Filtern nach Kategorie und Standort, freier Menge im Zeitraum und optionalen Titelbildern mehrere Materialien, Mengen und Einheiten in einem Schritt übernehmen lassen.
- 📋 Der Dialog „Material hinzufügen“ lässt sich bedienen, sobald Abhol- und Rückgabetermin eingetragen sind.
- 📋 In der Buchungsanfrage lassen sich im Dialog „Material hinzufügen“ mehrere Materialien ankreuzen, die Menge steht gleich in der Zeile, und ist mehr gewünscht als im Zeitraum frei, weist die Zeile darauf hin.
- 📋 Die Bestandteile eines Pflicht-Sets stehen in einer Buchung jetzt in einem Streifen unter der Position, statt eine Zeile je Bestandteil zu belegen.
- 📋 Im Buchungsdetail legt „Duplizieren“ aus einer Ausleihe oder Sperre eine neue an, in der Ausleiher, Verleihart, Material und zusätzliche Empfänger schon eingetragen sind und nur der Zeitraum neu gewählt wird.
- 📋 Beim Duplizieren fehlt Material, das nicht mehr buchbar ist, und wird über dem Formular genannt, und die Historie der neuen Buchung verweist auf das Original.
- 📋 Ist der Ausleiher noch kein Kontakt, lässt er sich im Feld „Ausleiher“ über „Kontakt anlegen“ anlegen, ohne die Buchung zu verlassen, und bei gleicher E-Mail-Adresse weist die Anwendung auf den vorhandenen Kontakt hin.
- 📋 Beim Anlegen und Bearbeiten einer Buchung oder Sperre zeigt das Rückgabedatum zunächst den Abholtag, die Uhrzeit wird selbst gewählt, und ein schon gesetzter Rückgabetermin bleibt unberührt.
- 📋 Wer eine Zahlung erlässt, muss jetzt einen Grund angeben, der in der Bezahlung der Buchung und in der Historie steht.
- ⚙️ Administratoren können in den Einstellungen externe Kalender als ICS-Adresse (iCal) einbinden, deren Termine im Buchungskalender nur lesend als Hinweis mit Kalender-Symbol erscheinen, kein Material blockieren und sich im Kalendermenü pro Kalender ein- und ausblenden lassen.
- ⚙️ Benachrichtigungen führen mit einem Klick zur Buchung: Der Webhook-Text endet mit der Adresse der Buchung, und die E-Mails an die Sachbearbeitung haben die Schaltfläche „Buchung öffnen“.
- ⚙️ Die Meldung über einen Konflikt nach einer Bestandsminderung geht jetzt auch an den Webhook.
- ⚙️ In der Nutzerverwaltung bleibt „Als Kontakt anlegen“ auf einem Tablet eine Schaltfläche mit Symbol, und Rollenauswahl, Name und E-Mail-Adresse bleiben lesbar.
- 🖥️ Die Auswahllisten der Filter zeigen ihren Pfeil jetzt einheitlich rechts und in derselben Stärke wie der Zeitraum-Filter.

### Fehlerbehebungen

- 📦 Werden mehr Stück als verloren oder beschädigt zurückgegeben, als im Bestand sind, geht der Bestand auf 0 und die Rückgabe bleibt gespeichert, die Historie nennt den Fehlbetrag, und das Zurücksetzen der Rückgabe gibt nur zurück, was abgezogen wurde.
- 📦 Eine Einheit, die schon vor einer Rückgabe archiviert war, bleibt auch nach dem Zurücksetzen der Rückgabe archiviert.
- 📦 Ein Material, das sich während des Bearbeitens geändert hat, etwa durch eine Rückgabe, lässt sich nicht mehr mit einer veralteten Bearbeitungsansicht überschreiben, stattdessen lädt die Seite neu und weist darauf hin.
- 📦 Ein Preis von 0 gilt jetzt überall als kostenlos, genau wie ein leeres Preisfeld, sodass Anzeige und der Filter „kostenpflichtig“ nicht mehr auseinanderlaufen, und bereits gespeicherte Preise von 0 werden auf „kostenlos“ umgestellt.
- 📋 Werden zwei sich überschneidende Buchungsentwürfe gleichzeitig genehmigt, fragt die Anwendung bei der zweiten Genehmigung nach „Trotzdem genehmigen“, statt beide stillschweigend zu genehmigen.
- 📋 Die Abholung lässt sich nicht mehr zurücknehmen, sobald für die Buchung eine Rückgabe erfasst wurde.
- 📋 Holen zwei Personen gleichzeitig Positionen derselben Buchung ab, bleibt keine Abholung mehr halb gespeichert und ohne Eintrag in der Historie.
- 📋 Das Feld „Einheit“ einer Position in der Buchung ist breiter, sodass auch längere Bezeichnungen vollständig lesbar sind.

### Unter der Haube

- 📦 Im CSV-Export werden jetzt auch Felder entschärft, die mit einem Zeilenumbruch oder mit Leerzeichen vor einem Formelzeichen beginnen.
- 📋 Die E-Mail mit dem Link zur Buchungsanfrage grüßt jetzt ohne Namen, damit kein frei in das öffentliche Formular getippter Text unter dem Absender der Organisation an eine unbestätigte Adresse geht, die E-Mails zu Übernahme und Ablehnung nennen den Namen weiterhin.
- 📋 Eine Menge über 999.999 Stück in einer Buchungsposition oder Rückgabe wird mit einer klaren Fehlermeldung abgelehnt, statt einen Serverfehler auszulösen.
- 👤 Die Kontaktlisten liefern nur noch die Spalten der Liste, Geburtsdatum und Adresse werden erst beim Öffnen eines Kontakts geladen.
- ⚙️ Änderungen an den Einstellungen, etwa an der Webhook-Adresse, werden jetzt im Änderungsprotokoll festgehalten.
- ⚙️ E-Mails gehen nur noch verschlüsselt an den Mailserver, und wer einen internen Mailserver ohne Verschlüsselung nutzt, muss das ausdrücklich abschalten (Betreiber-Dokumentation: Benachrichtigungen, „Verschlüsselte Verbindung“).
- ⚙️ Die Webhook-Adresse und die Adressen externer Kalender lehnen beim Speichern jetzt weitere interne Adressbereiche ab, und für ein Webhook-Ziel in einem solchen Bereich ist eine ausdrückliche Freigabe nötig (Betreiber-Dokumentation: Sicherheit, „Webhooks und ausgehende Verbindungen“).
- ⚙️ Schreibende Anfragen, die ein Browser von einer fremden Seite aus an die Anwendung schickt, werden jetzt abgewiesen, wobei die Einbettung für die Website ausgenommen ist und der Reverse Proxy dafür richtig eingerichtet sein muss (Betreiber-Dokumentation: Sicherheit, „Herkunft schreibender Anfragen“).
- ⚙️ Das Anfrage-Limit lässt sich nicht mehr durch wechselnde IPv6-Adressen umgehen, und eine Abweisung wird nur noch einmal je Adresse und Zeitfenster protokolliert.
- ⚙️ Bei einem Datenbankfehler schreibt die Anwendung nur noch Fehlercode, Einschränkung und Tabelle ins Protokoll, nicht mehr die Werte, die der Fehler enthalten kann, auch beim Anlegen und Freigeben einer Buchung, bei der Konfliktprüfung und bei Fehlern der Aufgabenplanung.
- ⚙️ Eine endgültig gescheiterte E-Mail nennt im Protokoll die Empfängeradresse nicht mehr.
- 🖥️ Jede Anfrage trägt jetzt eine Kennung, die in Fehlermeldungen und im Protokoll des Servers wiederkehrt, sodass sich ein gemeldeter Fehler leichter nachvollziehen lässt.

## Version 1.5.1 (07.10.2026)

### Verbesserungen

- 📋 Sperren können einen Titel tragen, der in der Buchungsübersicht, im Kalender und in der Buchung anstelle des Ausleihers steht und in der Suche gefunden wird.
- 📋 Der Schloss-Filter in der Buchungsübersicht kann Sperren jetzt auch ausblenden: ein Klick zeigt nur Sperren, ein zweiter blendet sie aus, ein dritter hebt den Filter auf.

### Fehlerbehebungen

- 📋 Sperren gelten nach ihrem Ende nicht mehr als überfällig, lösen keine Erinnerung „Überfällige Rückgabe“ mehr aus, und genehmigte Sperren mit abgelaufenem Zeitraum stehen nicht mehr im Arbeitsvorrat der Startseite.
- 📋 Eine Buchung lässt sich nicht mehr abholen, wenn weniger Stück im Lager sind als gebucht (zum Beispiel nach einer verlorenen oder beschädigten Rückgabe); der Hinweis nennt, wie sich das lösen lässt.
- 👤 In der Nutzerverwaltung entfällt „Als Kontakt anlegen“, wenn es für das Konto schon einen Kontakt der eigenen Organisation gibt.

### Unter der Haube

- 📦 Hochgeladene Bilder werden vor der Verarbeitung auf ihr Format geprüft, und die Bildbibliothek ist auf dem neuesten Stand.

## Version 1.5.0 (06.10.2026)

### Verbesserungen

- 📦 Bei jedem Material lässt sich festlegen, ob es an den internen und/oder den externen Personenkreis verliehen wird; ein Personenkreis ohne Verleih hat keinen Preis. Bestand, Buchung und Einbettung zeigen das an, ein Set ist nur verleihbar, wenn alle Bestandteile es sind, und ein Material, das an niemanden verleihbar ist, lässt sich nicht anfragen.
- 📋 Neue Verleihart „Eigennutzung“ für Ausleihen der eigenen Organisation: ohne Tarif, für jedes Material möglich und nur zusammen mit einem Kontakt der „Eigenen Organisation“ – und umgekehrt. Bereits angelegte Buchungen bleiben dabei unverändert.
- 👤 Kontakte der eigenen Organisation brauchen keine Handynummer; in der Nutzerverwaltung legt „Als Kontakt anlegen“ einen solchen Kontakt aus einem Konto an.
- 🖥️ Auf sehr breiten Bildschirmen nutzen Tabellen und der Kalender die volle Breite und zeigen mehr Spalten, während Formulare und Texte weiter mittig und gut lesbar bleiben.
- 🖥️ In der Kopfzeile zeigt eine Glocke mit der Zahl der ungelesenen Benachrichtigungen, was bei Buchungen ansteht (Abholung, überfällige Rückgabe, Konflikte, neue Buchungen); ein Klick öffnet die letzten Einträge, „Alle anzeigen“ führt auf die neue Seite „Benachrichtigungen“, und ein Eintrag springt zur Buchung und gilt dann als gelesen.
- 🖥️ Im eigenen Profil lässt sich je Ereignis und getrennt für Posteingang und E-Mail ein- und ausschalten, was man selbst bekommt; Hinweise bei „Überfällige Rückgabe“ und „Bestandsänderungs-Konflikt“ warnen, dass man dann nichts mehr davon erfährt.

## Version 1.4.0 (04.10.2026)

### Verbesserungen

- 📋 Die Buchungsübersicht lässt sich nun zwischen Tabelle und Kalender umschalten: Der Kalender zeigt jede Buchung als Balken von der Abholung bis zur Rückgabe (nach Woche oder Monat), mit denselben Filtern wie die Tabelle, und ein Klick auf einen Balken zeigt die Kurzfassung der Buchung an der Seite.

### Unter der Haube

- ⚙️ Benachrichtigungen werden jetzt zusätzlich für jeden Nutzer mit Konto gesammelt, auch für Nutzer ohne E-Mail-Adresse; die Anzeige in der Kopfzeile folgt.

## Version 1.3.0 (02.10.2026)

### Verbesserungen

- 📋 Alle E-Mails kommen jetzt als übersichtlich gestaltete Nachricht mit Logo und Namen der Organisation, bei Anfragen mit einer Schaltfläche zum Ausfüllen, und am Ende steht, warum man sie bekommt; wer keine gestalteten E-Mails anzeigt, sieht weiterhin den bisherigen Text.
- ⚙️ In den Einstellungen lassen sich Name und Logo der Organisation hinterlegen; sie erscheinen in der Kopfzeile, auf der Anmeldeseite und auf den Seiten für Buchungsanfragen, ohne Pflege bleibt kramr zu sehen.
- ⚙️ In den Einstellungen lässt sich wählen, ob die Anwendung „Du“ oder „Sie“ sagt (voreingestellt ist „Du“); das gilt für die E-Mails an Anfragende, die Einbettung auf der Website und die Anfrageseiten. Bereits eingereihte E-Mails behalten ihre Anrede.
- ⚙️ Die Einstellung „Anrede“ gilt für die gesamte Oberfläche der Anwendung: mit „Du“ sprechen alle Meldungen, Hinweise und Dialoge die Nutzerinnen und Nutzer direkt an, mit „Sie“ bleibt alles wie bisher; die Umstellung wirkt sofort, ohne die Seite neu zu laden.

### Unter der Haube

- ⚙️ Die öffentliche Dokumentation wird bei jeder Änderung automatisch auf die Dokumentationsseite übertragen; vorher wird geprüft, dass nichts Internes/überflüssiges darin steht, und die Seite muss sich fehlerfrei bauen lassen.
- ⚙️ Die Dokumentationsseite wird nach jeder Übertragung automatisch gebaut und auf GitHub Pages veröffentlicht.

## Version 1.2.1 (01.10.2026)

### Unter der Haube

- ⚙️ Die Build-Pipeline wurde optimiert und ist nun gegen Verbindungsabbrüche beim Abruf von Paket-Abhängigkeiten abgesichert.

## Version 1.2.0 (01.10.2026)

### Verbesserungen

- 🖥️ Das Changelog ist jetzt für alle Nutzer mit einer Rolle einsehbar: ein Klick auf die Versionsnummer oben rechts öffnet die Seite „Changelog“, auf der die neueste Version gleich aufgeklappt ist.
- 📋 Wer den Link zu einer Buchungsanfrage hat, kann sie jetzt in einem eigenen Fenster zusammenstellen: Zeitraum, Material und Mengen eintragen, zwischendurch speichern, sehen, was im Zeitraum frei ist, und die Anfrage einreichen oder zurückziehen; danach zeigt dieselbe Seite den Stand. Speichern zwei Personen gleichzeitig, geht nichts verloren – die zweite bekommt eine Meldung und ihre Änderungen werden aufgelistet.
- 📋 Besucher einer Website können jetzt eine Buchungsanfrage beginnen: Sie geben Name, E-Mail-Adresse und Handynummer an und bekommen per E-Mail einen Link, über den die Anfrage später zusammengestellt wird; die Schaltflächen „Anfrage stellen“ und „Dieses Material anfragen“ stehen in der Materialübersicht.
- 📋 Anfragen von der Website lassen sich im neuen Bereich „Anfragen“ prüfen: Die Zahl der eingereichten Anfragen steht in der Navigation, die ältesten stehen auf der Startseite, und im Detail sehen Sachbearbeiter, was frei ist. Sie übernehmen eine Anfrage als Entwurf (Kontakt, Verleihart und zuständige Person wählen; was sich nicht buchen lässt, wird vorher genannt) oder lehnen sie mit Begründung ab – die anfragende Seite erfährt es per E-Mail. Offene Links lassen sich widerrufen, bei ausgestellten Links lässt sich die Positionsgrenze anheben.
- 👤 In der Kontaktansicht stellen Sachbearbeiter mit „Anfrage-Link ausstellen“ einen Link für genau diesen Kontakt aus (mit wählbarer Positionsgrenze bis 200, auf Wunsch per E-Mail), kopieren ihn einmalig, und die Karte „Anfrage-Links“ zeigt, was aus den ausgestellten Links geworden ist.
- ⚙️ Administratoren legen unter „Verwaltung › Website-Einbindung“ Einbettungen an, wählen die gezeigten Kategorien, pflegen die Liste der Websites, die einbetten dürfen, und kopieren den fertigen Code für ihre Website.
- 📦 Einzelne Materialien lassen sich jetzt von jeder Online-Anzeige ausschließen: „Online sichtbar“ im Material-Formular, und im Bestand können mehrere Materialien auf einmal ein- oder ausgeblendet werden. Nicht online sichtbare Materialien sind am durchgestrichenen Globus erkennbar.
- ⚙️ Administratoren legen bei jedem Parameter fest, ob er später online erscheinen darf; bisher vorhandene Parameter bleiben intern, und in der Parameterliste steht dazu die neue Spalte „Online“.
- 🖥️ Schrift, Eingabefelder und Schaltflächen sind größer und besser lesbar: Tabellen stehen in derselben Schriftgröße wie in einer Tabellenkalkulation, und Beschriftungen, Hinweise und Badges sind nicht mehr winzig. Die Schrift IBM Plex wird jetzt mitgeliefert, statt je nach Rechner durch eine andere ersetzt zu werden – geladen vom eigenen Server, nicht aus dem Internet.
- 🖥️ Das dunkle Erscheinungsbild ist jetzt kühles Grau statt bräunlich, die Anmeldeseite zeigt das kramr-Zeichen groß über dem Anmeldefeld, und in der Kopfzeile steht es klein neben dem Namen – ein Klick darauf führt zur Startseite.

### Fehlerbehebungen

- 📋 Lange Beschriftungen in der Aktionsbox einer Buchung laufen nicht mehr aus ihrer Schaltfläche heraus.
- 🖥️ Die Markierung des geöffneten Bereichs in der Navigation sitzt jetzt bündig auf der Linie unter der Kopfzeile.
- 📋 Im Anfragen-Eingang steht in der Spalte „Eingereicht“ bei Anfragen, die nie eingereicht wurden (offen, verfallen, widerrufen), jetzt „–“ statt ihres Erstellungsdatums.

### Unter der Haube

- ⚙️ Die öffentlichen Seiten für Websites und Anfrage-Links sind als Ganzes auf Sicherheit geprüft: Fehlermeldungen auf einem Anfrage-Link nennen den Link nicht mehr und werden wie alle öffentlichen Antworten nie zwischengespeichert. Die Betriebsdokumentation beschreibt jetzt, was der Reverse Proxy für Einbettungen und Anfrage-Links beachten muss (keine eigenen Rahmen-Header, Anfrage-Links nicht ins Zugriffsprotokoll) und wie lange Anfragedaten aufbewahrt werden.
- ⚙️ Die Demo-Daten enthalten jetzt zwei Einbettungen samt erlaubter Website, ein nicht online sichtbares Material, öffentliche Parameter und Buchungsanfragen in jedem Stand; ein neuer Ende-zu-Ende-Test geht von einer fremden Website über die Anfrage per E-Mail-Link bis zur Übernahme als Entwurf.
- 📋 Grundlage für Buchungsanfragen über die Website: Speicherung, Fristen und Löschung – eine Anfrage ist noch keine Buchung und belegt kein Material; nicht übernommene Anfragen verschwinden nach 90 Tagen, übernommene verlieren nach 30 Tagen die persönlichen Angaben, und beim Anonymisieren eines Kontakts gehen seine Anfragen mit.
- 📦 Die Materialübersicht für fremde Websites ist jetzt fertig gestaltet: Besucher sehen Karten mit Bild, Preisen und Bestand, können nach Name, Kategorie und Zeitraum filtern, sehen dann die Verfügbarkeit, und öffnen zu jedem Material eine Detailseite mit Bildern, Eigenschaften und Set-Inhalt; die Seiten passen ihre Höhe an die Website an und folgen wahlweise dem hellen oder dunklen Erscheinungsbild.
- 📦 Der Server liefert jetzt den Materialbestand einer Einbettung für fremde Websites aus, ohne Anmeldung: nur aktive, online sichtbare Materialien im Umfang der Einbettung, mit öffentlichen Parametern, Bildern, Preisen, Bestand und – bei gewähltem Zeitraum – Verfügbarkeit; Standort, Einheiten-Bezeichnungen und interne Parameter erscheinen nie. Die Anzeige auf der Website selbst folgt in einem späteren Schritt.
- 📦 Vorbereitung für die Verfügbarkeitsanzeige auf der Website: Die Anwendung kann intern für ein Material und eine gewünschte Menge sagen, ob es im Zeitraum verfügbar, voraussichtlich nicht verfügbar oder nicht verfügbar ist.
- ⚙️ Der Server kann jetzt Seiten für fremde Websites ausliefern: Administratoren können Einbettungen anlegen und festlegen, welche Websites sie einrahmen dürfen, und die Anwendung selbst lässt sich weiterhin nirgends einrahmen; eine Kategorie, die eine Einbettung verwendet, lässt sich nicht mehr löschen.

## Version 1.1.0 (30.09.2026)

### Verbesserungen

- 📋 In der Buchungsübersicht steht bei internen Buchungen die Organisation des Ausleihers in Klammern hinter dem Namen.
- 📋 Eine Sperre heißt im Detail jetzt „Sperre Nr. …“, und eine leere Bemerkung wird in der Buchung nicht mehr angezeigt.
- 📋 Das Feld „Zusätzliche Benachrichtigungsempfänger“ zeigt beim Anlegen einer Buchung ein Beispiel.
- 👤 Nach dem Anlegen eines Kontakts erscheint die Bestätigung als grüne Erfolgsmeldung statt in Rot.
- 📋 Die Startseite zeigt jetzt nur noch Buchungen mit offener Aufgabe (Entwurf, Genehmigt, Abgeholt) samt Überfälligen und Konflikten, hat direkte Knöpfe zum Anlegen von Buchung und Material und verweist auf die vollständige Buchungsliste.
- 📋 In der Buchungsübersicht gibt es einen Filter nur für Sperren (Schloss-Symbol), und ein Klick auf „Sperre“, „intern“ oder „extern“ in der Zeile filtert auf diesen Tarif.
- 📦 Auf der Startseite steht unter den Buchungen eine Tabelle „Material ohne Bestand“, damit Fehlbestände sofort auffallen.
- 📋 Eine Buchung, deren Material eine andere, bereits markierte Buchung braucht, zeigt jetzt einen Hinweis mit Links auf diese Buchungen (in der Übersicht als „Beansprucht“). Wird eine Buchung trotz Konflikt genehmigt, erfährt die betroffene Sachbearbeitung das per E-Mail bzw. Webhook.

### Fehlerbehebungen

- 📋 „Ausstehende Abholung“ in der Buchungsübersicht zeigt keine Sperren mehr, weil für eine Sperre nie etwas abgeholt wird.
- 📋 Bei einer stornierten Buchung lassen sich Betrag und Bezahlstatus nicht mehr ändern; die bisherigen Angaben bleiben sichtbar.
- 📋 Die Konflikt-Meldung in der Buchung nennt jetzt getrennt, wie viel diese Buchung braucht, wie viel im Bestand ist und wie viel im Zeitraum frei ist (statt einer falschen Summe wie „4 von 9"); vorgemerkte Entwürfe anderer Buchungen stehen gesondert.

## Version 1.0.0 (28.09.2026)

### Verbesserungen

- 📋 Beim Anlegen und Bearbeiten einer Buchung zeigt jede Position jetzt, wie viel vom Material im gewählten Zeitraum noch frei ist, warnt bei Übernachfrage, und bei Einzeleinheiten sind bereits belegte Einheiten in der Auswahl entsprechend gekennzeichnet.
- 📋 Von einer Kontakt- oder Materialseite aus lässt sich jetzt direkt eine neue Buchung mit vorausgefülltem Kontakt bzw. Material anlegen.
- 📋 Beim Anlegen einer Buchung lassen sich jetzt zusätzliche Empfängerinnen und Empfänger für Benachrichtigungen angeben.
- 🖥️ Bestand, Buchungen und Kontakte filtern jetzt über dieselbe Filterleiste, der Buchungsstatus steht in der Liste als beschrifteter Text statt nur als Symbol, und die Bezahlung einer Buchung ist deutlich als sofort speichernde Sonderaktion gekennzeichnet.
- ⚙️ Neue Konten sehen erst etwas, wenn ein Admin eine Rolle vergibt.

### Fehlerbehebungen

- 📋 Eine neu angelegte Sperre lässt sich jetzt wie vorgesehen genehmigen – der Knopf dafür fehlte.
- 🖥️ Im Kalender lassen sich Monat und Jahr jetzt direkt auswählen statt sich nur Monat für Monat vorzuklicken, die Änderungshistorie zeigt Einträge jetzt zuverlässig in der Reihenfolge, in der sie entstanden sind, und mehrere kleine Darstellungsfehler bei schmalem Bildschirm sind behoben.

### Unter der Haube

- ⚙️ Alle Umgebungsvariablen tragen jetzt einheitlich das Präfix `KRAMR_` und sind nach Bereichen benannt; für den Betrieb gibt es eine eigene, sichere Vorlage sowie eine durchgehende Installationsanleitung. **Vor dem Update die `.env` und die Crontab-Zeile der Datensicherung nach der Betreiber-Dokumentation (Seite „Umgebungsvariablen“) umstellen** – die alten Variablennamen werden weder gelesen noch gemeldet, und `KRAMR_SERVER_PUBLIC_URL` muss im Docker-Stack jetzt gesetzt sein.
- 🖥️ Wenn eine Seite nicht geladen werden kann, lässt sie sich jetzt direkt über „Erneut versuchen“ neu laden, ohne die ganze Seite neu zu öffnen.
- ⚙️ Ein Release entsteht nur noch aus grüner CI, und der Sicherheitsscan des Images blockiert jetzt vor der Veröffentlichung statt nur zu warnen.

<!-- release-notes:end -->
