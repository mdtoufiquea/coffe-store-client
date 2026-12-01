// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC4B9bFzfzHH_CpW1vLjbolbDBMMrUiXno",
  authDomain: "coffee-store-app-72d3a.firebaseapp.com",
  projectId: "coffee-store-app-72d3a",
  storageBucket: "coffee-store-app-72d3a.firebasestorage.app",
  messagingSenderId: "954725483017",
  appId: "1:954725483017:web:44aebab79fda947b6daed8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);