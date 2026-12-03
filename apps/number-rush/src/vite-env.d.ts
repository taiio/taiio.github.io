/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_DATABASE_URL?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_STORAGE_BUCKET?: string;
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  readonly VITE_FIREBASE_MEASUREMENT_ID?: string;
  /** Contact address shown on the privacy policy and data deletion pages. */
  readonly VITE_CONTACT_EMAIL?: string;
  /** Facebook build only: "1" = load Google Fonts (needs Meta to allowlist fonts.googleapis.com + fonts.gstatic.com). */
  readonly VITE_FB_GOOGLE_FONTS?: string;
}
