import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "./firebase";

/**
 * Public form submissions are written straight to Firestore. Firestore rules
 * (firestore.rules) allow `create` only, with strict field validation, so the
 * public can submit but never read, change or delete anything.
 */

export class SubmissionError extends Error {
  code: string;
  constructor(message: string, code = "unknown") {
    super(message);
    this.name = "SubmissionError";
    this.code = code;
  }
}

const requireDb = () => {
  if (!db) {
    throw new SubmissionError(
      "The site is not connected to its database right now.",
      "no-database",
    );
  }
  return db;
};

const clean = <T extends Record<string, unknown>>(data: T) => {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === null) continue;
    out[k] = typeof v === "string" ? v.trim() : v;
  }
  return out;
};

// Firestore queues writes while offline and only resolves once the server
// acknowledges them, so without a timeout a form could spin forever.
const SUBMIT_TIMEOUT_MS = 15000;

const withTimeout = <R>(promise: Promise<R>): Promise<R> =>
  new Promise<R>((resolve, reject) => {
    const timer = setTimeout(
      () => reject(new SubmissionError("The request timed out.", "timeout")),
      SUBMIT_TIMEOUT_MS,
    );
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (e) => {
        clearTimeout(timer);
        reject(e);
      },
    );
  });

const wrap = async <R>(fn: () => Promise<R>): Promise<R> => {
  try {
    return await withTimeout(fn());
  } catch (err) {
    if (err instanceof SubmissionError) throw err;
    const code = (err as { code?: string })?.code ?? "unknown";
    throw new SubmissionError("Could not send your message.", code);
  }
};

export interface ContactSubmission {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export const submitContactMessage = (data: ContactSubmission) =>
  wrap(async () => {
    const database = requireDb();
    await addDoc(collection(database, "contactMessages"), {
      ...clean({ ...data }),
      createdAt: serverTimestamp(),
    });
  });

export interface ApplicationSubmission {
  fullName: string;
  email: string;
  phone: string;
  roleApplied: string;
  resumeUrl: string;
  linkedinUrl?: string;
  coverLetter?: string;
}

export const submitApplication = (data: ApplicationSubmission) =>
  wrap(async () => {
    const database = requireDb();
    await addDoc(collection(database, "applications"), {
      ...clean({ ...data }),
      createdAt: serverTimestamp(),
    });
  });

export type SubscribeResult = "subscribed" | "already";

export const subscribeToNewsletter = (rawEmail: string) =>
  wrap<SubscribeResult>(async () => {
    const database = requireDb();
    const email = rawEmail.trim().toLowerCase();
    try {
      // Document id = email, and rules only allow `create`, so a duplicate
      // sign-up is rejected by Firestore instead of creating a second record.
      await setDoc(doc(database, "subscribers", email), {
        email,
        createdAt: serverTimestamp(),
      });
      return "subscribed";
    } catch (err) {
      if ((err as { code?: string })?.code === "permission-denied") {
        return "already";
      }
      throw err;
    }
  });
