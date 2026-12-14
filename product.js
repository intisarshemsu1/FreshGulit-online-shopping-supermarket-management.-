const products = [

    {name:"Banana", price:80, category:"Produce", image:"img/banana.jpeg"},
    {name:"Avocado", price:60, category:"Produce", image:"img/avocado.jpeg"},
    {name:"Orange", price:120, category:"Produce", image:"img/orange.jpeg"},
    {name:"Tomato", price:70, category:"Produce", image:"img/tomato.jpeg"},
    {name:"Carrot", price:65, category:"Produce", image:"img/carrot.jpeg"},
    {name:"Potato", price:55, category:"Produce", image:"img/potato.jpeg"},
    {name:"Apple", price:180, category:"Produce", image:"img/apple.jpeg"},
    {name:"Onion", price:90, category:"Produce", image:"img/onion.jpeg"},
    {name:"Cabbage", price:75, category:"Produce", image:"img/cabbage.jpeg"},
    {name:"Mango", price:150, category:"Produce", image:"img/mango.jpeg"},

    {name:"Fresh Milk", price:100, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Yogurt", price:90, category:"Dairy", image:"img/yogurt.jpeg"},
    {name:"Cheese", price:250, category:"Dairy", image:"img/cheese.jpeg"},
    {name:"Butter", price:180, category:"Dairy", image:"img/butter.jpeg"},
    {name:"Cream", price:160, category:"Dairy", image:"img/cream.jpeg"},
    {name:"Strawberry Yogurt", price:110, category:"Dairy", image:"img/strawberry-yogurt.jpeg"},
    {name:"Mozzarella Cheese", price:300, category:"Dairy", image:"img/mozzarella.jpeg"},
    {name:"Powdered Milk", price:220, category:"Dairy", image:"img/powdered-milk.jpeg"},
    {name:"Ice Cream", price:200, category:"Dairy", image:"img/ice-cream.jpeg"},
    {name:"Condensed Milk", price:170, category:"Dairy", image:"img/condensed-milk.jpeg"},

    {name:"Chicken Breast", price:450, category:"Meat", image:"img/chicken-breast.jpeg"},
    {name:"Whole Chicken", price:700, category:"Meat", image:"img/whole-chicken.jpeg"},
    {name:"Beef", price:550, category:"Meat", image:"img/beef.jpeg"},
    {name:"Minced Beef", price:500, category:"Meat", image:"img/minced-beef.jpeg"},
    {name:"Fish Fillet", price:400, category:"Meat", image:"img/fish-fillet.jpeg"},
    {name:"Tilapia", price:350, category:"Meat", image:"img/tilapia.jpeg"},
    {name:"Chicken Wings", price:380, category:"Meat", image:"img/chicken-wings.jpeg"},
    {name:"Beef Sausage", price:300, category:"Meat", image:"img/beef-sausage.jpeg"},
    {name:"Lamb Meat", price:650, category:"Meat", image:"img/lamb-meat.jpeg"},
    {name:"Chicken Drumsticks", price:420, category:"Meat", image:"img/chicken-drumsticks.jpeg"},

    {name:"White Bread", price:30, category:"Bakery", image:"img/white-bread.jpeg"},
    {name:"Brown Bread", price:45, category:"Bakery", image:"img/brown-bread.jpeg"},
    {name:"Croissant", price:80, category:"Bakery", image:"img/croissant.jpeg"},
    {name:"Doughnut", price:100, category:"Bakery", image:"img/doughnut.jpeg"},
    {name:"Cupcake", price:110, category:"Bakery", image:"img/cupcake.jpeg"},
    {name:"Cookies", price:150, category:"Bakery", image:"img/cookies.jpeg"},
    {name:"Chocolate Cake", price:250, category:"Bakery", image:"img/chocolate-cake.jpeg"},
    {name:"Baguette", price:90, category:"Bakery", image:"img/baguette.jpeg"},
    {name:"Banana Bread", price:120, category:"Bakery", image:"img/banana-bread.jpeg"},
    {name:"Muffin", price:85, category:"Bakery", image:"img/muffin.jpeg"},

    {name:"Rice", price:180, category:"Pantry", image:"img/rice.jpeg"},
    {name:"Pasta", price:120, category:"Pantry", image:"img/pasta.jpeg"},
    {name:"Macaroni", price:110, category:"Pantry", image:"img/macaroni.jpeg"},
    {name:"Cooking Oil", price:250, category:"Pantry", image:"img/cooking-oil.jpeg"},
    {name:"Sugar", price:100, category:"Pantry", image:"img/sugar.jpeg"},
    {name:"Flour", price:90, category:"Pantry", image:"img/flour.jpeg"},
    {name:"Red Lentils", price:140, category:"Pantry", image:"img/red-lentils.jpeg"},
    {name:"Chickpeas", price:130, category:"Pantry", image:"img/chickpeas.jpeg"},
    {name:"Spaghetti", price:125, category:"Pantry", image:"img/spaghetti.jpeg"},
    {name:"Salt", price:35, category:"Pantry", image:"img/salt.jpeg"},

    {name:"Bottled Water", price:25, category:"Drinks", image:"img/bottled-water.jpeg"},
    {name:"Orange Juice", price:100, category:"Drinks", image:"img/orange-juice.jpeg"},
    {name:"Mango Juice", price:110, category:"Drinks", image:"img/mango-juice.jpeg"},
    {name:"Apple Juice", price:120, category:"Drinks", image:"img/apple-juice.jpeg"},
    {name:"Coca-Cola", price:45, category:"Drinks", image:"img/coca-cola.jpeg"},
    {name:"Sprite", price:45, category:"Drinks", image:"img/sprite.jpeg"},
    {name:"Mineral Water", price:40, category:"Drinks", image:"img/mineral-water.jpeg"},
    {name:"Coffee", price:180, category:"Drinks", image:"img/coffee.jpeg"},
    {name:"Tea", price:100, category:"Drinks", image:"img/tea.jpeg"},
    {name:"Chocolate Drink", price:130, category:"Drinks", image:"img/chocolate-drink.jpeg"},


    {name:"Potato Chips", price:50, category:"Snacks", image:"img/potato-chips.jpeg"},
    {name:"Popcorn", price:60, category:"Snacks", image:"img/popcorn.jpeg"},
    {name:"Chocolate Bar", price:90, category:"Snacks", image:"img/chocolate-bar.jpeg"},
    {name:"Biscuits", price:70, category:"Snacks", image:"img/biscuits.jpeg"},
    {name:"Crackers", price:65, category:"Snacks", image:"img/crackers.jpeg"},
    {name:"Peanuts", price:80, category:"Snacks", image:"img/peanuts.jpeg"},
    {name:"Candy", price:40, category:"Snacks", image:"img/candy.jpeg"},
    {name:"Cashew Nuts", price:180, category:"Snacks", image:"img/cashew-nuts.jpeg"},
    {name:"Cookies", price:100, category:"Snacks", image:"img/snack-cookies.jpeg"},
    {name:"Granola Bar", price:85, category:"Snacks", image:"img/granola-bar.jpeg"},

    {name:"Face Wash", price:250, category:"Skincare", image:"img/face-wash.jpeg"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/moisturizer.jpeg"},
    {name:"Sunscreen", price:450, category:"Skincare", image:"img/sunscreen.jpeg"},
    {name:"Body Lotion", price:280, category:"Skincare", image:"img/body-lotion.jpeg"},
    {name:"Facial Cleanser", price:320, category:"Skincare", image:"img/facial-cleanser.jpeg"},
    {name:"Lip Balm", price:120, category:"Skincare", image:"img/lip-balm.jpeg"},
    {name:"Face Serum", price:500, category:"Skincare", image:"img/face-serum.jpeg"},
    {name:"Toner", price:350, category:"Skincare", image:"img/toner.jpeg"},
    {name:"Hand Cream", price:180, category:"Skincare", image:"img/hand-cream.jpeg"},
    {name:"Aloe Vera Gel", price:220, category:"Skincare", image:"img/aloe-vera-gel.jpeg"},

    {name:"Laundry Detergent", price:180, category:"Household", image:"img/laundry-detergent.jpeg"},
    {name:"Dishwashing Liquid", price:100, category:"Household", image:"img/dishwashing-liquid.jpeg"},
    {name:"Bar Soap", price:35, category:"Household", image:"img/bar-soap.jpeg"},
    {name:"Toilet Cleaner", price:150, category:"Household", image:"img/toilet-cleaner.jpeg"},
    {name:"Tissue Paper", price:80, category:"Household", image:"img/tissue-paper.jpeg"},
    {name:"Floor Cleaner", price:130, category:"Household", image:"img/floor-cleaner.jpeg"},
    {name:"Sponge", price:30, category:"Household", image:"img/sponge.jpeg"},
    {name:"Bleach", price:90, category:"Household", image:"img/bleach.jpeg"},
    {name:"Garbage Bags", price:70, category:"Household", image:"img/garbage-bags.jpeg"},
    {name:"Air Freshener", price:160, category:"Household", image:"img/air-freshener.jpeg"}

];


const productList = document.getElementById("product-list");
const categoryButtons = document.querySelectorAll(".category-btn");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");
const categoryTitle = document.getElementById("category-title");
const productCount = document.getElementById("product-count");
const noProducts = document.getElementById("no-products");


let cartItems = JSON.parse(localStorage.getItem("freshCart")) || [];

function updateCartCount() {

    const total = cartItems.reduce(function(sum, item) {
        return sum + (Number(item.quantity) || 1);
    }, 0);

    document.getElementById("cart-count").textContent = total;
}


function displayProducts(productArray) {

    productList.innerHTML = "";

    productCount.textContent =
        productArray.length + " products found";

    noProducts.hidden = productArray.length !== 0;

    productArray.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">
            </div>

            <h3>${product.name}</h3>

            <p class="product-category">
                ${product.category}
            </p>

            <p class="product-price">
                ${product.price} ETB
            </p>

            <button class="add-button">
                🛒 Add to Cart
            </button>
        `;

        const image = card.querySelector("img");

        image.addEventListener("error", function() {
            this.alt = "Image not available";
            this.style.display = "none";
            this.parentElement.textContent = "Image not available";
        });

        const addButton = card.querySelector(".add-button");

        addButton.addEventListener("click", function() {
            addToCart(product, this);
        });

        productList.appendChild(card);

    });

}


function filterCategory(category) {

    searchInput.value = "";

    let filteredProducts;

    if (category === "All") {

        filteredProducts = products;
        categoryTitle.textContent = "🎄 All Products";

    } else {

        filteredProducts = products.filter(function(product) {
            return product.category === category;
        });

        categoryTitle.textContent = category + " Products";

    }

    displayProducts(filteredProducts);

    categoryButtons.forEach(function(button) {

        button.classList.toggle(
            "active",
            button.dataset.category === category
        );

    });

}

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterCategory(this.dataset.category);

    });

});

function searchProducts() {

    const searchValue = searchInput.value.trim().toLowerCase();

    if (searchValue === "") {

        filterCategory("All");
        return;

    }

    const results = products.filter(function(product) {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

    });

    categoryTitle.textContent = "🔍 Search Results";

    categoryButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    displayProducts(results);

}

searchButton.addEventListener("click", searchProducts);

searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchProducts();
    }

});

function addToCart(product, button) {

    const existingProduct = cartItems.find(function(item) {
        return item.name === product.name;
    });

    if (existingProduct) {

        existingProduct.quantity =
            (Number(existingProduct.quantity) || 1) + 1;

    } else {

        cartItems.push({
            name: product.name,
            price: product.price,
            category: product.category,
            quantity: 1
        });

    }

    localStorage.setItem("freshCart", JSON.stringify(cartItems));

    updateCartCount();

    button.textContent = "✓ Added!";
    button.style.background = "#b51f32";

    setTimeout(function() {

        button.textContent = "🛒 Add to Cart";
        button.style.background = "";

    }, 1200);

}

updateCartCount();

const savedSearch = localStorage.getItem("searchProduct");
const savedCategory = localStorage.getItem("selectedCategory");

if (savedSearch) {

    searchInput.value = savedSearch;
    localStorage.removeItem("searchProduct");
    searchProducts();

} else if (savedCategory) {

    localStorage.removeItem("selectedCategory");
    filterCategory(savedCategory);

} else {

    filterCategory("All");

}

