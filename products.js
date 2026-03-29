import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, onSnapshot, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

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

let editId = null;
let deleteTargetId = null;

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const searchWrapper = document.getElementById("searchWrapper");
const noProductMsg = document.getElementById("noProductMsg");

// Modal Functions
window.openModal = () => document.getElementById('productModal').style.display = 'flex';
window.closeModal = () => { document.getElementById('productModal').style.display = 'none'; resetForm(); };
window.closeDeleteModal = () => document.getElementById('deleteModal').style.display = 'none';
window.closeAlertModal = () => document.getElementById('alertModal').style.display = 'none';
window.closeLogoutModal = () => document.getElementById('logoutModal').style.display = 'none';

// Real-time Fetch
onSnapshot(collection(db, "products"), (snapshot) => {
    grid.innerHTML = "";
    snapshot.forEach((docSnap) => {
        const p = docSnap.data();
        const id = docSnap.id;
        grid.innerHTML += `
            <div class="card">
                <img src="${p.image}" alt="product">
                <div class="card-body">
                    <span class="category-badge">${p.category || 'General'}</span>
                    <h3 style="margin-top:8px; color:#0f0817;">${p.name}</h3>
                    <p style="margin-bottom:10px;">${p.description || ''}</p>
                    <div style="font-weight:800; color:#ff5e92; font-size:1.2rem;">$${p.discount} <span style="text-decoration:line-through; color:#ccc; font-size:0.85rem; margin-left:5px;">$${p.price}</span></div>
                </div>
                <div style="display:flex; gap:10px; padding:0 20px 20px;">
                    <button style="flex:1; padding:10px; border:none; border-radius:10px; background:#f0fdf4; color:#166534; font-weight:600; cursor:pointer;" onclick="editProduct('${id}','${p.name}','${p.price}','${p.discount}','${p.description}','${p.category}')">Edit</button>
                    <button style="flex:1; padding:10px; border:none; border-radius:10px; background:#fef2f2; color:#991b1b; font-weight:600; cursor:pointer;" onclick="deleteProduct('${id}')">Delete</button>
                </div>
            </div>`;
    });
});

// Search Logic
searchInput.oninput = (e) => {
    const val = e.target.value.trim().toLowerCase();
    const cards = document.querySelectorAll('.card');
    let found = false;

    if (val === "") {
        searchWrapper.classList.remove('error-shake');
        cards.forEach(c => c.style.display = "flex");
        noProductMsg.style.display = "none";
        return;
    }

    cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(val)) { card.style.display = "flex"; found = true; }
        else { card.style.display = "none"; }
    });

    if (!found) { searchWrapper.classList.add('error-shake'); noProductMsg.style.display = "block"; }
    else { searchWrapper.classList.remove('error-shake'); noProductMsg.style.display = "none"; }
};

// Save Product Logic (With Image Check)
document.getElementById('uploadBtn').onclick = async () => {
    const file = document.getElementById('pImage').files[0];
    const onlineUrl = document.getElementById('pImageUrl').value.trim();
    const name = document.getElementById('pName').value;
    const category = document.getElementById('pCategory').value;
    const price = document.getElementById('pPrice').value;
    const disc = document.getElementById('pDiscount').value;
    const desc = document.getElementById('pDesc').value;

    // --- Image Check Condition ---
    if (!file && !onlineUrl) {
        document.getElementById('alertModal').style.display = 'flex';
        return; 
    }

    if(!name || !price || !category) return alert("Please fill Name, Price and Category.");

    const saveData = async (img) => {
        const data = { name, category, price, discount: disc || price, description: desc, image: img };
        try {
            if(editId) { await updateDoc(doc(db, "products", editId), data); editId = null; }
            else { await addDoc(collection(db, "products"), data); }
            window.closeModal();
        } catch(e) { alert("Error: " + e.message); }
    };

    if(file) {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => saveData(reader.result);
    } else {
        saveData(onlineUrl); 
    }
};

// Modern Delete Logic
window.deleteProduct = (id) => {
    deleteTargetId = id;
    document.getElementById('deleteModal').style.display = 'flex';
};

document.getElementById('confirmDeleteBtn').onclick = async () => {
    if (deleteTargetId) {
        await deleteDoc(doc(db, "products", deleteTargetId));
        deleteTargetId = null;
        window.closeDeleteModal();
    }
};

// Edit Function
window.editProduct = (id, name, price, disc, desc, cat) => {
    editId = id;
    document.getElementById('pName').value = name;
    document.getElementById('pPrice').value = price;
    document.getElementById('pDiscount').value = disc;
    document.getElementById('pDesc').value = desc;
    document.getElementById('pCategory').value = cat || "";
    window.openModal();
};

function resetForm() {
    editId = null;
    document.getElementById('pName').value = "";
    document.getElementById('pPrice').value = "";
    document.getElementById('pDiscount').value = "";
    document.getElementById('pDesc').value = "";
    document.getElementById('pCategory').value = "";
    document.getElementById('pImage').value = "";
    document.getElementById('pImageUrl').value = "";
}

// Logout Logic
document.getElementById('logoutBtn').onclick = () => {
    document.getElementById('logoutModal').style.display = 'flex';
};

document.getElementById('confirmLogout').onclick = () => {
    signOut(auth)
        .then(() => { window.location.href = "index.html"; })
        .catch((err) => { alert("Logout failed!"); });
};