const products = [
{
    id: 1,
    name: "Wireless Headphones",
    price: 2999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80"
},
{
    id: 2,
    name: "Smart Watch",
    price: 4999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
},
{
    id: 3,
    name: "Bluetooth Speaker",
    price: 1999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
},
{
    id: 4,
    name: "Laptop Bag",
    price: 999,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=600&q=80"
}
];
// Cart Data

let cart = JSON.parse(
    localStorage.getItem("cart")
) || [];

// Routing

function router() {

    const hash = location.hash || "#home";

    document
        .querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    const currentPage =
        document.querySelector(hash);

    if (currentPage) {
        currentPage.classList.add("active");
    }

    if (hash === "#cart") {
        renderCart();
    }
}

window.addEventListener("load", router);
window.addEventListener("hashchange", router);

// Save Cart

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCount();
}

// Render Products

function renderProducts() {

    const searchInput =
        document.getElementById("search");

    const categoryInput =
        document.getElementById("category");

    const search =
        searchInput.value.toLowerCase();

    const category =
        categoryInput.value;

    const filteredProducts =
        products.filter(product => {

            const matchesSearch =
                product.name
                .toLowerCase()
                .includes(search);

            const matchesCategory =
                category === "all" ||
                product.category === category;

            return matchesSearch &&
                   matchesCategory;
        });

    const productList =
        document.getElementById("product-list");

    productList.innerHTML =
        filteredProducts.map(product => `

        <div class="card">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h3>${product.name}</h3>

            <p>
                Category:
                ${product.category}
            </p>

            <p>
                Price:
                ₹${product.price}
            </p>

            <button
                onclick="addToCart(${product.id})"
            >
                Add To Cart
            </button>

        </div>

    `).join("");
}

// Add To Cart

function addToCart(id) {

    const product =
        products.find(
            product => product.id === id
        );

    cart.push(product);

    saveCart();

    alert(
        product.name +
        " added to cart!"
    );
}

// Update Cart Count

function updateCartCount() {

    document.getElementById(
        "cart-count"
    ).textContent = cart.length;
}

// Remove From Cart

function removeFromCart(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();
}

// Render Cart

function renderCart() {

    const cartItems =
        document.getElementById(
            "cart-items"
        );

    const totalElement =
        document.getElementById(
            "total"
        );

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        totalElement.textContent = "";

        return;
    }

    cartItems.innerHTML =
        cart.map((item, index) => `

        <div class="cart-item">

            <h4>${item.name}</h4>

            <p>
                Price: ₹${item.price}
            </p>

            <button
                onclick="removeFromCart(${index})"
            >
                Remove
            </button>

        </div>

    `).join("");

    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price,
            0
        );

    totalElement.textContent =
        "Total: ₹" + total;
}

// Search Event

document
.getElementById("search")
.addEventListener(
    "input",
    renderProducts
);

// Category Filter Event

document
.getElementById("category")
.addEventListener(
    "change",
    renderProducts
);

// Initialize

renderProducts();
renderCart();
updateCartCount();