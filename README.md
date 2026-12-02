# REAL EARTH

A touch-first global Earth explorer for web and Android (installable PWA). This edition uses open map services and does not require a Google Maps API key.

## Features
- Interactive globe projection powered by MapLibre GL JS.
- OpenStreetMap street map, Esri World Imagery satellite layer, and OpenTopoMap relief layer.
- Place search using OpenStreetMap Nominatim (one request per explicit search).
- Tap-to-inspect coordinates, browser geolocation, zoom, compass, scale, and a tilted globe view.
- Installable PWA shell for supported Android browsers.

## Data coverage and limitations
- Satellite imagery resolution, age, and availability vary by region and zoom level.
- OpenTopoMap is a rendered topographic map, not a 3D terrain elevation engine.
- The 3D control tilts the globe/map view; this version does not claim photorealistic 3D buildings or Street View.
- Search uses the public Nominatim service. It is rate-limited and must not be used for autocomplete, bulk queries, or high-volume production traffic.
- Map tiles are provided by independent services. Their usage policies, attribution requirements, availability, and rate limits apply.

## Run
Serve the repository over HTTPS (or localhost) and open index.html. No API key or billing setup is required for this initial open-data configuration.

## GitHub Pages
In repository Settings → Pages, select GitHub Actions as the deployment source. The workflow in .github/workflows/pages.yml publishes the repository root.

## Android
Open the deployed HTTPS site in Chrome and choose Add to Home screen. The web app is responsive and touch-first; it is not yet a native APK.
