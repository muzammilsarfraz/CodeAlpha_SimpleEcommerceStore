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

    const checkoutButton = document.getElementById("checkout-btn");

    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        if (clearButton) {
        clearButton.style.display = "none";
    }

     if (checkoutButton) {
        checkoutButton.style.display = "none";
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

if (checkoutButton) {
    checkoutButton.style.display = "block";
}

    cartItems.innerHTML = html;
}

displayCart();

// Load products from backend
async function loadProducts() {

    try {

        const response = await fetch("http://localhost:3000/api/products");
        const products = await response.json();

        const productContainer = document.getElementById("products");

        if (!productContainer) return;

        productContainer.innerHTML = "";

        const showProducts =
            window.location.pathname.includes("products.html")
            ? products
            : products.slice(0,3);

        showProducts.forEach(product=>{

productContainer.innerHTML += `
<div class="product-card">

    <img src="${product.image}" alt="${product.name}">

    <div class="product-info">

        <h3>${product.name}</h3>

        <p>${product.description}</p>

        <h2>$${product.price}</h2>

        <button onclick="addToCart('${product.name}', ${product.price})">
            🛒 Add to Cart
        </button>

    </div>

</div>
`;

        });

    } catch(error){

        console.log(error);

    }

}

loadProducts();
displayCart();
// Checkout function
async function checkout() {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please login first!");
        window.location.href = "login.html";
        return;
    }

    const totalPrice = cart.reduce((total, item) => total + item.price, 0);

    const products = cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: 1
    }));

    try {

       const token = localStorage.getItem("token");

const response = await fetch("http://localhost:3000/api/orders", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({
        products,
        totalPrice
    })
});

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            localStorage.removeItem("cart");
            displayCart();
        }

    } catch (error) {
        console.log(error);
        alert("Failed to place order.");
    }
}

function checkLogin() {

    const user = JSON.parse(localStorage.getItem("user"));

    const guestLinks = document.getElementById("guest-links");
    const userLinks = document.getElementById("user-links");
    const welcomeUser = document.getElementById("welcome-user");

    if (!guestLinks || !userLinks || !welcomeUser) return;

    if (user) {
        guestLinks.style.display = "none";
        userLinks.style.display = "block";
        welcomeUser.innerHTML = `👋 ${user.name}`;
    } else {
        guestLinks.style.display = "block";
        userLinks.style.display = "none";
    }
}

function logout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    window.location.href = "login.html";
}

checkLogin();

function searchProducts() {

    const input = document.getElementById("search");

    if (!input) return;

    const filter = input.value.toLowerCase();

    const cards = document.querySelectorAll(".product-card");

    cards.forEach(card => {

        const title = card.querySelector("h3").innerText.toLowerCase();

        if (title.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}