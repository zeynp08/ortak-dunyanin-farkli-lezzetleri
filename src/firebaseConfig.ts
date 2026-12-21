import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvE0uTgUAgL5W-FEa_cb1UO_DbBWiAghw",
  authDomain: "ortak-dunyanin-lezzetleri.firebaseapp.com",
  projectId: "ortak-dunyanin-lezzetleri",
  storageBucket: "ortak-dunyanin-lezzetleri.firebasestorage.app",
  messagingSenderId: "752808302275",
  appId: "1:752808302275:web:31c8877ba94a19e697f476",
  measurementId: "G-2VJFYYV9F9",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;