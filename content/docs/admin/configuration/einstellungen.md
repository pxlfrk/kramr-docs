---
title: Einstellungen
description: Die fachlichen Einstellungen von kramr mit Typ, Standardwert und Bedeutung.
audience: admin
order: 22
---

# Einstellungen

Die fachlichen Werte ändert ein Admin in der Oberfläche unter „Verwaltung“, in den Gruppen „Organisation“ und „System“.
Sie liegen in der Datenbank und gelten sofort, ohne Neustart.
Einige haben einen Startwert aus einer Umgebungsvariable; der gilt nur, bis die Einstellung zum ersten Mal gespeichert wurde.
Die Variablen stehen unter [Umgebungsvariablen](umgebungsvariablen.md).

<!-- settings-registry:start - generated from ops/env-registry.yaml, do not edit -->

| Schlüssel | Art | Standard | Bedeutung |
| --- | --- | --- | --- |
| `reminder.lead_time_days` | Tage (ganze Zahl) | `2` Tage, Startwert aus `KRAMR_DEFAULT_REMINDER_LEAD_TIME_DAYS` | Wie viele Tage vor dem geplanten Abholtermin die Erinnerung verschickt wird. |
| `contacts.inactivity_period_days` | Tage (ganze Zahl) | `1095` Tage (3 Jahre), Startwert aus `KRAMR_DEFAULT_CONTACT_INACTIVITY_PERIOD_DAYS` | Nach so vielen Tagen ohne Buchung schlägt kramr vor, einen Kontakt zu anonymisieren. Anonymisiert wird nie automatisch. |
| `notification.webhook_url` | Text | leer (kein Webhook) | Adresse, an die kramr Benachrichtigungen als JSON schickt, zum Beispiel an einen Chat-Kanal. Offensichtlich interne Ziele lehnt kramr ab; Ausnahmen legst du mit `KRAMR_NOTIFICATION_WEBHOOK_ALLOWED_HOSTS` fest. |
| `notification.notify_creator` | Ja oder Nein | `false` | Ob auch die Person, die eine Buchung angelegt hat, die Benachrichtigungen zu dieser Buchung erhält, zusätzlich zur zuständigen Person. |
| `notification.notify_admins_on_new_booking` | Ja oder Nein | `false` | Ob alle Admins beim Anlegen einer Buchung benachrichtigt werden. |
| `notification.always_notify_recipients` | Mailadressen, durch Komma getrennt | leer | Adressen, die jede Benachrichtigung erhalten, unabhängig von den beiden Schaltern darüber. |
| `update_check.enabled` | Ja oder Nein | `true`, Startwert aus `KRAMR_DEFAULT_UPDATE_CHECK_ENABLED` | Ob die Einstellungsseite „Version und Updates“ bei der Image-Registry nach einer neueren Version fragen darf. Ausgeschaltet findet kein ausgehender Aufruf statt. |
| `telemetry.enabled` | Ja oder Nein | `false`, Startwert aus `KRAMR_DEFAULT_TELEMETRY_ENABLED` | Ob einmal täglich die anonyme Nutzungsstatistik an die Annahmestelle geht. Bei `KRAMR_ENVIRONMENT=demo` immer aus. Geändert wird sie unter: Verwaltung › System › Version und Updates. |
| `booking_photos.pickup_enabled` | Ja oder Nein | `true`, Startwert aus `KRAMR_DEFAULT_BOOKING_PHOTOS_PICKUP_ENABLED` | Ob sich bei der Abholung Fotos vom Material aufnehmen lassen. Ausgeschaltet sind vorhandene Fotos verborgen, nicht gelöscht; die Löschfrist läuft weiter. Der Vermerk bei der Abholung bleibt verfügbar. Geändert wird sie unter: Verwaltung › System › Funktionen. |
| `booking_photos.return_enabled` | Ja oder Nein | `true`, Startwert aus `KRAMR_DEFAULT_BOOKING_PHOTOS_RETURN_ENABLED` | Ob sich bei der Rückgabe Fotos vom Material aufnehmen lassen. Ausgeschaltet sind vorhandene Fotos verborgen, nicht gelöscht; die Löschfrist läuft weiter. Geändert wird sie unter: Verwaltung › System › Funktionen. |
| `booking_photos.retention_months` | Zahl | `12` Monate, Startwert aus `KRAMR_DEFAULT_BOOKING_PHOTOS_RETENTION_MONTHS` | Wie viele Monate nach der vollständigen Rückgabe kramr die Fotos einer Buchung löscht, 0 bis 120. `0` löscht nie. Fotos von beschädigtem oder verlorenem Material bleiben, solange die Zahlung offen ist. Geändert wird sie unter: Verwaltung › System › Funktionen. |
| `calendar.subscriptions_enabled` | Ja oder Nein | `true` | Ob Nutzer im eigenen Profil ein Kalender-Abo einrichten können und die Adressen antworten. Ausgeschaltet antwortet jede Adresse mit `404`; wieder eingeschaltet gelten die bestehenden weiter. Geändert wird sie unter: Verwaltung › System › Externe Kalender. |
| `borrower_reminder.pickup_enabled` | Ja oder Nein | `false` | Ob die ausleihende Person vor der Abholung einer genehmigten Ausleihe eine Erinnerung per E-Mail bekommt. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `borrower_reminder.pickup_lead_days` | Tage (ganze Zahl) | `2` Tage | Wie viele Tage vor der Abholung diese Erinnerung hinausgeht, 0 bis 30. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `borrower_reminder.return_enabled` | Ja oder Nein | `false` | Ob die ausleihende Person vor der Rückgabe eine Erinnerung per E-Mail bekommt. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `borrower_reminder.return_lead_days` | Tage (ganze Zahl) | `1` Tag | Wie viele Tage vor der Rückgabe diese Erinnerung hinausgeht, 0 bis 30. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `borrower_reminder.overdue_enabled` | Ja oder Nein | `false` | Ob die ausleihende Person bei überfälliger Rückgabe eine E-Mail bekommt, höchstens zweimal. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `borrower_reminder.overdue_repeat_days` | Tage (ganze Zahl) | `3` Tage | Wie viele Tage nach der ersten Überfällig-Mail die zweite und letzte hinausgeht, 1 bis 30. Geändert wird sie unter: Verwaltung › Organisation › E-Mail-Texte. |
| `embed.allowed_origins` | Webadressen, eine je Eintrag | leer (keine fremde Einbettung) | Die Webseiten, die eine Einbettung in einem Rahmen anzeigen dürfen. Geändert wird sie unter: Verwaltung › System › Website-Einbindung. |
| `organisation.name` | Text | leer (kramr zeigt seinen eigenen Namen) | Name der Organisation in der Kopfzeile, auf der Anmelde- und den Anfrageseiten und in E-Mails. Höchstens 80 Zeichen. |
| `access.contact_note` | Text | leer | Hinweis der Organisation auf der Seite „Kein Zugriff“, die eine angemeldete Person ohne Rolle sieht, zum Beispiel an wen sie sich wendet oder welche Gruppe beim Anmeldedienst fehlt. Reiner Text, höchstens 500 Zeichen, Zeilenumbrüche bleiben erhalten. Er steht unter den Admins, die in der Nutzerverwaltung als Ansprechperson markiert sind. |
| `custodian.default` | Ansprechperson (Auswahl) | leer (keine Standardperson) | Die globale Standardperson aus dem Verzeichnis der Ansprechpersonen, an der Material hängt, für das weder Material noch Kategorie eine Person bestimmen. Gewählt wird eine Person oder keine; die Änderung steht im Audit-Log. Eine Person, die hier steht, lässt sich nicht löschen. |
| `legal.privacy_policy_url` | Text | leer (keine Datenschutzerklärung verlinkt) | Adresse der Datenschutzerklärung, nur mit `https://`. Sie steht als Fußzeile auf den Anfrageseiten und der Anmeldeseite sowie in den E-Mails an Anfragende, und die Seite zum Anfordern des Links verlinkt sie im Datenschutzhinweis. |
| `legal.links` | Liste aus Beschriftung und Adresse (höchstens 4) | leer (keine weiteren Links) | Bis zu 4 weitere Links aus Beschriftung und Adresse, zum Beispiel Impressum oder Kontakt, nur mit `https://`. Sie stehen in der gepflegten Reihenfolge hinter der Datenschutzerklärung. |
| `request_mail.link_self_service` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail mit dem Link zur Anfrage, wenn die anfragende Person ihn selbst angefordert hat, je in einer Du- und einer Sie-Fassung. Gepflegt auf der Seite „E-Mail-Texte“. |
| `request_mail.link_staff_issued` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail mit dem Link zur Anfrage, den die Geschäftsstelle ausgestellt hat, je in einer Du- und einer Sie-Fassung. |
| `request_mail.taken_over` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail, dass die Anfrage übernommen wurde, je in einer Du- und einer Sie-Fassung. |
| `request_mail.declined` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail, dass die Anfrage abgelehnt wurde, je in einer Du- und einer Sie-Fassung; der Text muss die Begründung enthalten. |
| `request_mail.lending_slip` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail mit dem Leihschein, die die ausleihende Person bei der Genehmigung einer Ausleihe in einem Tarif erhält, je in einer Du- und einer Sie-Fassung; erlaubte Platzhalter sind die Buchungsnummer, der Name der Organisation und das Ende der Gültigkeit des Links. |
| `request_mail.booking_changed` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail, die die ausleihende Person nach „Ausleihende informieren“ bei einer Änderung der Buchung erhält, je in einer Du- und einer Sie-Fassung; die Gegenüberstellung der Änderungen, die Schaltfläche „Leihschein bestätigen“ und der Leihschein im Anhang sind fest; erlaubte Platzhalter sind die Buchungsnummer, der Name der Organisation und das Ende der Gültigkeit des Links. |
| `request_mail.extra_charges` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail, die die ausleihende Person bei erfassten Zusatzkosten erhält, je in einer Du- und einer Sie-Fassung; der aktualisierte Leihschein hängt an, eine Bestätigung wird nicht verlangt; erlaubte Platzhalter sind die Buchungsnummer und der Name der Organisation. |
| `request_mail.booking_cancelled` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail, die die ausleihende Person bei der Stornierung einer Buchung mit Leihschein erhält, je in einer Du- und einer Sie-Fassung; der Stornogrund wird nie genannt; erlaubte Platzhalter sind die Buchungsnummer und der Name der Organisation. |
| `request_mail.consultation_summary` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der Mail an die Ansprechperson mit der Zusammenfassung zur Rücksprache und dem Link zur Antwortseite, je in einer Du- und einer Sie-Fassung; Zusammenfassung, Angaben zur ausleihenden Person und Schaltfläche bleiben fest; erlaubte Platzhalter sind die Buchungsnummer, der Name der Organisation, der Name der Ansprechperson und das Gültigkeitsende des Links. |
| `request_mail.pickup_reminder_contact` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der E-Mail zur Erinnerung an die Abholung, je in einer Du- und einer Sie-Fassung; Material, Öffnungszeiten und Ansprechperson sind fest; erlaubte Platzhalter sind der Termin, die Buchungsnummer und der Name der Organisation. |
| `request_mail.return_reminder_contact` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der E-Mail zur Erinnerung an die Rückgabe, je in einer Du- und einer Sie-Fassung; Material, Öffnungszeiten und Ansprechperson sind fest; erlaubte Platzhalter sind der Termin, die Buchungsnummer und der Name der Organisation. |
| `request_mail.return_overdue_contact` | Texte einer E-Mail (Du- und Sie-Fassung) | leer (die Vorgabe) | Betreff und Text der E-Mail bei überfälliger Rückgabe, je in einer Du- und einer Sie-Fassung; Material, Öffnungszeiten und Ansprechperson sind fest; erlaubte Platzhalter sind der Termin, die Buchungsnummer und der Name der Organisation. |
| `booking.select_all_confirm_threshold` | Zahl | `50`, ohne Umgebungsvariable | Ab wie vielen hinzugefügten Positionen „Alle auswählen“ in der Materialauswahl vorher fragt. Eine ganze Zahl von 1 bis 10000. |
| `extra_charge.cleaning_fee_parameter_type` | parameter-type | leer (keine Reinigungsgebühr vorbelegt) | Der Parameter-Typ, dessen Wert (eine Zahl in €) den Einzelpreis einer Zusatzkosten-Position „verunreinigt“ vorbelegt. Zur Auswahl stehen Zahl-Parameter mit der Einheit „€“; ohne Auswahl wird nichts vorbelegt. |
| `office.opening_hours` | opening-hours | leer (alle Tage geschlossen, kein Hinweis) | Die Öffnungszeiten der Geschäftsstelle, je Wochentag null bis vier Zeiträume in Ortszeit. Ein Zeitraum reicht bis zum Ende ausschließlich. Solange kein Wochentag einen Zeitraum hat, zeigt kramr keinen Hinweis. |
| `office.opening_hours_deviations` | opening-hours-deviations | leer (keine Ausnahmen) | Ausnahmen von den Wochenzeiten, etwa Betriebsferien, je mit Datum oder Zeitraum, Bezeichnung und entweder geschlossen oder abweichenden Zeiten. Eine Ausnahme gilt vor Feiertag und Wochentag. |
| `office.federal_state` | Auswahl | `BE` (Berlin), ohne Umgebungsvariable | Das Bundesland, dessen gesetzliche Feiertage kramr berechnet. An einem Feiertag gilt die Geschäftsstelle als geschlossen. |
| `office.church_holidays` | holiday-list | leer (keine kirchlichen Feiertage) | Die angekreuzten kirchlichen Feiertage, die zusätzlich als geschlossen gelten. Zur Auswahl stehen Heilige Drei Könige, Gründonnerstag, Fronleichnam, Mariä Himmelfahrt, Reformationstag, Allerheiligen, Buß- und Bettag und Heiligabend. |
| `office.term` | Auswahl | `head_office` (Geschäftsstelle), ohne Umgebungsvariable | Wie die Stelle heißt, die Anfragen und Buchungen bearbeitet, in der ganzen Oberfläche und in den E-Mails, auf Deutsch und Englisch mit passenden Artikeln und Fällen. Zur Auswahl stehen `head_office` (Geschäftsstelle), `office` (Büro), `lending_service` (Verleih), `equipment_desk` (Materialausgabe) und `team` (Team). Gespeicherte eigene E-Mail-Texte bleiben unverändert; die öffentlichen Seiten lesen die Einstellung ohne Anmeldung. Geändert wird sie unter: Verwaltung › Organisation › Auftritt. |
| `amosweb.enabled` | Ja oder Nein | `false`, ohne Umgebungsvariable | Ob das amosWEB-Modul eingeschaltet ist. Einschalten lässt es sich nur, wenn `KRAMR_AMOSWEB_APP_TOKEN`, `KRAMR_AMOSWEB_APP_KEY` und `KRAMR_SECRETS_KEY` gesetzt sind. Ausgeschaltet bleibt eine bestehende Verbindung erhalten, alle anderen amosWEB-Einstellungen sind gesperrt. Geändert wird sie unter: Verwaltung › System › Integrationen. |
| `amosweb.base_url` | Text | leer | Die Adresse der amosWEB-Instanz, nur `https://` und ohne Pfad, und nur ein Host, den `KRAMR_AMOSWEB_ALLOWED_HOSTS` zulässt. Offensichtlich interne Ziele lehnt kramr ab. Eine bestehende Verbindung behält die Adresse, mit der sie hergestellt wurde. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Einrichtung. |
| `amosweb.debtor_contact_id` | Text | leer | Die ID des Platzhalter-Kontakts in amosWEB, auf den Rechnungen vorerst lauten. Eine ganze Zahl; die ID steht in amosWEB beim Kontakt. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `amosweb.debtor_address_id` | Text | leer | Die ID der Anschrift des Platzhalter-Kontakts in amosWEB. Eine ganze Zahl. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `amosweb.debtor_email_id` | Text | leer | Die ID der E-Mail-Adresse des Platzhalter-Kontakts in amosWEB. Optional; eine ganze Zahl. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `amosweb.creditor_bank_detail_id` | Text | leer | Die ID der Bankverbindung in amosWEB, auf die Rechnungen lauten. Eine ganze Zahl. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `amosweb.responsible_user_id` | Text | leer | Die ID der Sachbearbeitung in amosWEB, die Rechnungen angelegt bekommen. Eine ganze Zahl. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `amosweb.payment_term_days` | Zahl | `14` Tage, ohne Umgebungsvariable | Nach wie vielen Tagen eine Rechnung fällig ist. Eine ganze Zahl von 0 bis 365. Geändert wird sie unter: Verwaltung › System › Integrationen › amosWEB › Rechnungsangaben. |
| `ui.address_form` | Auswahl | `informal`, Startwert aus `KRAMR_DEFAULT_ADDRESS_FORM` | Ob die deutschen Texte „Du“ (`informal`) oder „Sie“ (`formal`) sagen. Die öffentlichen Seiten lesen sie ohne Anmeldung. |

<!-- settings-registry:end -->

## Einstellungsseiten im Überblick

Jede Seite hat ihre eigene Schaltfläche „Speichern“; sie speichert nur die Felder dieser Seite.
Wer eine Seite mit ungespeicherten Änderungen verlässt, wird vorher gefragt.
Was sofort gespeichert wird, etwa ein Logo oder ein externer Kalender, steht in einem eigenen Kasten mit dem Hinweis „Wird sofort gespeichert“.

| Gruppe | Seite | Inhalt |
| --- | --- | --- |
| Organisation | Auftritt | `organisation.name`, `office.term`, `access.contact_note`, `ui.address_form`, `booking.select_all_confirm_threshold`, `extra_charge.cleaning_fee_parameter_type` und die Logos für Oberfläche und E-Mails |
| Organisation | Tarife | die Liste der Tarife, siehe [Tarife](#tarife) |
| Organisation | Ansprechpersonen | `custodian.default` und das Verzeichnis der Ansprechpersonen, siehe [Ansprechpersonen](#ansprechpersonen) |
| Organisation | Öffnungszeiten | `office.opening_hours`, `office.federal_state`, `office.church_holidays` und `office.opening_hours_deviations`, siehe [Öffnungszeiten](#öffnungszeiten-der-geschäftsstelle) |
| Organisation | Ausleihbedingungen | der Bedingungstext in Fassungen, siehe [Ausleihbedingungen](#ausleihbedingungen) |
| Organisation | Recht und Datenschutz | `legal.privacy_policy_url`, `legal.links` und `contacts.inactivity_period_days` |
| Organisation | E-Mail-Texte | die `request_mail.*`-Texte, siehe [E-Mail-Texte](#e-mail-texte-an-anfragende) |
| System | Benachrichtigungen | `reminder.lead_time_days` (Erinnerungen an das Team), die sechs Schlüssel `borrower_reminder.*` (Erinnerungen an Ausleihende), die Empfänger (`notification.notify_creator`, `notification.notify_admins_on_new_booking`, `notification.always_notify_recipients`) und `notification.webhook_url`; darunter die fehlgeschlagenen Benachrichtigungen der letzten 7 Tage |
| System | Funktionen | `booking_photos.pickup_enabled`, `booking_photos.return_enabled` und `booking_photos.retention_months`, siehe [Optionale Funktionen](#optionale-funktionen) |
| System | Externe Kalender | `calendar.subscriptions_enabled` und die eingebundenen Kalender, siehe [Externe Kalender](externe-kalender.md) |
| System | Website-Einbindung | `embed.allowed_origins` und die Einbettungen |
| System | Version und Updates | die laufende Version und `update_check.enabled` |

Die frühere Adresse `/settings` führt auf die Seite „Auftritt“.

## Optionale Funktionen

Unter *Verwaltung › System › Funktionen* schaltest du Funktionen, die nicht jede Organisation braucht, für alle ein oder aus.
Zurzeit sind das die Fotos bei der [Abholung](../../user/pickup-and-return/index.md#fotos-und-vermerk-bei-der-abholung) und bei der [Rückgabe](../../user/pickup-and-return/index.md#fotos-und-vermerk), beide ab Werk eingeschaltet und einzeln schaltbar.

- Schaltest du die Fotos eines Anlasses aus, verschwinden dort Kamera und vorhandene Fotos aus der Oberfläche; der Vermerk bleibt.
  Gelöscht wird dadurch nichts; schaltest du sie wieder ein, sind die Fotos wieder da, soweit ihre Löschfrist nicht abgelaufen ist.
- „Fotos löschen nach“ legt die Löschfrist fest; sie gilt auch für ausgeblendete Fotos und lässt sich nur ändern, solange mindestens eine der beiden Funktionen an ist.

## Wie die Geschäftsstelle heißt

Auf der Seite „Auftritt“ wählst du unter „Wer Anfragen bearbeitet“, wie die Stelle heißt, die Anfragen und Buchungen bearbeitet: Geschäftsstelle (Vorgabe), Büro, Verleih, Materialausgabe oder Team.
Das Wort gilt in der ganzen Oberfläche, auf der Website, auf den Anfrageseiten und in den E-Mails, mit passendem Artikel („beim Büro“, „des Verleihs“) und auf Englisch mit eigenem Wort.
Hast du einen E-Mail-Text angepasst, bleibt deine Fassung, wie sie ist; nur die Vorgaben folgen dem gewählten Wort.

## Tarife

Unter *Verwaltung › Organisation › Tarife* pflegst du die Tarife, nach denen kramr Material berechnet.
Eine neue Installation startet mit „Intern“ und „Extern“; du kannst beide umbenennen, weitere ergänzen und entfernen.
Es gibt höchstens 6 und mindestens einen aktiven Tarif, und die Bezeichnung darf unter den aktiven nur einmal vorkommen.
Mit den Pfeilen legst du die Reihenfolge fest.
Jeder Tarif trägt eine **Beschreibung** (höchstens 300 Zeichen, reiner Text), die sagt, für wen er gilt, und einen **Hinweis** (höchstens 500 Zeichen, reiner Text), der der Sachbearbeitung sagt, wie sie im Zweifel entscheidet; beide sind optional und lassen sich über „Bearbeiten“ ändern.
Die Beschreibung ist für Außenstehende gedacht, der Hinweis bleibt intern: Er geht nur an Sachbearbeitung und Administration, nie an die Rolle „nur lesen“ und nie an eine öffentliche Seite.
Die beiden Tarife einer neuen Installation tragen eine Beispielbeschreibung, die du anpasst.
Änderungen gelten sofort.
Ein neu angelegter Tarif ist an jedem Material zunächst verleihbar und kostenlos; die Preise setzt du am Material oder per CSV-Import.

Ein Tarif, der schon an einem Material (mit einem Preis oder als „nicht verleihbar“) oder einer Buchung hängt, wird beim Löschen archiviert statt gelöscht.
Archivierte Tarife bleiben an alten Buchungen lesbar, sind für neue nicht wählbar und lassen sich unter „Archivierte Tarife“ wieder aktivieren, solange Platz unter den 6 ist.
Der letzte aktive Tarif lässt sich nicht archivieren oder löschen.
Jede Änderung steht im Änderungsprotokoll.

## Öffnungszeiten der Geschäftsstelle

Auf der Seite „Öffnungszeiten“ trägst du ein, wann die Geschäftsstelle besetzt ist.
Liegt der Abhol- oder Rückgabetermin einer Ausleihe außerhalb, zeigt kramr einen Hinweis, und wer den Termin setzt oder genehmigt, bestätigt ihn bewusst.
Der Hinweis ist weich wie der Konflikt: Er ist kein Status und sperrt nichts.
Sperren tragen ihn nie, weil dort nichts abgeholt oder zurückgebracht wird.

- **Wochenzeiten:** Je Wochentag trägst du bis zu vier Zeiträume ein, etwa 09:00–12:00 und 14:00–18:00. Ein Tag ohne Zeitraum gilt als geschlossen.
  Das Ende gehört nicht mehr dazu: Bei Schluss um 18:00 liegt ein Termin um 18:00 außerhalb.
  Ein Zeitraum reicht nicht über Mitternacht; wer länger geöffnet hat, trägt zwei Zeiträume an zwei Tagen ein.
- **Bundesland und Feiertage:** Die gesetzlichen Feiertage des gewählten Bundeslandes (Vorgabe Berlin) berechnet kramr selbst.
  An einem Feiertag gilt die Geschäftsstelle als geschlossen.
  Kirchliche Feiertage, die im Land nicht gesetzlich sind, kreuzt du einzeln an; was im Land gesetzlich ist, ist angekreuzt und gesperrt.
- **Ausnahmen:** Betriebsferien, Brückentage oder abweichende Zeiten trägst du mit Datum oder Zeitraum und einer Bezeichnung ein, entweder als ganztägig geschlossen oder mit eigenen Zeiträumen.
  Eine Ausnahme gilt vor Feiertag und Wochentag, sie kann also an einem Feiertag öffnen.
  Silvester und örtliche Feiertage pflegst du hier.
- **Ohne Pflege kein Hinweis:** Solange kein Wochentag einen Zeitraum hat, zeigt kramr keinen Hinweis, auch nicht an Feiertagen.
- **Wirkung auf bestehende Buchungen:** Der Hinweis wird bei jedem Lesen aus dem Termin und diesen Einstellungen berechnet.
  Wer die Zeiten ändert, ändert ihn also auch für bestehende Buchungen, ohne dass jemand neu bestätigen muss.
  Die Änderung steht in der Änderungshistorie der Einstellungen.

## Einbettung als eigene Seite verlinken

Eine Einbettung lässt sich auch ohne iFrame verlinken, etwa in einer Mail oder einem Messenger.
Unter „Website-Einbindung“ zeigt die Einbettung ihre Adresse mit der Schaltfläche „Adresse kopieren“; sie sieht so aus: `https://<deine-adresse>/embed/<Einbettung>`.
Für ein einzelnes Material hängst du `/items/<ID>?single` an diese Adresse.
Die ID steht in der Adresszeile, wenn du das Material im Bestand öffnest (`…/items/<ID>`).
Mit `?single` fehlt auf der Materialseite der Link „Zurück zur Übersicht“.
Es zeigt sich nur, was die Einbettung ohnehin zeigt: Ein Material außerhalb ihres Umfangs bleibt „nicht zu sehen“.

## Ausleihbedingungen

Auf der Seite „Ausleihbedingungen“ pflegst du einen Bedingungstext, den die anfragende Seite beim Einreichen einer Anfrage zur Kenntnis nimmt.
kramr liefert keinen Mustertext; Wortlaut und rechtliche Wirksamkeit der Klick-Bestätigung prüft die Organisation selbst.
Der Text lässt sich formatieren wie die Beschreibung eines Materials: fett, kursiv, Überschriften, Aufzählungen, nummerierte Listen und Links, mit höchstens 20 000 Zeichen im Quelltext.
Fassungen, die vor dieser Möglichkeit veröffentlicht wurden, bleiben reiner Text und sehen überall aus wie bisher.
Beginnt ein Entwurf mit einer solchen Fassung, übernimmt er ihren Text so, wie er zu lesen war; unverändert veröffentlicht, ergibt er keine neue Fassung.

Der Text besteht aus **Fassungen**.
Du bearbeitest einen **Entwurf**, siehst die **Vorschau** in der Darstellung der öffentlichen Seite und **veröffentlichst** ihn.
Eine veröffentlichte Fassung bekommt die nächste Nummer, gilt ab diesem Zeitpunkt und lässt sich nie mehr ändern oder zurückziehen; eine Änderung ist eine neue Fassung, die sich in Text oder Formatierung von der gültigen unterscheiden muss.
Ein neuer Entwurf beginnt mit dem Text der gültigen Fassung.
Bearbeitet jemand anderes gleichzeitig den Entwurf, meldet kramr es und lädt auf Wunsch den aktuellen Stand.
Das Veröffentlichen steht mit der Nummer der Fassung im Audit-Log.

Solange keine Fassung veröffentlicht ist, fragt kramr keine Kenntnisnahme ab.
Danach muss jede Anfrage über einen Selbst-Link oder einen ausgestellten Link die gültige Fassung bestätigen; ausgenommen ist ein ausgestellter Link für einen eigenen Kontakt.
An der Anfrage stehen Fassung und Zeitpunkt.
Veröffentlichst du eine neue Fassung, während jemand eine Anfrage vorbereitet, muss diese Person die neue Fassung beim Einreichen bestätigen.

Eine öffentliche Seite zeigt die gültige und jede frühere Fassung unter `/embed/terms` und `/embed/terms/<Nummer>`; sie ist als „Ausleihbedingungen“ in der Fußzeile der Anfrageseiten und unter den E-Mails an Anfragende verlinkt, solange eine Fassung veröffentlicht ist.

## Rechtliche Links

Auf der Seite „Recht und Datenschutz“ pflegst du die Datenschutzerklärung und bis zu vier weitere Links, zum Beispiel Impressum, Kontakt oder die Website des Vereins.
Jeder Link besteht aus einer Beschriftung (höchstens 40 Zeichen, eine Zeile) und einer Adresse, die mit `https://` beginnt und keine Zugangsdaten enthält.
Die weiteren Links lassen sich hinzufügen, verschieben und entfernen; die Reihenfolge ist die der Anzeige, die Datenschutzerklärung steht immer zuerst.

Die Links erscheinen als Fußzeile auf den Seiten für Buchungsanfragen, auf der Anmeldeseite und unter den E-Mails an Anfragende.
Die Seite zum Anfordern des Links (der Einstieg in der Einbettung) zeigt keine Fußzeile, verlinkt aber die Datenschutzerklärung in ihrem Datenschutzhinweis.
In der Einbettung selbst, in der angemeldeten Anwendung und in den Mails an die Sachbearbeitung stehen keine rechtlichen Links.
Ohne gepflegte Links erscheint nirgends eine Fußzeile.

Eine E-Mail hält die Links fest, die beim Einreihen galten; eine spätere Änderung wirkt erst auf neue Mails.
Die Links öffnen in einem neuen Fenster.
Umgibt die einbettende Website den Code mit einem eigenen `sandbox`-Attribut, braucht es dort `allow-popups`, damit der Link im Datenschutzhinweis aufgeht.

## E-Mail-Texte an Anfragende

Auf der Seite „E-Mail-Texte“ änderst du Betreff und Text der E-Mails an Anfragende und Ausleihende: den Link zur Anfrage (selbst angefordert oder von der Geschäftsstelle ausgestellt), die Übernahme, die Ablehnung, die Mail mit dem Leihschein zur Bestätigung, die drei Mails nach einer Änderung (Buchung geändert, Zusatzkosten erfasst, Buchung storniert) und die drei Erinnerungen.
Ob und wann die Erinnerungen hinausgehen, stellst du unter *Verwaltung › System › Benachrichtigungen* ein, siehe [Erinnerungen an Ausleihende](benachrichtigungen.md#erinnerungen-an-ausleihende).
Die Schaltfläche „Leihschein bestätigen“, der PDF-Anhang und der Fuß mit dem Grund der Mail sind fest.
Jede E-Mail gibt es in einer Du- und einer Sie-Fassung; welche verschickt wird, bestimmt die eingestellte Anrede.
Eine Fassung ist entweder ganz die Vorgabe oder ganz angepasst, teilweise leere Felder nimmt kramr nicht an.
„Auf Vorgabe zurücksetzen“ stellt die Vorgabe wieder her, bei den Link-Mails auch die Sicherheitshinweise.
Gibt es keine angepasste Fassung für die eingestellte Anrede, verwendet kramr die Vorgabe.

Der Text ist reiner Text: Eine Leerzeile trennt Absätze, HTML und Markdown gibt es nicht.
Der Betreff darf höchstens 150 Zeichen lang sein und steht zugleich als Überschrift in der E-Mail, jedes Textfeld höchstens 2000 Zeichen.
Bei den Link-Mails legen die beiden Textfelder fest, wo die Schaltfläche „Anfrage ausfüllen“ steht.
Kopf mit Logo und Name, Anrede, Schaltfläche, Fuß und die rechtlichen Links bleiben immer erhalten.

Im Text stehen Platzhalter in doppelten geschweiften Klammern; welche eine E-Mail kennt, zeigt der Editor darunter:

| Platzhalter | Wert | Verfügbar in |
| --- | --- | --- |
| `{{gueltig_bis}}` | Bis wann der Link in der E-Mail gilt, als Datum | den E-Mails mit einem Link |
| `{{buchungsnummer}}` | Die Buchungsnummer, zum Beispiel B26-1 | den E-Mails zu einer Buchung |
| `{{begruendung}}` | Die Begründung der Ablehnung; Pflicht im Text, nicht im Betreff | Anfrage abgelehnt |
| `{{termin}}` | Der Abhol- oder Rückgabetermin mit Uhrzeit | den drei Erinnerungen |
| `{{organisation}}` | Der Name der Organisation, sonst „kramr“ | allen E-Mails |

Ein unbekannter oder in dieser E-Mail nicht erlaubter Platzhalter wird beim Speichern abgewiesen.
Die Vorschau zeigt die E-Mail mit Beispieldaten als HTML und darunter als Klartext; sie speichert nichts.

Unter den Texten zeigt die Tabelle „Welche E-Mail geht wann an Anfragende und Ausleihende?“ zu jeder E-Mail, welche Aktion sie auslöst und wann sie in die Warteschlange kommt.
Sie ist reine Anzeige und liest dieselbe Liste wie die Hinweiszeilen an den Aktionen.

Eine E-Mail hält den Text fest, mit dem sie eingereiht wurde; eine spätere Änderung wirkt erst auf neue E-Mails.
Die E-Mails an die Sachbearbeitung lassen sich nicht anpassen.
Änderungen stehen in der Änderungshistorie der Einstellungen.

## Ansprechpersonen

Unter *Verwaltung › Organisation › Ansprechpersonen* pflegst du das Verzeichnis der Personen, die zu Material Auskunft geben: Name (Pflicht), Funktion, E-Mail, Handynummer und ein Foto.
Das Verzeichnis speichert sofort; die Standardperson darüber gilt erst mit „Speichern“.

Das Foto lädst du hoch, eine Adresse zum Einbinden gibt es nicht.
Erlaubt sind JPEG, PNG und WebP bis 5 MB.
kramr erkennt den Typ am Inhalt, kodiert das Bild neu, entfernt alle Metadaten wie den Aufnahmeort und verkleinert es auf höchstens 512 Pixel Kantenlänge.
Foto, Name, E-Mail und Handynummer sind personenbezogene Daten; speichere sie nur mit dem Einverständnis der Person.

Eine Person löschst du nach einer Bestätigung; Foto und Kontaktdaten werden dabei gelöscht.
Die Bestätigung nennt, an wie vielen Kategorien und Materialien die Person eingetragen ist; diese erben danach wieder.
Wie die Zuordnung an Kategorie und Material wirkt, steht unter [Bestand verwalten](../../user/inventory/index.md#ansprechperson).
Die Person, die als Standardperson gewählt ist, lässt sich nicht löschen: wähle zuerst eine andere Person oder „Keine“.
Nur ein Admin ändert das Verzeichnis; Sachbearbeitung sieht es in Auswahllisten.

### Rücksprache vor der Genehmigung

Betreff und Text der Mail „Zusammenfassung an die Ansprechperson“ passt du unter Mail-Texte an (Auswahl „Zusammenfassung an die Ansprechperson (Rücksprache)“, Du- und Sie-Fassung); Zusammenfassung, Angaben zur ausleihenden Person und Schaltfläche bleiben fest.

Ob vor der Genehmigung die Ansprechperson gefragt werden muss, legst du an Kategorie und Material fest (Auswahl „Rücksprache vor der Genehmigung“, siehe [Benutzerhandbuch](../../user/inventory/index.md)).
Es gibt dafür keine globale Einstellung; ohne ausdrücklichen Wert gilt „nicht erforderlich“.
Das Kennzeichen steht im Änderungsprotokoll; wird eine Person gelöscht, entfällt auch ihr Rücksprache-Vermerk an Buchungen, die Historie bleibt.

### Ansprechperson in der Einbettung

Eine Einbettung zeigt die Ansprechperson nur, wenn zwei Dinge zusammenkommen.
In der Einbettung (*Verwaltung › System › Website-Einbindung*) ist „Ansprechperson anzeigen“ angehakt; die Vorgabe ist aus, und der Haken gilt nur für diese eine Einbettung.
Und an der Person selbst ist angehakt, welche Felder öffentlich sind: Name, Foto, E-Mail und Handynummer, jeweils einzeln, Vorgabe alle aus.
Im Materialdetail der Einbettung steht dann unter „Bei Fragen“ die wirksame Ansprechperson des Materials mit genau diesen Feldern; die Funktion zeigt die Einbettung nie.
Gibt die Person kein Feld frei, erscheint der Abschnitt nicht.
Nimm einen Haken zurück, ist das Feld sofort nicht mehr öffentlich; ein bereits geladenes Foto kann im Browser-Cache noch bis zu einer Minute stehen bleiben.
Gib Felder nur mit dem Einverständnis der Person frei, die Einbettung ist ohne Anmeldung erreichbar.
