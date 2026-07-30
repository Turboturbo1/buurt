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
    { src: '/hero-1.png', alt: 'Aquarel luchtfoto van de renbaan en omliggende woningen' },
    { src: '/hero-2.png', alt: 'Aquarel luchtfoto van de buurt met moestuinen en voetbalveld' },
    { src: '/hero-3.png', alt: 'Aquarel luchtfoto van de sportvelden en het bos' },
    { src: '/hero-4.png', alt: 'Aquarel luchtfoto van de renbaan met stallen en paddocks' },
    { src: '/hero-5.png', alt: 'Aquarel luchtfoto van Duingeest en de golfbaan' },
    { src: '/hero-6.png', alt: 'Aquarel luchtfoto van de buurt met renbaan en speeltuin' },
  ],
}

// Navigation: `id` matches the section element id for smooth scrolling.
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
    'Blijf op de hoogte van wat er speelt in Wassenaar-Duyndigt.',
  items: [
    {
      date: '30 juli 2026',
      tag: 'Website',
      title: 'Vernieuwde website voor de buurt',
      excerpt:
        'De buurtvereniging heeft een nieuwe website. Naast nieuws uit de buurt vindt u hier voortaan de gecombineerde agenda van alle verenigingen in en om de buurt en de officiële bekendmakingen van de gemeente. Alles op één plek, dagelijks bijgewerkt.',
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
        location: 'Groenendaal 3, Wassenaar (op introductie)',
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
        name: 'RKSV Graaf Willem II - VAC',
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
        details: 'Duindigt 1, Wassenaar. Buitenplaats met natuurterreinen, sportvelden en woningen',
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
  // `slug` koppelt de kaart aan een detailpagina in `topicDetails` hieronder.
  items: [
    {
      icon: 'renbaan',
      slug: 'renbaan-duindigt',
      title: 'Renbaan Duindigt',
      description:
        'We volgen de ontwikkelingen rond de renbaan op de voet: van evenementen en geluid tot de woningbouwplannen, het voorkeursrecht en de lopende procedures. Daarbij komen we op voor de belangen van omwonenden.',
    },
    {
      icon: 'verkeer',
      slug: 'verkeersveiligheid',
      title: 'Verkeersveiligheid',
      description:
        'Veilige straten voor iedereen: aandacht voor snelheid, sluipverkeer en overzichtelijke kruisingen, in overleg met de gemeente.',
    },
    {
      icon: 'pakket',
      slug: 'dhl-pakketautomaat',
      title: 'DHL-pakketautomaat SVC',
      description:
        'We volgen de plaatsing van de DHL-pakketautomaat bij SVC en de gevolgen daarvan voor de buurt, zoals verkeersbewegingen en uitstraling.',
    },
    {
      icon: 'preventie',
      slug: 'buurtpreventie',
      title: 'Buurtpreventie',
      description:
        'Samen houden we een oog op verdachte en criminele activiteiten in de buurt. Zien we iets? Dan melden we het bij elkaar en bij de politie.',
    },
    {
      icon: 'schoon',
      slug: 'buurt-schoon',
      title: 'Buurt schoon houden',
      description:
        'Een verzorgde buurt is prettig wonen: we pakken zwerfafval aan en houden het groen en de paden samen netjes.',
    },
    {
      icon: 'cohesie',
      slug: 'buurtcohesie',
      title: 'Buurtcohesie',
      description:
        'Buren die elkaar kennen, helpen elkaar. Met activiteiten en ontmoetingen versterken we de band in de buurt.',
    },
  ],
}

// Detailpagina's achter de kaarten van "Waar we aan werken". Elke pagina heeft
// een intro en optioneel `sections` (tekstblokken) en/of `timeline` (een
// chronologisch dossier met link-outs). De renbaan-tijdlijn is samengesteld
// uit wat er tussen juli 2025 en juli 2026 over Duindigt is gepubliceerd op
// het bestuurlijk informatiesysteem van de gemeente Wassenaar
// (wassenaar.bestuurlijkeinformatie.nl).
export const topicDetails = {
  'renbaan-duindigt': {
    heading: 'Renbaan Duindigt',
    intro:
      'Het dossier Duindigt is volop in beweging: een voorkeursrecht op de gronden, een koopovereenkomst die bij de rechter lag, toekomstscenario’s voor het gebied en discussie over evenementen op de renbaan. Hieronder staat wat er het afgelopen jaar over is gepubliceerd op het bestuurlijk informatiesysteem van de gemeente Wassenaar, met het meest recente bovenaan. Klik op een item om het originele stuk te openen.',
    timelineHeading: 'Het dossier, juli 2025 tot nu',
    sourceUrl: 'https://wassenaar.bestuurlijkeinformatie.nl/',
    sourceLabel: 'Alle stukken op wassenaar.bestuurlijkeinformatie.nl',
    timeline: [
      {
        date: '4 juli 2025',
        org: 'College van B&W',
        title: 'Informatiebrief 066 – Vestiging Voorkeursrecht Duindigt',
        description:
          'Het college informeert de raad dat er een voorlopig voorkeursrecht is gevestigd op de gronden van de Draf- en Renbaan Duindigt, om grondspeculatie rond de aangekondigde executieveiling te voorkomen.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/c3e75fab-5b84-4273-aa40-235d28174182',
      },
      {
        date: '8 juli 2025',
        org: 'College van B&W',
        title: 'Informatiebrief 069 – Ontwikkelingen Duindigt',
        description:
          'Update aan de raad over de actuele ontwikkelingen rond de draf- en renbaan, waaronder de inschrijving van de koopovereenkomst tussen de Stichting Beheer Renbaan Duindigt en Stichting Villa Betty.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/dda124ac-155d-4844-a7cc-32c2cebfdac8',
      },
      {
        date: '8 juli 2025',
        org: 'Gemeenteraad',
        title: 'Motie: intrekken ontwikkelkaders 2021 Duindigt',
        description:
          'Motie van D66, GroenLinks, PvdA en LW! waarmee de raad de ontwikkelkaders uit 2021 voor Duindigt intrekt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/8b675780-a147-404d-b791-99889b395c28',
      },
      {
        date: '8 juli 2025',
        org: 'Gemeenteraad',
        title: 'Raadsvergadering: agenderingsverzoek Draf- en Renbaan Duindigt',
        description:
          'De raad spreekt op verzoek over de vestiging van het voorkeursrecht (informatiebrief 066) en de situatie rond de renbaan.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/756adab0-f3ef-4298-87db-32c3a693e4b3#c4a000a9-b755-406b-957f-fb61a4d4b17d',
      },
      {
        date: '17 juli 2025',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 164: informatie over renbaan Duindigt',
        description:
          'Raadslid Hendrickx (HvW) stelt vragen ex art. 37 RvO aan het college over informatie rond de renbaan.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/98e4adee-9caf-499c-baa3-8db4a9313445',
      },
      {
        date: '18 juli 2025',
        org: 'College van B&W',
        title: 'Informatiebrief 076 – Toepassen voorkeursrecht op de locatie Duindigt',
        description:
          'Het college licht toe hoe het gevestigde voorkeursrecht op de locatie Duindigt wordt toegepast.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/85746d5b-c6e8-4ec9-9b68-70f2189ec1b9',
      },
      {
        date: '23 juli 2025',
        org: 'College van B&W',
        title: 'Beantwoording schriftelijke vragen 164 (renbaan Duindigt)',
        description:
          'Antwoorden op de vragen van raadslid Hendrickx over informatie rond de renbaan.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/33c2d5fa-5dc9-453c-b077-077394987869',
      },
      {
        date: '12 augustus 2025',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 393: het Duindigt-dossier',
        description:
          'Raadslid Hofman-de Raad (LW!) stelt vragen ex art. 36 RvO over het Duindigt-dossier, ten behoeve van de raadsvergadering van 20 augustus.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/ba07032b-b39c-4e48-a28f-39f18b2af34e',
      },
      {
        date: '14 augustus 2025',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 394: vragen over informatiebrief 076',
        description:
          'Raadslid Paulides (DLW) stelt vragen ex art. 36 RvO over de toepassing van het voorkeursrecht zoals beschreven in informatiebrief 076.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/9eb8df3e-291d-404c-92ac-e553b28e6ec7',
      },
      {
        date: '15 augustus 2025',
        org: 'Stichting Beheer Renbaan Duindigt',
        title: 'Zienswijze op het ontwerpbesluit voorkeursrecht',
        description:
          'De stichting die de renbaan beheert dient een zienswijze in tegen het ontwerpbesluit tot vestiging van het voorkeursrecht.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/e700760e-701f-4bf0-a510-ce5bd005e288',
      },
      {
        date: '19 augustus 2025',
        org: 'College van B&W',
        title: 'Beantwoording schriftelijke vragen 393 en 394',
        description:
          'Antwoorden op de vragen over het Duindigt-dossier en over informatiebrief 076, vooruitlopend op de raadsvergadering.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/2c323870-b9af-46eb-9d9f-85e6c7da63de',
      },
      {
        date: '20 augustus 2025',
        org: 'Gemeenteraad',
        title: 'Raadsvergadering: Draf- en Renbaan Duindigt',
        description:
          'De raad behandelt het dossier Duindigt als apart agendapunt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/00a4473a-3338-407f-a35a-ef6e8d9f59a3#d2bb7261-07af-4ca8-a817-7955bc376699',
      },
      {
        date: '20 augustus 2025',
        org: 'Gemeenteraad',
        title: 'Motie 359 ‘Toekomst Duindigt’ aangenomen',
        description:
          'Motie van VVD, LW!, GroenLinks, PvdA en D66 die het college oproept toekomstscenario’s voor Duindigt en het omliggende groene gebied in kaart te brengen en aan de raad voor te leggen.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/a1588b80-4101-49a2-960a-e0be682d2371',
      },
      {
        date: '20 augustus 2025',
        org: 'Stichting Villa Betty',
        title: 'Brief: stand van zaken en verzoek m.b.t. Draf- en Renbaan Duindigt',
        description:
          'De koper van de renbaangronden informeert de raad over de stand van zaken en doet een verzoek aan de gemeente.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/d8e38044-d2c1-4edf-af37-f396ad051a26',
      },
      {
        date: '4 september 2025',
        org: 'Rijksvastgoedbedrijf',
        title: 'Brief: ruimtelijke verkenning Duindigt',
        description:
          'Het Rijksvastgoedbedrijf informeert de gemeente over een ruimtelijke verkenning voor het gebied Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/5bf3dbbb-3e01-449b-a706-8806f4002a90',
      },
      {
        date: '5 september 2025',
        org: 'Buurtvereniging',
        title: 'Brief: Ontwikkelplan Duindigt ‘Poort tussen stad en duin’',
        description:
          'Samen met de Natuur en Milieufederatie Zuid-Holland reageert de buurtvereniging op het ontwikkelplan voor Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/722473e0-3f2b-42d4-81b9-f2cdd72dc429',
      },
      {
        date: '8 september 2025',
        org: 'Gemeenteraad',
        title: 'Commissiebehandeling: vestiging vervroegd voorkeursrecht',
        description:
          'De raadscommissie Fysieke Leefomgeving bespreekt het voorstel om het vervroegde voorkeursrecht op de renbaangronden te bekrachtigen.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/fbd62557-f244-4357-9847-1456da9f89a7#904a5ed8-482c-4010-9523-9a7e03626c22',
      },
      {
        date: '8 september 2025',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 171: het Rijksvastgoedbedrijf en Duindigt',
        description:
          'Raadslid Hendrickx (HvW) stelt vragen ex art. 37 RvO over de rol van het Rijksvastgoedbedrijf in relatie tot Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/9612fbb3-b07f-4d12-9714-d90a0576ca39',
      },
      {
        date: '18 september 2025',
        org: 'College van B&W',
        title: 'Beantwoording schriftelijke vragen 171 (RVB en Duindigt)',
        description:
          'Antwoorden op de vragen over de betrokkenheid van het Rijksvastgoedbedrijf bij Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/ea6632a4-252a-4be4-8c63-7eb2a37063fe',
      },
      {
        date: '22 september 2025',
        org: 'Gemeenteraad',
        title: 'Raadsbesluit: vestiging vervroegd voorkeursrecht bekrachtigd',
        description:
          'De raad bekrachtigt het door het college gevestigde vervroegde voorkeursrecht op de gronden van de Draf- en Renbaan Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/1aa85158-78d3-4914-a5b9-ee0d1bf4fc31#2e4a9fcb-8262-450a-8001-e63cb2cefeae',
      },
      {
        date: '9 oktober 2025',
        org: 'College van B&W',
        title: 'Informatiebrief 104 – Geen uitzondering op de aanbiedingsplicht',
        description:
          'Het college wijst een verzoek af om een uitzondering te maken op de aanbiedingsplicht die volgt uit het voorkeursrecht op de percelen Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/46eb821f-d1ac-4010-94fa-2ad112eb3551',
      },
      {
        date: '12 december 2025',
        org: 'College van B&W',
        title: 'Informatiebrief 124 – Beslissing op bezwaar voorkeursrecht',
        description:
          'Het college informeert de raad over de beslissing op de bezwaren die onder meer de Stichting Beheer Renbaan Duindigt en Stichting Villa Betty tegen het voorkeursrecht hebben ingediend.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/5b0d09bf-b3b0-490a-85ae-9b240783335d',
      },
      {
        date: '16 december 2025',
        org: 'Gemeenteraad',
        title: 'Raadsbesluit: beslissing op bezwaar voorkeursrecht',
        description:
          'De raad besluit over de bezwaren tegen het voorkeursrecht, op advies van de commissie bezwaarschriften.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/a68138b4-d094-4124-8798-4b0d774c009b#311976b9-124a-49d0-8e0c-75a42ac65bc9',
      },
      {
        date: '16 januari 2026',
        org: 'College van B&W',
        title: 'Informatiebrief 007 – Stand van zaken voorkeursrecht',
        description:
          'Overzicht van een jaar voorkeursrecht: de lopende procedures, de gesprekken met betrokken partijen en het op 17 december gepresenteerde integrale plan van RVB, SBRD, SVB en Stichting Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/9d66516e-9cfd-4f02-927c-7315c4174dbd',
      },
      {
        date: '23 januari 2026',
        org: 'College van B&W',
        title: 'Informatiebrief 008 – Toekomst draf- en renbaan Duindigt',
        description:
          'Ter uitvoering van motie 359 deelt het college de scenariostudie ‘De toekomst van Duindigt’: onafhankelijke toekomstscenario’s voor de renbaan en het omliggende groene gebied.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/99a19553-1972-4e57-bc07-078f25f3d32a',
      },
      {
        date: '9 maart 2026',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 419: vragen over renbaan Duindigt',
        description:
          'Raadslid Hendrickx (HvW) stelt vragen ex art. 36 RvO, onder meer over de tijdslijn van verdere stappen en ontwikkelingen rond de renbaan.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/3bee7ea7-a457-4a18-9a8d-a1df5cab9fae',
      },
      {
        date: '31 maart 2026',
        org: 'College van B&W',
        title: 'Beantwoording schriftelijke vragen 419 (renbaan Duindigt)',
        description:
          'Antwoorden op de vragen van raadslid Hendrickx, met een toelichting op de vervolgstappen in het dossier.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/5ce5fecd-bbb0-4030-b670-16dd362d4860',
      },
      {
        date: '21 juli 2026',
        org: 'Gemeenteraad',
        title: 'Schriftelijke vragen 438: overlast evenementen op de renbaan',
        description:
          'Raadslid Van Schouwenburg (D66) stelt vragen ex art. 36 RvO naar aanleiding van signalen van omwonenden over overlast en de naleving van vergunningvoorschriften bij evenementen op de Draf- en Renbaan Duindigt.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/56d52e0c-c8ef-416e-b65c-d0f5b3c16971',
      },
      {
        date: '22 juli 2026',
        org: 'Rechtbank Den Haag',
        title: 'Uitspraak: koopovereenkomst over Renbaan Duindigt blijft in stand',
        description:
          'De rechtbank wijst de vorderingen van de gemeente Wassenaar af: de koopovereenkomst tussen Stichting Beheer Renbaan Duindigt en Villa Betty wordt niet nietig verklaard, en de stichting hoeft de gemeente geen ongelakte versie van de overeenkomst te geven.',
        url: 'https://www.rechtspraak.nl/organisatie-en-contact/organisatie/rechtbanken/rechtbank-den-haag/nieuws/2026/07/koopovereenkomst-over-renbaan-duindigt-blijft-in-stand',
      },
      {
        date: '23 juli 2026',
        org: 'Buurtvereniging',
        title: 'Brief aan de raad over evenementen op Renbaan Duindigt',
        description:
          'De buurtvereniging vraagt aandacht voor de vergunningverlening voor vijf evenementen in juli 2026, de naleving van de voorwaarden en de vraag of dit gebruik binnen het bestemmingsplan past.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/20001d74-f293-4163-807e-790210830878',
      },
      {
        date: '23 juli 2026',
        org: 'College van B&W',
        title: 'Informatiebrief 062 – Beschikking Duindigt',
        description:
          'Het college informeert de raad over de uitspraak van de rechtbank in de nietigverklaringsprocedure rond de koopovereenkomst en de vervolgstappen, waaronder hoger beroep.',
        url: 'https://wassenaar.bestuurlijkeinformatie.nl/Reports/Item/5729ffc6-86cc-495a-a78a-da12ec7a41d3',
      },
    ],
  },
  verkeersveiligheid: {
    heading: 'Verkeersveiligheid',
    intro:
      'Onze buurt ligt tussen drukke doorgaande routes en populaire sportlocaties. Dat brengt verkeer met zich mee: bezoekers van de renbaan en de sportclubs, sluipverkeer in de spits en bezorgdiensten. De buurtvereniging zet zich in voor straten waar iedereen zich veilig kan verplaatsen, van jonge fietsers tot wandelaars met de hond.',
    sections: [
      {
        title: 'Waar we mee bezig zijn',
        body:
          'We brengen samen met bewoners de knelpunten in kaart: plekken waar te hard wordt gereden, onoverzichtelijke kruisingen en momenten waarop het verkeer piekt, zoals bij evenementen en wedstrijddagen. Die inventarisatie bespreken we met de gemeente en vormt de basis voor concrete verbetervoorstellen.',
      },
      {
        title: 'In gesprek met de gemeente',
        body:
          'We overleggen met de gemeente over snelheidsremmende maatregelen, duidelijke bebording en veilige oversteekplaatsen. Ook vragen we aandacht voor de verkeersafwikkeling rond evenementen, zodat de buurt bereikbaar en veilig blijft.',
      },
      {
        title: 'Meld een knelpunt',
        body:
          'Ziet u een gevaarlijke situatie of heeft u een idee om de verkeersveiligheid te verbeteren? Laat het ons weten via het contactformulier. Hoe meer meldingen, hoe sterker ons verhaal richting de gemeente.',
      },
    ],
  },
  'dhl-pakketautomaat': {
    heading: 'DHL-pakketautomaat SVC',
    intro:
      'Bij sportvereniging SVC’08 aan de Van Brienenlaan is een DHL-pakketautomaat geplaatst. Handig voor wie een pakketje wil ophalen of versturen, maar de automaat brengt ook extra verkeersbewegingen en een andere uitstraling van de omgeving met zich mee. De buurtvereniging volgt de ontwikkelingen kritisch.',
    sections: [
      {
        title: 'Wat er speelt',
        body:
          'De automaat trekt bezoekers van buiten de buurt en bezorgbusjes die meerdere keren per dag laden en lossen. We letten op de gevolgen voor de verkeersdrukte op de Van Brienenlaan, het parkeren rond de ingang van SVC en de uitstraling van de automaat in de groene omgeving.',
      },
      {
        title: 'Wat we doen',
        body:
          'We verzamelen ervaringen van omwonenden en kaarten die aan bij de betrokken partijen: SVC, DHL en waar nodig de gemeente. Ons doel is heldere afspraken over de plek, het gebruik en het onderhoud van de automaat, zodat het gemak niet ten koste gaat van de buurt.',
      },
      {
        title: 'Ervaringen delen',
        body:
          'Merkt u overlast van de pakketautomaat, of juist niet? Deel uw ervaring via het contactformulier. Zo kunnen we een goed beeld geven van wat de automaat voor de buurt betekent.',
      },
    ],
  },
  buurtpreventie: {
    heading: 'Buurtpreventie',
    intro:
      'Een veilige buurt maken we samen. In Wassenaar-Duyndigt houden buren een oogje in het zeil en weten ze elkaar snel te vinden als er iets verdachts gebeurt. Dat werkt: alerte bewoners zijn de beste preventie tegen inbraak en andere criminaliteit.',
    sections: [
      {
        title: 'Samen alert',
        body:
          'Via de buurtapp delen bewoners meldingen van verdachte situaties: een onbekende auto die rondjes rijdt, iemand die bij tuinen naar binnen kijkt of een openstaande deur bij afwezige buren. Snel delen betekent snel reageren.',
      },
      {
        title: 'Melden bij de politie',
        body:
          'Bij een verdachte situatie geldt: eerst 112 bij heterdaad, anders 0900-8844. Meld het daarna ook in de buurtapp, zodat buren extra alert zijn. De wijkagent is bekend met onze buurt en neemt signalen uit de vereniging serieus.',
      },
      {
        title: 'Preventietips',
        body:
          'Goed hang- en sluitwerk, verlichting bij de voordeur en geen ladders of containers los in de tuin: kleine maatregelen maken het inbrekers een stuk lastiger. Gaat u langer weg? Licht de buren in, dan letten zij op uw huis.',
      },
    ],
  },
  'buurt-schoon': {
    heading: 'Buurt schoon houden',
    intro:
      'Onze buurt grenst aan bos, sportvelden en de renbaan: een groene omgeving om zuinig op te zijn. Een schone en verzorgde buurt is prettig wonen en nodigt uit om er samen op uit te trekken. Daar werken we met elkaar aan.',
    sections: [
      {
        title: 'Zwerfafval aanpakken',
        body:
          'Rond evenementen en drukke sportweekenden blijft er weleens afval achter langs de wegen en paden. Bewoners ruimen regelmatig een rondje op; een grijper en een zak doen wonderen. Doet u mee, dan is het zo gebeurd.',
      },
      {
        title: 'Groen en paden',
        body:
          'We houden in de gaten of het openbaar groen en de wandelpaden goed worden onderhouden. Achterstallig onderhoud, kapotte verlichting of een omgevallen boom melden we bij de gemeente via de MijnGemeente-app of wassenaar.nl.',
      },
      {
        title: 'Samen opruimen',
        body:
          'Een paar keer per jaar organiseren we een gezamenlijke opruimochtend, gecombineerd met koffie en een praatje. Houd de agenda in de gaten voor de volgende editie.',
      },
    ],
  },
  buurtcohesie: {
    heading: 'Buurtcohesie',
    intro:
      'Buren die elkaar kennen, helpen elkaar. Dat is al vijftig jaar de kern van onze vereniging. Met activiteiten en ontmoetingen zorgen we dat nieuwe bewoners zich snel thuis voelen en dat de band in de buurt sterk blijft.',
    sections: [
      {
        title: 'Elkaar ontmoeten',
        body:
          'Van de nieuwjaarsborrel tot de jaarlijkse buurtdag: er zijn door het jaar heen genoeg momenten om elkaar te treffen. De gecombineerde agenda op deze website laat zien wat er in en om de buurt te doen is.',
      },
      {
        title: 'Omkijken naar elkaar',
        body:
          'Een boodschap voor een zieke buur, de plantjes water geven tijdens vakantie of gewoon een praatje bij de heg: kleine gebaren maken een groot verschil. Weet u dat een buurtgenoot wel wat hulp kan gebruiken? Laat het ons weten.',
      },
      {
        title: 'Nieuwe bewoners',
        body:
          'Nieuw in de buurt? Van harte welkom! Meld u aan als lid, dan ontvangt u de nieuwsbrief en hoort u direct wat er speelt. En schuif vooral aan bij de eerstvolgende activiteit — zo leert u de buurt het snelst kennen.',
      },
    ],
  },
}

export const announcements = {
  eyebrow: 'Gemeente & bekendmakingen',
  heading: 'Officiële bekendmakingen in de buurt',
  intro:
    'Overzicht van officiële bekendmakingen uit het Gemeenteblad en Provinciaal blad voor Waalsdorperlaan, Van Brienenlaan, Groenendaal en Buurtweg (vanaf nr. 136). Klik op een bekendmaking om deze op overheid.nl te bekijken.',
  filters: ['Alle', 'Waalsdorperlaan', 'Van Brienenlaan', 'Groenendaal', 'Buurtweg'],
  // Moment waarop de live feed voor het laatst met succes is geraadpleegd
  // (handmatig bij te werken). Wordt getoond als de feed tijdelijk onbereikbaar
  // is en er op dit apparaat nog geen recentere geslaagde ophaalactie bekend
  // is; pas als dit langer dan een dag geleden is, verschijnt de oranje
  // waarschuwing. Lokale tijd, formaat: 'jjjj-mm-ddTuu:mm'.
  feedLastChecked: '2026-07-30T06:00',
  updatedNote:
    'Overzicht van 27 jul. 2026, momentopname van officiële bekendmakingen (bron: overheid.nl).',
  overheidUrl: 'https://www.overheid.nl',
  items: [
    {
      date: '27 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Aangevraagde omgevingsvergunning: Erewacht Defensie en Politie op Renbaan Duindigt',
      detail:
        'Waalsdorperlaan 29, Wassenaar. Faciliteren, trainen en onderbrengen (kenmerk Z/26/112898)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 360004',
    },
    {
      date: '6 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Van Brienenlaan',
      title: 'Aangevraagde omgevingsvergunning: plaatsen van een dakkapel',
      detail: 'Van Brienenlaan 8, Wassenaar (kenmerk Z/26/112473)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 321100',
    },
    {
      date: '3 jul. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Evenementenvergunning verleend: Chiquefeesten (koers met feest) bij Renbaan Duindigt',
      detail: 'Waalsdorperlaan 29, Bem’s, 4/13/16/18/19 juli 2026, 14.00 tot 21.00 uur',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 317599',
    },
    {
      date: '30 jun. 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title: 'Kennisgeving toernooi: TC Park Marlot',
      detail: 'Waalsdorperlaan 4B, toernooi in de periode 12 t/m 19 juli 2026',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 310673',
    },
    {
      date: '22 jun. 2026',
      type: 'Gemeenteblad',
      street: 'Van Brienenlaan',
      title: 'Aangevraagde omgevingsvergunning: poolhouse ongefundeerd naast zwembad',
      detail: 'Van Brienenlaan 22, Wassenaar (kenmerk Z/26/112138)',
      source: 'Gemeente Wassenaar · Gemeenteblad 2026, nr. 296268',
    },
    {
      date: '13 mei 2026',
      type: 'Gemeenteblad',
      street: 'Waalsdorperlaan',
      title:
        'Conceptbesluit alcoholvergunning: para commercieel horecabedrijf Tennispark Marlot',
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
    'Heeft u een vraag, idee of een melding voor de buurt? Laat het ons weten. Het bestuur leest elke inzending en neemt contact met u op.',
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
  name: 'Buurtvereniging Wassenaar-Duyndigt',
  madeWith: 'Sinds 1974, voor en door de buurt',
  copyright: '© 2026 Buurtvereniging Wassenaar-Duyndigt',
}
