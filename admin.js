"use strict";

if (sessionStorage.getItem("freshGulitAdminLoggedIn") !== "true") {
    window.location.replace("admin-login.html");
    throw new Error("Redirecting to login");
}


const defaultProducts = [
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

    {name:"Face Wash", price:250, category:"Skincare", image:"img/image.png"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/image.png"},
    {name:"Sunscreen", price:450, category:"Skincare", image:"img/image.png"},
    {name:"Body Lotion", price:280, category:"Skincare", image:"img/image.png"},
    {name:"Facial Cleanser", price:320, category:"Skincare", image:"img/image.png"},
    {name:"Lip Balm", price:120, category:"Skincare", image:"img/image.png"},
    {name:"Face Serum", price:500, category:"Skincare", image:"img/image.png"},
    {name:"Toner", price:350, category:"Skincare", image:"img/image.png"},
    {name:"Hand Cream", price:180, category:"Skincare", image:"img/image.png"},
    {name:"Aloe Vera Gel", price:220, category:"Skincare", image:"img/image.png"},
    {name:"Vitamin C Cream", price:380, category:"Skincare", image:"img/image.png"},
    {name:"Night Cream", price:420, category:"Skincare", image:"img/image.png"},
    {name:"Hand Sanitizer", price:150, category:"Skincare", image:"img/image.png"},
    {name:"Makeup Remover", price:260, category:"Skincare", image:"img/image.png"},
    {name:"Baby Lotion", price:240, category:"Skincare", image:"img/image.png"},
    {name:"Foot Cream", price:200, category:"Skincare", image:"img/image.png"},
    {name:"Exfoliating Scrub", price:330, category:"Skincare", image:"img/image.png"},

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

    // Holiday Deals
    {name:"Cozy Sweater", price:850, category:"Holiday", stock:20, image:"img/cozy sweater.jpg"},
    {name:"Winter Scarf", price:450, category:"Holiday", stock:20, image:"img/winter scarf.jpg"},
    {name:"Gift Box", price:600, category:"Holiday", stock:20, image:"img/gift-box.svg"},
    {name:"Holiday Pajamas", price:750, category:"Holiday", stock:20, image:"img/holiday pajamas.jpg"},
    {name:"Christmas Hat", price:300, category:"Holiday", stock:20, image:"img/christmas hat.jpg"},
    {name:"Holiday Slippers", price:550, category:"Holiday", stock:20, image:"img/holiday slippers.jpg"},
];

// ==========================================
// 3. STORAGE FUNCTIONS
// ==========================================

function getStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

let products = getStorage("freshGulitProducts");
let orders = getStorage("freshGulitOrders");
let customers = getStorage("freshGulitCustomers");

// If no products exist in localStorage yet, load the default 100 products
if (products.length === 0) {
    products = defaultProducts.map(function(item, index) {
        return {
            id: Date.now() + index,
            name: item.name,
            category: item.category,
            price: item.price,
            stock: 20, // default initial stock
            image: item.image
        };
    });
    localStorage.setItem("freshGulitProducts", JSON.stringify(products));
}

function saveProducts() {
    localStorage.setItem("freshGulitProducts", JSON.stringify(products));
}

function saveOrders() {
    localStorage.setItem("freshGulitOrders", JSON.stringify(orders));
}

function saveCustomers() {
    localStorage.setItem("freshGulitCustomers", JSON.stringify(customers));
}

// ==========================================
// 4. HELPER FUNCTIONS
// ==========================================

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}

function formatMoney(amount) {
    return Number(amount || 0).toFixed(2) + " ETB";
}

// ==========================================
// 5. LOGOUT
// ==========================================

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {
        if (confirm("Are you sure you want to logout?")) {
            sessionStorage.removeItem("freshGulitAdminLoggedIn");
            window.location.replace("admin-login.html");
        }
    });
}

// ==========================================
// 6. PAGE NAVIGATION
// ==========================================

const navigationLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const pageName = link.dataset.page;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        const selectedPage = document.getElementById(pageName);
        if (selectedPage) {
            selectedPage.classList.add("active");
        }

        navigationLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

        if (pageTitle) {
            pageTitle.textContent =
                pageName.charAt(0).toUpperCase() + pageName.slice(1);
        }

        updateDashboard();
    });
});

// ==========================================
// 7. PRODUCT MANAGEMENT
// ==========================================

const productList = document.getElementById("product-list");
const addProductButton = document.getElementById("add-product-btn");
const productFormPanel = document.getElementById("product-form-panel");
const productForm = document.getElementById("product-form");

const productName = document.getElementById("product-name");
const productCategory = document.getElementById("product-category");
const productPrice = document.getElementById("product-price");
const productStock = document.getElementById("product-stock");

const editProductId = document.getElementById("edit-product-id");
const cancelProductButton = document.getElementById("cancel-product-btn");
const formHeading = document.getElementById("form-heading");

function openProductForm() {
    if (!productForm || !productFormPanel) return;

    productForm.reset();
    editProductId.value = "";
    formHeading.textContent = "Add New Product";

    productFormPanel.hidden = false;
    productFormPanel.style.display = "block";
}

function closeProductForm() {
    if (!productForm || !productFormPanel) return;

    productForm.reset();
    editProductId.value = "";
    productFormPanel.hidden = true;
    productFormPanel.style.display = "none";
}

if (addProductButton) addProductButton.addEventListener("click", openProductForm);
if (cancelProductButton) cancelProductButton.addEventListener("click", closeProductForm);

if (productForm) {
    productForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = productName.value.trim();
        const category = productCategory.value;
        const price = Number(productPrice.value);
        const stock = Number(productStock.value);

        if (
            !name ||
            !category ||
            !Number.isFinite(price) ||
            !Number.isInteger(stock) ||
            price <= 0 ||
            stock < 0
        ) {
            alert("Please enter valid product information.");
            return;
        }

        const existingId = editProductId.value;

        if (existingId) {
            const product = products.find(function(item) {
                return String(item.id) === existingId;
            });

            if (!product) {
                alert("Product not found.");
                return;
            }

            product.name = name;
            product.category = category;
            product.price = price;
            product.stock = stock;

            alert("Product updated successfully!");
        } else {
            products.push({
                id: Date.now(),
                name: name,
                category: category,
                price: price,
                stock: stock
            });

            alert("Product added successfully!");
        }

        saveProducts();
        displayProducts();
        displayInventory();
        updateDashboard();
        closeProductForm();
    });
}

function displayProducts(productData = products) {
    if (!productList) return;

    productList.innerHTML = "";

    if (productData.length === 0) {
        productList.innerHTML = `
            <tr>
                <td colspan="6">No products available.</td>
            </tr>
        `;
        return;
    }

    productData.forEach(function(product) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.id)}</td>
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatMoney(product.price)}</td>
            <td>${Number(product.stock)}</td>
            <td>
                <button type="button" class="action-btn edit-product"
                    data-id="${escapeHTML(product.id)}">Edit</button>
                <button type="button" class="action-btn delete-btn delete-product"
                    data-id="${escapeHTML(product.id)}">Delete</button>
            </td>
        `;

        productList.appendChild(row);
    });
}

if (productList) {
    productList.addEventListener("click", function(event) {
        const button = event.target.closest("button");
        if (!button) return;

        const id = button.dataset.id;

        if (button.classList.contains("edit-product")) {
            const product = products.find(function(item) {
                return String(item.id) === String(id);
            });

            if (!product) return;

            productName.value = product.name;
            productCategory.value = product.category;
            productPrice.value = product.price;
            productStock.value = product.stock;

            editProductId.value = product.id;
            formHeading.textContent = "Edit Product";

            productFormPanel.hidden = false;
            productFormPanel.style.display = "block";
        }

        if (button.classList.contains("delete-product")) {
            if (confirm("Are you sure you want to delete this product?")) {
                products = products.filter(function(item) {
                    return String(item.id) !== String(id);
                });

                saveProducts();
                displayProducts();
                displayInventory();
                updateDashboard();

                alert("Product deleted successfully!");
            }
        }
    });
}

const productSearch = document.getElementById("product-search");

if (productSearch) {
    productSearch.addEventListener("input", function() {
        const searchText = productSearch.value.toLowerCase().trim();

        const filteredProducts = products.filter(function(product) {
            return (
                String(product.name).toLowerCase().includes(searchText) ||
                String(product.category).toLowerCase().includes(searchText)
            );
        });

        displayProducts(filteredProducts);
    });
}

// ==========================================
// 8. INVENTORY MANAGEMENT
// ==========================================

function displayInventory() {
    const inventoryList = document.getElementById("inventory-list");
    if (!inventoryList) return;

    inventoryList.innerHTML = "";

    if (products.length === 0) {
        inventoryList.innerHTML = `
            <tr>
                <td colspan="5">No inventory available.</td>
            </tr>
        `;
        return;
    }

    products.forEach(function(product) {
        const row = document.createElement("tr");
        const lowStock = Number(product.stock) <= 5;

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${Number(product.stock)}</td>
            <td>
                <span class="status ${lowStock ? "low-status" : "active-status"}">
                    ${lowStock ? "Restock Needed" : "In Stock"}
                </span>
            </td>
            <td>
                <input
                    type="number"
                    class="stock-input"
                    min="0"
                    step="1"
                    value="${Number(product.stock)}"
                    data-id="${escapeHTML(product.id)}"
                >
                <button
                    type="button"
                    class="action-btn update-stock"
                    data-id="${escapeHTML(product.id)}">Update</button>
            </td>
        `;

        inventoryList.appendChild(row);
    });
}

const inventoryListElement = document.getElementById("inventory-list");

if (inventoryListElement) {
    inventoryListElement.addEventListener("click", function(event) {
        if (!event.target.classList.contains("update-stock")) return;

        const id = event.target.dataset.id;
        const row = event.target.closest("tr");
        const input = row ? row.querySelector(".stock-input") : null;

        if (!input) return;

        const newStock = Number(input.value);

        if (!Number.isInteger(newStock) || newStock < 0) {
            alert("Enter a valid stock quantity.");
            return;
        }

        const product = products.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!product) return;

        product.stock = newStock;

        saveProducts();
        displayProducts();
        displayInventory();
        updateDashboard();

        alert("Inventory updated successfully!");
    });
}

// ==========================================
// 9. ORDER MANAGEMENT
// ==========================================

function displayOrders() {
    const orderList = document.getElementById("order-list");
    if (!orderList) return;

    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML = `
            <tr>
                <td colspan="5">No orders available.</td>
            </tr>
        `;
        return;
    }

    const allowedStatuses = ["Pending", "Processing", "Delivered", "Cancelled"];

    orders.forEach(function(order) {
        const row = document.createElement("tr");
        const status = order.status || "Pending";

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || "Customer")}</td>
            <td>${formatMoney(order.total)}</td>
            <td>${escapeHTML(order.date || "-")}</td>
            <td>
                <select class="order-status" data-id="${escapeHTML(order.id)}">
                    ${allowedStatuses.map(function(value) {
                        return `<option value="${value}" ${status === value ? "selected" : ""}>${value}</option>`;
                    }).join("")}
                </select>
            </td>
        `;

        orderList.appendChild(row);
    });
}

const orderListElement = document.getElementById("order-list");

if (orderListElement) {
    orderListElement.addEventListener("change", function(event) {
        if (!event.target.classList.contains("order-status")) return;

        const id = event.target.dataset.id;
        const order = orders.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!order) return;

        order.status = event.target.value;

        saveOrders();
        displayRecentOrders();
        updateDashboard();

        alert("Order status updated successfully!");
    });
}

// ==========================================
// 10. CUSTOMER MANAGEMENT
// ==========================================

function displayCustomers() {
    const customerList = document.getElementById("customer-list");
    if (!customerList) return;

    customerList.innerHTML = "";

    if (customers.length === 0) {
        customerList.innerHTML = `
            <tr>
                <td colspan="3">No customers available.</td>
            </tr>
        `;
        return;
    }

    customers.forEach(function(customer) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(customer.id || "-")}</td>
            <td>${escapeHTML(customer.name || "Customer")}</td>
            <td>${escapeHTML(customer.email || "-")}</td>
        `;

        customerList.appendChild(row);
    });
}

// ==========================================
// 11. RECENT ORDERS
// ==========================================

function displayRecentOrders() {
    const recentOrders = document.getElementById("recent-orders");
    if (!recentOrders) return;

    recentOrders.innerHTML = "";

    const latestOrders = [...orders].reverse().slice(0, 5);

    if (latestOrders.length === 0) {
        recentOrders.innerHTML = `
            <tr>
                <td colspan="4">No recent orders.</td>
            </tr>
        `;
        return;
    }

    latestOrders.forEach(function(order) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || "Customer")}</td>
            <td>${formatMoney(order.total)}</td>
            <td>${escapeHTML(order.status || "Pending")}</td>
        `;

        recentOrders.appendChild(row);
    });
}

// ==========================================
// 12. DASHBOARD STATISTICS
// ==========================================

function updateDashboard() {
    const totalProducts = document.getElementById("total-products");
    const totalOrders = document.getElementById("total-orders");
    const totalSales = document.getElementById("total-sales");
    const lowStock = document.getElementById("low-stock");
    const reportSales = document.getElementById("report-sales");

    const lowStockProducts = products.filter(function(product) {
        return Number(product.stock) <= 5;
    });

    const sales = orders.reduce(function(total, order) {
        if (order.status === "Cancelled") return total;
        return total + Number(order.total || 0);
    }, 0);

    if (totalProducts) totalProducts.textContent = products.length;
    if (totalOrders) totalOrders.textContent = orders.length;
    if (totalSales) totalSales.textContent = formatMoney(sales);
    if (lowStock) lowStock.textContent = lowStockProducts.length;
    if (reportSales) reportSales.textContent = formatMoney(sales);
}

// ==========================================
// 13. INITIALIZE DASHBOARD
// ==========================================

function initializeAdminDashboard() {
    displayProducts();
    displayInventory();
    displayOrders();
    displayCustomers();
    displayRecentOrders();
    updateDashboard();
}

initializeAdminDashboard();
