# Dagelijkse update van public/events.json

Doel: het bestand `public/events.json` verversen met de actuele agenda's van de
verenigingen in en om de buurt. Dit bestand wordt door de Agenda-tab van de site
tijdens het gebruik opgehaald.

## Werkwijze

1. Haal per bron hieronder de aankomende evenementen op (vandaag t/m ±6 maanden
   vooruit). Gebruik parallelle subagents met WebFetch waar mogelijk.
2. Schrijf het resultaat naar `public/events.json` met deze vorm:

```json
{
  "updatedAt": "<huidig tijdstip, ISO 8601 met tijdzone>",
  "events": [
    {
      "org": "<key, zie hieronder>",
      "audience": "publiek of intern (zie regels)",
      "date": "yyyy-mm-dd",
      "endDate": "yyyy-mm-dd (alleen bij meerdaags, anders weglaten)",
      "startTime": "HH:MM of null",
      "endTime": "HH:MM of null",
      "title": "korte titel",
      "description": "één zin, Nederlands",
      "url": "deeplink naar het evenement, anders de agenda-pagina van de bron"
    }
  ]
}
```

3. Regels:
   - Alleen toekomstige evenementen (of vandaag).
   - Beschrijvingen in het Nederlands, HTML-entiteiten (`&amp;`) decoderen.
   - Geen em- of en-dashes (`—`, `–`) in titels of beschrijvingen gebruiken;
     schrijf in plaats daarvan een komma, dubbele punt, "tot" (bij reeksen als
     "10 tot 25 km") of begin een nieuwe zin.
   - Privé-verhuur van clubhuizen (bruiloften, privéfeesten, "Feest <naam>",
     bridgeavonden van particulieren) overslaan; verenigingsactiviteiten zoals
     ALV's, cursussen, toernooien en sportdagen wél opnemen.
   - `audience` per event invullen (de site filtert hierop):
     - `intern`: activiteiten voor leden of de eigen organisatie, zoals
       bestuurs-, kader- en commissievergaderingen, ALV's, cursussen,
       clubinterne wedstrijden/trainingen en clubuitjes.
     - `publiek`: alles wat vrij toegankelijk of voor buitenstaanders
       interessant is, zoals koersdagen, open wedstrijden en toernooien,
       concerten, buurtevenementen en openbare raads- en
       commissievergaderingen van de gemeente.
     - Bij twijfel `publiek` gebruiken.
   - Als een bron onbereikbaar is of niets nieuws heeft: de bestaande events
     van die `org` uit het huidige `events.json` behouden (niet weggooien),
     behalve events in het verleden; die mogen altijd weg.
   - `src/data/events.js` (organisaties + eigen buurtevenementen) NIET wijzigen.
   - Valideer na afloop dat `public/events.json` geldige JSON is.

## Bronnen (org-key → aanpak)

- `gemeente`: https://wassenaar.bestuurlijkeinformatie.nl/Calendar
  iBabs-omgeving; vergaderingen (raad + commissies) staan ook per maand op
  te vragen. Deeplinks: `https://wassenaar.bestuurlijkeinformatie.nl/Agenda/Index/<guid>`.
- `duindigt`: https://drafenrenbaanduindigt.eventgoose.com
  Eventgoose-ticketsite; events hebben deeplinks `/events/<id>`. Events die als
  "verschoven" naar een reeds verstreken datum staan gemarkeerd overslaan.
- `svc08`: https://svc08.nl/agenda
  Let op: jaartallen ontbreken op de site; leid ze af uit de huidige datum
  (maanden vóór de huidige maand horen bij het volgende jaar). "Walking
  Football" staat foutief als meerdaags genoteerd; alleen de startavond
  (19:30) opnemen.
- `hrr`: https://hagueroadrunners.nl/evenementen/ én
  https://hagueroadrunners.nl/wedstrijden-3/ (wedstrijdkalender; wedstrijden
  hebben vaak een eigen externe site als deeplink).
- `hgc`: https://hgc.nl/agendacf37df7d
- `groengeel`: https://groengeel.nl/index.php?page=1_Agenda&sid=5
  Blokkeert WebFetch (403); gebruik `curl` met een browser-User-Agent.
  Geen deeplinks per event; gebruik de agenda-URL.
- `graafwillem`: https://graafwillem.nl/jaarkalender
  Toont per seizoen; buiten het seizoen kan de lijst leeg zijn.
- `wvbn`: https://wvbn.nl/agenda/ en https://wvbn.nl/events/
  WordPress; events hebben deeplinks `https://www.wvbn.nl/events/<slug>/`.
- `vvw`: https://vriendenvanwassenaar.nl/category/agenda-vergaderingen/
  WordPress-categorie met aankondigingen; de datum van het evenement zelf
  gebruiken, niet de publicatiedatum van het bericht.
