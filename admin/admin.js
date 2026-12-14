if (sessionStorage.getItem("freshGulitAdminLoggedIn") !== "true") {
    window.location.replace("admin-login.html");
}
let products = JSON.parse(
    localStorage.getItem("freshGulitProducts")
) || [];

function saveProducts() {
    localStorage.setItem(
        "freshGulitProducts",
        JSON.stringify(products)
    );
}

function showSection(sectionId) {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");

    displayProducts();
    updateDashboard();
}

document.getElementById("product-form").addEventListener(
    "submit",
    function(event) {
        event.preventDefault();

        const name = document.getElementById("product-name").value.trim();
        const price = Number(document.getElementById("product-price").value);
        const stock = Number(document.getElementById("product-stock").value);

        if (!name || price <= 0 || stock < 0) {
            alert("Please enter valid product information.");
            return;
        }

        const product = {
            id: Date.now(),
            name: name,
            price: price,
            stock: stock
        };

        products.push(product);

        saveProducts();
        displayProducts();
        updateDashboard();

        this.reset();

        alert("Product added successfully!");
    }
);

function displayProducts() {
    const productList = document.getElementById("product-list");
    const inventoryList = document.getElementById("inventory-list");

    productList.innerHTML = "";
    inventoryList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${product.price.toFixed(2)} ETB</td>
                <td>${product.stock}</td>
                <td>
                    <button class="delete-button"
                        onclick="deleteProduct(${product.id})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        let status = product.stock <= 5
            ? "Low Stock"
            : "Available";

        inventoryList.innerHTML += `
            <tr>
                <td>${escapeHTML(product.name)}</td>
                <td>${product.stock}</td>
                <td>${status}</td>
            </tr>
        `;
    });
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(product => product.id !== id);

        saveProducts();
        displayProducts();
        updateDashboard();
    }
}

function updateDashboard() {
    document.getElementById("total-products").textContent =
        products.length;

    document.getElementById("total-orders").textContent = "0";

    document.getElementById("low-stock").textContent =
        products.filter(product => product.stock <= 5).length;
}

displayProducts();
updateDashboard();

