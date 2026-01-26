import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZgSIv3kiRdJJ2FBikm9ojXtD_Rrll2aU",
  authDomain: "english-vocabulary-50ce2.firebaseapp.com",
  projectId: "english-vocabulary-50ce2",
  storageBucket: "english-vocabulary-50ce2.firebasestorage.app",
  messagingSenderId: "1007426717891",
  appId: "1:1007426717891:web:ca5cbea3fd5ef70718ba76"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
