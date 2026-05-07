import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { auth, googleProvider } from "@/firebase/config";

export async function loginWithGoogle() {
  if (!auth) return null;
  return signInWithPopup(auth, googleProvider);
}

export async function loginWithEmail(email: string, password: string) {
  if (!auth) return null;
  return signInWithEmailAndPassword(auth, email, password);
}

export async function signupWithEmail(email: string, password: string) {
  if (!auth) return null;
  return createUserWithEmailAndPassword(auth, email, password);
}

export async function resetPassword(email: string) {
  if (!auth) return null;
  return sendPasswordResetEmail(auth, email);
}

export async function logout() {
  if (!auth) return null;
  return signOut(auth);
}
