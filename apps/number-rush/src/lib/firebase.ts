import { getApps, initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import { browserLocalPersistence, getAuth, inMemoryPersistence, indexedDBLocalPersistence, initializeAuth, onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import type { Auth, User } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import type { Database } from 'firebase/database';
import { isFacebook } from '../platform/facebook.ts';
import { firebaseConfig } from '../config/firebase.ts';

// The app needs these five. A value that is empty or still says PASTE_ counts as missing.
const REQUIRED = ['apiKey', 'authDomain', 'databaseURL', 'projectId', 'appId'];
const values: Record<string, string | undefined> = firebaseConfig;
export const missingConfig: string[] = REQUIRED.filter((k) => { const v = values[k]; return !v || v.includes('PASTE_'); });
export const configured = missingConfig.length === 0;

// Inside Facebook the game runs in a sandboxed iframe where browser storage can be blocked: fall back to memory
// (the player then gets a new anonymous identity per session) instead of failing to sign in.
const authOf = (a: FirebaseApp): Auth => isFacebook
  ? initializeAuth(a, { persistence: [indexedDBLocalPersistence, browserLocalPersistence, inMemoryPersistence] })
  : getAuth(a);

let cached: { auth: Auth; db: Database } | undefined;
export function fb() {
  if (!cached) {
    const app = getApps()[0] ?? initializeApp(firebaseConfig);
    cached = { auth: authOf(app), db: getDatabase(app) };
  }
  return cached;
}
// Anonymous sign-in = "no registration": every browser gets its own uid.
export function whenUser(): Promise<User> {
  const { auth } = fb();
  return new Promise((resolve, reject) => {
    const off = onAuthStateChanged(auth, (u) => { if (u) { off(); resolve(u); } }, reject);
    if (!auth.currentUser) signInAnonymously(auth).catch(reject);
  });
}
