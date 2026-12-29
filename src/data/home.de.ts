/**
 * All texts of the landing page. Components render this data and
 * contain no wording of their own, so the page can be reworded, or later
 * translated, without touching markup.
 *
 * The sample data in the tags and the history is made up. The screenshots
 * come from the demo data of the application (`npm run seed:demo`).
 */

export interface Link {
  label: string;
  href: string;
  external?: boolean;
}

export interface Feature {
  id: string;
  /** An emphasised feature shown above the points. */
  focus?: { title: string; description: string };
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
  more: Link;
}

export interface Step {
  label: string;
  title: string;
  description: string;
}

/** A button of the closing call to action; without `href` it is disabled. */
export interface CtaAction {
  label: string;
  href?: string;
  note?: string;
}

export interface Doc extends Link {
  icon: string;
  kicker: string;
  title: string;
  description: string;
}

export const home = {
  title: 'Materialverleih ohne Zettelwirtschaft',
  hero: {
    eyebrow: 'Materialverleih für Jugendverbände und Vereine',
    lead: 'Wer hat gerade',
    // The line grammatically needs the article, so every entry carries it.
    words: [
      'das Zelt',
      'den Beamer',
      'den Bollerwagen',
      'die Biertischgarnitur',
      'den Gaskocher',
      'das Volleyballnetz',
      'die Hüpfburg',
      'das Megafon',
      'den Anhänger',
    ],
    description:
      'kramr weiß es. Bestand, Anfragen, Leihschein, Abholung und Rückgabe an einem Ort – ohne Tabellen, ohne doppelt vergebenes Material, ohne Zettelwirtschaft.',
    actions: [
      { label: 'Demo ausprobieren', href: '/docs/user/demo/', primary: true },
      { label: 'Anwender-Handbuch', href: '/docs/user/getting-started/', primary: false },
      { label: 'Betreiber-Handbuch', href: '/docs/admin/installation/', primary: false },
    ],
    tags: [
      {
        number: 'Nr. 0042',
        name: 'Zelt',
        status: 'Entwurf',
        tone: 'draft',
        when: '12.07. – 19.07.',
        tilt: -1.5,
      },
      {
        number: 'Nr. 0017',
        name: 'Bollerwagen',
        status: 'Genehmigt',
        tone: 'approved',
        when: '07.07. – 12.07.',
        tilt: 1,
      },
      {
        number: 'Nr. 0008',
        name: 'Beamer',
        status: 'Abgeholt',
        tone: 'pickedUp',
        when: '10.07. – 14.07.',
        tilt: -0.5,
      },
      {
        number: 'Nr. 0031',
        name: 'Gaskocher',
        status: 'Zurückgegeben',
        tone: 'returned',
        when: '01.07. – 03.07.',
        tilt: 1.5,
      },
    ],
  },
  facts: [
    'Freie Software (MIT)',
    'Docker Compose + PostgreSQL',
    'Single Sign-on (OIDC)',
    'Selbst betreiben oder hosten lassen',
    'Deutsch und Englisch',
  ],
  features: [
    {
      id: 'anfragen',
      eyebrow: '01 · Anfragen per Link',
      title: 'Anfrage per Link statt Mailpingpong.',
      description:
        'Wer ausleihen möchte, bekommt einen persönlichen Link per E-Mail. Damit stellt sie oder er die Anfrage in Ruhe zusammen, wählt den passenden Tarif und reicht sie ein. Ihr prüft – und übernehmt sie als Entwurf.',
      points: [
        'Kein Konto nötig, nur eine E-Mail-Adresse.',
        'Tarif selbst wählen, eure Ausleihbedingungen beim Einreichen bestätigen.',
        'Vorher sehen, welche E-Mail an wen hinausgeht – Ablehnen nur mit Begründung.',
      ],
      more: {
        label: 'Buchungsanfragen im Handbuch',
        href: '/docs/user/requests/',
      },
    },
    {
      id: 'einbettung',
      focus: {
        title: 'Die Anleitung gleich dabei',
        description:
          'Bedienungsanleitung, Datenblatt oder Herstellerseite hängen am Material. PDFs öffnen sich direkt in kramr, auch am Handy – mit Suche, Zoom und Herunterladen.',
      },
      eyebrow: '02 · Einbettung',
      title: 'Die Materialliste auf eurer Website.',
      description:
        'Die Einbettung auf eurer Seite zeigt, was ihr verleiht – mit Bildern, Preisen je Tarif und freier Menge im Zeitraum. Besucher fragen direkt von dort an. Pflegen müsst ihr nichts doppelt.',
      points: [
        'Läuft in jeder Seite, auch im Baukasten oder WordPress – oder als eigener Link.',
        'Preise und Preishinweise je Tarif, auf Wunsch mit Ansprechperson.',
        'Nur erlaubte Webseiten dürfen einbetten – das legt ihr selbst fest.',
      ],
      more: {
        label: 'Einbettung einrichten',
        href: '/docs/admin/installation/reverse-proxy/#einbettungen',
      },
    },
    {
      id: 'bestand',
      eyebrow: '03 · Bestand',
      title: 'Jedes Zelt hat einen Namen. Jedes Feldbett eine Zahl.',
      description:
        'Menge oder Einzelstück, Sets mit Zubehör, Bilder, Dokumente, Eigenschaften. Als Tabelle oder als Raster mit Bildern. Material wird nie gelöscht, nur archiviert – die Historie bleibt heil.',
      points: [
        'Pflichtsets buchen alle Teile automatisch mit.',
        'Standorte verschachteln, viele Materialien auf einmal ändern.',
        'Auswertung der Nutzung: was oft geht, was nur Platz braucht.',
        'Import und Export per CSV, Suche auch bei Tippfehlern.',
      ],
      more: { label: 'Material und Sets im Handbuch', href: '/docs/user/inventory/' },
    },
    {
      id: 'uebersicht',
      eyebrow: '04 · Übersicht',
      title: 'Überschneidungen sehen, bevor sie Ärger machen.',
      description:
        'Liste und Kalender zeigen, was wann wo ist. Reicht der Bestand nicht, markiert kramr den Konflikt – als Hinweis, nicht als Sperre. Genehmigen könnt ihr trotzdem, wenn ihr das bewusst bestätigt.',
      points: [
        'Eine Rechenregel für Liste, Kalender und Anfrage – kein Widerspruch.',
        'Öffnungszeiten mit Feiertagen: Termine außerhalb fallen sofort auf.',
        'Abholungen und Rückgaben als Abo in der eigenen Kalender-App.',
        'Sperren für Wartung oder Eigennutzung.',
      ],
      more: { label: 'Kalenderansicht im Handbuch', href: '/docs/user/calendar/' },
    },
    {
      id: 'leihschein',
      eyebrow: '05 · Leihschein und Rücksprache',
      title: 'Ausgemacht ist ausgemacht.',
      description:
        'Mit der Genehmigung hält kramr den Leihschein fest und schickt ihn der ausleihenden Person. Sie bestätigt ihn mit einem Klick – oder ihr tragt die Bestätigung vor Ort ein. Ändert sich danach etwas, seht ihr vorher und nachher.',
      points: [
        'Leihschein als PDF, mit euren Ausleihbedingungen und Unterschriftsfeld.',
        'Rücksprache mit der Ansprechperson per Mail – sie bestätigt oder lehnt ab.',
        'Packliste zum Abhaken, mit QR-Code zurück zur Buchung.',
      ],
      more: { label: 'Leihschein und Bestätigung im Handbuch', href: '/docs/user/lending-slip/' },
    },
  ] satisfies Feature[],
  email: {
    from: 'Von: Jugendwerk Beispielstadt',
    subject: 'Deine Anfrage bei uns',
    body: 'Hallo Anna, hier kannst du dein Material zusammenstellen.',
    button: 'Anfrage öffnen',
  },
  flow: {
    id: 'ablauf',
    eyebrow: '06 · Ablauf',
    title: 'Vom Entwurf bis zum letzten Kochtopf.',
    description:
      'Vier Stationen, jede nachvollziehbar. Verklickt? Jeder Schritt lässt sich einen Schritt zurücknehmen – und steht in der Historie.',
    steps: [
      {
        label: '01 / Entwurf',
        title: 'Vormerken',
        description:
          'Anfrage oder interne Buchung. Reserviert noch keinen Bestand, zeigt aber Konflikte.',
      },
      {
        label: '02 / Genehmigt',
        title: 'Freigeben',
        description: 'Ab jetzt zählt die Menge als belegt. Konflikte bestätigt ihr bewusst.',
      },
      {
        label: '03 / Abgeholt',
        title: 'Herausgeben',
        description: 'Auch teilweise abholen ist möglich. Das Material ist unterwegs.',
      },
      {
        label: '04 / Zurück',
        title: 'Zurücknehmen',
        description: 'Zustand je Position, mit Vermerk. Beschädigtes mindert den Bestand.',
      },
    ] satisfies Step[],
    returns: {
      eyebrow: 'Rückgabe',
      title: 'Position für Position, auch über mehrere Tage.',
      description:
        '10 Stück zurück, 1 beschädigt, 1 verloren – jede Zeile mit eigenem Vermerk. Beschädigtes und Verlorenes mindert den Bestand, die Historie merkt es sich, und die Bezahlung erinnert an die Zusatzkosten.',
      states: [
        { label: '10 in Ordnung', tone: 'ok' },
        { label: '1 beschädigt', tone: 'damaged' },
        { label: '1 verloren', tone: 'lost' },
      ],
      more: { label: 'Abholung und Rückgabe im Handbuch', href: '/docs/user/pickup-and-return/' },
    },
  },
  history: {
    id: 'datenschutz',
    eyebrow: 'Historie · Privacy by Design',
    title: 'Wer hatte wann welches Material? Nachlesbar.',
    description:
      'Jede Buchung und jede Änderung bleibt in der Historie. So klärt ihr Fragen zu Schäden, Verlusten und Zuständigkeiten, ohne in Chats oder Tabellen zu suchen. Und das mit Blick auf den Datenschutz: kramr ist von Anfang an auf Datensparsamkeit gebaut, mit Abläufen, die die Anforderungen der DSGVO berücksichtigen.',
    points: [
      'Es werden nur die Daten erhoben und gespeichert, die für den Ablauf nötig sind.',
      'Anonymisieren statt Löschen: Personendaten verschwinden, die Historie bleibt stimmig.',
      'Eigener Server, Single Sign-on und abgestufte Rechte: Zugriff nur für die, die ihn brauchen.',
    ],
    more: { label: 'Kontakte anonymisieren', href: '/docs/user/anonymisation/' },
    moreAdmin: { label: 'Datenschutz für Betreiber', href: '/docs/admin/datenschutz/' },
    item: {
      name: 'Feldbett',
      meta: 'Kategorie Lager · Menge · Bestand 23 Stück',
      url: 'kramr / Bestand / Feldbett · Historie',
    },
    entries: [
      {
        date: '12.10.2026',
        title: 'Rückgabe erfasst',
        booking: 'B26-12',
        tone: 'damaged',
        state: 'Beschädigt',
        note: '8 in Ordnung, 1 beschädigt · Vermerk: Reißverschluss defekt · von Mara W.',
      },
      {
        date: '12.10.2026',
        title: 'Bestand verringert',
        booking: 'B26-12',
        tone: 'stock',
        state: '',
        note: '−1 (jetzt 23) – durch die Rückgabe, automatisch',
      },
      {
        date: '12.10.2026',
        title: 'Status geändert',
        booking: 'B26-12',
        tone: 'returned',
        state: 'Zurückgegeben',
        note: 'Abgeholt → Zurückgegeben · von Mara W.',
      },
      {
        date: '07.10.2026',
        title: 'Aus einer Buchungsanfrage übernommen',
        booking: 'B26-12',
        tone: 'draft',
        state: 'Entwurf',
        note: 'Anfrage per Link, übernommen von Mara W.',
      },
      {
        date: '14.07.2026',
        title: 'Rückgabe erfasst',
        booking: 'B26-3',
        tone: 'ok',
        state: 'In Ordnung',
        note: 'Eva F. · anonymisiert, die Buchung bleibt',
      },
    ],
  },
  extras: {
    title: 'Der Rest, den ein Verleih braucht.',
    items: [
      {
        icon: 'lucide:table-properties',
        title: 'Tarife und Bezahlung',
        description:
          'Bis zu sechs Tarife mit eigenen Preisen. Der Betrag ergibt sich aus den Positionen, mit Rechenweg und Zusatzkosten.',
      },
      {
        icon: 'lucide:bell',
        title: 'Erinnerungen',
        description:
          'An euer Team und, wenn ihr wollt, an Ausleihende: vor der Abholung, vor der Rückgabe, bei Überfälligem.',
      },
      {
        icon: 'lucide:mail',
        title: 'Eure E-Mails, eure Worte',
        description:
          'Texte in Du- und Sie-Fassung mit Vorschau. Und ob ihr Geschäftsstelle, Büro oder Verleih heißt, stellt ihr ein.',
      },
      {
        icon: 'lucide:shield-check',
        title: 'Single Sign-on und Rollen',
        description:
          'Anmeldung über euren Anmeldedienst (OIDC), Rollen auf Wunsch aus dessen Gruppen.',
      },
      {
        icon: 'lucide:search',
        title: 'Alles in einer Suche',
        description: 'Strg + K findet Buchungen, Material und Kontakte zugleich.',
      },
      {
        icon: 'lucide:activity',
        title: 'Betrieb im Blick',
        description:
          'Updates, Systemzustand und Sicherheitshinweise auf einer Seite, Testmail und Test-Webhook inklusive.',
      },
    ],
  },
  nots: {
    eyebrow: 'Ehrlich gesagt',
    title: 'Was kramr bewusst nicht ist.',
    items: [
      {
        head: 'Kein Abo nötig.',
        text: 'kramr ist freie Software. Ihr betreibt sie selbst und entscheidet, wann ihr aktualisiert. Wer das nicht selbst machen will: Hosting über kramr.de ist im Moment für einige Vereine auf Anfrage möglich – kostenlos und ohne Support.',
      },
      {
        head: 'Keine Abhängigkeit.',
        text: 'Eure Daten liegen in einer ganz normalen PostgreSQL-Datenbank, die ihr jederzeit mitnehmen könnt.',
      },
      {
        head: 'Keine Zahlungsabwicklung.',
        text: 'kramr berechnet den Betrag, ihr kassiert wie bisher – oder rechnet über amosWEB ab.',
      },
      {
        head: 'Keine versteckte Telemetrie.',
        text: 'Die anonyme Nutzungsstatistik ist optional, und kramr zeigt genau, was sie meldet.',
      },
    ],
  },
  docs: {
    id: 'dokumentation',
    eyebrow: 'Dokumentation',
    title: 'Je nachdem, wo ihr steht.',
    items: [
      {
        icon: 'lucide:users',
        kicker: 'Anwender',
        title: 'Anwender-Handbuch',
        description: 'Anmelden, Material buchen, ausgeben, zurücknehmen.',
        label: 'Handbuch lesen',
        href: '/docs/user/getting-started/',
      },
      {
        icon: 'lucide:server',
        kicker: 'Betreiber',
        title: 'Betreiber-Handbuch',
        description: 'Installation, Single Sign-on, Backup, Updates und Betrieb.',
        label: 'Handbuch lesen',
        href: '/docs/admin/installation/',
      },
      {
        icon: 'lucide:cloud',
        kicker: 'Hosting',
        title: 'Hosting über kramr.de',
        description:
          'Eine eigene Instanz ohne eigenen Server – was dazugehört und wie ihr anfragt.',
        label: 'Mehr erfahren',
        href: '/docs/admin/hosting/',
      },
      {
        icon: 'lucide:code-xml',
        kicker: 'Schnittstelle',
        title: 'API-Referenz',
        description: 'Die öffentliche Schnittstelle, zum Beispiel für die Einbettung.',
        label: 'Referenz öffnen',
        href: '/api/',
      },
    ] satisfies Doc[],
  },
  cta: {
    title: 'Heute installiert, am Wochenende verliehen.',
    description:
      'Ein Server, Docker Compose, PostgreSQL. Das Betreiber-Handbuch führt durch jeden Schritt.',
    actions: [
      { label: 'Betreiber-Handbuch öffnen', href: '/docs/admin/installation/' },
      { label: 'Demo ausprobieren', href: '/docs/user/demo/' },
      { label: 'Hosting anfragen', href: '/docs/admin/hosting/' },
      // The source code is not public yet, so the button is shown disabled.
      { label: 'Quellcode auf GitHub', note: '(soon)' },
    ] satisfies CtaAction[],
  },
} as const;
