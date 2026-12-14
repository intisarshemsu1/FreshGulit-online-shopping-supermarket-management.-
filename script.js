const shopNowButton = document.getElementById("shop-now-btn");
const categoryCards = document.querySelectorAll(".category-card");
const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const copyButton = document.getElementById("copyBtn");
const promoCode = document.getElementById("promoCode");

if (shopNowButton) {
    shopNowButton.addEventListener("click", function (event) {
        event.preventDefault();
        window.location.href = "products.html";
    });
}

categoryCards.forEach(function (card) {
    card.addEventListener("click", function () {
        localStorage.setItem("selectedCategory", this.dataset.category);
    });
});

function searchProducts() {
    if (!searchInput) return;

    const searchValue = searchInput.value.trim();

    if (!searchValue) {
        alert("Please enter a product name!");
        searchInput.focus();
        return;
    }

    localStorage.setItem("searchProduct", searchValue);
    window.location.href = "products.html";
}

if (searchButton && searchInput) {
    searchButton.addEventListener("click", searchProducts);

    searchInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventEvent();
            searchProducts();
        }
    });
}

function toggleMenu() {
    if (!navLinks || !menuButton) return;

    const isOpen = navLinks.classList.toggle("active");
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
}

async function copyPromo() {
    if (!promoCode || !copyButton) return;

    const code = promoCode.textContent.trim();

    try {
        await navigator.clipboard.writeText(code);
        copyButton.textContent = "✓ Copied!";
        copyButton.style.background = "#176b45";
    } catch (error) {
        copyButton.textContent = "Copy unavailable";
    }

    setTimeout(function () {
        copyButton.textContent = "Copy Code";
        copyButton.style.background = "#b51f32";
    }, 2000);
}

if (copyButton) {
    copyButton.addEventListener("click", copyPromo);
}

function updateCountdown() {
    const now = new Date();
    const nextChristmas = new Date(now.getFullYear(), 11, 25);

    if (now > nextChristmas) {
        nextChristmas.setFullYear(nextChristmas.getFullYear() + 1);
    }

    const remaining = nextChristmas.getTime() - now.getTime();

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining / 3600000) % 24);
    const minutes = Math.floor((remaining / 60000) % 60);
    const seconds = Math.floor((remaining / 1000) % 60);

    const values = { days, hours, minutes, seconds };

    Object.keys(values).forEach(function (id) {
        const element = document.getElementById(id);

        if (element) {
            element.textContent = String(values[id]).padStart(2, "0");
        }
    });
}

updateCountdown();
setInterval(updateCountdown, 1000);
