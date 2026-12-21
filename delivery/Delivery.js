
const deliveryAccounts = {
   david: { password: "David@123", name: "David", avatar: "D" },
    hana: { password: "Hana@456", name: "Hana", avatar: "H" },
    samuel: { password: "Samuel@789", name: "Samuel", avatar: "S" }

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


