import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

const requireDb = () => {
  if (!db) {
    throw new Error("Firebase is not configured (missing VITE_FIREBASE_* settings).");
  }
  return db;
};

export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements?: string;
  benefits?: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export type JobFormData = Omit<Job, "id" | "createdAt" | "updatedAt">;

const COLLECTION = "jobs";

export async function getJobs(): Promise<Job[]> {
  const q = query(collection(requireDb(), COLLECTION), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as Job));
}

export async function addJob(data: JobFormData): Promise<string> {
  const now = Timestamp.now();
  const ref = await addDoc(collection(requireDb(), COLLECTION), {
    ...data,
    createdAt: now,
    updatedAt: now,
  });
  return ref.id;
}

export async function updateJob(
  id: string,
  data: Partial<JobFormData>
): Promise<void> {
  await updateDoc(doc(requireDb(), COLLECTION, id), {
    ...data,
    updatedAt: Timestamp.now(),
  });
}

export async function deleteJob(id: string): Promise<void> {
  await deleteDoc(doc(requireDb(), COLLECTION, id));
}
