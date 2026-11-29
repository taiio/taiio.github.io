import test from 'node:test';
import assert from 'node:assert/strict';
import { buildFirebaseConfig } from '../src/config/firebaseConfig.ts';

// The config comes from VITE_FIREBASE_* variables (inlined by Vite at build time); the test supplies fake ones.
const env: Record<string, string> = {
  VITE_FIREBASE_API_KEY: 'k', VITE_FIREBASE_AUTH_DOMAIN: 'x.firebaseapp.com',
  VITE_FIREBASE_DATABASE_URL: 'https://x-default-rtdb.firebasedatabase.app/', VITE_FIREBASE_PROJECT_ID: 'x',
  VITE_FIREBASE_APP_ID: '1:1:web:1',
};
const firebaseConfig = buildFirebaseConfig(env);

test('buildFirebaseConfig maps the five required VITE_FIREBASE_* variables', () => {
  for (const k of ['apiKey', 'authDomain', 'databaseURL', 'projectId', 'appId']) assert.ok((firebaseConfig as Record<string, string | undefined>)[k], `missing ${k}`);
});
test('databaseURL never ends with a slash, even if the variable does', () => {
  assert.equal(firebaseConfig.databaseURL, 'https://x-default-rtdb.firebasedatabase.app');
});
test('missing variables come out empty, optional measurementId stays undefined', () => {
  const empty = buildFirebaseConfig({});
  assert.equal(empty.apiKey, '');
  assert.equal(empty.measurementId, undefined);
});
