import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDemoPlaceholderKey123456789',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'pixoriva-demo.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'pixoriva-demo',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'pixoriva-demo.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '1234567890',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:1234567890:web:1234567890'
};

let app: FirebaseApp;
let db: Firestore;
let auth: Auth;

try {
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
} catch (error) {
  console.warn('Firebase initialized with fallback demo configuration:', error);
  app = getApps().length > 0 ? getApp() : initializeApp({
    apiKey: 'AIzaSyDemoPlaceholderKey123456789',
    authDomain: 'pixoriva-demo.firebaseapp.com',
    projectId: 'pixoriva-demo',
    storageBucket: 'pixoriva-demo.appspot.com',
    messagingSenderId: '1234567890',
    appId: '1:1234567890:web:1234567890'
  }, 'fallbackApp');
  db = getFirestore(app);
  auth = getAuth(app);
}

export { db, auth };
