import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyChDr6ZHdk4Nm5hUfegVK_Vpzqz93i0TS4",
    authDomain: "e-commerce-website-6c854.firebaseapp.com",
    projectId: "e-commerce-website-6c854",
    storageBucket: "e-commerce-website-6c854.firebasestorage.app",
    messagingSenderId: "727552087570",
    appId: "1:727552087570:web:65a63f6614a1f81dd0aacb"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };