import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA-cSJ756TD2dQ3XSElGmcnQS2gM42JJLg",
  authDomain: "rick-and-morty-e1f21.firebaseapp.com",
  projectId: "rick-and-morty-e1f21",
  storageBucket: "rick-and-morty-e1f21.appspot.com",
  messagingSenderId: "595678944836",
  appId: "1:595678944836:web:726f24f51558b32ad4a611",
  measurementId: "G-B69ND9TBPE"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;