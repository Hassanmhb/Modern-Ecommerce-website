    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
    import { getFirestore, collection, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.mjs'

    const firebaseConfig = {
        apiKey: "AIzaSyChDr6ZHdk4Nm5hUfegVK_Vpzqz93i0TS4",
        authDomain: "e-commerce-website-6c854.firebaseapp.com",
        projectId: "e-commerce-website-6c854",
        storageBucket: "e-commerce-website-6c854.firebasestorage.app",
        appId: "1:727552087570:web:65a63f6614a1f81dd0aacb"
    };

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    let activeP = null, q = 1;

    window.toggleNav = () => document.getElementById('menuList').classList.toggle('active');
    window.handleSignIn = () => showSuccess("Auth", "Sign In system is coming soon!");

    // Real-time Products from Firebase
    onSnapshot(collection(db, "products"), (snap) => {
        const grid = document.getElementById("productGrid");
        grid.innerHTML = "";
        snap.forEach((doc) => {
            const p = doc.data();
            grid.innerHTML += `
                <div class="card">
                    <img src="${p.image}" alt="${p.name}">
                    <h3 style="margin-top:15px; font-size:18px;">${p.name}</h3>
                    <p style="color:var(--accent); font-weight:700; margin: 10px 0;">$${p.price}</p>
                    <button class="order-btn" onclick="openOrder('${p.name}', ${p.price}, '${p.image}')">Order Now</button>
                </div>`;
        });
    });

    window.openOrder = (n, p, i) => { 
        activeP = {n, p, i}; q = 1; 
        document.getElementById('mName').innerText = n; 
        document.getElementById('mImg').src = i; 
        document.getElementById('mPrice').innerText = "$"+p; 
        document.getElementById('orderModal').style.display='flex'; 
        calc(); 
    };

    window.updateQty = (v) => { q += v; if(q<1) q=1; calc(); };

    function calc() { 
        let total = activeP.p * q;
        let discHtml = "";
        if(q >= 3) {
            total = total * 0.9;
            discHtml = `<span class="discount-badge">✨ 10% Special Discount Applied!</span>`;
        } else {
            discHtml = `<span style="color:#999; font-size:12px; display:block; margin-top:5px;">Buy ${3-q} more for 10% OFF</span>`;
        }
        document.getElementById('qtyVal').innerText = q; 
        document.getElementById('mTotal').innerText = "$" + total.toFixed(2); 
        document.getElementById('discountInfo').innerHTML = discHtml;
    }

    window.closeOrder = () => document.getElementById('orderModal').style.display='none';
    window.finishOrder = () => { closeOrder(); showSuccess("Order Placed!", "Thank you for shopping at MyStore."); };
    window.handleMsg = (e) => { e.preventDefault(); showSuccess("Message Sent!", "We will get back to you soon."); e.target.reset(); };
    function showSuccess(t, txt) { document.getElementById('sTitle').innerText = t; document.getElementById('sText').innerText = txt; document.getElementById('successModal').style.display='flex'; }
    window.closeAll = () => document.getElementById('successModal').style.display='none';

    // 1. Swiper Library Load karein (Aap index.html ke end mein script tag se bhi kar sakte hain)

// 2. Initialize Swiper

const swiper = new Swiper('.hero-slider', {
    loop: true,
    speed: 1000,
    autoplay: { delay: 4000 },
    effect: 'fade', // Isse slides smoothly change hongi
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});