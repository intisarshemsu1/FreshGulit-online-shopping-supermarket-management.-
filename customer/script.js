// --- 1. SETUP ---
let cartItems = JSON.parse(localStorage.getItem("freshCart")) || [];
let wishlistItems = JSON.parse(localStorage.getItem("freshWishlist")) || [];
let recentlyViewed = JSON.parse(localStorage.getItem("recentlyViewed")) || [];
let discountApplied = false;

const addToCartButtons = document.querySelectorAll(".add-button");
const cartCountSpan = document.getElementById("count");
const cartItemsDiv = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");
const allProducts = document.querySelectorAll(".product-card");

// --- 2. TOAST NOTIFICATION FUNCTION ---
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.innerText = message;
    toast.style.display = "block";
    setTimeout(() => { toast.style.display = "none"; }, 3000);
}

// --- 3. ADD TO CART (With Quantity Logic) ---
addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.getAttribute("data-name");
        const price = parseInt(button.getAttribute("data-price"));
        
        const existingItem = cartItems.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cartItems.push({ name: name, price: price, quantity: 1 });
        }
        
        updateCart();
        showToast(name + " added to cart!");
    });
});

// --- 4. UPDATE CART (With +/- Buttons) ---
function updateCart() {
    localStorage.setItem("freshCart", JSON.stringify(cartItems));
    
    let totalItemCount = 0;
    cartItems.forEach(item => totalItemCount += (item.quantity || 1));
    if (cartCountSpan) cartCountSpan.innerText = totalItemCount;

    if (!cartItemsDiv) return;

    cartItemsDiv.innerHTML = "";
    let totalPrice = 0;

    cartItems.forEach((item, index) => {
        let qty = item.quantity || 1;
        totalPrice += (item.price * qty);
        
        const div = document.createElement("div");
        div.style.cssText = "border-bottom: 1px solid #ddd; padding: 10px 0; display: flex; justify-content: space-between; align-items: center;";
        div.innerHTML = `
            <div style="flex: 1;">
                <strong>${item.name}</strong><br>
                <span style="font-size: 14px; color: #555;">${item.price} ETB x ${qty}</span>
            </div>
            <div style="display: flex; gap: 5px; align-items: center;">
                <button onclick="changeQty(${index}, -1)" style="padding: 5px 10px; cursor: pointer; border-radius: 3px; border: 1px solid #ccc; background: white;">-</button>
                <span>${qty}</span>
                <button onclick="changeQty(${index}, 1)" style="padding: 5px 10px; cursor: pointer; border-radius: 3px; border: 1px solid #ccc; background: white;">+</button>
                <button onclick="removeFromCart(${index})" style="background: red; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin-left: 10px;">X</button>
            </div>
        `;
        cartItemsDiv.appendChild(div);
    });

    if (discountApplied) totalPrice = totalPrice * 0.90;

    if (totalSpan) totalSpan.innerText = totalPrice;
    if (cartItems.length === 0) cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
}

function changeQty(index, amount) {
    if (!cartItems[index].quantity) cartItems[index].quantity = 1;
    cartItems[index].quantity += amount;
    if (cartItems[index].quantity <= 0) cartItems.splice(index, 1);
    updateCart();
}

function removeFromCart(index) {
    cartItems.splice(index, 1);
    updateCart();
}

function applyPromo() {
    const code = document.getElementById("promo-input").value;
    if (code === "FRESH10") {
        discountApplied = true;
        showToast("Promo applied! 10% off.");
        updateCart();
    } else {
        showToast("Invalid Promo Code");
    }
}

// --- 5. SEARCH, SORT, FILTER ---
const categoryButtons = document.querySelectorAll(".category");
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const cat = button.getAttribute("data-category");
        allProducts.forEach(prod => {
            prod.style.display = (cat === "All" || prod.getAttribute("data-category") === cat) ? "block" : "none";
        });
    });
});

const sortDropdown = document.getElementById("sort-price");
if (sortDropdown) {
    sortDropdown.addEventListener("change", (e) => {
        const val = e.target.value;
        const productArray = Array.from(allProducts);
        const container = document.getElementById("product-list");
        productArray.sort((a, b) => {
            const priceA = parseInt(a.querySelector(".price").innerText);
            const priceB = parseInt(b.querySelector(".price").innerText);
            if (val === "low") return priceA - priceB;
            if (val === "high") return priceB - priceA;
            return 0;
        });
        container.innerHTML = "";
        productArray.forEach(prod => container.appendChild(prod));
    });
}

const searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("keyup", (e) => {
        const term = e.target.value.toLowerCase();
        allProducts.forEach(prod => {
            const name = prod.querySelector("h3").innerText.toLowerCase();
            prod.style.display = name.includes(term) ? "block" : "none";
        });
    });
}

// --- 6. RECENTLY VIEWED & MODAL ---
function showDetails(name, price, image) {
    const modal = document.getElementById("product-modal");
    if (!modal) return;

    document.getElementById("modal-title").innerText = name;
    document.getElementById("modal-price").innerText = price + " ETB";
    document.getElementById("modal-img").innerText = image;
    modal.style.display = "flex";

    recentlyViewed = recentlyViewed.filter(item => item.name !== name);
    recentlyViewed.unshift({ name, price, image });
    if (recentlyViewed.length > 4) recentlyViewed.pop();
    localStorage.setItem("recentlyViewed", JSON.stringify(recentlyViewed));
    renderRecentlyViewed();
}

function closeDetails() {
    const modal = document.getElementById("product-modal");
    if (modal) modal.style.display = "none";
}

function renderRecentlyViewed() {
    const recentSection = document.getElementById("recently-viewed-section");
    const recentList = document.getElementById("recent-list");
    if (!recentSection || !recentList) return;

    if (recentlyViewed.length > 0) {
        recentSection.style.display = "block";
        recentList.innerHTML = "";
        recentlyViewed.forEach(item => {
            recentList.innerHTML += `
                <article class="product-card">
                    <div class="product-image">${item.image}</div>
                    <h3>${item.name}</h3>
                    <div class="product-bottom">
                        <span class="price">${item.price} ETB</span>
                    </div>
                </article>
            `;
        });
    }
}

// --- 7. WISHLIST ---
function addToWishlist(name, price, image) {
    const exists = wishlistItems.find(item => item.name === name);
    if (!exists) {
        wishlistItems.push({ name, price, image });
        localStorage.setItem("freshWishlist", JSON.stringify(wishlistItems));
        showToast(name + " added to Wishlist!");
    } else {
        showToast(name + " is already in your wishlist.");
    }
}

const wishlistContainer = document.getElementById("wishlist-items");
if (wishlistContainer) {
    if (wishlistItems.length === 0) {
        wishlistContainer.innerHTML = "<p>Your wishlist is empty.</p>";
    } else {
        wishlistItems.forEach((item, index) => {
            wishlistContainer.innerHTML += `
                <article class="product-card">
                    <div class="product-image">${item.image}</div>
                    <h3>${item.name}</h3>
                    <div class="product-bottom">
                        <span class="price">${item.price} ETB</span>
                        <button onclick="removeFromWishlist(${index})" style="background: red; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Remove</button>
                    </div>
                </article>
            `;
        });
    }
}

function removeFromWishlist(index) {
    wishlistItems.splice(index, 1);
    localStorage.setItem("freshWishlist", JSON.stringify(wishlistItems));
    location.reload();
}

// --- 8. DARK MODE ---
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("darkMode", isDark);
}

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
}

// --- 9. CHECKOUT & LOGIN ---
if (document.getElementById("checkout-items")) {
    let total = 0;
    cartItems.forEach(item => {
        let qty = item.quantity || 1;
        total += (item.price * qty);
        document.getElementById("checkout-items").innerHTML += `<p>${item.name} (x${qty}) - ${item.price * qty} ETB</p>`;
    });
    document.getElementById("checkout-total").innerText = total;
}

if (document.getElementById("checkout-form")) {
    document.getElementById("checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();
        localStorage.removeItem("freshCart");
        window.location.href = "success.html";
    });
}

if (document.getElementById("login-form")) {
    document.getElementById("login-form").addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("login-msg").style.display = "block";
        setTimeout(() => { window.location.href = "index.html"; }, 1500);
    });
}

updateCart();
renderRecentlyViewed();
