
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAGsUrd4vSK1yqnDcXl8al1xHrKe609w_I",
  authDomain: "learn-english-app-ia.firebaseapp.com",
  projectId: "learn-english-app-ia",
  storageBucket: "learn-english-app-ia.firebasestorage.app",
  messagingSenderId: "219511305125",
  appId: "1:219511305125:web:f4c4d81113a7dacebeee4c"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

console.log("Firebase est initialisé :", !!auth, !!db);
