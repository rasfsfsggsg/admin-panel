// firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBGGWvYYyZed7vIlXZlKJJk_iAMRtQe-LM",
  authDomain: "battle-lobby.firebaseapp.com",
  projectId: "battle-lobby",
  storageBucket: "battle-lobby.firebasestorage.app",
  messagingSenderId: "432246273736",
  appId: "1:432246273736:web:634a6b61513a37cb2917fd",
  measurementId: "G-WSHJ2BDN28"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
