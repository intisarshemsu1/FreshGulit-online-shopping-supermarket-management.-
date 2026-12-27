
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    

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


    

    const cartCount = document.getElementById("cart-count");

    let cartItems =
        Number(localStorage.getItem("freshGulitHomeCartCount")) || 0;

    function updateCartCounter() {

        if (cartCount) {
            cartCount.textContent = cartItems;
        }

        localStorage.setItem(
            "freshGulitHomeCartCount",
            cartItems
        );
    }

    updateCartCounter();


   

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-btn");

        if (!button) return;

        const productName =
            button.dataset.product || "Product";

        cartItems++;

        updateCartCounter();

        const originalText = button.textContent;

        button.textContent = "✓ Added!";
        button.disabled = true;

        alert(productName + " added to your cart!");

        setTimeout(function () {

            button.textContent = originalText;
            button.disabled = false;

        }, 1200);

    });


    // =================================
    // 4. SMART HOME HORIZONTAL SCROLL
    // =================================

    const scrollButtons =
        document.querySelectorAll(".scroll-btn");

    scrollButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.dataset.target;
            const direction = button.dataset.direction;

            const container =
                document.getElementById(targetId);

            if (!container) return;

            const distance = 480;

            container.scrollBy({
                left: direction === "right"
                    ? distance
                    : -distance,
                behavior: "smooth"
            });

        });

    });


    // =================================
    // 5. FEATURED PRODUCT SEARCH
    // =================================

    const productSearch =
        document.getElementById("productSearch");

    const noResults =
        document.getElementById("noResults");

    const featuredProducts =
        document.getElementById("featuredProducts");

    if (productSearch && featuredProducts) {

        productSearch.addEventListener("input", function () {

            const searchValue =
                productSearch.value.toLowerCase().trim();

            const cards =
                featuredProducts.querySelectorAll(".product-card");

            let visibleCount = 0;

            cards.forEach(function (card) {

                const productName =
                    (card.dataset.name ||
                    card.querySelector("h3").textContent)
                    .toLowerCase();

                const matches =
                    productName.includes(searchValue);

                card.style.display = matches ? "" : "none";

                if (matches) {
                    visibleCount++;
                }

            });

            if (noResults) {
                noResults.style.display =
                    visibleCount === 0 ? "block" : "none";
            }

        });
    }


   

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
