import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Usamos las variables de entorno VITE_
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Obtener el objeto de autenticación
export const auth = getAuth(app);

// Aquí puedes añadir otros servicios si los necesitas (Firestore, etc.)
// export const db = getFirestore(app);