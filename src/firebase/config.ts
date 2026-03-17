import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyATv586xuJ4cZC8brkY3tAPgpyAypQDEX4",
  authDomain: "speedbus-df42b.firebaseapp.com",
  projectId: "speedbus-df42b",
  storageBucket: "speedbus-df42b.firebasestorage.app",
  messagingSenderId: "1072743391151",
  appId: "1:1072743391151:web:0dc2e97dd08500da64d95a",
  measurementId: "G-X5D5DB9M5D"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
