// ======================================
// FRESHGULIT ADMIN DASHBOARD
// ======================================


// 1. CHECK ADMIN LOGIN
if (sessionStorage.getItem("freshGulitAdminLoggedIn") !== "true") {
    window.location.replace("admin-login.html");
}


// 2. GET DATA FROM LOCAL STORAGE

let products = JSON.parse(
    localStorage.getItem("freshGulitProducts")
) || [];

let orders = JSON.parse(
    localStorage.getItem("freshGulitOrders")
) || [];

let customers = JSON.parse(
    localStorage.getItem("freshGulitCustomers")
) || [];


// 3. SAVE DATA FUNCTIONS

function saveProducts() {
    localStorage.setItem(
        "freshGulitProducts",
        JSON.stringify(products)
    );
}

function saveOrders() {
    localStorage.setItem(
        "freshGulitOrders",
        JSON.stringify(orders)
    );
}

function saveCustomers() {
    localStorage.setItem(
        "freshGulitCustomers",
        JSON.stringify(customers)
    );
}


// 4. HTML SECURITY FUNCTION

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[character];
    });
}


// 5. PAGE NAVIGATION

const navigationLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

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

        updateDashboard();
    });

});


// 6. PRODUCT MANAGEMENT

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


// SHOW PRODUCT FORM

if (addProductButton) {
    addProductButton.addEventListener("click", function() {

        productForm.reset();

        editProductId.value = "";

        formHeading.textContent = "Add New Product";

        productFormPanel.style.display = "block";

    });
}


// HIDE PRODUCT FORM

if (cancelProductButton) {
    cancelProductButton.addEventListener("click", function() {

        productForm.reset();

        editProductId.value = "";

        productFormPanel.style.display = "none";

    });
}


// ADD OR UPDATE PRODUCT

if (productForm) {

    productForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = productName.value.trim();

        const category = productCategory.value;

        const price = Number(productPrice.value);

        const stock = Number(productStock.value);

        if (!name || !category || price < 0 || stock < 0 ||
            !Number.isFinite(price) || !Number.isFinite(stock)) {

            alert("Please enter valid product information.");

            return;
        }

        const existingId = editProductId.value;

        if (existingId) {

            const product = products.find(function(item) {
                return String(item.id) === existingId;
            });

            if (product) {
                product.name = name;
                product.category = category;
                product.price = price;
                product.stock = stock;
            }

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

        updateDashboard();

        productForm.reset();

        editProductId.value = "";

        productFormPanel.style.display = "none";

    });

}


// DISPLAY PRODUCTS

function displayProducts() {

    if (!productList) return;

    productList.innerHTML = "";

    if (products.length === 0) {

        productList.innerHTML = `
            <tr>
                <td colspan="6">No products available.</td>
            </tr>
        `;

        return;
    }

    products.forEach(function(product) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category || "")}</td>
            <td>${Number(product.price).toFixed(2)} ETB</td>
            <td>${Number(product.stock)}</td>
            <td>
                ${Number(product.stock) <= 5
                    ? "Low Stock"
                    : "Available"}
            </td>
            <td>
                <button class="edit-product" data-id="${product.id}">
                    Edit
                </button>

                <button class="delete-product" data-id="${product.id}">
                    Delete
                </button>
            </td>
        `;

        productList.appendChild(row);

    });

}


// EDIT AND DELETE PRODUCTS

if (productList) {

    productList.addEventListener("click", function(event) {

        const id = event.target.dataset.id;

        if (!id) return;

        // EDIT PRODUCT

        if (event.target.classList.contains("edit-product")) {

            const product = products.find(function(item) {
                return String(item.id) === id;
            });

            if (!product) return;

            productName.value = product.name;

            productCategory.value = product.category || "";

            productPrice.value = product.price;

            productStock.value = product.stock;

            editProductId.value = product.id;

            formHeading.textContent = "Edit Product";

            productFormPanel.style.display = "block";

        }


        // DELETE PRODUCT

        if (event.target.classList.contains("delete-product")) {

            const confirmation = confirm(
                "Are you sure you want to delete this product?"
            );

            if (confirmation) {

                products = products.filter(function(item) {
                    return String(item.id) !== id;
                });

                saveProducts();

                displayProducts();

                updateDashboard();

            }

        }

    });

}


// 7. PRODUCT SEARCH

const productSearch = document.getElementById("product-search");

if (productSearch) {

    productSearch.addEventListener("input", function() {

        const searchText = productSearch.value.toLowerCase();

        const filteredProducts = products.filter(function(product) {

            return product.name.toLowerCase().includes(searchText) ||
                String(product.category || "").toLowerCase().includes(searchText);

        });

        if (!productList) return;

        productList.innerHTML = "";

        if (filteredProducts.length === 0) {
            productList.innerHTML = `
                <tr>
                    <td colspan="6">No matching products found.</td>
                </tr>
            `;
            return;
        }

        filteredProducts.forEach(function(product) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${escapeHTML(product.name)}</td>
                <td>${escapeHTML(product.category || "")}</td>
                <td>${Number(product.price).toFixed(2)} ETB</td>
                <td>${Number(product.stock)}</td>
                <td>${Number(product.stock) <= 5 ? "Low Stock" : "Available"}</td>
                <td>
                    <button class="edit-product" data-id="${product.id}">
                        Edit
                    </button>
                    <button class="delete-product" data-id="${product.id}">
                        Delete
                    </button>
                </td>
            `;

            productList.appendChild(row);

        });

    });

}


// 8. INVENTORY MANAGEMENT

function displayInventory() {

    const inventoryList = document.getElementById("inventory-list");

    if (!inventoryList) return;

    inventoryList.innerHTML = "";

    products.forEach(function(product) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category || "")}</td>
            <td>${Number(product.stock)}</td>
            <td>
                ${Number(product.stock) <= 5
                    ? "Restock Needed"
                    : "In Stock"}
            </td>
        `;

        inventoryList.appendChild(row);

    });

}


// 9. ORDER MANAGEMENT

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

        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer || "Customer")}</td>
            <td>${Number(order.total || 0).toFixed(2)} ETB</td>
            <td>
                <select class="order-status" data-id="${escapeHTML(order.id)}">
                    <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>Processing</option>
                    <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
                    <option value="Cancelled" ${order.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
                </select>
            </td>
            <td>${escapeHTML(order.date || "-")}</td>
        `;

        orderList.appendChild(row);

    });

}


// CHANGE ORDER STATUS

const orderListElement = document.getElementById("order-list");

if (orderListElement) {

    orderListElement.addEventListener("change", function(event) {

        if (event.target.classList.contains("order-status")) {

            const id = event.target.dataset.id;

            const order = orders.find(function(item) {
                return String(item.id) === id;
            });

            if (order) {

                order.status = event.target.value;

                saveOrders();

                updateDashboard();

                alert("Order status updated!");

            }

        }

    });

}


// 10. CUSTOMER MANAGEMENT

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
            <td>${escapeHTML(customer.name || "Customer")}</td>
            <td>${escapeHTML(customer.email || "-")}</td>
            <td>${escapeHTML(customer.phone || "-")}</td>
        `;

        customerList.appendChild(row);

    });

}


// 11. RECENT ORDERS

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
            <td>${Number(order.total || 0).toFixed(2)} ETB</td>
            <td>${escapeHTML(order.status || "Pending")}</td>
        `;

        recentOrders.appendChild(row);

    });

}


// 12. DASHBOARD STATISTICS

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

        if (order.status === "Cancelled") {
            return total;
        }

        return total + Number(order.total || 0);

    }, 0);


    if (totalProducts) {
        totalProducts.textContent = products.length;
    }

    if (totalOrders) {
        totalOrders.textContent = orders.length;
    }

    if (totalSales) {
        totalSales.textContent = sales.toFixed(2) + " ETB";
    }

    if (lowStock) {
        lowStock.textContent = lowStockProducts.length;
    }

    if (reportSales) {
        reportSales.textContent = sales.toFixed(2) + " ETB";
    }

}


// 13. LOGOUT

const logoutButton = document.getElementById("logout-btn");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        const confirmation = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmation) {

            sessionStorage.removeItem("freshGulitAdminLoggedIn");

            window.location.replace("admin-login.html");

        }

    });

}


// 14. INITIALIZE ADMIN DASHBOARD

function initializeAdminDashboard() {

    displayProducts();

    displayInventory();

    displayOrders();

    displayCustomers();

    displayRecentOrders();

    updateDashboard();

}

initializeAdminDashboard();
