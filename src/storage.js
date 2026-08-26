// Drop-in replacement for the Claude artifact's window.storage, backed by Firestore.
// All Be Boundless data lives in one collection so it's easy to find/reset in the
// Firebase console if needed.
import { db } from "./firebase";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";

const COLLECTION = "be-boundless-data";

export async function storageGet(key) {
  const ref = doc(db, COLLECTION, key);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { key, value: snap.data().value };
}

export async function storageSet(key, value) {
  const ref = doc(db, COLLECTION, key);
  await setDoc(ref, { value, updatedAt: Date.now() });
  return { key, value };
}

// Subscribes to live changes for a key. Fires immediately with the current value,
// then again any time any admin, anywhere, changes it -- no refresh needed.
// Returns an unsubscribe function.
export function storageListen(key, onValue, onError) {
  const ref = doc(db, COLLECTION, key);
  return onSnapshot(
    ref,
    (snap) => onValue(snap.exists() ? snap.data().value : null),
    (err) => { if (onError) onError(err); }
  );
}
