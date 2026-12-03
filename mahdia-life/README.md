# MAHDIA LIFE

Standalone prototype isolated in the `mahdia-life-alpha` branch.

## Android build and Appetize
The GitHub Actions workflow builds a debug APK and uploads it to Appetize when the repository Actions secret `APPETIZE_API_TOKEN` is configured. If `APPETIZE_PUBLIC_KEY` is omitted, Appetize creates a new app build and returns its public build key.

Workflow: `.github/workflows/mahdia-life-android.yml`
