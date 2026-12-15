"use strict";


if (sessionStorage.getItem("freshGulitAdminLoggedIn") !== "true") {
    window.location.replace("admin login.html");
    throw new Error("Redirecting to login");
}

// ==========================================
// 2. STORAGE FUNCTIONS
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
// 3. HELPER FUNCTIONS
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
// 4. LOGOUT
// ==========================================

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {
    logoutButton.addEventListener("click", function() {

        if (confirm("Are you sure you want to logout?")) {
            sessionStorage.removeItem("freshGulitAdminLoggedIn");
            window.location.replace("admin login.html");
        }

    });
}

// ==========================================
// 5. PAGE NAVIGATION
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
// 6. PRODUCT MANAGEMENT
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
    productFormPanel.style.display = "none";
}

if (addProductButton) {
    addProductButton.addEventListener("click", openProductForm);
}

if (cancelProductButton) {
    cancelProductButton.addEventListener("click", closeProductForm);
}

// ADD AND EDIT PRODUCT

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

            const newProduct = {
                id: Date.now(),
                name: name,
                category: category,
                price: price,
                stock: stock
            };

            products.push(newProduct);

            alert("Product added successfully!");
        }

        saveProducts();
        displayProducts();
        displayInventory();
        updateDashboard();

        closeProductForm();
    });

}

// DISPLAY PRODUCTS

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
                    data-id="${escapeHTML(product.id)}">
                    Edit
                </button>

                <button type="button" class="action-btn delete-btn delete-product"
                    data-id="${escapeHTML(product.id)}">
                    Delete
                </button>
            </td>
        `;

        productList.appendChild(row);
    });
}

// EDIT AND DELETE PRODUCT BUTTONS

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

// SEARCH PRODUCTS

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
// 7. INVENTORY MANAGEMENT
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
                    aria-label="New stock quantity for ${escapeHTML(product.name)}"
                >
                <button
                    type="button"
                    class="action-btn update-stock"
                    data-id="${escapeHTML(product.id)}">
                    Update
                </button>
            </td>
        `;

        inventoryList.appendChild(row);
    });

}

// UPDATE STOCK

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
// 8. ORDER MANAGEMENT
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

    orders.forEach(function(order) {

        const row = document.createElement("tr");

        const status = order.status || "Pending";

        const allowedStatuses = [
            "Pending",
            "Processing",
            "Delivered",
            "Cancelled"
        ];

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || "Customer")}</td>
            <td>${formatMoney(order.total)}</td>
            <td>${escapeHTML(order.date || "-")}</td>
            <td>
                <select class="order-status"
                    data-id="${escapeHTML(order.id)}">

                    ${allowedStatuses.map(function(value) {
                        return `
                            <option value="${value}"
                                ${status === value ? "selected" : ""}>
                                ${value}
                            </option>
                        `;
                    }).join("")}

                </select>
            </td>
        `;

        orderList.appendChild(row);
    });

}

// UPDATE ORDER STATUS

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
// 9. CUSTOMER MANAGEMENT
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
// 10. RECENT ORDERS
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
// 11. DASHBOARD STATISTICS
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

    if (totalProducts) {
        totalProducts.textContent = products.length;
    }

    if (totalOrders) {
        totalOrders.textContent = orders.length;
    }

    if (totalSales) {
        totalSales.textContent = formatMoney(sales);
    }

    if (lowStock) {
        lowStock.textContent = lowStockProducts.length;
    }

    if (reportSales) {
        reportSales.textContent = formatMoney(sales);
    }

}

// ==========================================
// 12. INITIALIZE DASHBOARD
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
