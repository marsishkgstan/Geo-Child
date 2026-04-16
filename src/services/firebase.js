import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyD6VlFEPN2ntyS6I9xnBNJDs46G3y30pYw",
  authDomain: "geochild-b00ae.firebaseapp.com",
  projectId: "geochild-b00ae",
  storageBucket: "geochild-b00ae.firebasestorage.app",
  messagingSenderId: "590629644693",
  appId: "1:590629644693:web:69b949133b7afa5e9aee9c"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)