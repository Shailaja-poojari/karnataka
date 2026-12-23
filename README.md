# Discover Karnataka (concept prototype)

## Run
Needs Node 22+ and an internet connection (map tiles, terrain, photos).

    npm install
    npm run dev        # open the printed address
    npm run build      # static site in dist/, serve it over http

## Before showing it to anyone
1. `python3 scripts/check_wikipedia.py` and fix what it reports. Coordinates are approximate, written without a source.
2. Open every destination in your demo path and check the photo shows the right place.
3. Recheck trek caps, closures and fees on the official portal. They change often.
4. Have someone verify the history text. It is a draft from general knowledge, not checked entry by entry.

## Demo path
1. Home, then Explore map. Satellite is the default.
2. Turn on 3D terrain, zoom into the Western Ghats (drag with right button to rotate and tilt).
3. Select Kudremukh: trek facts, capacity, sources, nearby.
4. "Story: Discover the Western Ghats".
5. Stories > Wonders of Hampi.
6. Search "Jog Falls".
7. Turn on Conservation layer, then open EcoGuard.

## Not included
- Trek trail lines: no verified geometry. Add approved GeoJSON lines to public/data/trails.geojson and they draw.
- ArcGIS SceneView: the map uses MapLibre GL with Esri imagery and open terrain tiles.
- Backend and admin screen: data is JSON; db/schema.sql is the proposed database.
- Road routing, live availability, booking, other languages, official emblems.
- Full district inventories: 62 places, at least one in each of the 31 districts.

## Data and licences
- Edit scripts/build_data.py, then run it (needs `pip install shapely`). It checks each point against its district.
- Boundaries: built by scripts/build_districts.py from the KGIS district shapefile. Simplified for display.
- Photos load from Wikipedia at run time; check each image's licence and credit before public use.
- Public Esri, OpenStreetMap and AWS terrain endpoints have usage terms. For production use licensed keys.
  VITE_ARCGIS_API_KEY in .env switches the Esri layers to the keyed endpoint (untested).
