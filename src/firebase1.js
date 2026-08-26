// Paste the config values from your Firebase project here.
// Firebase Console → Project settings → General → "Your apps" → SDK setup and configuration.
// These values are safe to be public in client code — they identify your project,
// they are not secret credentials. Access is controlled by your Firestore security rules
// (see firestore.rules in this project), not by hiding this config.

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAiV-axSH1wMRAwRTKFffhcBD77f0OMK28",
  authDomain: "boundless-calendar.firebaseapp.com",
  projectId: "boundless-calendar",
  storageBucket: "boundless-calendar.firebasestorage.app",
  messagingSenderId: "690124147192",
  appId: "1:690124147192:web:814868570a490dad576e0d",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
