import { getApps, initializeApp } from "firebase/app"
import { getDatabase } from "firebase/database"

// Firebase web config, read from the build environment (never committed).
//   apps/caro/.env or .env.local  ->  VITE_FIREBASE_* (see .env.example)
// Vite inlines import.meta.env.VITE_* at build time, so the values end up in the built site that is
// deployed. `pnpm build` at the repo root checks they are set before building and that they really
// are in the output afterwards.
// Note: a web config is not a secret once built into the site. Protect data with Realtime Database
// rules, an HTTP-referrer restriction on the API key, and App Check - not by hiding these values.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

// Fail early with the variable names (never the values).
const REQUIRED = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"] as const
const missing = REQUIRED.filter((k) => !firebaseConfig[k])
if (missing.length > 0) {
  throw new Error(
    `Firebase is not configured: missing ${missing.join(", ")}. Set the VITE_FIREBASE_* variables (see apps/caro/.env.example).`,
  )
}

const app = getApps()[0] ?? initializeApp(firebaseConfig)
export const database = getDatabase(app)
