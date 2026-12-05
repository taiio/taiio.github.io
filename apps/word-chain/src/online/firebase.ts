import { initializeApp } from "firebase/app";
import { getAuth, signInAnonymously } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Firebase chỉ dùng làm nơi để hai người biết phòng của nhau (xem online.ts). Không lưu điểm hay dữ liệu người dùng.
const env = import.meta.env;
const app = env.VITE_FIREBASE_DATABASE_URL
  ? initializeApp({
      apiKey: env.VITE_FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
      databaseURL: env.VITE_FIREBASE_DATABASE_URL,
      projectId: env.VITE_FIREBASE_PROJECT_ID,
      appId: env.VITE_FIREBASE_APP_ID,
    })
  : null;

// Cùng một Realtime Database còn chứa /rooms của number-rush nên mọi dữ liệu của game này nằm dưới "wordchain/"
export const dbPath = (p: string) => `wordchain/${p}`;

export const db = app ? getDatabase(app) : null;
export const auth = app ? getAuth(app) : null;
export const firebaseEnabled = db !== null;

/** Đăng nhập ẩn danh để có uid làm danh tính người chơi. Trả về null nếu thất bại (vd. chưa bật Anonymous). */
export const authReady: Promise<string | null> = auth
  ? signInAnonymously(auth).then((c) => c.user.uid).catch(() => null)
  : Promise.resolve(null);
