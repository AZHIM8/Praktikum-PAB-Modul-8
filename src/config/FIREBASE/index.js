import firebase from "firebase/compat/app";
import "firebase/compat/auth";
import "firebase/compat/firestore";
import "firebase/compat/database";

firebase.initializeApp({
  apiKey: "AIzaSyCSKJdjk1YzLQHSZEzYyMnqspV3gbOWZjM",
  authDomain: "noteapp-e9c80.firebaseapp.com",
  databaseURL: "https://noteapp-e9c80-default-rtdb.firebaseio.com",
  projectId: "noteapp-e9c80",
  storageBucket: "noteapp-e9c80.firebasestorage.app",
  messagingSenderId: "331981973250",
  appId: "1:331981973250:web:6092efab787f5a8e94041b",
});

const FIREBASE = firebase;

export default FIREBASE;
