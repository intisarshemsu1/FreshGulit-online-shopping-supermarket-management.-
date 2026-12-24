


if (localStorage.getItem("freshGulitProducts") === null) {
    saveStorage("freshGulitProducts", defaultProducts);
}


const sampleOrders = [
    {
        id: "FG001",
        customer: "Hiwot",
        customerInfo: {
            name: "Hiwot",
            phone: "0912345678",
            address: "Addis Ababa, Ethiopia"
        },
        items: [
            { name: "Banana", quantity: 2 },
            { name: "Avocado", quantity: 4 }
        ],
        total: 700,
        date: "2026-12-24",
        status: "Pending"
    },
    {
        id: "FG002",
        customer: "Sara",
        customerInfo: {
            name: "Sara",
            phone: "0923456789",
            address: "Bole, Addis Ababa"
        },
        items: [
            { name: "Milk", quantity: 2 },
            { name: "Cheese", quantity: 2 }
        ],
        total: 1200,
        date: "2026-12-24",
        status: "Processing"
    },
    {
        id: "FG003",
        customer: "Meron",
        customerInfo: {
            name: "Meron",
            phone: "0934567890",
            address: "Piassa, Addis Ababa"
        },
        items: [
            { name: "Face Wash", quantity: 1 },
            { name: "Sunscreen", quantity: 1 }
        ],
        total: 950,
        date: "2026-12-23",
        status: "Delivered"
    }
];

// Add sample orders only on first initialization.
if (localStorage.getItem("freshGulitOrders") === null) {
    saveStorage("freshGulitOrders", sampleOrders);
}

if (localStorage.getItem("freshGulitCustomers") === null) {
    saveStorage("freshGulitCustomers", []);
}

/* LOAD DATA */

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
    return "ETB " + (Number(amount) || 0).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function getCustomerInfo(order) {
    return order.customerInfo || {};
}

function saveProducts() {
    saveStorage("freshGulitProducts", products);
}

function saveOrders() {
    saveStorage("freshGulitOrders", orders);
}

/* NAVIGATION */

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

/* LOGOUT */

function logoutAdmin() {
    sessionStorage.removeItem("freshGulitAdminLoggedIn");
    window.location.href = "admin-login.html";
}

document.getElementById("logout-btn")
    .addEventListener("click", logoutAdmin);

document.getElementById("settings-logout-btn")
    .addEventListener("click", logoutAdmin);

/* DASHBOARD */

function updateDashboard() {
    products = getStorage("freshGulitProducts");
    orders = getStorage("freshGulitOrders");

    const validOrders = orders.filter(function(order) {
        return order.status !== "Cancelled";
    });

    const totalSales = validOrders.reduce(function(total, order) {
        return total + (Number(order.total) || 0);
    }, 0);

    document.getElementById("total-sales").textContent =
        formatMoney(totalSales);

    document.getElementById("total-orders").textContent =
        orders.length;

    document.getElementById("total-products").textContent =
        products.length;

    const lowStock = products.filter(function(product) {
        return Number(product.stock) <= 5;
    }).length;

    document.getElementById("low-stock").textContent = lowStock;

    document.getElementById("report-sales").textContent =
        formatMoney(totalSales);

    document.getElementById("report-orders").textContent =
        orders.length;

    document.getElementById("report-message").textContent =
        orders.length === 0
            ? "No orders have been placed yet."
            : "There are currently " + orders.length +
              " orders in the system.";

    updateOrderStatistics();
    displayRecentOrders();
}

/* RECENT ORDERS */

function displayRecentOrders() {
    const list = document.getElementById("recent-orders-list");

    if (!list) return;

    list.innerHTML = "";

    if (orders.length === 0) {
        list.innerHTML =
            '<tr><td colspan="4">No orders available.</td></tr>';
        return;
    }

    orders.slice().reverse().slice(0, 5).forEach(function(order) {
        const row = document.createElement("tr");
        const info = getCustomerInfo(order);
        const status = order.status || "Pending";

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || info.name || "Customer")}</td>
            <td>${formatMoney(order.total)}</td>
            <td>
                <span class="status-badge ${status.toLowerCase()}">
                    ${escapeHTML(status)}
                </span>
            </td>
        `;

        list.appendChild(row);
    });
}

/* PRODUCT MANAGEMENT */

const productForm = document.getElementById("product-form");

const addProductButton =
    document.getElementById("add-product-btn");

const cancelProductButton =
    document.getElementById("cancel-product-btn");

function clearProductForm() {
    productForm.reset();

    document.getElementById("product-id").value = "";

    document.getElementById("product-form-title").textContent =
        "Add New Product";
}

addProductButton.addEventListener("click", function() {
    clearProductForm();

    productForm.classList.remove("hidden");

    productForm.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

cancelProductButton.addEventListener("click", function() {
    productForm.classList.add("hidden");
    clearProductForm();
});

/* ADD OR EDIT PRODUCT */

productForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("product-id").value;
    const name = document.getElementById("product-name").value.trim();
    const price = Number(document.getElementById("product-price").value);
    const category = document.getElementById("product-category").value;
    const stock = Number(document.getElementById("product-stock").value);
    const image = document.getElementById("product-image").value.trim();

    if (
        !name ||
        !category ||
        !Number.isFinite(price) ||
        !Number.isFinite(stock) ||
        price < 0 ||
        stock < 0
    ) {
        alert("Please enter valid product information.");
        return;
    }

    if (id) {
        const product = products.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!product) {
            alert("Product not found.");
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

    refreshAdmin();

    alert("Product saved successfully!");
});

/* DISPLAY PRODUCTS */

function displayProducts(searchTerm = "") {
    const list = document.getElementById("product-list");

    if (!list) return;

    list.innerHTML = "";

    const search = searchTerm.toLowerCase();

    const filtered = products.filter(function(product) {
        return (
            String(product.name).toLowerCase().includes(search) ||
            String(product.category).toLowerCase().includes(search)
        );
    });

    if (filtered.length === 0) {
        list.innerHTML =
            '<tr><td colspan="5">No products found.</td></tr>';
        return;
    }

    filtered.forEach(function(product) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${formatMoney(product.price)}</td>
            <td>${Number(product.stock) || 0}</td>
            <td>
                <button class="action-btn edit-btn"
                    data-action="edit"
                    data-id="${escapeHTML(product.id)}">
                    Edit
                </button>

                <button class="action-btn delete-btn"
                    data-action="delete"
                    data-id="${escapeHTML(product.id)}">
                    Delete
                </button>
            </td>
        `;

        list.appendChild(row);
    });
}

/* PRODUCT SEARCH */

document.getElementById("product-search")
    .addEventListener("input", function(event) {
        displayProducts(event.target.value);
    });

/* EDIT AND DELETE PRODUCTS */

document.getElementById("product-list")
    .addEventListener("click", function(event) {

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

            document.getElementById("product-form-title").textContent =
                "Edit Product";

            productForm.classList.remove("hidden");

            productForm.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

        if (action === "delete") {
            if (!confirm("Are you sure you want to delete this product?")) {
                return;
            }

            products = products.filter(function(item) {
                return String(item.id) !== String(id);
            });

            saveProducts();
            refreshAdmin();
        }
    });

/* INVENTORY */

function displayInventory() {
    const list = document.getElementById("inventory-list");

    if (!list) return;

    list.innerHTML = "";

    if (products.length === 0) {
        list.innerHTML =
            '<tr><td colspan="4">No inventory available.</td></tr>';
        return;
    }

    products.forEach(function(product) {
        const stock = Number(product.stock) || 0;
        const low = stock <= 5;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>${stock}</td>
            <td class="${low ? "low-stock" : "good-stock"}">
                ${low ? "Low Stock" : "Available"}
            </td>
        `;

        list.appendChild(row);
    });
}

/* ORDER MANAGEMENT */

function displayOrders() {
    const list = document.getElementById("order-list");

    if (!list) return;

    list.innerHTML = "";

    if (orders.length === 0) {
        list.innerHTML =
            '<tr><td colspan="8">No orders available.</td></tr>';
        return;
    }

    const statuses = [
        "Pending",
        "Processing",
        "Delivered",
        "Cancelled"
    ];

    orders.forEach(function(order) {
        const row = document.createElement("tr");

        const info = getCustomerInfo(order);
        const items = Array.isArray(order.items) ? order.items : [];

        const productNames = items.map(function(item) {
            return escapeHTML(item.name || item.productName || "Product") +
                " × " + (Number(item.quantity) || 1);
        }).join(", ");

        const status = statuses.includes(order.status)
            ? order.status
            : "Pending";

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>

            <td>${escapeHTML(order.customer || info.name || "Customer")}</td>

            <td>${escapeHTML(info.phone || "-")}</td>

            <td>${escapeHTML(info.address || "-")}</td>

            <td>${productNames || "-"}</td>

            <td>${formatMoney(order.total)}</td>

            <td>${escapeHTML(order.date || "-")}</td>

            <td>
                <select class="order-status"
                    data-id="${escapeHTML(order.id)}">
                    ${statuses.map(function(value) {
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

        list.appendChild(row);
    });
}

/* ORDER STATISTICS */

function updateOrderStatistics() {
    document.getElementById("orders-total").textContent =
        orders.length;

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

/* CHANGE ORDER STATUS */

document.getElementById("order-list")
    .addEventListener("change", function(event) {

        if (!event.target.classList.contains("order-status")) {
            return;
        }

        const id = event.target.dataset.id;

        const order = orders.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!order) return;

        order.status = event.target.value;

        saveOrders();

        refreshAdmin();

        alert("Order status updated successfully!");
    });

/* CUSTOMER MANAGEMENT */

function displayCustomers() {
    const list = document.getElementById("customer-list");

    if (!list) return;

    list.innerHTML = "";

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

    const records = Array.from(customerMap.values());

    if (records.length === 0) {
        list.innerHTML =
            '<tr><td colspan="4">No customers available yet.</td></tr>';
        return;
    }

    records.forEach(function(customer) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.phone)}</td>
            <td>${escapeHTML(customer.address)}</td>
            <td>${customer.totalOrders}</td>
        `;

        list.appendChild(row);
    });
}

/* REFRESH EVERYTHING */

function refreshAdmin() {
    products = getStorage("freshGulitProducts");
    orders = getStorage("freshGulitOrders");
    customers = getStorage("freshGulitCustomers");

    displayProducts(
        document.getElementById("product-search").value
    );

    displayInventory();
    displayOrders();
    displayCustomers();
    updateDashboard();
}



refreshAdmin();
console.log("FreshGulit JavaScript is working!");

document.addEventListener("DOMContentLoaded", function () {
    alert("FreshGulit JavaScript connected successfully!");
});
