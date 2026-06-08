import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  set,
  onValue
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyCqwTHNnEtDbajV5rFcnQbOpym2a06_WFY",
  authDomain: "garsen-school-system.firebaseapp.com",
  projectId: "garsen-school-system",
  databaseURL: "https://garsen-school-system-default-rtdb.firebaseio.com",
  storageBucket: "garsen-school-system.firebasestorage.app",
  messagingSenderId: "437261338824",
  appId: "1:437261338824:web:1f363ee1fbd67b5b063dfd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app);

const dbRef = (path) => ref(db, path);
const dbGet = (path) => get(dbRef(path));
const dbSet = (path, value) => set(dbRef(path), value);
const dbOn = (path, callback) => onValue(dbRef(path), callback);

window.firebaseApp = app;
window.firebaseConfig = firebaseConfig;
window.firebaseAuth = auth;
window.firebaseDb = { dbGet, dbSet, dbOn };

export {
  app,
  auth,
  db,
  firebaseConfig,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  dbGet,
  dbSet,
  dbOn
};
