# Buurtvereniging Wassenaar-Duyndigt

Website van de buurtvereniging, herbouwd als een schone **Vite + React + Tailwind** app zodat deze verder ontwikkeld kan worden in Claude Code. Overgezet vanaf het originele base44-prototype (`our-living-plan.base44.app`).

## Vereist

Node.js 18+ moet geïnstalleerd zijn. Download via https://nodejs.org (LTS). Dit ontbreekt momenteel op deze machine — installeer het eerst.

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
  App.jsx              # zet alle secties op volgorde
  data/content.js      # ALLE teksten & data — pas hier de inhoud aan
  components/
    Navbar.jsx         # vaste navigatie met smooth-scroll
    Hero.jsx           # volledig scherm met foto-carrousel
    News.jsx           # "Actueel" — nieuwskaarten
    Neighbourhood.jsx  # "De buurt" + About us
    Agenda.jsx         # "Agenda & activiteiten"
    Principles.jsx     # "Waar we aan werken" — 9 uitgangspunten
    Announcements.jsx  # "Gemeente & bekendmakingen" met filters
    Association.jsx    # "Vereniging" + lid-worden CTA
    Contact.jsx        # contactformulier
    Footer.jsx
public/
  hero.png             # achtergrondfoto van de hero
```

## Inhoud aanpassen

Vrijwel alle teksten staan gecentraliseerd in [`src/data/content.js`](src/data/content.js).
Aanpassen doe je daar; de componenten renderen automatisch mee.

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

## Live bekendmakingen-feed

De sectie **Gemeente & bekendmakingen** haalt echte officiële bekendmakingen live op
uit de open-data SRU 2.0 API van overheid.nl. Alle logica staat in
[`src/lib/overheid.js`](src/lib/overheid.js):

- **Endpoint:** `https://repository.overheid.nl/sru`
- **Query:** alle publicaties van gemeente Wassenaar die één van de buurtstraten
  (Waalsdorperlaan, Van Brienenlaan, Groenendaal, Buurtweg) noemen.
- **CORS:** de API stuurt `Access-Control-Allow-Origin: *`, dus de fetch gebeurt
  direct in de browser — **geen backend of proxy nodig**, werkt in dev én productie.
- De XML wordt met `DOMParser` in de browser geparsed.
- [`Announcements.jsx`](src/components/Announcements.jsx) toont een laad-, live- en
  foutstatus; bij een fout valt hij terug op de statische lijst in `content.js`.
- Straten aanpassen? Wijzig `STREETS` in `overheid.js`.

## Nog te doen / ideeën

- Contactformulier koppelen aan een echte e-mail-/formulierdienst (nu alleen client-side).
- "Lees meer" nieuws-detailpagina's toevoegen.
- Bekendmakingen periodiek verversen / cachen (nu bij laden + handmatig "Vernieuwen").
- Extra hero-foto's toevoegen aan `site.heroImages` in `content.js` voor de carrousel.
