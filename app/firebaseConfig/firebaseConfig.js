import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyB3eMa9-guyW3jo3ye1ccZDi04sXMmcsr8",
  authDomain: "quiz-app-61e10.firebaseapp.com",
  projectId: "quiz-app-61e10",
  storageBucket: "quiz-app-61e10.firebasestorage.app",
  messagingSenderId: "1036489896197",
  appId: "1:1036489896197:web:c2705453ee0fa865f0476c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);