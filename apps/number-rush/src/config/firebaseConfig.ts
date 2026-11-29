// Pure mapping from VITE_FIREBASE_* variables to the Firebase web config (no import.meta, so plain node can test it).
type Env = Record<string, string | undefined>;
const val = (v: string | undefined): string => (v ?? '').trim();

export function buildFirebaseConfig(env: Env) {
  return {
    apiKey: val(env.VITE_FIREBASE_API_KEY),
    authDomain: val(env.VITE_FIREBASE_AUTH_DOMAIN),
    databaseURL: val(env.VITE_FIREBASE_DATABASE_URL).replace(/\/+$/, ''),
    projectId: val(env.VITE_FIREBASE_PROJECT_ID),
    storageBucket: val(env.VITE_FIREBASE_STORAGE_BUCKET),
    messagingSenderId: val(env.VITE_FIREBASE_MESSAGING_SENDER_ID),
    appId: val(env.VITE_FIREBASE_APP_ID),
    measurementId: val(env.VITE_FIREBASE_MEASUREMENT_ID) || undefined,
  };
}
