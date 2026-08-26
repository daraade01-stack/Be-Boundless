// Drop-in replacement for the Claude artifact's window.storage, backed by Firestore.
// All Be Boundless data lives in one collection so it's easy to find/reset in the
// Firebase console if needed.
import { db } from "./firebase";
import { doc, getDoc, setDoc, onSnapshot } from "firebase/firestore";

const COLLECTION = "be-boundless-data";

// Firestore rejects any field set to `undefined` outright (unlike JSON, which
// just silently drops it). The app occasionally produces `undefined` in a
// field it isn't using yet (e.g. a task with no timezone set). Rather than
// hunting down every place that could happen, every write is sanitized here
// so it can never reach Firestore and fail a save.
function stripUndefined(value) {
  if (value === undefined) return null;
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const out = {};
    for (const k in value) out[k] = stripUndefined(value[k]);
    return out;
  }
  return value;
}

export async function storageGet(key) {
  const ref = doc(db, COLLECTION, key);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return { key, value: snap.data().value };
}

export async function storageSet(key, value) {
  const ref = doc(db, COLLECTION, key);
  await setDoc(ref, { value: stripUndefined(value), updatedAt: Date.now() });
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
