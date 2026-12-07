import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  Auth,
  User,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import {
  getFirestore,
  Firestore,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { FamilyAppState } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

function ensureInitialized() {
  if (!isFirebaseConfigured()) return false;
  if (!app) {
    app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
  return true;
}

export type CloudUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
};

function mapUser(u: User | null): CloudUser | null {
  if (!u) return null;
  return { uid: u.uid, email: u.email, displayName: u.displayName };
}

export function subscribeAuth(callback: (user: CloudUser | null) => void): () => void {
  if (!ensureInitialized() || !auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, (u) => callback(mapUser(u)));
}

export async function signInWithGoogle(): Promise<CloudUser> {
  if (!ensureInitialized() || !auth) {
    throw new Error('Firebase is not configured yet.');
  }
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  return mapUser(cred.user)!;
}

export async function signInWithEmail(email: string, password: string): Promise<CloudUser> {
  if (!ensureInitialized() || !auth) {
    throw new Error('Firebase is not configured yet.');
  }
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return mapUser(cred.user)!;
}

export async function signUpWithEmail(email: string, password: string): Promise<CloudUser> {
  if (!ensureInitialized() || !auth) {
    throw new Error('Firebase is not configured yet.');
  }
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  return mapUser(cred.user)!;
}

export async function signOutParent(): Promise<void> {
  if (!ensureInitialized() || !auth) return;
  await signOut(auth);
}

export async function loadCloudFamilyState(uid: string): Promise<FamilyAppState | null> {
  if (!ensureInitialized() || !db) return null;
  const ref = doc(db, 'families', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data();
  if (data && data.state && data.state.version === 2) {
    return data.state as FamilyAppState;
  }
  return null;
}

export async function saveCloudFamilyState(uid: string, state: FamilyAppState, clientId: string): Promise<void> {
  if (!ensureInitialized() || !db) return;
  const ref = doc(db, 'families', uid);
  await setDoc(
    ref,
    {
      state,
      updatedByClient: clientId,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export function subscribeCloudFamilyState(
  uid: string,
  clientId: string,
  onRemoteState: (state: FamilyAppState) => void
): () => void {
  if (!ensureInitialized() || !db) return () => {};
  const ref = doc(db, 'families', uid);
  return onSnapshot(ref, (snap) => {
    if (!snap.exists()) return;
    const data = snap.data();
    if (!data || data.updatedByClient === clientId) return;
    if (data.state && data.state.version === 2) {
      onRemoteState(data.state as FamilyAppState);
    }
  });
}
