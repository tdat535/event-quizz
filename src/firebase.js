import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC2i56KTwYsfNStBKfy0mCzgp9nSQz4y_c",
  authDomain: "ai-event-game.firebaseapp.com",
  projectId: "ai-event-game",
  storageBucket: "ai-event-game.firebasestorage.app",
  messagingSenderId: "244812837803",
  appId: "1:244812837803:web:1fab27be1aed40b19118ee",
  measurementId: "G-JF0GHYJZHG"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);