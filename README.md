# REAL EARTH

Touch-first global Earth explorer for web and Android (installable PWA), powered by Google Maps Platform.

## Features
- Google Maps JavaScript API with satellite, hybrid, roadmap and terrain layers.
- Place search through the Google Maps Geocoder.
- Tap-to-inspect coordinates, browser geolocation, zoom and Street View where coverage exists.
- Installable PWA shell for supported Android browsers.

## Configure the API key
1. Enable Maps JavaScript API in Google Cloud.
2. Restrict the browser key by HTTP referrer to `https://stevennpllk-crypto.github.io/REAL-EARTH/*` and restrict API usage to Maps JavaScript API.
3. In GitHub Settings → Secrets and variables → Actions, create `GOOGLE_MAPS_API_KEY`.
4. The Pages workflow writes the key to `app-config.js` during deployment.

**Security note:** Maps JavaScript browser keys are sent to the browser and are visible to visitors. GitHub Secrets protects the key in source/workflow configuration, not after it is delivered to the client. HTTP-referrer and API restrictions are essential. Do not reuse this key as a server credential.

Google Maps Platform may incur charges. Review usage and billing limits; do not enable additional paid APIs without approval. 3D imagery and Street View vary by location and device.

## Deploy
In repository Settings → Pages, choose GitHub Actions as the source. Pushes to `main` trigger deployment.

## Android APK (Capacitor)

The repository now includes a Capacitor wrapper configuration. To generate the native Android project on a computer with Node.js 20+ and Android Studio:

1. Install dependencies with `npm install`.
2. Create a local, untracked `app-config.js` containing your restricted Google Maps browser key. Do not commit this file.
3. Run `npm run android:add` once to generate the Android project.
4. For later web changes, run `npm run android:sync`.
5. Open the project with `npm run android:open`, then build a debug APK in Android Studio (Build → Build Bundle(s) / APK(s) → Build APK(s)).

The APK can then be uploaded manually to Appetize at https://appetize.io/upload. Appetize upload and emulator testing have not yet been performed; they require a built APK and access to an Appetize account. This repository change does not use Ramus or GitHub Actions as an emulator.

For a browser-only install, open the deployed HTTPS site in Chrome and choose Add to Home screen.
