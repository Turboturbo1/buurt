// -----------------------------------------------------------------------------
// Organisaties in en om de buurt + de eigen agenda van de buurtvereniging.
//
// De evenementen van de externe verenigingen staan NIET hier maar in
// /public/events.json. Dat bestand wordt dagelijks ververst door de geplande
// update-taak (zie scripts/UPDATE_EVENTS.md) en door de site tijdens het
// gebruik opgehaald, zodat de agenda actueel blijft zonder herbouw van de site.
// -----------------------------------------------------------------------------

export const organisations = {
  buurt: {
    name: 'Buurtvereniging Wassenaar-Duyndigt',
    short: 'Buurtvereniging',
    url: null,
    color: '#2D7654',
  },
  gemeente: {
    name: 'Gemeenteraad Wassenaar',
    short: 'Gemeenteraad',
    url: 'https://wassenaar.bestuurlijkeinformatie.nl/Calendar',
    color: '#8A6D3B',
  },
  duindigt: {
    name: 'Draf- en Renbaan Duindigt',
    short: 'Renbaan Duindigt',
    url: 'https://drafenrenbaanduindigt.eventgoose.com',
    color: '#A0522D',
  },
  svc08: {
    name: "SVC'08",
    short: "SVC'08",
    url: 'https://svc08.nl/agenda',
    color: '#1D4ED8',
  },
  hrr: {
    name: 'The Hague Road Runners',
    short: 'Road Runners',
    url: 'https://hagueroadrunners.nl/evenementen/',
    color: '#B91C1C',
  },
  hgc: {
    name: 'Hockeyvereniging HGC',
    short: 'HGC',
    url: 'https://hgc.nl/agendacf37df7d',
    color: '#0E7490',
  },
  groengeel: {
    name: 'HCC Groen-Geel',
    short: 'Groen-Geel',
    url: 'https://groengeel.nl/index.php?page=1_Agenda&sid=5',
    color: '#CA8A04',
  },
  graafwillem: {
    name: 'Graaf Willem II - VAC',
    short: 'Graaf Willem II',
    url: 'https://graafwillem.nl/jaarkalender',
    color: '#7C3AED',
  },
  wvbn: {
    name: 'Wijkvereniging Benoordenhout',
    short: 'Benoordenhout',
    url: 'https://wvbn.nl/agenda/',
    color: '#DB2777',
  },
  vvw: {
    name: 'Vrienden van Wassenaar',
    short: 'Vrienden v. Wassenaar',
    url: 'https://vriendenvanwassenaar.nl/category/agenda-vergaderingen/',
    color: '#4B5563',
  },
}

// Eigen activiteiten van de buurtvereniging. Dit is site-content en wordt
// niet door de dagelijkse update-taak overschreven. Voeg hier events toe met
// dezelfde velden als in public/events.json (org: 'buurt', audience:
// 'publiek' of 'intern', plus optioneel location); ze verschijnen dan
// vanzelf tussen de andere activiteiten.
export const buurtEvents = []
