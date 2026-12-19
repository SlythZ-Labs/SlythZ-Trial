// Firebase is used for Analytics only. Forms are sent by email (see submissions.ts).
import { initializeApp } from "firebase/app";
import { getAnalytics, type Analytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

let app: ReturnType<typeof initializeApp> | undefined;
let analytics: Analytics | undefined;

try {
  if (firebaseConfig.apiKey) {
    app = initializeApp(firebaseConfig);
    try {
      if (typeof window !== "undefined") analytics = getAnalytics(app);
    } catch (analyticsError) {
      console.warn("Firebase Analytics could not be initialized:", analyticsError);
    }
  }
} catch (error) {
  console.error("Failed to initialize Firebase:", error);
}

export { analytics, app };
