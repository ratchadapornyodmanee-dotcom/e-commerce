// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// โค้ดของคุณที่คุณเพิ่งก๊อปปี้มา
const firebaseConfig = {
  apiKey: "AIzaSyC9zaM3zvtMUUrbLN26JwGRK6Bc9NkFb5E",
  authDomain: "my-react-shop-bacf3.firebaseapp.com",
  projectId: "my-react-shop-bacf3",
  storageBucket: "my-react-shop-bacf3.firebasestorage.app",
  messagingSenderId: "185897627122",
};

// คำสั่งเชื่อมต่อระบบต่างๆ
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);