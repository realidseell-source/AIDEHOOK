// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAatiW7tPi-NNeka3Db6_ZTW8JP0qS5jwY",
  authDomain: "eshmitfirebase.firebaseapp.com",
  databaseURL: "https://eshmitfirebase-default-rtdb.firebaseio.com",
  projectId: "eshmitfirebase",
  storageBucket: "eshmitfirebase.firebasestorage.app",
  messagingSenderId: "1068744563372",
  appId: "1:1068744563372:web:77d3fbfeea23025ae19d09",
  measurementId: "G-TV9L9JP767"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };