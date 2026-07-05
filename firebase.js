// ===============================
// FIREBASE CONFIG
// ===============================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
    getStorage,
    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";


// ===============================
// CONFIG
// ===============================

const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "piza-bcfe5.firebaseapp.com",
    projectId: "piza-bcfe5",
    storageBucket: "piza-bcfe5.appspot.com",
    messagingSenderId: "177285129702",
    appId: "1:177285129702:web:b09f54677038a4bb3b2227"
};


// ===============================
// INIT
// ===============================

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);


// ===============================
// EXPORTS
// ===============================

export {
    db,
    storage,
    auth,

    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    onSnapshot,

    ref,
    uploadBytes,
    getDownloadURL,
    deleteObject,

    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
};