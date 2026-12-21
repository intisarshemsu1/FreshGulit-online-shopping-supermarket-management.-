
const deliveryAccounts = {
   david: { password: "David@123", name: "David", avatar: "D" },
    hana: { password: "Hana@456", name: "Hana", avatar: "H" },
    samuel: { password: "Samuel@789", name: "Samuel", avatar: "S" }
 message: "Here is your delivery activity for today."
};
const defaultOrders = [
    {
        id: "1001", customer: "Abebe Kebede", phone: "0912345678",
        address: "Bole, Addis Ababa", total: 510, status: "Out for Delivery",
        date: "Dec 21, 2026", products: ["Coca-Cola × 2", "Shampoo × 1", "Juice × 1"]
    },
    {
        id: "1002", customer: "Hana Bekele", phone: "0923456789",
        address: "Saris, Addis Ababa", total: 350, status: "Assigned",
        date: "Dec 21, 2026", products: ["Shampoo × 1", "Body Lotion × 1"]
    },
    {
        id: "0998", customer: "Meron Ali", phone: "0934567890",
        address: "Piassa, Addis Ababa", total: 275, status: "Delivered",
        date: "Dec 20, 2026", products: ["Fresh milk × 2", "Bread × 1"]
    }
];
let currentAccount = null;
let orders = [];
function loadOrders() {
    const saved = localStorage.getItem("freshgulitDeliveryOrders");
    orders = saved ? JSON.parse(saved) : defaultOrders;
}
function saveOrders() {
    localStorage.setItem("freshgulitDeliveryOrders", JSON.stringify(orders));
}
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[character]));
}



function unlockDashboard() {
   function unlockDashboard(event) {
    if (event) event.preventDefault();
    const username = document.getElementById("driverUser").value.trim().toLowerCase();
    const password = document.getElementById("driverPass").value;
    const account = deliveryAccounts[username];
    const loginError = document.getElementById("loginError");
   

    if (!account || account.password !== password) {
        loginError.textContent = "Invalid delivery person or password.";
        return;
    }
      
    currentAccount = account;
    sessionStorage.setItem("freshgulitDeliveryUser", username);

       document.getElementById("driver-login-gate").style.display = "none";
    document.getElementById("driverPass").value = "";
    renderDashboard();
}
   function renderDashboard() {
    if (!currentAccount) return;

    document.getElementById("driverName").textContent = currentAccount.name;
    document.getElementById("driverAvatar").textContent = currentAccount.avatar;
    document.getElementById("welcomeName").textContent = `Welcome Back, ${currentAccount.name}!`;

    const pendingCount = orders.filter(order => order.status !== "Delivered").length;
    document.getElementById("assignedCount").textContent = orders.length;
    document.getElementById("pendingCount").textContent = pendingCount;
    document.getElementById("deliveredCount").textContent =
        orders.filter(order => order.status === "Delivered").length;
    const deliveryMessage = pendingCount === 0
        ? "You have no deliveries remaining today."
        : `You have ${pendingCount} pending ${pendingCount === 1 ? "delivery" : "deliveries"} today.`;
    document.getElementById("welcomeText").textContent =
        `${currentAccount.message} ${deliveryMessage}`;
    document.getElementById("profileName").textContent = currentAccount.name;
    document.getElementById("profileAvatar").textContent = currentAccount.avatar;

    renderOrders();
    renderHistory();
}}

    const statValues = document.querySelectorAll(".stat-card p");
    account.stats.forEach((value, index) => {
        if (statValues[index]) statValues[index].textContent = value;
    });
}


