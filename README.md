# locaties.ai

Een platform om eventlocaties te vinden en aan te vragen: voor congressen, meetings, events, feesten, verjaardagen en pop-up shops. Geïnspireerd op de functies van bestaande locatiesites, maar met een duidelijkere zoekervaring.

## Wat het doet

**Voor bezoekers**
- AI-zoekbalk: beschrijf je event in één zin en krijg de best passende locaties met matchscore en uitleg. In de Claude-preview matcht Claude; daarbuiten werkt een ingebouwde slimme matcher die soort event, plaats (met afstand), aantal gasten, budget en wensen uit de zin haalt
- Of vul zelf in: soort event, locatie, gasten en budget
- Uitgelichte locaties op de startpagina (in te stellen via Beheer)
- Alle locaties met een filterbalk: soort bijeenkomst, stad of Randstad, gasten, budgetschuif (optioneel) en meer filters; er wordt strikt gefilterd
- Reviews per locatie en een reviewblok op de startpagina (voorbeeldreviews zijn als zodanig gelabeld)
- Resultaten als kaartjes of op een kaart, sorteren op beoordeling, capaciteit, prijs of naam
- Locatiepagina met capaciteit per opstelling (theater, cabaret, carré, receptie, diner), prijs, faciliteiten, beschikbaarheid, ligging en route
- Aanvraagformulier per locatie (datum, personen, soort bijeenkomst, contactgegevens, wensen)

**Voeg je locatie toe** (voorheen Beheer)
- Locaties toevoegen, bewerken en verwijderen (met ongedaan maken), inclusief foto's en een speld op de kaart
- Aanvragen bekijken en een status geven (Nieuw, In behandeling, Geboekt, Afgewezen)
- Back-up maken en importeren als JSON

## Let op: demoversie

Alle data staat lokaal in de browser (IndexedDB). Aanvragen worden nog niet gemaild en locaties worden niet gedeeld tussen bezoekers. Zonder foto tekent de site per type locatie een eigen avondscène. Voor een echte site is een backend nodig (bijvoorbeeld Supabase) plus inloggen voor beheer, e-mail bij een nieuwe aanvraag en een AI-koppeling (bijvoorbeeld de Claude API) voor de zoekbalk.

De meegeleverde voorbeeldlocaties zijn verzonnen.

## Draaien

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Publiceren met GitHub Pages

De workflow in `.github/workflows/pages.yml` publiceert de site bij elke push naar `main`. Zet het één keer aan via **Settings → Pages → Source: GitHub Actions**.

## Techniek

- [Leaflet](https://leafletjs.com/) 1.9.4 met OpenStreetMap-kaarttegels
- Vanilla HTML, CSS en JavaScript, geen build-stap
- Huisstijl volgens het locaties.ai-brandbook (diep bos, warm krijt, gebakken klei, salie; Manrope, Inter en Lora). `kas.webp` komt uit het brandbook

## Gidsen en 'Net geboekt'

- Gidspagina's per stad (`#gids-amsterdam`, …) en per soort ruimte (`#gids-vergaderlocatie`, …), overzicht op `#gids`.
- De 'Net geboekt'-melding en het fotoblok tonen eerst echte aanvragen. Voorbeeldboekingen zijn altijd gelabeld als 'Voorbeeld' en zet je uit met `SHOW_SAMPLE_PROOF=false` in `index.html`.

## Echte achterkant

Zie [SETUP.md](SETUP.md): Supabase (database en inloggen) en Web3Forms (e-mail), ingesteld via `config.js`. Zonder instellingen draait de site als demo.

## Gidsen en blogs voor Google

Losse pagina's in `gids/` plus `sitemap.xml` en `robots.txt` worden gemaakt met `node scripts/build-gidsen.mjs`. Tekst staat in `scripts/gidsen-inhoud.mjs`, het site-adres in `scripts/site-url.txt` (aanpassen bij een eigen domein, ook de canonical in `index.html`).
