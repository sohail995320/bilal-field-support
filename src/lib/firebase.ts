import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

// Web config for Firebase project "bilal-field-support".
// The apiKey/appId must be filled from Firebase Console > Project settings >
// Your apps > Web app (register one if none exists), then set as build env:
//   VITE_FIREBASE_API_KEY, VITE_FIREBASE_APP_ID
// (authDomain/projectId/storageBucket below are the project's standard values;
// override any of them with VITE_FIREBASE_* env vars if needed.)
// Firebase SDK is loaded dynamically so the public site bundle stays light.
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: (import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) || "bilal-field-support.firebaseapp.com",
  projectId: (import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined) || "bilal-field-support",
  storageBucket: (import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined) || "bilal-field-support.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const firebaseReady = Boolean(config.apiKey && config.appId);

let ready: Promise<{ app: FirebaseApp; auth: Auth; db: Firestore }> | null = null;

export function getFirebase() {
  if (!firebaseReady) return null;
  if (!ready) {
    ready = (async () => {
      const [{ initializeApp }, { getAuth }, { getFirestore }] = await Promise.all([
        import("firebase/app"),
        import("firebase/auth"),
        import("firebase/firestore"),
      ]);
      const app = initializeApp(config);
      return { app, auth: getAuth(app), db: getFirestore(app) };
    })();
  }
  return ready;
}

export interface LeadInput {
  name: string;
  phone: string;
  service: string;
  location: string;
  date: string;
  message: string;
  company?: string;
  workers?: string;
}

/** Save a public inquiry as a lead. Never throws: WhatsApp flow must continue. */
export async function saveLead(lead: LeadInput): Promise<boolean> {
  const fbPromise = getFirebase();
  if (!fbPromise) return false;
  try {
    const fb = await fbPromise;
    const { collection, addDoc, serverTimestamp } = await import("firebase/firestore");
    await addDoc(collection(fb.db, "leads"), {
      name: lead.name.slice(0, 100),
      phone: lead.phone.slice(0, 30),
      service: lead.service.slice(0, 60),
      location: lead.location.slice(0, 160),
      date: lead.date.slice(0, 20),
      message: lead.message.slice(0, 1500),
      company: (lead.company || "").slice(0, 120),
      workers: (lead.workers || "").slice(0, 10),
      status: "pending",
      createdAt: serverTimestamp(),
    });
    return true;
  } catch {
    return false;
  }
}
