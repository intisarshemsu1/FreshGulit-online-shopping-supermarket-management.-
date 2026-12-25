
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


   

    const smartHomeProducts = [

        {
            name: "Smart LED Bulb",
            price: 250,
            image: "img/smart-bulb.jpeg"
        },

        {
            name: "Smart Plug",
            price: 450,
            image: "img/smart-plug.jpeg"
        },

        {
            name: "Smart Security Camera",
            price: 2500,
            image: "img/smart-camera.jpeg"
        },

        {
            name: "Smart Speaker",
            price: 3500,
            image: "img/smart-speaker.jpeg"
        },

        {
            name: "Robot Vacuum Cleaner",
            price: 12000,
            image: "img/robot-vacuum.jpeg"
        },

        {
            name: "Smart Door Lock",
            price: 4500,
            image: "img/smart-lock.jpeg"
        },

        {
            name: "Smart Thermostat",
            price: 3200,
            image: "img/smart-thermostat.jpeg"
        },

        {
            name: "Smart Home Hub",
            price: 5500,
            image: "img/smart-hub.jpeg"
        }

    ];


    
    const smartHomeContainer =
        document.getElementById("smartHomeProducts");

    if (smartHomeContainer) {

        smartHomeProducts.forEach(function (product) {

            const card = document.createElement("div");

            card.className = "product-card";

            card.dataset.name = product.name;

            card.innerHTML = `
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <h3>${product.name}</h3>

                <p>${product.price.toLocaleString()} ETB</p>

                <button
                    class="add-btn"
                    data-product="${product.name}"
                    type="button"
                >
                    + Add to Cart
                </button>
            `;

            smartHomeContainer.appendChild(card);

        });
    }


    
    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-btn");

        if (!button) {
            return;
        }

        cartItems++;

        updateCartCounter();

        const productName =
            button.dataset.product || "Product";

        const originalText = button.textContent;

        button.textContent = "✓ Added!";

        button.disabled = true;

        alert(productName + " added to your cart!");

        setTimeout(function () {

            button.textContent = originalText;
            button.disabled = false;

        }, 1200);

    });


    

    const productSearch =
        document.getElementById("productSearch");

    const noResults =
        document.getElementById("noResults");

    function searchProducts() {

        if (!productSearch) {
            return;
        }

        const searchValue =
            productSearch.value.toLowerCase().trim();

        const productCards =
            document.querySelectorAll(".product-card");

        let visibleProducts = 0;

        productCards.forEach(function (card) {

            const productName =
                (
                    card.dataset.name ||
                    card.querySelector("h3")?.textContent ||
                    ""
                ).toLowerCase();

            const visible =
                productName.includes(searchValue);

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

    if (productSearch) {
        productSearch.addEventListener("input", searchProducts);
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

            if (emailInput && emailInput.value.trim() !== "") {

                newsletterMessage.textContent =
                    "🎄 Thank you for joining FreshGulit!";

                emailInput.value = "";

            }

        });

    }

});
