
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
    const addButtons = document.querySelectorAll(".add-btn");

    let cartItems = Number(localStorage.getItem("freshGulitHomeCartCount")) || 0;

    if (cartCount) {
        cartCount.textContent = cartItems;
    }

    addButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            cartItems++;

            localStorage.setItem("freshGulitHomeCartCount", cartItems);

            if (cartCount) {
                cartCount.textContent = cartItems;
            }

            const productName = button.dataset.product;

            button.textContent = "✓ Added!";

            alert(productName + " added to your cart!");

            setTimeout(function () {
                button.textContent = "+ Add to Cart";
            }, 1500);

        });

    });


    const productSearch = document.getElementById("productSearch");
    const productCards = document.querySelectorAll(".product-card");
    const noResults = document.getElementById("noResults");

    if (productSearch) {

        productSearch.addEventListener("input", function () {

            const searchValue = productSearch.value.toLowerCase().trim();

            let visibleProducts = 0;

            productCards.forEach(function (card) {

                const productName = card.dataset.name.toLowerCase();

                if (productName.includes(searchValue)) {
                    card.style.display = "";
                    visibleProducts++;
                } else {
                    card.style.display = "none";
                }

            });

            if (noResults) {
                noResults.style.display =
                    visibleProducts === 0 ? "block" : "none";
            }

        });

    }



    const newsletterForm = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("emailInput");
    const newsletterMessage = document.getElementById("newsletterMessage");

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
