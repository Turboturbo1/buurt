// -----------------------------------------------------------------------------
// All site content lives here so copy can be edited without touching components.
// -----------------------------------------------------------------------------

export const site = {
  eyebrow: 'Website van de buurt',
  title: 'Buurtvereniging Wassenaar-Duyndigt',
  since: 'Sinds 1974',
  // Hero background images. The original rotates through several photos; add
  // more files to /public and list them here to extend the carousel.
  heroImages: [
    { src: '/hero.png', alt: 'Beautiful neighborhood aerial view' },
  ],
}

// Navigation — `id` matches the section element id for smooth scrolling.
export const nav = [
  { id: 'actueel', label: 'Actueel' },
  { id: 'de-buurt', label: 'De buurt' },
  { id: 'agenda', label: 'Agenda & activiteiten' },
  { id: 'uitgangspunten', label: 'Waar we aan werken' },
  { id: 'bekendmakingen', label: 'Gemeente & bekendmakingen' },
  { id: 'vereniging', label: 'Vereniging' },
  { id: 'contact', label: 'Contact' },
]

// Nieuwsitems: de eerste vier verschijnen direct, de rest achter de knop
// "Meer". Een item met `url` verwijst door naar een externe pagina (link-out);
// zonder `url` is het een op zichzelf staand stukje (column).
export const news = {
  eyebrow: 'Actueel',
  heading: 'Nieuws en updates uit de buurt',
  intro:
    'Blijf op de hoogte van wat er speelt in Wassenaar-Duyndigt — van bestuursbesluiten tot buurtactiviteiten.',
  items: [
    {
      date: '30 juli 2026',
      tag: 'Website',
      title: 'Vernieuwde website voor de buurt',
      excerpt:
        'De buurtvereniging heeft een nieuwe website. Naast nieuws uit de buurt vindt u hier voortaan de gecombineerde agenda van alle verenigingen in en om de buurt en de officiële bekendmakingen van de gemeente — alles op één plek, dagelijks bijgewerkt.',
    },
    {
      date: '23 juli 2026',
      tag: 'Buurt in actie',
      title: 'Buurtvereniging trekt bij de gemeente aan de bel over evenementen op de renbaan',
      excerpt:
        'De buurtvereniging heeft de gemeente per brief gevraagd om aandacht voor de evenementen op Renbaan Duindigt. De brief staat ter kennisneming bij de ingekomen stukken van de gemeenteraad en is ter behandeling doorgestuurd naar het college.',
      url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/20001d74-f293-4163-807e-790210830878',
    },
    {
      date: '23 juli 2026',
      tag: 'Gemeente',
      title: 'Gemeente in hoger beroep in Duindigt-zaak',
      excerpt:
        'Met Informatiebrief 062 informeert het college de gemeenteraad over de beschikking rond Duindigt en de vervolgstappen na de uitspraak van de rechtbank, die als bijlage is meegestuurd. De brief staat geagendeerd voor de raadsvergadering van 22 september.',
      url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/5729ffc6-86cc-495a-a78a-da12ec7a41d3',
    },
    {
      date: '22 juli 2026',
      tag: 'Uitspraak',
      title: 'Rechtbank: koopovereenkomst over Renbaan Duindigt blijft in stand',
      excerpt:
        'De rechtbank Den Haag wijst de vorderingen van de gemeente Wassenaar af. De koopovereenkomst tussen Stichting Beheer Renbaan Duindigt en Villa Betty wordt niet nietig verklaard, en de stichting hoeft de gemeente geen ongelakte versie van de overeenkomst te geven.',
      url: 'https://www.rechtspraak.nl/organisatie-en-contact/organisatie/rechtbanken/rechtbank-den-haag/nieuws/2026/07/koopovereenkomst-over-renbaan-duindigt-blijft-in-stand',
    },
  ],
}

export const neighbourhood = {
  eyebrow: 'De buurt',
  heading: 'In en om de buurt',
  intro:
    'De buurt is rijk aan sport: van de renbaan tot golf, hockey en tennis. Een overzicht van de verenigingen en organisaties in en rond Wassenaar-Duyndigt.',
  clubs: {
    heading: 'Sportverenigingen',
    columns: ['Sport', 'Vereniging', 'Locatie', 'Website'],
    items: [
      {
        sport: 'Atletiek',
        name: 'The Hague Road Runners',
        location: 'Groenendaal',
        links: [{ label: 'hagueroadrunners.nl', url: 'https://hagueroadrunners.nl' }],
      },
      {
        sport: 'Golf',
        name: 'Golf Duinzigt',
        location: 'Landgoed Duyngheest, Waalsdorperlaan 40',
        links: [{ label: 'golfduinzigt.nl', url: 'https://golfduinzigt.nl' }],
      },
      {
        sport: 'Golf',
        name: 'Golfpark Groendael',
        location: 'Groenendaal 3, Wassenaar — op introductie',
        links: [{ label: 'groendael.nl', url: 'https://groendael.nl' }],
      },
      {
        sport: 'Handboogschieten',
        name: 'Gilde Sint Sebastiaen',
        location: 'Groenendaal 10, Wassenaar',
        links: [{ label: 'sintsebastiaen.nl', url: 'https://sintsebastiaen.nl' }],
      },
      {
        sport: 'Hockey',
        name: 'Hockeyvereniging HGC',
        location: 'Buurtweg',
        links: [{ label: 'hgc.nl', url: 'https://hgc.nl' }],
      },
      {
        sport: 'Hockey, cricket, golf',
        name: 'Haagsche Country Club Groen-Geel',
        location: 'Buurtweg',
        links: [{ label: 'groengeel.nl', url: 'https://groengeel.nl' }],
      },
      {
        sport: 'Paardensport',
        name: 'Draf- en Renbaan Duindigt',
        location: 'Waalsdorperlaan 29',
        links: [
          { label: 'renbaanduindigt.nl', url: 'https://renbaanduindigt.nl' },
          { label: 'linktr.ee/renbaanduindigt', url: 'https://linktr.ee/renbaanduindigt' },
        ],
      },
      {
        sport: 'Paardensport',
        name: 'Minidravers Duindigt (ponykoersen)',
        location: 'Complex Renbaan Duindigt',
        links: [
          { label: 'minidraverijen.jouwweb.nl', url: 'https://minidraverijen.jouwweb.nl' },
        ],
      },
      {
        sport: 'Tennis',
        name: 'T.C. Park Marlot',
        location: 'Waalsdorperlaan 4B, Wassenaar',
        links: [{ label: 'tcparkmarlot.com', url: 'https://tcparkmarlot.com' }],
      },
      {
        sport: 'Voetbal',
        name: "SVC'08",
        location: 'Van Brienenlaan 15, in Clingendael',
        links: [{ label: 'svc08.nl', url: 'https://svc08.nl' }],
      },
      {
        sport: 'Voetbal',
        name: 'RKSV Graaf Willem II – VAC',
        location: 'Buurtweg',
        links: [{ label: 'graafwillem.nl', url: 'https://graafwillem.nl' }],
      },
    ],
  },
  organisations: {
    heading: 'Overige organisaties',
    columns: ['Organisatie', 'Details', 'Website'],
    items: [
      {
        name: 'Landgoed Duindigt',
        details: 'Duindigt 1, Wassenaar — buitenplaats met natuurterreinen, sportvelden en woningen',
        links: [{ label: 'duindigt.com', url: 'https://duindigt.com' }],
      },
      {
        name: 'Manege Ten Hagen',
        details: 'Groenendaal 6, nabij renbaan Duindigt',
        links: [{ label: 'tenhagen.nl', url: 'https://tenhagen.nl' }],
      },
      {
        name: 'Vrienden van Wassenaar',
        details: 'Dorpsbrede vereniging met columns, nieuwsbrieven, dossiers en agenda',
        links: [{ label: 'vriendenvanwassenaar.nl', url: 'https://vriendenvanwassenaar.nl' }],
      },
      {
        name: 'Gemeente Wassenaar',
        details: 'Gemeentelijke informatie, nieuws en bekendmakingen',
        links: [{ label: 'wassenaar.nl', url: 'https://wassenaar.nl' }],
      },
      {
        name: 'Wijkvereniging Benoordenhout',
        details: 'Jaarlijkse activiteitengids van de wijk',
        links: [{ label: 'wvbn.nl', url: 'https://wvbn.nl' }],
      },
    ],
  },
}

// De evenementen zelf (van de buurtvereniging én van de verenigingen in de
// buurt) staan in src/data/events.js.
export const agenda = {
  eyebrow: 'Agenda & activiteiten',
  heading: 'Wat er te doen is',
  intro:
    'Alle activiteiten van de buurtvereniging en de verenigingen in en om de buurt in één overzicht. Klik op een activiteit voor meer informatie op de site van de organisatie.',
}

export const principles = {
  eyebrow: 'Waar we voor staan',
  heading: 'Waar we aan werken',
  intro:
    'De onderwerpen waar de buurtvereniging zich op dit moment actief mee bezighoudt.',
  // `icon` verwijst naar een naam in het icons-object in Principles.jsx.
  items: [
    {
      icon: 'renbaan',
      title: 'Renbaan Duindigt',
      description:
        'We volgen de ontwikkelingen rond de renbaan op de voet — van evenementen en geluid tot de woningbouwplannen, het voorkeursrecht en de lopende procedures — en komen op voor de belangen van omwonenden.',
    },
    {
      icon: 'verkeer',
      title: 'Verkeersveiligheid',
      description:
        'Veilige straten voor iedereen: aandacht voor snelheid, sluipverkeer en overzichtelijke kruisingen, in overleg met de gemeente.',
    },
    {
      icon: 'pakket',
      title: 'DHL-pakketautomaat SVC',
      description:
        'We volgen de plaatsing van de DHL-pakketautomaat bij SVC en de gevolgen daarvan voor de buurt, zoals verkeersbewegingen en uitstraling.',
    },
    {
      icon: 'preventie',
      title: 'Buurtpreventie',
      description:
        'Samen houden we een oog op verdachte en criminele activiteiten in de buurt. Zien we iets? Dan melden we het bij elkaar en bij de politie.',
    },
    {
      icon: 'schoon',
      title: 'Buurt schoon houden',
      description:
        'Een verzorgde buurt is prettig wonen: we pakken zwerfafval aan en houden het groen en de paden samen netjes.',
    },
    {
      icon: 'cohesie',
      title: 'Buurtcohesie',
      description:
        'Buren die elkaar kennen, helpen elkaar. Met activiteiten en ontmoetingen versterken we de band in de buurt.',
    },
  ],
}

export const announcements = {
  eyebrow: 'Gemeente & bekendmakingen',
  heading: 'Officiële bekendmakingen in de buurt',
  intro:
    'Overzicht van officiële bekendmakingen uit het Gemeenteblad en Provinciaal blad voor Waalsdorperlaan, Van Brienenlaan, Groenendaal en Buurtweg (vanaf nr. 136). Klik op een bekendmaking om deze op overheid.nl te bekijken.',
  filters: ['Alle', 'Waalsdorperlaan', 'Van Brienenlaan', 'Groenendaal', 'Buurtweg'],
  updatedNote: 'Laatst bijgewerkt: 27 jul. 2026 — momentopname van officiële bekendmakingen.',
  overheidUrl: 'https://www.overheid.nl',
  items: [
    {
      date: '27 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Aangevraagde omgevingsvergunning — Erewacht Defensie en Politie op Renbaan Duindigt',
      detail:
        'Waalsdorperlaan 29, Wassenaar — faciliteren, trainen en onderbrengen (kenmerk Z/26/112898)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 360004',
    },
    {
      date: '6 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Van Brienenlaan',
      title: 'Aangevraagde omgevingsvergunning — plaatsen van een dakkapel',
      detail: 'Van Brienenlaan 8, Wassenaar (kenmerk Z/26/112473)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 321100',
    },
    {
      date: '3 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Evenementenvergunning verleend — Chiquefeesten (koers met feest) bij Renbaan Duindigt',
      detail: 'Waalsdorperlaan 29 — Bem’s, 4/13/16/18/19 juli 2026, 14.00–21.00 uur',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 317599',
    },
    {
      date: '30 jun. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title: 'Kennisgeving toernooi — TC Park Marlot',
      detail: 'Waalsdorperlaan 4B — toernooi in de periode 12 t/m 19 juli 2026',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 310673',
    },
    {
      date: '22 jun. 2026',
      type: 'Gemeenteblad',
      street: 'Van Brienenlaan',
      title: 'Aangevraagde omgevingsvergunning — poolhouse ongefundeerd naast zwembad',
      detail: 'Van Brienenlaan 22, Wassenaar (kenmerk Z/26/112138)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 296268',
    },
    {
      date: '13 mei 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Conceptbesluit alcoholvergunning — para commercieel horecabedrijf Tennispark Marlot',
      detail: 'Waalsdorperlaan 4B',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 224957',
    },
  ],
}

export const association = {
  eyebrow: 'Vereniging',
  heading: 'Over het bestuur, de statuten en lid worden',
  cards: [
    {
      title: 'Het bestuur',
      description:
        'Een team van vrijwillige bewoners dat zich inzet voor de belangen van de buurt. Het bestuur komt maandelijks samen en rapporteert in de algemene ledenvergadering.',
      members: [
        { name: 'Ed Berkel', role: 'Voorzitter' },
        { name: 'Annemarieke Rendering', role: 'Secretaris' },
        { name: 'Yves de Vries', role: 'Penningmeester' },
        { name: 'Frank Basters', role: 'Algemeen bestuurslid' },
        { name: 'Rico Waanders', role: 'Bestuurslid Ruimtelijke ordening' },
      ],
    },
    {
      title: 'Statuten & reglement',
      description:
        'Onze statuten en het huishoudelijk reglement leggen vast hoe de vereniging werkt. De documenten zijn op te vragen bij het bestuur of te downloaden hieronder.',
    },
    {
      title: 'Lid worden',
      description:
        'Lid worden kan het hele jaar. Als lid ontvangt u de nieuwsbrief, hebt u stemrecht en draagt u bij aan een sterkere stem voor de buurt.',
    },
  ],
  cta: {
    heading: 'Word lid van de vereniging',
    text:
      'Samen staan we sterker voor de belangen van Wassenaar-Duyndigt. Meld u aan en u hoort direct wanneer er iets speelt in de buurt.',
    button: 'Aanmelden als lid',
  },
}

export const contact = {
  eyebrow: 'Contact',
  heading: 'Bereik het bestuur of meld iets',
  intro:
    'Heeft u een vraag, idee of een melding voor de buurt? Laat het ons weten — het bestuur leest elke inzending en neemt contact met u op.',
  // Inzendingen gaan via Web3Forms (web3forms.com) naar het adres waarvoor de
  // access key is aangemaakt. Key aanmaken: ga naar https://web3forms.com,
  // vul WassenaarDuyndigt@protonmail.com in en plak de key die je per mail
  // ontvangt hieronder. Het tweede adres bereik je met een doorstuurregel in
  // Protonmail (cc rechtstreeks vanuit Web3Forms is een betaalde functie).
  web3formsKey: '3746da7d-c71e-4785-a0e4-48ee75cbbc0a',
  // Gebruikt voor de mailto-fallback als de formulierdienst onbereikbaar is.
  recipients: ['WassenaarDuyndigt@protonmail.com', 'duyndigtwassenaar@gmail.com'],
  fields: [
    { name: 'naam', label: 'Naam', type: 'text' },
    { name: 'email', label: 'E-mailadres', type: 'email' },
    { name: 'onderwerp', label: 'Onderwerp', type: 'text' },
  ],
  messageLabel: 'Bericht',
  submitLabel: 'Verstuur bericht',
}

export const footer = {
  name: 'Our Neighbourhood Association',
  madeWith: 'Made with ♥ by the community',
  copyright: '© 2026 Neighbourhood Association. All rights reserved.',
}
