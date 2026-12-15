"use strict";
function copyPromo() {
    if (navigator.clipboard) {
        navigator.clipboard.writeText("FRESH10");
    }
    const btn = document.getElementById("copyBtn");
    if (!btn) return;

    btn.innerText = "✓ Copied!";
    btn.style.background = "#176b45";

    setTimeout(function() {
        btn.innerText = "Copy Code";
        btn.style.background = "#b51f32";
    }, 2000);
}

function updateCountdown() {
    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");
    if (!daysEl) return;

    const now = new Date();
    let year = now.getFullYear();
    let christmas = new Date(year, 11, 25, 0, 0, 0);
    if (now > christmas) christmas = new Date(year + 1, 11, 25, 0, 0, 0);

    const diff = christmas - now;
    daysEl.textContent = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0");
    hoursEl.textContent = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0");
    minutesEl.textContent = String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0");
    secondsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Cart Count
function updateCartCount() {
    const countEl = document.getElementById("count");
    if (!countEl) return;

    let cartItems = [];
    try {
        cartItems = JSON.parse(localStorage.getItem("freshCart")) || [];
    } catch (e) {
        cartItems = [];
    }

    const total = cartItems.reduce(function(sum, item) {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    countEl.textContent = total;
}

updateCartCount();

document.querySelectorAll(".category-card").forEach(function(card) {
    card.addEventListener("click", function() {
        const category = card.dataset.category;
        if (category) {
            localStorage.setItem("selectedCategory", category);
        }
    });
});

const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

function goToSearch() {
    const value = searchInput ? searchInput.value.trim() : "";
    if (value) {
        localStorage.setItem("searchProduct", value);
        window.location.href = "product.html";
    }
}

if (searchBtn) searchBtn.addEventListener("click", goToSearch);
if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") goToSearch();
    });
}

// Featured Products on Home Page (from Admin storage, or default)
const defaultHomeProducts = [
    {name:"Banana", price:80, category:"Produce", image:"img/banana..jpeg"},
    {name:"Avocado", price:60, category:"Produce", image:"img/Avocado.jpeg"},
    {name:"Orange", price:120, category:"Produce", image:"img/orange.jpeg"},
    {name:"Tomato", price:70, category:"Produce", image:"img/tomato.jpeg"},
    {name:"Carrot", price:65, category:"Produce", image:"img/carrot.jpeg"},
    {name:"Potato", price:55, category:"Produce", image:"img/potato.jpeg"},
    {name:"Apple", price:180, category:"Produce", image:"img/apple.jpeg"},
    {name:"Fresh Milk", price:100, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Yogurt", price:90, category:"Dairy", image:"img/yogurt.jpeg"},
    {name:"Cheese", price:250, category:"Dairy", image:"img/cheese.jpeg"},
    {name:"White Bread", price:30, category:"Bakery", image:"img/white-bread.jpeg"},
    {name:"Croissant", price:80, category:"Bakery", image:"img/croissant.jpeg"},
    {name:"Rice", price:180, category:"Pantry", image:"img/rice.jpeg"},
    {name:"Pasta", price:120, category:"Pantry", image:"img/pasta.jpeg"},
    {name:"bottled water", price:25, category:"Drinks", image:"img/bottled water.jpeg"},
    {name:"orange juice", price:100, category:"Drinks", image:"img/orange juice.jpeg"},
    {name:"chips", price:50, category:"Snacks", image:"img/chips.jpeg"},
    {name:"popcorn", price:60, category:"Snacks", image:"img/popcorn.jpeg"},
    {name:"Face Wash", price:250, category:"Skincare", image:"img/face-wash.jpeg"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/moisturizer.jpeg"}
];

function getHomeProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem("freshGulitProducts"));
        if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch (e) {}
    return defaultHomeProducts;
}

function displayHomeProducts() {
    const productList = document.getElementById("product-list");
    if (!productList) return;

    const list = getHomeProducts();
    productList.innerHTML = "";

    list.slice(0, 8).forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";
        card.style.cssText = "background:white; border:1px solid #eee; border-radius:10px; padding:12px; text-align:center; box-shadow:0 2px 8px #0000000c;";

        card.innerHTML = `
            <div style="width:100%; height:150px; overflow:hidden; border-radius:8px; margin-bottom:10px; background:#f2f2f2; display:flex; align-items:center; justify-content:center;">
                <img src="${product.image || ''}" alt="${product.name}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <h3 style="font-size:16px; color:#176b45; margin-bottom:5px;">${product.name}</h3>
            <p style="font-size:12px; color:#777; margin-bottom:6px;">${product.category || ''}</p>
            <p style="font-size:15px; font-weight:bold; color:#b51f32; margin-bottom:10px;">${product.price} ETB</p>
            <button class="add-button" style="background:#176b45; color:white; border:none; padding:9px 12px; border-radius:6px; cursor:pointer; font-weight:bold; width:100%;">
                🛒 Add to Cart
            </button>
        `;

        const img = card.querySelector("img");
        img.addEventListener("error", function() {
            this.style.display = "none";
            this.parentElement.textContent = "Image not available";
        });

        const btn = card.querySelector(".add-button");
        btn.addEventListener("click", function() {
            let cartItems = [];
            try {
                cartItems = JSON.parse(localStorage.getItem("freshCart")) || [];
            } catch (e) {
                cartItems = [];
            }
            const existing = cartItems.find(item => item.name === product.name);
            if (existing) {
                existing.quantity = (Number(existing.quantity) || 1) + 1;
            } else {
                cartItems.push({
                    name: product.name,
                    price: product.price,
                    category: product.category,
                    quantity: 1
                });
            }
            localStorage.setItem("freshCart", JSON.stringify(cartItems));
            updateCartCount();

            this.textContent = "✓ Added!";
            this.style.background = "#b51f32";
            setTimeout(() => {
                this.textContent = "🛒 Add to Cart";
                this.style.background = "#176b45";
            }, 1200);
        });

        productList.appendChild(card);
    });
}

displayHomeProducts();
