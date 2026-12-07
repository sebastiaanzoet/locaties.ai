# Locatie spotter

Een kaart-app om locaties te spotten, te verzamelen en terug te vinden: film- en fotolocaties, eventplekken, horeca, natuur of wat je maar wilt bijhouden.

## Wat het doet

- **Pin een plek op de kaart**: klik op "+ Locatie" en dan op de kaart, of gebruik "Mijn plek" voor je huidige GPS-positie. De speld is daarna nog te verslepen.
- **Leg vast wat je ziet**: naam, categorie, status (Gespot / Bezocht / Afgevallen), score (1 tot 5 sterren), adres, tags, notities en foto's. Foto's worden verkleind tot max. 1280 px.
- **Zoek en filter** op tekst (naam, tags, notities, adres), categorie en status; sorteer op datum, naam of score.
- **Navigeer** met "Route plannen" (Google Maps) of open de plek in OpenStreetMap.
- **Back-up en overzetten** via "Data": download of kopieer al je locaties als JSON, en importeer ze weer op een ander apparaat.
- Verwijderen is ongedaan te maken.

Alle data staat lokaal in de browser (IndexedDB). Er is geen server of account nodig.

## Draaien

Het is één statisch bestand. Open `index.html` via een webserver, bijvoorbeeld:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Publiceren met GitHub Pages

De workflow in `.github/workflows/pages.yml` publiceert de app bij elke push naar `main`. Zet het één keer aan via **Settings → Pages → Source: GitHub Actions**.

## Techniek

- [Leaflet](https://leafletjs.com/) 1.9.4 met OpenStreetMap-kaarttegels
- Vanilla HTML, CSS en JavaScript, geen build-stap

## Ideeën voor later

- Gedeelde database (bijv. Supabase) zodat een team samen locaties verzamelt
- Adres zoeken (geocoding) en adres automatisch invullen bij een speld
- Locaties delen via een link
- Clustering van spelden bij veel locaties
