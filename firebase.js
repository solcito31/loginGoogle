// firebase.js (ESM)
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";

// Tu configuración existente
const firebaseConfig = {
  apiKey: "AIzaSyDzlDgZpVZ9mxPsH2Jou_ULpmN48sR8vBE",
  authDomain: "login-c97a5.firebaseapp.com",
  projectId: "login-c97a5",
  storageBucket: "login-c97a5.firebasestorage.app",
  messagingSenderId: "605807176421",
  appId: "1:605807176421:web:f06c89a5f6cbc94b8c820c",
  measurementId: "G-WVF8DBFTEH"
};

// Inicializa app y auth una sola vez
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "es";

// Proveedor de Google
const provider = new GoogleAuthProvider();

// Exporta todo lo que usarás en otros archivos
export { app, auth, provider, signInWithPopup, signOut, onAuthStateChanged };
