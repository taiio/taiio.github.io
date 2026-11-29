import { buildFirebaseConfig } from './firebaseConfig.ts';

// Firebase web config, read from the build environment (never committed).
//   apps/number-rush/.env or .env.local  ->  VITE_FIREBASE_* (see .env.example)
// Vite inlines import.meta.env.VITE_* at build time, so the values end up in the built site that is
// deployed. `pnpm build` at the repo root checks they are set before building and that they really
// are in the output afterwards. Keep each name spelled out: that is what Vite replaces statically.
// Note: a web config is not a secret once built into the site. Access is protected by database.rules.json
// (+ API key HTTP-referrer restriction and App Check in Google Cloud / Firebase), not by hiding these values.
export const firebaseConfig = buildFirebaseConfig({
  VITE_FIREBASE_API_KEY: import.meta.env.VITE_FIREBASE_API_KEY,
  VITE_FIREBASE_AUTH_DOMAIN: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  VITE_FIREBASE_DATABASE_URL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  VITE_FIREBASE_PROJECT_ID: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  VITE_FIREBASE_STORAGE_BUCKET: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  VITE_FIREBASE_MESSAGING_SENDER_ID: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  VITE_FIREBASE_APP_ID: import.meta.env.VITE_FIREBASE_APP_ID,
  VITE_FIREBASE_MEASUREMENT_ID: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
});
