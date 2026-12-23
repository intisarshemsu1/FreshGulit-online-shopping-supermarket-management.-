"use strict";


if (sessionStorage.getItem("freshGulitAdminLoggedIn") !== "true") {
    window.location.replace("admin-login.html");
    throw new Error("Admin login required.");
}

function getStorage(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function saveStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

const defaultProducts = [
    { id: 1, name: "Banana", price: 80, category: "Produce", stock: 20, image: "img/banana..jpeg" },
    { id: 2, name: "Avocado", price: 60, category: "Produce", stock: 20, image: "img/Avocado.jpeg" },
    { id: 3, name: "Orange", price: 120, category: "Produce", stock: 20, image: "img/orange.jpeg" },
    { id: 4, name: "Tomato", price: 70, category: "Produce", stock: 20, image: "img/tomato.jpeg" },
    { id: 5, name: "Milk", price: 90, category: "Dairy", stock: 20, image: "img/milk.jpeg" },
    { id: 6, name: "Bread", price: 65, category: "Bakery", stock: 20, image: "img/bread.jpeg" }
];

if (localStorage.getItem("freshGulitProducts") === null) {
    saveStorage("freshGulitProducts", defaultProducts);
}


let products = getStorage("freshGulitProducts");
let orders = getStorage("freshGulitOrders");
let customers = getStorage("freshGulitCustomers");

/* HELPER FUNCTIONS */
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return characters[character];
    });
}

function formatMoney(amount) {
    const number = Number(amount) || 0;

    return "ETB " + number.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function saveProducts() {
    saveStorage("freshGulitProducts", products);
}

function saveOrders() {
    saveStorage("freshGulitOrders", orders);
}

function getCustomerInfo(order) {
    return order.customerInfo || {};
}


const navigationLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const pageId = link.dataset.page;
        const selectedPage = document.getElementById(pageId);

        if (!selectedPage) return;

        navigationLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        link.classList.add("active");
        selectedPage.classList.add("active");

        pageTitle.textContent = link.textContent.trim();

        refreshAdmin();
    });
});


function logoutAdmin() {
    sessionStorage.removeItem("freshGulitAdminLoggedIn");
    window.location.href = "admin-login.html";
}

document.getElementById("logout-btn").addEventListener("click", logoutAdmin);
document.getElementById("settings-logout-btn").addEventListener("click", logoutAdmin);


function updateDashboard() {
    products = getStorage("freshGulitProducts");
    orders = getStorage("freshGulitOrders");

    const totalSales = orders.reduce(function(total, order) {
        if (order.status === "Cancelled") return total;
        return total + (Number(order.total) || 0);
    }, 0);

    document.getElementById("total-sales").textContent = formatMoney(totalSales);
    document.getElementById("total-orders").textContent = orders.length;
    document.getElementById("total-products").textContent = products.length;

    const lowStockCount = products.filter(function(product) {
        return Number(product.stock) <= 5;
    }).length;

    document.getElementById("low-stock").textContent = lowStockCount;

    document.getElementById("report-sales").textContent = formatMoney(totalSales);
    document.getElementById("report-orders").textContent = orders.length;

    document.getElementById("report-message").textContent =
        orders.length === 0
            ? "No orders have been placed yet."
            : "There are currently " + orders.length +
              " orders in the system.";

    updateOrderStatistics();
}


function displayRecentOrders() {
    const recentList = document.getElementById("recent-orders-list");

    if (!recentList) return;

    recentList.innerHTML = "";

    if (orders.length === 0) {
        recentList.innerHTML =
            '<tr><td colspan="4" class="empty-row">No orders available.</td></tr>';
        return;
    }

    orders.slice().reverse().slice(0, 5).forEach(function(order) {
        const row = document.createElement("tr");
        const customerInfo = getCustomerInfo(order);
        const status = order.status || "Pending";

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || customerInfo.name || "Customer")}</td>
            <td>${formatMoney(order.total)}</td>
            <td>
                <span class="status-badge ${status.toLowerCase()}">
                    ${escapeHTML(status)}
                </span>
            </td>
        `;

        recentList.appendChild(row);
    });
}


const productForm = document.getElementById("product-form");
const addProductButton = document.getElementById("add-product-btn");
const cancelProductButton = document.getElementById("cancel-product-btn");

function clearProductForm() {
    productForm.reset();
    document.getElementById("product-id").value = "";
    document.getElementById("product-form-title").textContent = "Add New Product";
}

addProductButton.addEventListener("click", function() {
    clearProductForm();
    productForm.classList.remove("hidden");
    productForm.scrollIntoView({ behavior: "smooth", block: "start" });
});

cancelProductButton.addEventListener("click", function() {
    productForm.classList.add("hidden");
    clearProductForm();
});

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("product-id").value;
    const name = document.getElementById("product-name").value.trim();
    const price = Number(document.getElementById("product-price").value);
    const category = document.getElementById("product-category").value;
    const stock = Number(document.getElementById("product-stock").value);
    const image = document.getElementById("product-image").value.trim();

    if (!name || !category || price < 0 || stock < 0 ||
        !Number.isFinite(price) || !Number.isFinite(stock)) {
        alert("Please enter valid product information.");
        return;
    }

    if (id) {
        const product = products.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!product) {
            alert("Product could not be found.");
            return;
        }

        product.name = name;
        product.price = price;
        product.category = category;
        product.stock = stock;
        product.image = image;
    } else {
        products.push({
            id: Date.now(),
            name: name,
            price: price,
            category: category,
            stock: stock,
            image: image
        });
    }

    saveProducts();

    productForm.classList.add("hidden");
    clearProductForm();

    displayProducts();
    displayInventory();
    updateDashboard();

    alert("Product saved successfully!");
});

function displayProducts(searchTerm) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    const search = (searchTerm || "").toLowerCase();

    const filteredProducts = products.filter(function(product) {
        return (
            String(product.name || "").toLowerCase().includes(search) ||
            String(product.category || "").toLowerCase().includes(search)
        );
    });

    if (filteredProducts.length === 0) {
        productList.innerHTML =
            '<tr><td colspan="5" class="empty-row">No products found.</td></tr>';
        return;
    }

    filteredProducts.forEach(function(product) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatMoney(product.price)}</td>
            <td>${Number(product.stock) || 0}</td>
            <td>
                <button class="action-btn edit-btn"
                    data-action="edit"
                    data-id="${escapeHTML(product.id)}">Edit</button>

                <button class="action-btn delete-btn"
                    data-action="delete"
                    data-id="${escapeHTML(product.id)}">Delete</button>
            </td>
        `;

        productList.appendChild(row);
    });
}


document.getElementById("product-search").addEventListener("input", function(event) {
    displayProducts(event.target.value);
});


document.getElementById("product-list").addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    const product = products.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!product) return;

    if (action === "edit") {
        document.getElementById("product-id").value = product.id;
        document.getElementById("product-name").value = product.name;
        document.getElementById("product-price").value = product.price;
        document.getElementById("product-category").value = product.category;
        document.getElementById("product-stock").value = product.stock;
        document.getElementById("product-image").value = product.image || "";

        document.getElementById("product-form-title").textContent = "Edit Product";
        productForm.classList.remove("hidden");
        productForm.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (action === "delete") {
        const confirmed = confirm("Are you sure you want to delete this product?");

        if (!confirmed) return;

        products = products.filter(function(item) {
            return String(item.id) !== String(id);
        });

        saveProducts();
        displayProducts();
        displayInventory();
        updateDashboard();
    }
});
function displayInventory() {
    const inventoryList = document.getElementById("inventory-list");

    if (!inventoryList) return;

    inventoryList.innerHTML = "";

    if (products.length === 0) {
        inventoryList.innerHTML =
            '<tr><td colspan="4" class="empty-row">No inventory available.</td></tr>';
        return;
    }

    products.forEach(function(product) {
        const stock = Number(product.stock) || 0;
        const isLow = stock <= 5;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${stock}</td>
            <td class="${isLow ? "low-stock" : "good-stock"}">
                ${isLow ? "Low Stock" : "Available"}
            </td>
        `;

        inventoryList.appendChild(row);
    });
}


function displayOrders() {
    const orderList = document.getElementById("order-list");

    if (!orderList) return;

    orderList.innerHTML = "";

    if (orders.length === 0) {
        orderList.innerHTML =
            '<tr><td colspan="8" class="empty-row">No orders available.</td></tr>';
        return;
    }

    const allowedStatuses = [
        "Pending",
        "Processing",
        "Delivered",
        "Cancelled"
    ];

    orders.forEach(function(order) {
        const row = document.createElement("tr");
        const customerInfo = getCustomerInfo(order);

        const phone = customerInfo.phone || "-";
        const address = customerInfo.address || "-";

        const items = Array.isArray(order.items) ? order.items : [];

        const productsOrdered = items.length
            ? items.map(function(item) {
                const itemName = escapeHTML(item.name || item.productName || "Product");
                const quantity = Number(item.quantity) || 1;

                return itemName + " × " + quantity;
            }).join(", ")
            : "-";

        const status = allowedStatuses.includes(order.status)
            ? order.status
            : "Pending";

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || customerInfo.name || "Customer")}</td>
            <td>${escapeHTML(phone)}</td>
            <td>${escapeHTML(address)}</td>
            <td>${productsOrdered}</td>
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


function updateOrderStatistics() {
    document.getElementById("orders-total").textContent = orders.length;

    document.getElementById("orders-pending").textContent =
        orders.filter(function(order) {
            return (order.status || "Pending") === "Pending";
        }).length;

    document.getElementById("orders-processing").textContent =
        orders.filter(function(order) {
            return order.status === "Processing";
        }).length;

    document.getElementById("orders-delivered").textContent =
        orders.filter(function(order) {
            return order.status === "Delivered";
        }).length;
}


document.getElementById("order-list").addEventListener("change", function(event) {
    if (!event.target.classList.contains("order-status")) return;

    const id = event.target.dataset.id;

    const order = orders.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!order) return;

    order.status = event.target.value;

    saveOrders();

    displayOrders();
    displayRecentOrders();
    updateDashboard();

    alert("Order status updated successfully!");
});

function displayCustomers() {
    const customerList = document.getElementById("customer-list");

    if (!customerList) return;

    customerList.innerHTML = "";

    const customerMap = new Map();

    orders.forEach(function(order) {
        const info = getCustomerInfo(order);
        const name = order.customer || info.name || "Customer";
        const phone = info.phone || "-";
        const address = info.address || "-";

        const key = phone !== "-" ? phone : name.toLowerCase();

        if (!customerMap.has(key)) {
            customerMap.set(key, {
                name: name,
                phone: phone,
                address: address,
                totalOrders: 0
            });
        }

        customerMap.get(key).totalOrders++;
    });

    const customerRecords = Array.from(customerMap.values());

    if (customerRecords.length === 0) {
        customerList.innerHTML =
            '<tr><td colspan="4" class="empty-row">No customers available yet.</td></tr>';
        return;
    }

    customerRecords.forEach(function(customer) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.phone)}</td>
            <td>${escapeHTML(customer.address)}</td>
            <td>${customer.totalOrders}</td>
        `;

        customerList.appendChild(row);
    });
}


function refreshAdmin() {
    products = getStorage("freshGulitProducts");
    orders = getStorage("freshGulitOrders");
    customers = getStorage("freshGulitCustomers");

    displayProducts(document.getElementById("product-search").value);
    displayInventory();
    displayOrders();
    displayCustomers();
    displayRecentOrders();
    updateDashboard();
}

/* INITIALIZE ADMIN */
refreshAdmin();
