 // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDiS20O66dOHwUIPq2WNoLHGKXtPwDPY9k",
  authDomain: "newfire-f7cd6.firebaseapp.com",
  projectId: "newfire-f7cd6",
  storageBucket: "newfire-f7cd6.firebasestorage.app",
  messagingSenderId: "456922031273",
  appId: "1:456922031273:web:6cb3c448b76a999b45b5b8",
  measurementId: "G-Q2R5B5LVD9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default firebaseConfig