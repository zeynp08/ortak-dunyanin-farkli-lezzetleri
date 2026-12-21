import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth } from "./firebaseConfig";
export const registerUser = (email: string, password: string) => {
  return createUserWithEmailAndPassword(auth, email.trim(), password);
};

export const loginUser = (email: string, password: string) => {
  return signInWithEmailAndPassword(auth, email.trim(), password);
};

export const logoutUser = () => {
  return signOut(auth);
};

export const subscribeToAuthState = (callback: (user: User | null) => void) => {
  return onAuthStateChanged(auth, callback);
};