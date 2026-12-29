
const deliveryAccounts = {
   david: { password: "David@123", name: "David", avatar: "D"},
    hana: { password: "Hana@456", name: "Hana", avatar: "H"},
    samuel: { password: "Samuel@789", name: "Samuel", avatar: "S"},
 
};
const defaultOrders = [
    {
        id: "1001",
        customer: "Abebe Kebede",
        phone: "0912345678",
        address: "Bole, Addis Ababa",
        total: 510,
        status: "Out for Delivery",
        deliveryPerson: "david",
        date: "Dec 21, 2026",
        products: ["Coca-Cola × 2", "Shampoo × 1", "Juice × 1"]
       
    },
    {
         id: "1002",
        customer: "Hana Bekele",
        phone: "0923456789",
        address: "Saris, Addis Ababa",
        total: 350,
        status: "Assigned",
        deliveryPerson: "hana",
        date: "Dec 21, 2026",
        products: ["Shampoo × 1", "Body Lotion × 1"]
    },
    {
        id: "0998",
        customer: "Meron Ali",
        phone: "0934567890",
        address: "Piassa, Addis Ababa",
        total: 275,
        status: "Delivered",
        deliveryPerson: "samuel",
        date: "Dec 20, 2026",
        products: ["Fresh milk × 2", "Bread × 1"]
    }
];
let currentAccount = null;
let currentUsername = null;
let orders = [];

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
         "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    }[character]));
}



function loadOrders() {
    
    try {
        const saved = localStorage.getItem("freshgulitDeliveryOrders");
        const parsed = saved ? JSON.parse(saved) : null;
        orders = Array.isArray(parsed) ? parsed : defaultOrders.map(order => ({ ...order }));
    } catch (error) {
        console.error("Could not load delivery orders.", error);
        orders = defaultOrders.map(order => ({ ...order }));
     }

    try {
        const savedStoreOrders = JSON.parse(localStorage.getItem("freshGulitOrders") || "[]");
        if (Array.isArray(savedStoreOrders)) {
            savedStoreOrders.forEach(order => {
                if (!order || order.id === undefined || order.id === null) return;

                const customerInfo = order.customerInfo || {};
                const products = Array.isArray(order.items)
                    ? order.items.map(item => {
                        if (typeof item === "string") return item;
                        if (!item || !item.name) return "";
                        const quantity = Number(item.quantity) || 1;
                        return `${item.name} × ${quantity}`;
                    }).filter(Boolean)
                    : Array.isArray(order.products) ? order.products : [];

                const deliveryOrder = {
                    id: String(order.id),
                    deliveryPerson: String(order.deliveryPerson || ""),
                    customer: String(customerInfo.name || order.customerName || order.customer || "Customer"),
                    phone: String(customerInfo.phone || order.phone || ""),
                    address: String(customerInfo.address || order.address || ""),
                    total: Number(order.total) || 0,
                    status: order.status === "Delivered" ? "Delivered" :
                        order.status === "Out for Delivery" ? "Out for Delivery" : "Assigned",
                    date: String(order.date || new Date().toISOString().slice(0, 10)),
                    products
                };

                const existingIndex = orders.findIndex(savedOrder =>
                    String(savedOrder.id) === deliveryOrder.id
                );

                if (existingIndex === -1) {
                    orders.push(deliveryOrder);
                } else if (orders[existingIndex].status !== "Delivered") {
                    orders[existingIndex] = {
                        ...deliveryOrder,
                        status: orders[existingIndex].status
                    };
                }
            });
        }
    } catch (error) {
        console.error("Could not load store orders for delivery.", error);
    }

    defaultOrders.forEach(defaultOrder => {
        const existingOrder = orders.find(order =>
            String(order.id) === String(defaultOrder.id)
        );

        if (!existingOrder && defaultOrder.status === "Delivered") {
            orders.push({ ...defaultOrder });
        } else if (existingOrder && !existingOrder.deliveryPerson) {
            existingOrder.deliveryPerson = defaultOrder.deliveryPerson;
        }
    });
}

function saveOrders() {
    localStorage.setItem("freshgulitDeliveryOrders", JSON.stringify(orders));
}
   function renderDashboard() {
    if (!currentAccount) return;

    document.getElementById("driverName").textContent = currentAccount.name;
    document.getElementById("driverAvatar").textContent = currentAccount.avatar;
      document.getElementById("profileName").textContent = currentAccount.name;
    document.getElementById("profileAvatar").textContent = currentAccount.avatar;
    document.getElementById("welcomeName").textContent = `Welcome Back, ${currentAccount.name}!`;

     const driverOrders = getCurrentDriverOrders();
     const delivered = driverOrders.filter(order => order.status === "Delivered").length;
     const pending = driverOrders.filter(order => order.status !== "Delivered").length;
     document.getElementById("assignedCount").textContent = driverOrders.length;
     document.getElementById("pendingCount").textContent = pending;
     document.getElementById("deliveredCount").textContent = delivered;
     document.getElementById("welcomeText").textContent =
         driverOrders.length === 0
             ? "No deliveries have been assigned to you yet."
             : pending === 0
                 ? "You have no deliveries remaining today."
            : `You have ${pending} pending ${pending === 1 ? "delivery" : "deliveries"} today.`;

    renderOrders();
    renderHistory();
}

function getCurrentDriverOrders() {
    return orders.filter(order => order.deliveryPerson === currentUsername);
}

function openView(viewName, updateHash) {
    const views = {
        dashboard: { id: "dashboardView", title: "Delivery Dashboard" },
        orders: { id: "ordersView", title: "My Deliveries" },
        history: { id: "historyView", title: "Delivery History" },
        profile: { id: "profileView", title: "My Profile" }
    };
    const selectedView = views[viewName] ? viewName : "dashboard";

    document.querySelectorAll(".app-view").forEach(view => {
        view.classList.toggle("active-view", view.id === views[selectedView].id);
    });
    document.getElementById("pageTitle").textContent = views[selectedView].title;
    document.querySelectorAll(".sidebar [data-view]").forEach(link => {
        const isActive = link.dataset.view === selectedView;
        link.classList.toggle("active", isActive);
        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    window.addEventListener("storage", event => {
        if (event.key !== "freshGulitOrders" && event.key !== "freshgulitDeliveryOrders") return;
        loadOrders();
        renderDashboard();
    });

    if (updateHash && window.location.hash !== `#${selectedView}`) {
        window.location.hash = selectedView;
    }
}

function renderOrders() {
    const filterElement = document.getElementById("orderFilter");
    const filter = filterElement ? filterElement.value : "all";
    const activeOrders = getCurrentDriverOrders().filter(order => order.status !== "Delivered");
    const filtered = filter === "all"
        ? activeOrders
        : activeOrders.filter(order => order.status === filter);

    document.getElementById("ordersList").innerHTML = filtered.length
        ? filtered.map(order => `
            <article class="order-card">
                <div class="order-header">
                    <h3>Order #${escapeHtml(order.id)}</h3>
                    <span class="status ${order.status === "Assigned" ? "pending" : "delivering"}">
                        ${escapeHtml(order.status)}
                    </span>
                </div>
                <div class="order-info">
                    <p><strong>Customer:</strong> ${escapeHtml(order.customer)}</p>
                    <p><strong>Phone:</strong> <a href="tel:${escapeHtml(order.phone)}">${escapeHtml(order.phone)}</a></p>
                    <p><strong>Address:</strong> ${escapeHtml(order.address)}</p>
                    <p><strong>Total:</strong> ${escapeHtml(order.total)} ETB</p>
                </div>
                <div class="order-details">
                    <div>
                        <h4>Products</h4>
                        ${order.products.map(product => `<p>${escapeHtml(product)}</p>`).join("")}
                    </div>
                    <div class="order-actions">
                           <button type="button" class="details-btn" data-action="details" data-id="${escapeHtml(order.id)}">View Details</button>
                        ${order.status === "Assigned"
                            ? `<button type="button" class="details-btn" data-action="start" data-id="${escapeHtml(order.id)}">Start Delivery</button>`
                            : `<button type="button" class="details-btn" data-action="delivered" data-id="${escapeHtml(order.id)}">Mark Delivered</button>`}
                    </div>
                </div>
            </article>
        `).join("")
        : `<div class="empty-state">No deliveries match this filter.</div>`;
}
   
function renderHistory() {
    const delivered = getCurrentDriverOrders().filter(order => order.status === "Delivered");
    document.getElementById("historyTable").innerHTML = delivered.length
        ? `<table>
            <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Location</th><th>Date</th><th>Status</th></tr>
            </thead>
            <tbody>
                ${delivered.map(order => `
                    <tr>
                        <td>#${escapeHtml(order.id)}</td>
                        <td>${escapeHtml(order.customer)}</td>
                        <td>${escapeHtml(order.address)}</td>
                        <td>${escapeHtml(order.date)}</td>
                        <td class="delivered">Delivered</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>`
         : '<div class="empty-state">No completed deliveries yet.</div>';
}

   function openOrderDetails(orderId) {
    const order = getCurrentDriverOrders().find(item => item.id === orderId);
    if (!order) return;

    document.getElementById("modalTitle").textContent = `Order #${order.id}`;
    document.getElementById("modalContent").innerHTML = `
        <p><strong>Customer:</strong> ${escapeHtml(order.customer)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(order.phone)}</p>
        <p><strong>Address:</strong> ${escapeHtml(order.address)}</p>
        <p><strong>Payment total:</strong> ${escapeHtml(order.total)} ETB</p>
        <h3>Products</h3>
        ${order.products.map(product => `<p>${escapeHtml(product)}</p>`).join("")}`;
    document.getElementById("orderModal").hidden = false;
}
   function updateOrderStatus(orderId, status) {
   if (status === "Delivered" &&
        !window.confirm(`Mark order #${orderId} as delivered?`)) {
        return;
    }

    const order = getCurrentDriverOrders().find(item => item.id === orderId);
    if (!order) return;

    order.status = status;
    if (status === "Delivered") {
        order.date = new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric"
        });
    }
    saveOrders();
    renderDashboard();
}
function unlockDashboard(event) {
    if (event) event.preventDefault();

    const username = document.getElementById("driverUser").value.trim().toLowerCase();
    const password = document.getElementById("driverPass").value;
    const account = deliveryAccounts[username];
    const loginError = document.getElementById("loginError");
  if (!username) {
        loginError.textContent = "Please enter your name.";
        return;
    }
    if (!account || account.password !== password) {
        loginError.textContent = "Invalid delivery person or password.";
        return;
    }

    currentAccount = account;
    currentUsername = username;
    sessionStorage.setItem("freshgulitDeliveryUser", username);
    document.getElementById("driver-login-gate").style.display = "none";
    document.getElementById("driverPass").value = "";
    document.getElementById("driverUser").value = "";
    loginError.textContent = "";
    renderDashboard();
}

function logout() {
    sessionStorage.removeItem("freshgulitDeliveryUser");
    currentAccount = null;
    currentUsername = null;
    document.getElementById("driver-login-gate").style.display = "flex";
    document.getElementById("loginError").textContent = "";
}
   
document.addEventListener("DOMContentLoaded", () => {
    loadOrders();

    document.getElementById("driverLoginForm").addEventListener("submit", unlockDashboard);
    document.getElementById("logoutBtn").addEventListener("click", event => {
        event.preventDefault();
        logout();
    });
    document.getElementById("orderFilter").addEventListener("change", renderOrders);
    document.querySelectorAll(".sidebar [data-view]").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
                openView(link.dataset.view, true);
        });
    });
    document.getElementById("closeModal").addEventListener("click", () => {
        document.getElementById("orderModal").hidden = true;
    });
    document.getElementById("orderModal").addEventListener("click", event => {
        if (event.target.id === "orderModal") event.target.hidden = true;
    });
    document.getElementById("ordersList").addEventListener("click", event => {
        const button = event.target.closest("[data-action]");
        if (!button) return;
        if (button.dataset.action === "details") openOrderDetails(button.dataset.id);
        if (button.dataset.action === "start") updateOrderStatus(button.dataset.id, "Out for Delivery");
        if (button.dataset.action === "delivered") updateOrderStatus(button.dataset.id, "Delivered");
    });

const savedUsername = sessionStorage.getItem("freshgulitDeliveryUser");
    if (savedUsername && deliveryAccounts[savedUsername]) {
        currentAccount = deliveryAccounts[savedUsername];
    currentUsername = savedUsername;
        document.getElementById("driver-login-gate").style.display = "none";
        renderDashboard();
    }
      const initialView = window.location.hash.slice(1);
    if (["dashboard", "orders", "history", "profile"].includes(initialView)) {
        openView(initialView);
    }
});

    
   


