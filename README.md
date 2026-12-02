# REAL EARTH

A touch-first global Earth explorer for web and Android (installable PWA), built around Google Maps Platform.

## Current implementation
- Responsive map-first interface with satellite, terrain, and roadmap layer controls.
- Place search, map click inspection, geolocation, zoom controls, and a compact information panel.
- Google Maps JavaScript API loads only when a local API key is configured.
- Clear setup state when credentials are missing; no API key is committed.
- Installable PWA shell for supported Android browsers.

## Google Maps setup
1. Create a Google Maps Platform project.
2. Enable billing and the Maps JavaScript API. Enable Places API (New) only if you later add Places-powered autocomplete.
3. Create a browser API key and restrict it to your website origins and the required APIs.
4. Copy `app-config.example.js` to `app-config.js` and set `GOOGLE_MAPS_API_KEY`.
5. Never commit a real API key. The repository ignores `app-config.js`.

Google Maps Platform usage may incur charges. 3D imagery and Street View coverage vary by location and device. This first version does not claim worldwide photorealistic 3D coverage.

## Run locally
Serve this directory over HTTP (not file://), then open it in a modern browser. For Android, open the deployed HTTPS site in Chrome and use **Add to Home screen**.

## GitHub Pages
In repository Settings → Pages, select **GitHub Actions** as the build/deployment source. The included workflow publishes the static PWA from the repository root.

## Project structure
- `index.html` — application shell
- `styles.css` — responsive interface
- `app.js` — map initialization and interactions
- `app-config.example.js` — safe configuration template
- `manifest.webmanifest`, `sw.js` — PWA support
