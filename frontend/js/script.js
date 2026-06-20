// Add product to cart
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}
// Remove product from cart
function removeFromCart(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}
// Clear all cart items
function clearCart() {

    localStorage.removeItem("cart");

    displayCart();

    alert("Cart cleared successfully!");
}
// Display cart items
function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cart-items");

    let clearButton = document.getElementById("clear-cart-btn");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        if (clearButton) {
        clearButton.style.display = "none";
    }
        return;
    }

    let html = "";

    let total = 0;

    cart.forEach((item, index) => {

        html += `
            <div class="product-card">
                <h3>${item.name}</h3>
                <p>Price: $${item.price}</p>
                <button onclick="removeFromCart(${index})">
            Remove
        </button>
            </div>
        `;

        total += item.price;
    });

    html += `<h2>Total: $${total}</h2>`;

    if (clearButton) {
    clearButton.style.display = "block";
}

    cartItems.innerHTML = html;
}

displayCart();