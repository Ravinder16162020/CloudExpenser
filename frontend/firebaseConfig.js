// firebaseConfig.js
// Firebase Web App Initialization and exports

// Import Firebase modules (if using a build system supporting ES modules)
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyBDMnPDpLdnpVhy9J5dMrRVejgXwIxso78",
  authDomain: "cloudproject-33c36.firebaseapp.com",
  projectId: "cloudproject-33c36",
  storageBucket: "cloudproject-33c36.appspot.com",
  messagingSenderId: "594313948902",
  appId: "1:594313948902:web:94137ddbb673bda9ed5527",
  measurementId: "G-1QJT7TEDXX"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
