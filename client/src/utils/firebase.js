



import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";


const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewforge-574f8.firebaseapp.com",
  projectId: "interviewforge-574f8",
  storageBucket: "interviewforge-574f8.firebasestorage.app",
  messagingSenderId: "394108939677",
  appId: "1:394108939677:web:946afe3d11f63b26d89374"
};


const app = initializeApp(firebaseConfig);

const auth  = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth,provider}
