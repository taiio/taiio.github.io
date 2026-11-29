import { getApps, initializeApp } from 'firebase/app';
import type { FirebaseApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { firebaseConfig } from '../config/firebase.ts';

// The app needs these five. A value that is empty or still says PASTE_ counts as missing.
const REQUIRED = ['apiKey', 'authDomain', 'databaseURL', 'projectId', 'appId'];
const values: Record<string, string | undefined> = firebaseConfig;
export const missingConfig: string[] = REQUIRED.filter((k) => { const v = values[k]; return !v || v.includes('PASTE_'); });
export const configured = missingConfig.length === 0;

let app: FirebaseApp | undefined;
export function fb() {
  app ??= getApps()[0] ?? initializeApp(firebaseConfig);
  return { auth: getAuth(app), db: getDatabase(app) };
}
// Anonymous sign-in = "no registration": every browser gets its own uid.
export function whenUser(): Promise<User> {
  const { auth } = fb();
  return new Promise((resolve, reject) => {
    const off = onAuthStateChanged(auth, (u) => { if (u) { off(); resolve(u); } }, reject);
    if (!auth.currentUser) signInAnonymously(auth).catch(reject);
  });
}
