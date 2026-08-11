import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
} from "firebase/firestore";
import { db } from "./db";
import type { QuotationRecord } from "./types";

const quotationsCol = collection(db, "quotations");

export type QuotationInput = {
  name: string;
  phone: string;
  email: string;
  details: string;
};

export async function submitQuotationRequest(input: QuotationInput): Promise<void> {
  await addDoc(quotationsCol, {
    ...input,
    createdAt: Date.now(),
  });
}

export async function getQuotations(): Promise<QuotationRecord[]> {
  const snap = await getDocs(query(quotationsCol, orderBy("createdAt", "desc")));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }) as QuotationRecord);
}

export async function deleteQuotation(id: string): Promise<void> {
  await deleteDoc(doc(db, "quotations", id));
}
