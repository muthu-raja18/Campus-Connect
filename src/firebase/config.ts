// src/firebase/config.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyClKRtb5N2xJucJfAR2a8xC-YbI0GBzLh8",
  authDomain: "campus-connect-bdbed.firebaseapp.com",
  projectId: "campus-connect-bdbed",
  storageBucket: "campus-connect-bdbed.firebasestorage.app",
  messagingSenderId: "82137232643",
  appId: "1:82137232643:web:05e451c327af826ad56536",
  measurementId: "G-4XP5XWZ2S3"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db }; 
