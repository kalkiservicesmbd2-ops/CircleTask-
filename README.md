# CircleTasks — GitHub & Android TWA Repo

## Repo Structure
- `index.html` & `task.html` — Main Play HUD web app (VAPID key included)
- `firebase-messaging-sw.js` — Background FCM Service Worker
- `api/send-notification.js` — Vercel serverless push notification sender
- `package.json` — Dependencies for Vercel serverless API
- `manifest.json` — PWA Web App Manifest
- `icons/icon-192.png` & `icons/icon-512.png` — App icons
- `.well-known/assetlinks.json` — Digital Asset Links (replace SHA-256 fingerprint)
- `.github/workflows/build-apk.yml` — GitHub Actions workflow to build signed APK & AAB

## Setup Steps
1. **Vercel Env Var:** Add `FIREBASE_SERVICE_ACCOUNT` (Firebase Service Account JSON) in Vercel Settings → Environment Variables and redeploy.
2. **Digital Asset Links:** Update `sha256_cert_fingerprints` in `.well-known/assetlinks.json` with your release keystore SHA-256.
3. **TWA Manifest:** Run `bubblewrap init --manifest=https://<your-domain>/manifest.json` once and commit the generated `twa-manifest.json`.
4. **GitHub Secrets:** Add `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` under Settings → Secrets and variables → Actions.
5. **Build APK:** Go to Actions → **Build TWA APK** → **Run workflow**. Download the APK/AAB from Artifacts.
