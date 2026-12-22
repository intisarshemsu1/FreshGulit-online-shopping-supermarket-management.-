
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE MENU
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("show");
            });
        });
    }

    // HOME CART COUNTER
    const cartCount = document.getElementById("cart-count");

    let cartItems =
        Number(localStorage.getItem("freshGulitHomeCartCount")) || 0;

    if (cartCount) {
        cartCount.textContent = cartItems;
    }

    document.querySelectorAll(".add-btn").forEach(function (button) {

        button.addEventListener("click", function () {

            cartItems++;

            localStorage.setItem(
                "freshGulitHomeCartCount",
                cartItems
            );

            if (cartCount) {
                cartCount.textContent = cartItems;
            }

            const productName = button.dataset.product || "Product";

            button.textContent = "✓ Added!";

            alert(productName + " added to your cart!");

            setTimeout(function () {
                button.textContent = "+ Add to Cart";
            }, 1500);

        });

    });

    // PRODUCT SEARCH
    const productSearch = document.getElementById("productSearch");
    const productCards = document.querySelectorAll(".product-card");
    const noResults = document.getElementById("noResults");

    if (productSearch) {

        function searchProducts() {

            const searchValue =
                productSearch.value.toLowerCase().trim();

            let visibleProducts = 0;

            productCards.forEach(function (card) {

                const productName =
                    (card.dataset.name || "").toLowerCase();

                const visible = productName.includes(searchValue);

                card.style.display = visible ? "" : "none";

                if (visible) {
                    visibleProducts++;
                }

            });

            if (noResults) {
                noResults.style.display =
                    visibleProducts === 0 ? "block" : "none";
            }
        }

        productSearch.addEventListener("input", searchProducts);
    }

    // NEWSLETTER
    const newsletterForm =
        document.getElementById("newsletterForm");

    const emailInput =
        document.getElementById("emailInput");

    const newsletterMessage =
        document.getElementById("newsletterMessage");

    if (newsletterForm) {

        newsletterForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (emailInput.value.trim() !== "") {

                newsletterMessage.textContent =
                    "🎄 Thank you for joining FreshGulit!";

                emailInput.value = "";

            }

        });

    }

});
