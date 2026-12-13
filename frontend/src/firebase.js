// Firebase connection shared by the whole app.
//
// This web config is not a secret: Firebase sends it to every visitor's
// browser anyway. Data is protected by Firestore security rules, not by
// hiding these values. Keeping it in the code means nobody needs a .env file.
import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyB0TiFje_FMMPdseauYkK8ndlEzU-cm86o',
  authDomain: 'safezone-38a42.firebaseapp.com',
  projectId: 'safezone-38a42',
  storageBucket: 'safezone-38a42.firebasestorage.app',
  messagingSenderId: '8802498806',
  appId: '1:8802498806:web:e11847f4755d81938994d7',
}

const app = initializeApp(firebaseConfig)

// Use these in features:
//   import { auth, db } from './firebase.js'
export const auth = getAuth(app)
export const db = getFirestore(app)
