// Firebase configuration
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase safely
let app: ReturnType<typeof initializeApp> | undefined;
let analytics: Analytics | undefined;
let db: Firestore | undefined;
let auth: Auth | undefined;

try {
  if (firebaseConfig.apiKey) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);

    // Analytics — isolate so a failure here never blocks the rest of the app
    try {
      if (typeof window !== "undefined") {
        analytics = getAnalytics(app);
      }
    } catch (analyticsError) {
      console.warn("Firebase Analytics could not be initialized:", analyticsError);
    }
  } else {
    console.warn("Firebase config is missing (API key not found). Admin/Auth features will not work.");
  }
} catch (error) {
  console.error("Failed to initialize Firebase:", error);
}

/** True when Firebase initialised and Firestore + Auth are usable. */
export const isFirebaseReady = Boolean(app && db && auth);

export { db, auth, analytics, app };

