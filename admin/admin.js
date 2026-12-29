
"use strict";



function getStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data === null ? null : JSON.parse(data);
    } catch (error) {
        console.error("Storage error:", error);
        return null;
    }
}

function saveStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error("Could not save data:", error);
        alert("Unable to save data. Check browser storage.");
        return false;
    }
}

const defaultProducts = [
    { id: 1, name: "Banana", price: 80, category: "Produce", stock: 30, image: "img/banana..jpeg" },
    { id: 2, name: "Avocado", price: 60, category: "Produce", stock: 25, image: "img/Avocado.jpeg" },
    { id: 3, name: "Orange", price: 120, category: "Produce", stock: 40, image: "img/orange.jpeg" },
    { id: 4, name: "Tomato", price: 70, category: "Produce", stock: 35, image: "img/tomato.jpeg" },
    { id: 5, name: "Milk", price: 100, category: "Dairy", stock: 20, image: "img/milk.jpeg" }
];

if (getStorage("freshGulitProducts") === null) {
    saveStorage("freshGulitProducts", defaultProducts);
}

if (getStorage("freshGulitOrders") === null) {
    saveStorage("freshGulitOrders", []);
}

if (getStorage("freshGulitCustomers") === null) {
    saveStorage("freshGulitCustomers", []);
}

let products = [];
let orders = [];
let customers = [];

const LOW_STOCK_LIMIT = 5;

const ORDER_STATUSES = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled"
];

const DELIVERY_PERSONS = [
    { username: "david", name: "David" },
    { username: "hana", name: "Hana" },
    { username: "samuel", name: "Samuel" }
];



function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function(character) {
        const map = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return map[character];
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

function getCustomerName(order) {
    const info = getCustomerInfo(order);
    return order.customer || info.name || "Customer";
}

function getCustomerPhone(order) {
    const info = getCustomerInfo(order);
    return order.phone || info.phone || "-";
}

function getCustomerAddress(order) {
    const info = getCustomerInfo(order);
    return order.address || info.address || "-";
}

function getOrderItems(order) {
    return Array.isArray(order.items) ? order.items : [];
}

function getOrderStatus(order) {
    return order.status || "Pending";
}

function getOrderTotal(order) {
    return Number(order.total) || 0;
}

function saveProducts() {
    return saveStorage("freshGulitProducts", products);
}

function saveOrders() {
    return saveStorage("freshGulitOrders", orders);
}


function createAdminExtras() {

    const dashboard = document.getElementById("dashboard");
    const ordersPage = document.getElementById("orders");
    const customersPage = document.getElementById("customers");

    if (!dashboard || !ordersPage || !customersPage) return;

    if (!document.getElementById("weekly-sales-panel")) {
        dashboard.insertAdjacentHTML("beforeend", `
            <div class="panel" id="weekly-sales-panel">
                <h3>Weekly Sales Performance</h3>
                <p class="subtitle">Sales from Monday to Sunday this week.</p>
                <div id="weekly-sales-chart" class="weekly-chart"></div>
            </div>

            <div class="panel" id="top-products-panel">
                <h3>Top-Selling Products</h3>
                <p class="subtitle">Products ordered most frequently.</p>
                <div id="top-products-list" class="top-products-list"></div>
            </div>
        `);
    }


    const orderPanel = ordersPage.querySelector(".panel");

    if (orderPanel && !document.getElementById("order-search")) {
        const controls = document.createElement("div");
        controls.className = "management-controls";

        controls.innerHTML = `
            <input type="search"
                id="order-search"
                class="search-input"
                placeholder="Search order ID, customer or phone...">

            <select id="order-filter" class="filter-select">
                <option value="All">All Orders</option>
                <option value="Pending">Pending</option>
                <option value="Processing">Processing</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
            </select>
        `;

        orderPanel.insertBefore(controls, orderPanel.firstChild);
    }

    const customerPanel = customersPage.querySelector(".panel");

    if (customerPanel && !document.getElementById("customer-search")) {

        const summary = document.createElement("div");
        summary.className = "customer-summary";
        summary.id = "customer-summary";

        summary.innerHTML = `
            <div class="stat-card">
                <p>Total Customers</p>
                <h3 id="customer-total">0</h3>
            </div>
            <div class="stat-card">
                <p>Returning Customers</p>
                <h3 id="customer-returning">0</h3>
            </div>
            <div class="stat-card">
                <p>Customer Spending</p>
                <h3 id="customer-spending">ETB 0.00</h3>
            </div>
        `;

        customersPage.insertBefore(summary, customerPanel);

        const search = document.createElement("input");
        search.type = "search";
        search.id = "customer-search";
        search.className = "search-input";
        search.placeholder = "Search customer name or phone...";

        customerPanel.insertBefore(search, customerPanel.firstChild);
    }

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

        if (pageTitle) {
            pageTitle.textContent = link.textContent.trim();
        }

        refreshAdmin();

    });

});



function logoutAdmin() {
    sessionStorage.removeItem("freshGulitAdminLoggedIn");
    window.location.href = "admin-login.html";
}

document.getElementById("logout-btn")
    ?.addEventListener("click", logoutAdmin);

document.getElementById("settings-logout-btn")
    ?.addEventListener("click", logoutAdmin);


function updateDashboard() {

    const deliveredOrders = orders.filter(function(order) {
        return getOrderStatus(order) === "Delivered";
    });

    const totalSales = deliveredOrders.reduce(function(total, order) {
        return total + getOrderTotal(order);
    }, 0);

    const lowStock = products.filter(function(product) {
        return Number(product.stock) <= LOW_STOCK_LIMIT;
    }).length;

    document.getElementById("total-sales").textContent =
        formatMoney(totalSales);

    document.getElementById("total-orders").textContent =
        orders.length;

    document.getElementById("total-products").textContent =
        products.length;

    document.getElementById("low-stock").textContent =
        lowStock;

    document.getElementById("report-sales").textContent =
        formatMoney(totalSales);

    document.getElementById("report-orders").textContent =
        orders.length;

    document.getElementById("report-message").textContent =
        orders.length === 0
            ? "No orders have been placed yet."
            : "Your system currently has " + orders.length + " orders.";

    updateOrderStatistics();
    displayRecentOrders();
    displayWeeklySales();
    displayTopProducts();

}


function displayRecentOrders() {

    const list = document.getElementById("recent-orders-list");
    list.innerHTML = "";

    if (orders.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="4" class="empty-row">
                    No orders available yet. New orders will appear here.
                </td>
            </tr>
        `;
        return;
    }

    orders.slice().reverse().slice(0, 5).forEach(function(order) {

        const status = getOrderStatus(order);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(order.id || "-")}</td>
            <td>${escapeHTML(getCustomerName(order))}</td>
            <td>${formatMoney(getOrderTotal(order))}</td>
            <td>
                <span class="status-badge ${status.toLowerCase()}">
                    ${escapeHTML(status)}
                </span>
            </td>
        `;

        list.appendChild(row);

    });

}


function displayWeeklySales() {

    const chart = document.getElementById("weekly-sales-chart");
    if (!chart) return;

    const today = new Date();
    const day = today.getDay();

    const monday = new Date(today);
    monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
    monday.setHours(0, 0, 0, 0);

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const sales = days.map(function(name, index) {

        const date = new Date(monday);
        date.setDate(monday.getDate() + index);

        const amount = orders
            .filter(function(order) {
                if (getOrderStatus(order) !== "Delivered" || !order.date) {
                    return false;
                }

                const orderDate = new Date(order.date);
                return !isNaN(orderDate) &&
                    orderDate.toDateString() === date.toDateString();
            })
            .reduce(function(total, order) {
                return total + getOrderTotal(order);
            }, 0);

        return {
            day: name,
            amount: amount
        };

    });

    const maxSales = Math.max(...sales.map(function(item) {
        return item.amount;
    }), 1);

    chart.innerHTML = sales.map(function(item) {

        const height = item.amount === 0
            ? 3
            : Math.max(8, (item.amount / maxSales) * 150);

        return `
            <div class="chart-column">
                <span class="chart-value">${formatMoney(item.amount)}</span>
                <div class="chart-bar-area">
                    <div class="chart-bar" style="height:${height}px"></div>
                </div>
                <span class="chart-day">${item.day}</span>
            </div>
        `;

    }).join("");

}



function displayTopProducts() {

    const list = document.getElementById("top-products-list");
    if (!list) return;

    const salesMap = {};

    orders.forEach(function(order) {

        if (getOrderStatus(order) === "Cancelled") return;

        getOrderItems(order).forEach(function(item) {

            const name = item.name || item.productName || "Unknown Product";
            const quantity = Number(item.quantity) || 1;

            salesMap[name] = (salesMap[name] || 0) + quantity;

        });

    });

    const topProducts = Object.entries(salesMap)
        .sort(function(a, b) {
            return b[1] - a[1];
        })
        .slice(0, 5);

    if (topProducts.length === 0) {
        list.innerHTML = `
            <p class="empty-message">
                No product sales available yet.
                Products will appear here after customers place orders.
            </p>
        `;
        return;
    }

    list.innerHTML = topProducts.map(function(item, index) {

        return `
            <div class="top-product-row">
                <span class="product-rank">${index + 1}</span>
                <strong>${escapeHTML(item[0])}</strong>
                <span>${item[1]} sold</span>
            </div>
        `;

    }).join("");

}



const productForm = document.getElementById("product-form");
const addProductButton = document.getElementById("add-product-btn");
const cancelProductButton = document.getElementById("cancel-product-btn");
const productSearch = document.getElementById("product-search");

function clearProductForm() {
    productForm.reset();
    document.getElementById("product-id").value = "";
    document.getElementById("product-form-title").textContent = "Add New Product";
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

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("product-id").value;
    const name = document.getElementById("product-name").value.trim();
    const price = Number(document.getElementById("product-price").value);
    const category = document.getElementById("product-category").value;
    const stock = Number(document.getElementById("product-stock").value);
    const image = document.getElementById("product-image").value.trim();

    if (!name || !category || !Number.isFinite(price) ||
        !Number.isInteger(stock) || price < 0 || stock < 0) {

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

        Object.assign(product, {
            name: name,
            price: price,
            category: category,
            stock: stock,
            image: image
        });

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

    if (!saveProducts()) return;

    productForm.classList.add("hidden");
    clearProductForm();
    refreshAdmin();

    alert(id ? "Product updated successfully!" : "Product added successfully!");

});



function displayProducts(searchTerm = "") {

    const list = document.getElementById("product-list");
    list.innerHTML = "";

    const search = searchTerm.toLowerCase().trim();

    const filteredProducts = products.filter(function(product) {
        return String(product.name || "").toLowerCase().includes(search) ||
            String(product.category || "").toLowerCase().includes(search);
    });

    if (filteredProducts.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="5" class="empty-row">No products found.</td>
            </tr>
        `;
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
                    data-action="edit" data-id="${escapeHTML(product.id)}">
                    Edit
                </button>
                <button class="action-btn delete-btn"
                    data-action="delete" data-id="${escapeHTML(product.id)}">
                    Delete
                </button>
            </td>
        `;

        list.appendChild(row);

    });

}

productSearch.addEventListener("input", function(event) {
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

        if (!confirm("Are you sure you want to delete " + product.name + "?")) {
            return;
        }

        products = products.filter(function(item) {
            return String(item.id) !== String(id);
        });

        if (!saveProducts()) return;

        refreshAdmin();
        alert("Product deleted successfully!");

    }

});



function displayInventory() {

    const list = document.getElementById("inventory-list");
    list.innerHTML = "";

    if (products.length === 0) {
        list.innerHTML = `
            <tr><td colspan="4" class="empty-row">No inventory available.</td></tr>
        `;
        return;
    }

    products.forEach(function(product) {

        const stock = Number(product.stock) || 0;
        const low = stock <= LOW_STOCK_LIMIT;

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



function displayOrders() {

    const list = document.getElementById("order-list");
    list.innerHTML = "";

    const search = (document.getElementById("order-search")?.value || "")
        .toLowerCase().trim();

    const filter = document.getElementById("order-filter")?.value || "All";

    const filteredOrders = orders.filter(function(order) {

        const matchesSearch = [
            order.id,
            getCustomerName(order),
            getCustomerPhone(order)
        ].some(function(value) {
            return String(value || "").toLowerCase().includes(search);
        });

        const matchesStatus = filter === "All" ||
            getOrderStatus(order) === filter;

        return matchesSearch && matchesStatus;

    });

    if (filteredOrders.length === 0) {
        list.innerHTML = `
            <tr>
                 <td colspan="9" class="empty-row">
                    No matching orders found.
                </td>
            </tr>
        `;
        return;
    }

    filteredOrders.forEach(function(order) {

        const items = getOrderItems(order);

        const status = ORDER_STATUSES.includes(getOrderStatus(order))
            ? getOrderStatus(order)
            : "Pending";
 const deliveryPerson = DELIVERY_PERSONS.some(function(person) {
            return person.username === order.deliveryPerson;
        }) ? order.deliveryPerson : "";

        const row = document.createElement("tr");

        const productNames = items.map(function(item) {
            return escapeHTML(item.name || item.productName || "Product") +
                " × " + (Number(item.quantity) || 1);
        }).join(", ");

        row.innerHTML = `
            <td>${escapeHTML(order.id || "-")}</td>
            <td>${escapeHTML(getCustomerName(order))}</td>
            <td>${escapeHTML(getCustomerPhone(order))}</td>
            <td>${escapeHTML(getCustomerAddress(order))}</td>
            <td>${productNames || "-"}</td>
            <td>${formatMoney(getOrderTotal(order))}</td>
            <td>${escapeHTML(order.date || "-")}</td>
            <td>
                <select class="order-delivery-person" data-id="${escapeHTML(order.id)}"
                    aria-label="Assign delivery person for order ${escapeHTML(order.id)}">
                    <option value="" ${deliveryPerson === "" ? "selected" : ""}>Unassigned</option>
                    ${DELIVERY_PERSONS.map(function(person) {
                        return `
                            <option value="${person.username}" ${deliveryPerson === person.username ? "selected" : ""}>
                                ${person.name}
                            </option>
                        `;
                    }).join("")}
                </select>
            </td>
                <select class="order-status" data-id="${escapeHTML(order.id)}">
                    ${ORDER_STATUSES.map(function(value) {
                        return `
                            <option value="${value}" ${status === value ? "selected" : ""}>
                                ${value}
                            </option>
                        `;
                    }).join("")}
                </select>
                <button class="action-btn details-btn"
                    data-order-details="${escapeHTML(order.id)}">
                    Details
                </button>
            </td>
        `;

        list.appendChild(row);

    });

}



document.getElementById("order-list").addEventListener("click", function(event) {

    const button = event.target.closest("[data-order-details]");
    if (!button) return;

    const id = button.dataset.orderDetails;

    const order = orders.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!order) return;

    const items = getOrderItems(order);

    const itemText = items.map(function(item) {
        return (item.name || item.productName || "Product") +
            " × " + (Number(item.quantity) || 1);
    }).join("\n");

    alert(
        "ORDER DETAILS\n\n" +
        "Order ID: " + (order.id || "-") + "\n" +
        "Customer: " + getCustomerName(order) + "\n" +
        "Phone: " + getCustomerPhone(order) + "\n" +
        "Address: " + getCustomerAddress(order) + "\n" +
        "Date: " + (order.date || "-") + "\n" +
        "Products:\n" + (itemText || "No items recorded") + "\n\n" +
        "Total: " + formatMoney(order.total) + "\n" +
        "Status: " + getOrderStatus(order)
    );

});



function updateOrderStatistics() {

    document.getElementById("orders-total").textContent = orders.length;

    document.getElementById("orders-pending").textContent =
        orders.filter(function(order) {
            return getOrderStatus(order) === "Pending";
        }).length;

    document.getElementById("orders-processing").textContent =
        orders.filter(function(order) {
            return getOrderStatus(order) === "Processing";
        }).length;

    document.getElementById("orders-delivered").textContent =
        orders.filter(function(order) {
            return getOrderStatus(order) === "Delivered";
        }).length;

}


document.getElementById("order-list").addEventListener("change", function(event) {

   
    if (event.target.classList.contains("order-delivery-person")) {
        const id = event.target.dataset.id;
        const order = orders.find(function(item) {
            return String(item.id) === String(id);
        });

        if (!order) return;

        order.deliveryPerson = event.target.value;

        if (!saveOrders()) return;

        refreshAdmin();
        return;
    }
    const id = event.target.dataset.id;

    const order = orders.find(function(item) {
        return String(item.id) === String(id);
    });

    if (!order) return;

    order.status = event.target.value;

    if (!saveOrders()) return;

    refreshAdmin();

    alert("Order status updated successfully!");

});



document.addEventListener("input", function(event) {
    if (event.target.id === "order-search") {
        displayOrders();
    }

    if (event.target.id === "customer-search") {
        displayCustomers();
    }
});

document.addEventListener("change", function(event) {
    if (event.target.id === "order-filter") {
        displayOrders();
    }
});


function displayCustomers() {

    const list = document.getElementById("customer-list");
    list.innerHTML = "";

    const search = (document.getElementById("customer-search")?.value || "")
        .toLowerCase().trim();

    const customerMap = new Map();

    orders.forEach(function(order) {

        const name = getCustomerName(order);
        const phone = getCustomerPhone(order);
        const address = getCustomerAddress(order);

        const key = phone !== "-"
            ? phone
            : name.toLowerCase();

        if (!customerMap.has(key)) {
            customerMap.set(key, {
                name: name,
                phone: phone,
                address: address,
                totalOrders: 0,
                totalSpent: 0
            });
        }

        const customer = customerMap.get(key);

        customer.totalOrders++;

        if (getOrderStatus(order) === "Delivered") {
            customer.totalSpent += getOrderTotal(order);
        }

        if (customer.address === "-" && address !== "-") {
            customer.address = address;
        }

    });

    const records = Array.from(customerMap.values());

    const totalCustomers = records.length;

    const returningCustomers = records.filter(function(customer) {
        return customer.totalOrders > 1;
    }).length;

    const totalSpending = records.reduce(function(total, customer) {
        return total + customer.totalSpent;
    }, 0);

    document.getElementById("customer-total").textContent = totalCustomers;
    document.getElementById("customer-returning").textContent = returningCustomers;
    document.getElementById("customer-spending").textContent =
        formatMoney(totalSpending);

    const filteredCustomers = records.filter(function(customer) {
        return customer.name.toLowerCase().includes(search) ||
            customer.phone.toLowerCase().includes(search);
    });

    if (filteredCustomers.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="5" class="empty-row">
                    No matching customers found.
                </td>
            </tr>
        `;
        return;
    }

    filteredCustomers.forEach(function(customer) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.phone)}</td>
            <td>${escapeHTML(customer.address)}</td>
            <td>${customer.totalOrders}</td>
            <td>
                <button class="action-btn details-btn"
                    data-customer-name="${escapeHTML(customer.name)}"
                    data-customer-phone="${escapeHTML(customer.phone)}">
                    View Details
                </button>
            </td>
        `;

        list.appendChild(row);

    });

}



document.getElementById("customer-list").addEventListener("click", function(event) {

    const button = event.target.closest("[data-customer-phone]");
    if (!button) return;

    const phone = button.dataset.customerPhone;
    const name = button.dataset.customerName;

    const customerOrders = orders.filter(function(order) {
        return getCustomerPhone(order) === phone &&
            getCustomerName(order) === name;
    });

    const delivered = customerOrders.filter(function(order) {
        return getOrderStatus(order) === "Delivered";
    });

    const spending = delivered.reduce(function(total, order) {
        return total + getOrderTotal(order);
    }, 0);

    alert(
        "CUSTOMER DETAILS\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Total Orders: " + customerOrders.length + "\n" +
        "Delivered Orders: " + delivered.length + "\n" +
        "Total Spending: " + formatMoney(spending)
    );

});



function refreshAdmin() {

    products = getStorage("freshGulitProducts") || [];
    orders = getStorage("freshGulitOrders") || [];
    customers = getStorage("freshGulitCustomers") || [];

    displayProducts(productSearch.value);
    displayInventory();
    displayOrders();
    displayCustomers();
    updateDashboard();

}


createAdminExtras();
refreshAdmin();

console.log("FreshGulit Admin Dashboard loaded successfully!");
