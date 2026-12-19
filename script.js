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

    if (countE1) countE1.textcontent = total;
    if (countE12) countE12.textcontent = total;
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

document.querySelectorAll(".mini-good, .holiday-cta").forEach(function(link) {
    link.addEventListener("click", function() {
        localStorage.setItem("selectedCategory", "Holiday");
    });
});

const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

function renderHomeList(list, titleText) {
    const productList = document.getElementById("product-list");
    if (!productList) return;

    const sectionTitle = document.querySelector("#products .section-title");
    if (sectionTitle && titleText) sectionTitle.textContent = titleText;

    productList.innerHTML = "";

    if (list.length === 0) {
        productList.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#777;padding:20px;">No products found.</p>';
        return;
    }

    list.forEach(function(product) {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = 
            <div class="product-image">
                <img src="${product.image || ''}" alt="${product.name}" loading="lazy">
            </div>
            <h3>${product.name}</h3>
            <p class="product-category">${product.category || ''}</p>
            <p class="product-price">${product.price} ETB</p>
            <button class="add-button">🛒 Add to Cart</button>
        ;

        const img = card.querySelector("img");
        img.addEventListener("error", function() {
            this.style.display = "none";
            this.parentElement.textContent = "Image not available";
        });

        const btn = card.querySelector(".add-button");
        btn.addEventListener("click", function() {
            let cartItems = [];
            try { cartItems = JSON.parse(localStorage.getItem("freshCart")) || []; } catch (e) {}
            const existing = cartItems.find(function(item) { return item.name === product.name; });
            if (existing) {
                existing.quantity = (Number(existing.quantity) || 1) + 1;
            } else {
                cartItems.push({
                    name: product.name,
                    price: product.price,
                    category: product.category,
                    image: product.image,
                    quantity: 1
                });
            }
            try { localStorage.setItem("freshCart", JSON.stringify(cartItems)); } catch (e) {}
            updateCartCount();

            btn.textContent = "✓ Added!";
            btn.style.background = "#b51f32";
            setTimeout(function() {
                btn.textContent = "🛒 Add to Cart";
                btn.style.background = "";
            }, 1200);
        });

        productList.appendChild(card);
    });
}

function goToSearch() {
    const value = searchInput ? searchInput.value.trim() : "";
    if (!value) {
       window.location.href = "product.html";
        return;
    }
    window.location.href = "product.html?
        search=" + encodeURIComponent(value);
}

    const allHome = getHomeProducts();
    const lower = value.toLowerCase();
    const matches = allHome.filter(function(p) {
        return (p.name  "").toLowerCase().includes(lower) 
               (p.category || "").toLowerCase().includes(lower);
    });

    if (matches.length > 0) {
        renderHomeList(matches, Search Results for "${value}");
        const productsSection = document.getElementById("products");
        if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
        try { localStorage.setItem("searchProduct", value); } catch (e) {}
    } else {
        try { localStorage.setItem("searchProduct", value); } catch (e) {}
        window.location.href = "product.html?search=" + encodeURIComponent(value);
    }
}

if (searchBtn) searchBtn.addEventListener("click", goToSearch);
if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            goToSearch();
        }
    });
}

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
    {name:"Face Wash", price:250, category:"Skincare", image:"img/face-wash.svg"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/moisturizer.svg"},
    {name:"Sunscreen", price:450, category:"Skincare", image:"img/sunscreen.svg"},
    {name:"Body Lotion", price:280, category:"Skincare", image:"img/body-lotion.svg"},
    {name:"Lip Balm", price:120, category:"Skincare", image:"img/lip-balm.svg"},
    {name:"Vitamin C Cream", price:380, category:"Skincare", image:"img/vitamin-c-cream.svg"},
    {name:"Night Cream", price:420, category:"Skincare", image:"img/night-cream.svg"},
];

function getHomeProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem("freshGulitProducts"));
        if (Array.isArray(saved) && saved.length > 0) {
            const refreshed = saved.map(function(item) {
                const freshItem = defaultHomeProducts.find(function(product) {
                    return product.name === item.name;
                });
                return freshItem ? Object.assign({}, item, { image: freshItem.image }) : item;
            });
            return refreshed;
        }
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


function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("freshCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("freshCart", JSON.stringify(cart));
    updateCartCount();
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    setTimeout(function() { toast.style.display = "none"; }, 1800);
}

function renderCart() {
    const container = document.getElementById("cart-items");
    if (!container) return;

    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = '<p style="padding:20px;text-align:center;color:#777;">Your cart is empty.</p>';
        const total = document.getElementById("total");
        if (total) total.textContent = "0";
        return;
    }

    let grandTotal = 0;
    cart.forEach(function(item, index) {
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;
        const subtotal = quantity * price;
        grandTotal += subtotal;

        const row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border-bottom:1px solid #eee;";
        row.innerHTML = `
            <div><strong>${item.name}</strong><br><small>${price} ETB each</small></div>
            <div style="display:flex;align-items:center;gap:8px">
                <button type="button" data-action="decrease" data-index="${index}" style="width:32px;height:32px">−</button>
                <strong>${quantity}</strong>
                <button type="button" data-action="increase" data-index="${index}" style="width:32px;height:32px">+</button>
                <strong style="min-width:90px;text-align:right">${subtotal} ETB</strong>
                <button type="button" data-action="remove" data-index="${index}" style="border:none;background:#b51f32;color:white;padding:7px 9px;border-radius:5px">Remove</button>
            </div>`;
        container.appendChild(row);
    });

    const promoInput = document.getElementById("promo-input");
    const discounted = promoInput && promoInput.value.trim().toUpperCase() === "FRESH10" ? grandTotal * 0.9 : grandTotal;
    document.getElementById("total").textContent = discounted.toFixed(2);
}

document.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;

    const cart = getCart();
    const index = Number(button.dataset.index);
    if (!cart[index]) return;

    if (button.dataset.action === "increase") cart[index].quantity = (Number(cart[index].quantity) || 1) + 1;
    if (button.dataset.action === "decrease") {
        cart[index].quantity = (Number(cart[index].quantity) || 1) - 1;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
    }
    if (button.dataset.action === "remove") cart.splice(index, 1);

    saveCart(cart);
    renderCart();
});

function applyPromo() {
    const input = document.getElementById("promo-input");
    if (!input) return;

    if (input.value.trim().toUpperCase() === "FRESH10") {
        showToast("FRESH10 applied: 10% off!");
    } else {
        showToast("Invalid promo code.");
    }
    renderCart();
}

renderCart();

function renderCheckout() {
    const container = document.getElementById("checkout-items");
    const totalElement = document.getElementById("checkout-total");
    if (!container || !totalElement) return;

    const cart = getCart();
    container.innerHTML = "";
    let total = 0;

    cart.forEach(function(item) {
        const quantity = Number(item.quantity) || 1;
        const price = Number(item.price) || 0;
        total += quantity * price;
        const row = document.createElement("p");
        row.textContent = `${item.name} × ${quantity} — ${quantity * price} ETB`;
        container.appendChild(row);
    });

    totalElement.textContent = total.toFixed(2);
}

renderCheckout();

const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const order = {
            id: Date.now(),
            customer: {
                name: document.getElementById("name").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                address: document.getElementById("address").value.trim()
            },
            items: cart,
            status: "Pending",
            date: new Date().toISOString()
        };

        let orders = [];
        try { orders = JSON.parse(localStorage.getItem("freshGulitOrders")) || []; } catch (error) {}
        if (!Array.isArray(orders)) orders = [];
        orders.push(order);
        localStorage.setItem("freshGulitOrders", JSON.stringify(orders));
        localStorage.removeItem("freshCart");
        window.location.href = "success.html";
    });
}


const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("login-msg");
        localStorage.setItem("freshGulitCustomer", JSON.stringify({ email: email, loggedIn: true }));
        if (message) message.style.display = "block";
        setTimeout(function() { window.location.href = "../index.html"; }, 800);
    });
}
