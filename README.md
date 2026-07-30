# Buurtvereniging Wassenaar-Duyndigt

Website van de buurtvereniging, gebouwd als een schone **Vite + React + Tailwind** app zodat deze verder ontwikkeld kan worden in Claude Code. Overgezet vanaf het originele base44-prototype (`our-living-plan.base44.app`).

## Vereist

Node.js 18+ (LTS via https://nodejs.org).

## Aan de slag

```bash
npm install
npm run dev
```

De dev-server draait daarna op http://localhost:5173.

Overige commando's:

```bash
npm run build      # productie-build naar /dist
npm run preview    # bekijk de build lokaal
```

## Structuur

```
src/
  App.jsx              # tab-navigatie: rendert de actieve sectie
  context/tabs.js      # gedeelde tab-state (active + goTab)
  data/content.js      # ALLE teksten & data; pas hier de inhoud aan
  data/events.js       # organisaties rond de buurt + eigen buurtevenementen
  lib/overheid.js      # live feed van officiële bekendmakingen (overheid.nl)
  components/
    Hero.jsx           # volledig scherm met foto-carrousel
    TabBar.jsx         # sticky tab-balk onder de hero
    News.jsx           # "Actueel": nieuwskaarten
    Neighbourhood.jsx  # "De buurt": kaart + tabellen met verenigingen
    BuurtMap.jsx       # illustratieve SVG-kaart met interactieve vlakken
    Agenda.jsx         # "Agenda & activiteiten": lijst- en kalenderweergave
    Principles.jsx     # "Waar we aan werken"
    Announcements.jsx  # "Gemeente & bekendmakingen" met filters
    Association.jsx    # "Vereniging" + lid-worden CTA
    Contact.jsx        # contactformulier (Web3Forms)
    Footer.jsx
public/
  hero.png             # achtergrondfoto van de hero
  events.json          # gecombineerde agenda; dagelijks ververst (zie hieronder)
scripts/
  UPDATE_EVENTS.md     # instructies voor de dagelijkse agenda-update
```

## Inhoud aanpassen

Vrijwel alle teksten staan gecentraliseerd in [`src/data/content.js`](src/data/content.js).
Aanpassen doe je daar; de componenten renderen automatisch mee. Eigen activiteiten
van de buurtvereniging voeg je toe aan `buurtEvents` in
[`src/data/events.js`](src/data/events.js).

## Designtokens

Kleuren en fonts uit het origineel staan in [`tailwind.config.js`](tailwind.config.js):

| Token    | Waarde    | Gebruik                     |
| -------- | --------- | --------------------------- |
| `cream`  | `#FBFAF9` | paginakleur / achtergrond   |
| `ink`    | `#12211C` | donkere tekst               |
| `forest` | `#2D7654` | primaire accentkleur (groen)|
| `sage`   | `#677E77` | gedempte secundaire tekst   |
| `beige`  | `#E5E2DC` | randen / scheidingslijnen   |

Fonts: **Playfair Display** (koppen) en **Inter** (tekst), geladen via Google Fonts in `index.html`.

## Gecombineerde agenda

De **Agenda**-tab combineert de eigen buurtevenementen (`src/data/events.js`) met
`public/events.json`: de agenda's van de verenigingen in en om de buurt
(gemeenteraad, Duindigt, sportclubs, wijkverenigingen). Dat bestand wordt
**dagelijks ververst door een geplande Claude Code-taak** volgens de instructies
in [`scripts/UPDATE_EVENTS.md`](scripts/UPDATE_EVENTS.md); de site zelf hoeft
daarvoor niet opnieuw gebouwd te worden.

## Live bekendmakingen-feed

De sectie **Gemeente & bekendmakingen** haalt echte officiële bekendmakingen live op
uit de open-data SRU 2.0 API van overheid.nl. Alle logica staat in
[`src/lib/overheid.js`](src/lib/overheid.js):

- **Endpoint:** `https://repository.overheid.nl/sru`
- **Query:** alle publicaties van gemeente Wassenaar die één van de buurtstraten
  (Waalsdorperlaan, Van Brienenlaan, Groenendaal, Buurtweg) noemen.
- **CORS:** de API stuurt `Access-Control-Allow-Origin: *`, dus de fetch gebeurt
  direct in de browser. **Geen backend of proxy nodig**, werkt in dev én productie.
- De XML wordt met `DOMParser` in de browser geparsed.
- [`Announcements.jsx`](src/components/Announcements.jsx) toont een laad-, live- en
  foutstatus; bij een fout valt hij terug op de statische lijst in `content.js`.
- Straten aanpassen? Wijzig `STREETS` in `overheid.js`.

## Contactformulier

Het formulier verstuurt inzendingen via [Web3Forms](https://web3forms.com) naar het
bestuur; de access key staat in `content.js` (`contact.web3formsKey`). Bij een
storing toont het formulier een mailto-fallback.

## Nog te doen / ideeën

- "Lees meer" nieuws-detailpagina's toevoegen.
- Bekendmakingen periodiek verversen / cachen (nu bij laden + handmatig "Vernieuwen").
- Extra hero-foto's toevoegen aan `site.heroImages` in `content.js` voor de carrousel.
