import { auth } from "./indexfirebase.js"
import { 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    GoogleAuthProvider, 
    signInWithPopup, 
    updateProfile 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const msg = document.getElementById("msg");
const loader = document.getElementById("loader-wrapper");

// Helper Functions
const showLoader = () => { loader.style.display = "flex"; msg.innerText = ""; };
const hideLoader = () => { loader.style.display = "none"; };

// --- Error Shake Logic ---
const triggerShake = (element) => {
    element.classList.add("error-shake");
    setTimeout(() => element.classList.remove("error-shake"), 500);
};

// --- Google Login Setup ---
const provider = new GoogleAuthProvider();

const handleGoogleLogin = () => {
    showLoader();
    signInWithPopup(auth, provider)
    .then(() => window.location.href = "products.html")
    .catch((error) => {
        hideLoader();
        msg.innerText = "Google Sign-In Failed!";
        console.error(error);
    });
};

document.getElementById("google-btn-signup").addEventListener("click", handleGoogleLogin);
document.getElementById("google-btn-login").addEventListener("click", handleGoogleLogin);

// --- Sign Up Handler ---
document.getElementById("signup-btn").addEventListener("click", () => {
    const email = document.getElementById("signup-email");
    const pass = document.getElementById("signup-password");
    const user = document.getElementById("signup-username");

    if(!email.value || !pass.value || !user.value) {
        if(!email.value) triggerShake(email);
        if(!pass.value) triggerShake(pass);
        if(!user.value) triggerShake(user);
        return;
    }

    showLoader();
    createUserWithEmailAndPassword(auth, email.value, pass.value)
    .then(async (userCredential) => {
        await updateProfile(userCredential.user, { displayName: user.value });
        window.location.href = "products.html";
    })
    .catch((err) => { hideLoader(); msg.innerText = err.message; });
});

// --- Sign In Handler ---
document.getElementById("login-btn").addEventListener("click", () => {
    const email = document.getElementById("login-email");
    const pass = document.getElementById("login-password");

    if(!email.value || !pass.value) {
        if(!email.value) triggerShake(email);
        if(!pass.value) triggerShake(pass);
        return;
    }

    showLoader();
    signInWithEmailAndPassword(auth, email.value, pass.value)
    .then(() => window.location.href = "products.html")
    .catch(() => { hideLoader(); msg.innerText = "Invalid Login Details!"; });
});