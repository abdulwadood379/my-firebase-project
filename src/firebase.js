// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBEhLnWAPDrxxcw-IPqSeDNhUCauSGfdCU",
  authDomain: "food-3ed55.firebaseapp.com",
  projectId: "food-3ed55",
  storageBucket: "food-3ed55.firebasestorage.app",
  messagingSenderId: "1086990833565",
  appId: "1:1086990833565:web:e23a932b4c4109172e8174",
  measurementId: "G-T9WFGH98T3"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);