
const deliveryAccounts = {
    david: {
        password: "1234",
        name: "David",
        avatar: "D",
        stats: ["08", "03", "05"],
        message: "You have 3 pending deliveries today."
    },
    hana: {
        password: "1234",
        name: "Hana",
        avatar: "H",
        stats: ["06", "02", "04"],
        message: "You have 2 deliveries remaining today."
    },
    samuel: {
        password: "1234",
        name: "Samuel",
        avatar: "S",
        stats: ["10", "04", "06"],
        message: "You have 4 assigned orders to complete."
    }
};

function unlockDashboard() {
    const username = document.getElementById("driverUser").value.trim().toLowerCase();
    const password = document.getElementById("driverPass").value;
    const loginError = document.getElementById("loginError");
    const account = deliveryAccounts[username];

    if (!account || account.password !== password) {
        loginError.textContent = "Invalid delivery person or password!";
        return;
    }

    document.getElementById("driver-login-gate").style.display = "none";
    document.getElementById("driverName").textContent = account.name;
    document.getElementById("driverAvatar").textContent = account.avatar;
    document.getElementById("welcomeName").textContent = `Welcome Back, ${account.name}!`;
    document.getElementById("welcomeText").textContent = account.message;

    const statValues = document.querySelectorAll(".stat-card p");
    account.stats.forEach((value, index) => {
        if (statValues[index]) statValues[index].textContent = value;
    });
}


