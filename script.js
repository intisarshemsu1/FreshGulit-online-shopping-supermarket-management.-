const shopNowButton = document.getElementById("shop-now-btn");

shopNowButton.addEventListener("click", function() {
    window.location.href = "products.html";
});
const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function(card) {

    card.addEventListener("click", function() {

        const selectedCategory = this.dataset.category;

        localStorage.setItem("selectedCategory", selectedCategory);

    });

});
const searchButton = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");

searchButton.addEventListener("click", function() {

    const searchValue = searchInput.value.trim();

    if (searchValue === "") {
        alert("Please enter a product name!");
        return;
    }

    localStorage.setItem("searchProduct", searchValue);

    window.location.href = "products.html";

});


searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchButton.click();
    }
    function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    if (menu) {
        menu.classList.toggle("active");
    }
}

});
