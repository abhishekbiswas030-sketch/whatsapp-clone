import { initializeApp } from 'firebase/app'
import {
getAuth,
GoogleAuthProvider,
signInWithPopup,
signOut,
onAuthStateChanged
} from 'firebase/auth'
import {
  getFirestore,
collection,
doc,
setDoc,
getDoc,
addDoc,
query,
orderBy,
onSnapshot,
serverTimestamp
} from 'firebase/firestore'
 const firebaseConfig = {
  apiKey: "AIzaSyD9mkZHx-XBUxEquCgXv_vQxSef7qHjM-Y",
  authDomain: "chatapp-e7973.firebaseapp.com",
  projectId: "chatapp-e7973",
  storageBucket: "chatapp-e7973.firebasestorage.app",
  messagingSenderId: "539736828530",
  appId: "1:539736828530:web:35087acc6307ab5dbcf0eb",
  measurementId: "G-KMPPYJ4BHN"
};
const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()
export const db = getFirestore(app)


// helper: create/update user doc after sign in
export async function createOrUpdateUser(user) {
if (!user) return
const uRef = doc(db, 'users', user.uid)
const snap = await getDoc(uRef)
const data = {
uid: user.uid,
name: user.displayName || user.email,
email: user.email || null,
photoURL: user.photoURL || null,
lastSeen: serverTimestamp()
}
await setDoc(uRef, data, { merge: true })
}


export {
signInWithPopup,
signOut,
onAuthStateChanged,
collection,
doc,
setDoc,
addDoc,
query,
orderBy,
onSnapshot,
serverTimestamp,
getDoc
}