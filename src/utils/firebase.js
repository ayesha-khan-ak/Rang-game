import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  deleteDoc,
  doc,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDh•••••••••••••••••••••••••••••••',
  authDomain: 'rang-game-ae375.firebaseapp.com',
  projectId: 'rang-game-ae375',
  storageBucket: 'rang-game-ae375.firebasestorage.app',
  messagingSenderId: '607951515083',
  appId: '1:607951515083:web:7412e6657e8d997808da4e',
  measurementId: 'G-W0Z8ZYK4H0',
};

let app = null;
let db = null;
let firebaseEnabled = false;

export function initFirebase() {
  try {
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey === 'YOUR_API_KEY') {
      console.log('Firebase not configured — using local storage only.');
      return false;
    }
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    firebaseEnabled = true;
    console.log('Firebase connected successfully.');
    return true;
  } catch (e) {
    console.warn('Firebase init failed:', e.message);
    return false;
  }
}

export function isFirebaseEnabled() {
  return firebaseEnabled;
}

export async function saveScoreToFirebase(result) {
  if (!firebaseEnabled || !db) return null;
  try {
    const docRef = await addDoc(collection(db, 'scoreHistory'), {
      ...result,
      createdAt: new Date().toISOString(),
    });
    return docRef.id;
  } catch (e) {
    console.warn('Firebase save failed:', e.message);
    return null;
  }
}

export async function getScoresFromFirebase() {
  if (!firebaseEnabled || !db) return [];
  try {
    const q = query(
      collection(db, 'scoreHistory'),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.warn('Firebase fetch failed:', e.message);
    return [];
  }
}

export async function clearFirebaseScores() {
  if (!firebaseEnabled || !db) return;
  try {
    const snapshot = await getDocs(collection(db, 'scoreHistory'));
    const deletes = snapshot.docs.map((d) => deleteDoc(doc(db, 'scoreHistory', d.id)));
    await Promise.all(deletes);
  } catch (e) {
    console.warn('Firebase clear failed:', e.message);
  }
}