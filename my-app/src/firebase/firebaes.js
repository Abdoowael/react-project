// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getFirestore } from 'firebase/firestore'



const firebaseConfig = {
  apiKey: "AIzaSyDuFcUfsmCFD1yeXJj4-fv28ITqdkBzFoc",
  authDomain: "abdo-wael.firebaseapp.com",
  projectId: "abdo-wael",
  storageBucket: "abdo-wael.firebasestorage.app",
  messagingSenderId: "297274413536",
  appId: "1:297274413536:web:fe836dfbe6b7663010db85",
  measurementId: "G-J8L04QGRTM"
};

const app = initializeApp(firebaseConfig);
export const auth =getAuth(app)
export const  db =getFirestore(app)