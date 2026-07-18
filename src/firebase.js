// Import the functions from the SDKs
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";

// web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDAF8ABJc_I2bbux6DZdAUoxBJkbVeSWR8",
  authDomain: "food-app-143c7.firebaseapp.com",
  projectId: "food-app-143c7",
  storageBucket: "food-app-143c7.firebasestorage.app",
  messagingSenderId: "548768680762",
  appId: "1:548768680762:web:797f9e976e2297e3afde03",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exporting 'auth' so other files can import it
export const auth = getAuth(app);
