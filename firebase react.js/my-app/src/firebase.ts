
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyArGosPp15_BbrSaf1ZZIAOl_Q8-Vjy5Ko",
  authDomain: "react-realtimedatabase-b7d80.firebaseapp.com",
  databaseURL:
    "https://react-realtimedatabase-b7d80-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "react-realtimedatabase-b7d80",
  storageBucket: "react-realtimedatabase-b7d80.firebasestorage.app",
  messagingSenderId: "552721381889",
  appId: "1:552721381889:web:71e93b462487c6cb265e00",
  measurementId: "G-LTGT9Z5CRQ",
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(
  app,
  "https://react-realtimedatabase-b7d80-default-rtdb.asia-southeast1.firebasedatabase.app"
);
