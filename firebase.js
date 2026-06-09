import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// SUA CONFIGURAÇÃO (copiada do Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyC_5oGLIWo2BmPcfHB0nMj9EOyMJJIVJe0",
  authDomain: "runplus-71cc3.firebaseapp.com",
  projectId: "runplus-71cc3",
  storageBucket: "runplus-71cc3.firebasestorage.app",
  messagingSenderId: "622173602063",
  appId: "1:622173602063:web:729bdc79c49819c5c17e7a"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Serviços principais
export const auth = getAuth(app);
export const db = getFirestore(app);