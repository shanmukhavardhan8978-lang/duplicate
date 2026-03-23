import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDq-EVJMZxHG9bW0spw4zmaXo_GcCGtJ1w",
  authDomain: "application-8e9ea.firebaseapp.com",
  projectId: "application-8e9ea",
  storageBucket: "application-8e9ea.firebasestorage.app",
  messagingSenderId: "719363362152",
  appId: "1:719363362152:web:1ac4b55ab0fffcdabedadd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
