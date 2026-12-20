import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth"


const firebaseConfig = {
  apiKey: "AIzaSyDEkThPYhN515rOJhZ0YEUBq8aMOxpldH0",
  authDomain: "my-portfolio-46aae.firebaseapp.com",
  projectId: "my-portfolio-46aae",
  storageBucket: "my-portfolio-46aae.firebasestorage.app",
  messagingSenderId: "190450512402",
  appId: "1:190450512402:web:a1bc009cf7c243b81e5ecb",
  measurementId: "G-KYVDX7BY7J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)

