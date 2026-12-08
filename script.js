let cartItems = [];

const addToCartButtons = document.querySelectorAll(".add-button");
const cartCountSpan = document.getElementById("count");
const cartItemsDiv = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");


addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const productName = button.getAttribute("data-name");
        const productPrice = parseInt(button.getAttribute("data-price"));

        cartItems.push({ name: productName, price: productPrice });
        updateCart();
    });
});


function updateCart() {
    if (cartCountSpan) {
        cartCountSpan.innerText = cartItems.length;
    }

    if (!cartItemsDiv) return;

    cartItemsDiv.innerHTML = "";
    let total = 0;

    cartItems.forEach((item, index) => {
        total += item.price;
        const itemDiv = document.createElement("div");
        itemDiv.style.borderBottom = "1px solid #ddd";
        itemDiv.style.padding = "10px 0";
        javascript
        itemDiv.innerHTML = ''
            <span><strong>${item.name}</strong> - ${item.price} ETB</span>
            <button onclick="removeFromCart(${index})" style="float: right; background: red; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Remove</button>
        '';
    });

    if (totalSpan) {
        totalSpan.innerText = total;
    }

    if (cartItems.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
    }
}



function removeFromCart(index) {
    cartItems.splice(index, 1);
    updateCart();
}

updateCart();
