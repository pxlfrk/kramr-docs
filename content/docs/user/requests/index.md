---
title: Buchungsanfragen von Websites
description: Wie Besucher einer Vereins-Website Material anfragen und wie die Sachbearbeitung die Anfrage prüft, übernimmt oder ablehnt.
audience: user
order: 28
---

# Buchungsanfragen von Websites

Mit der Einbettung sehen Besucher der Vereins-Website die Materialliste und können eine Buchungsanfrage stellen.
Das richtet ein Admin ein, siehe [Reverse Proxy](../../admin/installation/reverse-proxy.md#einbettungen) und [Einstellungen](../../admin/configuration/einstellungen.md).

## Der Weg einer Anfrage

1. Die anfragende Person gibt ihre E-Mail-Adresse an und erhält per E-Mail einen persönlichen Link.
   Konto und Passwort braucht sie nicht.
2. Über den Link stellt sie die Anfrage zusammen, speichert Zwischenstände und reicht sie ein.
3. Die Sachbearbeitung prüft die Anfrage im Bereich „Anfragen“ und sieht, was im Zeitraum frei ist.
4. Sie **übernimmt** die Anfrage als Entwurf oder **lehnt** sie mit Begründung **ab**.
   Die anfragende Person erfährt es per E-Mail.

Eine Anfrage ist noch keine Buchung; erst ihre Übernahme erzeugt einen Entwurf.
Die „Geschäftsstelle“ ist die Stelle eurer Organisation, die Anfragen bearbeitet; ein Admin kann sie auch Büro, Verleih, Materialausgabe oder Team nennen, dann steht dieses Wort in kramr und in den E-Mails.

## Was die anfragende Person tut

- Sie wählt in der Einbettung oder im Anfrage-Editor ihren Tarif anhand der öffentlichen Beschreibung.
  Ohne Tarif lässt sich die Anfrage nicht einreichen.
- Bei einem Link für einen eigenen Kontakt entfällt die Wahl.
- Material, das im gewählten Tarif nicht verleihbar ist, lässt sich nicht neu aufnehmen.
  Eine Position, die erst ein Tarifwechsel betrifft, bleibt stehen, und beim Einreichen warnt kramr davor.
- Hat eure Organisation Ausleihbedingungen veröffentlicht, bestätigt sie beim Einreichen, dass sie diese gelesen hat.
  Ändert sich die Fassung in der Zwischenzeit, bestätigt sie die neue.
  Bei einem Link für einen eigenen Kontakt entfällt die Bestätigung.
- Die Statusseite nennt die bestätigte Fassung mit dem Zeitpunkt.

## Was die Sachbearbeitung tut

1. Öffne im Bereich „Anfragen“ eine Anfrage.
2. Prüfe den gewünschten Tarif; er ist vorbelegt und als Wunsch gekennzeichnet.
   Darunter stehen seine Beschreibung und sein interner Hinweis.
3. Wähle Ausleihende, Tarif oder Eigennutzung und die zuständige Person.
4. Übernimm die Anfrage, oder lehne sie mit einer Begründung ab.

- Gehört der Kontakt zur eigenen Organisation, steht die Wahl fest auf Eigennutzung.
- Positionen, die im Tarif nicht verleihbar sind, nennt kramr vorab und übernimmt sie nicht.
- Liegt ein Termin außerhalb der Öffnungszeiten, bestätigst du ihn, siehe [Konflikte und Sperren](../conflicts-and-blocks/index.md#termin-außerhalb-der-öffnungszeiten).
- Du kannst auch selbst einen Link für einen Kontakt ausstellen.

## Welche E-Mails die anfragende Person bekommt

Zur Anfrage selbst gehen drei E-Mails an die anfragende Person: der Link (selbst angefordert oder von der Geschäftsstelle ausgestellt), die Übernahme und die Ablehnung.
Was nach der Übernahme folgt, steht unter [Welche E-Mails Anfragende und Ausleihende bekommen](../notifications/index.md#welche-e-mails-anfragende-und-ausleihende-bekommen).

- Löst eine Aktion eine E-Mail aus, steht darunter vorher „Löst eine E-Mail an … aus“.
- Ohne E-Mail-Adresse steht dort, dass keine E-Mail ausgeht.
- Im Buchungsdetail zeigt der Bereich „Mitteilungen an die ausleihende Person“, welche E-Mail wann gesendet wurde oder fehlschlug.
  Den Text zeigt er nicht.
- Eine fehlgeschlagene E-Mail steht auch in den Einstellungen bei den Benachrichtigungen.

## Was Anfragende sehen

![Die Einbettung mit Suche, Filtern nach Kategorie, Tarif und Zeitraum, der Schaltfläche „Anfrage stellen“ und Materialkarten mit Bild und Preisen je Tarif](./request-embed-hell.webp)

- **Material:** Die Einbettung zeigt nur Material, das als online sichtbar markiert ist.
  Material, das nicht in jedem Tarif verleihbar ist, trägt einen Hinweis; Material, das an niemanden verleihbar ist, wird gezeigt, lässt sich aber nicht anfragen.
- **Auswahl:** Anfragende haken im Dialog „Material hinzufügen“ beliebig viele Materialien an und tragen die Menge in der Zeile ein.
  Erst „Übernehmen“ legt die Auswahl als Positionen in die Anfrage.
  Die Auswahl funktioniert wie in der [Buchung](../booking-create/index.md#material-auswählen), auch bei losen Sets und bei Material mit Einheiten.
  Ist mehr gewünscht, als im Zeitraum frei ist, weist die Zeile darauf hin; die Geschäftsstelle prüft das.
- **Zeitraum:** Der gewünschte Zeitraum beginnt frühestens heute, dauert höchstens 90 Tage und beginnt höchstens 24 Monate im Voraus.
  Der Kalender bietet nur solche Tage an.
- **Höchstzahl:** Hat die Anfrage die Höchstzahl an Positionen erreicht, sind die übrigen Kontrollkästchen gesperrt.

Wie ein Admin ohne `iframe` (ein Fenster innerhalb eurer Website) direkt auf die Einbettung oder ein Material verlinkt, beschreibt die Seite [Einstellungen](../../admin/configuration/einstellungen.md#einbettung-als-eigene-seite-verlinken).
