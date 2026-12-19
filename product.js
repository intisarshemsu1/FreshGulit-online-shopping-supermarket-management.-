"use strict";

var products = [
    {name:"Banana", price:80, category:"Produce", image:"img/banana..jpeg"},
    {name:"Avocado", price:60, category:"Produce", image:"img/Avocado.jpeg"},
    {name:"Orange", price:120, category:"Produce", image:"img/orange.jpeg"},
    {name:"Tomato", price:70, category:"Produce", image:"img/tomato.jpeg"},
    {name:"Carrot", price:65, category:"Produce", image:"img/carrot.jpeg"},
    {name:"Potato", price:55, category:"Produce", image:"img/potato.jpeg"},
    {name:"Apple", price:180, category:"Produce", image:"img/apple.jpeg"},
    {name:"Onion", price:90, category:"Produce", image:"img/onion.jpeg"},
    {name:"Cabbage", price:75, category:"Produce", image:"img/cabbage.jpeg"},
    {name:"strawberry", price:150, category:"Produce", image:"img/strawberry.jpeg"},

    {name:"Smartphone", price:15000, category:"Electronics", image:"img/smartphone.jpeg"},
    {name:"Laptop", price:45000, category:"Electronics", image:"img/laptop.jpeg"},
    {name:"Tablet", price:12000, category:"Electronics", image:"img/tablet.jpeg"},
    {name:"Smart TV 32\"", price:25000, category:"Electronics", image:"img/smart-tv.jpeg"},
    {name:"Headphones", price:1800, category:"Electronics", image:"img/headphones.jpeg"},
    {name:"Earphones", price:450, category:"Electronics", image:"img/earphones.jpeg"},
    {name:"Bluetooth Speaker", price:2500, category:"Electronics", image:"img/speaker.jpeg"},
    {name:"Smartwatch", price:3500, category:"Electronics", image:"img/smartwatch.jpeg"},
    {name:"Power Bank 10000mAh", price:1500, category:"Electronics", image:"img/power-bank.jpeg"},
    {name:"USB Flash Drive 32GB", price:500, category:"Electronics", image:"img/usb-drive.jpeg"},
    {name:"Wireless Mouse", price:800, category:"Electronics", image:"img/mouse.jpeg"},
    {name:"Keyboard", price:1200, category:"Electronics", image:"img/keyboard.jpeg"},
    {name:"Phone Charger", price:350, category:"Electronics", image:"img/charger.jpg"},
    {name:"Extension Cord", price:400, category:"Electronics", image:"img/extension-cord.jpeg"},
    {name:"Printer", price:8500, category:"Electronics", image:"img/printer.jpeg"},
    {name:"Digital Camera", price:32000, category:"Electronics", image:"img/camera.jpeg"},
    {name:"Wi-Fi Router", price:2200, category:"Electronics", image:"img/router.jpeg"},
    {name:"Microphone", price:3000, category:"Electronics", image:"img/microphone.jpeg"},
    {name:"Gaming Console", price:35000, category:"Electronics", image:"img/console.jpeg"},
    {name:"Electric Kettle", price:900, category:"Electronics", image:"img/kettle.jpeg"},
    {name:"Blender", price:3500, category:"Electronics", image:"img/blender.jpeg"},
    {name:"Electric Iron", price:1200, category:"Electronics", image:"img/iron.jpeg"},
    {name:"Microwave Oven", price:8000, category:"Electronics", image:"img/microwave.jpeg"},
    {name:"Electric Fan", price:2200, category:"Electronics", image:"img/fan.jpeg"},
    {name:"AA Batteries Pack", price:120, category:"Electronics", image:"img/batteries.jpeg"},
    {name:"HDMI Cable", price:300, category:"Electronics", image:"img/hdmi.jpeg"},
    {name:"Webcam", price:1800, category:"Electronics", image:"img/webcam.jpeg"},
    {name:"Monitor", price:12000, category:"Electronics", image:"img/monitor.jpeg"},
    {name:"External Hard Drive", price:6500, category:"Electronics", image:"img/hard-drive.jpeg"},
    {name:"Surge Protector", price:600, category:"Electronics", image:"img/surge-protector.jpeg"},
    {name:"Air Conditioner", price:35000, category:"Electronics", image:"img/air-conditioner.jpeg"},
    {name:"Rice Cooker", price:2500, category:"Electronics", image:"img/rice-cooker.jpeg"},

    {name:"Fresh Milk", price:100, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Yogurt", price:90, category:"Dairy", image:"img/yogurt.jpeg"},
{name:"Cheese", price:250, category:"Dairy", image:"img/cheese.jpeg"},
    {name:"Butter", price:180, category:"Dairy", image:"img/butter.jpeg"},
    {name:"Cream", price:160, category:"Dairy", image:"img/cream.jpeg"},
    {name:"Strawberry Yogurt", price:110, category:"Dairy", image:"img/strawberry-yogurt.jpeg"},
    {name:"eggs", price:25, category:"Dairy", image:"img/eggs.jpeg"},
    {name:"Milk", price:220, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Ice Cream", price:200, category:"Dairy", image:"img/ice-cream.jpeg"},
    {name:"Condensed Milk", price:170, category:"Dairy", image:"img/condensed-milk.jpeg"},

    {name:"chicken breast", price:450, category:"Meat", image:"img/chicken breast.jpeg"},
    {name:"whole chicken", price:700, category:"Meat", image:"img/whole chicken.jpeg"},
    {name:"beef", price:550, category:"Meat", image:"img/beef.jpeg"},
    {name:"Minced Beef", price:500, category:"Meat", image:"img/Minced Beef.jpeg"},
    {name:"Fish Fillet", price:400, category:"Meat", image:"img/Fish Fillet.jpeg"},
    {name:"Tilapia", price:350, category:"Meat", image:"img/Tilapia.jpeg"},
    {name:"Chicken Wings", price:380, category:"Meat", image:"img/Chicken Wings.jpeg"},
    {name:"beef sausage", price:300, category:"Meat", image:"img/beef sausage.jpeg"},
    {name:"lamb meat", price:650, category:"Meat", image:"img/lamb meat.jpeg"},
    {name:"chicken drumsticks", price:420, category:"Meat", image:"img/chicken drumsticks.jpeg"},

    {name:"White Bread", price:30, category:"Bakery", image:"img/white-bread.jpeg"},
    {name:"Barely Bread", price:45, category:"Bakery", image:"img/barely bread.jpeg"},
    {name:"Croissant", price:80, category:"Bakery", image:"img/croissant.jpeg"},
    {name:"Doughnut", price:100, category:"Bakery", image:"img/doughnut.jpeg"},
    {name:"Cupcake", price:110, category:"Bakery", image:"img/cupcake.jpeg"},
    {name:"Cookies", price:150, category:"Bakery", image:"img/cookies.jpeg"},
    {name:"Chocolate Cake", price:250, category:"Bakery", image:"img/Chocolate cake.jpeg"},
    {name:"Baguette", price:90, category:"Bakery", image:"img/baguette.jpeg"},
    {name:"Banana Bread", price:120, category:"Bakery", image:"img/banana-bread.jpeg"},
    {name:"Muffin", price:85, category:"Bakery", image:"img/muffin.jpeg"},

    {name:"Rice", price:180, category:"Pantry", image:"img/rice.jpeg"},
    {name:"Pasta", price:120, category:"Pantry", image:"img/pasta.jpeg"},
    {name:"Macaroni", price:110, category:"Pantry", image:"img/macaroni.jpeg"},
    {name:"Cooking Oil", price:250, category:"Pantry", image:"img/cooking-oil.jpeg"},
    {name:"Sugar", price:100, category:"Pantry", image:"img/sugar.jpeg"},
    {name:"Flour", price:90, category:"Pantry", image:"img/flour.jpeg"},
    {name:"Red Lentils", price:140, category:"Pantry", image:"img/red-lentils.jpeg"},
    {name:"Chickpeas", price:130, category:"Pantry", image:"img/chickpeas.jpeg"},
    {name:"Spaghetti", price:125, category:"Pantry", image:"img/spaghetti.jpeg"},
    {name:"Salt", price:35, category:"Pantry", image:"img/salt.jpeg"},

    {name:"bottled water", price:25, category:"Drinks", image:"img/bottled water.jpeg"},
    {name:"orange juice", price:100, category:"Drinks", image:"img/orange juice.jpeg"},
    {name:"mango juice", price:110, category:"Drinks", image:"img/mango juice.jpeg"},
    {name:"apple juice", price:120, category:"Drinks", image:"img/apple juice.jpeg"},
    {name:"coca cola", price:45, category:"Drinks", image:"img/coca cola.jpeg"},
    {name:"sprite", price:45, category:"Drinks", image:"img/sprite.jpeg"},
    {name:"mineral water", price:40, category:"Drinks", image:"img/mineral water.jpeg"},
    {name:"coffee", price:180, category:"Drinks", image:"img/coffee.jpeg"},
    {name:"tea", price:100, category:"Drinks", image:"img/tea.jpeg"},
    {name:"chocolate drink", price:130, category:"Drinks", image:"img/chocolate drink.jpeg"},
 {name:"chips", price:50, category:"Snacks", image:"img/chips.jpeg"},
    {name:"popcorn", price:60, category:"Snacks", image:"img/popcorn.jpeg"},
    {name:"chocolate Bar", price:90, category:"Snacks", image:"img/chocolate bar.jpeg"},
    {name:"biscuits", price:70, category:"Snacks", image:"img/biscuits.jpeg"},
    {name:"crackers", price:65, category:"Snacks", image:"img/crackers.jpeg"},
    {name:"peanuts", price:80, category:"Snacks", image:"img/peanuts.jpeg"},
    {name:"candy", price:40, category:"Snacks", image:"img/candy.jpeg"},
    {name:"cashew nuts", price:180, category:"Snacks", image:"img/cashew nuts.jpeg"},
    {name:"cookies", price:100, category:"Snacks", image:"img/cookies.jpeg"},
    {name:"granola Bar", price:85, category:"Snacks", image:"img/granola bar.jpeg"},

    {name:"Face Wash", price:250, category:"Skincare", image:"img/Face Wash.png"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/Moisturizer.png"},
    {name:"Sunscreen", price:450, category:"Skincare", image:"img/Sunscreen.png"},
    {name:"Body Lotion", price:280, category:"Skincare", image:"img/Body Lotion.png"},
    {name:"Facial Cleanser", price:320, category:"Skincare", image:"img/Facial Cleanser.png"},
    {name:"Lip Balm", price:120, category:"Skincare", image:"img/Lip Balm.png"},
    {name:"Face Serum", price:500, category:"Skincare", image:"img/Face Serum.png"},
    {name:"Toner", price:350, category:"Skincare", image:"img/Toner.png"},
    {name:"Hand Cream", price:180, category:"Skincare", image:"img/Hand Cream.png"},
    {name:"Aloe Vera Gel", price:220, category:"Skincare", image:"img/Aloe Vera Gel.png"},
    {name:"Vitamin C Cream", price:380, category:"Skincare", image:"img/Vitamin C Cream.png"},
    {name:"Night Cream", price:420, category:"Skincare", image:"img/Night Cream.png"},
    {name:"Hand Sanitizer", price:150, category:"Skincare", image:"img/Hand Sanitizer.png"},
    {name:"Makeup Remover", price:260, category:"Skincare", image:"img/Makeup Remover.png"},
    {name:"Baby Lotion", price:240, category:"Skincare", image:"img/Baby Lotion.png"},
    {name:"Foot Cream", price:200, category:"Skincare", image:"img/Foot Cream.png"},
    {name:"Exfoliating Scrub", price:330, category:"Skincare", image:"img/Exfoliating Scrub.png"},

    {name:"Laundry Detergent", price:180, category:"Household", image:"img/laundry-detergent.jpeg"},
    {name:"Dishwashing Liquid", price:100, category:"Household", image:"img/dishwashing-liquid.jpeg"},
    {name:"Bar Soap", price:35, category:"Household", image:"img/bar-soap.jpeg"},
    {name:"Toilet Cleaner", price:150, category:"Household", image:"img/toilet-cleaner.jpeg"},
    {name:"Tissue Paper", price:80, category:"Household", image:"img/tissue-paper.jpeg"},
    {name:"Floor Cleaner", price:130, category:"Household", image:"img/floor-cleaner.jpeg"},
    {name:"Sponge", price:30, category:"Household", image:"img/sponge.jpeg"},
    {name:"Bleach", price:90, category:"Household", image:"img/bleach.jpeg"},
    {name:"Garbage Bags", price:70, category:"Household", image:"img/garbage-bags.jpeg"},
    {name:"Air Freshener", price:160, category:"Household", image:"img/air-freshener.jpeg"},

    {name:"Cozy Sweater", price:850, category:"Holiday", image:"img/cozy-sweater.svg"},
    {name:"Winter Scarf", price:450, category:"Holiday", image:"img/holiday-scarf.svg"},
    {name:"Gift Box", price:600, category:"Holiday", image:"img/gift-box.svg"},
    {name:"Holiday Pajamas", price:750, category:"Holiday", image:"img/holiday-pajamas.svg"},
    {name:"Christmas Hat", price:300, category:"Holiday", image:"img/christmas-hat.svg"},
    {name:"Holiday Slippers", price:550, category:"Holiday", image:"img/holiday-slippers.svg"}
];

var productList = document.getElementById("product-list");
var categoryButtons = document.querySelectorAll(".category-btn");
[12/19/2026 3:41 PM] Elbethel: var searchInput = document.getElementById("search-input");
var searchButton = document.getElementById("search-btn");
var categoryTitle = document.getElementById("category-title");
var productCount = document.getElementById("product-count");
var noProducts = document.getElementById("no-products");

var cartItems = [];
try {
    var parsedCart = JSON.parse(localStorage.getItem("freshCart"));
    if (Array.isArray(parsedCart)) cartItems = parsedCart;
} catch (e) {
    cartItems = [];
}

function updateCartCount() {
    var total = 0;
    cartItems.forEach(function(item) {
        var q = Number(item.quantity);
        if (!q) q = 1;
        total = total + q;
    });

    var countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = total;
}

function displayProducts(productArray) {
    if (!productList) return;
    productList.innerHTML = "";

    if (productCount) {
        productCount.textContent = productArray.length + " products found";
    }

    if (noProducts) {
        if (productArray.length === 0) {
            noProducts.hidden = false;
        } else {
            noProducts.hidden = true;
            noProducts.textContent = "😔 No products found. Try another search.";
        }
    }

    productArray.forEach(function(product) {
        var card = document.createElement("div");
        card.className = "product-card";

        var html = "";
        html = html + '<div class="product-image">';
        html = html + '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">';
        html = html + '</div>';
        html = html + '<h3>' + product.name + '</h3>';
        html = html + '<p class="product-category">' + product.category + '</p>';
        html = html + '<p class="product-price">' + product.price + ' ETB</p>';
        html = html + '<button type="button" class="add-button">🛒 Add to Cart</button>';

        card.innerHTML = html;

        var image = card.querySelector("img");
        if (image) {
            image.addEventListener("error", function() {
                this.alt = "Image not available";
                this.style.display = "none";
                this.parentElement.textContent = "Image not available";
            });
        }

        var addButton = card.querySelector(".add-button");
        if (addButton) {
            addButton.addEventListener("click", function() {
                addToCart(product, this);
            });
        }

        productList.appendChild(card);
    });
}

function filterCategory(category) {
    if (searchInput) searchInput.value = "";

    var filteredProducts = [];
    if (category === "All") {
        filteredProducts = products;
        if (categoryTitle) categoryTitle.textContent = "🎄 All Products";
    } else {
        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });
        if (categoryTitle) categoryTitle.textContent = category + " Products";
    }

    displayProducts(filteredProducts);

    categoryButtons.forEach(function(button) {
        if (button.dataset.category === category) {
            button.classList.add("active");
        } else {
            button.classList.remove("active");
        }
    });
}

categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterCategory(this.dataset.category);
    });
});

function searchProducts() {
    if (!searchInput) return;

    var rawValue = searchInput.value.trim();
    var searchValue = rawValue.toLowerCase();

    if (searchValue === "") {
        filterCategory("All");
        return;
    }

    var results = products.filter(function(product) {
        var nameMatch = product.name.toLowerCase().indexOf(searchValue) !== -1;
        var catMatch = product.category.toLowerCase().indexOf(searchValue) !== -1;
        if (nameMatch) return true;
        if (catMatch) return true;
        return false;
    });

    if (categoryTitle) categoryTitle.textContent = "🔍 Search Results";
categoryButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    displayProducts(results);

    if (results.length === 0 && noProducts) {
        noProducts.textContent = '❌ There is no product named "' + rawValue + '".';
        noProducts.hidden = false;
    }
}

if (searchButton) searchButton.addEventListener("click", searchProducts);
if (searchInput) {
    searchInput.addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchProducts();
        }
    });
}

function addToCart(product, button) {
    var existingProduct = null;
    cartItems.forEach(function(item) {
        if (item.name === product.name) existingProduct = item;
    });

    if (existingProduct) {
        var q = Number(existingProduct.quantity);
        if (!q) q = 1;
        existingProduct.quantity = q + 1;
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

    if (button) {
        button.textContent = "✓ Added!";
        button.style.background = "#b51f32";
        setTimeout(function() {
            button.textContent = "🛒 Add to Cart";
            button.style.background = "";
        }, 1200);
    }
}

updateCartCount();

var urlParams = new URLSearchParams(window.location.search);
var urlSearch = urlParams.get("search");

var savedSearch = urlSearch;
if (!savedSearch) {
    try { savedSearch = localStorage.getItem("searchProduct"); } catch (e) {}
}

var savedCategory = null;
try { savedCategory = localStorage.getItem("selectedCategory"); } catch (e) {}

if (savedSearch) {
    if (searchInput) searchInput.value = savedSearch;
    try { localStorage.removeItem("searchProduct"); } catch (e) {}
    searchProducts();
} else if (savedCategory) {
    try { localStorage.removeItem("selectedCategory"); } catch (e) {}
    filterCategory(savedCategory);
} else {
    filterCategory("All");
}
